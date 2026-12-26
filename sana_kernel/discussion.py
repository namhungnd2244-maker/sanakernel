"""Comments on figures, articles and lessons, kept in the community file on this computer.

A subject is what people talk about; a remark is what somebody wrote. A withdrawn remark loses its
words for good, so that something written by mistake can be taken back.
"""
from __future__ import annotations

from contextlib import contextmanager
import hashlib
from pathlib import Path
import re
import sqlite3
from typing import Any, Dict, List
import uuid

from .channels import IMAGE
from .community import CommunityError, _now, personal_details
from .store import secure_database_file

KINDS = ("figure", "document", "cme", "question", "case")
LIMITS = {"title": 300, "detail": 4000, "image": 400, "link": 400, "credit": 1200, "name": 80, "text": 3000, "ref": 300}


def _text(value: Any, field: str) -> str:
    if not isinstance(value, str):
        raise CommunityError(f"{field} must be text")
    text = re.sub(r"[^\S\n]+", " ", re.sub(r"[\x00-\x09\x0b-\x1f\x7f]", " ", value)).strip()
    if len(text) > LIMITS[field]:
        raise CommunityError(f"{field} is too long")
    return text


def clean_subject(raw: Any) -> Dict[str, str]:
    if not isinstance(raw, dict) or set(raw) - {"kind", "ref", "title", "detail", "image", "link", "credit"}:
        raise CommunityError("the subject has unexpected fields")
    value = {name: _text(raw.get(name, ""), name) for name in ("ref", "title", "detail", "image", "link", "credit")}
    if raw.get("kind") not in KINDS:
        raise CommunityError("unknown kind of subject")
    if len(value["title"]) < 3:
        raise CommunityError("the subject needs a title")
    if value["image"] and not IMAGE.fullmatch(value["image"]):
        raise CommunityError("only figures from the open collections can be discussed")
    if raw["kind"] == "figure" and not value["image"]:
        raise CommunityError("a figure needs its image")
    if value["link"] and not re.match(r"https://", value["link"]):
        raise CommunityError("a link must start with https://")
    if raw["kind"] != "question" and raw["kind"] != "figure" and not value["ref"]:
        raise CommunityError("the subject needs its number")
    return {"kind": raw["kind"], **value}


def subject_id(value: Dict[str, str]) -> str:
    """The same figure, article or lesson is one subject, whoever opens it."""
    if value["kind"] == "question":
        return "question-" + uuid.uuid4().hex[:12]
    return f"{value['kind']}-" + hashlib.sha256((value["image"] or value["ref"]).encode("utf-8")).hexdigest()[:16]


class Discussion:
    def __init__(self, path: str | Path):
        self.path = Path(path).expanduser()
        secure_database_file(self.path)
        with self._connect() as db:
            db.execute("""CREATE TABLE IF NOT EXISTS subjects (
                id TEXT PRIMARY KEY, kind TEXT NOT NULL, ref TEXT NOT NULL, title TEXT NOT NULL, detail TEXT NOT NULL,
                image TEXT NOT NULL, link TEXT NOT NULL, credit TEXT NOT NULL, opened_at TEXT NOT NULL)""")
            db.execute("""CREATE TABLE IF NOT EXISTS remarks (
                id TEXT PRIMARY KEY, subject_id TEXT NOT NULL REFERENCES subjects(id), name TEXT NOT NULL,
                text TEXT NOT NULL, written_at TEXT NOT NULL, withdrawn_at TEXT NOT NULL DEFAULT '')""")

    def counts(self) -> Dict[str, int]:
        with self._connect() as db:
            return {"subjects": db.execute("SELECT COUNT(*) FROM subjects").fetchone()[0],
                    "remarks": db.execute("SELECT COUNT(*) FROM remarks WHERE withdrawn_at = ''").fetchone()[0]}

    @contextmanager
    def _connect(self):
        db = sqlite3.connect(str(self.path), timeout=10)
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA foreign_keys = ON")
        db.execute("PRAGMA secure_delete = ON")  # A withdrawn remark must not stay readable in the file.
        try:
            with db:
                yield db
        finally:
            db.close()

    def remark(self, raw: Any) -> Dict[str, Any]:
        """Write on a subject, which is opened by its first remark."""
        if not isinstance(raw, dict) or set(raw) - {"subject", "subject_id", "name", "text"}:
            raise CommunityError("the remark has unexpected fields")
        name, text = _text(raw.get("name", ""), "name"), _text(raw.get("text", ""), "text")
        if len(text) < 2:
            raise CommunityError("write something first")
        known = raw.get("subject_id")
        subject = None if known else clean_subject(raw.get("subject"))
        for words in (name, text, *((subject["title"], subject["detail"]) if subject and subject["kind"] == "question" else ())):
            found = personal_details(words)
            if found:
                raise CommunityError(f"the text seems to contain {found}; remove it and send again")
        number = known if known else subject_id(subject)
        with self._connect() as db:
            if subject:
                db.execute("INSERT OR IGNORE INTO subjects VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)", (
                    number, *(subject[field] for field in ("kind", "ref", "title", "detail", "image", "link", "credit")), _now()))
            elif not isinstance(known, str) or not db.execute("SELECT 1 FROM subjects WHERE id = ?", (known,)).fetchone():
                raise CommunityError("no such subject")
            db.execute("INSERT INTO remarks(id, subject_id, name, text, written_at) VALUES(?, ?, ?, ?, ?)",
                       (uuid.uuid4().hex[:12], number, name, text, _now()))
        return self.subject(number)

    def withdraw(self, remark_id: Any) -> Dict[str, Any]:
        with self._connect() as db:
            row = db.execute("SELECT subject_id FROM remarks WHERE id = ? AND withdrawn_at = ''", (str(remark_id),)).fetchone()
            if row is None:
                raise CommunityError("no such remark")
            db.execute("UPDATE remarks SET text = '', name = '', withdrawn_at = ? WHERE id = ?", (_now(), str(remark_id)))
        return self.subject(row["subject_id"])

    def subject(self, number: str) -> Dict[str, Any]:
        with self._connect() as db:
            row = db.execute("SELECT * FROM subjects WHERE id = ?", (number,)).fetchone()
            if row is None:
                raise CommunityError("no such subject")
            remarks = db.execute("SELECT id, name, text, written_at, withdrawn_at FROM remarks WHERE subject_id = ? ORDER BY written_at, rowid",
                                 (number,)).fetchall()
        return {**dict(row), "remarks": [dict(remark) for remark in remarks]}

    def list(self, limit: int = 300) -> List[Dict[str, Any]]:
        """The subjects, the one written on last first."""
        with self._connect() as db:
            return [dict(row) for row in db.execute("""SELECT s.*, COUNT(CASE WHEN r.withdrawn_at = '' THEN 1 END) AS remarks,
                MAX(r.written_at) AS last_at, (SELECT text FROM remarks x WHERE x.subject_id = s.id AND x.withdrawn_at = ''
                ORDER BY x.written_at DESC, x.rowid DESC LIMIT 1) AS last_text
                FROM subjects s LEFT JOIN remarks r ON r.subject_id = s.id GROUP BY s.id ORDER BY last_at DESC, s.rowid DESC LIMIT ?""", (limit,))]
