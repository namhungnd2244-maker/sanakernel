from __future__ import annotations

import hashlib
import json
from contextlib import contextmanager
import os
from pathlib import Path
import sqlite3
from typing import Any, Dict, List, Optional
from urllib.parse import quote

from .models import KnowledgeRecord, ValidationError, utc_now

GENESIS_HASH = "0" * 64

AUDIT_FIELDS = (
    "event_id", "record_id", "revision", "action", "from_status", "to_status",
    "payload_sha256", "actor_issuer", "actor_subject", "actor_client_id",
    "actor_token_id", "actor_auth_time", "actor_role", "reason", "occurred_at",
    "authorization_decision", "previous_hash",
)


def _abort(message: str) -> str:
    return f"BEGIN SELECT RAISE(ABORT, '{message}'); END"


# name -> (table, SQL after "CREATE TRIGGER <name>"). security_assurance compares
# these definitions verbatim, so a weakened trigger is reported as missing.
KNOWLEDGE_TRIGGERS = {
    "knowledge_audit_no_update": ("knowledge_audit",
        "BEFORE UPDATE ON knowledge_audit " + _abort("knowledge audit events are immutable")),
    "knowledge_audit_no_delete": ("knowledge_audit",
        "BEFORE DELETE ON knowledge_audit " + _abort("knowledge audit events are immutable")),
    # INSERT OR REPLACE removes the old row without firing a DELETE trigger.
    "knowledge_audit_no_replace": ("knowledge_audit",
        "BEFORE INSERT ON knowledge_audit WHEN EXISTS "  # nosec B608 - fixed text
        "(SELECT 1 FROM knowledge_audit WHERE event_id = NEW.event_id) "
        + _abort("knowledge audit events are immutable")),
    "knowledge_versions_no_update": ("knowledge_versions",
        "BEFORE UPDATE ON knowledge_versions " + _abort("knowledge versions are immutable")),
    "knowledge_versions_no_delete": ("knowledge_versions",
        "BEFORE DELETE ON knowledge_versions " + _abort("knowledge versions are immutable")),
    "knowledge_versions_no_replace": ("knowledge_versions",
        "BEFORE INSERT ON knowledge_versions WHEN EXISTS "  # nosec B608 - fixed text
        "(SELECT 1 FROM knowledge_versions WHERE record_id = NEW.record_id AND revision = NEW.revision) "
        + _abort("knowledge versions are immutable")),
    "knowledge_records_no_delete": ("knowledge_records",
        "BEFORE DELETE ON knowledge_records " + _abort("knowledge records are retired, never deleted")),
    "knowledge_records_enter_as_draft": ("knowledge_records",
        "BEFORE INSERT ON knowledge_records WHEN NEW.status <> 'DRAFT' OR NEW.revision <> 1 "  # nosec B608 - fixed text
        "OR EXISTS (SELECT 1 FROM knowledge_records WHERE id = NEW.id) "
        + _abort("knowledge records enter the registry once, as DRAFT revision 1")),
    "knowledge_records_versioned": ("knowledge_records",
        "BEFORE UPDATE ON knowledge_records WHEN NEW.id <> OLD.id OR NEW.revision <> OLD.revision + 1 "  # nosec B608 - fixed text
        "OR NOT EXISTS (SELECT 1 FROM knowledge_versions WHERE record_id = NEW.id "
        "AND revision = NEW.revision AND payload = NEW.payload) "
        "OR NOT EXISTS (SELECT 1 FROM knowledge_audit WHERE record_id = NEW.id "
        "AND revision = NEW.revision AND to_status = NEW.status) "
        + _abort("knowledge records change only through a versioned, audited revision")),
}


def secure_database_file(path: Path) -> None:
    """Create a new registry readable by its owner only; SQLite sidecars inherit the mode."""
    path.parent.mkdir(parents=True, exist_ok=True)
    try:
        os.close(os.open(str(path), os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600))
    except FileExistsError:
        pass


def serialize(record: KnowledgeRecord) -> str:
    return json.dumps(record.to_dict(), ensure_ascii=False, sort_keys=True)


