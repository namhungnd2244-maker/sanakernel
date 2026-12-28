"""Local web workbench: serves web/ and reads articles on request, for this computer only."""
from __future__ import annotations

import argparse
import contextlib
import http.client
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import shutil
import socket
import sqlite3
import sys
import tempfile
import threading
import time
from typing import Any, Callable, Dict, Optional
from urllib.parse import parse_qs, urlsplit
import webbrowser

from . import epos
from .cases import Cases
from .abstracts import Abstracts
from .article_intake import PMC_BUCKET, IntakeError, analyze_article, describe_source, find_by_title
from .channels import IMAGE, Assistant, Channel, ChannelError, all_channels
from .cli import DEFAULT_STORE
from .cme import Academy, LessonError, read_shipped
from .community import DEFAULT_INBOX, CommunityError, CommunityInbox, clean_proposal, find_new, load_library, write_library
from .discussion import Discussion, clean_subject, subject_id
from .desk import Desk, DeskError, SignInNeeded, read_identifier
from .engine import KnowledgeEngine
from .iam import IAMAuthenticationError, IAMSettings
from .inventory import take_inventory
from .models import ValidationError
from .own_pdfs import MAX_UPLOAD_BYTES, OwnPdfError, OwnPdfs
from .provenance import ProvenanceError, _http_get, _provider_contact_email, remember_pauses
from .reader import Reader, read_document
from .reports import ReportDesk
from .shelf import DEFAULT_LIMIT_GB, DEFAULT_SHELF, Shelf, ShelfError, _spellings, item_key
from .store import SQLiteStore
from .timeline import build_view, load_bundle, packaged_diseases, vocabulary
from .translation import TranslationError, Translator

CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
    ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
}
MAX_POST_BYTES = 100_000
REFUSAL_DRAIN_BYTES = 1024 * 1024
REFUSAL_DRAIN_SECONDS = 2.0
DESK_COOKIE = "sana_desk"
OPEN_DESK_ACTIONS = {"/api/desk/sign-in", "/api/desk/check"}
MAX_LESSON_BYTES = 1_000_000
MAX_CASE_BYTES = 30_000_000
# "SANA" on a telephone keypad. Not 8080: PACS and RIS software in a hospital commonly uses it,
# as DICOM and HL7 use 104, 2575, 4242, 8042, 8443 and 11112.
DEFAULT_PORT = 17262
MAX_LIBRARY_BYTES = 200_000_000
SECURITY_HEADERS = {
    "Content-Security-Policy": f"default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; "
                               f"connect-src 'self'; img-src 'self' blob: {PMC_BUCKET} {epos.SITE} {Assistant.site}; base-uri 'none'; "
                               f"form-action 'none'; frame-ancestors 'none'",
    "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", "Cache-Control": "no-store",
}


def default_web_root() -> Path:
    return Path(__file__).resolve().parents[1] / "web"


class Workbench(ThreadingHTTPServer):
    daemon_threads = True
    # On Windows this option lets two programs share a port, and a second start would seem to work.
    allow_reuse_address = os.name != "nt"
    # A page asks for about 20 files at once. Windows refuses what does not fit in the default queue of 5,
    # and one missing script stops the whole page.
    request_queue_size = 128

    def __init__(self, port: int, web_root: Path, analyze: Callable = analyze_article, *,
                 find: Callable = find_by_title, library: Optional[dict] = None, shelf: Optional[Shelf] = None,
                 inbox: str | Path = DEFAULT_INBOX, store: str | Path = DEFAULT_STORE,
                 desk: Optional[Desk] = None, channels: Optional[Dict[str, Channel]] = None,
                 academy: Optional[Academy] = None, reader: Optional[Reader] = None, fetch: Callable = _http_get,
                 translation: Optional[Translator] = None):
        self.web_root = Path(web_root).resolve()
        self.analyze = analyze
        self.find = find
        self.find_new = find_new
        self.describe = describe_source
        self.desk = desk or Desk(store)
        self.library = library
        self.inbox = Path(inbox)
        self.shelf = shelf
        # Beside the shelf, never in it: these files are the reader's own and nothing here shares them.
        self.own = OwnPdfs((shelf.root if shelf else self.inbox).absolute().parent / "my-pdfs")
        self.channels = channels or {}
        self.academy = academy or Academy(self.inbox.with_name("learning.sqlite3"), read_shipped(self.web_root / "cme-lessons.js"))
        self.reader = reader or Reader(read_document)
        self.fetch = fetch
        self.abstracts = Abstracts(fetch)
        self.translation = translation or Translator()
        self.reports = ReportDesk(self.inbox.with_name("reports.sqlite3"))
        self.cases = Cases(self.inbox.with_name("cases.sqlite3"))
        self.store = Path(store)
        super().__init__(("127.0.0.1", port), Handler)
        # Another site cannot reach this server under its own name (DNS rebinding).
        self.allowed_hosts = {f"127.0.0.1:{self.server_port}", f"localhost:{self.server_port}"}
        self.keep_pdfs = True
        self.translator = ""
        self._syncing: Optional[threading.Thread] = None

    def library_items(self) -> Dict[str, dict]:
        return {item_key(item): item for item in (self.library or {"items": []})["items"]}

    def fill_channels(self) -> None:
        for channel in self.channels.values():
            channel.start()

    def fill_shelf(self) -> None:
        """In the background: the page works at once, and any open PDF can be read before this ends."""
        if self.shelf is None or self.library is None or self._syncing and self._syncing.is_alive():
            return
        self._syncing = threading.Thread(target=self.shelf.sync, args=(self.library["items"],), daemon=True,
                                         kwargs={"save": self.keep_pdfs})
        self._syncing.start()

    def connect_library(self, uploaded: Path) -> dict:
        """Use a library the reader chose, now and at the next start. Only its shareable part is kept."""
        library = load_library(uploaded)
        kept = settings_file().with_name("library.json")
        write_library(library, kept)
        save_settings({**saved_settings(), "library": str(kept)})
        self.library = library
        self.fill_shelf()
        return {"sources": len(library["items"])}


