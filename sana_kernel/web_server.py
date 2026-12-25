"""Local web workbench: serves web/ and reads articles on request, for this computer only."""
from __future__ import annotations

import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import sqlite3
import sys
from typing import Callable, Optional
from urllib.parse import parse_qs, urlsplit
import webbrowser

from .article_intake import PMC_BUCKET, IntakeError, analyze_article
from .community import DEFAULT_INBOX, CommunityError, CommunityInbox, clean_proposal, load_library
from .provenance import ProvenanceError, _provider_contact_email

CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
    ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
}
MAX_PROPOSAL_BYTES = 20_000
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

    def __init__(self, port: int, web_root: Path, analyze: Callable = analyze_article, *,
                 library: Optional[dict] = None, inbox: str | Path = DEFAULT_INBOX):
        self.web_root = Path(web_root).resolve()
        self.analyze = analyze
        self.library = library
        self.inbox = Path(inbox)
        super().__init__(("127.0.0.1", port), Handler)
        # Another site cannot reach this server under its own name (DNS rebinding).
        self.allowed_hosts = {f"127.0.0.1:{self.server_port}", f"localhost:{self.server_port}"}


class Handler(BaseHTTPRequestHandler):
    server: Workbench

    def _refused(self):
        if self.headers.get("Host") not in self.server.allowed_hosts:
            return "unknown host"
        # A browser only sends this header cross-site after a preflight, which is never granted.
        if "/api/" in self.path and self.headers.get("X-SANA-Request") != "1":
            return "missing request header"
        return ""

    def do_POST(self):
        refused = self._refused()
        length = self.headers.get("Content-Length", "")
        if refused or self.path != "/api/proposals":
            self.close_connection = True
            return self._json(403 if refused else 404, {"error": refused or "not found"})
        if not length.isdigit() or int(length) > MAX_PROPOSAL_BYTES:
            self.close_connection = True
            return self._json(413, {"error": "the proposal is too long"})
        try:
            # Checked before the inbox file is opened, so a refused proposal leaves no trace.
            proposal = clean_proposal(json.loads(self.rfile.read(int(length)).decode("utf-8")))
            return self._json(201, CommunityInbox(self.server.inbox).propose(proposal))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return self._json(422, {"error": "the proposal is not readable"})
        except CommunityError as exc:
            return self._json(422, {"error": str(exc)})
        except (OSError, sqlite3.Error) as exc:
            print(f"proposal not saved: {type(exc).__name__}: {exc}", file=sys.stderr)
            return self._json(500, {"error": "the proposal could not be saved"})

    def do_GET(self):
        refused = self._refused()
        if refused:
            return self._json(403, {"error": refused})
        # "//name" would otherwise be read as a host with no path, depending on the Python version.
        url = urlsplit("/" + self.path.lstrip("/"))
        if url.path.startswith("/api/"):
            return self._api(url)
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
        if url.path == "/api/proposals":
            # Reading must not create the inbox.
            found = CommunityInbox(self.server.inbox).list() if self.server.inbox.exists() else []
            return self._json(200, {"proposals": found})
        if url.path != "/api/article":
            return self._json(404, {"error": "not found"})
        try:
            return self._json(200, self.server.analyze(parse_qs(url.query).get("doi", [""])[0]))
        except (IntakeError, ProvenanceError) as exc:
            return self._json(422, {"error": str(exc)})
        except Exception as exc:  # The page needs an answer; the details stay on this computer.
            print(f"article analysis failed: {type(exc).__name__}: {exc}", file=sys.stderr)
            return self._json(500, {"error": f"unexpected {type(exc).__name__}"})

    def _file(self, path):
        target = (self.server.web_root / (path.lstrip("/") or "index.html")).resolve()
        content_type = CONTENT_TYPES.get(target.suffix)
        if self.server.web_root not in target.parents or content_type is None or not target.is_file():
            return self._json(404, {"error": "not found"})
        self._send(200, target.read_bytes(), content_type)

    def _json(self, status, value):
        self._send(status, json.dumps(value, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8")

    def _send(self, status, body, content_type):
        self.send_response(status)
        for name, value in {**SECURITY_HEADERS, "Content-Type": content_type, "Content-Length": str(len(body))}.items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *_args):
        return


def main(argv: Optional[list] = None) -> int:
    parser = argparse.ArgumentParser(
        prog="sana-web", description="Open the SANA Kernel workbench on this computer and analyse articles by DOI",
        epilog="Article lookups go to Crossref, PubMed and the PMC open-access dataset. "
               "Set SANA_PROVENANCE_CONTACT_EMAIL first: Crossref and NCBI ask callers for a contact address.")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--no-browser", action="store_true")
    parser.add_argument("--web-root", type=Path, default=default_web_root(), help="folder that holds the web pages")
    parser.add_argument("--library", type=Path, help="PRKI-NETWORK SQLite registry for the community station; only read")
    parser.add_argument("--inbox", type=Path, default=Path(DEFAULT_INBOX), help="file that keeps community proposals")
    parser.add_argument("--doi", help="analyse one article, print the result as JSON and exit")
    args = parser.parse_args(argv)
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
        server = Workbench(args.port, args.web_root, library=library, inbox=args.inbox)
    except CommunityError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2
    except OSError as exc:
        print(f"error: port {args.port} is not available: {exc.strerror}; choose another with --port", file=sys.stderr)
        return 2
    address = f"http://127.0.0.1:{server.server_port}/#evidence"
    print(f"SANA Kernel workbench: {address}\nPress Ctrl+C to stop.")
    if not os.environ.get("SANA_PROVENANCE_CONTACT_EMAIL", "").strip():
        print("Article analysis is off until SANA_PROVENANCE_CONTACT_EMAIL is set.")
    if not args.no_browser:
        webbrowser.open(address)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
