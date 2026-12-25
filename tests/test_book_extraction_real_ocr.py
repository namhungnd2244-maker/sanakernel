"""End-to-end OCR tests that run the real Tesseract binary on synthetic pages.

PDF page -> Tesseract TSV -> word boxes -> figure detection -> caption candidates
-> JSON. No real books are used: every page is generated here from invented text.

These tests skip when Tesseract, its language data or a Unicode TTF font is not
available, so the ordinary test matrix stays deterministic. The dedicated CI job
sets SANA_REQUIRE_REAL_OCR=1, which turns every such skip into a failure.
"""
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

from sana_kernel import book_extraction

fitz = book_extraction.fitz
REQUIRED = os.environ.get("SANA_REQUIRE_REAL_OCR") == "1"
FONT_CANDIDATES = [
    os.environ.get("SANA_OCR_TEST_FONT", ""),
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/dejavu/DejaVuSans.ttf",
    "/Library/Fonts/Arial Unicode.ttf",
    "C:\\Windows\\Fonts\\arial.ttf",
]


def _font():
    return next((path for path in FONT_CANDIDATES if path and Path(path).is_file()), None)


def _languages():
    executable = shutil.which("tesseract")
    if not executable:
        return set()
    try:
        listed = subprocess.run([executable, "--list-langs"], check=True,
                                capture_output=True, text=True, timeout=30)
    except (OSError, subprocess.SubprocessError):
        return set()
    return {line.strip() for line in (listed.stdout + listed.stderr).splitlines()[1:] if line.strip()}


def _missing(languages=("eng",)):
    if fitz is None:
        return "PyMuPDF optional extra is not installed"
    if not shutil.which("tesseract"):
        return "Tesseract is not installed"
    absent = [lang for lang in languages if lang not in _languages()]
    if absent:
        return "Tesseract language data missing: " + ", ".join(absent)
    if not _font():
        return "no Unicode TTF font found for synthetic pages"
    return None


def rights_row(digest):
    return {
        "sha256": digest, "rights_status": "authorized_internal",
        "rights_evidence_id": "TEST-SYNTHETIC-OCR", "rights_basis": "synthetic_test_page",
        "evidence_uri": "https://rights.example.test/synthetic-ocr", "evidence_sha256": "e" * 64, "permitted_actions": ["internal_extraction"],
        "verified_at": "2026-12-25T00:00:00Z", "verified_by": "automated-test-fixture",
    }


