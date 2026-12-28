"""Reference channels: collections outside the library, each shown as far as its owner allows.

- ECR EPOS: whole posters of ECR 2014 and later, under the open licence of EPOS (non-commercial).
- Radiology Assistant: images and illustrations, "for educational purposes with due credit being given
  to the original author and the Radiology Assistant". Its texts are not covered and only linked.
- Pediatric Radiology: the journal of the SPR and ESPR, from 2010 on, in the same way as RadioGraphics.
- RadioGraphics: RSNA keeps all rights. Titles and abstracts come from PubMed, and figures only from
  the few articles that carry a Creative Commons licence in PMC.
- CIRSE: its journals on children and open-access articles on paediatric intervention, in the same way.
  The CIRSE Library may not be reproduced and is only linked.

When PubMed does not answer, the lists and abstracts of the journals come from Europe PMC instead.

Pages are asked for once and slowly, and images stay on the site of their owner.
"""
from __future__ import annotations

from contextlib import contextmanager
from datetime import datetime, timezone
from html import unescape
import json
from pathlib import Path
import re
import sqlite3
import threading
from typing import Any, Dict, Iterable, List, Optional
import urllib.parse

from . import epos, europe_pmc, gallery
from .article_intake import EUTILS, PMC_BUCKET, Fetch, IntakeError, _json, classify_caption
from .provenance import ProvenanceError, _http_get, _now, _provider_params
from .reader import read_document
from .store import secure_database_file

PAUSE = 2.5  # seconds between two pages read in the background, on top of the transport's own pace
PAGES_A_START = 600  # A large channel fills over several starts instead of asking a site for everything at once.
# Where the images of all sources stand. Nothing else is shown or fetched.
IMAGE = re.compile(re.escape(PMC_BUCKET) + r"/PMC\d+\.\d+/[\w.%()-]+|" + re.escape(epos.SITE) + r"/posterimage/esr/[\w/]+/media/\d+|"
                   r"https://radiologyassistant\.nl/(?:assets|img/containers)/(?!.*\.\.)[\w./%()-]+")
RECHECK_DAYS = 30
BATCH = 200  # articles in one question to PubMed


class ChannelError(ValueError):
    """The entry is not in the channel, or its page cannot be read."""


