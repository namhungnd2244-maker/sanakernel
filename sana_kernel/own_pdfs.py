"""PDFs that the reader obtained personally, kept in a private folder on this computer.

They stay out of everything that is shared: the reading library, its export, the search index, the
figure library and the repository. The program only files them beside the reference they belong to.
A file joins a reference by the DOI in its own metadata; a title alone is only a suggestion.
"""
from __future__ import annotations

from contextlib import contextmanager
import hashlib
import html
import lzma
import os
from pathlib import Path
import re
import sqlite3
import tempfile
import threading
from typing import Any, BinaryIO, Dict, List, Optional
import zipfile
import zlib

from .provenance import _now
from .store import secure_database_file

MAX_FILE_BYTES = 200_000_000
MAX_UPLOAD_BYTES = 1_000_000_000
MAX_FILES = 500
PIECE = 1 << 20
MAX_PACKETS, MAX_PACKET_BYTES = 500, 200_000
# What goes wrong with one file of a ZIP must not end the others.
UNREADABLE = (RuntimeError, NotImplementedError, EOFError, OSError, zipfile.BadZipFile, zlib.error, lzma.LZMAError)
DOI = r"10\.\d{4,9}/[^\s<>\"]{1,200}"
IDENTIFIER = re.compile(r"[0-9a-f]{64}")


class OwnPdfError(ValueError):
    """The file cannot be kept, or is not here."""


def _plain(title: str) -> str:
    title = re.sub(r"\^?®\^?|\(r\)", " ", title.lower())
    return " ".join(re.findall(r"\w+", title))


def _decoded(raw: bytes) -> str:
    try:
        return raw.decode("utf-8")
    except UnicodeDecodeError:
        return raw.decode("latin-1")


def _packets(body: bytes) -> List[bytes]:
    """The metadata packets. Found by plain search: a pattern would take hours on a file made to stall it."""
    found, place = [], 0
    while len(found) < MAX_PACKETS:
        start = body.find(b"<rdf:RDF", place)
        end = body.find(b"</rdf:RDF>", start) if start >= 0 else -1
        if end < 0:
            break
        found.append(body[start:min(end, start + MAX_PACKET_BYTES)])
        place = end
    return found


def describe(path: Path) -> Dict[str, str]:
    """DOI and title from the metadata a publisher writes into the file. The text is not read.

    DOIs on the page are ignored: a letter names the article it answers, and a reference list names many.
    """
    body = path.read_bytes()
    dois, title = [], ""
    for packet in _packets(body):
        text = html.unescape(_decoded(packet))
        dois += re.findall(rf"<(?:prism:doi|pdfx:doi|dc:identifier)(?:\s[^<>]{{0,200}})?>\s{{0,50}}(?:doi:\s{{0,5}}|https?://(?:dx\.)?doi\.org/)?({DOI})\s{{0,50}}<", text, flags=re.IGNORECASE)
        dois += re.findall(rf"(?:prism:doi|pdfx:doi|dc:identifier)=\"(?:doi:)?({DOI})\"", text, flags=re.IGNORECASE)
        after = _decoded(packet).partition("<dc:title>")[2][:5000]
        found = re.search(r"<rdf:li(?:\s[^<>]{0,200})?>([^<]*)</rdf:li>", after)
        title = title or (re.sub(r"\s+", " ", re.sub(r"</?(?:i|b|em|sub|sup)>", "", html.unescape(found.group(1)))).strip() if found else "")
    dois += [_decoded(value) for value in re.findall(rb"/(?:doi|DOI|WPS-ARTICLEDOI)\s?\((?:doi:)?(10\.\d{4,9}/[^\s()]{1,200})\)", body)]
    distinct = {doi.lower().rstrip(".;,") for doi in dois}
    # Two different numbers: the file does not say which article it is.
    return {"doi": distinct.pop() if len(distinct) == 1 else "", "title": title[:400]}