class RealTesseractEndToEndTests(unittest.TestCase):
    def require(self, *languages):
        reason = _missing(languages or ("eng",))
        if reason:
            if REQUIRED:
                self.fail("real-OCR job requires: " + reason)
            self.skipTest(reason)

    def page(self, document, width=595, height=842):
        page = document.new_page(width=width, height=height)
        page.insert_font(fontname="tf", fontfile=_font())
        return page

    def text(self, page, point, value, size=12, rotate=0):
        page.insert_text(point, value, fontname="tf", fontsize=size, rotate=rotate)

    @staticmethod
    def gray(width, height, level):
        pixmap = fitz.Pixmap(fitz.csRGB, fitz.IRect(0, 0, width, height), False)
        pixmap.clear_with(level)
        return pixmap.tobytes("png")

    @staticmethod
    def rasterize(document):
        """Turn every page into a full-page scan, as a scanner would."""
        scanned = fitz.open()
        for page in document:
            image = page.get_pixmap(dpi=300, alpha=False).tobytes("png")
            target = scanned.new_page(width=page.rect.width, height=page.rect.height)
            target.insert_image(target.rect, stream=image)
        return scanned

    def extract(self, root, document, language="eng"):
        source = root / "synthetic.pdf"
        document.save(source)
        document.close()
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        manifest = root / "rights.json"
        manifest.write_text(json.dumps({"books": [rights_row(digest)]}), encoding="utf-8")
        output = root / "derived.json"
        book_extraction.extract_pdf_pages(
            source, rights_manifest=manifest, output=output, ocr=True,
            ocr_language=language, extract_figures=True, assets_dir=root / "assets")
        return json.loads(output.read_text(encoding="utf-8"))

    def test_quoted_words_leave_no_tsv_debris_in_text(self):
        self.require("eng")
        with tempfile.TemporaryDirectory() as temporary:
            source = fitz.open()
            page = self.page(source)
            self.text(page, (72, 100), 'The "sail sign" is a normal thymus finding in infants.')
            data = self.extract(Path(temporary), self.rasterize(source))
            page_record = data["pages"][0]
            self.assertNotIn("\t", page_record["text"])
            for word in ("sail", "sign", "thymus", "infants"):
                self.assertIn(word, page_record["text"])
            self.assertEqual(len(page_record["ocr_word_boxes"]), page_record["ocr_stored_word_count"])
            self.assertTrue(all("\t" not in box["text"] for box in page_record["ocr_word_boxes"]))

    def test_vietnamese_caption_text_is_retained(self):
        self.require("vie", "eng")
        with tempfile.TemporaryDirectory() as temporary:
            source = fitz.open()
            page = self.page(source)
            self.text(page, (72, 100), "Hình 3.2. Viêm ruột thừa ở trẻ em.", size=14)
            data = self.extract(Path(temporary), self.rasterize(source), language="vie+eng")
            text = data["pages"][0]["text"]
            self.assertIn("Hình 3.2", text)
            self.assertIn("ruột thừa", text)

    def test_word_boxes_align_with_text_layer_for_all_page_rotations(self):
        self.require("eng")
        for rotation in (0, 90, 180, 270):
            with self.subTest(rotation=rotation):
                document = fitz.open()
                page = self.page(document, 420, 420)
                # Content is stored rotated so that /Rotate shows it upright, as in scans.
                self.text(page, (150, 150), "ALPHA", size=26, rotate=rotation)
                self.text(page, (260, 300), "OMEGA", size=26, rotate=rotation)
                page.set_rotation(rotation)
                reopened = fitz.open("pdf", document.tobytes())
                document.close()
                try:
                    target = reopened[0]
                    result = book_extraction._ocr_page(target, language="eng", max_chars=1000)
                    for word in ("ALPHA", "OMEGA"):
                        truth = target.search_for(word)[0]
                        boxes = [box["bbox_points"] for box in result["ocr_word_boxes"]
                                 if box["text"].upper() == word]
                        self.assertTrue(boxes, (word, result["text"]))
                        box = boxes[0]
                        error = (((truth.x0 + truth.x1) - (box[0] + box[2])) ** 2 +
                                 ((truth.y0 + truth.y1) - (box[1] + box[3])) ** 2) ** 0.5 / 2
                        self.assertLess(error, 3.0, (word, list(truth), box))
                finally:
                    reopened.close()

    def test_upside_down_or_sideways_display_is_reoriented(self):
        """No /Rotate fix-up: the page displays sideways or upside down (audit F-07)."""
        self.require("eng")
        lines = ["The thymus is normal in this child", "Frontal chest radiograph shows",
                 "no consolidation or pleural effusion"]
        starts = {90: lambda i: (120 + i * 34, 390), 180: lambda i: (390, 140 + i * 34),
                  270: lambda i: (300 - i * 34, 30)}
        for rotation in (90, 180, 270):
            with self.subTest(content_rotation=rotation):
                document = fitz.open()
                page = self.page(document, 420, 420)
                for index, line in enumerate(lines):
                    self.text(page, starts[rotation](index), line, size=15, rotate=rotation)
                reopened = fitz.open("pdf", document.tobytes())
                document.close()
                try:
                    target = reopened[0]
                    result = book_extraction._ocr_page(target, language="eng", max_chars=10000)
                    orientation = result["ocr_orientation"]
                    if (sys.platform == "win32" and rotation == 90
                            and orientation.get("osd_confidence", 0) < orientation["min_osd_confidence"]):
                        # Known gap accepted by Owner_A (N-10): Tesseract 5.5.3 on Windows is just
                        # under the threshold here. The page must still say so, for a person to check.
                        self.assertEqual((orientation["osd_rotate_degrees"], orientation["applied_rotation_degrees"]),
                                         (90, 0), orientation)
                        continue
                    # insert_text(rotate=r) turns text by r; OSD asks for the same turn back.
                    self.assertEqual(result["ocr_orientation"]["applied_rotation_degrees"], rotation,
                                     result["ocr_orientation"])
                    self.assertIn("thymus", result["text"])
                    self.assertEqual(result["ocr_quality"], "ok")
                    truth = target.search_for("thymus")[0]
                    box = [b["bbox_points"] for b in result["ocr_word_boxes"] if b["text"] == "thymus"][0]
                    error = (((truth.x0 + truth.x1) - (box[0] + box[2])) ** 2 +
                             ((truth.y0 + truth.y1) - (box[1] + box[3])) ** 2) ** 0.5 / 2
                    self.assertLess(error, 3.0, (list(truth), box))
                finally:
                    reopened.close()

    def test_separate_figure_and_pixel_caption_end_to_end(self):
        self.require("eng")
        with tempfile.TemporaryDirectory() as temporary:
            strip = fitz.open()
            strip_page = self.page(strip, 300, 30)
            self.text(strip_page, (4, 20), "Figure 4.2. Intussusception, target sign.")
            caption_png = strip_page.get_pixmap(dpi=300, alpha=False).tobytes("png")
            strip.close()
            document = fitz.open()
            page = document.new_page(width=595, height=842)
            page.insert_image(fitz.Rect(150, 100, 445, 330), stream=self.gray(80, 60, 70))
            page.insert_image(fitz.Rect(150, 340, 450, 370), stream=caption_png)
            data = self.extract(Path(temporary), document)
            figures = data["figures"]["figures"]
            main = [f for f in figures if f["bbox_points"][1] < 200][0]
            top = main["caption_candidates"][0]
            self.assertIn("Figure 4.2", top["text"])
            self.assertEqual(top["candidate_source"], "tesseract_ocr_line")
            self.assertTrue(top["caption_pattern_match"])
            self.assertEqual(top["association"], "ranked_heuristic_candidate_not_verified")
            self.assertEqual(main["caption_status"], "candidate_only_requires_human_verification")

    def test_full_page_scan_is_not_reported_as_a_figure(self):
        self.require("eng")
        with tempfile.TemporaryDirectory() as temporary:
            source = fitz.open()
            page = self.page(source)
            page.insert_image(fitz.Rect(150, 100, 445, 330), stream=self.gray(80, 60, 70))
            self.text(page, (150, 350), "Figure 3.1. Frontal chest radiograph of a child.")
            data = self.extract(Path(temporary), self.rasterize(source))
            figures = data["figures"]
            self.assertEqual(figures["figure_count"], 0)
            self.assertEqual(figures["full_page_scan_count"], 1)
            self.assertEqual(figures["full_page_scans"][0]["caption_association"],
                             "not_applicable_requires_layout_segmentation")
            page_record = data["pages"][0]
            self.assertEqual(page_record["content_method"], "tesseract_ocr")
            self.assertEqual(page_record["extraction_status"], "text_found")
            self.assertIn("Figure 3.1", page_record["text"])


if __name__ == "__main__":
    unittest.main()