class Channel:
    """The entries of one source, what is known of each, and its figures."""

    def __init__(self, root: str | Path, source: Any, *, fetch: Optional[Fetch] = None, pause: Optional[float] = None):
        self.source = source
        self.database = Path(root).expanduser() / f"{source.id}.sqlite3"
        self.fetch, self.pause = fetch or _http_get, source.pause if pause is None else pause
        self.stopping = threading.Event()
        self.activity = self.problem = ""
        self._ready = False
        self._running: Optional[threading.Thread] = None

    @contextmanager
    def _connect(self):
        if not self._ready:
            self.database.parent.mkdir(parents=True, exist_ok=True)
            secure_database_file(self.database)
        db = sqlite3.connect(str(self.database), timeout=30)
        db.row_factory = sqlite3.Row
        try:
            with db:
                if not self._ready:
                    db.execute("PRAGMA journal_mode = WAL")
                    db.execute("""CREATE TABLE IF NOT EXISTS entries (key TEXT PRIMARY KEY, year INTEGER NOT NULL, title TEXT NOT NULL, authors TEXT NOT NULL,
                        cover TEXT NOT NULL, award TEXT NOT NULL, kind TEXT NOT NULL DEFAULT '', facts TEXT NOT NULL DEFAULT '{}', detail TEXT NOT NULL DEFAULT '',
                        body TEXT NOT NULL DEFAULT '', seen_at TEXT NOT NULL)""")
                    # The figure library asks every source for the same tables.
                    db.execute("CREATE TABLE IF NOT EXISTS articles (key TEXT PRIMARY KEY, pmcid TEXT NOT NULL, state TEXT NOT NULL, licence TEXT NOT NULL, licence_url TEXT NOT NULL)")
                    gallery.create(db)
                    db.execute("CREATE TABLE IF NOT EXISTS listings (name TEXT PRIMARY KEY, total INTEGER NOT NULL, read_at TEXT NOT NULL)")
                    self._ready = True
                yield db
        finally:
            db.close()

    def page(self, address: str) -> str:
        return self.fetch(address)[0].decode("utf-8", errors="replace")

    def wait(self) -> bool:
        """True when the program is closing."""
        return self.stopping.wait(self.pause)

    def add(self, entries: Iterable[Dict[str, Any]]) -> None:
        with self._connect() as db:
            for entry in entries:
                db.execute("""INSERT INTO entries(key, year, title, authors, cover, award, kind, facts, seen_at) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)
                    ON CONFLICT(key) DO UPDATE SET title = excluded.title, authors = excluded.authors, facts = excluded.facts,
                    cover = CASE WHEN excluded.cover <> '' THEN excluded.cover ELSE cover END, award = CASE WHEN award = '' THEN excluded.award ELSE award END""",
                           (entry["key"], entry["year"], entry["title"], entry["authors"], entry.get("cover", ""), entry.get("award", ""), entry.get("kind", ""),
                            json.dumps(entry.get("facts", {}), ensure_ascii=False), _now()))

    def read_before(self, name: str) -> str:
        with self._connect() as db:
            row = db.execute("SELECT read_at FROM listings WHERE name = ?", (name,)).fetchone()
        return row["read_at"] if row else ""

    def listed(self, name: str, total: int) -> None:
        with self._connect() as db:
            db.execute("INSERT OR REPLACE INTO listings VALUES(?, ?, ?)", (name, total, _now()))

    def _row(self, key: str) -> sqlite3.Row:
        with self._connect() as db:
            row = db.execute("SELECT * FROM entries WHERE key = ?", (key,)).fetchone()
        if row is None:
            raise ChannelError("this entry is not in the channel")
        return row

    # -- Filling the channel ------------------------------------------------------------------

    def start(self) -> None:
        if self._running is None or not self._running.is_alive():
            self._running = threading.Thread(target=self.sync, daemon=True)
            self._running.start()

    def stop(self) -> None:
        """Ends the reading in the background, after the page that is being read."""
        self.stopping.set()
        if self._running is not None:
            self._running.join(2)

    def sync(self) -> Dict[str, Any]:
        """The list first, then the figures of every entry. What was read is not asked for again."""
        problem = ""
        try:
            problem = self.source.list(self)
            if self.source.figures_in_advance:
                with self._connect() as db:
                    waiting = [row["key"] for row in db.execute("SELECT * FROM entries WHERE detail = '' ORDER BY award = '', year DESC, key") if self.source.has_figures(row)]
                failed = 0
                for number, key in enumerate(waiting[:PAGES_A_START]):
                    if self.wait():
                        break
                    self.activity = f"figures {number + 1}/{len(waiting)}"
                    try:
                        self.detail(key)
                        failed = 0
                    except ChannelError:
                        continue
                    except ProvenanceError as exc:
                        problem, failed = str(exc), failed + 1
                        if failed >= 5:  # The site is busy, or does not want this now.
                            break
        except (ProvenanceError, IntakeError) as exc:
            problem = str(exc)
        finally:
            self.activity, self.problem = "", problem
        return self.status()

    def detail(self, key: str) -> Dict[str, Any]:
        """What the cover page of an entry tells, with its figures, kept after the first reading."""
        row = self._row(key)
        if row["detail"]:
            return json.loads(row["detail"])
        detail = self.source.detail(self, row)
        self.keep_figures(key, detail["figures"], detail.get("licence") or self.source.licence, detail.get("context", ""))
        # A photograph may show a child, so it is not put in front.
        cover = next((figure["image"] for figure in detail["figures"] if (classify_caption(figure["caption"])["visual_type"] or {}).get("value") != gallery.HELD_BACK), "")
        with self._connect() as db:
            db.execute("""UPDATE entries SET detail = ?, kind = CASE WHEN ? <> '' THEN ? ELSE kind END, award = CASE WHEN ? <> '' THEN ? ELSE award END,
                cover = CASE WHEN cover = '' THEN ? ELSE cover END WHERE key = ?""",
                       (json.dumps(detail, ensure_ascii=False), detail["kind"], detail["kind"], detail["award"], detail["award"],
                        cover, key))
        return detail

    def keep_figures(self, key: str, figures: List[Dict[str, Any]], licence: List[str], context: str = "") -> None:
        rows = [{"label": figure["label"], "caption": figure["caption"] or figure["label"], "is_table": False, "image_url": figure["image"], "page_url": figure["page"],
                 "suggested": classify_caption(f"{figure['caption']} {context}")} for figure in figures]
        with self._connect() as db:
            db.execute("INSERT OR REPLACE INTO articles VALUES(?, '', 'open', ?, ?)", (key, *licence))
            gallery.keep(db, key, rows)

    # -- Reading ----------------------------------------------------------------------------------

    def document(self, key: str) -> Dict[str, Any]:
        """The entry in the form of an article, as far as its owner allows."""
        row = self._row(key)
        if row["body"]:
            return json.loads(row["body"])
        document = {"channel": self.source.id, **self.source.document(self, row)}
        if self.source.may_store:
            with self._connect() as db:
                db.execute("UPDATE entries SET body = ? WHERE key = ?", (json.dumps(document, ensure_ascii=False), key))
        return document

    def search(self, words: str) -> List[str]:
        """Entries that the source itself finds by their content, where it offers a search."""
        words = re.sub(r"\s+", " ", words).strip()[:120]
        return self.source.search(self, words) if len(words) >= 3 else []

    def entries(self) -> List[Dict[str, Any]]:
        if not self.database.is_file():
            return []
        with self._connect() as db:
            counts = dict(db.execute("SELECT key, COUNT(*) FROM figures GROUP BY key").fetchall())
            return [{"key": row["key"], "year": row["year"], "title": row["title"], "authors": row["authors"], "cover": row["cover"], "award": row["award"], "kind": row["kind"],
                     **json.loads(row["facts"]), "keywords": (json.loads(row["detail"]) if row["detail"] else {}).get("keywords", []), "figures": counts.get(row["key"], 0)}
                    for row in db.execute("SELECT * FROM entries ORDER BY year DESC, award = '', title")]

    def status(self) -> Dict[str, Any]:
        source = self.source
        result = {"id": source.id, "name": source.name, "site": source.site, "licence": source.licence, "links": source.links, "entries": 0, "figures": 0, "waiting": 0, "activity": self.activity, "problem": self.problem}
        if self.database.is_file():
            with self._connect() as db:
                rows = db.execute("SELECT key, facts, detail <> '' AS read FROM entries").fetchall()
                result.update(entries=len(rows), figures=gallery.count(db), waiting=sum(not row["read"] and source.has_figures(row) for row in rows))
        return result

    def figures(self, phrase: str, words: List[List[str]], wanted: Dict[str, str], start: int = 0) -> Dict[str, Any]:
        """The channel's part of the figure library, each figure with its entry."""
        entries = {entry["key"]: entry for entry in self.entries()}
        titled = [key for key, entry in entries.items() if words and all(any(form in entry["title"].lower() for form in forms) for forms in words)]
        with self._connect() as db:
            result = gallery.find(db, phrase, wanted, {key: place for place, key in enumerate(entries)}, (), titled, start)
        for figure in result["figures"]:
            entry = entries.get(figure["key"], {})
            figure["article"] = {"title": entry.get("title", ""), "by": entry.get("authors", ""), "in": self.source.place(figure["key"], entry), "year": entry.get("year") or "",
                                 "doi": entry.get("doi", ""), "pmid": entry.get("pmid", "")}
        return {**result, "unread": self.status()["waiting"], "activity": self.activity}