def _propose(server, value):
    # Checked before the inbox file is opened, so a refused proposal leaves no trace.
    proposal = clean_proposal(value)
    return CommunityInbox(server.inbox).propose(proposal)


def _add_lesson(server, value):
    """A lesson somebody wrote. Its quotations are looked up in the article it names."""
    lesson = value.get("lesson")
    source = lesson.get("source") if isinstance(lesson, dict) else None
    document = None
    if isinstance(source, dict) and re.fullmatch(r"10\.\d{4,9}/\S+", str(source.get("doi"))) and re.fullmatch(r"PMC\d+", str(source.get("pmcid"))):
        document = server.reader.open(str(source["doi"]).lower(), {"title": str(source.get("title") or ""), "doi": str(source["doi"])}, str(source["pmcid"]))
    return server.academy.add(lesson, document)


def _feedback(server, value):
    server.academy.feedback(value.get("id"), value.get("answers"), value.get("comment", ""))
    return {"received": True}


def _remove_lesson(server, value):
    server.academy.remove(value.get("id"))
    return {"removed": True}


def _remove_case(server, value):
    server.cases.remove(value.get("id"))
    return {"removed": True}


def _text(value, name):
    return value[name].strip() if isinstance(value.get(name), str) else ""


POST_ACTIONS = {
    "/api/proposals": _propose,
    "/api/discussion/remark": lambda server, value: Discussion(server.inbox).remark(value),
    "/api/discussion/withdraw": lambda server, value: Discussion(server.inbox).withdraw(value.get("id")),
    "/api/cme/attempt": lambda server, value: server.academy.attempt(value.get("id"), value.get("answers"), value.get("seconds")),
    "/api/cme/feedback": _feedback,
    "/api/cme/add": _add_lesson,
    "/api/cme/remove": _remove_lesson,
    "/api/own/match": lambda server, value: server.own.match(value.get("id"), value.get("key"), server.library_items()),
    "/api/own/remove": lambda server, value: server.own.remove(value.get("id")),
    "/api/reports/save": lambda server, value: server.reports.save(value),
    "/api/reports/remove": lambda server, value: server.reports.remove(value.get("id")),
    "/api/reports/pin": lambda server, value: server.reports.pin(value.get("template"), value.get("figure")),
    "/api/reports/unpin": lambda server, value: server.reports.unpin(value.get("template"), value.get("image")),
    "/api/cases/add": lambda server, value: server.cases.add(value),
    "/api/cases/remove": _remove_case,
    "/api/translate": lambda server, value: server.translation.translate(value),
    "/api/desk/sign-in": lambda server, _value: server.desk.sign_in(),
    "/api/desk/sign-out": lambda server, _value: server.desk.sign_out(),
    "/api/desk/check": lambda server, value: server.desk.check(value.get("form")),
    "/api/desk/save": lambda server, value: server.desk.save(value.get("form"), _text(value, "reason") or "Edited in the workbench"),
    "/api/desk/move": lambda server, value: server.desk.move(
        read_identifier(value.get("id")), _text(value, "target"), _text(value, "reason"),
        revision=value.get("revision"), authority=_text(value, "authority"), reference=_text(value, "reference")),
}


