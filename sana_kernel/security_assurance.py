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
import re
import subprocess
from datetime import datetime, timezone
from typing import Any, Dict, Optional
from urllib.parse import quote

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

from .store import KNOWLEDGE_TRIGGERS
from .visual_models import VisualValidationError
from .visual_store import VisualSQLiteStore


class SecurityAssuranceError(VisualValidationError):
    """Raised when backup authenticity, confidentiality or database posture cannot be proven."""


FORMAT = "SANA-VKI-VERIFIED-BACKUP"
FORMAT_VERSION = 1
REQUIRED_TABLES = {
    "visual_assets", "visual_audit", "provenance_snapshots",
    "figure_rights_events", "figure_rights_schema",
}
# Required together as soon as any one of them exists: a registry may hold visual
# assets only, but a knowledge core is never accepted in part.
KNOWLEDGE_TABLES = {"knowledge_records", "knowledge_versions", "knowledge_audit", "knowledge_schema"}
COUNTED_TABLES = (
    "visual_assets", "visual_audit", "provenance_snapshots",
    "figure_rights_events",
    "knowledge_records", "knowledge_versions", "knowledge_audit",
)
CHUNK_SIZE = 1024 * 1024


def _hmac_key(key: Optional[bytes] = None) -> bytes:
    value = key if key is not None else os.environ.get("SANA_BACKUP_HMAC_KEY", "").encode("utf-8")
    if not isinstance(value, bytes) or len(value) < 32:
        raise SecurityAssuranceError("SANA_BACKUP_HMAC_KEY must contain at least 32 bytes")
    return value


def _encryption_key(key: Optional[bytes] = None) -> bytes:
    if key is not None:
        value = key
    else:
        raw = os.environ.get("SANA_BACKUP_ENCRYPTION_KEY", "").strip()
        try:
            value = bytes.fromhex(raw)
        except ValueError as exc:
            raise SecurityAssuranceError("SANA_BACKUP_ENCRYPTION_KEY must be a 64-character hexadecimal AES-256 key") from exc
    if not isinstance(value, bytes) or len(value) != 32:
        raise SecurityAssuranceError("backup encryption requires a 32-byte AES-256 key")
    return value


def _assert_key_separation(hmac_key: bytes, encryption_key: bytes) -> None:
    if hmac.compare_digest(hmac_key, encryption_key):
        raise SecurityAssuranceError("backup HMAC and AES encryption keys must be different")


def _key_id(name: str) -> str:
    value = os.environ.get(name, "").strip()
    if not value or len(value) > 128:
        raise SecurityAssuranceError(f"{name} must identify the active backup key")
    return value


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(CHUNK_SIZE), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _readonly(path: Path):
    if not path.is_file() or path.is_symlink():
        raise SecurityAssuranceError("database path must be an existing regular non-symlink file")
    uri = "file:" + quote(str(path.resolve())) + "?mode=ro"
    return sqlite3.connect(uri, uri=True, timeout=10)


# Who may own a private file. Everything else, Everyone and Users included, is refused:
# OWNER RIGHTS (OW) and the owner's own SID both hand access to whoever owns the file.
_TRUSTED_SYSTEM_OWNERS = {
    "SY", "S-1-5-18",  # SYSTEM
    "BA", "S-1-5-32-544",  # Administrators (the owner of an elevated process's files)
    "LA",  # the built-in local Administrator account
    "S-1-5-80-956008885-3418522649-1831038044-1853292631-2271478464",  # TrustedInstaller
}
_ACCOUNT_OWNER = re.compile(r"S-1-5-21-\d+-\d+-\d+-(\d+)|S-1-12-1-\d+-\d+-\d+-\d+")
# Well-known shared principals inside a domain or machine SID: Guest, Domain Users,
# Domain Guests, Domain Computers. Other groups there cannot be told apart from accounts.
_SHARED_ACCOUNT_RIDS = {"501", "513", "514", "515"}


def _owner_is_private(owner_sid: str) -> bool:
    """A personal account (local, domain or Entra ID) or a trusted system principal."""
    if owner_sid in _TRUSTED_SYSTEM_OWNERS:
        return True
    account = _ACCOUNT_OWNER.fullmatch(owner_sid)
    if account is None:
        return False
    return account.group(1) not in _SHARED_ACCOUNT_RIDS


