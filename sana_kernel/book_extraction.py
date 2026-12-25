"""Page-preserving PDF text extraction with an explicit rights gate.

Extraction is local, opt-in, and writes a derived JSON artifact. It never modifies
source PDFs. Rights must be independently documented as authorized_internal or
public_domain in a caller-supplied JSON manifest before content is extracted.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
import re
import csv
import shutil
import subprocess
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


def load_rights_record(path: Path, source_sha256: str) -> Dict[str, Any]:
    """Load one unambiguous, auditable rights decision for an exact source hash."""
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or not isinstance(data.get("books"), list):
        raise ValueError("rights manifest must contain a books array")
    matches = [
        row for row in data["books"]
        if isinstance(row, dict)
        and str(row.get("sha256", "")).lower() == source_sha256.lower()
    ]
    if len(matches) != 1:
        raise PermissionError(
            "rights manifest must contain exactly one record for this PDF SHA-256"
        )
    row = matches[0]
    status = row.get("rights_status")
    actions = row.get("permitted_actions")
    required = ("rights_evidence_id", "rights_basis", "evidence_uri",
                "verified_at", "verified_by")
    if not isinstance(status, str) or status not in ALLOWED_RIGHTS:
        raise PermissionError("rights status is not authorized for internal extraction")
    if any(not isinstance(row.get(key), str) or not row[key].strip()
           for key in required):
        raise PermissionError(
            "rights record is incomplete: evidence id, basis, URI, verifier and timestamp are required"
        )
    timestamp = row["verified_at"].strip()
    try:
        parsed_timestamp = datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
        if parsed_timestamp.tzinfo is None or parsed_timestamp.utcoffset() is None:
            raise ValueError("timestamp must include a timezone")
    except ValueError:
        raise PermissionError("rights verified_at must be an ISO-8601 timestamp") from None
    if not isinstance(actions, list) or "internal_extraction" not in actions:
        raise PermissionError("rights record does not authorize internal_extraction")
    return {
        "rights_status": status,
        "rights_evidence_id": row["rights_evidence_id"],
        "rights_basis": row["rights_basis"],
        "evidence_uri": row["evidence_uri"],
        "permitted_actions": actions,
        "verified_at": timestamp,
        "verified_by": row["verified_by"],
        "verification_scope": "evidence_metadata_recorded_not_independently_legal_verified",
    }



def _atomic_json(data: Dict[str, Any], destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix=destination.name + ".", suffix=".tmp",
                                     dir=str(destination.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as stream:
            json.dump(data, stream, ensure_ascii=False, indent=2, sort_keys=True,
                      allow_nan=False)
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


def _ocr_page(page: Any, *, language: str, max_chars: int) -> Dict[str, Any]:
    """OCR a page and retain word-level geometry in PDF points (top-left origin)."""
    executable = shutil.which("tesseract")
    if not executable:
        raise RuntimeError("OCR requested but Tesseract is not installed or not on PATH")
    with tempfile.TemporaryDirectory(prefix="sana-ocr-") as temporary:
        image_path = Path(temporary) / "page.png"
        pixmap = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
        pixmap.save(str(image_path))
        scale_x = pixmap.width / max(1.0, float(page.rect.width))
        scale_y = pixmap.height / max(1.0, float(page.rect.height))
        try:
            version = subprocess.run(
                [executable, "--version"], check=True, capture_output=True,
                text=True, timeout=15,
            ).stdout.splitlines()[0].strip()
            completed = subprocess.run(
                [executable, str(image_path), "stdout", "-l", language, "tsv"],
                check=True, capture_output=True, text=True, timeout=180,
            )
        except subprocess.TimeoutExpired:
            raise RuntimeError("Tesseract OCR timed out") from None
        except subprocess.CalledProcessError as exc:
            detail = (exc.stderr or "").strip().splitlines()
            raise RuntimeError("Tesseract OCR failed: " +
                               (detail[-1][:300] if detail else "non-zero exit")) from None

    # Tesseract TSV is plain tab-separated text with no quoting: a word that starts
    # with '"' must not switch the reader into CSV quote mode (audit F-01).
    reader = csv.DictReader(completed.stdout.splitlines(), delimiter="\t",
                            quoting=csv.QUOTE_NONE)
    recognized: List[Dict[str, Any]] = []
    for row in reader:
        # Rows with missing or extra columns are rejected, never repaired.
        if None in row or any(value is None for value in row.values()):
            continue
        token = (row.get("text") or "").strip()
        try:
            confidence = float(row.get("conf", "-1"))
            left, top = float(row.get("left", 0)), float(row.get("top", 0))
            width, height = float(row.get("width", 0)), float(row.get("height", 0))
            identity = {
                "block_num": int(row.get("block_num") or 0),
                "paragraph_num": int(row.get("par_num") or 0),
                "line_num": int(row.get("line_num") or 0),
                "word_num": int(row.get("word_num") or 0),
            }
        except (TypeError, ValueError):
            continue
        if not token or width <= 0 or height <= 0:
            continue
        # Tesseract reports -1 for non-word rows; anything outside 0..100 or
        # non-finite is malformed (audit F-13).
        if not all(math.isfinite(v) for v in (confidence, left, top, width, height)):
            continue
        if confidence < 0 or confidence > 100:
            continue
        recognized.append({
            "text": token,
            "bbox_points": [
                round(value, 3) for value in (
                    fitz.Rect(left / scale_x, top / scale_y,
                              (left + width) / scale_x,
                              (top + height) / scale_y) * page.derotation_matrix
                )
            ],
            "page_rotation_degrees": int(page.rotation),
            "confidence": round(confidence, 2),
            **identity,
            "coordinate_space": "pdf_page_unrotated_points_top_left_origin",
        })
    full_text = " ".join(item["text"] for item in recognized)
    # Store whole words only, and only the boxes of stored words, so that the
    # stored text and the stored geometry always agree (audit F-06).
    stored: List[Dict[str, Any]] = []
    length = 0
    for item in recognized:
        extra = len(item["text"]) + (1 if stored else 0)
        if length + extra > max_chars:
            break
        stored.append(item)
        length += extra
    text = " ".join(item["text"] for item in stored)
    confidences = [item["confidence"] for item in recognized]
    return {
        "text": text,
        "character_count": len(full_text),
        "stored_character_count": len(text),
        "truncated": len(stored) < len(recognized),
        "ocr_status": "ocr_text_found" if full_text else "ocr_no_text",
        "ocr_word_count": len(recognized),
        "ocr_stored_word_count": len(stored),
        "ocr_mean_confidence": round(sum(confidences) / len(confidences), 2) if confidences else None,
        "ocr_confidence_scope": "all_recognized_words",
        "ocr_engine": version,
        "ocr_language": language,
        "ocr_word_boxes": stored,
        "ocr_word_boxes_scope": "stored_words_only",
        "ocr_coordinate_space": "pdf_page_unrotated_points_top_left_origin",
    }


def _page_needs_ocr(page: Any, native_text: str) -> bool:
    """Detect empty pages and scan-backed pages with only a sparse text layer."""
    if not native_text.strip():
        return True
    if len(native_text.strip()) >= 40:
        return False
    page_area = max(1.0, float(page.rect.width * page.rect.height))
    for image_info in page.get_images(full=True):
        xref = image_info[0]
        for rect in page.get_image_rects(xref):
            if (rect.width * rect.height) / page_area >= 0.25:
                return True
    return False


# A caption label must open the text block and carry a figure number, e.g.
# "Figure 3.1.", "Fig. 9", "Hình 3.2", "Plate IV". Words such as "hình ảnh",
# "image" or "the figure" inside running text are not labels (audit F-04).
CAPTION_LABEL_RE = re.compile(
    r"^\s*(?:fig(?:ure)?s?\.?|hình|ảnh|plate|image)\s*[.:#-]?\s*"
    r"(?:[0-9]+(?:[.\-][0-9]+)*[a-z]?|(?-i:[IVXLCDM]+))\b",
    re.IGNORECASE,
)


def _is_caption_label(value: str) -> bool:
    return bool(CAPTION_LABEL_RE.match(value or ""))


def _caption_candidates(page: Any, image_rect: Any,
                        ocr_word_boxes: Optional[List[Dict[str, Any]]] = None) -> List[Dict[str, Any]]:
    """Rank native-text and OCR-line caption candidates; associations remain unverified."""
    candidates: List[Dict[str, Any]] = []
    image_center_x = (image_rect.x0 + image_rect.x1) / 2.0
    image_center_y = (image_rect.y0 + image_rect.y1) / 2.0
    image_width = max(1.0, image_rect.width)
    candidate_blocks: List[Dict[str, Any]] = []
    for block in page.get_text("dict").get("blocks", []):
        if block.get("type") != 0:
            continue
        parts = []
        for line in block.get("lines", []):
            parts.extend(span.get("text", "") for span in line.get("spans", []))
        value = " ".join(x.strip() for x in parts if x.strip()).strip()
        if value:
            candidate_blocks.append({
                "text": value, "bbox": block.get("bbox", (0, 0, 0, 0)),
                "source": "native_text", "ocr_mean_confidence": None,
            })

    # Tesseract word boxes are grouped by its page/block/paragraph/line identity.
    ocr_lines: Dict[tuple[int, int, int], List[Dict[str, Any]]] = {}
    for word in ocr_word_boxes or []:
        key = (int(word.get("block_num", 0)), int(word.get("paragraph_num", 0)),
               int(word.get("line_num", 0)))
        ocr_lines.setdefault(key, []).append(word)
    for line_words in ocr_lines.values():
        line_words.sort(key=lambda item: int(item.get("word_num", 0)))
        boxes = [item.get("bbox_points", []) for item in line_words]
        boxes = [box for box in boxes if len(box) == 4]
        if not boxes:
            continue
        candidate_blocks.append({
            "text": " ".join(str(item.get("text", "")) for item in line_words).strip(),
            "bbox": [min(box[0] for box in boxes), min(box[1] for box in boxes),
                     max(box[2] for box in boxes), max(box[3] for box in boxes)],
            "source": "tesseract_ocr_line",
            "ocr_mean_confidence": round(
                sum(float(item.get("confidence", 0)) for item in line_words) / len(line_words), 2),
        })

    for block in candidate_blocks:
        value = block["text"]
        if not value:
            continue
        rect = fitz.Rect(block["bbox"])
        if rect.is_empty or rect.intersects(image_rect):
            continue
        vertical_gap = max(0.0, rect.y0 - image_rect.y1,
                           image_rect.y0 - rect.y1)
        horizontal_gap = max(0.0, rect.x0 - image_rect.x1,
                             image_rect.x0 - rect.x1)
        overlap = max(0.0, min(rect.x1, image_rect.x1) -
                      max(rect.x0, image_rect.x0))
        overlap_ratio = overlap / max(1.0, min(rect.width, image_rect.width))
        center_delta = abs((rect.x0 + rect.x1) / 2.0 - image_center_x)
        label_match = _is_caption_label(value)
        near_below_or_above = vertical_gap <= 90.0 and (
            overlap_ratio >= 0.12 or
            (label_match and center_delta <= image_width * 0.65)
        )
        side_caption = (
            horizontal_gap <= 54.0 and
            abs((rect.y0 + rect.y1) / 2.0 - image_center_y)
            <= max(24.0, image_rect.height * 0.35) and
            (label_match or overlap_ratio >= 0.35)
        )
        if not (near_below_or_above or side_caption):
            continue
        relation = (
            "below" if rect.y0 >= image_rect.y1 else
            "above" if rect.y1 <= image_rect.y0 else "side"
        )
        candidates.append({
            "text": value[:2000],
            "bbox": [round(v, 2) for v in rect],
            "relation": relation,
            "vertical_gap_points": round(vertical_gap, 2),
            "horizontal_gap_points": round(horizontal_gap, 2),
            "horizontal_overlap_ratio": round(overlap_ratio, 3),
            "center_delta_points": round(center_delta, 2),
            "caption_pattern_match": label_match,
            "candidate_source": block["source"],
            "ocr_mean_confidence": block["ocr_mean_confidence"],
            "association": "ranked_heuristic_candidate_not_verified",
        })
    for candidate in candidates:
        proximity = max(candidate["vertical_gap_points"] / 90.0,
                        candidate["horizontal_gap_points"] / 54.0)
        candidate["caption_score"] = round(
            (6.0 if candidate["caption_pattern_match"] else 0.0)
            + (1.5 if candidate["relation"] == "below" else 0.5)
            + candidate["horizontal_overlap_ratio"] * 2.0
            - proximity
            - candidate["center_delta_points"] / max(1.0, image_width) * 0.5,
            3,
        )
    candidates.sort(key=lambda item: (
        -item["caption_score"],
        item["vertical_gap_points"] + item["horizontal_gap_points"],
    ))
    return candidates[:5]


def _vector_region_candidates(page: Any) -> List[Any]:
    """Cluster nearby vector drawing paths into conservative figure-region candidates."""
    drawings = page.get_drawings()
    entries = []
    for drawing in drawings:
        raw = drawing.get("rect")
        if not raw:
            continue
        rect = fitz.Rect(raw)
        if rect.is_empty or rect.width < 1.5 or rect.height < 1.5:
            continue
        if rect.width * rect.height < 4:
            continue
        entries.append(rect)
    if not entries:
        return []

    # Connected components of drawing bounds with a small spatial tolerance.\n    # The page-area ceiling below rejects full-page borders/background decoration.
    remaining = set(range(len(entries)))
    components = []
    while remaining:
        seed = remaining.pop()
        component = [seed]
        bounds = fitz.Rect(entries[seed])
        changed = True
        while changed:
            changed = False
            expanded = fitz.Rect(bounds)
            expanded.x0 -= 14
            expanded.y0 -= 14
            expanded.x1 += 14
            expanded.y1 += 14
            touching = [idx for idx in remaining if expanded.intersects(entries[idx])]
            if touching:
                for idx in touching:
                    remaining.remove(idx)
                    component.append(idx)
                    bounds |= entries[idx]
                changed = True
        components.append((len(component), bounds))

    page_area = max(1.0, page.rect.width * page.rect.height)
    candidates = []
    for count, bounds in components:
        area = bounds.width * bounds.height
        if area < 1600 or area > page_area * 0.45:
            continue
        if count < 3 and area < 6000:
            continue
        if bounds.width < 28 or bounds.height < 24:
            continue
        candidates.append(bounds)
    candidates.sort(key=lambda rect: rect.width * rect.height, reverse=True)

    # Suppress nested/near-identical regions while retaining distinct panels.
    selected = []
    for candidate in candidates:
        candidate_area = max(1.0, candidate.width * candidate.height)
        duplicate = False
        for prior in selected:
            overlap_width = max(0.0, min(candidate.x1, prior.x1) -
                                max(candidate.x0, prior.x0))
            overlap_height = max(0.0, min(candidate.y1, prior.y1) -
                                 max(candidate.y0, prior.y0))
            overlap_area = overlap_width * overlap_height
            prior_area = max(1.0, prior.width * prior.height)
            if overlap_area / min(candidate_area, prior_area) > 0.82:
                duplicate = True
                break
        if not duplicate:
            selected.append(candidate)
    return selected[:20]


FULL_PAGE_SCAN_COVERAGE = 0.90


def _page_coverage(page: Any, rect: Any) -> float:
    """Share of the visible page (CropBox, unrotated frame) covered by an image rect."""
    visible = fitz.Rect(0, 0, page.cropbox.width, page.cropbox.height)
    area = max(1.0, visible.width * visible.height)
    inside = fitz.Rect(rect) & visible
    if inside.is_empty:
        return 0.0
    return min(1.0, (inside.width * inside.height) / area)


def extract_pdf_figures(pdf_path: str | Path, *, rights_manifest: str | Path,
                        assets_dir: str | Path,
                        ocr_word_boxes_by_page: Optional[Dict[int, List[Dict[str, Any]]]] = None) -> Dict[str, Any]:
    """Extract embedded raster images with original page numbers and caption candidates."""
    if fitz is None:
        raise RuntimeError("PyMuPDF is required; install with pip install -e '.[pdf]'")
    source = Path(pdf_path).expanduser()
    rights_path = Path(rights_manifest).expanduser()
    destination = Path(assets_dir).expanduser()
    if not source.is_file() or source.suffix.lower() != ".pdf":
        raise ValueError("source must be an existing PDF file")
    if not rights_path.is_file():
        raise ValueError("a rights manifest is required")
    before = source.stat()
    digest = sha256_file(source)
    rights_before = rights_path.stat()
    rights_manifest_digest = sha256_file(rights_path)
    rights_record = load_rights_record(rights_path, digest)
    status = rights_record["rights_status"]

    figures: List[Dict[str, Any]] = []
    full_page_scans: List[Dict[str, Any]] = []
    pending: List[tuple[str, bytes]] = []
    try:
        with fitz.open(source) as document:
            if document.is_encrypted:
                raise PermissionError("password-protected PDF cannot be processed")
            for page_index, page in enumerate(document):
                page_number = page_index + 1
                figure_index = 0
                for image_info in page.get_images(full=True):
                    xref = image_info[0]
                    extracted = document.extract_image(xref)
                    payload = extracted.get("image", b"")
                    if not payload:
                        continue
                    image_hash = hashlib.sha256(payload).hexdigest()
                    extension = str(extracted.get("ext") or "bin").lower()
                    for rect in page.get_image_rects(xref):
                        coverage = _page_coverage(page, rect)
                        if coverage >= FULL_PAGE_SCAN_COVERAGE:
                            # A page-sized image is the scanned page itself, not a
                            # figure. No asset is written and no caption is linked:
                            # finding figures inside a scan needs layout segmentation
                            # (audit F-02).
                            full_page_scans.append({
                                "figure_kind": "full_page_scan",
                                "source_sha256": digest,
                                "source_file_name": source.name,
                                "page_number": page_number,
                                "page_index_zero_based": page_index,
                                "image_sha256": image_hash,
                                "image_width": extracted.get("width"),
                                "image_height": extracted.get("height"),
                                "bbox_points": [round(v, 2) for v in rect],
                                "page_coverage_ratio": round(coverage, 4),
                                "caption_association": "not_applicable_requires_layout_segmentation",
                                "publication_status": "local_derived_record_not_published",
                            })
                            continue
                        figure_index += 1
                        filename = "page-%04d-figure-%03d-%s.%s" % (
                            page_number, figure_index, image_hash[:12], extension)
                        pending.append((filename, payload))
                        figures.append({
                            "figure_id": "FIG-P%04d-%03d" % (page_number, figure_index),
                            "source_sha256": digest,
                            "source_file_name": source.name,
                            "page_number": page_number,
                            "page_index_zero_based": page_index,
                            "page_figure_index": figure_index,
                            "image_sha256": image_hash,
                            "asset_file": filename,
                            "figure_kind": "embedded_raster_image",
                            "image_width": extracted.get("width"),
                            "image_height": extracted.get("height"),
                            "bbox_points": [round(v, 2) for v in rect],
                            "caption_candidates": _caption_candidates(page, rect, (ocr_word_boxes_by_page or {}).get(page_number)),
                            "caption_status": "candidate_only_requires_human_verification",
                            "rights_status": status,
                            "rights_evidence_id": rights_record["rights_evidence_id"],
                            "rights_evidence_uri": rights_record["evidence_uri"],
                            "rights_basis": rights_record["rights_basis"],
                            "permitted_actions": rights_record["permitted_actions"],
                            "publication_status": "local_derived_asset_not_published",
                        })
                # Vector-only diagrams are represented as page-region candidates.
                # This deliberately does not claim semantic figure recognition.
                for vector_index, rect in enumerate(_vector_region_candidates(page), start=1):
                    pixmap = page.get_pixmap(
                        matrix=fitz.Matrix(2, 2), clip=rect, alpha=False)
                    payload = pixmap.tobytes("png")
                    image_hash = hashlib.sha256(payload).hexdigest()
                    figure_index += 1
                    filename = "page-%04d-vector-%03d-%s.png" % (
                        page_number, vector_index, image_hash[:12])
                    pending.append((filename, payload))
                    figures.append({
                        "figure_id": "FIG-P%04d-%03d" % (page_number, figure_index),
                        "figure_kind": "vector_region_candidate",
                        "source_sha256": digest,
                        "source_file_name": source.name,
                        "page_number": page_number,
                        "page_index_zero_based": page_index,
                        "page_figure_index": figure_index,
                        "image_sha256": image_hash,
                        "asset_file": filename,
                        "image_width": pixmap.width,
                        "image_height": pixmap.height,
                        "bbox_points": [round(v, 2) for v in rect],
                        "caption_candidates": _caption_candidates(page, rect, (ocr_word_boxes_by_page or {}).get(page_number)),
                        "caption_status": "candidate_only_requires_human_verification",
                        "rights_status": status,
                        "rights_evidence_id": rights_record["rights_evidence_id"],
                        "rights_evidence_uri": rights_record["evidence_uri"],
                        "rights_basis": rights_record["rights_basis"],
                        "permitted_actions": rights_record["permitted_actions"],
                        "publication_status": "local_derived_asset_not_published",
                    })
    except (PermissionError, ValueError):
        raise
    except Exception as exc:
        raise RuntimeError("PDF figure extraction failed: " + type(exc).__name__) from None

    after = source.stat()
    if (before.st_size, before.st_mtime_ns, before.st_ino) != (
            after.st_size, after.st_mtime_ns, after.st_ino) or sha256_file(source) != digest:
        raise RuntimeError("source PDF changed during figure extraction; assets were not written")
    rights_after = rights_path.stat()
    if (rights_before.st_size, rights_before.st_mtime_ns, rights_before.st_ino) != (
            rights_after.st_size, rights_after.st_mtime_ns, rights_after.st_ino) or sha256_file(rights_path) != rights_manifest_digest:
        raise RuntimeError("rights manifest changed during figure extraction; assets were not written")
    destination.mkdir(parents=True, exist_ok=True)
    for filename, payload in pending:
        target = destination / filename
        fd, temporary = tempfile.mkstemp(prefix=filename + ".", suffix=".tmp", dir=str(destination))
        try:
            with os.fdopen(fd, "wb") as stream:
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
    return {
        "status": "FIGURES_EXTRACTED",
        "source_sha256": digest,
        "source_file_name": source.name,
        "rights_status": status,
        "rights_manifest_sha256": rights_manifest_digest,
        "rights_evidence": rights_record,
        "assets_dir": str(destination),
        "figure_count": len(figures),
        "figures": figures,
        "full_page_scan_count": len(full_page_scans),
        "full_page_scans": full_page_scans,
        "publication_status": "local_derived_assets_not_published",
    }


def extract_pdf_pages(pdf_path: str | Path, *, rights_manifest: str | Path,
                      output: str | Path, max_chars_per_page: int = 200000,
                      ocr: bool = False, ocr_language: str = "eng",
                      extract_figures: bool = False, assets_dir: str | Path | None = None) -> Dict[str, Any]:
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
    rights_before = rights_path.stat()
    rights_manifest_digest = sha256_file(rights_path)
    rights_record = load_rights_record(rights_path, digest)
    status = rights_record["rights_status"]

    pages: List[Dict[str, Any]] = []
    ocr_word_boxes_by_page: Dict[int, List[Dict[str, Any]]] = {}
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
                page_record = {
                    "page_number": index + 1,
                    "text": text,
                    "character_count": len(raw_text),
                    "stored_character_count": len(text),
                    "truncated": truncated,
                    "extraction_status": "text_found" if text.strip() else "no_text",
                    "content_method": "native_text" if text.strip() else "none",
                }
                if ocr and _page_needs_ocr(page, raw_text):
                    page_record["native_text"] = raw_text[:max_chars_per_page]
                    page_record["native_text_character_count"] = len(raw_text)
                    ocr_result = dict(_ocr_page(page, language=ocr_language,
                                                max_chars=max_chars_per_page))
                    ocr_text_fields = {key: ocr_result.pop(key) for key in (
                        "text", "character_count", "stored_character_count", "truncated")}
                    page_record.update(ocr_result)
                    # OCR text becomes the page text only when OCR found text; the
                    # native layer is never replaced by an empty OCR result, and the
                    # status fields are recomputed from what is stored (audit F-05).
                    if ocr_text_fields["text"].strip():
                        page_record.update(ocr_text_fields)
                        page_record["content_method"] = "tesseract_ocr"
                    page_record["extraction_status"] = (
                        "text_found" if page_record["text"].strip() else "no_text")
                    if page_record["content_method"] != "tesseract_ocr":
                        page_record["content_method"] = (
                            "native_text" if page_record["text"].strip() else "none")
                    if page_record.get("ocr_word_boxes"):
                        ocr_word_boxes_by_page[index + 1] = page_record["ocr_word_boxes"]
                pages.append(page_record)
    except (PermissionError, ValueError):
        raise
    except Exception as exc:
        raise RuntimeError("PDF extraction failed: " + type(exc).__name__) from None

    after = source.stat()
    if (before.st_size, before.st_mtime_ns, before.st_ino) != (
            after.st_size, after.st_mtime_ns, after.st_ino) or sha256_file(source) != digest:
        raise RuntimeError("source PDF changed during extraction; output was not written")
    rights_after = rights_path.stat()
    if (rights_before.st_size, rights_before.st_mtime_ns, rights_before.st_ino) != (
            rights_after.st_size, rights_after.st_mtime_ns, rights_after.st_ino) or sha256_file(rights_path) != rights_manifest_digest:
        raise RuntimeError("rights manifest changed during extraction; output was not written")

    figure_result = None
    if extract_figures:
        if assets_dir is None:
            raise ValueError("assets_dir is required when extract_figures is enabled")
        figure_result = extract_pdf_figures(source, rights_manifest=rights_path, assets_dir=assets_dir,
                                            ocr_word_boxes_by_page=ocr_word_boxes_by_page)
        if figure_result["rights_manifest_sha256"] != rights_manifest_digest:
            raise RuntimeError("rights manifest changed between text and figure extraction; output was not written")
        if figure_result["source_sha256"] != digest:
            raise RuntimeError("source PDF changed between text and figure extraction; output was not written")

    result = {
        "schema_version": SCHEMA_VERSION,
        "artifact_type": "page_preserving_pdf_text_extraction",
        "source": {
            "file_name": source.name,
            "sha256": digest,
            "file_size_bytes": after.st_size,
            "rights_status": status,
            "rights_manifest_name": rights_path.name,
            "rights_manifest_sha256": rights_manifest_digest,
            "rights_evidence": rights_record,
        },
        "generated_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat(),
        "extractor": "PyMuPDF",
        "ocr": {
            "requested": ocr,
            "engine": "Tesseract" if ocr else None,
            "language": ocr_language if ocr else None,
            "scope": "pages_without_native_text_or_sparse_scan_layer" if ocr else "disabled",
            "word_boxes": "pdf_page_unrotated_points_top_left_origin" if ocr else None,
            "caption_linking": "ocr_line_geometry_candidates" if ocr and extract_figures else "not_run",
        },
        "page_count": len(pages),
        "text_page_count": sum(1 for page in pages if page["text"].strip()),
        "pages": pages,
        "figures": figure_result,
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
    parser.add_argument("--ocr", action="store_true",
                        help="OCR pages without native text using local Tesseract")
    parser.add_argument("--ocr-language", default="eng",
                        help="Tesseract language code(s), e.g. eng or vie+eng")
    parser.add_argument("--extract-figures", action="store_true",
                        help="extract embedded raster figures and nearby caption candidates")
    parser.add_argument("--assets-dir", help="output directory for figures; required with --extract-figures")
    return parser


def main(argv: Optional[List[str]] = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        result = extract_pdf_pages(args.pdf, rights_manifest=args.rights_manifest,
                                   output=args.output, max_chars_per_page=args.max_chars_per_page,
                                   ocr=args.ocr, ocr_language=args.ocr_language,
                                   extract_figures=args.extract_figures, assets_dir=args.assets_dir)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0
    except (OSError, ValueError, PermissionError, RuntimeError) as exc:
        print("ERROR: " + str(exc), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())