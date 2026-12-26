"""Report templates: their form, the reader's own wording, and figures pinned for comparison.

The templates come with the program in web/report-data.js and the files in web/reports/, which are
read after it: a condition or exam there replaces the one with the same id, or is added. They are
drafts written with AI. What a reader changes or pins stays in a file on this computer and never in
the program itself.
"""
from __future__ import annotations

from contextlib import contextmanager
import json
from pathlib import Path
import re
import sqlite3
from typing import Any, Dict, List, Set, Tuple
import uuid

from .channels import IMAGE
from .community import CommunityError, _now, personal_details
from .store import secure_database_file

NOTES = {"ctx", "epi", "cut", "ddx", "trap", "next"}
MODALITIES = {"us", "echo", "xr", "fl", "ct", "mr", "ir"}
LIMITS = {"title": 160, "text": 12000, "template": 120}


def tokens(text: str) -> Tuple[Set[str], List[int]]:
    """The blanks of a template and the number of options of each choice, outermost choices first."""
    fields: Set[str] = set()
    choices: List[int] = []

    def read(place: int, inside: bool) -> int:
        while place < len(text):
            if text[place] == "{":
                options, start = 1, place + 1
                nested = False
                place += 1
                slot = len(choices)
                choices.append(0)
                while True:
                    if place >= len(text):
                        raise ValueError("a brace is not closed")
                    if text[place] == "{":
                        nested = True
                        place = read(place, True)
                        continue
                    if text[place] == "|":
                        options += 1
                    if text[place] == "}":
                        break
                    place += 1
                if options == 1:
                    name = text[start:place]
                    if nested or not re.fullmatch(r"\w+", name):
                        raise ValueError(f"not a blank: {name}")
                    fields.add(name)
                    del choices[slot]
                else:
                    choices[slot] = options
                place += 1
                if inside:
                    return place
            elif text[place] in "}|" and not inside:
                raise ValueError("a brace is not opened")
            else:
                place += 1
        return place

    read(0, False)
    return fields, choices


def _pair(value: Any, where: str) -> None:
    if not (isinstance(value, list) and len(value) == 2 and all(isinstance(text, str) and text.strip() for text in value)):
        raise ValueError(f"{where}: English and Vietnamese are both needed")
    english, vietnamese = tokens(value[0]), tokens(value[1])
    if english[0] != vietnamese[0] or sorted(english[1]) != sorted(vietnamese[1]):
        raise ValueError(f"{where}: the two languages have different blanks or choices")


def check_templates(data: Dict[str, Any]) -> Dict[str, int]:
    """Whether every template can be filled in, in both languages, and every quotation has its source."""
    exams = {exam["id"]: exam for exam in data["exams"]}
    for exam in exams.values():
        if exam["mod"] not in MODALITIES or not exam["end"]:
            raise ValueError(f"{exam['id']}: incomplete")
        for name, pair in [("name", exam["name"]), *exam["lines"], *(("end", pair) for pair in exam["end"])]:
            _pair(pair, f"{exam['id']} {name}")
    seen, variants, quotes = set(), 0, 0
    for condition in data["conditions"]:
        number = condition["id"]
        if number in seen or condition["urgent"] not in (1, 2, 3) or not condition["variants"]:
            raise ValueError(f"{number}: twice or incomplete")
        seen.add(number)
        for variant in condition["variants"]:
            variants += 1
            places = {name for name, _ in exams[variant["exam"]]["lines"]}
            if not variant["set"] or not variant["end"] or set(variant["set"]) - places or set(variant["drop"]) - places or set(variant["drop"]) & set(variant["set"]):
                raise ValueError(f"{number} {variant['id']}: lines that the exam does not have")
            for pair in [variant["name"], *variant["set"].values(), *variant["end"]]:
                _pair(pair, f"{number} {variant['id']}")
        for note in condition["notes"]:
            if note["kind"] not in NOTES:
                raise ValueError(f"{number}: unknown note")
            if "quote" in note:
                quotes += 1
            if ("quote" in note) != ("ref" in note) or note.get("ref") and note["ref"] not in data["refs"]:
                raise ValueError(f"{number}: a quotation without its source")
        if any(reference not in data["refs"] for reference in condition["see"]):
            raise ValueError(f"{number}: an unknown source")
    return {"exams": len(exams), "conditions": len(seen), "variants": variants, "quotes": quotes}


PART = "(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push("


def merge_parts(data: Dict[str, Any], parts: List[Dict[str, Any]]) -> Dict[str, Any]:
    """The list as the page sees it: each part replaces exams and conditions of the same id, in place, or adds them."""
    merged = {**data, "exams": list(data["exams"]), "conditions": list(data["conditions"]), "refs": dict(data["refs"]), "labels": dict(data.get("labels", {}))}
    for part in parts:
        for name in ("exams", "conditions"):
            places = {item["id"]: number for number, item in enumerate(merged[name])}
            for item in part.get(name, []):
                if item["id"] in places:
                    merged[name][places[item["id"]]] = item
                else:
                    places[item["id"]] = len(merged[name])
                    merged[name].append(item)
        merged["refs"].update(part.get("refs", {}))
        merged["labels"].update(part.get("labels", {}))
    return merged