def _document(server, asked):
    """One article or poster laid out for reading."""
    key, channel = asked.get("key", ""), server.channels.get(asked.get("channel", ""))
    if channel is not None:
        return server.reader.keep(f"{asked['channel']} {key}", lambda: channel.document(key))
    item = server.library_items().get(key)
    if item is None:
        raise CommunityError("this article is not in the library")
    return server.reader.open(key, item, server.shelf.pmcid_of(key) if server.shelf else "")


def _channel(server, asked):
    channel = server.channels.get(asked.get("id", ""))
    if channel is None:
        raise ChannelError("no such channel")
    found = channel.search(asked["q"]) if asked.get("q") else None
    return {"status": channel.status(), "entries": channel.entries(), "found": found}


def _discussion(server, asked):
    """What people talk about, and every figure of the lessons as a subject that waits for a remark."""
    known = Discussion(server.inbox) if server.inbox.exists() else None
    if asked.get("id"):
        if known is None:
            raise CommunityError("no such subject")
        return known.subject(asked["id"])
    figures = []
    for lesson in [*server.academy.shipped.values(), *server.academy.own()]:
        source = lesson["source"]
        for section in lesson["sections"]:
            for block in section["blocks"]:
                if "figure" in block:
                    figure = block["figure"]
                    subject = clean_subject({
                        "kind": "figure", "ref": lesson["id"], "title": f"{figure['label']}. {source['title']}"[:300], "detail": figure["caption"][:4000], "image": figure["image"], "link": figure["page"],
                        "credit": f"{source['authors']} {source['journal']} {source['year']}. https://doi.org/{source['doi']}. {source['licence'][0]} ({source['licence'][1]})"[:1200]})
                    figures.append({**subject, "id": subject_id(subject), "lesson": lesson["title"], "point": block["point"]})
    return {"subjects": known.list() if known else [], "figures": figures}


def _like(server, asked):
    """Figures that show what a report describes, a few from each source. The first words count most."""
    words, kind = re.findall(r"\w+", asked.get("q", ""))[:8], asked.get("kind", "")
    items = server.library_items()
    for count in range(len(words), 0, -1):
        phrase = " ".join(words[:count])
        found = []
        if server.shelf and items:
            result = server.shelf.figures(phrase, {"kind": kind}, {key: place for place, key in enumerate(items)}, (), {key: item["title"] for key, item in items.items()})
            for figure in result["figures"][:4]:
                item = items.get(figure["key"], {})
                found.append((0, {**figure, "source": "", "article": {name: item.get(name) or "" for name in ("title", "by", "in", "year", "doi", "pmid")}}))
        for place, (number, channel) in enumerate(server.channels.items(), 1):
            if channel.database.is_file():
                result = channel.figures(Shelf._phrase(phrase), [_spellings(word) for word in words[:count]], {"kind": kind})
                found += [(place, {**figure, "source": number}) for figure in result["figures"][:4]]
        if len(found) >= 6 or count == 1:
            # The sources take turns, so that one large source does not hide the others.
            turns = {}
            for source, figure in found:
                turns.setdefault(source, []).append(figure)
            return {"searched": phrase, "figures": [row[turn] for turn in range(4) for row in turns.values() if turn < len(row)][:12]}
    return {"searched": "", "figures": []}


def _latest(server, _asked):
    """The newest entries of each channel, for the first page."""
    result = []
    for number, channel in server.channels.items():
        entries = sorted(channel.entries(), key=lambda entry: str(entry.get("date") or entry["year"]), reverse=True)
        result.append({"id": number, "name": channel.source.name, "entries": [{name: entry[name] for name in ("key", "title", "authors", "year", "cover")} for entry in entries[:3]]})
    return {"channels": result}


def _timelines(_server, _asked):
    """Every disease that has a history timeline, with how much each view holds."""
    found = []
    for disease in packaged_diseases():
        bundle = load_bundle(disease=disease)
        found.append({"id": disease, "title": bundle.raw["title"], "all": len(bundle.milestones),
                      "key": sum(1 for record in bundle.milestones if record.timeline["key_milestone"])})
    return {"timelines": found}


def _timeline(_server, asked):
    """One timeline as the kernel exports it, for the reader's level and, if asked, one tumour type."""
    if asked.get("id") not in packaged_diseases():
        raise CommunityError("there is no timeline for this disease")
    bundle = load_bundle(disease=asked["id"])
    view = build_view(bundle, asked.get("view") or "resident", entity=asked.get("entity") or None)
    return {**view, "words": vocabulary(view),
            "entities": {name: bundle.entity_label(name) or {"en": name, "vi": name} for name in bundle.entities}}