def _assess_windows_sddl(sddl: str) -> Dict[str, Any]:
    """Fail closed unless a file DACL grants access only to its owner and OS administrators."""
    if not isinstance(sddl, str) or not sddl or "D:NO_ACCESS_CONTROL" in sddl:
        return {"status": "NOT_VERIFIED", "reason": "missing or null Windows DACL"}
    owner_match = re.match(r"^O:([^:]+)(?=(?:G:|D:|S:)|$)", sddl)
    if not owner_match:
        return {"status": "NOT_VERIFIED", "reason": "Windows ACL owner SID is unavailable"}
    owner_sid = owner_match.group(1)
    if not _owner_is_private(owner_sid):
        return {"status": "NOT_VERIFIED", "reason": f"file owner is not a personal account or trusted system principal: {owner_sid}"}
    trusted_sids = {owner_sid, "S-1-5-18", "S-1-5-32-544", "S-1-5-80-956008885-3418522649-1831038044-1853292631-2271478464", "SY", "BA", "TI", "LA", "OW"}
    allow_types = {"A", "OA", "XA", "ZA"}
    allowed_principals = set()
    for ace in re.findall(r"\(([^()]*)\)", sddl):
        fields = ace.split(";")
        if len(fields) < 6:
            return {"status": "NOT_VERIFIED", "reason": "malformed Windows ACL entry"}
        ace_type, ace_flags, sid = fields[0], fields[1], fields[5]
        # Inherit-only ACEs do not grant access to the object being inspected.
        if "IO" in ace_flags:
            continue
        if ace_type in allow_types:
            allowed_principals.add(sid)
            if sid not in trusted_sids:
                return {"status": "NOT_VERIFIED", "reason": f"DACL grants access to an untrusted principal: {sid}"}
    # OW (OWNER RIGHTS, S-1-3-4) grants access to the current owner only. Recent
    # Python versions use it, not the owner SID, on private temporary folders.
    if owner_sid not in allowed_principals and "OW" not in allowed_principals:
        return {"status": "NOT_VERIFIED", "reason": "DACL does not explicitly grant the file owner access"}
    return {"status": "VERIFIED", "reason": "DACL grants access only to owner, SYSTEM, Administrators or TrustedInstaller"}


def _windows_acl_report(path: Path) -> Dict[str, Any]:
    """Read and assess the Windows file DACL through Win32 security APIs (read-only)."""
    if os.name != "nt":
        return {"status": "NOT_APPLICABLE", "reason": "Windows ACL inspection is not running on Windows"}
    import ctypes
    from ctypes import wintypes

    advapi32 = ctypes.WinDLL("advapi32", use_last_error=True)
    kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
    owner = ctypes.c_void_p()
    group = ctypes.c_void_p()
    dacl = ctypes.c_void_p()
    sacl = ctypes.c_void_p()
    descriptor = ctypes.c_void_p()
    sddl_pointer = wintypes.LPWSTR()
    length = wintypes.DWORD()

    get_security = advapi32.GetNamedSecurityInfoW
    get_security.argtypes = [
        wintypes.LPWSTR, wintypes.DWORD, wintypes.DWORD,
        ctypes.POINTER(ctypes.c_void_p), ctypes.POINTER(ctypes.c_void_p),
        ctypes.POINTER(ctypes.c_void_p), ctypes.POINTER(ctypes.c_void_p),
        ctypes.POINTER(ctypes.c_void_p),
    ]
    get_security.restype = wintypes.DWORD
    convert = advapi32.ConvertSecurityDescriptorToStringSecurityDescriptorW
    convert.argtypes = [
        ctypes.c_void_p, wintypes.DWORD, wintypes.DWORD,
        ctypes.POINTER(wintypes.LPWSTR), ctypes.POINTER(wintypes.DWORD),
    ]
    convert.restype = wintypes.BOOL
    local_free = kernel32.LocalFree
    local_free.argtypes = [ctypes.c_void_p]
    local_free.restype = ctypes.c_void_p

    try:
        # SE_FILE_OBJECT=1; OWNER_SECURITY_INFORMATION | DACL_SECURITY_INFORMATION.
        status = get_security(
            str(path), 1, 0x1 | 0x4,
            ctypes.byref(owner), ctypes.byref(group), ctypes.byref(dacl),
            ctypes.byref(sacl), ctypes.byref(descriptor),
        )
        if status != 0:
            return {"status": "NOT_VERIFIED", "reason": f"GetNamedSecurityInfoW failed with Windows error {status}"}
        # SDDL_REVISION_1=1; OWNER_SECURITY_INFORMATION | DACL_SECURITY_INFORMATION.
        converted = convert(descriptor, 1, 0x1 | 0x4, ctypes.byref(sddl_pointer), ctypes.byref(length))
        if not converted or not sddl_pointer:
            error = ctypes.get_last_error()
            return {"status": "NOT_VERIFIED", "reason": f"Windows ACL SDDL conversion failed with error {error}"}
        return _assess_windows_sddl(sddl_pointer.value)
    except (AttributeError, OSError, TypeError, ValueError) as exc:
        return {"status": "NOT_VERIFIED", "reason": f"Windows security API inspection failed: {type(exc).__name__}: {exc}"}
    finally:
        if sddl_pointer:
            local_free(ctypes.cast(sddl_pointer, ctypes.c_void_p))
        if descriptor:
            local_free(descriptor)


