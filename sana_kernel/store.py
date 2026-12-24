from __future__ import annotations

import json
from contextlib import contextmanager
from pathlib import Path
import sqlite3
from typing import List, Optional

from .models import KnowledgeRecord, ValidationError


class SQLiteStore:
    """Transactional, dependency-free metadata store backed by SQLite."""

    SCHEMA_VERSION = 1

    def __init__(self, path: str | Path):
        self.path = Path(path).expanduser()
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self._initialize()

    @contextmanager
    def _connect(self):
        connection = sqlite3.connect(str(self.path), timeout=10)
        connection.row_factory = sqlite3.Row
        connection.execute("PRAGMA foreign_keys = ON")
        connection.execute("PRAGMA busy_timeout = 10000")
        try:
            with connection:
                yield connection
        finally:
            connection.close()

    def _initialize(self):
        with self._connect() as db:
            version = db.execute("PRAGMA user_version").fetchone()[0]
            if version > self.SCHEMA_VERSION:
                raise ValidationError(f"database schema {version} is newer than supported {self.SCHEMA_VERSION}")
            db.execute("PRAGMA journal_mode = WAL")
            db.execute("PRAGMA synchronous = FULL")
            db.execute("""
                CREATE TABLE IF NOT EXISTS knowledge_records (
                    id TEXT PRIMARY KEY,
                    domain TEXT NOT NULL,
                    record_type TEXT NOT NULL,
                    status TEXT NOT NULL,
                    payload TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                )
            """)
            db.execute("CREATE INDEX IF NOT EXISTS idx_knowledge_domain_status ON knowledge_records(domain, status)")
            db.execute("PRAGMA user_version = 1")

    def list(self) -> List[KnowledgeRecord]:
        with self._connect() as db:
            rows = db.execute("SELECT payload FROM knowledge_records ORDER BY id").fetchall()
        records = []
        for row in rows:
            try:
                records.append(KnowledgeRecord.from_dict(json.loads(row["payload"])))
            except (json.JSONDecodeError, ValidationError) as exc:
                raise ValidationError(f"database contains an invalid knowledge record: {exc}") from exc
        return records

    def get(self, record_id: str) -> Optional[KnowledgeRecord]:
        with self._connect() as db:
            row = db.execute("SELECT payload FROM knowledge_records WHERE id = ?", (record_id,)).fetchone()
        if row is None:
            return None
        try:
            return KnowledgeRecord.from_dict(json.loads(row["payload"]))
        except (json.JSONDecodeError, ValidationError) as exc:
            raise ValidationError(f"database record {record_id} is invalid: {exc}") from exc

    def put(self, record: KnowledgeRecord) -> None:
        record.validate()
        payload = json.dumps(record.to_dict(), ensure_ascii=False, sort_keys=True)
        try:
            with self._connect() as db:
                db.execute("BEGIN IMMEDIATE")
                db.execute(
                    "INSERT INTO knowledge_records(id, domain, record_type, status, payload, updated_at) VALUES(?,?,?,?,?,?)",
                    (record.id, record.domain, record.record_type, record.status, payload, record.updated_at),
                )
        except sqlite3.IntegrityError as exc:
            raise ValidationError(f"record already exists: {record.id}") from exc

    def replace(self, record: KnowledgeRecord) -> None:
        record.validate()
        payload = json.dumps(record.to_dict(), ensure_ascii=False, sort_keys=True)
        with self._connect() as db:
            db.execute("BEGIN IMMEDIATE")
            cursor = db.execute(
                "UPDATE knowledge_records SET domain=?, record_type=?, status=?, payload=?, updated_at=? WHERE id=?",
                (record.domain, record.record_type, record.status, payload, record.updated_at, record.id),
            )
            if cursor.rowcount != 1:
                raise ValidationError(f"record not found: {record.id}")
