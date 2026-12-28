"""Self-study lessons in the form the UEMS-EACCME criteria for e-learning materials describe.

A lesson states the need it answers, outcomes, audience, duration, dates, disclosures and evidence,
and ends with at least five questions per half hour. Every statement and answer quotes the article
it rests on, and the quotation is looked up in that article. Nothing here awards CME credit.
"""
from __future__ import annotations

from contextlib import contextmanager
import json
from pathlib import Path
import re
import sqlite3
from typing import Any, Dict, Iterable, List, Optional
import uuid

from .article_intake import PMC_BUCKET
from .community import _now
from .store import secure_database_file

DEFAULT_ACADEMY = ".sana-kernel/learning.sqlite3"
PASS_MARK = 80
FEEDBACK = ("outcomes", "level", "useful", "bias")


class LessonError(ValueError):
    """The lesson does not have the required form."""


def _need(condition: Any, what: str) -> None:
    if not condition:
        raise LessonError(what)


def _pair(value: Any, what: str, limit: int = 3000) -> List[str]:
    """The same text in English and Vietnamese."""
    _need(isinstance(value, list) and len(value) == 2 and all(isinstance(text, str) and 0 < len(text.strip()) <= limit for text in value),
          f"{what} must be given in English and Vietnamese")
    return [text.strip() for text in value]


def _quote(value: Any, what: str) -> str:
    _need(isinstance(value, str) and 15 <= len(value.strip()) <= 900, f"{what} needs a quotation from the article")
    return value.strip()