def _document(row: sqlite3.Row, **values: Any) -> Dict[str, Any]:
    return {"key": row["key"], "title": row["title"], "vi": "", "authors": [], "journal": "", "year": row["year"], "doi": "", "pmid": "", "pmcid": "", "keywords": [], "kind": row["kind"],
            "award": row["award"], "retracted": False, "abstract": [], "pdf": None, "sections": [], "figures": [], "references": [], "problems": [], "note": "", **values}


def _shown(figure: Dict[str, Any]) -> Dict[str, Any]:
    return {"label": figure["label"], "caption": figure["caption"], "is_table": False, "page_url": figure["page"], "image_url": figure["image"], "image_status": "shown"}


# -- ECR EPOS -----------------------------------------------------------------------------------------

class Website:
    """A site whose pages are read. Every page has figures, and what was read may be kept."""

    figures_in_advance = may_store = True
    pause = PAUSE
    links: List[List[str]] = []

    @staticmethod
    def has_figures(_row: sqlite3.Row) -> bool:
        return True


class Epos(Website):
    id, name, site, licence = "epos", "ECR EPOS", epos.SITE + "/poster/esr", epos.LICENCE

    @staticmethod
    def place(key: str, _entry: Dict[str, Any]) -> str:
        return f"ECR {key[3:7]} / {key.split('/')[1]}"

    def _listing(self, channel: Channel, *, year: int = 0, words: str = "", page: int = 1):
        query = [("society[]", "ECR"), ("multicategories[]", epos.AREA)] + ([("year[]", str(year))] if year else []) + ([("q", words)] if words else []) + [("page", str(page))]
        total, posters = epos.read_listing(channel.page(f"{epos.SITE}/poster/esr/browse?" + urllib.parse.urlencode(query)))
        channel.add({**poster, "year": int(poster["key"][3:7])} for poster in posters)
        return total, posters

    def list(self, channel: Channel) -> str:
        problem, today = "", datetime.now(timezone.utc)
        years = [year for year in range(today.year, epos.FIRST_YEAR - 1, -1)
                 # Past congresses do not change; the last two may still gain posters.
                 if not channel.read_before(str(year)) or year >= today.year - 1 and channel.read_before(str(year))[:7] != today.isoformat()[:7]]
        for number, year in enumerate(years):
            channel.activity = f"list {number + 1}/{len(years)}"
            total, page, missed = 1, 1, 0
            while (page - 1) * epos.PER_PAGE < total and page <= 40 and missed < 2:
                if channel.wait():
                    return problem
                try:
                    total, _ = self._listing(channel, year=year, page=page)
                except ProvenanceError as exc:
                    # One page can be broken on the site while the next ones are fine.
                    problem, missed, total = f"{year}: {exc}", missed + 1, max(total, page * epos.PER_PAGE + 1)
                page += 1
            if not missed:  # Otherwise the year is asked for again at the next start.
                channel.listed(str(year), total)
        return problem

    def search(self, channel: Channel, words: str) -> List[str]:
        return [poster["key"] for poster in self._listing(channel, words=words)[1]]

    def detail(self, channel: Channel, row: sqlite3.Row) -> Dict[str, Any]:
        if not epos.allowed(row["key"]):
            raise ChannelError("only posters of ECR 2014 and later are under the open licence")
        address = f"{epos.SITE}/poster/esr/{row['key']}"
        detail = epos.read_cover(channel.page(address))
        if not detail["sections"] and not detail["figures"]:
            raise ChannelError("this poster page could not be read")
        for figure in detail["figures"]:
            figure["page"] = address
        return detail

    def document(self, channel: Channel, row: sqlite3.Row) -> Dict[str, Any]:
        detail, address = channel.detail(row["key"]), f"{epos.SITE}/poster/esr/{row['key']}"
        sections, references = [], []
        for name in detail["sections"]:
            blocks = epos.read_section(channel.page(f"{address}/{urllib.parse.quote(name)}"), detail["figures"])
            if name.lower().startswith("references"):
                references = [{"text": re.sub(r"^\d+[.)]\s*", "", block["text"]), "doi": "", "pmid": ""} for block in blocks if len(block.get("text", "")) > 12]
            elif blocks:
                sections.append({"title": name, "level": 1, "blocks": blocks})
        return _document(row, authors=detail["authors"], journal=self.place(row["key"], {}), doi=detail["doi"], keywords=detail["keywords"], kind=detail["kind"], award=detail["award"],
                         licence={"name": self.licence[0], "url": self.licence[1], "open": True}, page=address, sections=sections, references=references,
                         figures=[_shown(figure) for figure in detail["figures"]])


