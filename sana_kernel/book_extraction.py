"""Page-preserving PDF text extraction with an explicit rights gate.

Extraction is local, opt-in, and writes a derived JSON artifact. It never modifies
source PDFs. Rights must be independently documented as authorized_internal or
public_domain in a caller-supplied JSON manifest before content is extracted.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from datetime import datetime, timezone
from pathlib import Path
import sys
import tempfile
from typing import Any, Dict, List, Optional

try:
    import fitz  # type: ignore
except ImportError:
    fitz = None


ALLOWED_RIGHTS = {"authorized_internal", "public_domain"}
SCHEMA_VERSION = "1.0"


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def load_rights_manifest(path: Path) -> Dict[str, str]:
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or not isinstance(data.get("books"), list):
        raise ValueError("rights manifest must contain a books array")
    rights: Dict[str, str] = {}
    for row in data["books"]:
        if not isinstance(row, dict):
            continue
        digest = row.get("sha256")
        status = row.get("rights_status")
        if isinstance(digest, str) and len(digest) == 64 and status in ALLOWED_RIGHTS:
            rights[digest.lower()] = status
    return rights


def _atomic_json(data: Dict[str, Any], destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix=destination.name + ".", suffix=".tmp",
                                     dir=str(destination.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as stream:
            json.dump(data, stream, ensure_ascii=False, indent=2, sort_keys=True)
            stream.write("\n")
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temporary, destination)
    except Exception:
        try:
            os.unlink(temporary)
        except OSError:
            pass
        raise


def extract_pdf_pages(pdf_path: str | Path, *, rights_manifest: str | Path,
                      output: str | Path, max_chars_per_page: int = 200000) -> Dict[str, Any]:
    if fitz is None:
        raise RuntimeError("PyMuPDF is required; install with pip install -e '.[pdf]'")
    source = Path(pdf_path).expanduser()
    rights_path = Path(rights_manifest).expanduser()
    destination = Path(output).expanduser()
    if not source.is_file() or source.suffix.lower() != ".pdf":
        raise ValueError("source must be an existing PDF file")
    if not rights_path.is_file():
        raise ValueError("a rights manifest is required")
    if max_chars_per_page < 1:
        raise ValueError("max_chars_per_page must be positive")

    before = source.stat()
    digest = sha256_file(source)
    rights = load_rights_manifest(rights_path)
    status = rights.get(digest.lower())
    if status not in ALLOWED_RIGHTS:
        raise PermissionError("extraction blocked: no approved rights status for this PDF SHA-256")

    pages: List[Dict[str, Any]] = []
    try:
        with fitz.open(source) as document:
            if document.is_encrypted:
                raise PermissionError("password-protected PDF cannot be extracted")
            if document.page_count < 1:
                raise ValueError("PDF contains no pages")
            for index, page in enumerate(document):
                raw_text = page.get_text("text", sort=True)
                truncated = len(raw_text) > max_chars_per_page
                text = raw_text[:max_chars_per_page]
                pages.append({
                    "page_number": index + 1,
                    "text": text,
                    "character_count": len(raw_text),
                    "stored_character_count": len(text),
                    "truncated": truncated,
                    "extraction_status": "text_found" if text.strip() else "no_text",
                })
    except (PermissionError, ValueError):
        raise
    except Exception as exc:
        raise RuntimeError("PDF extraction failed: " + type(exc).__name__) from None

    after = source.stat()
    if (before.st_size, before.st_mtime_ns, before.st_ino) != (
            after.st_size, after.st_mtime_ns, after.st_ino) or sha256_file(source) != digest:
        raise RuntimeError("source PDF changed during extraction; output was not written")

    result = {
        "schema_version": SCHEMA_VERSION,
        "artifact_type": "page_preserving_pdf_text_extraction",
        "source": {
            "file_name": source.name,
            "sha256": digest,
            "file_size_bytes": after.st_size,
            "rights_status": status,
            "rights_manifest_name": rights_path.name,
        },
        "generated_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat(),
        "extractor": "PyMuPDF",
        "page_count": len(pages),
        "text_page_count": sum(1 for page in pages if page["text"].strip()),
        "pages": pages,
        "publication_status": "local_derived_artifact_not_published",
    }
    _atomic_json(result, destination)
    return {"status": "EXTRACTED", "output": str(destination),
            "page_count": len(pages), "text_page_count": result["text_page_count"],
            "source_sha256": digest}


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="sana-extract-book",
        description="Extract page-preserving text from a rights-authorized PDF")
    parser.add_argument("pdf")
    parser.add_argument("--rights-manifest", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--max-chars-per-page", type=int, default=200000)
    return parser


def main(argv: Optional[List[str]] = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        result = extract_pdf_pages(args.pdf, rights_manifest=args.rights_manifest,
                                   output=args.output, max_chars_per_page=args.max_chars_per_page)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0
    except (OSError, ValueError, PermissionError, RuntimeError) as exc:
        print("ERROR: " + str(exc), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