READ_ACTIONS = {
    "/api/timelines": _timelines,
    "/api/timeline": _timeline,
    "/api/channels": lambda server, _asked: {"channels": [channel.status() for channel in server.channels.values()]},
    "/api/channel": _channel,
    "/api/document": _document,
    "/api/abstracts": lambda server, asked: {"abstracts": server.abstracts.read(asked.get("pmids", "").split(","))},
    "/api/covers": lambda server, _asked: {"covers": server.shelf.covers() if server.shelf else {}},
    "/api/discussion": _discussion,
    "/api/latest": _latest,
    "/api/like": _like,
    "/api/reports": lambda server, _asked: server.reports.everything(),
    "/api/translation": lambda server, _asked: server.translation.status(),
    "/api/cases": lambda server, _asked: {"cases": server.cases.list()},
    "/api/case": lambda server, asked: server.cases.case(asked.get("id")),
    "/api/cme": lambda server, _asked: {"own": server.academy.own(), "records": server.academy.records()},
}


class Handler(BaseHTTPRequestHandler):
    server: Workbench

    def _refused(self):
        if self.headers.get("Host") not in self.server.allowed_hosts:
            return "unknown host"
        # A browser only sends this header cross-site after a preflight, which is never granted.
        if "/api/" in self.path and self.headers.get("X-SANA-Request") != "1":
            return "missing request header"
        return ""

    def _holds_desk(self):
        """Whether this is the browser that signed in, and not another program on this computer."""
        try:
            cookie = SimpleCookie(self.headers.get("Cookie", "")).get(DESK_COOKIE)
        except CookieError:
            return False
        return cookie is not None and self.server.desk.holds(cookie.value)

    def _refuse_post(self, status, error, length):
        """Answer without using the body, then discard a bounded part of it.

        Closing while the body is still arriving resets the connection, and the
        browser may then never see the answer.
        """
        self.close_connection = True
        self._json(status, {"error": error})
        deadline = time.monotonic() + REFUSAL_DRAIN_SECONDS
        try:
            remaining = min(int(length), REFUSAL_DRAIN_BYTES) if length.isdigit() else 0
            while remaining > 0 and (left := deadline - time.monotonic()) > 0:
                self.connection.settimeout(left)
                chunk = self.rfile.read1(min(remaining, 65536))
                if not chunk:
                    break
                remaining -= len(chunk)
        except (OSError, ValueError):
            pass  # The sender left, stopped sending or gave no usable length; it has been answered.

    def do_POST(self):
        refused = self._refused()
        action = POST_ACTIONS.get(self.path)
        length = self.headers.get("Content-Length", "")
        if not refused and self.path == "/api/library":
            return self._library(length)
        if not refused and urlsplit(self.path).path == "/api/own":
            return self._own(length, parse_qs(urlsplit(self.path).query))
        if refused or action is None:
            return self._refuse_post(403 if refused else 404, refused or "not found", length)
        if not length.isdigit() or int(length) > {"/api/cme/add": MAX_LESSON_BYTES, "/api/cases/add": MAX_CASE_BYTES}.get(self.path, MAX_POST_BYTES):
            return self._refuse_post(413, "the text is too long", length)
        try:
            value = json.loads(self.rfile.read(int(length)).decode("utf-8"))
            if not isinstance(value, dict):
                raise ValueError("not an object")
        except ValueError:
            return self._json(422, {"error": "the request is not readable"})
        try:
            if self.path.startswith("/api/desk/") and self.path not in OPEN_DESK_ACTIONS and not self._holds_desk():
                raise SignInNeeded("sign in first")
            result = action(self.server, value)
            headers = {}
            if self.path == "/api/desk/sign-in":
                headers["Set-Cookie"] = f"{DESK_COOKIE}={self.server.desk.key()}; Path=/api/desk; HttpOnly; SameSite=Strict"
            return self._json(201 if self.path == "/api/proposals" else 200, result, headers)
        except SignInNeeded as exc:
            return self._json(401, {"error": str(exc)})
        except (CommunityError, DeskError, OwnPdfError, LessonError, IntakeError, ProvenanceError, TranslationError, ValidationError) as exc:
            return self._json(422, {"error": str(exc)})
        except (OSError, sqlite3.Error) as exc:
            print(f"not saved: {type(exc).__name__}: {exc}", file=sys.stderr)
            return self._json(500, {"error": "this could not be saved"})

    def _library(self, length):
        return self._upload(length, MAX_LIBRARY_BYTES, self.server.connect_library)

    def _own(self, length, asked):
        name, key = (asked.get(part, [""])[0] for part in ("name", "key"))
        return self._upload(length, MAX_UPLOAD_BYTES, lambda file: self.server.own.add(file, name, self.server.library_items(), key))

    def _upload(self, length, limit, use):
        """One file as the body of a request, handed on from a temporary folder."""
        if not length.isdigit() or not 0 < int(length) <= limit:
            return self._refuse_post(413, "the file is empty or too large", length)
        with tempfile.TemporaryDirectory() as folder:
            uploaded = Path(folder) / "upload"
            left = int(length)
            with uploaded.open("wb") as target:
                while left:
                    part = self.rfile.read(min(left, 1 << 20))
                    if not part:
                        self.close_connection = True
                        return self._json(422, {"error": "the file did not arrive completely"})
                    target.write(part)
                    left -= len(part)
            try:
                return self._json(200, use(uploaded))
            except (CommunityError, OwnPdfError) as exc:
                return self._json(422, {"error": str(exc)})
            except (OSError, sqlite3.Error) as exc:
                print(f"file not saved: {type(exc).__name__}: {exc}", file=sys.stderr)
                return self._json(500, {"error": "this could not be saved"})

    def do_GET(self):
        refused = self._refused()
        if refused:
            return self._json(403, {"error": refused})
        # "//name" would otherwise be read as a host with no path, depending on the Python version.
        url = urlsplit("/" + self.path.lstrip("/"))
        if url.path.startswith("/api/"):
            return self._api(url)
        if url.path.startswith(("/pdf/", "/own/")):
            return self._pdf(url.path)
        return self._file(url.path)

    def _api(self, url):
        if url.path == "/api/status":
            try:
                _provider_contact_email()
                return self._json(200, {"ready": True, "translator": self.server.translator})
            except ProvenanceError as exc:
                return self._json(200, {"ready": False, "problem": str(exc)})
        if url.path == "/api/library":
            if self.server.library is None:
                return self._json(404, {"error": "no library is connected"})
            return self._json(200, self.server.library)
        if url.path in {"/api/desk", "/api/desk/record"}:
            desk = self.server.desk
            try:
                held = self._holds_desk()
                if url.path == "/api/desk/record":
                    if not held:
                        raise SignInNeeded("sign in first")
                    return self._json(200, desk.form_of(read_identifier(parse_qs(url.query).get("id", [""])[0])))
                session = desk.session()
                if not held:
                    session = {**session, "signed_in": False, "roles": []}
                return self._json(200, {**session, "records": desk.records() if session["signed_in"] else []})
            except SignInNeeded as exc:
                return self._json(401, {"error": str(exc)})
            except (DeskError, ValidationError, sqlite3.Error) as exc:
                return self._json(422, {"error": str(exc)})
        if url.path == "/api/overview":
            return self._json(200, {**take_inventory(self.server.store, self.server.inbox, self.server.shelf, channels=self.server.channels, academy=self.server.academy), "timelines": len(packaged_diseases())})
        if url.path == "/api/knowledge":
            return self._json(200, {"records": self._approved()})
        if url.path == "/api/proposals":
            # Reading must not create the inbox.
            found = CommunityInbox(self.server.inbox).list() if self.server.inbox.exists() else []
            return self._json(200, {"proposals": found})
        if url.path == "/api/shelf":
            shelf = self.server.shelf
            if shelf is None:
                return self._json(404, {"error": "the PDF shelf is off"})
            return self._json(200, {"status": shelf.status(), "articles": shelf.entries(), "notices": shelf.notices(),
                                    "elsewhere": shelf.elsewhere(), "own": self.server.own.list(self.server.library_items())})
        if url.path == "/api/figures":
            return self._figures({name: values[0][:200] for name, values in parse_qs(url.query).items()})
        if url.path in READ_ACTIONS:
            try:
                return self._json(200, READ_ACTIONS[url.path](self.server, {name: values[0][:400] for name, values in parse_qs(url.query).items()}))
            except (ChannelError, CommunityError, IntakeError, ProvenanceError, ValidationError) as exc:
                return self._json(422, {"error": str(exc)})
            except (OSError, sqlite3.Error) as exc:
                print(f"{url.path} failed: {type(exc).__name__}: {exc}", file=sys.stderr)
                return self._json(500, {"error": "this could not be read"})
        if url.path == "/api/image":
            return self._image(parse_qs(url.query).get("url", [""])[0])
        if url.path == "/api/search":
            query = parse_qs(url.query).get("q", [""])[0][:200]
            return self._json(200, {"found": self.server.shelf.search(query) if self.server.shelf else []})
        if url.path not in {"/api/article", "/api/find", "/api/new", "/api/source"}:
            return self._json(404, {"error": "not found"})
        try:
            if url.path == "/api/source":
                return self._json(200, self.server.describe(parse_qs(url.query).get("doi", [""])[0]))
            if url.path == "/api/new":
                known = [item["pmid"] for item in (self.server.library or {"items": []})["items"]]
                return self._json(200, {"found": self.server.find_new(parse_qs(url.query).get("topic", [""])[0], known)})
            if url.path == "/api/find":
                return self._json(200, {"found": self.server.find(parse_qs(url.query).get("title", [""])[0])})
            result = self.server.analyze(parse_qs(url.query).get("doi", [""])[0])
            if self.server.shelf and result.get("pdf"):
                self.server.shelf.record(item_key(result["article"]), result["pdf"]["pmcid"], result["pdf"])
            return self._json(200, result)
        except (IntakeError, ProvenanceError, CommunityError) as exc:
            return self._json(422, {"error": str(exc)})
        except Exception as exc:  # The page needs an answer; the details stay on this computer.
            print(f"article analysis failed: {type(exc).__name__}: {exc}", file=sys.stderr)
            return self._json(500, {"error": f"unexpected {type(exc).__name__}"})

    def _figures(self, asked):
        """The figure library: open-access figures whose captions can be searched."""
        shelf = self.server.shelf
        channel = self.server.channels.get(asked.get("source", ""))
        if channel is not None:
            words = [_spellings(word) for word in re.findall(r"\w+", asked.get("q", ""))[:12]]
            start = int(asked["from"]) if re.fullmatch(r"\d{1,6}", asked.get("from", "")) else 0
            return self._json(200, channel.figures(Shelf._phrase(asked.get("q", "")), words, asked, start))
        if shelf is None or self.server.library is None:
            return self._json(404, {"error": "no library is connected"})
        items = self.server.library_items()
        notices = shelf.notices()
        start = int(asked.get("from", "0")) if re.fullmatch(r"\d{1,6}", asked.get("from", "0")) else 0
        result = shelf.figures(asked.get("q", ""), asked, {key: place for place, key in enumerate(items)},
                               [key for key, item in items.items() if notices.get(item["pmid"]) == "retracted"],
                               {key: item["title"] for key, item in items.items()}, start)
        for figure in result["figures"]:
            item = items.get(figure["key"], {})
            figure["article"] = {name: item.get(name) or "" for name in ("title", "by", "in", "year", "doi", "pmid")}
        return self._json(200, result)

    def _image(self, address):
        """A figure from one of the open collections, passed on so that the page may draw it into a video."""
        if not IMAGE.fullmatch(address):
            return self._json(404, {"error": "not found"})
        try:
            body = self.server.fetch(address)[0]
        except ProvenanceError as exc:
            return self._json(422, {"error": str(exc)})
        kind = next((name for sign, name in ((b"\xff\xd8", "image/jpeg"), (b"\x89PNG", "image/png"), (b"GIF8", "image/gif")) if body.startswith(sign)), "")
        if not kind:
            return self._json(422, {"error": "this image cannot be read"})
        return self._send(200, body, kind)

    def _approved(self):
        """Approved open knowledge, which anyone may read. The registry is never changed here."""
        if not self.server.store.is_file():
            return []
        try:
            return KnowledgeEngine(SQLiteStore(self.server.store, read_only=True)).search("", limit=100)
        except (ValidationError, sqlite3.Error) as exc:
            print(f"the knowledge registry cannot be read: {exc}", file=sys.stderr)
            return []

    def _pdf(self, path):
        # Opened by following a link, which cannot carry the API header. Other sites are refused.
        name = re.fullmatch(r"/(pdf|own)/(PMC\d+|[0-9a-f]{64})\.pdf", path)
        if not name or name.group(1) == "pdf" and self.server.shelf is None or self.headers.get("Sec-Fetch-Site", "none") not in {"none", "same-origin"}:
            return self._json(404, {"error": "not found"})
        try:
            pdf = (self.server.own if name.group(1) == "own" else self.server.shelf).open(name.group(2))
        except (OwnPdfError, ShelfError, OSError) as exc:
            return self._json(404, {"error": str(exc)})
        with pdf.open("rb") as handle:
            self.send_response(200)
            for header, value in {"Content-Type": "application/pdf", "Content-Length": str(pdf.stat().st_size),
                                  "Content-Disposition": f'inline; filename="{pdf.name}"',
                                  "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer"}.items():
                self.send_header(header, value)
            self.end_headers()
            try:
                shutil.copyfileobj(handle, self.wfile)
            except (BrokenPipeError, ConnectionResetError):
                pass  # The reader closed the page.

    def _file(self, path):
        target = (self.server.web_root / (path.lstrip("/") or "index.html")).resolve()
        content_type = CONTENT_TYPES.get(target.suffix)
        if self.server.web_root not in target.parents or content_type is None or not target.is_file():
            return self._json(404, {"error": "not found"})
        self._send(200, target.read_bytes(), content_type)

    def _json(self, status, value, headers=None):
        self._send(status, json.dumps(value, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8", headers)

    def _send(self, status, body, content_type, headers=None):
        self.send_response(status)
        for name, value in {**SECURITY_HEADERS, "Content-Type": content_type, "Content-Length": str(len(body)),
                            **(headers or {})}.items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *_args):
        return


def free_port() -> int:
    """The usual port, where this workbench may already run, or the next one nobody uses."""
    for port in range(DEFAULT_PORT, DEFAULT_PORT + 10):
        with contextlib.closing(socket.socket()) as probe:
            probe.settimeout(1)
            if probe.connect_ex(("127.0.0.1", port)) != 0 or already_running(port):
                return port
    return DEFAULT_PORT


def already_running(port: int) -> bool:
    """Whether another start of this workbench holds the port."""
    connection = http.client.HTTPConnection("127.0.0.1", port, timeout=2)
    try:
        connection.request("GET", "/api/status", headers={"X-SANA-Request": "1"})
        return isinstance(json.loads(connection.getresponse().read()).get("ready"), bool)
    except (OSError, ValueError, AttributeError, http.client.HTTPException):
        return False
    finally:
        connection.close()


def login_settings(issuer: str) -> Optional[IAMSettings]:
    """The realm in deploy/keycloak needs only its address; the environment can override the rest."""
    if not issuer:
        return None
    os.environ["SANA_IAM_ISSUER"] = issuer
    os.environ.setdefault("SANA_IAM_AUDIENCE", "sana-kernel")
    os.environ.setdefault("SANA_IAM_CLIENT_ID", "sana-kernel")
    return IAMSettings.from_env()


def settings_file() -> Path:
    return Path.home() / ".sana-kernel" / "settings.json"


def saved_settings() -> dict:
    """What --remember stored on this computer; empty when there is nothing usable."""
    try:
        value = json.loads(settings_file().read_text(encoding="utf-8"))
        return {key: text for key, text in value.items() if isinstance(text, str)}
    except (OSError, ValueError, AttributeError):
        return {}


def save_settings(value: dict) -> Path:
    path = settings_file()
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding="utf-8")
    os.chmod(path, 0o600)
    return path