def _file_permissions_verified(path: Path) -> bool:
    """Require private permissions for a regular file or directory; reject symlinks."""
    if path.is_symlink() or not path.exists():
        return False
    if os.name == "nt":
        return _windows_acl_report(path)["status"] == "VERIFIED"
    return (stat.S_IMODE(path.stat().st_mode) & 0o077) == 0


def _sidecar_permissions(path: Path) -> Dict[str, str]:
    """Check SQLite WAL/SHM sidecars because WAL may contain uncheckpointed records."""
    result = {}
    for suffix in ("-wal", "-shm", "-journal"):
        sidecar = Path(str(path) + suffix)
        if sidecar.is_symlink():
            result[suffix] = "NOT_VERIFIED"
        elif not sidecar.exists():
            result[suffix] = "ABSENT"
        elif not sidecar.is_file():
            result[suffix] = "NOT_VERIFIED"
        else:
            result[suffix] = "VERIFIED" if _file_permissions_verified(sidecar) else "NOT_VERIFIED"
    return result


def _database_report(path: Path) -> Dict[str, Any]:
    db = _readonly(path)
    try:
        integrity = db.execute("PRAGMA integrity_check").fetchone()[0]
        file_mode = stat.S_IMODE(path.stat().st_mode)
        main_permissions_verified = _file_permissions_verified(path)
        sidecar_permissions = _sidecar_permissions(path)
        sidecars_verified = all(value in {"VERIFIED", "ABSENT"} for value in sidecar_permissions.values())
        permissions_verified = main_permissions_verified and sidecars_verified
        permissions_restricted = None if os.name == "nt" else permissions_verified
        if os.name == "nt":
            windows_acl = {
                "status": "VERIFIED" if permissions_verified else "NOT_VERIFIED",
                "reason": "main database and present SQLite sidecars have restricted ACLs"
                if permissions_verified else "main database or SQLite sidecar ACL is not restricted",
            }
        else:
            windows_acl = {"status": "NOT_APPLICABLE", "reason": "POSIX mode bits are authoritative"}
        foreign_key_violations = db.execute("PRAGMA foreign_key_check").fetchall()
        tables = {row[0] for row in db.execute(
            "SELECT name FROM sqlite_master WHERE type='table'"
        ).fetchall()}
        trigger_rows = db.execute(
            "SELECT name, tbl_name, sql FROM sqlite_master WHERE type='trigger'"
        ).fetchall()
        trigger_definitions = {row[0]: {"table": row[1], "sql": row[2] or ""} for row in trigger_rows}
        def abort(message):
            return f"BEGIN SELECT RAISE(ABORT, '{message}'); END"

        expected_triggers = {}
        for prefix, table, message in (
            ("visual_audit", "visual_audit", "visual audit events are immutable"),
            ("provenance_snapshots", "provenance_snapshots", "provenance snapshots are immutable"),
            ("figure_rights", "figure_rights_events", "figure rights events are immutable"),
        ):
            for event in ("UPDATE", "DELETE"):
                expected_triggers[f"{prefix}_no_{event.lower()}"] = (
                    table, f"BEFORE {event} ON {table} {abort(message)}")
        for prefix, table, message in (
            ("visual_audit", "visual_audit", "visual audit events are immutable"),
            ("figure_rights", "figure_rights_events", "figure rights events are immutable"),
        ):
            expected_triggers[f"{prefix}_no_replace"] = (table, (
                f"BEFORE INSERT ON {table} WHEN EXISTS "  # nosec B608 - fixed text
                f"(SELECT 1 FROM {table} WHERE event_id = NEW.event_id) {abort(message)}"))
        expected_triggers["provenance_snapshots_no_replace"] = ("provenance_snapshots", (
            "BEFORE INSERT ON provenance_snapshots WHEN EXISTS "
            "(SELECT 1 FROM provenance_snapshots WHERE snapshot_id = NEW.snapshot_id "
            "OR (asset_id = NEW.asset_id AND verification_type = NEW.verification_type "
            "AND provider = NEW.provider AND payload_sha256 = NEW.payload_sha256)) "
            "BEGIN SELECT RAISE(IGNORE); END"))
        required_tables = set(REQUIRED_TABLES)
        if tables & KNOWLEDGE_TABLES:
            required_tables |= KNOWLEDGE_TABLES
            expected_triggers.update(KNOWLEDGE_TRIGGERS)
        missing_tables = sorted(required_tables - tables)
        missing_triggers = []
        for name, (table, body) in expected_triggers.items():
            definition = trigger_definitions.get(name)
            normalize_sql = lambda value: re.sub(r"\s+", " ", value).strip().upper()
            if (
                definition is None
                or definition["table"] != table
                or normalize_sql(definition["sql"]) != normalize_sql(f"CREATE TRIGGER {name} {body}")
            ):
                missing_triggers.append(name)
        missing_triggers.sort()
        counts = {}
        for table in COUNTED_TABLES:
            if table in tables:
                counts[table] = int(db.execute(f'SELECT COUNT(*) FROM "{table}"').fetchone()[0])  # nosec B608 - fixed table names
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
            "sidecar_permissions": sidecar_permissions,
            "windows_acl": windows_acl["status"],
            "windows_acl_reason": windows_acl["reason"],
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
                and permissions_verified
            ),
        }
    finally:
        db.close()


