"""Read-only inventory of a local pediatric-radiology PDF library.

This first-stage intake deliberately does not extract or publish book content.
It records file identity and, when PyMuPDF is installed, basic PDF structure.
Rights remain unknown until a person supplies evidence.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import sys
import tempfile
from typing import Any, Dict, Iterable, List, Optional

try:
    import fitz  # type: ignore
except ImportError:  # PDF inspection is an optional capability.
    fitz = None


SCHEMA_VERSION = "1.0"
CHUNK_SIZE = 1024 * 1024


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        while True:
            chunk = stream.read(CHUNK_SIZE)
            if not chunk:
                break
            digest.update(chunk)
    return digest.hexdigest()


def _inspect_pdf(path: Path) -> Dict[str, Any]:
    if fitz is None:
        return {"inspection": "unavailable", "page_count": None,
                "text_page_count": None, "pdf_kind": "unknown", "metadata": {}}
    try:
        with fitz.open(path) as document:
            if document.is_encrypted:
                return {"inspection": "password_protected", "page_count": document.page_count,
                        "text_page_count": None, "pdf_kind": "unknown", "metadata": {}}
            pages = document.page_count
            text_pages = sum(1 for page in document if page.get_text("text").strip())
            if pages == 0:
                kind = "unknown"
            elif text_pages == 0:
                kind = "scan"
            elif text_pages == pages:
                kind = "searchable_text"
            else:
                kind = "mixed"
            metadata = document.metadata or {}
            safe_metadata = {
                key: str(metadata.get(key) or "").strip()
                for key in ("title", "author", "subject", "creator", "producer", "creationDate")
                if metadata.get(key)
            }
            return {"inspection": "ok", "page_count": pages,
                    "text_page_count": text_pages, "pdf_kind": kind, "metadata": safe_metadata}
    except Exception as exc:
        # Do not include parser exception text: it may contain local paths or file data.
        return {"inspection": "failed", "page_count": None,
                "text_page_count": None, "pdf_kind": "unknown",
                "inspection_error": type(exc).__name__, "metadata": {}}


def inventory_library(root: str | Path, *, inspect_pdfs: bool = True) -> Dict[str, Any]:
    """Inventory PDFs without modifying the source library or reading beyond PDF parsing."""
    base = Path(root).expanduser()
    if not base.exists() or not base.is_dir():
        raise ValueError("library root must be an existing directory")
    base = base.resolve()
    entries: List[Dict[str, Any]] = []
    for current, dirs, names in os.walk(str(base), followlinks=False):
        current_path = Path(current)
        dirs[:] = sorted(name for name in dirs
                         if not (current_path / name).is_symlink() and not name.startswith("."))
        for name in sorted(names):
            path = current_path / name
            if path.suffix.lower() != ".pdf" or path.is_symlink() or not path.is_file():
                continue
            relative = path.relative_to(base).as_posix()
            before = path.stat()
            with path.open("rb") as stream:
                header = stream.read(1024)
            if b"%PDF-" not in header:
                entries.append({
                    "id": "BOOK-INVALID-" + hashlib.sha256(relative.encode("utf-8")).hexdigest()[:12],
                    "relative_path": relative, "file_name": path.name,
                    "file_size_bytes": before.st_size, "sha256": None,
                    "inventory_status": "invalid_pdf_header", "rights_status": "unknown",
                    "inspection": "not_run", "pdf_kind": "unknown",
                    "page_count": None, "text_page_count": None, "metadata": {},
                })
                continue
            digest = _sha256(path)
            after = path.stat()
            if (before.st_size, before.st_mtime_ns, before.st_ino) != (after.st_size, after.st_mtime_ns, after.st_ino):
                entries.append({
                    "id": "BOOK-CHANGED-" + digest[:12], "relative_path": relative,
                    "file_name": path.name, "file_size_bytes": after.st_size,
                    "sha256": digest, "inventory_status": "changed_during_scan",
                    "rights_status": "unknown", "inspection": "not_run",
                    "pdf_kind": "unknown", "page_count": None,
                    "text_page_count": None, "metadata": {},
                })
                continue
            inspected = _inspect_pdf(path) if inspect_pdfs else {
                "inspection": "not_requested", "page_count": None,
                "text_page_count": None, "pdf_kind": "unknown", "metadata": {}}
            entries.append({
                "id": "BOOK-" + digest[:16].upper(),
                "relative_path": relative,
                "file_name": path.name,
                "file_size_bytes": after.st_size,
                "sha256": digest,
                "inventory_status": "inventoried",
                "rights_status": "unknown",
                **inspected,
            })
    seen: Dict[str, str] = {}
    for entry in entries:
        digest = entry.get("sha256")
        if digest:
            if digest in seen:
                entry["duplicate_of"] = seen[digest]
            else:
                seen[digest] = entry["id"]
    counts: Dict[str, int] = {}
    for entry in entries:
        key = entry["inventory_status"]
        counts[key] = counts.get(key, 0) + 1
    kinds: Dict[str, int] = {}
    for entry in entries:
        key = entry["pdf_kind"]
        kinds[key] = kinds.get(key, 0) + 1
    return {
        "schema_version": SCHEMA_VERSION,
        "inventory_type": "read_only_pdf_library_inventory",
        "source_root_name": base.name,
        "generated_at": __import__("datetime").datetime.now(
            __import__("datetime").timezone.utc).replace(microsecond=0).isoformat(),
        "pdf_inspection_engine": "PyMuPDF" if fitz is not None and inspect_pdfs else "none",
        "counts": {"total_pdf_candidates": len(entries), "inventory_status": counts, "pdf_kind": kinds},
        "rights_policy": "unknown until independently documented; no content is published",
        "books": entries,
    }


def require_safe_output(destination: str | Path, *protected: Path) -> Path:
    """Refuse an output path that would replace a book or another input (re-review N-11)."""
    target = Path(destination).expanduser()
    if target.suffix.rstrip(" .").lower() == ".pdf":
        raise ValueError("output must be a JSON file, not a PDF")
    if target.exists():
        # The same file under another name, case or link.
        if any(target.samefile(path) for path in protected):
            raise ValueError("output must not replace the source PDF or the rights manifest")
        if target.is_file():
            with target.open("rb") as stream:
                if b"%PDF-" in stream.read(1024):
                    raise ValueError("output must not replace an existing PDF")
    return target


def write_manifest(result: Dict[str, Any], destination: str | Path) -> Path:
    target = require_safe_output(destination)
    target.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(result, ensure_ascii=False, indent=2, sort_keys=True) + "\n"
    fd, temporary = tempfile.mkstemp(prefix=target.name + ".", suffix=".tmp", dir=str(target.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as stream:
            stream.write(payload)
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temporary, target)
    except Exception:
        try:
            os.unlink(temporary)
        except OSError:
            pass
        raise
    return target


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="sana-books", description="Read-only PDF library intake for SANA Kernel")
    parser.add_argument("library", help="local directory containing PDF books")
    parser.add_argument("--output", required=True, help="destination JSON inventory manifest")
    parser.add_argument("--no-pdf-inspection", action="store_true",
                        help="record file identity only; do not parse PDF structure")
    return parser


def main(argv: Optional[List[str]] = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        require_safe_output(args.output)  # Before the library is read, which can take long.
        result = inventory_library(args.library, inspect_pdfs=not args.no_pdf_inspection)
        destination = write_manifest(result, args.output)
        print(json.dumps({"status": "INVENTORIED", "manifest": str(destination),
                          "counts": result["counts"],
                          "pdf_inspection_engine": result["pdf_inspection_engine"]},
                         ensure_ascii=False, indent=2))
        return 0
    except (OSError, ValueError) as exc:
        print("ERROR: " + str(exc), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