def main(argv: Optional[list] = None) -> int:
    parser = argparse.ArgumentParser(
        prog="sana-web", description="Open the SANA Kernel workbench on this computer and analyse articles by DOI",
        epilog="Article lookups go to Crossref, PubMed and the PMC open-access dataset. "
               "Crossref and NCBI ask callers for a contact address: give it with --email or SANA_PROVENANCE_CONTACT_EMAIL.")
    parser.add_argument("--port", type=int, help=f"default: {DEFAULT_PORT}, or the next free one if another program uses it")
    parser.add_argument("--no-browser", action="store_true")
    parser.add_argument("--web-root", type=Path, default=default_web_root(), help="folder that holds the web pages")
    parser.add_argument("--email", default=os.environ.get("SANA_PROVENANCE_CONTACT_EMAIL", "").strip(),
                        help="contact address that Crossref and PubMed ask for; sent only to them")
    parser.add_argument("--issuer", default=os.environ.get("SANA_IAM_ISSUER", "").strip(),
                        help="address of the Keycloak realm for the knowledge desk, e.g. http://127.0.0.1:8180/realms/sana")
    parser.add_argument("--translator", default="",
                        help="address of your medical translation page on claude.ai; articles then link to it")
    parser.add_argument("--remember", action="store_true",
                        help="save the library, folders and address given here for the next start, then exit")
    parser.add_argument("--library", type=Path, help="library file or PRKI-NETWORK SQLite registry for the community station; only read")
    parser.add_argument("--store", type=Path, help="knowledge registry; only approved open records are shown")
    parser.add_argument("--inbox", type=Path, help="file that keeps community proposals")
    parser.add_argument("--shelf", type=Path, help="folder that keeps the open-access PDFs")
    parser.add_argument("--pdf-limit-gb", type=float, default=DEFAULT_LIMIT_GB, help="most disk space for PDFs")
    parser.add_argument("--no-pdf-download", action="store_true", help="fetch a PDF only when a reader opens it")
    parser.add_argument("--no-channels", action="store_true", help="do not read the reference channels in the background")
    parser.add_argument("--doi", help="analyse one article, print the result as JSON and exit")
    args = parser.parse_args(argv)
    saved = saved_settings()
    remember_pauses(settings_file().with_name("provider-pauses"))
    given = lambda value, name, default=None: value or (Path(saved[name]) if saved.get(name) else default)
    args.asked_library = args.library
    args.library = given(args.library, "library")
    args.inbox = given(args.inbox, "inbox", Path(DEFAULT_INBOX))
    args.store = given(args.store, "store", Path(DEFAULT_STORE))
    args.shelf = given(args.shelf, "shelf", Path(DEFAULT_SHELF))
    args.email = args.email or saved.get("email", "")
    args.issuer = args.issuer or saved.get("issuer", "")
    args.translator = args.translator or saved.get("translator", "")
    if args.translator and not re.fullmatch(r"https://claude\.ai/(?:artifact|code/artifact|public/artifacts)/[\w-]+", args.translator):
        print("error: --translator must be the address of a page on claude.ai", file=sys.stderr)
        return 2
    if args.email:
        os.environ["SANA_PROVENANCE_CONTACT_EMAIL"] = args.email
    if args.remember:
        return remember(args)
    if args.doi:
        try:
            print(json.dumps(analyze_article(args.doi), ensure_ascii=False, indent=2))
            return 0
        except (IntakeError, ProvenanceError) as exc:
            print(f"error: {exc}", file=sys.stderr)
            return 2
    if not (args.web_root / "index.html").is_file():
        print(f"error: no web pages in {args.web_root}; run from a copy of the repository", file=sys.stderr)
        return 2
    try:
        library = None
        try:
            library = load_library(args.library) if args.library else None
        except CommunityError as exc:
            if args.asked_library:
                raise
            # A remembered file that was moved must not keep the workbench closed: it can be chosen again there.
            print(f"The library is not connected: {exc}", file=sys.stderr)
        shelf = Shelf(args.shelf, limit_bytes=int(args.pdf_limit_gb * 1e9))
        desk = Desk(args.store, login_settings(args.issuer))
        args.port = args.port or free_port()
        # The channels stand next to the shelf, so that a shortcut finds them from anywhere.
        channels = all_channels(args.shelf.expanduser().parent / "channels")
        server = Workbench(args.port, args.web_root, library=library, inbox=args.inbox, shelf=shelf, store=args.store,
                           desk=desk, channels=channels)
    except (CommunityError, IAMAuthenticationError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2
    except OSError as exc:
        if already_running(args.port):
            # A second double-click on the shortcut: show the workbench that is already open.
            print(f"SANA Kernel is already running at http://127.0.0.1:{args.port}/")
            if not args.no_browser:
                webbrowser.open(f"http://127.0.0.1:{args.port}/#overview")
            return 0
        print(f"error: port {args.port} is not available: {exc.strerror}; choose another with --port", file=sys.stderr)
        return 2
    address = f"http://127.0.0.1:{server.server_port}/#overview"
    print(f"SANA Kernel workbench: {address}\nKeep this window open. Close it to stop.")
    server.keep_pdfs = not args.no_pdf_download
    server.translator = args.translator
    if not args.no_channels:
        server.fill_channels()
    if not args.email:
        print("Article analysis is off until a contact address is given with --email.")
    if library:
        server.fill_shelf()
        print(f"Open-access PDFs are being kept in {args.shelf} (at most {args.pdf_limit_gb:g} GB).")
    if not args.no_browser:
        webbrowser.open(address)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        shelf.stopping.set()
        for channel in channels.values():
            channel.stop()
        server.server_close()
    return 0


def remember(args) -> int:
    try:
        if args.asked_library:
            load_library(args.library)
        if args.email:
            _provider_contact_email()
    except (CommunityError, ProvenanceError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2
    # Stored in full, so that a shortcut finds them from anywhere. Path.resolve() leaves a
    # folder that does not exist yet relative on Windows before Python 3.10.
    value = {name: os.path.abspath(getattr(args, name).expanduser())
             for name in ("library", "store", "inbox", "shelf") if getattr(args, name)}
    path = save_settings({**value, "email": args.email, "issuer": args.issuer, "translator": args.translator})
    print(f"Saved in {path}. Next time, sana-web is enough.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
