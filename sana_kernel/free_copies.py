"""Where else an article can be read: asked from OpenAlex, for articles without a PDF on the shelf.

Two answers are kept apart. "licensed": a Creative Commons licence is stated, so the reader may keep
a copy. "free": the publisher or an archive lets anybody read it, which is not a permission to copy.
The program only shows the link. It never downloads from these sites: many refuse programs, and the
shelf keeps a PDF only when the article and the PMC dataset state the same licence.

Only DOIs are sent, without a key or an address. OpenAlex gives everybody a small daily allowance;
one round for a library of 4,000 articles uses about 40 of 1,000 questions.
"""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import re
import sqlite3
from typing import Any, Dict, Iterable, List
import urllib.parse

from .article_intake import Fetch, IntakeError, _json
from .provenance import _now

SEARCH = "https://api.openalex.org/works"
BATCH = 100
RECHECK = timedelta(days=30)
LICENCES = {"cc-by": "CC BY", "cc-by-nc": "CC BY-NC", "cc-by-nd": "CC BY-ND", "cc-by-sa": "CC BY-SA",
            "cc-by-nc-nd": "CC BY-NC-ND", "cc-by-nc-sa": "CC BY-NC-SA", "cc0": "CC0"}


def create(db: sqlite3.Connection) -> None:
    db.execute("""CREATE TABLE IF NOT EXISTS elsewhere (doi TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK(kind IN ('', 'free', 'licensed')),
        licence TEXT NOT NULL, url TEXT NOT NULL, site TEXT NOT NULL, checked_at TEXT NOT NULL)""")


def _https(value: Any) -> str:
    try:
        parts = urllib.parse.urlsplit(str(value or ""))
    except ValueError:
        return ""
    # A link that works over http is offered over https; anything else is left out.
    return urllib.parse.urlunsplit(("https", *parts[1:])) if parts.scheme in {"http", "https"} and parts.hostname and not parts.username else ""


def read(work: Dict[str, Any]) -> Dict[str, str]:
    """What one record says. No statement at all counts as not free."""
    nothing = {"kind": "", "licence": "", "url": "", "site": ""}
    place = work.get("best_oa_location")
    if not isinstance(place, dict) or not place.get("is_oa"):
        return nothing
    # The page before the PDF: publishers often show a program or a new visitor nothing at the PDF's address.
    url = _https(place.get("landing_page_url")) or _https(place.get("pdf_url"))
    if not url:
        return nothing
    licence = LICENCES.get(str(place.get("license") or ""), "")
    source = place.get("source") if isinstance(place.get("source"), dict) else {}
    return {"kind": "licensed" if licence else "free", "licence": licence, "url": url,
            "site": str(source.get("display_name") or urllib.parse.urlsplit(url).hostname)[:120]}


def due(db: sqlite3.Connection, dois: Iterable[str]) -> List[str]:
    old = (datetime.now(timezone.utc) - RECHECK).isoformat()
    recent = {row[0] for row in db.execute("SELECT doi FROM elsewhere WHERE checked_at >= ?", (old,))}
    # A comma or a bar would be read as part of the question.
    return [doi for doi in dict.fromkeys(doi.lower() for doi in dois)
            if re.fullmatch(r"10\.\d{4,9}/[^\s,|\"]+", doi) and doi not in recent]


def ask(dois: List[str], fetch: Fetch) -> List[tuple]:
    """At most BATCH articles in one question. An unknown DOI is noted too, so that it is not asked daily."""
    query = {"filter": "doi:" + "|".join(dois), "per-page": str(BATCH), "select": "doi,best_oa_location"}
    answer = _json(fetch(SEARCH + "?" + urllib.parse.urlencode(query))[0], "OpenAlex")
    works = answer.get("results") if isinstance(answer, dict) else None
    if not isinstance(works, list):
        raise IntakeError("OpenAlex returned no list")
    found = {re.sub(r"^https?://(?:dx\.)?doi\.org/", "", str(work.get("doi") or "").lower()): read(work) for work in works if isinstance(work, dict)}
    now = _now()
    return [(doi, *(found.get(doi) or read({})).values(), now) for doi in dois]


def keep(db: sqlite3.Connection, rows: List[tuple]) -> None:
    db.executemany("INSERT OR REPLACE INTO elsewhere VALUES(?, ?, ?, ?, ?, ?)", rows)


def entries(db: sqlite3.Connection) -> Dict[str, Dict[str, str]]:
    return {row["doi"]: {name: row[name] for name in ("kind", "licence", "url", "site")}
            for row in db.execute("SELECT * FROM elsewhere WHERE kind <> ''")}