# -- Radiology Assistant ---------------------------------------------------------------------------------

class Assistant(Website):
    id, name, site = "assistant", "Radiology Assistant", "https://radiologyassistant.nl"
    licence = ["Images for education, with credit to the author and the Radiology Assistant", "https://radiologyassistant.nl/disclaimer"]

    @staticmethod
    def place(_key: str, _entry: Dict[str, Any]) -> str:
        return "Radiology Assistant"

    def list(self, channel: Channel) -> str:
        before = channel.read_before("pediatrics")
        if before and (datetime.now(timezone.utc) - datetime.fromisoformat(before)).days < RECHECK_DAYS:
            return ""
        channel.activity = "list 1/1"
        page = channel.page(f"{self.site}/pediatrics")
        found = {address: re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]+>", " ", title))).strip()
                 for address, title in re.findall(r'<a[^>]+href="(?:https://radiologyassistant\.nl)?/(pediatrics/[\w-]+/[\w-]+)"[^>]*>(.*?)</a>', page, flags=re.DOTALL)}
        channel.add({"key": address, "year": 0, "title": title or address.rsplit("/", 1)[1].replace("-", " ").capitalize(), "authors": "", "kind": "Lesson"} for address, title in found.items())
        channel.listed("pediatrics", len(found))
        return ""

    def search(self, _channel: Channel, _words: str) -> List[str]:
        return []

    def detail(self, channel: Channel, row: sqlite3.Row) -> Dict[str, Any]:
        address = f"{self.site}/{row['key']}"
        page = re.sub(r"(?s)<(script|style)\b.*?</\1>|<!--.*?-->", " ", channel.page(address))
        words = lambda html: re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]+>", " ", html))).strip()
        # Everything before the title is the menu of the site.
        page = page[max(0, page.find("<h1")):]
        first = lambda pattern: next((words(found) for found in re.findall(pattern, page, flags=re.DOTALL)), "")
        figures: List[Dict[str, Any]] = []
        sections: List[Dict[str, Any]] = [{"title": "", "anchor": "", "level": 1, "figures": []}]
        # Headings and images in reading order. The text between them is not taken.
        for tag, attributes, title in re.findall(r"<(h2|h3|img)\b([^>]*)>(?:([^<]*)</h[23]>)?", page):
            get = lambda name: unescape(next(iter(re.findall(rf'\b{name}="([^"]*)"', attributes)), ""))
            if tag != "img":
                if get("id") and title.strip():
                    sections.append({"title": words(title), "anchor": get("id"), "level": int(tag[1]) - 1, "figures": []})
                continue
            # The original is the largest of the sizes offered.
            sizes = re.findall(r"/assets/[^\s,]+", get("srcset"))
            source = sizes[-1] if sizes else get("src")
            if ".." in source or not re.fullmatch(r"/(?:assets|img/containers)/[\w./%()-]+\.(?:jpe?g|png|gif|webp)", source, flags=re.IGNORECASE):
                continue
            image = self.site + source
            if any(figure["image"] == image for figure in figures):
                continue
            sections[-1]["figures"].append(len(figures))
            figures.append({"image": image, "label": f"Image {len(figures) + 1}", "caption": words(get("alt")) or sections[-1]["title"] or row["title"],
                            "page": address + (f"#{sections[-1]['anchor']}" if sections[-1]["anchor"] else "")})
        if not figures:
            raise ChannelError("this lesson has no images")
        author = first(r"<h3[^>]*>(.*?)</h3>")
        year = re.search(r'<time datetime="(\d{4})', page)
        with channel._connect() as db:
            db.execute("UPDATE entries SET authors = ?, year = ?, title = ? WHERE key = ?", (author[:300], int(year.group(1)) if year else 0, first(r"<h1[^>]*>(.*?)</h1>") or row["title"], row["key"]))
        return {"kind": "Lesson", "award": "", "keywords": [], "authors": [author] if author else [], "doi": "", "figures": figures, "context": row["title"],
                "sections": [section for section in sections if section["title"] or section["figures"]]}

    def document(self, channel: Channel, row: sqlite3.Row) -> Dict[str, Any]:
        detail, address = channel.detail(row["key"]), f"{self.site}/{row['key']}"
        row = channel._row(row["key"])
        return _document(row, authors=detail["authors"], journal="The Radiology Assistant", licence={"name": self.licence[0], "url": self.licence[1], "open": True}, page=address,
                         note="images_only", figures=[_shown(figure) for figure in detail["figures"]],
                         sections=[{"title": section["title"], "level": section["level"], "link": address + (f"#{section['anchor']}" if section["anchor"] else ""),
                                    "blocks": [{"figure": number} for number in section["figures"]]} for section in detail["sections"]])


