"""Figures of the open-access articles on the shelf: captions kept here, images left at PMC.

A figure is listed only when its article carries a confirmed Creative Commons licence and its
caption credits nobody else. Labels are suggested from words in the caption, never from the image.
"""
from __future__ import annotations

from collections import Counter
import json
import sqlite3
from typing import Any, Dict, Iterable, List

from .provenance import _now

# Raise this when the caption rules change, and every article is read again.
RULES = "1"
# Photographs may show a child's face. They are listed only when a reader asks for them.
HELD_BACK = "clinical_photograph"
FIELDS = ("kind", "region", "age")


def create(db: sqlite3.Connection) -> None:
    db.execute("""CREATE TABLE IF NOT EXISTS figures (
        id INTEGER PRIMARY KEY, key TEXT NOT NULL, number INTEGER NOT NULL, label TEXT NOT NULL, caption TEXT NOT NULL,
        image TEXT NOT NULL, page TEXT NOT NULL, kind TEXT NOT NULL, regions TEXT NOT NULL, ages TEXT NOT NULL)""")
    db.execute("CREATE INDEX IF NOT EXISTS figures_key ON figures(key)")
    db.execute("CREATE TABLE IF NOT EXISTS figure_reads (key TEXT PRIMARY KEY, rules TEXT NOT NULL, read_at TEXT NOT NULL)")
    db.execute("""CREATE VIRTUAL TABLE IF NOT EXISTS captions USING fts5(
        body, tokenize = 'porter unicode61 remove_diacritics 2')""")


def drop(db: sqlite3.Connection, key: str) -> None:
    db.execute("DELETE FROM captions WHERE rowid IN (SELECT id FROM figures WHERE key = ?)", (key,))
    db.execute("DELETE FROM figures WHERE key = ?", (key,))
    db.execute("DELETE FROM figure_reads WHERE key = ?", (key,))


def keep(db: sqlite3.Connection, key: str, figures: Iterable[Dict[str, Any]]) -> None:
    drop(db, key)
    shown = [figure for figure in figures if figure["image_url"] and not figure["is_table"]]
    for number, figure in enumerate(shown):
        labels = figure["suggested"]
        row = db.execute("INSERT INTO figures(key, number, label, caption, image, page, kind, regions, ages) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)", (
            key, number, figure["label"], figure["caption"], figure["image_url"], figure["page_url"],
            labels["visual_type"]["value"] if labels["visual_type"] else "",
            json.dumps([label["value"] for label in labels["anatomy_regions"]]),
            json.dumps([label["value"] for label in labels["age_groups"]]))).lastrowid
        db.execute("INSERT INTO captions(rowid, body) VALUES(?, ?)", (row, f"{figure['label']} {figure['caption']}"))
    db.execute("INSERT INTO figure_reads VALUES(?, ?, ?)", (key, RULES, _now()))


def unread(db: sqlite3.Connection) -> List[Dict[str, str]]:
    """Open articles whose figures were not listed yet, or by older rules."""
    return [dict(row) for row in db.execute("""SELECT a.key, a.pmcid FROM articles a LEFT JOIN figure_reads r ON r.key = a.key
        WHERE a.state <> 'closed' AND (r.rules IS NULL OR r.rules <> ?)""", (RULES,))]


def count(db: sqlite3.Connection) -> int:
    return db.execute("SELECT COUNT(*) FROM figures").fetchone()[0]


def covers(db: sqlite3.Connection) -> Dict[str, List[Any]]:
    """For each article the figure to show in a list, and how many there are."""
    return {row["key"]: [row["image"] or "", row["number"]] for row in db.execute("""SELECT f.key, COUNT(*) AS number,
        (SELECT g.image FROM figures g WHERE g.key = f.key AND g.kind <> ? ORDER BY g.number LIMIT 1) AS image
        FROM figures f JOIN articles a ON a.key = f.key WHERE a.state <> 'closed' GROUP BY f.key""", (HELD_BACK,))}


def find(db: sqlite3.Connection, phrase: str, wanted: Dict[str, str], articles: Dict[str, int], hidden: Iterable[str],
         titled: Iterable[str] = (), start: int = 0, limit: int = 24) -> Dict[str, Any]:
    """One page of figures, and how many there are of each kind, region and age group.

    ``articles`` gives the library's order. Without a search, every article shows its first
    figure before any article shows its second. With one, captions that match come first, then
    the figures of ``titled``: articles whose title matches.
    """
    columns = "f.*, a.pmcid, a.licence, a.licence_url"
    everything = f"SELECT {columns} FROM figures f JOIN articles a ON a.key = f.key WHERE a.state <> 'closed'"  # nosec B608 - fixed text
    rows = db.execute(everything).fetchall()
    if phrase:
        ranked = [row[0] for row in db.execute("SELECT rowid FROM captions WHERE captions MATCH ? ORDER BY rank", (phrase,))]
        place = {figure: position for position, figure in enumerate(ranked)}
        titled = set(titled)
        rows = sorted((row for row in rows if row["id"] in place or row["key"] in titled),
                      key=lambda row: (place.get(row["id"], len(ranked)), articles.get(row["key"], len(articles)), row["id"]))
    hidden = set(hidden)
    found = [{**dict(row), "values": {"kind": [row["kind"]] if row["kind"] else [], "region": json.loads(row["regions"]),
                                      "age": json.loads(row["ages"])}} for row in rows if row["key"] not in hidden]
    if not phrase:
        last = len(articles)
        found.sort(key=lambda figure: (figure["number"], articles.get(figure["key"], last), figure["id"]))
    fits = lambda figure, fields: all(not wanted.get(name) or wanted[name] in figure["values"][name] for name in fields)
    # Each choice shows what it would give together with the other two.
    counts = {name: Counter(value for figure in found if fits(figure, [other for other in FIELDS if other != name])
                            for value in figure["values"][name]) for name in FIELDS}
    chosen = [figure for figure in found if fits(figure, FIELDS)]
    held = 0
    if wanted.get("kind") != HELD_BACK:
        shown = [figure for figure in chosen if figure["kind"] != HELD_BACK]
        held, chosen = len(chosen) - len(shown), shown
    return {"total": len(chosen), "held_back": held, "counts": {name: dict(counter) for name, counter in counts.items()}, "figures": [{
        "key": figure["key"], "pmcid": figure["pmcid"], "label": figure["label"], "caption": figure["caption"],
        "image": figure["image"], "page": figure["page"], "licence": [figure["licence"], figure["licence_url"]],
        "kind": figure["kind"], "regions": figure["values"]["region"], "ages": figure["values"]["age"],
    } for figure in chosen[start:start + limit]]}
