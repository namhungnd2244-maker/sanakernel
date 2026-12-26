"""Local web workbench: serves web/ and reads articles on request, for this computer only."""
from __future__ import annotations

import argparse
import http.client
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import shutil
import sqlite3
import sys
import threading
import time
from typing import Callable, Optional
from urllib.parse import parse_qs, urlsplit
import webbrowser

from .article_intake import PMC_BUCKET, IntakeError, analyze_article, describe_source, find_by_title
from .cli import DEFAULT_STORE
from .community import DEFAULT_INBOX, CommunityError, CommunityInbox, clean_proposal, find_new, load_library
from .desk import Desk, DeskError, SignInNeeded, read_identifier
from .engine import KnowledgeEngine
from .iam import IAMAuthenticationError, IAMSettings
from .models import ValidationError
from .provenance import ProvenanceError, _provider_contact_email
from .shelf import DEFAULT_LIMIT_GB, DEFAULT_SHELF, Shelf, ShelfError, item_key
from .store import SQLiteStore

CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
    ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
}
MAX_POST_BYTES = 100_000
REFUSAL_DRAIN_BYTES = 1024 * 1024
REFUSAL_DRAIN_SECONDS = 2.0
DESK_COOKIE = "sana_desk"
OPEN_DESK_ACTIONS = {"/api/desk/sign-in", "/api/desk/check"}
SECURITY_HEADERS = {
    "Content-Security-Policy": f"default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; "
                               f"connect-src 'self'; img-src 'self' {PMC_BUCKET}; base-uri 'none'; "
                               f"form-action 'none'; frame-ancestors 'none'",
    "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", "Cache-Control": "no-store",
}


def default_web_root() -> Path:
    return Path(__file__).resolve().parents[1] / "web"


class Workbench(ThreadingHTTPServer):
    daemon_threads = True
    # On Windows this option lets two programs share a port, and a second start would seem to work.
    allow_reuse_address = os.name != "nt"

    def __init__(self, port: int, web_root: Path, analyze: Callable = analyze_article, *,
                 find: Callable = find_by_title, library: Optional[dict] = None, shelf: Optional[Shelf] = None,
                 inbox: str | Path = DEFAULT_INBOX, store: str | Path = DEFAULT_STORE,
                 desk: Optional[Desk] = None):
        self.web_root = Path(web_root).resolve()
        self.analyze = analyze
        self.find = find
        self.find_new = find_new
        self.describe = describe_source
        self.desk = desk or Desk(store)
        self.library = library
        self.inbox = Path(inbox)
        self.shelf = shelf
        self.store = Path(store)
        super().__init__(("127.0.0.1", port), Handler)
        # Another site cannot reach this server under its own name (DNS rebinding).
        self.allowed_hosts = {f"127.0.0.1:{self.server_port}", f"localhost:{self.server_port}"}


def _propose(server, value):
    # Checked before the inbox file is opened, so a refused proposal leaves no trace.
    proposal = clean_proposal(value)
    return CommunityInbox(server.inbox).propose(proposal)


def _text(value, name):
    return value[name].strip() if isinstance(value.get(name), str) else ""


