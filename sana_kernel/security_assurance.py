from __future__ import annotations

import hashlib
import hmac
import json
import os
from pathlib import Path
import sqlite3
import tempfile
import shutil
import stat
from datetime import datetime, timezone
from typing import Any, Dict, Optional
from urllib.parse import quote

from .visual_models import VisualValidationError
from .visual_store import VisualSQLiteStore


class SecurityAssuranceError(VisualValidationError):
    """Raised when backup authenticity or database security posture cannot be proven."""


FORMAT = "SANA-VKI-VERIFIED-BACKUP"
FORMAT_VERSION = 1
REQUIRED_TABLES = {
    "visual_assets", "visual_audit", "provenance_snapshots",
    "figure_rights_events", "figure_rights_schema",
}
REQUIRED_TRIGGERS = {
    "visual_audit_no_update", "visual_audit_no_delete",
    "provenance_snapshots_no_update", "provenance_snapshots_no_delete",
    "figure_rights_no_update", "figure_rights_no_delete",
}
COUNTED_TABLES = (
    "visual_assets", "visual_audit", "provenance_snapshots",
    "figure_rights_events",
)


def _key(key: Optional[bytes] = None) -> bytes:
    value = key if key is not None else os.environ.get("SANA_BACKUP_HMAC_KEY", "").encode("utf-8")
    if not isinstance(value, bytes) or len(value) < 32:
        raise SecurityAssuranceError("SANA_BACKUP_HMAC_KEY must contain at least 32 bytes")
    return value


def _key_id() -> str:
    value = os.environ.get("SANA_BACKUP_HMAC_KEY_ID", "").strip()
    if not value or len(value) > 128:
        raise SecurityAssuranceError("SANA_BACKUP_HMAC_KEY_ID must identify the active backup signing key")
    return value


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _readonly(path: Path):
    if not path.is_file() or path.is_symlink():
        raise SecurityAssuranceError("database path must be an existing regular non-symlink file")
    uri = "file:" + quote(str(path.resolve())) + "?mode=ro"
    return sqlite3.connect(uri, uri=True, timeout=10)


def _database_report(path: Path) -> Dict[str, Any]:
    db = _readonly(path)
    try:
        integrity = db.execute("PRAGMA integrity_check").fetchone()[0]
        file_mode = stat.S_IMODE(path.stat().st_mode)
        permissions_restricted = None if os.name == "nt" else (file_mode & 0o077) == 0
        foreign_key_violations = db.execute("PRAGMA foreign_key_check").fetchall()
        tables = {row[0] for row in db.execute(
            "SELECT name FROM sqlite_master WHERE type='table'"
        ).fetchall()}
        trigger_rows = db.execute(
            "SELECT name, sql FROM sqlite_master WHERE type='trigger'"
        ).fetchall()
        trigger_sql = {row[0]: (row[1] or "").upper() for row in trigger_rows}
        missing_tables = sorted(REQUIRED_TABLES - tables)
        missing_triggers = sorted(
            name for name in REQUIRED_TRIGGERS
            if name not in trigger_sql
            or "BEFORE UPDATE" not in trigger_sql[name] and name.endswith("_no_update")
            or "BEFORE DELETE" not in trigger_sql[name] and name.endswith("_no_delete")
            or "RAISE(ABORT" not in trigger_sql[name]
        )
        counts = {}
        for table in COUNTED_TABLES:
            if table in tables:
                counts[table] = int(db.execute(f'SELECT COUNT(*) FROM "{table}"').fetchone()[0])
        user_version = int(db.execute("PRAGMA user_version").fetchone()[0])
        rights_schema = None
        if "figure_rights_schema" in tables:
            row = db.execute(
                "SELECT version FROM figure_rights_schema WHERE singleton=1"
            ).fetchone()
            rights_schema = int(row[0]) if row else None
        return {
            "integrity": integrity,
            "file_mode_octal": oct(file_mode),
            "permissions_restricted": permissions_restricted,
            "windows_acl": "NOT_VERIFIED" if os.name == "nt" else "NOT_APPLICABLE",
            "foreign_key_violations": len(foreign_key_violations),
            "missing_tables": missing_tables,
            "missing_immutable_triggers": missing_triggers,
            "table_counts": counts,
            "user_version": user_version,
            "rights_schema_version": rights_schema,
            "pass": (
                integrity == "ok" and not foreign_key_violations
                and not missing_tables and not missing_triggers
                and rights_schema == 1
                and (permissions_restricted is not False)
            ),
        }
    finally:
        db.close()


def inspect_database(path: str | Path) -> Dict[str, Any]:
    """Read-only structural security checks; this is not an independent red-team verdict."""
    report = _database_report(Path(path).expanduser())
    report["assessment"] = "PASS" if report["pass"] else "FAIL"
    report["scope"] = "sqlite_integrity_foreign_keys_required_tables_immutable_triggers"
    report["independent_review"] = "NOT_PERFORMED"
    return report


