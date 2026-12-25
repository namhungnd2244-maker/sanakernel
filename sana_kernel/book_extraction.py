"""Page-preserving PDF text extraction with an explicit rights gate.

Extraction is local, opt-in, and writes a derived JSON artifact. It never modifies
source PDFs. Rights must be independently documented as authorized_internal or
public_domain in a caller-supplied JSON manifest before content is extracted.

The manifest is {"books": [record, ...]}. Each record needs: sha256 (of the PDF),
rights_status, rights_evidence_id, rights_basis, evidence_uri (HTTPS), evidence_sha256
(of the evidence document as it was read, so a later change can be noticed),
permitted_actions (including "internal_extraction"), verified_at and verified_by.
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
from datetime import datetime, timedelta, timezone
from pathlib import Path
import sys
import tempfile
from typing import Any, Dict, List, Optional

try:
    import fitz  # type: ignore
except ImportError:
    fitz = None

# The kernel's own rule for rights evidence URLs (HTTPS, host, no credentials).
from .book_intake import require_safe_output
from .rights_governance import _https as _is_https_evidence_url


ALLOWED_RIGHTS = {"authorized_internal", "public_domain"}
SCHEMA_VERSION = "1.0"
RIGHTS_CLOCK_SKEW = timedelta(minutes=5)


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
    # Same evidence rules as sana_kernel.rights_governance (audit F-11).
    if parsed_timestamp > datetime.now(timezone.utc) + RIGHTS_CLOCK_SKEW:
        raise PermissionError("rights verified_at must not be in the future")
    if not _is_https_evidence_url(row["evidence_uri"]):
        raise PermissionError("rights evidence_uri must be an HTTPS URL without credentials")
    evidence_sha256 = row.get("evidence_sha256")
    if not isinstance(evidence_sha256, str) or not re.fullmatch(r"[a-fA-F0-9]{64}", evidence_sha256):
        raise PermissionError("rights evidence_sha256 must be the 64-character SHA-256 of the evidence document")
    if (not isinstance(actions, list) or
            any(not isinstance(action, str) or not action.strip() for action in actions)):
        raise PermissionError("rights permitted_actions must be a list of non-empty strings")
    if "internal_extraction" not in actions:
        raise PermissionError("rights record does not authorize internal_extraction")
    return {
        "rights_status": status,
        "rights_evidence_id": row["rights_evidence_id"],
        "rights_basis": row["rights_basis"],
        "evidence_uri": row["evidence_uri"],
        "evidence_sha256": evidence_sha256.lower(),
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


class OcrError(RuntimeError):
    """An OCR failure whose message is safe to show to the caller."""


# Tesseract writes UTF-8. Python would otherwise decode it with the locale's
# code page (the ANSI code page on Windows), corrupting Vietnamese (re-review N-01).
TESSERACT_OUTPUT_ENCODING = "utf-8"
OCR_RENDER_ZOOM = 2  # 72 dpi * 2 = 144 dpi rendering for Tesseract
OCR_OSD_MIN_CONFIDENCE = 2.0  # provisional; calibrate on the pilot books
# Accepted by Owner_A on 2026-12-25 (re-review N-10): one synthetic page is not enough
# evidence to change the threshold, and a lower one could turn upright pages over.
OCR_ORIENTATION_LIMITATION = (
    "Sideways pages with little text may be read without being turned upright, because the "
    "orientation confidence depends on the Tesseract build; check pages whose ocr_orientation "
    "has a non-zero osd_rotate_degrees and applied_rotation_degrees 0")
OCR_QUALITY_MIN_MEAN_CONFIDENCE = 60.0  # provisional; calibrate on the pilot books


def _detect_orientation(executable: str, image_path: Path) -> Dict[str, Any]:
    """Ask Tesseract OSD how far the rendered page must turn to be upright."""
    try:
        completed = subprocess.run(
            [executable, str(image_path), "stdout", "--psm", "0"],
            check=False, capture_output=True, text=True, timeout=60,
            encoding=TESSERACT_OUTPUT_ENCODING,
        )
    except subprocess.TimeoutExpired:
        return {"osd_status": "timed_out"}
    except UnicodeDecodeError:
        return {"osd_status": "not_determined"}
    values: Dict[str, str] = {}
    for line in (completed.stdout or "").splitlines():
        key, _, value = line.partition(":")
        values[key.strip()] = value.strip()
    try:
        rotate = int(values["Rotate"])
        confidence = float(values["Orientation confidence"])
    except (KeyError, ValueError):
        return {"osd_status": "not_determined"}
    if rotate not in (0, 90, 180, 270) or not math.isfinite(confidence):
        return {"osd_status": "not_determined"}
    return {"osd_status": "determined", "osd_rotate_degrees": rotate,
            "osd_confidence": round(confidence, 2)}


def _ocr_page(page: Any, *, language: str, max_chars: int,
              osd_min_confidence: float = OCR_OSD_MIN_CONFIDENCE,
              min_mean_confidence: float = OCR_QUALITY_MIN_MEAN_CONFIDENCE) -> Dict[str, Any]:
    """OCR a page and retain word-level geometry in PDF points (top-left origin).

    The page is rendered as displayed. Tesseract OSD then says whether the
    rendering itself is sideways or upside down; when it is confident, the page
    is re-rendered upright before OCR and the boxes are mapped back (audit F-07).
    """
    executable = shutil.which("tesseract")
    if not executable:
        raise OcrError("OCR requested but Tesseract is not installed or not on PATH")
    engine_args = ["-l", language, "tsv"]
    with tempfile.TemporaryDirectory(prefix="sana-ocr-") as temporary:
        image_path = Path(temporary) / "page.png"
        matrix = fitz.Matrix(OCR_RENDER_ZOOM, OCR_RENDER_ZOOM)
        pixmap = page.get_pixmap(matrix=matrix, alpha=False)
        pixmap.save(str(image_path))
        try:
            version = subprocess.run(
                [executable, "--version"], check=True, capture_output=True,
                text=True, timeout=15, encoding=TESSERACT_OUTPUT_ENCODING,
            ).stdout.splitlines()[0].strip()
            orientation = _detect_orientation(executable, image_path)
            applied = 0
            if (orientation.get("osd_status") == "determined"
                    and orientation["osd_rotate_degrees"]
                    and orientation["osd_confidence"] >= osd_min_confidence):
                applied = orientation["osd_rotate_degrees"]
                matrix = fitz.Matrix(OCR_RENDER_ZOOM, OCR_RENDER_ZOOM).prerotate(applied)
                pixmap = page.get_pixmap(matrix=matrix, alpha=False)
                pixmap.save(str(image_path))
            orientation.update({"applied_rotation_degrees": applied,
                                "min_osd_confidence": osd_min_confidence})
            completed = subprocess.run(
                [executable, str(image_path), "stdout"] + engine_args,
                check=True, capture_output=True, text=True, timeout=180,
                encoding=TESSERACT_OUTPUT_ENCODING,
            )
        except subprocess.TimeoutExpired:
            raise OcrError("Tesseract OCR timed out") from None
        except UnicodeDecodeError:
            raise OcrError("Tesseract output was not valid UTF-8") from None
        except subprocess.CalledProcessError as exc:
            # Keep the reason but never the local temporary path (audit F-16).
            detail = (exc.stderr or "").replace(str(image_path), "<page-image>")
            detail_lines = detail.replace(str(temporary), "<ocr-temp>").strip().splitlines()
            raise OcrError("Tesseract OCR failed: " +
                           (detail_lines[-1][:300] if detail_lines else "non-zero exit")) from None
    # Pixel -> displayed page points -> stored (unrotated) page points.
    to_page = ~matrix * page.derotation_matrix
    origin_x, origin_y = float(pixmap.x), float(pixmap.y)

    # Tesseract TSV is plain tab-separated text with no quoting: a word that starts
    # with '"' must not switch the reader into CSV quote mode (audit F-01).
    reader = csv.DictReader(completed.stdout.splitlines(), delimiter="\t",
                            quoting=csv.QUOTE_NONE)
    recognized: List[Dict[str, Any]] = []
    rejected = 0  # rows that carried a word but failed validation
    # Boxes must lie on the visible page (CropBox, unrotated frame) (audit F-15).
    visible = fitz.Rect(0, 0, page.cropbox.width, page.cropbox.height)
    for row in reader:
        token = (row.get("text") or "").strip() if isinstance(row.get("text"), str) else ""
        # Rows with missing or extra columns are rejected, never repaired.
        if None in row or any(value is None for value in row.values()):
            rejected += 1 if token else 0
            continue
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
            rejected += 1 if token else 0
            continue
        if not token:
            continue
        # Tesseract reports -1 for non-word rows; anything outside 0..100 or
        # non-finite is malformed (audit F-13).
        if (width <= 0 or height <= 0 or
                not all(math.isfinite(v) for v in (confidence, left, top, width, height)) or
                confidence < 0 or confidence > 100):
            rejected += 1
            continue
        box = fitz.Rect(left + origin_x, top + origin_y,
                        left + width + origin_x, top + height + origin_y) * to_page
        clipped_box = box & visible
        if clipped_box.is_empty or clipped_box.width <= 0 or clipped_box.height <= 0:
            rejected += 1
            continue
        recognized.append({
            "text": token,
            "bbox_points": [round(value, 3) for value in clipped_box],
            "bbox_clipped_to_page": bool(clipped_box != box),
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
        "ocr_rejected_word_count": rejected,
        "ocr_stored_word_count": len(stored),
        "ocr_mean_confidence": round(sum(confidences) / len(confidences), 2) if confidences else None,
        "ocr_confidence_scope": "all_recognized_words",
        "ocr_quality": (
            "no_text" if not confidences else
            "low_mean_confidence_requires_review"
            if sum(confidences) / len(confidences) < min_mean_confidence else "ok"),
        "ocr_quality_min_mean_confidence": min_mean_confidence,
        "ocr_orientation": orientation,
        "ocr_engine": version,
        "ocr_engine_args": engine_args,
        "ocr_render_dpi": 72 * OCR_RENDER_ZOOM,
        "ocr_language": language,
        "ocr_word_boxes": stored,
        "ocr_word_boxes_scope": "stored_words_only",
        "ocr_coordinate_space": "pdf_page_unrotated_points_top_left_origin",
    }


OCR_MIN_NATIVE_CHARS = 40  # unchanged heuristic; calibrate on the pilot books
OCR_MIN_IMAGE_COVERAGE = 0.25  # unchanged heuristic; calibrate on the pilot books
OCR_PAGE_SELECTIONS = ("auto", "all")


def _scan_detection(page: Any, native_text: str, *,
                    min_native_chars: int = OCR_MIN_NATIVE_CHARS,
                    min_image_coverage: float = OCR_MIN_IMAGE_COVERAGE) -> Dict[str, Any]:
    """Measure the inputs of the scan heuristic and record the decision.

    Coverage counts every image drawn on the page, including inline images that
    get_images() does not list and scans split into strips (audit F-09). Image
    areas are clipped to the visible page and summed, capped at 1.0.
    """
    stripped = native_text.strip()
    visible = fitz.Rect(0, 0, page.cropbox.width, page.cropbox.height)
    page_area = max(1.0, visible.width * visible.height)
    covered = 0.0
    count = 0
    for info in page.get_image_info():
        inside = fitz.Rect(info.get("bbox", (0, 0, 0, 0))) & visible
        if inside.is_empty:
            continue
        count += 1
        covered += inside.width * inside.height
    coverage = min(1.0, covered / page_area)
    if not stripped:
        reason = "no_native_text"
    elif len(stripped) >= min_native_chars:
        reason = "native_text_sufficient"
    elif coverage >= min_image_coverage:
        reason = "sparse_native_text_over_images"
    else:
        reason = "sparse_native_text_without_large_images"
    return {
        "needs_ocr": reason in ("no_native_text", "sparse_native_text_over_images"),
        "reason": reason,
        "native_chars": len(stripped),
        "image_count": count,
        "image_coverage_ratio": round(coverage, 4),
        "min_native_chars": min_native_chars,
        "min_image_coverage": min_image_coverage,
    }


def _page_needs_ocr(page: Any, native_text: str, **settings: Any) -> bool:
    """Detect empty pages and scan-backed pages with only a sparse text layer."""
    return bool(_scan_detection(page, native_text, **settings)["needs_ocr"])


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


PAGE_MARGIN_BAND_RATIO = 0.06  # header/footer band of the displayed page; provisional
PAGE_MARGIN_PENALTY = 3.0


def _native_caption_units(page: Any) -> List[Dict[str, Any]]:
    """Native text as column-aware units (audit F-12).

    Spans on one line are split where the horizontal gap is wider than about
    1.5 x the font size, so captions of two columns on one baseline stay apart.
    Segments of the same block are re-joined only when they are stacked in the
    same column, which keeps multi-line captions together.
    """
    units: List[Dict[str, Any]] = []
    for block in page.get_text("dict").get("blocks", []):
        if block.get("type") != 0:
            continue
        segments: List[Dict[str, Any]] = []
        for line in block.get("lines", []):
            spans = [span for span in line.get("spans", []) if span.get("text", "").strip()]
            spans.sort(key=lambda span: span.get("bbox", (0, 0, 0, 0))[0])
            current: Optional[Dict[str, Any]] = None
            for span in spans:
                rect = fitz.Rect(span["bbox"])
                size = float(span.get("size") or 10.0)
                if current is not None and rect.x0 - current["rect"].x1 <= max(12.0, 1.5 * size):
                    current["parts"].append(span["text"].strip())
                    current["rect"] |= rect
                else:
                    current = {"parts": [span["text"].strip()], "rect": rect}
                    segments.append(current)
        groups: List[Dict[str, Any]] = []
        for segment in segments:
            rect = segment["rect"]
            target = None
            for group in groups:
                last = group["last"]
                overlap = max(0.0, min(rect.x1, last.x1) - max(rect.x0, last.x0))
                height = max(rect.height, last.height, 1.0)
                gap = rect.y0 - last.y1
                if (overlap >= 0.5 * max(1.0, min(rect.width, last.width))
                        and -0.5 * height <= gap <= 1.2 * height):
                    target = group
                    break
            if target is None:
                groups.append({"parts": list(segment["parts"]), "rect": fitz.Rect(rect), "last": rect})
            else:
                target["parts"].extend(segment["parts"])
                target["rect"] |= rect
                target["last"] = rect
        for group in groups:
            units.append({"text": " ".join(group["parts"]).strip(), "bbox": group["rect"],
                          "source": "native_text", "ocr_mean_confidence": None,
                          "ocr_word_refs": None})
    return units


def _caption_candidates(page: Any, image_rect: Any,
                        ocr_word_boxes: Optional[List[Dict[str, Any]]] = None) -> List[Dict[str, Any]]:
    """Rank native-text and OCR-line caption candidates; associations remain unverified.

    Stored boxes stay in the unrotated page frame; relation, gaps and scores are
    computed on the page as displayed (audit F-08).
    """
    candidates: List[Dict[str, Any]] = []
    image_rect = fitz.Rect(image_rect)
    to_display = page.rotation_matrix
    shown_image = image_rect * to_display
    image_center_x = (shown_image.x0 + shown_image.x1) / 2.0
    image_center_y = (shown_image.y0 + shown_image.y1) / 2.0
    image_width = max(1.0, shown_image.width)
    page_height = max(1.0, float(page.rect.height))
    candidate_blocks = _native_caption_units(page)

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
            # Which OCR words (block, paragraph, line, word) formed this line (audit F-10).
            "ocr_word_refs": [[int(item.get("block_num", 0)), int(item.get("paragraph_num", 0)),
                               int(item.get("line_num", 0)), int(item.get("word_num", 0))]
                              for item in line_words],
        })

    for block in candidate_blocks:
        value = block["text"]
        if not value:
            continue
        stored = fitz.Rect(block["bbox"])
        if stored.is_empty or stored.intersects(image_rect):
            continue
        rect = stored * to_display
        vertical_gap = max(0.0, rect.y0 - shown_image.y1,
                           shown_image.y0 - rect.y1)
        horizontal_gap = max(0.0, rect.x0 - shown_image.x1,
                             shown_image.x0 - rect.x1)
        overlap = max(0.0, min(rect.x1, shown_image.x1) -
                      max(rect.x0, shown_image.x0))
        overlap_ratio = overlap / max(1.0, min(rect.width, shown_image.width))
        center_delta = abs((rect.x0 + rect.x1) / 2.0 - image_center_x)
        label_match = _is_caption_label(value)
        near_below_or_above = vertical_gap <= 90.0 and (
            overlap_ratio >= 0.12 or
            (label_match and center_delta <= image_width * 0.65)
        )
        side_caption = (
            horizontal_gap <= 54.0 and
            abs((rect.y0 + rect.y1) / 2.0 - image_center_y)
            <= max(24.0, shown_image.height * 0.35) and
            (label_match or overlap_ratio >= 0.35)
        )
        if not (near_below_or_above or side_caption):
            continue
        relation = (
            "below" if rect.y0 >= shown_image.y1 else
            "above" if rect.y1 <= shown_image.y0 else "side"
        )
        margin_band = page_height * PAGE_MARGIN_BAND_RATIO
        in_margin = rect.y1 <= margin_band or rect.y0 >= page_height - margin_band
        candidates.append({
            "text": value[:2000],
            "bbox": [round(v, 2) for v in stored],
            "relation": relation,
            "geometry_frame": "displayed_page_points",
            "vertical_gap_points": round(vertical_gap, 2),
            "horizontal_gap_points": round(horizontal_gap, 2),
            "horizontal_overlap_ratio": round(overlap_ratio, 3),
            "center_delta_points": round(center_delta, 2),
            "caption_pattern_match": label_match,
            "page_margin_text": in_margin,
            "candidate_source": block["source"],
            "ocr_mean_confidence": block["ocr_mean_confidence"],
            "ocr_word_refs": block["ocr_word_refs"],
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
            - candidate["center_delta_points"] / max(1.0, image_width) * 0.5
            - (PAGE_MARGIN_PENALTY if candidate["page_margin_text"]
               and not candidate["caption_pattern_match"] else 0.0),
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


def _classify_page_image(page: Any, rect: Any) -> Dict[str, Any]:
    """Decide whether a page-sized image is a scanned page or a born-digital plate.

    Area alone cannot tell them apart (re-review N-02). A scan carries its text,
    if any, as a text layer over the image; a born-digital full-page plate has
    its caption as native text outside the image. A page-sized image is treated
    as a figure only when a labelled caption ("Plate 12.", "Figure 3.1") lies
    outside it and there is less native text over the image than outside it.
    Every other case stays a full-page scan, which is the cautious default.
    """
    image = fitz.Rect(rect)
    inside = outside = 0
    for block in page.get_text("dict").get("blocks", []):
        if block.get("type") != 0:
            continue
        for line in block.get("lines", []):
            for span in line.get("spans", []):
                chars = len(span.get("text", "").strip())
                if not chars:
                    continue
                if fitz.Rect(span["bbox"]).intersects(image):
                    inside += chars
                else:
                    outside += chars
    labelled = any(_is_caption_label(unit["text"]) for unit in _native_caption_units(page)
                   if not fitz.Rect(unit["bbox"]).intersects(image))
    is_figure = labelled and inside < outside
    return {
        "decision": "born_digital_page_figure" if is_figure else "full_page_scan",
        "native_chars_inside_image": inside,
        "native_chars_outside_image": outside,
        "labelled_caption_outside_image": labelled,
        "full_page_coverage_threshold": FULL_PAGE_SCAN_COVERAGE,
        "status": "provisional_heuristic_not_calibrated",
    }


ORIENTATION_TOLERANCE_DEGREES = 0.5


def _image_placement(page: Any, matrix: Any, soft_mask: Any) -> Dict[str, Any]:
    """How the page shows an image whose stored pixels are exported unchanged (N-12).

    The displayed image is the stored one, mirrored left to right if mirrored_as_displayed,
    and then turned clockwise by clockwise_rotation_as_displayed.
    """
    shown = matrix * page.rotation_matrix
    mirrored = shown.a * shown.d - shown.b * shown.c < 0
    sign = -1 if mirrored else 1
    # Points on the page run downwards, so a growing angle turns clockwise.
    turn = math.degrees(math.atan2(sign * shown.b, sign * shown.a))
    down = math.degrees(math.atan2(-shown.c, shown.d))
    nearest = round(turn / 90) * 90
    turned = abs(turn) > ORIENTATION_TOLERANCE_DEGREES
    skewed = abs((down - turn + 180) % 360 - 180) > ORIENTATION_TOLERANCE_DEGREES
    if abs(turn - nearest) <= ORIENTATION_TOLERANCE_DEGREES:
        turn = nearest
    return {
        "image_to_page_matrix": [round(value, 4) for value in matrix],
        "matrix_frame": COORDINATE_FRAME,
        "page_rotation_degrees": int(page.rotation),
        "mirrored_as_displayed": mirrored,
        "clockwise_rotation_as_displayed": round(turn % 360, 1) % 360,
        "skewed_as_displayed": skewed,
        "has_soft_mask": bool(soft_mask),
        "asset_orientation": "stored_pixels_not_reoriented",
        "orientation_review_required": mirrored or turned or skewed,
    }


def _mark_shared_captions(figures: List[Dict[str, Any]]) -> None:
    """Mark candidates offered to several figures on one page (audit F-12).

    Nothing is removed: a shared caption is normal for a multi-panel figure, so
    the record only says which figures share it and groups figures whose top
    candidate is the same text block.
    """
    owners: Dict[tuple, List[str]] = {}
    for figure in figures:
        for candidate in figure["caption_candidates"]:
            key = (figure["page_number"], candidate["text"], tuple(candidate["bbox"]))
            owners.setdefault(key, []).append(figure["figure_id"])
    for figure in figures:
        figure["possible_panel_group"] = None
        for position, candidate in enumerate(figure["caption_candidates"]):
            key = (figure["page_number"], candidate["text"], tuple(candidate["bbox"]))
            others = [fid for fid in owners[key] if fid != figure["figure_id"]]
            candidate["shared_with_figure_ids"] = others
            candidate["exclusive"] = not others
            if position == 0 and others:
                token = hashlib.sha256(
                    json.dumps([candidate["text"], candidate["bbox"]]).encode("utf-8")).hexdigest()[:10]
                figure["possible_panel_group"] = "PG-P%04d-%s" % (figure["page_number"], token)


def _write_staged_file(path: Path, payload: bytes) -> None:
    with path.open("xb") as stream:
        stream.write(payload)
        stream.flush()
        os.fsync(stream.fileno())


def _commit_staged_assets(staging: Path, destination: Path, names: List[str]) -> List[Path]:
    """Move staged assets into place; on failure remove what this call created.

    Returns the asset paths that did not exist before, so a caller can roll them
    back if the JSON artifact that describes them cannot be written (audit F-17).
    """
    created: List[Path] = []
    try:
        destination.mkdir(parents=True, exist_ok=True)
        for name in names:
            target = destination / name
            existed = target.exists()
            os.replace(str(staging / name), str(target))
            if not existed:
                created.append(target)
    except BaseException:
        _remove_files(created)
        raise
    finally:
        shutil.rmtree(str(staging), ignore_errors=True)
    return created


def _remove_files(paths: List[Path]) -> None:
    for path in paths:
        try:
            path.unlink()
        except OSError:
            pass


def extract_pdf_figures(pdf_path: str | Path, *, rights_manifest: str | Path,
                        assets_dir: str | Path,
                        ocr_word_boxes_by_page: Optional[Dict[int, List[Dict[str, Any]]]] = None) -> Dict[str, Any]:
    """Extract embedded raster images with original page numbers and caption candidates."""
    result, staging, names = _extract_pdf_figures_staged(
        pdf_path, rights_manifest=rights_manifest, assets_dir=assets_dir,
        ocr_word_boxes_by_page=ocr_word_boxes_by_page)
    _commit_staged_assets(staging, Path(result["assets_dir"]), names)
    return result


def _extract_pdf_figures_staged(pdf_path: str | Path, *, rights_manifest: str | Path,
                                assets_dir: str | Path,
                                ocr_word_boxes_by_page: Optional[Dict[int, List[Dict[str, Any]]]] = None,
                                ) -> tuple:
    """Extract figures into a private staging directory next to assets_dir.

    Each image is written to disk as soon as it is produced instead of being
    held in memory until the end (audit F-19). Nothing reaches assets_dir until
    the caller commits the staged files.
    """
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
    pending: List[str] = []
    destination.parent.mkdir(parents=True, exist_ok=True)
    staging = Path(tempfile.mkdtemp(prefix="." + destination.name + ".staging-",
                                    dir=str(destination.parent)))
    try:
        result = _extract_figures_into(
            source, digest, status, rights_record, rights_path, rights_manifest_digest,
            before, rights_before, destination, staging, figures, full_page_scans,
            pending, ocr_word_boxes_by_page)
    except BaseException:
        shutil.rmtree(str(staging), ignore_errors=True)
        raise
    return result, staging, result.pop("_staged_names")


def _extract_figures_into(source: Path, digest: str, status: str, rights_record: Dict[str, Any],
                          rights_path: Path, rights_manifest_digest: str, before: Any,
                          rights_before: Any, destination: Path, staging: Path,
                          figures: List[Dict[str, Any]], full_page_scans: List[Dict[str, Any]],
                          pending: List[str],
                          ocr_word_boxes_by_page: Optional[Dict[int, List[Dict[str, Any]]]]) -> Dict[str, Any]:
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
                    for rect, matrix in page.get_image_rects(xref, transform=True):
                        coverage = _page_coverage(page, rect)
                        classification = (_classify_page_image(page, rect)
                                          if coverage >= FULL_PAGE_SCAN_COVERAGE else None)
                        if classification and classification["decision"] == "full_page_scan":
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
                                "page_image_classification": classification,
                                "publication_status": "local_derived_record_not_published",
                            })
                            continue
                        figure_index += 1
                        filename = "page-%04d-figure-%03d-%s.%s" % (
                            page_number, figure_index, image_hash[:12], extension)
                        _write_staged_file(staging / filename, payload)
                        pending.append(filename)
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
                            "placement": _image_placement(page, matrix, extracted.get("smask")),
                            "large_page_image": classification is not None,
                            "page_coverage_ratio": round(coverage, 4),
                            "page_image_classification": classification,
                            "caption_candidates": _caption_candidates(page, rect, (ocr_word_boxes_by_page or {}).get(page_number)),
                            "caption_status": "candidate_only_requires_human_verification",
                            "rights_status": status,
                            "rights_evidence_id": rights_record["rights_evidence_id"],
                            "rights_evidence_uri": rights_record["evidence_uri"],
                            "rights_evidence_sha256": rights_record["evidence_sha256"],
                            "rights_basis": rights_record["rights_basis"],
                            "permitted_actions": rights_record["permitted_actions"],
                            "publication_status": "local_derived_asset_not_published",
                            "coordinate_frame": COORDINATE_FRAME,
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
                    _write_staged_file(staging / filename, payload)
                    pending.append(filename)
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
                        "rights_evidence_sha256": rights_record["evidence_sha256"],
                        "rights_basis": rights_record["rights_basis"],
                        "permitted_actions": rights_record["permitted_actions"],
                        "publication_status": "local_derived_asset_not_published",
                        "coordinate_frame": COORDINATE_FRAME,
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
    _mark_shared_captions(figures)
    # Every asset gets a provenance sidecar, so a copied image can still be traced
    # to its source, page, region and rights record (audit F-10).
    versions = _extractor_versions()
    by_asset = {figure["asset_file"]: figure for figure in figures}
    sidecars: List[str] = []
    for filename in list(pending):
        figure = by_asset[filename]
        record = {key: value for key, value in figure.items() if key != "caption_candidates"}
        record.update({
            "sidecar_type": "derived_asset_provenance",
            "caption_candidate_count": len(figure["caption_candidates"]),
            "rights_manifest_sha256": rights_manifest_digest,
            "extractor_versions": versions,
            "not_for_publication": True,
        })
        sidecar = filename + ".provenance.json"
        _write_staged_file(staging / sidecar, (json.dumps(
            record, ensure_ascii=False, indent=2, sort_keys=True, allow_nan=False) + "\n").encode("utf-8"))
        sidecars.append(sidecar)
    return {
        "_staged_names": pending + sidecars,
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


COORDINATE_FRAME = "cropbox_relative_unrotated_points_top_left_origin"


def _page_geometry(page: Any) -> Dict[str, Any]:
    """Everything needed to map stored boxes back onto the PDF page (audit F-10)."""
    return {
        "cropbox": [round(v, 3) for v in page.cropbox],
        "mediabox": [round(v, 3) for v in page.mediabox],
        "rotation_degrees": int(page.rotation),
        "displayed_size_points": [round(page.rect.width, 3), round(page.rect.height, 3)],
        "coordinate_frame": COORDINATE_FRAME,
    }


def _extractor_versions() -> Dict[str, Any]:
    return {
        "pymupdf": getattr(fitz, "VersionBind", None) or getattr(fitz, "__version__", None),
        "extractor_module_sha256": sha256_file(Path(__file__)),
        "schema_version": SCHEMA_VERSION,
    }


def extract_pdf_pages(pdf_path: str | Path, *, rights_manifest: str | Path,
                      output: str | Path, max_chars_per_page: int = 200000,
                      ocr: bool = False, ocr_language: str = "eng",
                      extract_figures: bool = False, assets_dir: str | Path | None = None,
                      ocr_pages: str = "auto",
                      ocr_min_native_chars: int = OCR_MIN_NATIVE_CHARS,
                      ocr_min_image_coverage: float = OCR_MIN_IMAGE_COVERAGE,
                      ocr_osd_min_confidence: float = OCR_OSD_MIN_CONFIDENCE,
                      ocr_quality_min_mean_confidence: float = OCR_QUALITY_MIN_MEAN_CONFIDENCE,
                      ) -> Dict[str, Any]:
    if fitz is None:
        raise RuntimeError("PyMuPDF is required; install with pip install -e '.[pdf]'")
    source = Path(pdf_path).expanduser()
    rights_path = Path(rights_manifest).expanduser()
    destination = Path(output).expanduser()
    if not source.is_file() or source.suffix.lower() != ".pdf":
        raise ValueError("source must be an existing PDF file")
    if not rights_path.is_file():
        raise ValueError("a rights manifest is required")
    require_safe_output(destination, source, rights_path)
    if max_chars_per_page < 1:
        raise ValueError("max_chars_per_page must be positive")
    if ocr_pages not in OCR_PAGE_SELECTIONS:
        raise ValueError("ocr_pages must be one of: " + ", ".join(OCR_PAGE_SELECTIONS))
    if ocr_min_native_chars < 0 or not 0.0 <= ocr_min_image_coverage <= 1.0:
        raise ValueError("OCR scan-detection settings are out of range")
    if not 0.0 <= ocr_quality_min_mean_confidence <= 100.0 or ocr_osd_min_confidence < 0:
        raise ValueError("OCR quality settings are out of range")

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
                    "page_geometry": _page_geometry(page),
                }
                detection = None
                if ocr:
                    detection = _scan_detection(
                        page, raw_text, min_native_chars=ocr_min_native_chars,
                        min_image_coverage=ocr_min_image_coverage)
                    page_record["scan_detection"] = detection
                if detection is not None and (ocr_pages == "all" or detection["needs_ocr"]):
                    page_record["native_text"] = raw_text[:max_chars_per_page]
                    page_record["native_text_character_count"] = len(raw_text)
                    ocr_result = dict(_ocr_page(
                        page, language=ocr_language, max_chars=max_chars_per_page,
                        osd_min_confidence=ocr_osd_min_confidence,
                        min_mean_confidence=ocr_quality_min_mean_confidence))
                    ocr_text_fields = {key: ocr_result.pop(key) for key in (
                        "text", "character_count", "stored_character_count", "truncated")}
                    page_record.update(ocr_result)
                    # OCR text becomes the page text only when OCR found text; the
                    # native layer is never replaced by an empty OCR result, and the
                    # status fields are recomputed from what is stored (audit F-05).
                    # When OCR was forced on a page whose native text was sufficient,
                    # the native text stays the page text and OCR is kept beside it.
                    if ocr_text_fields["text"].strip() and not detection["needs_ocr"]:
                        page_record["ocr_text"] = ocr_text_fields["text"]
                        page_record["ocr_text_truncated"] = ocr_text_fields["truncated"]
                    elif ocr_text_fields["text"].strip():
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
    except (PermissionError, ValueError, OcrError):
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
    staging: Optional[Path] = None
    staged_names: List[str] = []
    if extract_figures:
        if assets_dir is None:
            raise ValueError("assets_dir is required when extract_figures is enabled")
        figure_result, staging, staged_names = _extract_pdf_figures_staged(
            source, rights_manifest=rights_path, assets_dir=assets_dir,
            ocr_word_boxes_by_page=ocr_word_boxes_by_page)
        try:
            if figure_result["rights_manifest_sha256"] != rights_manifest_digest:
                raise RuntimeError("rights manifest changed between text and figure extraction; output was not written")
            if figure_result["source_sha256"] != digest:
                raise RuntimeError("source PDF changed between text and figure extraction; output was not written")
        except BaseException:
            shutil.rmtree(str(staging), ignore_errors=True)
            raise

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
        "extractor_versions": _extractor_versions(),
        "coordinate_frame": COORDINATE_FRAME,
        "ocr": {
            "requested": ocr,
            "engine": "Tesseract" if ocr else None,
            "language": ocr_language if ocr else None,
            "scope": ("disabled" if not ocr else "all_pages" if ocr_pages == "all"
                      else "pages_without_native_text_or_sparse_scan_layer"),
            "page_selection": ocr_pages if ocr else None,
            "scan_detection_settings": {
                "min_native_chars": ocr_min_native_chars,
                "min_image_coverage": ocr_min_image_coverage,
                "status": "provisional_heuristic_not_calibrated",
            } if ocr else None,
            "quality_settings": {
                "osd_min_confidence": ocr_osd_min_confidence,
                "min_mean_confidence": ocr_quality_min_mean_confidence,
                "status": "provisional_threshold_not_calibrated",
            } if ocr else None,
            "known_limitations": [OCR_ORIENTATION_LIMITATION] if ocr else [],
            "render_dpi": 72 * OCR_RENDER_ZOOM if ocr else None,
            "word_boxes": "pdf_page_unrotated_points_top_left_origin" if ocr else None,
            "caption_linking": (
                "not_run" if not extract_figures else
                "native_text_and_ocr_line_geometry_candidates" if ocr else
                "native_text_geometry_candidates"),
        },
        "page_count": len(pages),
        "text_page_count": sum(1 for page in pages if page["text"].strip()),
        "pages": pages,
        "figures": figure_result,
        "publication_status": "local_derived_artifact_not_published",
    }
    # Assets and the JSON that describes them are committed together: if the JSON
    # cannot be written, the assets this run added are removed again (audit F-17).
    created: List[Path] = []
    if staging is not None:
        created = _commit_staged_assets(staging, Path(figure_result["assets_dir"]), staged_names)
    try:
        _atomic_json(result, destination)
    except BaseException:
        _remove_files(created)
        raise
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
    parser.add_argument("--ocr-pages", choices=OCR_PAGE_SELECTIONS, default="auto",
                        help="auto: OCR pages the scan heuristic selects; all: OCR every page")
    parser.add_argument("--ocr-min-native-chars", type=int, default=OCR_MIN_NATIVE_CHARS,
                        help="scan heuristic: native characters below which a page may be a scan")
    parser.add_argument("--ocr-min-image-coverage", type=float, default=OCR_MIN_IMAGE_COVERAGE,
                        help="scan heuristic: page share covered by images (0..1)")
    parser.add_argument("--ocr-osd-min-confidence", type=float, default=OCR_OSD_MIN_CONFIDENCE,
                        help="minimum Tesseract OSD confidence before re-orienting a page; "
                             "sideways pages with little text can fall below it")
    parser.add_argument("--ocr-quality-min-mean-confidence", type=float,
                        default=OCR_QUALITY_MIN_MEAN_CONFIDENCE,
                        help="mean OCR confidence below which a page is flagged for review")
    return parser


def main(argv: Optional[List[str]] = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        result = extract_pdf_pages(args.pdf, rights_manifest=args.rights_manifest,
                                   output=args.output, max_chars_per_page=args.max_chars_per_page,
                                   ocr=args.ocr, ocr_language=args.ocr_language,
                                   extract_figures=args.extract_figures, assets_dir=args.assets_dir,
                                   ocr_pages=args.ocr_pages,
                                   ocr_min_native_chars=args.ocr_min_native_chars,
                                   ocr_min_image_coverage=args.ocr_min_image_coverage,
                                   ocr_osd_min_confidence=args.ocr_osd_min_confidence,
                                   ocr_quality_min_mean_confidence=args.ocr_quality_min_mean_confidence)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0
    except (OSError, ValueError, PermissionError, RuntimeError) as exc:
        print("ERROR: " + str(exc), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())