def inspect_database(path: str | Path) -> Dict[str, Any]:
    """Read-only structural checks; this is not an independent red-team verdict."""
    report = _database_report(Path(path).expanduser())
    report["assessment"] = "PASS" if report["pass"] else "FAIL"
    report["scope"] = "sqlite_integrity_foreign_keys_required_tables_immutable_triggers"
    report["independent_review"] = "NOT_PERFORMED"
    return report


def _canonical(payload: Dict[str, Any]) -> bytes:
    unsigned = {key: value for key, value in payload.items() if key != "hmac_sha256"}
    return json.dumps(unsigned, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")


def _aad(key_id: str) -> bytes:
    return f"{FORMAT}|{FORMAT_VERSION}|{key_id}".encode("utf-8")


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


def _encrypt_file(source: Path, destination: Path, key: bytes, key_id: str) -> Dict[str, str]:
    nonce = os.urandom(12)
    encryptor = Cipher(algorithms.AES(key), modes.GCM(nonce)).encryptor()
    encryptor.authenticate_additional_data(_aad(key_id))
    fd, name = tempfile.mkstemp(prefix=destination.name + ".", suffix=".enc.tmp", dir=str(destination.parent))
    temp = Path(name)
    try:
        if hasattr(os, "fchmod"):
            os.fchmod(fd, 0o600)
        with source.open("rb") as reader, os.fdopen(fd, "wb") as writer:
            for chunk in iter(lambda: reader.read(CHUNK_SIZE), b""):
                writer.write(encryptor.update(chunk))
            writer.write(encryptor.finalize())
            writer.flush()
            os.fsync(writer.fileno())
        os.replace(temp, destination)
        return {"algorithm": "AES-256-GCM", "key_id": key_id, "nonce": nonce.hex(), "tag": encryptor.tag.hex()}
    except Exception:
        if temp.exists():
            temp.unlink()
        raise



def _open_regular_readonly(path: Path) -> int:
    """Open one regular file object without following POSIX symlinks.

    The returned descriptor pins the opened object so later pathname replacement
    cannot change the bytes consumed by the caller. Windows reparse-point hardening
    remains dependent on the host filesystem/API and is tracked as a residual risk.
    """
    if os.name == "nt":
        # Open the reparse point itself, then reject it before converting the
        # pinned handle to a Python descriptor. This closes the is_symlink/open race.
        import ctypes
        import msvcrt
        from ctypes import wintypes

        kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
        create_file = kernel32.CreateFileW
        create_file.argtypes = [
            wintypes.LPCWSTR, wintypes.DWORD, wintypes.DWORD,
            ctypes.c_void_p, wintypes.DWORD, wintypes.DWORD, wintypes.HANDLE,
        ]
        create_file.restype = wintypes.HANDLE
        get_info = kernel32.GetFileInformationByHandleEx
        get_info.argtypes = [wintypes.HANDLE, ctypes.c_int, ctypes.c_void_p, wintypes.DWORD]
        get_info.restype = wintypes.BOOL
        close_handle = kernel32.CloseHandle
        close_handle.argtypes = [wintypes.HANDLE]
        close_handle.restype = wintypes.BOOL

        class FILE_ATTRIBUTE_TAG_INFO(ctypes.Structure):
            _fields_ = [("FileAttributes", wintypes.DWORD), ("ReparseTag", wintypes.DWORD)]

        handle = create_file(
            str(path), 0x80000000, 0x1 | 0x2 | 0x4, None, 3,
            0x00200000, None,  # GENERIC_READ, share R/W/DELETE, OPEN_EXISTING, OPEN_REPARSE_POINT
        )
        invalid_handle = ctypes.c_void_p(-1).value
        if handle == invalid_handle:
            raise SecurityAssuranceError(
                f"backup source could not be opened safely (Windows error {ctypes.get_last_error()})"
            )
        try:
            info = FILE_ATTRIBUTE_TAG_INFO()
            if not get_info(handle, 9, ctypes.byref(info), ctypes.sizeof(info)):
                raise SecurityAssuranceError(
                    f"backup source reparse status could not be verified (Windows error {ctypes.get_last_error()})"
                )
            if info.FileAttributes & 0x400:  # FILE_ATTRIBUTE_REPARSE_POINT
                raise SecurityAssuranceError("backup source must not be a symbolic link or reparse point")
            fd = msvcrt.open_osfhandle(handle, os.O_RDONLY | os.O_BINARY)
            handle = None
        finally:
            if handle not in (None, invalid_handle):
                close_handle(handle)
    else:
        flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0)
        try:
            fd = os.open(str(path), flags)
        except OSError as exc:
            raise SecurityAssuranceError("backup source could not be opened as a regular non-symlink file") from exc
    try:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise SecurityAssuranceError("backup source must be a regular file")
        return fd
    except Exception:
        os.close(fd)
        raise