def _canonical(payload: Dict[str, Any]) -> bytes:
    unsigned = {key: value for key, value in payload.items() if key != "hmac_sha256"}
    return json.dumps(unsigned, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")


def _write_temp(directory: Path, prefix: str, data: bytes) -> Path:
    fd, name = tempfile.mkstemp(prefix=prefix, suffix=".tmp", dir=str(directory))
    path = Path(name)
    try:
        if hasattr(os, "fchmod"):
            os.fchmod(fd, 0o600)
        with os.fdopen(fd, "wb") as stream:
            stream.write(data)
            stream.flush()
            os.fsync(stream.fileno())
    except Exception:
        try:
            os.close(fd)
        except OSError:
            pass
        path.unlink(missing_ok=True)
        raise
    return path


def _publish_exclusive(temp: Path, target: Path) -> None:
    # Hard-link publication is atomic and fails if the destination already exists.
    # No replace/overwrite fallback is permitted for backup artifacts.
    try:
        os.link(str(temp), str(target))
    except FileExistsError as exc:
        raise SecurityAssuranceError(f"refusing to overwrite existing backup artifact: {target.name}") from exc
    except OSError as exc:
        raise SecurityAssuranceError("filesystem does not support safe exclusive backup publication") from exc
    finally:
        if temp.exists():
            temp.unlink()


def create_verified_backup(store: VisualSQLiteStore, destination: str | Path,
                           *, key: Optional[bytes] = None) -> Dict[str, Any]:
    signing_key = _key(key)
    key_id = _key_id()
    target = Path(destination).expanduser()
    target.parent.mkdir(parents=True, exist_ok=True)
    manifest_path = Path(str(target) + ".manifest.json")
    if target.resolve() == store.path.resolve():
        raise SecurityAssuranceError("backup destination must differ from the live database")
    if target.exists() or target.is_symlink() or manifest_path.exists() or manifest_path.is_symlink():
        raise SecurityAssuranceError("backup and manifest destinations must both be new files")
    backup_temp = None
    manifest_temp = None
    published_backup = False
    try:
        fd, temp_name = tempfile.mkstemp(prefix=target.name + ".", suffix=".sqlite.tmp", dir=str(target.parent))
        os.close(fd)
        backup_temp = Path(temp_name)
        store.backup(backup_temp)
        database_report = _database_report(backup_temp)
        if not database_report["pass"]:
            raise SecurityAssuranceError("backup failed required database integrity or immutability checks")
        manifest = {
            "format": FORMAT,
            "format_version": FORMAT_VERSION,
            "created_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat(),
            "key_id": key_id,
            "database_sha256": _sha256(backup_temp),
            "database_size": backup_temp.stat().st_size,
            "database_report": database_report,
        }
        manifest["hmac_sha256"] = hmac.new(signing_key, _canonical(manifest), hashlib.sha256).hexdigest()
        manifest_temp = _write_temp(
            target.parent, manifest_path.name + ".",
            json.dumps(manifest, ensure_ascii=False, sort_keys=True, indent=2).encode("utf-8"),
        )
        _publish_exclusive(backup_temp, target)
        backup_temp = None
        published_backup = True
        _publish_exclusive(manifest_temp, manifest_path)
        manifest_temp = None
        return {
            "status": "BACKUP_CREATED",
            "database": str(target),
            "manifest": str(manifest_path),
            "sha256": manifest["database_sha256"],
            "key_id": key_id,
            "table_counts": database_report["table_counts"],
        }
    except Exception:
        if published_backup:
            target.unlink(missing_ok=True)
        raise
    finally:
        if backup_temp and backup_temp.exists():
            backup_temp.unlink()
        if manifest_temp and manifest_temp.exists():
            manifest_temp.unlink()


def _load_verified_manifest(source: Path, *, key: Optional[bytes] = None) -> Dict[str, Any]:
    signing_key = _key(key)
    manifest_path = Path(str(source) + ".manifest.json")
    if source.is_symlink() or manifest_path.is_symlink():
        raise SecurityAssuranceError("backup and manifest must not be symbolic links")
    try:
        if not manifest_path.is_file() or manifest_path.stat().st_size > 65536:
            raise SecurityAssuranceError("backup manifest is missing or exceeds the size limit")
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise SecurityAssuranceError("backup manifest is missing or invalid") from exc
    if not isinstance(manifest, dict) or manifest.get("format") != FORMAT or manifest.get("format_version") != FORMAT_VERSION:
        raise SecurityAssuranceError("unsupported or malformed backup manifest")
    if manifest.get("key_id") != _key_id():
        raise SecurityAssuranceError("backup signing key ID does not match the configured key")
    supplied = manifest.get("hmac_sha256")
    expected = hmac.new(signing_key, _canonical(manifest), hashlib.sha256).hexdigest()
    if not isinstance(supplied, str) or not hmac.compare_digest(supplied, expected):
        raise SecurityAssuranceError("backup manifest authentication failed")
    if not source.is_file():
        raise SecurityAssuranceError("backup database file is missing")
    if source.stat().st_size != manifest.get("database_size") or _sha256(source) != manifest.get("database_sha256"):
        raise SecurityAssuranceError("backup database digest or size does not match its authenticated manifest")
    report = _database_report(source)
    if not report["pass"] or report != manifest.get("database_report"):
        raise SecurityAssuranceError("backup database structure or integrity differs from the authenticated manifest")
    return manifest


def restore_verified_backup(backup_source: str | Path, destination: str | Path,
                            *, key: Optional[bytes] = None) -> Dict[str, Any]:
    source = Path(backup_source).expanduser()
    target = Path(destination).expanduser()
    if not source.is_file():
        raise SecurityAssuranceError("backup source does not exist")
    if target.exists() or target.is_symlink():
        raise SecurityAssuranceError("restore destination must be a new, non-symlink path")
    manifest = _load_verified_manifest(source, key=key)
    restored = VisualSQLiteStore.restore(source, target)
    report = inspect_database(target)
    if not report["pass"] or report["table_counts"] != manifest["database_report"]["table_counts"]:
        target.unlink(missing_ok=True)
        raise SecurityAssuranceError("restored database failed post-restore structural or row-count verification")
    return {
        "status": "RESTORE_VERIFIED",
        "database": str(target),
        "source_sha256": manifest["database_sha256"],
        "integrity": report["integrity"],
        "table_counts": report["table_counts"],
        "assessment": report["assessment"],
    }