def read_part(path: Path) -> Dict[str, Any]:
    text = Path(path).read_text(encoding="utf-8")
    return json.loads(text.split(PART, 1)[1].rstrip().removesuffix(";").rstrip().removesuffix(")"))


def part_files(path: Path) -> List[Path]:
    """The files of web/reports/ in the order the page loads them."""
    return sorted((Path(path).parent / "reports").glob("*.js"))


def read_shipped(path: Path, parts: bool = True) -> Dict[str, Any]:
    text = Path(path).read_text(encoding="utf-8")
    data = json.loads(text.split("window.SANA_REPORTS = ", 1)[1].rstrip().rstrip(";"))
    return merge_parts(data, [read_part(one) for one in part_files(path)]) if parts else data


class ReportDesk:
    """The reader's own templates and pinned figures."""

    def __init__(self, path: str | Path):
        self.path = Path(path).expanduser()
        self._ready = False

    @contextmanager
    def _connect(self):
        if not self._ready:
            secure_database_file(self.path)
        db = sqlite3.connect(str(self.path), timeout=10)
        db.row_factory = sqlite3.Row
        try:
            with db:
                if not self._ready:
                    db.execute("CREATE TABLE IF NOT EXISTS own (id TEXT PRIMARY KEY, title TEXT NOT NULL, template TEXT NOT NULL, text TEXT NOT NULL, saved_at TEXT NOT NULL)")
                    db.execute("CREATE TABLE IF NOT EXISTS pins (template TEXT NOT NULL, image TEXT NOT NULL, figure TEXT NOT NULL, pinned_at TEXT NOT NULL, PRIMARY KEY (template, image))")
                    self._ready = True
                yield db
        finally:
            db.close()

    def everything(self) -> Dict[str, Any]:
        if not self.path.is_file():
            return {"own": [], "pins": {}}
        with self._connect() as db:
            pins: Dict[str, List[Dict[str, Any]]] = {}
            for row in db.execute("SELECT * FROM pins ORDER BY pinned_at"):
                pins.setdefault(row["template"], []).append(json.loads(row["figure"]))
            return {"own": [dict(row) for row in db.execute("SELECT * FROM own ORDER BY title")], "pins": pins}

    @staticmethod
    def _text(value: Any, field: str) -> str:
        if not isinstance(value, str) or not value.strip() or len(value) > LIMITS[field]:
            raise CommunityError(f"{field} is empty or too long")
        return re.sub(r"[\x00-\x08\x0b-\x1f\x7f]", "", value.replace("\r\n", "\n")).strip()

    def save(self, raw: Dict[str, Any]) -> Dict[str, Any]:
        title, text, template = self._text(raw.get("title"), "title"), self._text(raw.get("text"), "text"), self._text(raw.get("template"), "template")
        found = personal_details(title) or personal_details(text)
        if found:
            raise CommunityError(f"the text seems to contain {found}; a template must fit every patient")
        number = raw.get("id") if isinstance(raw.get("id"), str) and re.fullmatch(r"own-[0-9a-f]{12}", raw["id"]) else f"own-{uuid.uuid4().hex[:12]}"
        with self._connect() as db:
            db.execute("INSERT OR REPLACE INTO own VALUES(?, ?, ?, ?, ?)", (number, title, template, text, _now()))
        return self.everything()

    def remove(self, number: Any) -> Dict[str, Any]:
        with self._connect() as db:
            db.execute("DELETE FROM own WHERE id = ?", (str(number),))
        return self.everything()

    def pin(self, template: Any, figure: Any) -> Dict[str, Any]:
        template = self._text(template, "template")
        if not isinstance(figure, dict) or not IMAGE.fullmatch(str(figure.get("image"))):
            raise CommunityError("only figures from the open collections can be pinned")
        article, licence = figure.get("article"), figure.get("licence")
        if not isinstance(article, dict) or not isinstance(licence, list) or len(licence) != 2:
            raise CommunityError("the figure needs its source and licence")
        kept = {name: str(figure.get(name) or "")[:4000] for name in ("image", "label", "caption", "page", "key", "pmcid", "source")}
        kept.update(licence=[str(part)[:300] for part in licence], kind="", regions=[], ages=[],
                    article={name: str(article.get(name) or "")[:500] for name in ("title", "by", "in", "year", "doi", "pmid")})
        with self._connect() as db:
            db.execute("INSERT OR REPLACE INTO pins VALUES(?, ?, ?, ?)", (template, kept["image"], json.dumps(kept, ensure_ascii=False), _now()))
        return self.everything()

    def unpin(self, template: Any, image: Any) -> Dict[str, Any]:
        with self._connect() as db:
            db.execute("DELETE FROM pins WHERE template = ? AND image = ?", (str(template), str(image)))
        return self.everything()