def _decrypt_file(source: Path, destination: Path, key: bytes, encryption: Dict[str, Any], *, expected_sha256: Optional[str] = None, expected_size: Optional[int] = None) -> None:
    if encryption.get("algorithm") != "AES-256-GCM":
        raise SecurityAssuranceError("unsupported backup encryption algorithm")
    try:
        nonce = bytes.fromhex(encryption["nonce"])
        tag = bytes.fromhex(encryption["tag"])
        key_id = encryption["key_id"]
        if len(nonce) != 12 or len(tag) != 16 or not isinstance(key_id, str):
            raise ValueError("invalid AES-GCM parameters")
        decryptor = Cipher(algorithms.AES(key), modes.GCM(nonce, tag)).decryptor()
        decryptor.authenticate_additional_data(_aad(key_id))
    except (KeyError, TypeError, ValueError) as exc:
        raise SecurityAssuranceError("backup encryption metadata is invalid") from exc
    fd, name = tempfile.mkstemp(prefix=destination.name + ".", suffix=".plain.tmp", dir=str(destination.parent))
    temp = Path(name)
    try:
        if hasattr(os, "fchmod"):
            os.fchmod(fd, 0o600)
        source_fd = _open_regular_readonly(source)
        digest = hashlib.sha256()
        consumed = 0
        with os.fdopen(source_fd, "rb") as reader, os.fdopen(fd, "wb") as writer:
            for chunk in iter(lambda: reader.read(CHUNK_SIZE), b""):
                consumed += len(chunk)
                digest.update(chunk)
                writer.write(decryptor.update(chunk))
            writer.write(decryptor.finalize())
            writer.flush()
            os.fsync(writer.fileno())
        # Verify the exact descriptor consumed by AES-GCM, not a second path lookup.
        if expected_size is not None and consumed != expected_size:
            raise SecurityAssuranceError("encrypted backup changed after manifest verification")
        if expected_sha256 is not None and not hmac.compare_digest(digest.hexdigest(), expected_sha256):
            raise SecurityAssuranceError("encrypted backup changed after manifest verification")
        os.replace(temp, destination)
    except SecurityAssuranceError:
        if temp.exists():
            temp.unlink()
        raise
    except (InvalidTag, OSError, ValueError) as exc:
        if temp.exists():
            temp.unlink()
        raise SecurityAssuranceError("backup AES-GCM authentication/decryption failed") from exc
    except Exception:
        if temp.exists():
            temp.unlink()
        raise


def _publish_exclusive(temp: Path, target: Path) -> None:
    try:
        os.link(str(temp), str(target))
    except FileExistsError as exc:
        raise SecurityAssuranceError(f"refusing to overwrite existing backup artifact: {target.name}") from exc
    except OSError as exc:
        raise SecurityAssuranceError("filesystem does not support safe exclusive backup publication") from exc
    finally:
        if temp.exists():
            temp.unlink()



def _stat_fingerprint(value) -> tuple:
    # ctime changes when the verified hard link is created (link count update),
    # so compare stable content metadata plus inode identity, not ctime.
    return (
        value.st_dev, value.st_ino, value.st_size,
        getattr(value, "st_mtime_ns", int(value.st_mtime * 1_000_000_000)),
    )