def check_lesson(raw: Any) -> Dict[str, Any]:
    """The known parts of a lesson, each checked. Anything else is left out."""
    _need(isinstance(raw, dict) and raw.get("format") == "SANA-CME" and raw.get("version") == 1, "this is not a SANA lesson")
    _need(isinstance(raw.get("id"), str) and re.fullmatch(r"cme-[a-z0-9-]{3,60}", raw["id"]), "the lesson needs an id such as cme-topic-1")
    day = r"20\d\d-\d\d-\d\d"
    _need(re.fullmatch(day, str(raw.get("prepared"))) and re.fullmatch(day, str(raw.get("expires"))) and raw["expires"] > raw["prepared"],
          "the dates of preparation and expiry are needed")
    _need(type(raw.get("minutes")) is int and 30 <= raw["minutes"] <= 180, "a lesson lasts 30 minutes to 3 hours")
    source = raw.get("source")
    # An open article whose figures may be shown, or PubMed abstracts that are only quoted briefly.
    kind = source.get("kind", "article") if isinstance(source, dict) else ""
    _need(kind in ("article", "abstracts"), "the source is an open article or PubMed abstracts")
    if kind == "article":
        _need(re.fullmatch(r"10\.\d{4,9}/\S+", str(source.get("doi"))) and re.fullmatch(r"PMC\d+", str(source.get("pmcid"))),
              "the source article needs its DOI and PMC number")
    else:
        _need(re.fullmatch(r"\d{1,9}", str(source.get("pmid"))), "a lesson built on abstracts names the PubMed number of its main source")
    licence = source.get("licence")
    _need(isinstance(licence, list) and len(licence) == 2 and re.match(r"https://creativecommons\.org/" if kind == "article" else r"https://pubmed\.ncbi\.nlm\.nih\.gov/\d+/", str(licence[1])),
          "the source article needs an open licence" if kind == "article" else "an abstract is cited by its PubMed page")
    lesson: Dict[str, Any] = {
        "format": "SANA-CME", "version": 1, "id": raw["id"], "prepared": raw["prepared"], "expires": raw["expires"], "minutes": raw["minutes"],
        "title": _pair(raw.get("title"), "the title", 300), "audience": _pair(raw.get("audience"), "the audience"), "needs": _pair(raw.get("needs"), "the educational need"),
        "source": {name: str(source.get(name) or "")[:400] for name in ("doi", "pmid", "pmcid", "title", "authors", "journal", "year")} | {"licence": [str(part)[:200] for part in licence], "kind": kind},
        "keywords": [_pair(word, "a keyword", 80) for word in (raw.get("keywords") or [])[:12]],
    } if isinstance(source, dict) else {}
    # It stands before the journal, so it ends like a sentence.
    lesson["source"]["authors"] = lesson["source"]["authors"].rstrip(". ") + "."
    outcomes = raw.get("outcomes")
    _need(isinstance(outcomes, list) and 2 <= len(outcomes) <= 8, "a lesson has 2 to 8 learning outcomes")
    lesson["outcomes"] = [_pair(outcome, "a learning outcome", 400) for outcome in outcomes]
    references = raw.get("references")
    _need(isinstance(references, list) and 1 <= len(references) <= 40, "a lesson needs its references")
    lesson["references"] = [_reference(ref) for ref in references]
    sections = raw.get("sections")
    _need(isinstance(sections, list) and 1 <= len(sections) <= 20, "a lesson needs its content")
    lesson["sections"] = [_section(section, len(references), kind) for section in sections]
    points = raw.get("points")
    _need(isinstance(points, list) and 2 <= len(points) <= 10, "a lesson has 2 to 10 key points")
    lesson["points"] = [_pair(point, "a key point", 500) for point in points]
    questions = raw.get("questions")
    _need(isinstance(questions, list) and len(questions) <= 40 and len(questions) >= -(-raw["minutes"] // 30) * 5, "at least five questions for each half hour are needed")
    lesson["questions"] = [_question(question, len(outcomes), len(references)) for question in questions]
    disclosure = raw.get("disclosure")
    _need(isinstance(disclosure, dict), "the disclosures are needed")
    lesson["disclosure"] = {name: _pair(disclosure.get(name), f"the disclosure '{name}'", 600) for name in ("authors", "conflicts", "funding", "ai")}
    lesson["responsible"] = str(raw.get("responsible") or "")[:200]
    if "classifications" in raw:
        found = raw["classifications"]
        _need(isinstance(found, list) and len(found) <= 8, "a lesson names at most 8 classifications")
        lesson["classifications"] = [_classification(one, len(references)) for one in found]
    if "links" in raw:
        lesson["links"] = _links(raw["links"])
    return lesson


CONDITION = r"[a-z0-9]+(?:-[a-z0-9]+)*"


def _refs(value: Any, references: int) -> List[int]:
    refs = value if value is not None else [1]
    _need(isinstance(refs, list) and refs and all(type(ref) is int and 1 <= ref <= references for ref in refs), "a statement cites a reference that is not listed")
    return refs


def _reference(raw: Any) -> Dict[str, str]:
    """A reference, and for new lessons how it may be read and how strong its evidence is."""
    _need(isinstance(raw, dict) and str(raw.get("text") or "").strip(), "every reference needs its text")
    ref = {name: str(raw.get(name) or "")[:600] for name in ("text", "doi", "pmid")}
    if raw.get("pmcid"):
        _need(re.fullmatch(r"PMC\d+", str(raw["pmcid"])), "a PMC number looks like PMC123")
        ref["pmcid"] = str(raw["pmcid"])
    for name in ("design", "level"):
        if raw.get(name):
            ref[name] = str(raw[name])[:120]
    if raw.get("level"):
        # A level the source states for itself, or one the author of the lesson judged.
        _need(raw.get("level_by") in ("source", "AI"), "say who assigned the level of evidence")
        ref["level_by"] = raw["level_by"]
    return ref


def _classification(raw: Any, references: int) -> Dict[str, Any]:
    _need(isinstance(raw, dict) and isinstance(raw.get("version"), str) and 2 <= len(raw["version"]) <= 120, "a classification names its version")
    _need(type(raw.get("ref")) is int and 1 <= raw["ref"] <= references, "a classification cites its source")
    return {"name": _pair(raw.get("name"), "the name of a classification", 200), "version": raw["version"], "ref": raw["ref"]}


def _links(raw: Any) -> Dict[str, Any]:
    """Where a lesson meets the report templates: its condition, the look-alikes it compares, the wording it explains."""
    _need(isinstance(raw, dict) and isinstance(raw.get("condition"), str) and re.fullmatch(CONDITION, raw["condition"]), "a lesson links one condition")
    compares, variants = raw.get("compares", []), raw.get("variants")
    _need(isinstance(compares, list) and len(compares) <= 8 and len(set(compares)) == len(compares)
          and all(isinstance(one, str) and re.fullmatch(CONDITION, one) and one != raw["condition"] for one in compares), "look-alikes are 0 to 8 other conditions")
    _need(isinstance(variants, list) and 1 <= len(variants) <= 12 and len(set(variants)) == len(variants)
          and all(isinstance(one, str) and re.fullmatch(CONDITION + "/" + CONDITION, one) for one in variants), "a lesson explains 1 to 12 variants, written condition/variant")
    return {"condition": raw["condition"], "compares": list(compares), "variants": list(variants)}


def _section(raw: Any, references: int, kind: str = "article") -> Dict[str, Any]:
    _need(isinstance(raw, dict) and isinstance(raw.get("blocks"), list) and raw["blocks"], "a section needs a title and content")
    blocks: List[Dict[str, Any]] = []
    for block in raw["blocks"][:40]:
        _need(isinstance(block, dict), "a part of a section is not readable")
        if "figure" in block:
            figure = block["figure"]
            _need(kind == "article", "a lesson built on abstracts shows no figures")
            _need(isinstance(figure, dict) and re.fullmatch(re.escape(PMC_BUCKET) + r"/PMC\d+\.\d+/[\w.%()-]+", str(figure.get("image"))), "a figure must come from the open-access collection")
            blocks.append({"figure": {"image": figure["image"], "label": str(figure.get("label") or "")[:80], "caption": str(figure.get("caption") or "")[:4000], "page": str(figure.get("page") or "")[:300]},
                           "point": _pair(block.get("point"), "the teaching point of a figure", 900)})
        elif "reason" in block:
            # The writer's own reasoning, shown apart from what a source states; it carries no quotation.
            blocks.append({"reason": _pair(block["reason"], "a line of reasoning", 1500)})
        elif "ask" in block:
            blocks.append({"ask": _pair(block["ask"], "a question to think about", 900), "answer": _pair(block.get("answer"), "its answer", 1500)})
        elif "prose" in block:
            # A paragraph that carries an argument: [n] marks the sentence a reference supports, and each
            # marked reference brings the words it is quoted for. Sentences without a mark are the writer's.
            text = _pair(block["prose"], "a paragraph", 3000)
            cites = block.get("cites")
            _need(isinstance(cites, list) and 1 <= len(cites) <= 12, "a paragraph quotes 1 to 12 sources")
            cites = [{"ref": _refs([one.get("ref")] if isinstance(one, dict) else None, references)[0],
                      "quote": _quote(one.get("quote") if isinstance(one, dict) else None, "a paragraph")} for one in cites]
            marked = [set(int(n) for n in re.findall(r"\[(\d+)\]", side)) for side in text]
            _need(marked[0] == marked[1], "both languages of a paragraph mark the same references")
            _need(marked[0] == {one["ref"] for one in cites}, "each marked reference is quoted, and each quotation is marked")
            blocks.append({"prose": text, "cites": cites})
        elif "table" in block:
            table = block["table"]
            _need(isinstance(table, dict) and isinstance(table.get("head"), list) and 2 <= len(table["head"]) <= 5
                  and isinstance(table.get("rows"), list) and 1 <= len(table["rows"]) <= 10, "a table has 2 to 5 columns and 1 to 10 rows")
            head = [_pair(cell, "a column heading", 120) for cell in table["head"]]
            rows = []
            for row in table["rows"]:
                _need(isinstance(row, list) and len(row) == len(head), "every row of a table fills each column")
                rows.append([_pair(cell, "a table cell", 400) for cell in row])
            for cell in [*head, *(one for row in rows for one in row)]:
                _need(all(1 <= int(n) <= references for side in cell for n in re.findall(r"\[(\d+)\]", side)), "a table cites references the lesson lists")
            blocks.append({"table": {"caption": _pair(table.get("caption"), "the caption of a table", 300), "head": head, "rows": rows}})
        else:
            refs = _refs(block.get("refs"), references)
            blocks.append({"text": _pair(block.get("text"), "a statement"), "refs": refs, "quote": _quote(block.get("quote"), "a statement")})
    return {"title": _pair(raw.get("title"), "a section title", 200), "blocks": blocks}


def _question(raw: Any, outcomes: int, references: int = 1) -> Dict[str, Any]:
    _need(isinstance(raw, dict) and isinstance(raw.get("options"), list) and 3 <= len(raw["options"]) <= 5, "a question has 3 to 5 options")
    _need(type(raw.get("answer")) is int and 0 <= raw["answer"] < len(raw["options"]), "a question needs one right answer")
    _need(type(raw.get("outcome")) is int and 0 <= raw["outcome"] < outcomes, "a question must test one of the outcomes")
    options = [_pair(option, "an option", 500) for option in raw["options"]]
    _need(len({option[0].casefold() for option in options}) == len(options), "two options of a question are the same")
    question = {"stem": _pair(raw.get("stem"), "a question", 1500), "options": options, "answer": raw["answer"], "outcome": raw["outcome"],
                "why": _pair(raw.get("why"), "the explanation of an answer", 1500), "quote": _quote(raw.get("quote"), "an answer")}
    if "refs" in raw:
        question["refs"] = _refs(raw["refs"], references)
    if "reasons" in raw:
        # Single best answer: why each option is right or wrong.
        _need(isinstance(raw["reasons"], list) and len(raw["reasons"]) == len(options), "each option has its reason")
        question["reasons"] = [_pair(reason, "the reason for an option", 600) for reason in raw["reasons"]]
    return question


# -- Evidence ---------------------------------------------------------------------------

def _plain(text: str) -> str:
    text = re.sub(r"[‐-―−]", "-", text).replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    return re.sub(r"\s+", " ", re.sub(r"\s*\[[\d,\s-]*\]", "", text)).strip().casefold()


def quotes_of(lesson: Dict[str, Any]) -> List[str]:
    return [block["quote"] for section in lesson["sections"] for block in section["blocks"] if "quote" in block] + [q["quote"] for q in lesson["questions"]]


def cited_quotes(lesson: Dict[str, Any]) -> List[tuple]:
    """Each quotation with the references it may be found in."""
    return ([(block["quote"], block.get("refs") or [1]) for section in lesson["sections"] for block in section["blocks"] if "quote" in block]
            + [(one["quote"], [one["ref"]]) for section in lesson["sections"] for block in section["blocks"] for one in block.get("cites", [])]
            + [(q["quote"], q.get("refs") or [1]) for q in lesson["questions"]])


def _document_text(document: Dict[str, Any]) -> str:
    return _plain(" ".join([*(part["text"] for part in document["abstract"]),
                            *(words for section in document.get("sections", []) for block in section["blocks"] for words in [block.get("text", ""), *block.get("list", [])]),
                            *(figure["caption"] for figure in document.get("figures", []))]))


def _found(quote: str, text: str) -> bool:
    return all(_plain(part) in text for part in quote.split("…") if part.strip())


def missing_cited(lesson: Dict[str, Any], documents: Dict[int, Dict[str, Any]]) -> List[str]:
    """Quotations not found word for word in any of the references they cite. documents: reference number to its text."""
    texts = {number: _document_text(document) for number, document in documents.items() if document}
    return [quote for quote, refs in cited_quotes(lesson) if not any(_found(quote, texts[ref]) for ref in refs if ref in texts)]


def missing_quotes(lesson: Dict[str, Any], document: Dict[str, Any]) -> List[str]:
    """Quotations that the source article does not contain, word for word."""
    text = _document_text(document)
    return [quote for quote in quotes_of(lesson) if not _found(quote, text)]


# -- Lessons and what the reader did with them ----------------------------------------------

def read_shipped(path: Path) -> List[Dict[str, Any]]:
    """The lessons that come with the program: a script for the page that holds one JSON list."""
    if not Path(path).is_file():
        return []
    text = Path(path).read_text(encoding="utf-8")
    start = text.index("window.SANA_CME = ") + len("window.SANA_CME = ")
    lessons = json.loads(text[start:].rstrip().rstrip(";"))
    for one in part_files(path):
        lessons += read_part(one)
    return [check_lesson(lesson) for lesson in lessons]


PART = "(window.SANA_CME = window.SANA_CME || []).push(..."


def part_files(path: Path) -> List[Path]:
    """The batch files of web/cme/, in the order the page loads them, after the lessons of cme-lessons.js."""
    return sorted((Path(path).parent / "cme").glob("*.js"))


def read_part(path: Path) -> List[Any]:
    text = Path(path).read_text(encoding="utf-8")
    return json.loads(text.split(PART, 1)[1].rstrip().removesuffix(";").rstrip().removesuffix(")"))


class Academy:
    def __init__(self, path: str | Path = DEFAULT_ACADEMY, shipped: Iterable[Dict[str, Any]] = ()):
        self.path = Path(path).expanduser()
        self.shipped = {lesson["id"]: lesson for lesson in shipped}
        self._ready = False

    @contextmanager
    def _connect(self):
        # Opening the page must not create the file; the first thing worth keeping does.
        if not self._ready:
            secure_database_file(self.path)
        db = sqlite3.connect(str(self.path), timeout=10)
        db.row_factory = sqlite3.Row
        try:
            with db:
                if not self._ready:
                    db.execute("CREATE TABLE IF NOT EXISTS lessons (id TEXT PRIMARY KEY, body TEXT NOT NULL, missing TEXT NOT NULL, added_at TEXT NOT NULL)")
                    db.execute("""CREATE TABLE IF NOT EXISTS attempts (id TEXT PRIMARY KEY, lesson TEXT NOT NULL, right INTEGER NOT NULL,
                        total INTEGER NOT NULL, passed INTEGER NOT NULL, seconds INTEGER NOT NULL, finished_at TEXT NOT NULL)""")
                    db.execute("CREATE TABLE IF NOT EXISTS feedback (id TEXT PRIMARY KEY, lesson TEXT NOT NULL, answers TEXT NOT NULL, comment TEXT NOT NULL, sent_at TEXT NOT NULL)")
                    self._ready = True
                yield db
        finally:
            db.close()

    def own(self) -> List[Dict[str, Any]]:
        if not self.path.is_file():
            return []
        with self._connect() as db:
            return [{**json.loads(row["body"]), "missing": json.loads(row["missing"]), "added_at": row["added_at"], "own": True}
                    for row in db.execute("SELECT * FROM lessons ORDER BY added_at DESC")]

    def lesson(self, number: Any) -> Dict[str, Any]:
        found = isinstance(number, str) and (self.shipped.get(number) or next((lesson for lesson in self.own() if lesson["id"] == number), None))
        _need(found, "no such lesson")
        return found

    def add(self, raw: Any, document: Optional[Dict[str, Any]]) -> Dict[str, Any]:
        lesson = check_lesson(raw)
        _need(lesson["id"] not in self.shipped, "a lesson with this id comes with the program")
        missing = missing_quotes(lesson, document) if document and document["sections"] else quotes_of(lesson)
        with self._connect() as db:
            db.execute("INSERT OR REPLACE INTO lessons VALUES(?, ?, ?, ?)", (lesson["id"], json.dumps(lesson, ensure_ascii=False), json.dumps(missing, ensure_ascii=False), _now()))
        return {"id": lesson["id"], "quotes": len(quotes_of(lesson)), "missing": missing}

    def remove(self, number: Any) -> None:
        with self._connect() as db:
            _need(db.execute("DELETE FROM lessons WHERE id = ?", (str(number),)).rowcount, "no such lesson")

    def attempt(self, number: Any, answers: Any, seconds: Any) -> Dict[str, Any]:
        lesson = self.lesson(number)
        questions = lesson["questions"]
        _need(isinstance(answers, list) and len(answers) == len(questions) and all(type(a) is int for a in answers), "every question needs an answer")
        right = sum(answer == question["answer"] for answer, question in zip(answers, questions))
        passed = right * 100 >= PASS_MARK * len(questions)
        with self._connect() as db:
            db.execute("INSERT INTO attempts VALUES(?, ?, ?, ?, ?, ?, ?)", (uuid.uuid4().hex[:12], lesson["id"], right, len(questions), int(passed),
                                                                         max(0, min(int(seconds), 36000)) if type(seconds) in (int, float) else 0, _now()))
        return {"right": right, "total": len(questions), "passed": passed}

    def feedback(self, number: Any, answers: Any, comment: Any) -> None:
        lesson = self.lesson(number)
        _need(isinstance(answers, dict) and set(answers) == set(FEEDBACK) and all(type(a) is int and 1 <= a <= 5 for a in answers.values()), "please answer every question")
        _need(isinstance(comment, str) and len(comment) <= 2000, "the comment is too long")
        with self._connect() as db:
            db.execute("INSERT INTO feedback VALUES(?, ?, ?, ?, ?)", (uuid.uuid4().hex[:12], lesson["id"], json.dumps(answers), comment.strip(), _now()))

    def records(self) -> Dict[str, Dict[str, Any]]:
        """For each lesson: the best result, whether it was passed, and whether feedback was given."""
        if not self.path.is_file():
            return {}
        with self._connect() as db:
            records = {row["lesson"]: {"best": row["best"], "total": row["total"], "passed": bool(row["passed"]), "tries": row["tries"], "last": row["last"], "passed_at": row["passed_at"] or "", "feedback": False}
                       for row in db.execute("""SELECT lesson, MAX(right) AS best, MAX(total) AS total, MAX(passed) AS passed, COUNT(*) AS tries, MAX(finished_at) AS last,
                           MIN(CASE WHEN passed THEN finished_at END) AS passed_at FROM attempts GROUP BY lesson""")}
            for row in db.execute("SELECT DISTINCT lesson FROM feedback"):
                if row["lesson"] in records:
                    records[row["lesson"]]["feedback"] = True
        return records