POST_ACTIONS = {
    "/api/proposals": _propose,
    "/api/desk/sign-in": lambda server, _value: server.desk.sign_in(),
    "/api/desk/sign-out": lambda server, _value: server.desk.sign_out(),
    "/api/desk/check": lambda server, value: server.desk.check(value.get("form")),
    "/api/desk/save": lambda server, value: server.desk.save(value.get("form"), _text(value, "reason") or "Edited in the workbench"),
    "/api/desk/move": lambda server, value: server.desk.move(
        read_identifier(value.get("id")), _text(value, "target"), _text(value, "reason"),
        revision=value.get("revision"), authority=_text(value, "authority"), reference=_text(value, "reference")),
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
        if refused or action is None:
            return self._refuse_post(403 if refused else 404, refused or "not found", length)
        if not length.isdigit() or int(length) > MAX_POST_BYTES:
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
        except (CommunityError, DeskError, ValidationError) as exc:
            return self._json(422, {"error": str(exc)})
        except (OSError, sqlite3.Error) as exc:
            print(f"not saved: {type(exc).__name__}: {exc}", file=sys.stderr)
            return self._json(500, {"error": "this could not be saved"})

    def do_GET(self):
        refused = self._refused()
        if refused:
            return self._json(403, {"error": refused})
        # "//name" would otherwise be read as a host with no path, depending on the Python version.
        url = urlsplit("/" + self.path.lstrip("/"))
        if url.path.startswith("/api/"):
            return self._api(url)
        if url.path.startswith("/pdf/"):
            return self._pdf(url.path)
        return self._file(url.path)

    def _api(self, url):
        if url.path == "/api/status":
            try:
                _provider_contact_email()
                return self._json(200, {"ready": True})
            except ProvenanceError as exc:
                return self._json(200, {"ready": False, "problem": str(exc)})
        if url.path == "/api/library":
            if self.server.library is None:
                return self._json(404, {"error": "no library was given; start sana-web with --library"})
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
            return self._json(200, {"status": shelf.status(), "articles": shelf.entries(), "notices": shelf.notices()})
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
        name = re.fullmatch(r"/pdf/(PMC\d+)\.pdf", path)
        if self.server.shelf is None or not name or self.headers.get("Sec-Fetch-Site", "none") not in {"none", "same-origin"}:
            return self._json(404, {"error": "not found"})
        try:
            pdf = self.server.shelf.open(name.group(1))
        except (ShelfError, OSError) as exc:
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


def main(argv: Optional[list] = None) -> int:
    parser = argparse.ArgumentParser(
        prog="sana-web", description="Open the SANA Kernel workbench on this computer and analyse articles by DOI",
        epilog="Article lookups go to Crossref, PubMed and the PMC open-access dataset. "
               "Crossref and NCBI ask callers for a contact address: give it with --email or SANA_PROVENANCE_CONTACT_EMAIL.")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--no-browser", action="store_true")
    parser.add_argument("--web-root", type=Path, default=default_web_root(), help="folder that holds the web pages")
    parser.add_argument("--email", default=os.environ.get("SANA_PROVENANCE_CONTACT_EMAIL", "").strip(),
                        help="contact address that Crossref and PubMed ask for; sent only to them")
    parser.add_argument("--issuer", default=os.environ.get("SANA_IAM_ISSUER", "").strip(),
                        help="address of the Keycloak realm for the knowledge desk, e.g. http://127.0.0.1:8180/realms/sana")
    parser.add_argument("--remember", action="store_true",
                        help="save the library, folders and address given here for the next start, then exit")
    parser.add_argument("--library", type=Path, help="PRKI-NETWORK SQLite registry for the community station; only read")
    parser.add_argument("--store", type=Path, help="knowledge registry; only approved open records are shown")
    parser.add_argument("--inbox", type=Path, help="file that keeps community proposals")
    parser.add_argument("--shelf", type=Path, help="folder that keeps the open-access PDFs")
    parser.add_argument("--pdf-limit-gb", type=float, default=DEFAULT_LIMIT_GB, help="most disk space for PDFs")
    parser.add_argument("--no-pdf-download", action="store_true", help="fetch a PDF only when a reader opens it")
    parser.add_argument("--doi", help="analyse one article, print the result as JSON and exit")
    args = parser.parse_args(argv)
    saved = saved_settings()
    given = lambda value, name, default=None: value or (Path(saved[name]) if saved.get(name) else default)
    args.library = given(args.library, "library")
    args.inbox = given(args.inbox, "inbox", Path(DEFAULT_INBOX))
    args.store = given(args.store, "store", Path(DEFAULT_STORE))
    args.shelf = given(args.shelf, "shelf", Path(DEFAULT_SHELF))
    args.email = args.email or saved.get("email", "")
    args.issuer = args.issuer or saved.get("issuer", "")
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
        library = load_library(args.library) if args.library else None
        shelf = Shelf(args.shelf, limit_bytes=int(args.pdf_limit_gb * 1e9))
        desk = Desk(args.store, login_settings(args.issuer))
        server = Workbench(args.port, args.web_root, library=library, inbox=args.inbox, shelf=shelf, store=args.store,
                           desk=desk)
    except (CommunityError, IAMAuthenticationError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2
    except OSError as exc:
        if already_running(args.port):
            # A second double-click on the shortcut: show the workbench that is already open.
            print(f"SANA Kernel is already running at http://127.0.0.1:{args.port}/")
            if not args.no_browser:
                webbrowser.open(f"http://127.0.0.1:{args.port}/#community")
            return 0
        print(f"error: port {args.port} is not available: {exc.strerror}; choose another with --port", file=sys.stderr)
        return 2
    address = f"http://127.0.0.1:{server.server_port}/#{'community' if library else 'evidence'}"
    print(f"SANA Kernel workbench: {address}\nKeep this window open. Close it to stop.")
    if not args.email:
        print("Article analysis is off until a contact address is given with --email.")
    if library:
        # In the background: the page works at once, and any open PDF can be read before this ends.
        threading.Thread(target=shelf.sync, args=(library["items"],), daemon=True,
                         kwargs={"save": not args.no_pdf_download}).start()
        print(f"Open-access PDFs are being kept in {args.shelf} (at most {args.pdf_limit_gb:g} GB).")
    if not args.no_browser:
        webbrowser.open(address)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        shelf.stopping.set()
        server.server_close()
    return 0


def remember(args) -> int:
    try:
        if args.library:
            load_library(args.library)
        if args.email:
            _provider_contact_email()
    except (CommunityError, ProvenanceError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2
    path = settings_file()
    path.parent.mkdir(parents=True, exist_ok=True)
    # Stored in full, so that a shortcut finds them from anywhere. Path.resolve() leaves a
    # folder that does not exist yet relative on Windows before Python 3.10.
    value = {name: os.path.abspath(getattr(args, name).expanduser())
             for name in ("library", "store", "inbox", "shelf") if getattr(args, name)}
    path.write_text(json.dumps({**value, "email": args.email, "issuer": args.issuer}, ensure_ascii=False, indent=2), encoding="utf-8")
    os.chmod(path, 0o600)
    print(f"Saved in {path}. Next time, sana-web is enough.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