def _pin_database_source(source_path: Path, workspace: Path):
    """Pin the database and existing SQLite sidecars by hard-linking verified file objects.

    SQLite is opened only through private aliases. Replacing the caller's source
    pathname after pinning cannot redirect the backup to a different inode.
    Any source/sidecar identity or metadata change during snapshot causes failure.
    """
    source_path = source_path.absolute()
    handles = []
    entries = []
    pinned_path = workspace / "source.sqlite3"
    try:
        candidates = [(source_path, pinned_path)]
        candidates.extend(
            (Path(str(source_path) + suffix), Path(str(pinned_path) + suffix))
            for suffix in ("-wal", "-shm", "-journal")
        )
        for original, pinned in candidates:
            try:
                os.lstat(original)
                present = True
            except FileNotFoundError:
                present = False
            if not present:
                entries.append((original, pinned, None, None))
                continue
            fd = _open_regular_readonly(original)
            handles.append(fd)
            before = os.fstat(fd)
            try:
                os.link(str(original), str(pinned), follow_symlinks=False)
            except OSError as exc:
                raise SecurityAssuranceError(
                    "backup source and SQLite sidecars must support safe same-volume hard-link pinning"
                ) from exc
            linked = os.stat(pinned, follow_symlinks=False)
            if (linked.st_dev, linked.st_ino) != (before.st_dev, before.st_ino):
                raise SecurityAssuranceError("backup source identity changed while it was being pinned")
            entries.append((original, pinned, fd, _stat_fingerprint(before)))

        def verify_unchanged():
            for original, pinned, fd, fingerprint in entries:
                if fd is None:
                    try:
                        os.lstat(original)
                    except FileNotFoundError:
                        continue
                    raise SecurityAssuranceError(
                        "SQLite sidecar appeared while the backup snapshot was being created"
                    )
                current = os.fstat(fd)
                # SQLite's -shm file is a volatile lock/index mapping. Its bytes
                # and timestamps may legitimately change while a read transaction
                # is established; the pinned inode identity must still remain stable.
                if not original.name.endswith("-shm") and _stat_fingerprint(current) != fingerprint:
                    raise SecurityAssuranceError(
                        f"backup source or SQLite sidecar changed while the snapshot was being created: {original.name}"
                    )
                try:
                    original_stat = os.stat(original, follow_symlinks=False)
                    pinned_stat = os.stat(pinned, follow_symlinks=False)
                except OSError as exc:
                    raise SecurityAssuranceError(
                        "backup source or SQLite sidecar path changed while the snapshot was being created"
                    ) from exc
                expected_identity = (current.st_dev, current.st_ino)
                if (
                    (original_stat.st_dev, original_stat.st_ino) != expected_identity
                    or (pinned_stat.st_dev, pinned_stat.st_ino) != expected_identity
                ):
                    raise SecurityAssuranceError(
                        "backup source or SQLite sidecar identity changed while the snapshot was being created"
                    )

        verify_unchanged()
        return pinned_path, handles, verify_unchanged
    except Exception:
        for fd in handles:
            try:
                os.close(fd)
            except OSError:
                pass
        for _original, pinned, _fd, _fingerprint in entries:
            try:
                pinned.unlink()
            except OSError:
                pass
        raise


