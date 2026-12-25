from __future__ import annotations

import json
import hashlib
from contextlib import contextmanager
from datetime import datetime, timezone
import os
from pathlib import Path
import sqlite3
import tempfile
from typing import Callable, List, Optional
from urllib.parse import urlsplit

from .provenance import journal_matches, linked_issns, normalize_title, print_year_only
from .store import secure_database_file
from .visual_models import VisualAsset, VisualValidationError


class VisualSQLiteStore:
    """Metadata-only VKI registry. Image binaries belong in rights-aware object storage."""

    SCHEMA_VERSION = 4

    def __init__(self, path: str | Path):
        self.path = Path(path).expanduser()
        secure_database_file(self.path)
        self._initialize()

    @contextmanager
    def _connect(self):
        db = sqlite3.connect(str(self.path), timeout=10)
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA foreign_keys = ON")
        db.execute("PRAGMA busy_timeout = 10000")
        try:
            with db:
                yield db
        finally:
            db.close()

    def _initialize(self):
        with self._connect() as db:
            version = db.execute("PRAGMA user_version").fetchone()[0]
            if version > self.SCHEMA_VERSION:
                raise VisualValidationError(f"database schema {version} is newer than supported {self.SCHEMA_VERSION}")
            db.execute("PRAGMA journal_mode = WAL")
            db.execute("PRAGMA synchronous = FULL")
            db.execute("""
                CREATE TABLE IF NOT EXISTS visual_assets (
                    id TEXT PRIMARY KEY,
                    primary_domain TEXT NOT NULL,
                    visual_type TEXT NOT NULL,
                    modality TEXT NOT NULL,
                    journal_verification TEXT NOT NULL,
                    quartile_system TEXT,
                    quartile TEXT,
                    rights_status TEXT NOT NULL,
                    status TEXT NOT NULL,
                    sha256 TEXT,
                    payload TEXT NOT NULL,
                    created_at TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                )
            """)
            db.execute("CREATE INDEX IF NOT EXISTS idx_visual_domain_status ON visual_assets(primary_domain, status)")
            db.execute("CREATE INDEX IF NOT EXISTS idx_visual_q1 ON visual_assets(quartile_system, quartile, journal_verification)")
            # Atomic uniqueness closes the check-then-insert race; NULL hashes remain allowed.
            db.execute("""
                CREATE TABLE IF NOT EXISTS visual_audit (
                    event_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    asset_id TEXT NOT NULL REFERENCES visual_assets(id),
                    from_status TEXT NOT NULL,
                    to_status TEXT NOT NULL,
                    actor_id TEXT NOT NULL,
                    actor_role TEXT NOT NULL,
                    reason TEXT NOT NULL,
                    occurred_at TEXT NOT NULL,
                    actor_issuer TEXT NOT NULL DEFAULT '',
                    actor_client_id TEXT NOT NULL DEFAULT '',
                    actor_token_id TEXT,
                    actor_auth_time INTEGER,
                    actor_issued_at INTEGER,
                    actor_expires_at INTEGER,
                    actor_audience TEXT NOT NULL DEFAULT '[]',
                    actor_amr TEXT NOT NULL DEFAULT '[]',
                    authorization_decision TEXT NOT NULL DEFAULT 'ALLOW'
                )
            """)
            db.execute("CREATE INDEX IF NOT EXISTS idx_visual_audit_asset ON visual_audit(asset_id, event_id)")
            db.execute("""
                CREATE TABLE IF NOT EXISTS provenance_snapshots (
                    snapshot_id TEXT PRIMARY KEY,
                    asset_id TEXT NOT NULL REFERENCES visual_assets(id),
                    verification_type TEXT NOT NULL CHECK(verification_type IN ('ARTICLE_SOURCE','JOURNAL_RANKING')),
                    provider TEXT NOT NULL,
                    request_url TEXT NOT NULL,
                    final_url TEXT NOT NULL,
                    retrieved_at TEXT NOT NULL,
                    http_status INTEGER NOT NULL,
                    content_type TEXT NOT NULL,
                    payload_sha256 TEXT NOT NULL,
                    snapshot_payload TEXT NOT NULL,
                    source_response_sha256 TEXT NOT NULL,
                    normalized_payload TEXT NOT NULL,
                    actor_issuer TEXT NOT NULL,
                    actor_subject TEXT NOT NULL,
                    actor_client_id TEXT NOT NULL,
                    actor_role TEXT NOT NULL,
                    UNIQUE(asset_id, verification_type, provider, payload_sha256)
                )
            """)
            db.execute("CREATE INDEX IF NOT EXISTS idx_provenance_asset_type ON provenance_snapshots(asset_id, verification_type)")
            db.execute("""CREATE TRIGGER IF NOT EXISTS provenance_snapshots_no_update
                BEFORE UPDATE ON provenance_snapshots BEGIN
                SELECT RAISE(ABORT, 'provenance snapshots are immutable');
            END""")
            db.execute("""CREATE TRIGGER IF NOT EXISTS provenance_snapshots_no_delete
                BEFORE DELETE ON provenance_snapshots BEGIN
                SELECT RAISE(ABORT, 'provenance snapshots are immutable');
            END""")
            db.execute("""CREATE TRIGGER IF NOT EXISTS visual_audit_no_update
                BEFORE UPDATE ON visual_audit BEGIN
                SELECT RAISE(ABORT, 'visual audit events are immutable');
            END""")
            db.execute("""CREATE TRIGGER IF NOT EXISTS visual_audit_no_delete
                BEFORE DELETE ON visual_audit BEGIN
                SELECT RAISE(ABORT, 'visual audit events are immutable');
            END""")
            # INSERT OR REPLACE deletes the old row without firing a DELETE trigger.
            db.execute("""CREATE TRIGGER IF NOT EXISTS visual_audit_no_replace
                BEFORE INSERT ON visual_audit
                WHEN EXISTS (SELECT 1 FROM visual_audit WHERE event_id = NEW.event_id) BEGIN
                SELECT RAISE(ABORT, 'visual audit events are immutable');
            END""")
            # IGNORE keeps the existing row, so re-verification stays idempotent.
            db.execute("""CREATE TRIGGER IF NOT EXISTS provenance_snapshots_no_replace
                BEFORE INSERT ON provenance_snapshots
                WHEN EXISTS (SELECT 1 FROM provenance_snapshots WHERE snapshot_id = NEW.snapshot_id
                    OR (asset_id = NEW.asset_id AND verification_type = NEW.verification_type
                        AND provider = NEW.provider AND payload_sha256 = NEW.payload_sha256)) BEGIN
                SELECT RAISE(IGNORE);
            END""")
            db.execute("""
                CREATE UNIQUE INDEX IF NOT EXISTS ux_visual_sha256
                ON visual_assets(lower(sha256))
                WHERE sha256 IS NOT NULL
            """)
            snapshot_columns = {row["name"] for row in db.execute("PRAGMA table_info(provenance_snapshots)").fetchall()}
            if "raw_payload" in snapshot_columns and "snapshot_payload" not in snapshot_columns:
                db.execute("ALTER TABLE provenance_snapshots ADD COLUMN snapshot_payload TEXT NOT NULL DEFAULT '{}'")
                db.execute("ALTER TABLE provenance_snapshots ADD COLUMN source_response_sha256 TEXT NOT NULL DEFAULT ''")
                # Existing v3 snapshots may contain publisher abstracts. Retain only the
                # normalized bibliographic/ranking fields and preserve the original response hash.
                db.execute("DROP TRIGGER IF EXISTS provenance_snapshots_no_update")
                legacy_rows = db.execute("SELECT snapshot_id, payload_sha256, normalized_payload FROM provenance_snapshots").fetchall()
                for legacy in legacy_rows:
                    source_hash = legacy["payload_sha256"]
                    normalized_text = json.dumps({
                        "normalized_payload": json.loads(legacy["normalized_payload"]),
                        "source_response_sha256": source_hash,
                    }, ensure_ascii=False, sort_keys=True)
                    sanitized_hash = hashlib.sha256(normalized_text.encode("utf-8")).hexdigest()
                    db.execute("""UPDATE provenance_snapshots
                        SET snapshot_payload=?, source_response_sha256=?, payload_sha256=?, raw_payload='{}'
                        WHERE snapshot_id=?""",
                        (normalized_text, source_hash, sanitized_hash, legacy["snapshot_id"]))
                db.execute("""CREATE TRIGGER IF NOT EXISTS provenance_snapshots_no_update
                    BEFORE UPDATE ON provenance_snapshots BEGIN
                    SELECT RAISE(ABORT, 'provenance snapshots are immutable');
                END""")
            if version == 1:
                additions = {
                    "actor_issuer": "TEXT NOT NULL DEFAULT ''",
                    "actor_client_id": "TEXT NOT NULL DEFAULT ''",
                    "actor_token_id": "TEXT",
                    "actor_auth_time": "INTEGER",
                    "actor_issued_at": "INTEGER",
                    "actor_expires_at": "INTEGER",
                    "actor_audience": "TEXT NOT NULL DEFAULT '[]'",
                    "actor_amr": "TEXT NOT NULL DEFAULT '[]'",
                    "authorization_decision": "TEXT NOT NULL DEFAULT 'ALLOW'",
                }
                existing = {row["name"] for row in db.execute("PRAGMA table_info(visual_audit)").fetchall()}
                for column, declaration in additions.items():
                    if column not in existing:
                        db.execute(f"ALTER TABLE visual_audit ADD COLUMN {column} {declaration}")
                # Never relabel historical actor strings as IAM-authenticated events.
                db.execute("DROP TRIGGER IF EXISTS visual_audit_no_update")
                db.execute("""UPDATE visual_audit
                    SET authorization_decision='LEGACY_UNVERIFIED'
                    WHERE actor_issuer='' OR actor_issuer IS NULL""")
                db.execute("""CREATE TRIGGER visual_audit_no_update
                    BEFORE UPDATE ON visual_audit BEGIN
                    SELECT RAISE(ABORT, 'visual audit events are immutable');
                END""")
            db.execute(f"PRAGMA user_version = {self.SCHEMA_VERSION}")

    @staticmethod
    def _audit_identity(actor):
        import json
        return (
            actor.subject, actor.issuer, actor.client_id, actor.token_id,
            actor.auth_time, actor.issued_at, actor.expires_at,
            json.dumps(list(actor.audience), ensure_ascii=False),
            json.dumps(list(actor.amr), ensure_ascii=False),
        )

    def put(self, asset: VisualAsset, *, actor, actor_role: str, reason: str) -> None:
        asset.validate()
        if asset.status != "DRAFT":
            raise VisualValidationError("new visual assets must enter the registry as DRAFT; use governed transitions")
        if (asset.article_source_verification != "unverified" or asset.journal_verification != "unverified"
                or asset.article_source_snapshot_ids or asset.ranking_snapshot_ids):
            raise VisualValidationError("new records cannot self-assert provider verification; use authenticated verification services")
        if not actor or not actor.subject or not actor.issuer or not actor.client_id:
            raise VisualValidationError("authenticated IAM actor is required for registry writes")
        if not actor_role or not reason:
            raise VisualValidationError("actor role and audit reason are required")
        payload = json.dumps(asset.to_dict(), ensure_ascii=False, sort_keys=True)
        try:
            with self._connect() as db:
                db.execute("BEGIN IMMEDIATE")
                db.execute("""
                    INSERT INTO visual_assets
                    (id, primary_domain, visual_type, modality, journal_verification,
                     quartile_system, quartile, rights_status, status, sha256, payload, created_at, updated_at)
                    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)
                """, (asset.id, asset.primary_domain, asset.visual_type, asset.modality,
                      asset.journal_verification, asset.quartile_system, asset.quartile,
                      asset.rights_status, asset.status, asset.sha256, payload,
                      asset.created_at, asset.updated_at))
                identity = self._audit_identity(actor)
                db.execute("""INSERT INTO visual_audit
                    (asset_id, from_status, to_status, actor_id, actor_role, reason, occurred_at,
                     actor_issuer, actor_client_id, actor_token_id, actor_auth_time,
                     actor_issued_at, actor_expires_at, actor_audience, actor_amr, authorization_decision)
                    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                    (asset.id, "NONE", "DRAFT", identity[0], actor_role, reason, asset.created_at,
                     identity[1], identity[2], identity[3], identity[4], identity[5], identity[6],
                     identity[7], identity[8], "ALLOW"))
        except sqlite3.IntegrityError as exc:
            if asset.sha256:
                existing = self.find_hash(asset.sha256)
                if existing:
                    raise VisualValidationError(
                        f"duplicate content hash: already registered as {existing}"
                    ) from exc
            raise VisualValidationError(f"visual asset already exists: {asset.id}") from exc

    def transition(self, asset: VisualAsset, expected_status: str, actor, actor_role: str,
                   reason: str, occurred_at: str, *, expected_payload: Optional[str] = None) -> None:
        asset.validate()
        if not actor or not actor.subject or not actor.issuer or not actor.client_id:
            raise VisualValidationError("authenticated IAM actor is required for lifecycle transitions")
        payload = json.dumps(asset.to_dict(), ensure_ascii=False, sort_keys=True)
        with self._connect() as db:
            db.execute("BEGIN IMMEDIATE")
            row = db.execute("SELECT status, payload FROM visual_assets WHERE id=?", (asset.id,)).fetchone()
            if row is None:
                raise VisualValidationError(f"visual asset not found: {asset.id}")
            if row["status"] != expected_status:
                raise VisualValidationError("asset status changed concurrently; reload before retrying")
            self._require_unchanged(row, expected_payload)
            db.execute("UPDATE visual_assets SET status=?, rights_status=?, payload=?, updated_at=? WHERE id=?",
                       (asset.status, asset.rights_status, payload, occurred_at, asset.id))
            identity = self._audit_identity(actor)
            db.execute("""INSERT INTO visual_audit
                (asset_id, from_status, to_status, actor_id, actor_role, reason, occurred_at,
                 actor_issuer, actor_client_id, actor_token_id, actor_auth_time,
                 actor_issued_at, actor_expires_at, actor_audience, actor_amr, authorization_decision)
                VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                (asset.id, expected_status, asset.status, identity[0], actor_role, reason, occurred_at,
                 identity[1], identity[2], identity[3], identity[4], identity[5], identity[6],
                 identity[7], identity[8], "ALLOW"))

    @staticmethod
    def _require_unchanged(row, expected_payload: Optional[str]) -> None:
        """Refuse to overwrite a change made after the caller read the asset."""
        if expected_payload is None:
            return
        # Compare content, not text: a row from an older version may lack newer fields.
        stored = VisualAsset.from_dict(json.loads(row["payload"])).to_dict()
        if stored != json.loads(expected_payload):
            raise VisualValidationError("asset changed concurrently; reload before retrying")

    def audit_history(self, asset_id: str):
        with self._connect() as db:
            rows = db.execute("""SELECT event_id, asset_id, from_status, to_status,
                actor_id, actor_role, reason, occurred_at, actor_issuer, actor_client_id,
                actor_token_id, actor_auth_time, actor_issued_at, actor_expires_at,
                actor_audience, actor_amr, authorization_decision
                FROM visual_audit WHERE asset_id=? ORDER BY event_id""", (asset_id,)).fetchall()
        return [dict(row) for row in rows]

    def integrity_check(self) -> str:
        with self._connect() as db:
            result = db.execute("PRAGMA integrity_check").fetchone()[0]
        return result

    def backup(self, destination: str | Path) -> Path:
        target = Path(destination).expanduser()
        target.parent.mkdir(parents=True, exist_ok=True)
        if target.resolve() == self.path.resolve():
            raise VisualValidationError("backup destination must differ from source database")
        fd, temporary_name = tempfile.mkstemp(prefix=target.name + ".", suffix=".tmp", dir=str(target.parent))
        os.close(fd)
        temporary = Path(temporary_name)
        try:
            with self._connect() as source:
                backup_db = sqlite3.connect(str(temporary))
                try:
                    source.backup(backup_db)
                    integrity = backup_db.execute("PRAGMA integrity_check").fetchone()[0]
                    if integrity != "ok":
                        raise VisualValidationError(f"backup integrity check failed: {integrity}")
                finally:
                    backup_db.close()
            os.replace(temporary, target)
            return target
        except Exception:
            if temporary.exists():
                temporary.unlink()
            raise

    @classmethod
    def restore(
        cls, backup_source: str | Path, destination: str | Path,
        *, permission_check: Optional[Callable[[Path], bool]] = None,
    ) -> "VisualSQLiteStore":
        """Restore into a new path using exclusive publication; never overwrite an existing path.

        Security-sensitive callers may supply a fail-closed validator for the
        staging file's effective permissions before SQLite writes plaintext to it.
        """
        source_path = Path(backup_source).expanduser()
        target = Path(destination).expanduser()
        target.parent.mkdir(parents=True, exist_ok=True)
        if not source_path.is_file() or source_path.is_symlink():
            raise VisualValidationError("backup source must be an existing regular non-symlink file")
        if source_path.resolve() == target.resolve():
            raise VisualValidationError("restore destination must differ from backup source")
        if target.exists() or target.is_symlink():
            raise VisualValidationError("restore destination must not exist; refusing to overwrite a registry")
        fd, temporary_name = tempfile.mkstemp(prefix=target.name + ".", suffix=".restore.tmp", dir=str(target.parent))
        os.close(fd)
        temporary = Path(temporary_name)
        published = False
        try:
            if permission_check is not None and not permission_check(temporary):
                raise VisualValidationError("restore staging file permissions are not restricted to trusted principals")
            source = sqlite3.connect(str(source_path))
            restored = sqlite3.connect(str(temporary))
            try:
                source.backup(restored)
                integrity = restored.execute("PRAGMA integrity_check").fetchone()[0]
                if integrity != "ok":
                    raise VisualValidationError(f"restore integrity check failed: {integrity}")
            finally:
                restored.close()
                source.close()
            # A hard link is an atomic no-replace publication on the same filesystem.
            # Unlike os.replace(), it cannot clobber a path created after the preflight check.
            try:
                os.link(str(temporary), str(target))
            except FileExistsError as exc:
                raise VisualValidationError("restore destination appeared during publication; refusing to overwrite") from exc
            except OSError as exc:
                raise VisualValidationError("filesystem does not support safe exclusive restore publication") from exc
            published = True
            temporary.unlink()
            result = cls(target)
            if result.integrity_check() != "ok":
                raise VisualValidationError("restored database failed post-restore integrity check")
            return result
        except Exception as exc:
            if temporary.exists():
                temporary.unlink()
            if published:
                # Never unlink by pathname after publication: another process may have
                # replaced the path, and pathname cleanup could delete its unrelated file.
                raise VisualValidationError(
                    f"restore failed after publishing to {target}; the published path was retained "
                    "for explicit inspection/quarantine and was not automatically deleted"
                ) from exc
            raise

    def export_json(self, destination: str | Path) -> Path:
        target = Path(destination).expanduser()
        target.parent.mkdir(parents=True, exist_ok=True)
        bundle = {
            "schema_version": "1.0",
            "exported_at": __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(),
            "content_type": "metadata-only",
            "assets": [asset.to_dict() for asset in self.list()],
            "audit_events": self.audit_all(),
            "provenance_snapshots": self.provenance_snapshots_all(include_raw=True),
        }
        fd, temp_name = tempfile.mkstemp(prefix=target.name + ".", suffix=".tmp", dir=str(target.parent))
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as stream:
                json.dump(bundle, stream, ensure_ascii=False, sort_keys=True, indent=2)
                stream.flush()
                os.fsync(stream.fileno())
            os.replace(temp_name, target)
        except Exception:
            if os.path.exists(temp_name):
                os.unlink(temp_name)
            raise
        return target

    def audit_all(self):
        with self._connect() as db:
            rows = db.execute("""SELECT event_id, asset_id, from_status, to_status,
                actor_id, actor_role, reason, occurred_at, actor_issuer, actor_client_id,
                actor_token_id, actor_auth_time, actor_issued_at, actor_expires_at,
                actor_audience, actor_amr, authorization_decision
                FROM visual_audit ORDER BY event_id""").fetchall()
        return [dict(row) for row in rows]

    def persist_provenance(self, asset: VisualAsset, snapshots: List[dict], *,
                           verification_type: str, actor, actor_role: str, reason: str,
                           expected_payload: Optional[str] = None,
                           print_year_confirmed: bool = False) -> List[str]:
        if verification_type not in {"ARTICLE_SOURCE", "JOURNAL_RANKING"} or not snapshots:
            raise VisualValidationError("a supported provenance type and at least one provider snapshot are required")
        if not actor or not actor.subject or not actor.issuer or not actor.client_id:
            raise VisualValidationError("authenticated IAM actor is required to persist provenance")
        if any(not isinstance(snapshot, dict) for snapshot in snapshots):
            raise VisualValidationError("provider snapshots must be objects")
        providers = [snapshot.get("provider") for snapshot in snapshots]
        if verification_type == "ARTICLE_SOURCE" and (
            len(providers) != 3 or set(providers) != {"CROSSREF", "PUBMED", "PUBLISHER_FIGURE"}
        ):
            raise VisualValidationError("article provenance must persist exactly one Crossref, PubMed and publisher figure-caption snapshot")
        if verification_type == "JOURNAL_RANKING" and len(snapshots) != 1:
            raise VisualValidationError("each journal ranking verification must persist exactly one provider snapshot")
        records = {snapshot["provider"]: snapshot.get("normalized_payload") for snapshot in snapshots}
        paired = all(isinstance(records.get(name), dict) for name in ("CROSSREF", "PUBMED"))
        issns = linked_issns(records["CROSSREF"], records["PUBMED"]) if paired else set()
        # The statement of the verifier counts only where the records show this one difference.
        print_year = print_year_confirmed and paired and print_year_only(records["CROSSREF"], records["PUBMED"])
        snapshot_ids = []
        with self._connect() as db:
            db.execute("BEGIN IMMEDIATE")
            row = db.execute("SELECT status, payload FROM visual_assets WHERE id=?", (asset.id,)).fetchone()
            if row is None:
                raise VisualValidationError(f"visual asset not found: {asset.id}")
            if row["status"] != "DRAFT":
                raise VisualValidationError("provenance can only be updated while the asset is DRAFT")
            self._require_unchanged(row, expected_payload)
            for snapshot in snapshots:
                snapshot_payload = snapshot["snapshot_payload"]
                snapshot_bytes = snapshot_payload.encode("utf-8")
                if len(snapshot_bytes) > 2_000_000:
                    raise VisualValidationError("provider snapshot exceeds the 2 MB metadata limit")
                digest = hashlib.sha256(snapshot_bytes).hexdigest()
                if digest != snapshot["payload_sha256"]:
                    raise VisualValidationError("provider snapshot SHA-256 does not match its sanitized snapshot payload")
                try:
                    normalized = snapshot["normalized_payload"]
                    if not isinstance(normalized, dict) or json.loads(snapshot_payload) != normalized:
                        raise ValueError("snapshot payload does not match normalized payload")
                except (KeyError, TypeError, ValueError) as exc:
                    raise VisualValidationError("provider snapshot payload must exactly match its normalized evidence") from exc
                if verification_type == "ARTICLE_SOURCE":
                    provider = snapshot["provider"]
                    if provider in {"CROSSREF", "PUBMED"}:
                        if (normalize_title(normalized.get("title")) != normalize_title(asset.article_title)
                                or not journal_matches(normalized, asset.journal_title, asset.journal_issn,
                                                       issns if provider == "PUBMED" else set())
                                or (normalized.get("publication_year") != asset.publication_year
                                    and not (print_year and provider == "CROSSREF"))):
                            raise VisualValidationError("article provider snapshot does not match declared title, journal and year")
                        if asset.article_doi and str(normalized.get("doi", "")).casefold() != asset.article_doi.casefold():
                            raise VisualValidationError("article provider snapshot DOI does not match the declared DOI")
                        if provider == "PUBMED" and asset.article_pmid and str(normalized.get("pmid", "")) != asset.article_pmid:
                            raise VisualValidationError("PubMed snapshot PMID does not match the declared PMID")
                    else:
                        expected_figure = (normalized.get("original_caption") == asset.original_caption
                            and normalized.get("figure_number") == asset.figure_number
                            and normalized.get("figure_source_url") == asset.figure_source_url
                            and normalized.get("article_title") == asset.article_title)
                        if not expected_figure:
                            raise VisualValidationError("publisher figure snapshot does not match the declared figure and caption")
                else:
                    provider = snapshot["provider"]
                    matches = [record for record in asset.ranking_records
                        if record.get("provider") == provider and record.get("snapshot_sha256") == digest]
                    if len(matches) != 1:
                        raise VisualValidationError("ranking snapshot must map to exactly one normalized ranking record")
                    record = matches[0]
                    snapshot_issn = "".join(ch for ch in str(normalized.get("issn", "")).upper() if ch.isalnum())
                    record_issn = "".join(ch for ch in str(record.get("issn", "")).upper() if ch.isalnum())
                    if (snapshot_issn != record_issn
                            or str(normalized.get("journal_title", "")).casefold().strip()
                               != str(record.get("journal_title", "")).casefold().strip()
                            or normalized.get("ranking_year") != record.get("ranking_year")
                            or " ".join(str(normalized.get("subject_category", "")).casefold().split())
                               != " ".join(str(record.get("subject_category", "")).casefold().split())
                            or normalized.get("quartile") != record.get("quartile")):
                        raise VisualValidationError("ranking snapshot and normalized journal ranking record disagree")
                source_digest = snapshot.get("source_response_sha256", digest)
                if (not isinstance(source_digest, str) or len(source_digest) != 64
                        or any(ch not in "0123456789abcdefABCDEF" for ch in source_digest)):
                    raise VisualValidationError("original provider response SHA-256 is invalid")
                allowed_providers = ({"CROSSREF", "PUBMED", "PUBLISHER_FIGURE"} if verification_type == "ARTICLE_SOURCE"
                                     else {"JCR_JIF", "JCR_JCI", "SCIMAGO_SJR"})
                if snapshot.get("provider") not in allowed_providers or snapshot.get("http_status") != 200:
                    raise VisualValidationError("provider identity or HTTP status is not accepted")
                for url_field in ("request_url", "final_url"):
                    parsed_url = urlsplit(snapshot.get(url_field, ""))
                    if parsed_url.scheme != "https" or not parsed_url.hostname or parsed_url.username or parsed_url.password:
                        raise VisualValidationError("provider snapshot URLs must be HTTPS without embedded credentials")
                try:
                    retrieved = datetime.fromisoformat(snapshot["retrieved_at"].replace("Z", "+00:00"))
                except (TypeError, ValueError, AttributeError) as exc:
                    raise VisualValidationError("provider snapshot retrieval time must be ISO-8601") from exc
                if retrieved.tzinfo is None:
                    raise VisualValidationError("provider snapshot retrieval time must include a timezone")
                snapshot_id = "VKS-" + hashlib.sha256(
                    (asset.id + verification_type + snapshot["provider"] + digest).encode("utf-8")
                ).hexdigest()[:32]
                snapshot_ids.append(snapshot_id)
                db.execute("""INSERT OR IGNORE INTO provenance_snapshots
                    (snapshot_id, asset_id, verification_type, provider, request_url, final_url,
                     retrieved_at, http_status, content_type, payload_sha256, snapshot_payload,
                     source_response_sha256, normalized_payload, actor_issuer, actor_subject,
                     actor_client_id, actor_role)
                    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                    (snapshot_id, asset.id, verification_type, snapshot["provider"],
                     snapshot["request_url"], snapshot["final_url"], snapshot["retrieved_at"],
                     snapshot["http_status"], snapshot["content_type"], digest, snapshot_payload,
                     source_digest,
                     json.dumps(snapshot["normalized_payload"], ensure_ascii=False, sort_keys=True),
                     actor.issuer, actor.subject, actor.client_id, actor_role))
            if verification_type == "ARTICLE_SOURCE":
                asset.article_source_snapshot_ids = sorted(set(asset.article_source_snapshot_ids + snapshot_ids))
            else:
                asset.ranking_snapshot_ids = sorted(set(asset.ranking_snapshot_ids + snapshot_ids))
            asset.updated_at = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
            asset.validate()
            payload = json.dumps(asset.to_dict(), ensure_ascii=False, sort_keys=True)
            db.execute("""UPDATE visual_assets SET journal_verification=?, quartile_system=?, quartile=?,
                status=?, payload=?, updated_at=? WHERE id=?""",
                (asset.journal_verification, asset.quartile_system, asset.quartile,
                 asset.status, payload, asset.updated_at, asset.id))
            identity = self._audit_identity(actor)
            db.execute("""INSERT INTO visual_audit
                (asset_id, from_status, to_status, actor_id, actor_role, reason, occurred_at,
                 actor_issuer, actor_client_id, actor_token_id, actor_auth_time,
                 actor_issued_at, actor_expires_at, actor_audience, actor_amr, authorization_decision)
                VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                (asset.id, asset.status, asset.status, identity[0], actor_role,
                 reason, asset.updated_at, identity[1], identity[2], identity[3],
                 identity[4], identity[5], identity[6], identity[7], identity[8], "ALLOW"))
        return snapshot_ids

    def provenance_snapshots(self, asset_id: str, verification_type: Optional[str] = None):
        with self._connect() as db:
            if verification_type:
                rows = db.execute("""SELECT * FROM provenance_snapshots
                    WHERE asset_id=? AND verification_type=? ORDER BY retrieved_at, snapshot_id""",
                    (asset_id, verification_type)).fetchall()
            else:
                rows = db.execute("""SELECT * FROM provenance_snapshots
                    WHERE asset_id=? ORDER BY retrieved_at, snapshot_id""", (asset_id,)).fetchall()
        result = []
        for row in rows:
            item = dict(row)
            item["normalized_payload"] = json.loads(item["normalized_payload"])
            item.pop("snapshot_payload", None)
            result.append(item)
        return result

    def provenance_snapshots_all(self, include_raw: bool = False):
        with self._connect() as db:
            rows = db.execute("SELECT * FROM provenance_snapshots ORDER BY asset_id, retrieved_at, snapshot_id").fetchall()
        result = []
        for row in rows:
            item = dict(row)
            item["normalized_payload"] = json.loads(item["normalized_payload"])
            if not include_raw:
                item.pop("snapshot_payload", None)
            result.append(item)
        return result

    def get(self, asset_id: str) -> Optional[VisualAsset]:
        with self._connect() as db:
            row = db.execute("SELECT payload FROM visual_assets WHERE id=?", (asset_id,)).fetchone()
        return VisualAsset.from_dict(json.loads(row["payload"])) if row else None

    def list(self) -> List[VisualAsset]:
        with self._connect() as db:
            rows = db.execute("SELECT payload FROM visual_assets ORDER BY id").fetchall()
        return [VisualAsset.from_dict(json.loads(row["payload"])) for row in rows]

    def find_hash(self, sha256: str) -> Optional[str]:
        with self._connect() as db:
            row = db.execute("SELECT id FROM visual_assets WHERE lower(sha256)=lower(?) LIMIT 1", (sha256,)).fetchone()
        return row["id"] if row else None

    def stats(self):
        with self._connect() as db:
            total = db.execute("SELECT COUNT(*) FROM visual_assets").fetchone()[0]
            provenance_snapshot_count = db.execute("SELECT COUNT(*) FROM provenance_snapshots").fetchone()[0]
            domains = db.execute("SELECT primary_domain, COUNT(*) AS n FROM visual_assets GROUP BY primary_domain ORDER BY primary_domain").fetchall()
            rights = db.execute("SELECT rights_status, COUNT(*) AS n FROM visual_assets GROUP BY rights_status ORDER BY rights_status").fetchall()
            statuses = db.execute("SELECT status, COUNT(*) AS n FROM visual_assets GROUP BY status ORDER BY status").fetchall()
            verified_q1 = db.execute("""
                SELECT COUNT(*) FROM visual_assets
                WHERE journal_verification='verified' AND quartile='Q1'
                  AND quartile_system IN ('JCR_JIF','JCR_JCI','SCIMAGO_SJR')
                  AND json_extract(payload, '$.ranking_year') IS NOT NULL
                  AND json_extract(payload, '$.subject_category') IS NOT NULL
                  AND json_extract(payload, '$.quartile_evidence_url') IS NOT NULL
                  AND json_extract(payload, '$.journal_verifier') IS NOT NULL
                  AND json_extract(payload, '$.journal_verified_at') IS NOT NULL
                  AND json_extract(payload, '$.article_source_verification')='verified'
                  AND json_extract(payload, '$.article_source_verifier') IS NOT NULL
                  AND json_extract(payload, '$.article_source_verified_at') IS NOT NULL
                  AND json_extract(payload, '$.article_source_evidence_url') IS NOT NULL
                  AND json_extract(payload, '$.article_source_record_title') IS NOT NULL
                  AND json_extract(payload, '$.article_source_record_journal') IS NOT NULL
                  AND json_extract(payload, '$.article_source_record_year') IS NOT NULL
                  AND json_extract(payload, '$.article_source_record_url') IS NOT NULL
                  AND json_extract(payload, '$.figure_source_url') IS NOT NULL
                  AND json_extract(payload, '$.figure_caption_evidence_url') IS NOT NULL
                  AND json_extract(payload, '$.figure_caption_verified_by') IS NOT NULL
                  AND json_extract(payload, '$.figure_caption_verified_at') IS NOT NULL
                  AND json_extract(payload, '$.article_source_verifier') != json_extract(payload, '$.journal_verifier')
                  AND json_array_length(json_extract(payload, '$.article_source_snapshot_ids')) > 0
                  AND json_array_length(json_extract(payload, '$.ranking_snapshot_ids')) > 0
                  AND EXISTS (SELECT 1 FROM provenance_snapshots p WHERE p.asset_id=visual_assets.id AND p.verification_type='ARTICLE_SOURCE')
                  AND EXISTS (SELECT 1 FROM provenance_snapshots p WHERE p.asset_id=visual_assets.id AND p.verification_type='JOURNAL_RANKING')
            """).fetchone()[0]
            article_sources_verified = db.execute("""
                SELECT COUNT(*) FROM visual_assets
                WHERE json_extract(payload, '$.article_source_verification')='verified'
                  AND json_extract(payload, '$.article_source_verifier') IS NOT NULL
                  AND json_extract(payload, '$.article_source_verified_at') IS NOT NULL
                  AND json_extract(payload, '$.article_source_evidence_url') IS NOT NULL
                  AND json_extract(payload, '$.article_source_record_title') IS NOT NULL
                  AND json_extract(payload, '$.article_source_record_journal') IS NOT NULL
                  AND json_extract(payload, '$.article_source_record_year') IS NOT NULL
                  AND json_extract(payload, '$.article_source_record_url') IS NOT NULL
                  AND json_extract(payload, '$.figure_source_url') IS NOT NULL
                  AND json_extract(payload, '$.figure_caption_evidence_url') IS NOT NULL
                  AND json_extract(payload, '$.figure_caption_verified_by') IS NOT NULL
                  AND json_extract(payload, '$.figure_caption_verified_at') IS NOT NULL
                  AND json_array_length(json_extract(payload, '$.article_source_snapshot_ids')) > 0
                  AND EXISTS (SELECT 1 FROM provenance_snapshots p WHERE p.asset_id=visual_assets.id AND p.verification_type='ARTICLE_SOURCE')
            """).fetchone()[0]
            rights_by_action_rows = db.execute("""
                SELECT action.value AS action, COUNT(*) AS n
                FROM visual_assets AS assets, json_each(assets.payload, '$.permitted_uses') AS action
                WHERE assets.status IN ('RIGHTS_CLEARED','APPROVED_REFERENCE')
                  AND assets.rights_status IN ('open_license','permission_granted')
                  AND json_extract(assets.payload, '$.rights_scope')='figure'
                  AND json_extract(assets.payload, '$.rights_evidence_url') IS NOT NULL
                  AND json_extract(assets.payload, '$.rights_reviewer') IS NOT NULL
                  AND json_extract(assets.payload, '$.rights_reviewed_at') IS NOT NULL
                  AND ((assets.rights_status='open_license' AND json_extract(assets.payload, '$.license_url') IS NOT NULL)
                    OR (assets.rights_status='permission_granted' AND json_extract(assets.payload, '$.permission_reference') IS NOT NULL))
                GROUP BY action.value
            """).fetchall()
            rights_cleared = db.execute("""
                SELECT COUNT(*) FROM visual_assets
                WHERE status IN ('RIGHTS_CLEARED','APPROVED_REFERENCE')
                  AND rights_status IN ('open_license','permission_granted')
                  AND json_extract(payload, '$.rights_evidence_url') IS NOT NULL
                  AND json_extract(payload, '$.rights_scope')='figure'
                  AND json_array_length(json_extract(payload, '$.permitted_uses')) > 0
                  AND json_extract(payload, '$.rights_reviewer') IS NOT NULL
                  AND json_extract(payload, '$.rights_reviewed_at') IS NOT NULL
                  AND ((rights_status='open_license' AND json_extract(payload, '$.license_url') IS NOT NULL)
                    OR (rights_status='permission_granted' AND json_extract(payload, '$.permission_reference') IS NOT NULL))
            """).fetchone()[0]
        result = {
            "total": total,
            "provenance_snapshot_count": provenance_snapshot_count,
            "target": 10000,
            "progress": round(total / 10000, 6),
            "verified_q1": verified_q1,
            "article_sources_verified": article_sources_verified,
            "rights_cleared": rights_cleared,
            "rights_by_action": {action: 0 for action in ("store", "display", "annotate", "distribute")},
            "by_domain": {**{f"D{i:02d}": 0 for i in range(1, 19)}, **{r["primary_domain"]: r["n"] for r in domains}},
            "by_rights": {r["rights_status"]: r["n"] for r in rights},
            "by_status": {r["status"]: r["n"] for r in statuses},
        }
        result["rights_by_action"].update({r["action"]: r["n"] for r in rights_by_action_rows})
        return result