# -- Journals ------------------------------------------------------------------------------------------------

class Journals:
    """Articles that PubMed lists for a query. Text and figures only where the licence is open."""

    figures_in_advance = True
    may_store = False
    pause = 0.5  # PubMed and the PMC open data are built for programs.
    links: List[List[str]] = []

    @staticmethod
    def place(_key: str, entry: Dict[str, Any]) -> str:
        return entry.get("in", "")

    @staticmethod
    def _recent(channel: Channel, name: str) -> bool:
        before = channel.read_before(name)
        return bool(before) and (datetime.now(timezone.utc) - datetime.fromisoformat(before)).days < RECHECK_DAYS

    @staticmethod
    def _add(channel: Channel, entries: List[Dict[str, Any]], known: Dict[str, str]) -> None:
        """An article keeps the key it has, also when the two lists disagree about its DOI."""
        for entry in entries:
            entry["key"] = known.setdefault(entry["facts"]["pmid"], entry["key"])
        channel.add(entries)

    @staticmethod
    def _known(channel: Channel) -> Dict[str, str]:
        with channel._connect() as db:
            return {json.loads(row["facts"]).get("pmid", ""): row["key"] for row in db.execute("SELECT key, facts FROM entries")}

    def list(self, channel: Channel) -> str:
        if self._recent(channel, "pubmed"):
            return ""
        try:
            return self._list_pubmed(channel)
        except (ProvenanceError, IntakeError) as refused:
            if self._recent(channel, "europepmc"):
                return ""
            try:
                return self._list_europe_pmc(channel)
            except (ProvenanceError, IntakeError) as exc:
                raise ProvenanceError(f"{refused}; Europe PMC: {exc}") from exc

    def _list_europe_pmc(self, channel: Channel) -> str:
        total, done, known = 0, 0, self._known(channel)
        for total, entries in europe_pmc.pages(self.europe, channel.fetch):
            self._add(channel, entries, known)
            done += 1
            channel.activity = f"list {done}/{max(done, -(-total // europe_pmc.PER_PAGE))}"
            if channel.wait():
                return ""
        if not total:
            raise IntakeError("no article was found")
        channel.listed("europepmc", total)
        return ""

    def _list_pubmed(self, channel: Channel) -> str:
        query = _provider_params("PUBMED", {"db": "pubmed", "retmode": "json", "retmax": "9000", "sort": "pub_date", "term": self.query})
        pmids = (_json(channel.fetch(EUTILS + "esearch.fcgi?" + urllib.parse.urlencode(query))[0], "PubMed").get("esearchresult") or {}).get("idlist") or []
        known = self._known(channel)
        for start in range(0, len(pmids), BATCH):
            if channel.wait():
                return ""
            channel.activity = f"list {start // BATCH + 1}/{-(-len(pmids) // BATCH)}"
            query = _provider_params("PUBMED", {"db": "pubmed", "id": ",".join(pmids[start:start + BATCH]), "retmode": "json"})
            records = _json(channel.fetch(EUTILS + "esummary.fcgi?" + urllib.parse.urlencode(query))[0], "PubMed").get("result") or {}
            entries = []
            for pmid in pmids[start:start + BATCH]:
                record = records.get(pmid)
                if not isinstance(record, dict) or not record.get("title") or "Published Erratum" in (record.get("pubtype") or []):
                    continue
                ids = {i.get("idtype"): str(i.get("value") or "") for i in record.get("articleids") or []}
                names = [author.get("name", "") for author in record.get("authors") or []]
                year = re.match(r"\d{4}", str(record.get("pubdate") or ""))
                pmc = ids.get("pmc", "")
                entries.append({"key": ids.get("doi", "").lower() or f"pmid:{pmid}", "year": int(year.group(0)) if year else 0,
                                "title": unescape(re.sub(r"<[^>]+>", "", record["title"])).rstrip("."), "authors": ", ".join(names[:3]) + (", et al." if len(names) > 3 else ""),
                                "facts": {"in": str(record.get("source") or self.name), "date": str(record.get("sortpubdate") or "")[:10], "doi": ids.get("doi", ""), "pmid": pmid,
                                          "pmc": pmc if re.fullmatch(r"PMC\d+", pmc) else ""}})
            self._add(channel, entries, known)
        channel.listed("pubmed", len(pmids))
        return ""

    def search(self, _channel: Channel, _words: str) -> List[str]:
        return []

    def has_figures(self, row: sqlite3.Row) -> bool:
        return bool(json.loads(row["facts"]).get("pmc"))

    def _read(self, channel: Channel, row: sqlite3.Row, *, pubmed: bool = True) -> Dict[str, Any]:
        facts = json.loads(row["facts"])
        document = read_document({"title": row["title"], "by": row["authors"], "in": facts["in"], "year": row["year"], **{name: facts[name] for name in ("doi", "pmid", "pmc")}},
                                 facts["pmc"], fetch=channel.fetch, pubmed=pubmed)
        return {**document, "key": row["key"], "kind": "", "award": "", "note": "" if document["licence"]["open"] else "abstract_only",
                "page": f"https://doi.org/{facts['doi']}" if facts["doi"] else f"https://pubmed.ncbi.nlm.nih.gov/{facts['pmid']}/"}

    def detail(self, channel: Channel, row: sqlite3.Row) -> Dict[str, Any]:
        document = self._read(channel, row, pubmed=False)
        if document["problems"] and not document["licence"]["open"]:
            raise ChannelError("this article could not be read")
        licence = document["licence"]
        return {"kind": "open" if licence["open"] else "", "award": "", "keywords": document["keywords"][:12], "licence": [licence["name"], licence["url"]] if licence["open"] else self.licence,
                "figures": [{"image": figure["image_url"], "label": figure["label"], "caption": figure["caption"], "page": figure["page_url"]}
                            for figure in document["figures"] if figure["image_url"] and not figure["is_table"]] if licence["open"] else []}

    def document(self, channel: Channel, row: sqlite3.Row) -> Dict[str, Any]:
        return self._read(channel, row)