def create_verified_backup(store: VisualSQLiteStore | str | Path, destination: str | Path,
                           *, key: Optional[bytes] = None,
                           encryption_key: Optional[bytes] = None) -> Dict[str, Any]:
    # Accept a path so the CLI can back up an existing registry without constructing
    # VisualSQLiteStore (whose initializer is intentionally schema-mutating).
    source_path = Path(getattr(store, "path", store)).expanduser()
    if not source_path.is_file() or source_path.is_symlink():
        raise SecurityAssuranceError("backup source must be an existing regular non-symlink database file")
    signing_key = _hmac_key(key)
    cipher_key = _encryption_key(encryption_key)
    signing_key_id = _key_id("SANA_BACKUP_HMAC_KEY_ID")
    encryption_key_id = _key_id("SANA_BACKUP_ENCRYPTION_KEY_ID")
    _assert_key_separation(signing_key, cipher_key)
    target = Path(destination).expanduser()
    target.parent.mkdir(parents=True, exist_ok=True)
    manifest_path = Path(str(target) + ".manifest.json")
    if target.resolve() == source_path.resolve():
        raise SecurityAssuranceError("backup destination must differ from the live database")
    if target.exists() or target.is_symlink() or manifest_path.exists() or manifest_path.is_symlink():
        raise SecurityAssuranceError("backup and manifest destinations must both be new files")
    raw_temp = None
    encrypted_temp = None
    manifest_temp = None
    private_dir = None
    publish_dir = None
    source_handles = []
    published_backup = False
    try:
        # Hard links pin the main DB and any WAL/SHM/journal sidecars to the
        # exact file objects opened and verified here. Keep the descriptors open
        # through SQLite's backup API to detect mutation and pathname replacement.
        private_dir = Path(tempfile.mkdtemp(prefix="sana-vki-backup-", dir=str(source_path.parent)))
        if not _file_permissions_verified(private_dir):
            raise SecurityAssuranceError("private backup workspace permissions are not restricted to trusted principals")
        pinned_source, source_handles, verify_source_unchanged = _pin_database_source(source_path, private_dir)
        source_report = _database_report(pinned_source)
        if not source_report["pass"]:
            raise SecurityAssuranceError("backup source database or SQLite sidecars failed security assurance")
        raw_fd, raw_name = tempfile.mkstemp(prefix="snapshot-", suffix=".sqlite", dir=str(private_dir))
        os.close(raw_fd)
        raw_temp = Path(raw_name)
        source_db = _readonly(pinned_source)
        snapshot_db = sqlite3.connect(str(raw_temp))
        try:
            source_db.backup(snapshot_db)
            snapshot_db.commit()
            verify_source_unchanged()
        finally:
            snapshot_db.close()
            source_db.close()
        database_report = _database_report(raw_temp)
        if not database_report["pass"]:
            raise SecurityAssuranceError("backup failed required database integrity or immutability checks")
        # Stage publishable artifacts in a private directory on the destination
        # filesystem. This prevents an untrusted destination directory from swapping
        # temporary pathnames between link publication and cleanup.
        publish_dir = Path(tempfile.mkdtemp(prefix=".sana-vki-publish-", dir=str(target.parent)))
        if not _file_permissions_verified(publish_dir):
            raise SecurityAssuranceError("backup publication workspace permissions are not restricted to trusted principals")
        fd, encrypted_name = tempfile.mkstemp(prefix=target.name + ".", suffix=".enc.tmp", dir=str(publish_dir))
        os.close(fd)
        encrypted_temp = Path(encrypted_name)
        encryption = _encrypt_file(raw_temp, encrypted_temp, cipher_key, encryption_key_id)
        manifest = {
            "format": FORMAT,
            "format_version": FORMAT_VERSION,
            "created_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat(),
            "hmac_key_id": signing_key_id,
            "encryption": encryption,
            "database_sha256": _sha256(encrypted_temp),
            "database_size": encrypted_temp.stat().st_size,
            "plaintext_sha256": _sha256(raw_temp),
            "plaintext_size": raw_temp.stat().st_size,
            "database_report": database_report,
        }
        manifest["hmac_sha256"] = hmac.new(signing_key, _canonical(manifest), hashlib.sha256).hexdigest()
        manifest_temp = _write_temp(
            publish_dir, manifest_path.name + ".",
            json.dumps(manifest, ensure_ascii=False, sort_keys=True, indent=2).encode("utf-8"),
        )
        if not _file_permissions_verified(encrypted_temp) or not _file_permissions_verified(manifest_temp):
            raise SecurityAssuranceError("backup artifact permissions are not restricted to trusted principals")
        _publish_exclusive(encrypted_temp, target)
        encrypted_temp = None
        published_backup = True
        _publish_exclusive(manifest_temp, manifest_path)
        manifest_temp = None
        return {
            "status": "BACKUP_CREATED",
            "database": str(target),
            "manifest": str(manifest_path),
            "sha256": manifest["database_sha256"],
            "encryption": encryption["algorithm"],
            "hmac_key_id": signing_key_id,
            "encryption_key_id": encryption_key_id,
            "table_counts": database_report["table_counts"],
        }
    except Exception as exc:
        if published_backup:
            # The data artifact may have been replaced after publication. Never delete
            # a pathname we no longer own; leave it for explicit operator inspection.
            raise SecurityAssuranceError(
                f"backup data artifact was published at {target}, but manifest publication failed; "
                "the artifact was retained for explicit inspection/quarantine"
            ) from exc
        raise
    finally:
        for path in (encrypted_temp, manifest_temp):
            if path and path.exists():
                path.unlink()
        for fd in source_handles:
            try:
                os.close(fd)
            except OSError:
                pass
        if private_dir and private_dir.exists():
            shutil.rmtree(private_dir, ignore_errors=True)
        if publish_dir and publish_dir.exists():
            shutil.rmtree(publish_dir, ignore_errors=True)


