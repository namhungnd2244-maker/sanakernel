"""Cases that colleagues share for discussion: pictures without any patient data, kept on this computer.

The page draws every picture anew before it is sent, which drops the hidden data of the file, and
lets the sender black out burned-in text. This module refuses what still carries hidden data.
"""
from __future__ import annotations

import base64
import binascii
from contextlib import contextmanager
import json
from pathlib import Path
import re
import sqlite3
from typing import Any, Dict, List, Tuple
import uuid

from .community import CommunityError, _now, personal_details
from .store import secure_database_file

FORMAT = "SANA-CASE"
AGES = ("newborn", "infant", "toddler", "child", "adolescent")
MODALITIES = ("ultrasound", "radiograph", "ct", "mri", "echocardiography", "intervention", "other")
TEXTS = {"title": 200, "story": 3000, "question": 1500, "name": 80}
MAX_IMAGES, MAX_IMAGE_BYTES = 8, 2_500_000


def _picture(value: Any) -> Tuple[bytes, str]:
    if not isinstance(value, dict) or not isinstance(value.get("data"), str):
        raise CommunityError("a picture cannot be read")
    try:
        body = base64.b64decode(value["data"], validate=True)
    except (binascii.Error, ValueError) as exc:
        raise CommunityError("a picture cannot be read") from exc
    if not body.startswith(b"\xff\xd8\xff") or len(body) > MAX_IMAGE_BYTES:
        raise CommunityError("a picture must be a JPEG below 2.5 MB")
    # The parts before the picture itself: camera, text and medical headers stand there.
    place = 2
    while place + 4 <= len(body) and body[place] == 0xFF and body[place + 1] != 0xDA:
        marker, length = body[place + 1], int.from_bytes(body[place + 2:place + 4], "big")
        if marker in (*range(0xE1, 0xF0), 0xFE) and not (marker == 0xE2 and body[place + 4:place + 15] == b"ICC_PROFILE"):
            raise CommunityError("a picture still carries hidden data; choose it again on the page")
        place += 2 + length
    note = value.get("note", "")
    if not isinstance(note, str) or len(note) > 500:
        raise CommunityError("a note on a picture is too long")
    return body, note.strip()


def clean_case(raw: Any) -> Tuple[Dict[str, str], List[Tuple[bytes, str]]]:
    if not isinstance(raw, dict) or raw.get("format") != FORMAT or raw.get("version") != 1:
        raise CommunityError("this is not a SANA case")
    if raw.get("no_patient_data") is not True or raw.get("may_share") is not True:
        raise CommunityError("the sender must confirm that nothing identifies the child and that the case may be shared")
    case = {}
    for name, limit in TEXTS.items():
        value = raw.get(name, "")
        if not isinstance(value, str) or len(value) > limit:
            raise CommunityError(f"{name} is too long")
        case[name] = re.sub(r"[\x00-\x09\x0b-\x1f\x7f]", " ", value).strip()
    if len(case["title"]) < 5 or len(case["question"]) < 5:
        raise CommunityError("the case needs a title and a question")
    if raw.get("age") not in AGES or raw.get("modality") not in MODALITIES:
        raise CommunityError("choose an age group and a technique")
    case.update(age=raw["age"], modality=raw["modality"])
    pictures = raw.get("pictures")
    if not isinstance(pictures, list) or not 1 <= len(pictures) <= MAX_IMAGES:
        raise CommunityError(f"a case has 1 to {MAX_IMAGES} pictures")
    images = [_picture(picture) for picture in pictures]
    for text in (*case.values(), *(note for _, note in images)):
        found = personal_details(text)
        if found:
            raise CommunityError(f"the text seems to contain {found}; remove it and send again")
    return case, images


class Cases:
    def __init__(self, path: str | Path):
        self.path = Path(path).expanduser()
        self._ready = False

    @contextmanager
    def _connect(self):
        if not self._ready:
            secure_database_file(self.path)
        db = sqlite3.connect(str(self.path), timeout=15)
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA secure_delete = ON")  # A case that is taken back must not stay in the file.
        try:
            with db:
                if not self._ready:
                    db.execute("CREATE TABLE IF NOT EXISTS cases (id TEXT PRIMARY KEY, body TEXT NOT NULL, received_at TEXT NOT NULL)")
                    db.execute("CREATE TABLE IF NOT EXISTS pictures (case_id TEXT NOT NULL, number INTEGER NOT NULL, note TEXT NOT NULL, data BLOB NOT NULL, PRIMARY KEY (case_id, number))")
                    self._ready = True
                yield db
        finally:
            db.close()

    def add(self, raw: Any) -> Dict[str, Any]:
        case, images = clean_case(raw)
        # The same file received twice is one case.
        number = raw["id"] if isinstance(raw.get("id"), str) and re.fullmatch(r"case-[0-9a-f]{12}", raw["id"]) else f"case-{uuid.uuid4().hex[:12]}"
        with self._connect() as db:
            db.execute("INSERT OR IGNORE INTO cases VALUES(?, ?, ?)", (number, json.dumps(case, ensure_ascii=False), _now()))
            for place, (body, note) in enumerate(images):
                db.execute("INSERT OR IGNORE INTO pictures VALUES(?, ?, ?, ?)", (number, place, note, body))
        return self.case(number)

    def list(self) -> List[Dict[str, Any]]:
        if not self.path.is_file():
            return []
        with self._connect() as db:
            return [{"id": row["id"], "received_at": row["received_at"], "pictures": row["pictures"], **json.loads(row["body"])}
                    for row in db.execute("SELECT c.*, (SELECT COUNT(*) FROM pictures p WHERE p.case_id = c.id) AS pictures FROM cases c ORDER BY received_at DESC, rowid DESC")]

    def case(self, number: Any) -> Dict[str, Any]:
        """The whole case in the form in which it can be handed to a colleague."""
        if self.path.is_file():
            with self._connect() as db:
                row = db.execute("SELECT * FROM cases WHERE id = ?", (str(number),)).fetchone()
                if row is not None:
                    pictures = [{"note": picture["note"], "data": base64.b64encode(picture["data"]).decode("ascii")}
                                for picture in db.execute("SELECT * FROM pictures WHERE case_id = ? ORDER BY number", (row["id"],))]
                    return {"format": FORMAT, "version": 1, "id": row["id"], "received_at": row["received_at"], "no_patient_data": True, "may_share": True, **json.loads(row["body"]), "pictures": pictures}
        raise CommunityError("no such case")

    def remove(self, number: Any) -> None:
        with self._connect() as db:
            db.execute("DELETE FROM pictures WHERE case_id = ?", (str(number),))
            if not db.execute("DELETE FROM cases WHERE id = ?", (str(number),)).rowcount:
                raise CommunityError("no such case")