# The same questions in the words of Europe PMC. It has no MeSH tree, so its lists are a little shorter.
EUROPE_CHILDREN = "(" + " OR ".join(f"TITLE_ABS:{word}" for word in ("child", "children", "infant*", "pediatric*", "paediatric*", "neonat*", "newborn*")) + ")"
EUROPE_CHILD_TITLE = "(" + " OR ".join(f"TITLE:{word}" for word in ("child*", "infant*", "pediatric*", "paediatric*", "neonat*", "newborn*")) + ")"
CHILDREN = ('(child[MeSH] OR infant[MeSH] OR pediatric*[tiab] OR paediatric*[tiab] OR children[tiab] OR neonat*[tiab] OR newborn*[tiab])')


class PediatricRadiology(Journals):
    id, name, site = "pedrad", "Pediatric Radiology", "https://link.springer.com/journal/247"
    licence = ["© the publisher; titles and abstracts from PubMed", "https://link.springer.com/journal/247"]
    links = [["Society for Pediatric Radiology", "Hội Điện quang Nhi khoa Hoa Kỳ (SPR)", "https://www.spr.org/"], ["European Society of Paediatric Radiology", "Hội Điện quang Nhi khoa châu Âu (ESPR)", "https://www.espr.org/"]]
    query = '"Pediatr Radiol"[jour] AND 2010:3000[dp]'
    europe = 'SRC:MED AND JOURNAL:"Pediatr Radiol" AND PUB_YEAR:[2010 TO 3000]'