def sha256_text(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def event_hash(event: Dict[str, Any]) -> str:
    material = {name: event[name] for name in AUDIT_FIELDS}
    return sha256_text(json.dumps(material, ensure_ascii=False, sort_keys=True, separators=(",", ":")))


def verify_history(records: List[Dict[str, Any]], versions: List[Dict[str, Any]],
                   events: List[Dict[str, Any]]) -> List[str]:
    """Check the hash chain and that every record equals its latest audited version.

    Works on plain rows, so an exported bundle is verifiable without SQLite.
    """
    problems = []
    previous = GENESIS_HASH
    audited = {}
    for event in events:
        if event["previous_hash"] != previous:
            problems.append(f"audit event {event['event_id']} is not linked to its predecessor")
        if event_hash(event) != event["event_hash"]:
            problems.append(f"audit event {event['event_id']} was altered")
        previous = event["event_hash"]
        audited[(event["record_id"], event["revision"])] = event
    latest: Dict[str, Dict[str, Any]] = {}
    for version in versions:
        key = (version["record_id"], version["revision"])
        event = audited.pop(key, None)
        if event is None:
            problems.append(f"{key[0]} revision {key[1]} has no audit event")
        elif sha256_text(version["payload"]) != event["payload_sha256"]:
            problems.append(f"{key[0]} revision {key[1]} content does not match its audit event")
        if version["revision"] > latest.get(key[0], {"revision": 0})["revision"]:
            latest[key[0]] = version
    problems.extend(f"{record_id} revision {revision} is missing from version history"
                    for record_id, revision in audited)
    for record in records:
        version = latest.pop(record["id"], None)
        if version is None or (version["revision"], version["payload"]) != (record["revision"], record["payload"]):
            problems.append(f"{record['id']} differs from its latest recorded version")
    problems.extend(f"{record_id} has history but no current record" for record_id in latest)
    return problems


class RegistryUpgradeRequired(ValidationError):
    """The registry has an older schema, and read-only access must not change it."""


class SQLiteStore:
    """Versioned knowledge store. Shares one database file with the VKI registry.

    The schema version lives in its own table: PRAGMA user_version belongs to the
    VKI registry in the same file.
    """

    SCHEMA_VERSION = 2

    def __init__(self, path: str | Path, *, read_only: bool = False):
        self.path = Path(path).expanduser()
        self.read_only = read_only
        if read_only:
            self._require_current_schema()
            return
        secure_database_file(self.path)
        self._initialize()

    @contextmanager
    def _connect(self):
        if self.read_only:
            uri = "file:" + quote(str(self.path.resolve())) + "?mode=ro"
            connection = sqlite3.connect(uri, uri=True, timeout=10)
        else:
            connection = sqlite3.connect(str(self.path), timeout=10)
        connection.row_factory = sqlite3.Row
        connection.execute("PRAGMA foreign_keys = ON")
        connection.execute("PRAGMA busy_timeout = 10000")
        try:
            with connection:
                yield connection
        finally:
            connection.close()

    def _require_current_schema(self):
        """Read-only access never upgrades: that would change the registry before any login."""
        with self._connect() as db:
            tables = {row[0] for row in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
            row = (db.execute("SELECT version FROM knowledge_schema WHERE singleton = 1").fetchone()
                   if "knowledge_schema" in tables else None)
        if row is None or row[0] != self.SCHEMA_VERSION:
            raise RegistryUpgradeRequired("this registry must be upgraded by a signed-in user before it can be read")

    def _initialize(self):
        with self._connect() as db:
            db.execute("PRAGMA journal_mode = WAL")
            db.execute("PRAGMA synchronous = FULL")
            db.execute("BEGIN IMMEDIATE")
            tables = {row[0] for row in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
            if "knowledge_schema" in tables:
                row = db.execute("SELECT version FROM knowledge_schema WHERE singleton = 1").fetchone()
                version = row[0] if row else 0
            else:
                version = 1 if "knowledge_records" in tables else 0
            if version > self.SCHEMA_VERSION:
                raise ValidationError(f"knowledge schema {version} is newer than supported {self.SCHEMA_VERSION}")
            db.execute("""CREATE TABLE IF NOT EXISTS knowledge_schema (
                singleton INTEGER PRIMARY KEY CHECK(singleton = 1), version INTEGER NOT NULL)""")
            db.execute("""CREATE TABLE IF NOT EXISTS knowledge_records (
                id TEXT PRIMARY KEY,
                domain TEXT NOT NULL,
                record_type TEXT NOT NULL,
                status TEXT NOT NULL,
                payload TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                revision INTEGER NOT NULL DEFAULT 1)""")
            db.execute("CREATE INDEX IF NOT EXISTS idx_knowledge_domain_status ON knowledge_records(domain, status)")
            db.execute("""CREATE TABLE IF NOT EXISTS knowledge_versions (
                record_id TEXT NOT NULL,
                revision INTEGER NOT NULL,
                payload TEXT NOT NULL,
                PRIMARY KEY(record_id, revision))""")
            db.execute("""CREATE TABLE IF NOT EXISTS knowledge_audit (
                event_id INTEGER PRIMARY KEY,
                record_id TEXT NOT NULL,
                revision INTEGER NOT NULL,
                action TEXT NOT NULL,
                from_status TEXT NOT NULL,
                to_status TEXT NOT NULL,
                payload_sha256 TEXT NOT NULL,
                actor_issuer TEXT NOT NULL,
                actor_subject TEXT NOT NULL,
                actor_client_id TEXT NOT NULL,
                actor_token_id TEXT,
                actor_auth_time INTEGER,
                actor_role TEXT NOT NULL,
                reason TEXT NOT NULL,
                occurred_at TEXT NOT NULL,
                authorization_decision TEXT NOT NULL,
                previous_hash TEXT NOT NULL,
                event_hash TEXT NOT NULL,
                UNIQUE(record_id, revision))""")
            if version == 1:
                self._migrate_v1(db)
            for name, (_table, body) in KNOWLEDGE_TRIGGERS.items():
                db.execute(f"CREATE TRIGGER IF NOT EXISTS {name} {body}")
            db.execute("INSERT OR REPLACE INTO knowledge_schema(singleton, version) VALUES(1, ?)",
                       (self.SCHEMA_VERSION,))

    def _migrate_v1(self, db):
        """v1 never authenticated anyone, so its reviews and approvals prove nothing.

        The original content is kept as revision 1; anything past DRAFT that is not
        already withdrawn returns to DRAFT for an authenticated review.
        """
        db.execute("ALTER TABLE knowledge_records ADD COLUMN revision INTEGER NOT NULL DEFAULT 1")
        for row in db.execute("SELECT id, status, payload FROM knowledge_records ORDER BY id").fetchall():
            self._append_history(db, row["id"], 1, row["payload"], action="MIGRATE_V1",
                                 from_status="NONE", to_status=row["status"], actor=None, actor_role="legacy",
                                 reason="Imported from the unauthenticated v1 registry",
                                 occurred_at=utc_now(), decision="LEGACY_UNVERIFIED")
            if row["status"] in {"DRAFT", "SUPERSEDED", "RETIRED"}:
                continue
            record = KnowledgeRecord.from_dict(json.loads(row["payload"]))
            record.status = "DRAFT"
            record.clear_review()
            record.updated_at = utc_now()
            payload = serialize(record)
            self._append_history(db, record.id, 2, payload, action="MIGRATE_V1",
                                 from_status=row["status"], to_status="DRAFT", actor=None, actor_role="legacy",
                                 reason="Unauthenticated review or approval withdrawn pending re-review",
                                 occurred_at=record.updated_at, decision="LEGACY_UNVERIFIED")
            db.execute("UPDATE knowledge_records SET status=?, payload=?, updated_at=?, revision=2 WHERE id=?",
                       (record.status, payload, record.updated_at, record.id))

    @staticmethod
    def _append_history(db, record_id, revision, payload, *, action, from_status, to_status,
                        actor, actor_role, reason, occurred_at, decision="ALLOW"):
        last = db.execute("SELECT event_id, event_hash FROM knowledge_audit ORDER BY event_id DESC LIMIT 1").fetchone()
        event = {
            "event_id": last["event_id"] + 1 if last else 1,
            "record_id": record_id, "revision": revision, "action": action,
            "from_status": from_status, "to_status": to_status, "payload_sha256": sha256_text(payload),
            "actor_issuer": actor.issuer if actor else "", "actor_subject": actor.subject if actor else "",
            "actor_client_id": actor.client_id if actor else "",
            "actor_token_id": actor.token_id if actor else None,
            "actor_auth_time": actor.auth_time if actor else None,
            "actor_role": actor_role, "reason": reason, "occurred_at": occurred_at,
            "authorization_decision": decision,
            "previous_hash": last["event_hash"] if last else GENESIS_HASH,
        }
        event["event_hash"] = event_hash(event)
        db.execute("INSERT INTO knowledge_versions(record_id, revision, payload) VALUES(?,?,?)",
                   (record_id, revision, payload))
        db.execute(f"INSERT INTO knowledge_audit({', '.join(event)}) VALUES({', '.join('?' * len(event))})",  # nosec B608 - fixed column names
                   tuple(event.values()))

    @staticmethod
    def _load(row) -> KnowledgeRecord:
        try:
            record = KnowledgeRecord.from_dict(json.loads(row["payload"]))
        except (json.JSONDecodeError, ValidationError) as exc:
            raise ValidationError(f"database record {row['id']} is invalid: {exc}") from exc
        if record.id != row["id"] or record.status != row["status"]:
            raise ValidationError(f"database record {row['id']} does not match its index columns")
        record.revision = row["revision"]
        return record

    @staticmethod
    def _require_actor(actor, reason):
        if not actor or not actor.issuer or not actor.subject or not actor.client_id:
            raise ValidationError("an authenticated IAM actor is required for registry writes")
        if not isinstance(reason, str) or not reason.strip():
            raise ValidationError("a non-empty reason is required for registry writes")

    def list(self) -> List[KnowledgeRecord]:
        with self._connect() as db:
            rows = db.execute("SELECT * FROM knowledge_records ORDER BY id").fetchall()
        return [self._load(row) for row in rows]

    def get(self, record_id: str) -> Optional[KnowledgeRecord]:
        with self._connect() as db:
            row = db.execute("SELECT * FROM knowledge_records WHERE id = ?", (record_id,)).fetchone()
        return self._load(row) if row else None

    def put(self, record: KnowledgeRecord, *, actor, actor_role: str, reason: str) -> None:
        record.validate()
        self._require_actor(actor, reason)
        if record.status != "DRAFT":
            raise ValidationError("new records enter the registry as DRAFT; use governed transitions")
        payload = serialize(record)
        with self._connect() as db:
            db.execute("BEGIN IMMEDIATE")
            if db.execute("SELECT 1 FROM knowledge_records WHERE id = ?", (record.id,)).fetchone():
                raise ValidationError(f"record already exists: {record.id}")
            self._append_history(db, record.id, 1, payload, action="INGEST", from_status="NONE",
                                 to_status="DRAFT", actor=actor, actor_role=actor_role, reason=reason,
                                 occurred_at=record.updated_at)
            db.execute("INSERT INTO knowledge_records(id, domain, record_type, status, payload, updated_at, revision) "
                       "VALUES(?,?,?,?,?,?,1)",
                       (record.id, record.domain, record.record_type, record.status, payload, record.updated_at))
        record.revision = 1

    def replace(self, record: KnowledgeRecord, *, action: str, actor, actor_role: str, reason: str) -> None:
        """Write the next revision; `record.revision` must be the revision that was read."""
        record.validate()
        self._require_actor(actor, reason)
        payload = serialize(record)
        with self._connect() as db:
            db.execute("BEGIN IMMEDIATE")
            row = db.execute("SELECT status, revision FROM knowledge_records WHERE id = ?", (record.id,)).fetchone()
            if row is None:
                raise ValidationError(f"record not found: {record.id}")
            if row["revision"] != record.revision:
                raise ValidationError("record changed concurrently; reload before retrying")
            revision = row["revision"] + 1
            self._append_history(db, record.id, revision, payload, action=action, from_status=row["status"],
                                 to_status=record.status, actor=actor, actor_role=actor_role, reason=reason,
                                 occurred_at=record.updated_at)
            db.execute("UPDATE knowledge_records SET domain=?, record_type=?, status=?, payload=?, updated_at=?, "
                       "revision=? WHERE id=?",
                       (record.domain, record.record_type, record.status, payload, record.updated_at,
                        revision, record.id))
        record.revision = revision

    def audit(self, record_id: Optional[str] = None) -> List[Dict[str, Any]]:
        with self._connect() as db:
            rows = db.execute("SELECT * FROM knowledge_audit WHERE ? IS NULL OR record_id = ? ORDER BY event_id",
                              (record_id, record_id)).fetchall()
        return [dict(row) for row in rows]

    def snapshot(self) -> Dict[str, List[Dict[str, Any]]]:
        """Records, versions and audit events read in one consistent transaction."""
        with self._connect() as db:
            db.execute("BEGIN")
            return {
                "records": [dict(r) for r in db.execute(
                    "SELECT id, status, revision, payload FROM knowledge_records ORDER BY id")],
                "versions": [dict(r) for r in db.execute(
                    "SELECT * FROM knowledge_versions ORDER BY record_id, revision")],
                "audit_events": [dict(r) for r in db.execute(
                    "SELECT * FROM knowledge_audit ORDER BY event_id")],
            }