class OwnPdfs:
    def __init__(self, root: str | Path):
        self.root = Path(root).expanduser()
        self._lock = threading.Lock()
        self.database = self.root / "own.sqlite3"

    @contextmanager
    def _connect(self):
        # Made on first use, so that a reader without own files has no empty folder.
        self.root.mkdir(parents=True, exist_ok=True)
        secure_database_file(self.database)
        db = sqlite3.connect(str(self.database), timeout=30)
        db.row_factory = sqlite3.Row
        try:
            with db:
                db.execute("""CREATE TABLE IF NOT EXISTS files (id TEXT PRIMARY KEY, name TEXT NOT NULL, title TEXT NOT NULL,
                    doi TEXT NOT NULL, key TEXT NOT NULL, bytes INTEGER NOT NULL, added_at TEXT NOT NULL)""")
                yield db
        finally:
            db.close()

    def _file(self, identifier: str) -> Path:
        if not isinstance(identifier, str) or not IDENTIFIER.fullmatch(identifier):
            raise OwnPdfError("there is no such file")
        return self.root / f"{identifier}.pdf"

    # -- Reading ---------------------------------------------------------------------

    def list(self, items: Dict[str, Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Every file. One without a reference carries those of the same title as a suggestion."""
        if not self.database.is_file():
            return []
        with self._connect() as db:
            rows = [dict(row) for row in db.execute("SELECT * FROM files ORDER BY added_at DESC, name")]
        titles: Dict[str, List[str]] = {}
        for key, item in items.items():
            titles.setdefault(_plain(str(item.get("title") or "")), []).append(key)
        for row in rows:
            # The library may have been connected or replaced since. The stored place is kept.
            if row["key"] not in items:
                row["key"] = row["doi"] if row["doi"] in items else ""
            row["suggested"] = [] if row["key"] or not _plain(row["title"]) else titles.get(_plain(row["title"]), [])[:3]
        return rows

    def open(self, identifier: str) -> Path:
        path = self._file(identifier)
        if not path.is_file():
            raise OwnPdfError("there is no such file")
        return path

    # -- Keeping ---------------------------------------------------------------------

    def add(self, upload: Path, name: str, items: Dict[str, Dict[str, Any]], key: str = "") -> Dict[str, Any]:
        """Keep one PDF, or every PDF of a ZIP. With a key, one PDF joins that reference."""
        if key and key not in items:
            raise OwnPdfError("this reference is not in the library")
        with upload.open("rb") as handle:
            start = handle.read(5)
            handle.seek(0)
            if start == b"%PDF-":
                return self._summary([self._keep(handle, name, items, key)], [])
        if not zipfile.is_zipfile(upload):
            raise OwnPdfError("this is neither a PDF nor a ZIP of PDFs")
        if key:
            raise OwnPdfError("choose one PDF for this reference")
        kept, refused = [], []
        try:
            with zipfile.ZipFile(upload) as archive:
                # The names only label the files: nothing is written under a name from the archive.
                inside = [one for one in archive.infolist() if not one.is_dir() and one.filename.lower().endswith(".pdf")]
                if len(inside) > MAX_FILES or sum(one.file_size for one in inside) > 2 * MAX_UPLOAD_BYTES:
                    raise OwnPdfError(f"the ZIP holds too much; at most {MAX_FILES} PDFs at once")
                for one in inside:
                    label = one.filename.replace("\\", "/").rsplit("/", 1)[-1]
                    if label.startswith("._"):
                        continue  # A note of macOS, not a PDF.
                    try:
                        with archive.open(one) as handle:
                            kept.append(self._keep(handle, label, items))
                    except (OwnPdfError, *UNREADABLE) as exc:
                        refused.append({"name": label, "problem": str(exc)})
        except zipfile.BadZipFile as exc:
            raise OwnPdfError("the ZIP is damaged") from exc
        if not kept and not refused:
            raise OwnPdfError("the ZIP holds no PDF")
        return self._summary(kept, refused)

    @staticmethod
    def _summary(kept, refused) -> Dict[str, Any]:
        return {"kept": len(kept), "matched": sum(bool(one["key"]) for one in kept), "files": kept, "refused": refused}

    def _keep(self, source: BinaryIO, name: str, items: Dict[str, Dict[str, Any]], key: str = "") -> Dict[str, Any]:
        self.root.mkdir(parents=True, exist_ok=True)
        digest, size = hashlib.sha256(), 0
        number, partial = tempfile.mkstemp(suffix=".part", dir=self.root)
        try:
            with os.fdopen(number, "wb") as target:
                while True:
                    piece = source.read(PIECE)
                    if not piece:
                        break
                    if not size and not piece.startswith(b"%PDF-"):
                        raise OwnPdfError("this is not a PDF")
                    size += len(piece)
                    if size > MAX_FILE_BYTES:
                        raise OwnPdfError("the PDF is too large")
                    digest.update(piece)
                    target.write(piece)
            if not size:
                raise OwnPdfError("the file is empty")
            facts = describe(Path(partial))
            identifier = digest.hexdigest()
            name = re.sub(r"[\x00-\x1f]", "", name).strip()[:200] or "document.pdf"
            with self._lock:
                # The same content is already in place, and Windows keeps it from being replaced while it is read.
                if not self._file(identifier).is_file():
                    os.replace(partial, self._file(identifier))
                with self._connect() as db:
                    before = db.execute("SELECT key FROM files WHERE id = ?", (identifier,)).fetchone()
                    place = key or (before["key"] if before else "") or (facts["doi"] if facts["doi"] in items else "")
                    db.execute("INSERT OR REPLACE INTO files VALUES(?, ?, ?, ?, ?, ?, ?)",
                               (identifier, name, facts["title"], facts["doi"], place, size, _now()))
        finally:
            Path(partial).unlink(missing_ok=True)
        # A reader may attach any file, and is told when it names another article.
        return {"id": identifier, "name": name, **facts, "key": place, "bytes": size,
                "differs": bool(key and facts["doi"] and re.match(r"10\.", key) and facts["doi"] != key)}

    def match(self, identifier: Any, key: Any, items: Dict[str, Dict[str, Any]]) -> Dict[str, Any]:
        self._file(identifier)
        if not isinstance(key, str) or key not in items:
            raise OwnPdfError("this reference is not in the library")
        with self._connect() as db:
            if not db.execute("UPDATE files SET key = ? WHERE id = ?", (key, identifier)).rowcount:
                raise OwnPdfError("there is no such file")
        return {"matched": True}

    def remove(self, identifier: Any) -> Dict[str, Any]:
        path = self._file(identifier)
        with self._lock:
            try:
                path.unlink(missing_ok=True)
            except PermissionError as exc:
                raise OwnPdfError("the PDF is open; close it first") from exc
            with self._connect() as db:
                db.execute("DELETE FROM files WHERE id = ?", (identifier,))
        return {"removed": True}