def _load_verified_manifest(source: Path, *, key: Optional[bytes] = None) -> Dict[str, Any]:
    signing_key = _hmac_key(key)
    signing_key_id = _key_id("SANA_BACKUP_HMAC_KEY_ID")
    manifest_path = Path(str(source) + ".manifest.json")
    if source.is_symlink() or manifest_path.is_symlink():
        raise SecurityAssuranceError("backup and manifest must not be symbolic links")
    try:
        if not manifest_path.is_file() or manifest_path.stat().st_size > 65536:
            raise SecurityAssuranceError("backup manifest is missing or exceeds the size limit")
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError, RecursionError) as exc:
        raise SecurityAssuranceError("backup manifest is missing or invalid") from exc
    if not isinstance(manifest, dict) or manifest.get("format") != FORMAT or manifest.get("format_version") != FORMAT_VERSION:
        raise SecurityAssuranceError("unsupported or malformed backup manifest")
    if manifest.get("hmac_key_id") != signing_key_id:
        raise SecurityAssuranceError("backup HMAC key ID does not match the configured key")
    supplied = manifest.get("hmac_sha256")
    expected = hmac.new(signing_key, _canonical(manifest), hashlib.sha256).hexdigest()
    if not isinstance(supplied, str) or not hmac.compare_digest(supplied, expected):
        raise SecurityAssuranceError("backup manifest authentication failed")
    if not source.is_file():
        raise SecurityAssuranceError("encrypted backup file is missing")
    if source.stat().st_size != manifest.get("database_size") or _sha256(source) != manifest.get("database_sha256"):
        raise SecurityAssuranceError("encrypted backup digest or size does not match its authenticated manifest")
    return manifest


def restore_verified_backup(backup_source: str | Path, destination: str | Path,
                             *, key: Optional[bytes] = None,
                             encryption_key: Optional[bytes] = None) -> Dict[str, Any]:
    source = Path(backup_source).expanduser()
    target = Path(destination).expanduser()
    if not source.is_file():
        raise SecurityAssuranceError("backup source does not exist")
    if target.exists() or target.is_symlink():
        raise SecurityAssuranceError("restore destination must be a new, non-symlink path")
    manifest = _load_verified_manifest(source, key=key)
    cipher_key = _encryption_key(encryption_key)
    _assert_key_separation(_hmac_key(key), cipher_key)
    encryption = manifest.get("encryption")
    if not isinstance(encryption, dict) or encryption.get("key_id") != _key_id("SANA_BACKUP_ENCRYPTION_KEY_ID"):
        raise SecurityAssuranceError("backup encryption key ID does not match the configured key")
    target.parent.mkdir(parents=True, exist_ok=True)
    private_dir = Path(tempfile.mkdtemp(prefix="sana-vki-restore-"))
    plaintext = private_dir / "verified.sqlite"
    try:
        if not _file_permissions_verified(private_dir):
            raise SecurityAssuranceError("private restore workspace permissions are not restricted to trusted principals")
        _decrypt_file(
            source, plaintext, cipher_key, encryption,
            expected_sha256=manifest["database_sha256"],
            expected_size=manifest["database_size"],
        )
        if not _file_permissions_verified(plaintext):
            raise SecurityAssuranceError("decrypted restore workspace file permissions are not restricted to trusted principals")
        if plaintext.stat().st_size != manifest.get("plaintext_size") or _sha256(plaintext) != manifest.get("plaintext_sha256"):
            raise SecurityAssuranceError("decrypted database digest or size does not match the authenticated manifest")
        report = _database_report(plaintext)
        if not report["pass"] or report != manifest.get("database_report"):
            raise SecurityAssuranceError("decrypted database failed structural or integrity verification")
        VisualSQLiteStore.restore(plaintext, target, permission_check=_file_permissions_verified)
        restored_report = inspect_database(target)
        if not restored_report["pass"] or restored_report["table_counts"] != report["table_counts"]:
            raise SecurityAssuranceError(
                f"restored database at {target} failed post-restore structural or row-count verification; "
                "the published path was retained for explicit inspection/quarantine"
            )
        return {
            "status": "RESTORE_VERIFIED",
            "database": str(target),
            "source_sha256": manifest["database_sha256"],
            "integrity": restored_report["integrity"],
            "table_counts": restored_report["table_counts"],
            "assessment": restored_report["assessment"],
            "encryption": encryption["algorithm"],
        }
    finally:
        if private_dir.exists():
            shutil.rmtree(private_dir, ignore_errors=True)