class RadioGraphics(Journals):
    id, name, site = "radiographics", "RadioGraphics", "https://pubs.rsna.org/journal/radiographics"
    licence = ["© RSNA; titles and abstracts from PubMed", "https://www.rsna.org/journals/permissions-and-policies"]
    query = f'"Radiographics"[jour] AND ({CHILDREN} OR adolescent[MeSH] OR fetal[tiab])'
    europe = f'SRC:MED AND JOURNAL:"Radiographics" AND ({EUROPE_CHILDREN} OR TITLE_ABS:adolescent* OR TITLE_ABS:fetal)'


class Interventional(Journals):
    """CIRSE's two journals on children, and open-access articles on paediatric intervention in any journal."""

    id, name, site = "cirse", "CIRSE · Paediatric IR", "https://www.cirse.org/"
    licence = ["© the publisher; titles and abstracts from PubMed", "https://www.cirse.org/imprint/"]
    links = [["CIRSE: paediatric techniques, for families", "CIRSE: kỹ thuật can thiệp nhi, dành cho gia đình", "https://www.cirse.org/patients/general-information/ir-procedures/paediatric-ir-techniques/"],
             ["CIRSE Paediatric IR Subcommittee", "Tiểu ban Can thiệp nhi khoa của CIRSE", "https://www.cirse.org/society/committees/paediatric-ir-subcommittee/"],
             ["CIRSE Library (members)", "Thư viện CIRSE (hội viên)", "https://library.cirse.org/"]]
    query = (f'(("Cardiovasc Intervent Radiol"[jour] OR "CVIR Endovasc"[jour]) AND {CHILDREN}) OR ('
             '("Radiology, Interventional"[MeSH] OR "interventional radiolog*"[tiab] OR "Embolization, Therapeutic"[MeSH] OR sclerotherapy[MeSH] OR "Image-Guided Biopsy"[MeSH] '
             'OR embolization[ti] OR embolisation[ti] OR sclerotherapy[ti] OR "enema reduction"[tiab]) AND '
             '(child*[ti] OR pediatric*[ti] OR paediatric*[ti] OR infant*[ti] OR neonat*[ti] OR newborn*[ti]) NOT "child-pugh"[ti] AND "pubmed pmc open access"[filter])')
    europe = (f'SRC:MED AND (((JOURNAL:"Cardiovasc Intervent Radiol" OR JOURNAL:"CVIR Endovasc") AND {EUROPE_CHILDREN}) OR ('
              f'(OPEN_ACCESS:y AND {EUROPE_CHILD_TITLE} AND (TITLE_ABS:"interventional radiology" OR TITLE_ABS:"interventional radiologist" OR TITLE_ABS:"interventional radiologists" '
              'OR TITLE:embolization OR TITLE:embolisation OR TITLE:sclerotherapy OR TITLE_ABS:"enema reduction" OR TITLE:"image-guided biopsy")) NOT TITLE:"child-pugh"))')


def all_channels(root: str | Path, **options: Any) -> Dict[str, Channel]:
    return {source.id: Channel(root, source, **options) for source in (PediatricRadiology(), Epos(), RadioGraphics(), Assistant(), Interventional())}
