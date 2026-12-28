"""PDF shelf: open-access articles of the reading library, kept on this computer.

A PDF is kept only when the article itself carries a Creative Commons licence and the PMC
open-access dataset declares the same one. The file is stored unchanged and checked against
the checksum the dataset publishes. "Free to read" without a licence is never enough.
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone
import hashlib
import os
from pathlib import Path
import re
import shutil
import sqlite3
import threading
from typing import Any, Callable, Dict, Iterable, List, Optional
import urllib.error
import urllib.parse
import urllib.request

from . import free_copies, gallery
from .article_intake import EUTILS, PMC_BUCKET, IntakeError, _json, _licence, _open_full_text, open_pdf, read_figures
from .provenance import USER_AGENT, ProvenanceError, _NoRedirectHandler, _http_get, _now, _provider_params
from .store import secure_database_file

DEFAULT_SHELF = ".sana-kernel/shelf"
DEFAULT_LIMIT_GB = 5.0
KEEP_FREE_BYTES = 2_000_000_000
MAX_AUTOMATIC_BYTES = 60_000_000
MAX_PDF_BYTES = 400_000_000
RECHECK = timedelta(days=30)
READING = 1  # Raise this when the rules for reading a licence change.
PUBMED_BATCH = 100
# British and American spelling, and a plural the stemmer does not know.
SPELLINGS = (("paed", "ped"), ("oedem", "edem"), ("oesoph", "esoph"), ("haem", "hem"), ("anaesth", "anesth"),
             ("foet", "fet"), ("tumour", "tumor"), ("caec", "cec"), ("faec", "fec"), ("orthopaed", "orthoped"),
             ("grey", "gray"), ("fibre", "fiber"), ("centre", "center"), ("children", "child"))
Download = Callable[[str, Path, int], str]


class ShelfError(ValueError):
    """The PDF cannot be kept or opened."""


def item_key(item: Dict[str, Any]) -> str:
    return item["doi"].lower() if item.get("doi") else f"pmid:{item.get('pmid') or ''}"


def _spellings(word: str) -> List[str]:
    word = word.lower()
    forms = {word}
    for one, other in SPELLINGS:
        forms |= {word.replace(one, other)}
        # "ped" inside "stopped" or "hem" inside "them" is not a spelling variant.
        if word.startswith(other):
            forms.add(one + word[len(other):])
    return sorted(forms)


def download_file(url: str, destination: Path, limit: int) -> str:
    """Stream one file of the open dataset to disk. Returns its MD5, which the dataset publishes."""
    if not url.startswith(PMC_BUCKET + "/"):
        raise ShelfError("PDFs are only taken from the PMC open-access dataset")
    digest, size = hashlib.md5(usedforsecurity=False), 0
    opener = urllib.request.build_opener(_NoRedirectHandler())
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with opener.open(request, timeout=60) as response, destination.open("wb") as target:
            while True:
                chunk = response.read(1 << 18)
                if not chunk:
                    return digest.hexdigest()
                size += len(chunk)
                if size > limit:
                    raise ShelfError("the PDF is larger than allowed")
                digest.update(chunk)
                target.write(chunk)
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        raise ShelfError(f"the PDF could not be downloaded: {type(exc).__name__}") from exc


class Shelf:
    def __init__(self, root: str | Path = DEFAULT_SHELF, *, fetch=None, download: Optional[Download] = None,
                 limit_bytes: int = int(DEFAULT_LIMIT_GB * 1e9)):
        self.root = Path(root).expanduser()
        self.fetch = fetch or _http_get
        self.download = download or download_file
        self.limit_bytes = limit_bytes
        self.stopping = threading.Event()
        self.activity = ""
        self._saving: Dict[str, threading.Lock] = {}
        self._guard = threading.Lock()
        (self.root / "pdf").mkdir(parents=True, exist_ok=True)
        self.database = self.root / "shelf.sqlite3"
        secure_database_file(self.database)
        with self._connect() as db:
            db.execute("PRAGMA journal_mode = WAL")
            db.execute("""CREATE TABLE IF NOT EXISTS articles (
                key TEXT PRIMARY KEY, pmcid TEXT NOT NULL, state TEXT NOT NULL CHECK(state IN ('closed', 'open', 'saved')),
                licence TEXT NOT NULL, licence_url TEXT NOT NULL, source TEXT NOT NULL, md5 TEXT NOT NULL,
                bytes INTEGER NOT NULL, checked_at TEXT NOT NULL, saved_at TEXT NOT NULL)""")
            db.execute("""CREATE TABLE IF NOT EXISTS pubmed (
                pmid TEXT PRIMARY KEY, pmcid TEXT NOT NULL, notice TEXT NOT NULL, checked_at TEXT NOT NULL)""")
            db.execute("""CREATE VIRTUAL TABLE IF NOT EXISTS texts USING fts5(
                key UNINDEXED, body, tokenize = 'porter unicode61 remove_diacritics 2')""")
            gallery.create(db)
            free_copies.create(db)
            if db.execute("PRAGMA user_version").fetchone()[0] < READING:
                # The licence is read better than before: articles once found closed are looked at again.
                db.execute("UPDATE articles SET checked_at = '' WHERE state = 'closed'")
                db.execute(f"PRAGMA user_version = {READING}")

    @contextmanager
    def _connect(self):
        db = sqlite3.connect(str(self.database), timeout=30)
        db.row_factory = sqlite3.Row
        try:
            with db:
                yield db
        finally:
            db.close()

    # -- What is on the shelf --------------------------------------------------------

    def entries(self) -> Dict[str, Dict[str, Any]]:
        with self._connect() as db:
            return {row["key"]: {
                "pmcid": row["pmcid"], "licence": [row["licence"], row["licence_url"]], "bytes": row["bytes"],
                "saved": row["state"] == "saved", "url": f"{PMC_BUCKET}/{urllib.parse.quote(row['source'])}",
            } for row in db.execute("SELECT * FROM articles WHERE state <> 'closed'")}

    def elsewhere(self) -> Dict[str, Dict[str, str]]:
        """Free copies on other sites, for articles whose PDF is not on this shelf."""
        with self._connect() as db:
            here = {row[0] for row in db.execute("SELECT key FROM articles WHERE state <> 'closed'")}
            return {doi: copy for doi, copy in free_copies.entries(db).items() if doi not in here}

    def notices(self) -> Dict[str, str]:
        with self._connect() as db:
            return {row["pmid"]: row["notice"] for row in db.execute("SELECT * FROM pubmed WHERE notice <> ''")}

    def status(self) -> Dict[str, Any]:
        with self._connect() as db:
            row = db.execute("""SELECT COUNT(*) AS found, COALESCE(SUM(state = 'saved'), 0) AS saved,
                COALESCE(SUM(CASE WHEN state = 'saved' THEN bytes END), 0) AS bytes
                FROM articles WHERE state <> 'closed'""").fetchone()
            checked = db.execute("SELECT COUNT(*), MIN(checked_at) FROM pubmed").fetchone()
            figures = gallery.count(db)
        return {"found": row["found"], "saved": row["saved"], "bytes": row["bytes"], "activity": self.activity, "figures": figures,
                "notices_checked": checked[0], "notices_checked_at": checked[1] or ""}

    def _file(self, source: str) -> Path:
        return self.root / "pdf" / source.rsplit("/", 1)[1]

    # -- Finding open articles -------------------------------------------------------

    def ask_pubmed(self, pmids: Iterable[str]) -> None:
        """PMC numbers, and notices of retraction or concern. Needs the contact address."""
        old = (datetime.now(timezone.utc) - RECHECK).isoformat()
        with self._connect() as db:
            recent = {row[0] for row in db.execute("SELECT pmid FROM pubmed WHERE checked_at >= ?", (old,))}
        wanted = [pmid for pmid in dict.fromkeys(pmids) if re.fullmatch(r"\d{1,9}", pmid or "") and pmid not in recent]
        for start in range(0, len(wanted), PUBMED_BATCH):
            if self.stopping.is_set():
                return
            batch = wanted[start:start + PUBMED_BATCH]
            self.activity = f"pubmed {start + len(batch)}/{len(wanted)}"
            query = _provider_params("PUBMED", {"db": "pubmed", "id": ",".join(batch), "retmode": "json"})
            records = _json(self.fetch(EUTILS + "esummary.fcgi?" + urllib.parse.urlencode(query))[0], "PubMed").get("result") or {}
            query = _provider_params("PUBMED", {
                "db": "pubmed", "retmode": "json", "retmax": str(PUBMED_BATCH),
                "term": f"hasexpressionofconcernin AND ({' OR '.join(pmid + '[uid]' for pmid in batch)})"})
            concern = (_json(self.fetch(EUTILS + "esearch.fcgi?" + urllib.parse.urlencode(query))[0], "PubMed")
                       .get("esearchresult") or {}).get("idlist") or []
            rows = []
            for pmid in batch:
                record = records.get(pmid)
                if not isinstance(record, dict) or record.get("error"):
                    continue
                pmcid = next((str(i.get("value")) for i in record.get("articleids") or [] if i.get("idtype") == "pmc"), "")
                retracted = "Retracted Publication" in (record.get("pubtype") or [])
                rows.append((pmid, pmcid if re.fullmatch(r"PMC\d+", pmcid) else "",
                             "retracted" if retracted else "concern" if pmid in concern else "", _now()))
            with self._connect() as db:
                db.executemany("INSERT OR REPLACE INTO pubmed VALUES(?, ?, ?, ?)", rows)

    def check(self, item: Dict[str, Any], pmcid: str) -> None:
        """Decide whether this article's PDF may be kept. A network failure decides nothing."""
        full = _open_full_text(pmcid, (item.get("doi") or "").lower(), self.fetch)[0]
        if full is not None and not item.get("doi") and str(full["info"].get("pmid") or "") != str(item.get("pmid")):
            full = None  # The dataset holds another article under this number.
        licence = _licence(full)
        pdf = open_pdf(full, licence)
        self.record(item_key(item), pmcid, pdf, self._text(full) if pdf else "")
        if pdf:
            with self._connect() as db:
                gallery.keep(db, item_key(item), read_figures(full, licence))

    def _text(self, full: Dict[str, Any]) -> str:
        """The article's own words, for searching. Reference lists would match other articles' titles."""
        found = re.match(r"s3://pmc-oa-opendata/(PMC\d+\.\d+/PMC\d+\.\d+\.txt)\?", str(full["info"].get("text_url") or ""))
        if not found:
            return ""
        text = self.fetch(f"{PMC_BUCKET}/{found.group(1)}")[0].decode("utf-8", errors="replace")
        text = re.split(r"\n(?:References|REFERENCES|Bibliography)\s*\n", text)[0]
        # Everything before the licence line is journal data, names and addresses.
        text = re.split(r"\nLicense: [^\n]*\n", text, maxsplit=1)[-1]
        return re.sub(r"\s+", " ", text).strip()

    def record(self, key: str, pmcid: str, pdf: Optional[Dict[str, Any]], text: Optional[str] = None) -> None:
        """Note an article. Without its text, the background check still visits it."""
        pdf = pdf or {"licence": ["", ""], "source": "", "md5": "", "bytes": 0}
        with self._connect() as db:
            before = db.execute("SELECT md5, checked_at, saved_at FROM articles WHERE key = ?", (key,)).fetchone()
            # A new version has a new checksum and is fetched again.
            kept = bool(pdf["source"] and before and before["saved_at"] and before["md5"] == pdf["md5"]
                        and self._file(pdf["source"]).is_file())
            db.execute("INSERT OR REPLACE INTO articles VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", (
                key, pmcid, "saved" if kept else "open" if pdf["source"] else "closed", *pdf["licence"],
                pdf["source"], pdf["md5"], pdf["bytes"],
                _now() if text is not None else before["checked_at"] if before else "", before["saved_at"] if kept else ""))
            if text or not pdf["source"]:
                db.execute("DELETE FROM texts WHERE key = ?", (key,))
            if not pdf["source"]:
                gallery.drop(db, key)
            if text:
                db.execute("INSERT INTO texts(key, body) VALUES(?, ?)", (key, text))

    def search(self, query: str, limit: int = 30) -> List[Dict[str, str]]:
        """Articles whose text holds every word, best match first, with a short quotation.

        The words that matched are marked with \\x02 and \\x03.
        """
        phrase = self._phrase(query)
        if not phrase:
            return []
        with self._connect() as db:
            return [dict(row) for row in db.execute("""SELECT key, snippet(texts, 1, char(2), char(3), ' … ', 28) AS quote
                FROM texts WHERE texts MATCH ? ORDER BY rank LIMIT ?""", (phrase, limit))]

    @staticmethod
    def _phrase(query: str) -> str:
        # Quoted, so that nothing a reader types is taken as search syntax. The last word may be unfinished.
        words = re.findall(r"\w+", query)[:12]
        return " AND ".join("(" + " OR ".join(
            f'"{form}"' + ("*" if position == len(words) and len(form) > 2 else "") for form in _spellings(word)) + ")"
            for position, word in enumerate(words, 1))

    def figures(self, query: str, wanted: Dict[str, str], articles: Dict[str, int], hidden: Iterable[str] = (),
                titles: Optional[Dict[str, str]] = None, start: int = 0) -> Dict[str, Any]:
        """One page of the figure library. See gallery.find."""
        words = [_spellings(word) for word in re.findall(r"\w+", query)[:12]]
        titled = [key for key, title in (titles or {}).items()
                  if words and all(any(form in title.lower() for form in forms) for forms in words)]
        with self._connect() as db:
            return {**gallery.find(db, self._phrase(query), wanted, articles, hidden, titled, start),
                    "unread": len(gallery.unread(db)), "activity": self.activity}

    def covers(self) -> Dict[str, List[Any]]:
        with self._connect() as db:
            return gallery.covers(db)

    def pmcid_of(self, key: str) -> str:
        with self._connect() as db:
            row = db.execute("SELECT pmcid FROM articles WHERE key = ?", (key,)).fetchone()
        return row["pmcid"] if row else ""

    # -- Keeping PDFs ----------------------------------------------------------------

    def open(self, pmcid: str) -> Path:
        """The PDF of one article, fetched now if it is not on the shelf yet."""
        with self._guard:
            lock = self._saving.setdefault(pmcid, threading.Lock())
        with lock:
            with self._connect() as db:
                row = db.execute("SELECT * FROM articles WHERE pmcid = ? AND state <> 'closed'", (pmcid,)).fetchone()
            if row is None:
                raise ShelfError("this article has no open PDF on the shelf")
            path = self._file(row["source"])
            if row["state"] == "saved" and path.is_file():
                return path
            partial = path.with_suffix(".part")
            try:
                digest = self.download(f"{PMC_BUCKET}/{urllib.parse.quote(row['source'])}", partial, MAX_PDF_BYTES)
                with partial.open("rb") as handle:
                    header = handle.read(5)
                if digest != row["md5"] or header != b"%PDF-":
                    raise ShelfError("the PDF does not match its published checksum")
                size = partial.stat().st_size
                os.replace(partial, path)
            finally:
                partial.unlink(missing_ok=True)
            with self._connect() as db:
                db.execute("UPDATE articles SET state = 'saved', bytes = ?, saved_at = ? WHERE key = ?",
                           (size, _now(), row["key"]))
            return path

    def _room_for(self, size: int) -> bool:
        with self._connect() as db:
            used = db.execute("SELECT COALESCE(SUM(bytes), 0) FROM articles WHERE state = 'saved'").fetchone()[0]
        return used + size <= self.limit_bytes and shutil.disk_usage(self.root).free - size > KEEP_FREE_BYTES

    # -- Everything, in the background -----------------------------------------------

    def sync(self, items: List[Dict[str, Any]], *, save: bool = True) -> Dict[str, Any]:
        """Find the open articles of the library, then keep their PDFs, in library order."""
        problem = ""
        try:
            # The registry's own PMC numbers first, so that PDFs can be opened within a minute.
            self._check_all(items)
            try:
                self.ask_pubmed(item.get("pmid", "") for item in items)
                self._check_all(items)
            except (ProvenanceError, IntakeError) as exc:
                problem = str(exc)
            try:
                self.ask_elsewhere(items)
            except (ProvenanceError, IntakeError) as exc:
                problem = problem or str(exc)
            with self._connect() as db:
                waiting = gallery.unread(db)
            self._each(self._list_figures_quietly, waiting, workers=12, name="figures")
            if save:
                entries = self.entries()
                waiting = [entries[key] for key in map(item_key, items) if key in entries and not entries[key]["saved"]]
                self._each(self._save_quietly, waiting, workers=4, name="pdf")
        finally:
            self.activity = ""
        return {**self.status(), "problem": problem}

    def ask_elsewhere(self, items: List[Dict[str, Any]]) -> None:
        """Where the other articles can be read. The first refusal ends the round."""
        here = self.entries()
        with self._connect() as db:
            wanted = free_copies.due(db, [item["doi"] for item in items if item.get("doi") and item_key(item) not in here])
        for start in range(0, len(wanted), free_copies.BATCH):
            if self.stopping.is_set():
                return
            batch = wanted[start:start + free_copies.BATCH]
            self.activity = f"elsewhere {start + len(batch)}/{len(wanted)}"
            rows = free_copies.ask(batch, self.fetch)
            with self._connect() as db:
                free_copies.keep(db, rows)

    def _check_all(self, items) -> None:
        old = (datetime.now(timezone.utc) - RECHECK).isoformat()
        with self._connect() as db:
            numbers = {row["pmid"]: row["pmcid"] for row in db.execute("SELECT pmid, pmcid FROM pubmed WHERE pmcid <> ''")}
            recent = {row[0] for row in db.execute("SELECT key FROM articles WHERE checked_at >= ?", (old,))}
        todo = [(item, pmcid) for item in items if item_key(item) not in recent
                for pmcid in [item.get("pmc") or numbers.get(item.get("pmid", ""), "")] if pmcid]
        self._each(self._check_quietly, todo, workers=12, name="licence")

    def _each(self, work, todo, *, workers: int, name: str) -> None:
        done = 0
        with ThreadPoolExecutor(workers) as pool:
            for _ in pool.map(work, todo):
                done += 1
                self.activity = f"{name} {done}/{len(todo)}"

    def _check_quietly(self, pair) -> None:
        if not self.stopping.is_set():
            try:
                self.check(*pair)
            except (ProvenanceError, IntakeError):
                pass  # Tried again at the next start.

    def _list_figures_quietly(self, article) -> None:
        """For articles that were checked before the figure library existed."""
        if self.stopping.is_set():
            return
        key = article["key"]
        try:
            full = _open_full_text(article["pmcid"], "" if key.startswith("pmid:") else key, self.fetch)[0]
        except (ProvenanceError, IntakeError):
            return  # Tried again at the next start.
        licence = _licence(full)
        with self._connect() as db:
            gallery.keep(db, key, read_figures(full, licence) if open_pdf(full, licence) else [])

    def _save_quietly(self, entry) -> None:
        if not self.stopping.is_set() and entry["bytes"] <= MAX_AUTOMATIC_BYTES and self._room_for(entry["bytes"]):
            try:
                self.open(entry["pmcid"])
            except (ShelfError, OSError):
                pass  # Tried again at the next start, or when a reader opens it.
