import contextlib
import hashlib
import json
import os
from pathlib import Path
import tempfile
import io
from unittest.mock import patch
import unittest

from sana_kernel import book_extraction



def rights_row(digest, status="authorized_internal"):
    return {
        "sha256": digest,
        "rights_status": status,
        "rights_evidence_id": "TEST-RIGHTS-001",
        "rights_basis": "test_fixture_permission",
        "evidence_uri": "https://rights.example.test/evidence/001",
        "evidence_sha256": "e" * 64,
        "permitted_actions": ["internal_extraction"],
        "verified_at": "2026-12-25T00:00:00Z",
        "verified_by": "automated-test-fixture",
    }


OSD_NOT_DETERMINED = book_extraction.subprocess.CompletedProcess(
    ["tesseract", "--psm", "0"], 1, stdout="", stderr="Too few characters. Skipping this page")


class BookExtractionTests(unittest.TestCase):
    def test_rights_record_requires_exact_hash_and_approved_status(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            digest = hashlib.sha256(b"book").hexdigest()
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [
                rights_row(digest),
                {"sha256": "a" * 64, "rights_status": "unknown"},
                {"sha256": "short", "rights_status": "public_domain"},
            ]}), encoding="utf-8")
            record = book_extraction.load_rights_record(manifest, digest)
            self.assertEqual(record["rights_status"], "authorized_internal")
            with self.assertRaises(PermissionError):
                book_extraction.load_rights_record(manifest, "a" * 64)

    @unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
    def test_ocr_parses_tesseract_tsv_word_rows_and_confidence(self):
        document = book_extraction.fitz.open()
        try:
            page = document.new_page()
            tsv = "level\tpage_num\tblock_num\tpar_num\tline_num\tword_num\tleft\ttop\twidth\theight\tconf\ttext\n"
            tsv += "5\t1\t1\t1\t1\t1\t10\t10\t30\t12\t92.5\tPediatric\n"
            tsv += "5\t1\t1\t1\t1\t2\t45\t10\t25\t12\t88.5\tchest\n"
            completed = [
                book_extraction.subprocess.CompletedProcess(["tesseract", "--version"], 0,
                    stdout="tesseract 5.4.0\n", stderr=""),
                OSD_NOT_DETERMINED,
                book_extraction.subprocess.CompletedProcess(["tesseract", "page.png"], 0,
                    stdout=tsv, stderr=""),
            ]
            with patch.object(book_extraction.shutil, "which", return_value="tesseract"):
                with patch.object(book_extraction.subprocess, "run", side_effect=completed):
                    result = book_extraction._ocr_page(page, language="vie+eng", max_chars=1000)
            self.assertEqual(result["text"], "Pediatric chest")
            self.assertEqual(result["ocr_word_count"], 2)
            self.assertEqual(result["ocr_mean_confidence"], 90.5)
        finally:
            document.close()

    def test_rights_record_rejects_duplicate_source_hash_records(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            digest = hashlib.sha256(b"same source").hexdigest()
            row = rights_row(digest)
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [row, dict(row)]}), encoding="utf-8")
            with self.assertRaisesRegex(PermissionError, "exactly one record"):
                book_extraction.load_rights_record(manifest, digest)

    def test_rights_record_rejects_non_iso_timestamp(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            digest = hashlib.sha256(b"source").hexdigest()
            row = rights_row(digest)
            row["verified_at"] = "yesterday"
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [row]}), encoding="utf-8")
            with self.assertRaisesRegex(PermissionError, "ISO-8601"):
                book_extraction.load_rights_record(manifest, digest)

    def test_rights_record_rejects_timezone_naive_timestamp(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            digest = hashlib.sha256(b"naive timestamp").hexdigest()
            row = rights_row(digest)
            row["verified_at"] = "2026-12-25T00:00:00"
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [row]}), encoding="utf-8")
            with self.assertRaisesRegex(PermissionError, "ISO-8601"):
                book_extraction.load_rights_record(manifest, digest)

    def test_ocr_fails_closed_when_tesseract_is_missing(self):
        if book_extraction.fitz is None:
            self.skipTest("PyMuPDF optional extra is not installed")
        document = book_extraction.fitz.open()
        try:
            page = document.new_page()
            with patch.object(book_extraction.shutil, "which", return_value=None):
                with self.assertRaisesRegex(RuntimeError, "Tesseract is not installed"):
                    book_extraction._ocr_page(page, language="eng", max_chars=1000)
        finally:
            document.close()

    def test_rights_gate_blocks_unapproved_source_before_writing_output(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source = root / "book.pdf"
            source.write_bytes(b"%PDF-1.4\n")
            manifest = root / "rights.json"
            manifest.write_text('{"books":[]}', encoding="utf-8")
            output = root / "derived.json"
            if book_extraction.fitz is None:
                self.skipTest("PyMuPDF optional extra is not installed in base CI")
            with self.assertRaises(PermissionError):
                book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=output)
            self.assertFalse(output.exists())

    @unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
    def test_ocr_runs_for_scanned_page_and_keeps_original_page_number(self):
        if book_extraction.fitz is None:
            self.skipTest("PyMuPDF optional extra is not installed")
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source = root / "scan.pdf"
            document = book_extraction.fitz.open()
            document.new_page()
            document.save(source)
            document.close()
            digest = hashlib.sha256(source.read_bytes()).hexdigest()
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [
                rights_row(digest)
            ]}), encoding="utf-8")
            output = root / "derived.json"
            mocked_ocr = {
                "text": "scanned page text", "character_count": 17,
                "stored_character_count": 17, "truncated": False,
                "ocr_status": "ocr_text_found", "ocr_word_count": 3,
                "ocr_mean_confidence": 91.2, "ocr_engine": "tesseract test",
                "ocr_language": "vie+eng",
            }
            with patch.object(book_extraction, "_ocr_page", return_value=mocked_ocr) as mocked:
                book_extraction.extract_pdf_pages(
                    source, rights_manifest=manifest, output=output,
                    ocr=True, ocr_language="vie+eng")
            data = json.loads(output.read_text(encoding="utf-8"))
            self.assertEqual(mocked.call_count, 1)
            self.assertEqual(data["pages"][0]["page_number"], 1)
            self.assertEqual(data["pages"][0]["content_method"], "tesseract_ocr")
            self.assertEqual(data["pages"][0]["ocr_mean_confidence"], 91.2)
            self.assertEqual(data["ocr"]["language"], "vie+eng")


    def test_extracts_embedded_figure_with_original_page_and_caption_candidate(self):
        if book_extraction.fitz is None:
            self.skipTest("PyMuPDF optional extra is not installed")
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source = root / "illustrated.pdf"
            pixmap = book_extraction.fitz.Pixmap(book_extraction.fitz.csRGB, book_extraction.fitz.IRect(0, 0, 40, 30), False)
            pixmap.clear_with(255)
            image_bytes = pixmap.tobytes("png")
            document = book_extraction.fitz.open()
            document.new_page()
            page = document.new_page()
            page.insert_image(book_extraction.fitz.Rect(72, 72, 172, 147),
                              stream=image_bytes)
            page.insert_text((72, 165), "Figure 2. Example pediatric chest image")
            document.save(source)
            document.close()
            digest = hashlib.sha256(source.read_bytes()).hexdigest()
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [
                rights_row(digest)
            ]}), encoding="utf-8")
            assets = root / "assets"
            result = book_extraction.extract_pdf_figures(
                source, rights_manifest=manifest, assets_dir=assets)
            self.assertEqual(result["figure_count"], 1)
            figure = result["figures"][0]
            self.assertEqual(figure["page_number"], 2)
            self.assertEqual(figure["page_index_zero_based"], 1)
            self.assertEqual(figure["caption_status"],
                             "candidate_only_requires_human_verification")
            self.assertTrue(any("Figure 2" in item["text"]
                                for item in figure["caption_candidates"]))
            self.assertTrue((assets / figure["asset_file"]).is_file())

    @unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
    def test_extracts_vector_only_diagram_as_page_region_candidate(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source = root / "vector.pdf"
            document = book_extraction.fitz.open()
            page = document.new_page(width=500, height=400)
            shape = page.new_shape()
            shape.draw_rect(book_extraction.fitz.Rect(60, 70, 140, 125))
            shape.draw_rect(book_extraction.fitz.Rect(190, 70, 270, 125))
            shape.draw_rect(book_extraction.fitz.Rect(320, 70, 400, 125))
            shape.draw_line((140, 98), (190, 98))
            shape.draw_line((270, 98), (320, 98))
            shape.finish(color=(0, 0, 0), width=1.5)
            shape.commit()
            page.insert_text((65, 160), "Figure 3. Vector pathway diagram")
            document.save(source)
            document.close()
            digest = hashlib.sha256(source.read_bytes()).hexdigest()
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [
                rights_row(digest)
            ]}), encoding="utf-8")
            result = book_extraction.extract_pdf_figures(
                source, rights_manifest=manifest, assets_dir=root / "assets")
            vector = [item for item in result["figures"]
                      if item.get("figure_kind") == "vector_region_candidate"]
            self.assertGreaterEqual(len(vector), 1)
            candidate = vector[0]
            self.assertEqual(candidate["page_number"], 1)
            self.assertEqual(candidate["caption_status"],
                             "candidate_only_requires_human_verification")
            self.assertTrue(any("Figure 3" in item["text"]
                                for item in candidate["caption_candidates"]))
            self.assertTrue((root / "assets" / candidate["asset_file"]).is_file())

    @unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
    def test_extracts_pages_with_source_hash_and_page_numbers(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source = root / "book.pdf"
            document = book_extraction.fitz.open()
            page = document.new_page()
            page.insert_text((72, 72), "Pediatric radiology test fixture")
            document.save(source)
            document.close()
            digest = hashlib.sha256(source.read_bytes()).hexdigest()
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [
                rights_row(digest)
            ]}), encoding="utf-8")
            output = root / "derived.json"
            result = book_extraction.extract_pdf_pages(
                source, rights_manifest=manifest, output=output)
            data = json.loads(output.read_text(encoding="utf-8"))
            self.assertEqual(result["status"], "EXTRACTED")
            self.assertEqual(data["pages"][0]["page_number"], 1)
            self.assertIn("Pediatric radiology", data["pages"][0]["text"])
            self.assertEqual(data["source"]["sha256"], digest)
            self.assertEqual(data["source"]["rights_evidence"]["rights_evidence_id"], "TEST-RIGHTS-001")
            self.assertEqual(data["source"]["rights_evidence"]["evidence_sha256"], "e" * 64)
            self.assertEqual(data["source"]["rights_manifest_sha256"],
                             hashlib.sha256(manifest.read_bytes()).hexdigest())
            self.assertEqual(data["publication_status"], "local_derived_artifact_not_published")


    @unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
    def test_caption_ranking_accepts_narrow_centered_caption_below_figure(self):
        document = book_extraction.fitz.open()
        try:
            page = document.new_page(width=500, height=500)
            image_rect = book_extraction.fitz.Rect(100, 100, 400, 300)
            page.insert_text((205, 322), "Figure 4. Narrow centered caption")
            page.insert_text((20, 80), "Running header unrelated to figure")
            candidates = book_extraction._caption_candidates(page, image_rect)
            self.assertTrue(candidates)
            self.assertIn("Figure 4", candidates[0]["text"])
            self.assertTrue(candidates[0]["caption_pattern_match"])
            self.assertEqual(candidates[0]["relation"], "below")
            self.assertEqual(candidates[0]["association"],
                             "ranked_heuristic_candidate_not_verified")
        finally:
            document.close()

    @unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
    def test_vector_candidate_filter_rejects_page_border_decoration(self):
        document = book_extraction.fitz.open()
        try:
            page = document.new_page(width=500, height=500)
            shape = page.new_shape()
            shape.draw_rect(book_extraction.fitz.Rect(5, 5, 495, 495))
            shape.finish(color=(0, 0, 0), width=1)
            shape.commit()
            self.assertEqual(book_extraction._vector_region_candidates(page), [])
        finally:
            document.close()


    @unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
    def test_ocr_tsv_retains_word_boxes_in_pdf_point_coordinates(self):
        document = book_extraction.fitz.open()
        try:
            page = document.new_page(width=200, height=100)
            page.set_rotation(90)
            tsv = "level\tpage_num\tblock_num\tpar_num\tline_num\tword_num\tleft\ttop\twidth\theight\tconf\ttext\n"
            tsv += "5\t1\t2\t3\t4\t1\t20\t40\t60\t24\t90\tFigure\n"
            completed = [
                book_extraction.subprocess.CompletedProcess(["tesseract", "--version"], 0,
                    stdout="tesseract 5.4.0\n", stderr=""),
                OSD_NOT_DETERMINED,
                book_extraction.subprocess.CompletedProcess(["tesseract", "page.png"], 0,
                    stdout=tsv, stderr=""),
            ]
            with patch.object(book_extraction.shutil, "which", return_value="tesseract"):
                with patch.object(book_extraction.subprocess, "run", side_effect=completed):
                    result = book_extraction._ocr_page(page, language="eng", max_chars=1000)
            self.assertEqual(result["ocr_word_boxes"][0]["bbox_points"], [20.0, 60.0, 32.0, 90.0])
            self.assertEqual(result["ocr_word_boxes"][0]["page_rotation_degrees"], 90)
            self.assertEqual(result["ocr_word_boxes"][0]["block_num"], 2)
            self.assertEqual(result["ocr_word_boxes"][0]["paragraph_num"], 3)
            self.assertEqual(result["ocr_word_boxes"][0]["line_num"], 4)
            self.assertEqual(result["ocr_word_boxes"][0]["coordinate_space"],
                             "pdf_page_unrotated_points_top_left_origin")
        finally:
            document.close()

    @unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
    def test_scanned_ocr_line_can_be_linked_as_unverified_caption_candidate(self):
        document = book_extraction.fitz.open()
        try:
            page = document.new_page(width=500, height=500)
            image_rect = book_extraction.fitz.Rect(100, 100, 400, 300)
            words = [
                {"text": "Figure", "bbox_points": [205, 310, 240, 322],
                 "confidence": 94.0, "block_num": 1, "paragraph_num": 1,
                 "line_num": 2, "word_num": 1},
                {"text": "7.", "bbox_points": [243, 310, 255, 322],
                 "confidence": 90.0, "block_num": 1, "paragraph_num": 1,
                 "line_num": 2, "word_num": 2},
                {"text": "Pediatric", "bbox_points": [260, 310, 315, 322],
                 "confidence": 88.0, "block_num": 1, "paragraph_num": 1,
                 "line_num": 2, "word_num": 3},
            ]
            candidates = book_extraction._caption_candidates(page, image_rect, words)
            self.assertTrue(candidates)
            self.assertEqual(candidates[0]["text"], "Figure 7. Pediatric")
            self.assertEqual(candidates[0]["candidate_source"], "tesseract_ocr_line")
            self.assertEqual(candidates[0]["ocr_mean_confidence"], 90.67)
            self.assertEqual(candidates[0]["association"],
                             "ranked_heuristic_candidate_not_verified")
        finally:
            document.close()


    @unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
    def test_sparse_native_text_over_full_page_scan_still_requests_ocr(self):
        document = book_extraction.fitz.open()
        try:
            page = document.new_page(width=300, height=400)
            pix = book_extraction.fitz.Pixmap(
                book_extraction.fitz.csRGB, book_extraction.fitz.IRect(0, 0, 300, 400), False)
            pix.clear_with(255)
            page.insert_image(page.rect, stream=pix.tobytes("png"))
            page.insert_text((20, 25), "Scanned book")
            self.assertTrue(book_extraction._page_needs_ocr(page, page.get_text("text")))
        finally:
            document.close()


TSV_HEADER = ("level\tpage_num\tblock_num\tpar_num\tline_num\tword_num\t"
              "left\ttop\twidth\theight\tconf\ttext\n")


def tsv_row(index, text, conf="90", line=1, block="1"):
    return "5\t1\t%s\t1\t%s\t%s\t%d\t10\t30\t12\t%s\t%s\n" % (
        block, line, index, 10 + index * 40, conf, text)


@unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
class AuditFixRegressionTests(unittest.TestCase):
    """Regression tests for audit findings F-01..F-06, F-13, F-14 (PR #17 audit)."""

    def _ocr(self, tsv, max_chars=10000):
        document = book_extraction.fitz.open()
        try:
            page = document.new_page(width=600, height=300)
            completed = [
                book_extraction.subprocess.CompletedProcess([], 0, stdout="tesseract 5.3.4\n", stderr=""),
                OSD_NOT_DETERMINED,
                book_extraction.subprocess.CompletedProcess([], 0, stdout=tsv, stderr=""),
            ]
            with patch.object(book_extraction.shutil, "which", return_value="tesseract"):
                with patch.object(book_extraction.subprocess, "run", side_effect=completed):
                    return book_extraction._ocr_page(page, language="eng", max_chars=max_chars)
        finally:
            document.close()

    def _write_pdf(self, root, name, build):
        source = root / name
        document = book_extraction.fitz.open()
        build(document)
        document.save(source)
        document.close()
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        return source, digest

    # F-01: a double quote must not switch the TSV reader into CSV quoting mode.
    def test_f01_tsv_words_with_double_quotes_are_kept(self):
        tsv = TSV_HEADER + tsv_row(1, "The") + tsv_row(2, '"sail') + tsv_row(3, 'sign"')
        tsv += "".join(tsv_row(i, "w%d" % i, line=2) for i in range(4, 12))
        result = self._ocr(tsv)
        self.assertEqual(result["ocr_word_count"], 11)
        self.assertEqual(len(result["ocr_word_boxes"]), 11)
        self.assertNotIn("\t", result["text"])
        self.assertTrue(result["text"].startswith('The "sail sign" w4'))

    def test_f01_tsv_rows_with_wrong_column_count_are_rejected(self):
        tsv = TSV_HEADER + tsv_row(1, "good") + "5\t1\t1\t1\t1\t2\t50\t10\t30\t12\t90\textra\tcolumn\n"
        tsv += "5\t1\t1\t1\t1\t3\t90\t10\n"
        result = self._ocr(tsv)
        self.assertEqual(result["text"], "good")
        self.assertEqual(result["ocr_word_count"], 1)

    # F-14: one malformed identifier rejects that row, not the whole document.
    def test_f14_malformed_tsv_ids_reject_row_only(self):
        tsv = TSV_HEADER + tsv_row(1, "bad", block="B") + tsv_row(2, "kept")
        result = self._ocr(tsv)
        self.assertEqual(result["text"], "kept")

    # F-13: confidences must be finite and within 0..100.
    def test_f13_non_finite_and_out_of_range_confidence_rejected(self):
        tsv = TSV_HEADER + tsv_row(1, "nan", conf="nan") + tsv_row(2, "inf", conf="inf")
        tsv += tsv_row(3, "big", conf="250") + tsv_row(4, "ok", conf="80")
        result = self._ocr(tsv)
        self.assertEqual(result["text"], "ok")
        self.assertEqual(result["ocr_mean_confidence"], 80.0)

    def test_f13_derived_json_refuses_nan(self):
        with tempfile.TemporaryDirectory() as temporary:
            with self.assertRaises(ValueError):
                book_extraction._atomic_json({"x": float("nan")}, Path(temporary) / "out.json")
            self.assertFalse((Path(temporary) / "out.json").exists())

    # F-06: stored OCR text, stored word boxes and counts must agree.
    def test_f06_truncation_keeps_boxes_for_stored_words_only(self):
        tsv = TSV_HEADER + "".join(tsv_row(i, "word%02d" % i) for i in range(1, 21))
        result = self._ocr(tsv, max_chars=30)
        self.assertTrue(result["truncated"])
        self.assertEqual(result["text"], "word01 word02 word03 word04")
        self.assertEqual([box["text"] for box in result["ocr_word_boxes"]],
                         ["word01", "word02", "word03", "word04"])
        self.assertEqual(result["ocr_word_count"], 20)
        self.assertEqual(result["ocr_stored_word_count"], 4)
        self.assertEqual(result["stored_character_count"], len(result["text"]))

    # F-04: the caption label must open the block and carry a figure number.
    def test_f04_running_text_with_image_words_is_not_a_caption_label(self):
        for text in ("Chẩn đoán hình ảnh giúp phát hiện sớm bệnh lý.",
                     "The image quality depends on patient motion.",
                     "Body paragraph that continues after the figure.",
                     "As shown in Figure 3, the thymus is normal.",
                     "Image mild artefact from motion."):
            self.assertFalse(book_extraction._is_caption_label(text), text)
        for text in ("Figure 3.1. Frontal chest radiograph", "Fig. 9", "FIG 2 Axial CT",
                     "Hình 3.2. Viêm ruột thừa", "Ảnh 4: siêu âm", "Plate IV. Skull",
                     "Figures 3 and 4", "Image 12a"):
            self.assertTrue(book_extraction._is_caption_label(text), text)

    def test_f04_caption_above_outranks_body_text_below(self):
        document = book_extraction.fitz.open()
        try:
            page = document.new_page(width=595, height=842)
            page.insert_text((150, 92), "Figure 8. Caption above (belongs to this figure).")
            page.insert_text((150, 348), "Body paragraph that continues after the figure.")
            candidates = book_extraction._caption_candidates(page, book_extraction.fitz.Rect(150, 100, 445, 330))
            self.assertIn("Figure 8", candidates[0]["text"])
            self.assertFalse([c for c in candidates if c["text"].startswith("Body")][0]["caption_pattern_match"])
        finally:
            document.close()

    # F-02: a page-sized scan image is not a figure and gets no caption association.
    def test_f02_full_page_scan_is_reported_as_page_scan_not_figure(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)

            def build(document):
                page = document.new_page(width=300, height=400)
                pix = book_extraction.fitz.Pixmap(book_extraction.fitz.csRGB,
                                                  book_extraction.fitz.IRect(0, 0, 30, 40), False)
                pix.clear_with(200)
                page.insert_image(page.rect, stream=pix.tobytes("png"))
                small = book_extraction.fitz.Pixmap(book_extraction.fitz.csRGB,
                                                    book_extraction.fitz.IRect(0, 0, 20, 20), False)
                small.clear_with(50)
                second = document.new_page(width=300, height=400)
                second.insert_image(book_extraction.fitz.Rect(50, 50, 150, 150), stream=small.tobytes("png"))
            source, digest = self._write_pdf(root, "scan.pdf", build)
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [rights_row(digest)]}), encoding="utf-8")
            result = book_extraction.extract_pdf_figures(source, rights_manifest=manifest,
                                                         assets_dir=root / "assets")
            self.assertEqual(result["figure_count"], 1)
            self.assertEqual(result["figures"][0]["page_number"], 2)
            scans = result["full_page_scans"]
            self.assertEqual(len(scans), 1)
            self.assertEqual(scans[0]["page_number"], 1)
            self.assertEqual(scans[0]["figure_kind"], "full_page_scan")
            self.assertEqual(scans[0]["caption_association"],
                             "not_applicable_requires_layout_segmentation")
            self.assertEqual(scans[0]["source_sha256"], digest)
            self.assertNotIn("asset_file", scans[0])
            images = [p for p in (root / "assets").iterdir() if not p.name.endswith(".provenance.json")]
            self.assertEqual(len(images), 1)

    # F-03: text and figure passes must describe the same source bytes.
    def test_f03_source_swapped_between_text_and_figure_pass_is_rejected(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source, digest = self._write_pdf(
                root, "book.pdf", lambda d: d.new_page().insert_text((72, 72), "Original book"))
            other, other_digest = self._write_pdf(
                root, "other.pdf", lambda d: d.new_page().insert_text((72, 72), "Different book"))
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [rights_row(digest), rights_row(other_digest)]}),
                                encoding="utf-8")
            real = book_extraction._extract_pdf_figures_staged

            def swapping(path, **kwargs):
                Path(path).write_bytes(other.read_bytes())
                return real(path, **kwargs)
            output = root / "derived.json"
            with patch.object(book_extraction, "_extract_pdf_figures_staged", side_effect=swapping):
                with self.assertRaisesRegex(RuntimeError, "source PDF changed between text and figure"):
                    book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=output,
                                                      extract_figures=True, assets_dir=root / "assets")
            self.assertFalse(output.exists())
            self.assertFalse((root / "assets").exists() and any((root / "assets").iterdir()))
            self.assertEqual([p.name for p in root.iterdir() if "staging" in p.name], [])

    # F-05: page status fields must agree after OCR, and native text must not be lost.
    def _sparse_scan_pdf(self, root):
        def build(document):
            page = document.new_page(width=300, height=400)
            pix = book_extraction.fitz.Pixmap(book_extraction.fitz.csRGB,
                                              book_extraction.fitz.IRect(0, 0, 30, 40), False)
            pix.clear_with(255)
            page.insert_image(page.rect, stream=pix.tobytes("png"))
            page.insert_text((20, 25), "Plate 12. Neonatal skull")
        source, digest = self._write_pdf(root, "sparse.pdf", build)
        manifest = root / "rights.json"
        manifest.write_text(json.dumps({"books": [rights_row(digest)]}), encoding="utf-8")
        return source, manifest

    def _ocr_result(self, text):
        words = text.split()
        return {"text": text, "character_count": len(text), "stored_character_count": len(text),
                "truncated": False, "ocr_status": "ocr_text_found" if text else "ocr_no_text",
                "ocr_word_count": len(words), "ocr_stored_word_count": len(words),
                "ocr_mean_confidence": 90.0 if words else None, "ocr_engine": "tesseract test",
                "ocr_language": "eng", "ocr_word_boxes": [], "ocr_coordinate_space": "x"}

    def test_f05_native_text_kept_when_ocr_finds_nothing(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source, manifest = self._sparse_scan_pdf(root)
            output = root / "derived.json"
            with patch.object(book_extraction, "_ocr_page", return_value=self._ocr_result("")):
                book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=output, ocr=True)
            data = json.loads(output.read_text(encoding="utf-8"))
            page = data["pages"][0]
            self.assertIn("Plate 12", page["text"])
            self.assertEqual(page["content_method"], "native_text")
            self.assertEqual(page["extraction_status"], "text_found")
            self.assertEqual(page["ocr_status"], "ocr_no_text")
            self.assertEqual(page["character_count"], len(page["native_text"]))
            self.assertEqual(data["text_page_count"], 1)

    def test_f05_status_fields_reflect_ocr_text(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source = root / "blank.pdf"
            document = book_extraction.fitz.open()
            document.new_page()
            document.save(source)
            document.close()
            digest = hashlib.sha256(source.read_bytes()).hexdigest()
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [rights_row(digest)]}), encoding="utf-8")
            output = root / "derived.json"
            with patch.object(book_extraction, "_ocr_page", return_value=self._ocr_result("scanned words")):
                book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=output, ocr=True)
            page = json.loads(output.read_text(encoding="utf-8"))["pages"][0]
            self.assertEqual(page["text"], "scanned words")
            self.assertEqual(page["content_method"], "tesseract_ocr")
            self.assertEqual(page["extraction_status"], "text_found")


def osd(rotate, confidence):
    return book_extraction.subprocess.CompletedProcess(
        ["tesseract", "--psm", "0"], 0, stderr="",
        stdout=("Page number: 0\nOrientation in degrees: %d\nRotate: %d\n"
                "Orientation confidence: %.2f\nScript: Latin\nScript confidence: 9.0\n")
        % ((360 - rotate) % 360, rotate, confidence))


@unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
class AuditMediumFixTests(unittest.TestCase):
    """Regression tests for audit findings F-07..F-12 (PR #17 audit)."""

    fitz = book_extraction.fitz

    def _ocr(self, page, tsv, osd_result=OSD_NOT_DETERMINED, **kwargs):
        completed = [
            book_extraction.subprocess.CompletedProcess([], 0, stdout="tesseract 5.3.4\n", stderr=""),
            osd_result,
            book_extraction.subprocess.CompletedProcess([], 0, stdout=tsv, stderr=""),
        ]
        with patch.object(book_extraction.shutil, "which", return_value="tesseract"):
            with patch.object(book_extraction.subprocess, "run", side_effect=completed):
                return book_extraction._ocr_page(page, language="eng", max_chars=10000, **kwargs)

    def _rights(self, root, *digests):
        manifest = root / "rights.json"
        manifest.write_text(json.dumps({"books": [rights_row(d) for d in digests]}), encoding="utf-8")
        return manifest

    def _save(self, root, document, name="book.pdf"):
        source = root / name
        document.save(source)
        document.close()
        return source, hashlib.sha256(source.read_bytes()).hexdigest()

    # F-07: orientation detection and an explicit OCR quality flag.
    def test_f07_osd_rotation_is_applied_and_boxes_map_back(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=600, height=300)
            result = self._ocr(page, TSV_HEADER + tsv_row(0, "word"), osd_result=osd(180, 5.0))
            orientation = result["ocr_orientation"]
            self.assertEqual(orientation["osd_status"], "determined")
            self.assertEqual(orientation["osd_rotate_degrees"], 180)
            self.assertEqual(orientation["applied_rotation_degrees"], 180)
            # pixel box (10,10)-(40,22) in the 180-degree rendering at zoom 2
            self.assertEqual(result["ocr_word_boxes"][0]["bbox_points"], [580.0, 289.0, 595.0, 295.0])
        finally:
            document.close()

    def test_f07_low_osd_confidence_keeps_rendered_orientation(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=600, height=300)
            result = self._ocr(page, TSV_HEADER + tsv_row(0, "word"), osd_result=osd(180, 0.5))
            self.assertEqual(result["ocr_orientation"]["applied_rotation_degrees"], 0)
            self.assertEqual(result["ocr_orientation"]["min_osd_confidence"], 2.0)
            self.assertEqual(result["ocr_word_boxes"][0]["bbox_points"], [5.0, 5.0, 20.0, 11.0])
        finally:
            document.close()

    def test_f07_osd_failure_is_recorded_and_not_fatal(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=600, height=300)
            result = self._ocr(page, TSV_HEADER + tsv_row(1, "word"))
            self.assertEqual(result["ocr_orientation"]["osd_status"], "not_determined")
            self.assertEqual(result["text"], "word")
        finally:
            document.close()

    def test_f07_low_mean_confidence_is_flagged_for_review(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=600, height=300)
            low = self._ocr(page, TSV_HEADER + tsv_row(1, "VHd", conf="53") + tsv_row(2, "VOAWO", conf="53"))
            self.assertEqual(low["ocr_quality"], "low_mean_confidence_requires_review")
            self.assertEqual(low["ocr_quality_min_mean_confidence"], 60.0)
            ok = self._ocr(page, TSV_HEADER + tsv_row(1, "ALPHA", conf="96"))
            self.assertEqual(ok["ocr_quality"], "ok")
            none = self._ocr(page, TSV_HEADER)
            self.assertEqual(none["ocr_quality"], "no_text")
        finally:
            document.close()

    # F-08: caption relation and gaps follow the page as displayed.
    def test_f08_relation_uses_displayed_page_frame_on_rotated_page(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=595, height=842)
            page.set_rotation(90)
            to_stored = page.derotation_matrix
            figure = self.fitz.Rect(150, 100, 445, 330) * to_stored
            caption = self.fitz.Rect(150, 340, 300, 356) * to_stored
            words = [{"text": "Figure", "bbox_points": list(caption), "confidence": 95.0,
                      "block_num": 1, "paragraph_num": 1, "line_num": 1, "word_num": 1},
                     {"text": "4.2.", "bbox_points": list(caption), "confidence": 95.0,
                      "block_num": 1, "paragraph_num": 1, "line_num": 1, "word_num": 2}]
            top = book_extraction._caption_candidates(page, figure, words)[0]
            self.assertEqual(top["relation"], "below")
            self.assertEqual(top["vertical_gap_points"], 10.0)
            self.assertEqual(top["geometry_frame"], "displayed_page_points")
        finally:
            document.close()

    # F-09: scan detection counts every image, inline ones included, and is configurable.
    def _png(self, w, h, level=200):
        pix = self.fitz.Pixmap(self.fitz.csRGB, self.fitz.IRect(0, 0, w, h), False)
        pix.clear_with(level)
        return pix.tobytes("png")

    def test_f09_tiled_scan_strips_trigger_ocr(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=300, height=400)
            for i in range(5):
                page.insert_image(self.fitz.Rect(0, i * 80, 300, (i + 1) * 80), stream=self._png(30, 8))
            page.insert_text((20, 25), "Plate 3")
            self.assertTrue(book_extraction._page_needs_ocr(page, page.get_text("text")))
            details = book_extraction._scan_detection(page, page.get_text("text"))
            self.assertGreaterEqual(details["image_coverage_ratio"], 0.99)
            self.assertEqual(details["image_count"], 5)
        finally:
            document.close()

    def test_f09_inline_image_scan_triggers_ocr(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=300, height=400)
            stream = (b"q 300 0 0 400 0 0 cm BI /W 4 /H 4 /CS /G /BPC 8 ID " +
                      bytes([128] * 16) + b" EI Q")
            page.insert_text((20, 25), "Plate 3")
            xref = document.get_new_xref()
            document.update_object(xref, "<< /Length 0 >>")
            document.update_stream(xref, stream)
            contents = page.get_contents()
            document.xref_set_key(page.xref, "Contents",
                                  "[%d 0 R %s]" % (xref, " ".join("%d 0 R" % c for c in contents)))
            page = document[0]
            self.assertEqual(page.get_images(), [])
            self.assertTrue(book_extraction._page_needs_ocr(page, page.get_text("text")))
        finally:
            document.close()

    def test_f09_detection_settings_are_configurable_and_recorded(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            document = self.fitz.open()
            page = document.new_page()
            page.insert_text((72, 72), "A native paragraph that is clearly longer than forty characters.")
            source, digest = self._save(root, document)
            manifest = self._rights(root, digest)
            ocr_result = {"text": "", "character_count": 0, "stored_character_count": 0,
                          "truncated": False, "ocr_status": "ocr_no_text", "ocr_word_boxes": []}
            output = root / "auto.json"
            with patch.object(book_extraction, "_ocr_page", return_value=dict(ocr_result)) as mocked:
                book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=output, ocr=True)
            self.assertEqual(mocked.call_count, 0)
            data = json.loads(output.read_text(encoding="utf-8"))
            detection = data["pages"][0]["scan_detection"]
            self.assertFalse(detection["needs_ocr"])
            self.assertEqual(detection["min_native_chars"], 40)
            self.assertEqual(detection["min_image_coverage"], 0.25)
            self.assertEqual(data["ocr"]["page_selection"], "auto")
            output = root / "all.json"
            with patch.object(book_extraction, "_ocr_page", return_value=dict(ocr_result)) as mocked:
                book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=output,
                                                  ocr=True, ocr_pages="all")
            self.assertEqual(mocked.call_count, 1)
            data = json.loads(output.read_text(encoding="utf-8"))
            self.assertIn("native paragraph", data["pages"][0]["text"])
            with self.assertRaises(ValueError):
                book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=output,
                                                  ocr=True, ocr_pages="some")

    # F-10: provenance needed to rebuild source -> page -> region -> words -> caption -> asset.
    def test_f10_page_geometry_versions_and_asset_sidecars(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            document = self.fitz.open()
            page = document.new_page(width=595, height=842)
            page.insert_image(self.fitz.Rect(150, 100, 445, 330), stream=self._png(80, 60, 70))
            page.insert_text((150, 350), "Figure 1. Synthetic test figure")
            page.set_cropbox(self.fitz.Rect(10, 10, 585, 832))
            source, digest = self._save(root, document)
            manifest = self._rights(root, digest)
            output = root / "derived.json"
            book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=output,
                                              extract_figures=True, assets_dir=root / "assets")
            data = json.loads(output.read_text(encoding="utf-8"))
            geometry = data["pages"][0]["page_geometry"]
            self.assertEqual(geometry["rotation_degrees"], 0)
            self.assertEqual(geometry["cropbox"], [10.0, 10.0, 585.0, 832.0])
            self.assertEqual(geometry["mediabox"], [0.0, 0.0, 595.0, 842.0])
            self.assertEqual(geometry["coordinate_frame"], "cropbox_relative_unrotated_points_top_left_origin")
            versions = data["extractor_versions"]
            self.assertTrue(versions["pymupdf"])
            module_bytes = Path(book_extraction.__file__).read_bytes()
            self.assertEqual(versions["extractor_module_sha256"], hashlib.sha256(module_bytes).hexdigest())
            self.assertEqual(data["ocr"]["caption_linking"], "native_text_geometry_candidates")
            figure = data["figures"]["figures"][0]
            self.assertEqual(figure["coordinate_frame"], "cropbox_relative_unrotated_points_top_left_origin")
            sidecar = root / "assets" / (figure["asset_file"] + ".provenance.json")
            record = json.loads(sidecar.read_text(encoding="utf-8"))
            self.assertEqual(record["source_sha256"], digest)
            self.assertEqual(record["page_number"], 1)
            self.assertEqual(record["bbox_points"], figure["bbox_points"])
            self.assertEqual(record["image_sha256"], figure["image_sha256"])
            self.assertTrue(record["not_for_publication"])
            self.assertEqual(record["publication_status"], "local_derived_asset_not_published")
            self.assertEqual(record["rights_evidence_id"], "TEST-RIGHTS-001")
            self.assertEqual(record["rights_evidence_sha256"], "e" * 64)
            self.assertEqual(record["rights_manifest_sha256"], data["source"]["rights_manifest_sha256"])

    def test_f10_ocr_settings_recorded_on_page(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=600, height=300)
            result = self._ocr(page, TSV_HEADER + tsv_row(1, "word"))
            self.assertEqual(result["ocr_render_dpi"], 144)
            self.assertEqual(result["ocr_engine_args"], ["-l", "eng", "tsv"])
        finally:
            document.close()

    def test_f10_ocr_caption_candidate_references_its_words(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=500, height=500)
            words = [{"text": "Figure", "bbox_points": [205, 310, 240, 322], "confidence": 94.0,
                      "block_num": 1, "paragraph_num": 1, "line_num": 2, "word_num": 1},
                     {"text": "7.", "bbox_points": [243, 310, 255, 322], "confidence": 90.0,
                      "block_num": 1, "paragraph_num": 1, "line_num": 2, "word_num": 2}]
            top = book_extraction._caption_candidates(page, self.fitz.Rect(100, 100, 400, 300), words)[0]
            self.assertEqual(top["ocr_word_refs"], [[1, 1, 2, 1], [1, 1, 2, 2]])
        finally:
            document.close()

    # F-11: rights evidence follows the kernel's rights_governance rules.
    def _rights_error(self, **changes):
        with tempfile.TemporaryDirectory() as temporary:
            digest = hashlib.sha256(b"rights").hexdigest()
            row = rights_row(digest)
            row.update(changes)
            manifest = Path(temporary) / "rights.json"
            manifest.write_text(json.dumps({"books": [row]}), encoding="utf-8")
            with self.assertRaises(PermissionError) as raised:
                book_extraction.load_rights_record(manifest, digest)
            return str(raised.exception)

    def test_f11_rights_requires_https_evidence_uri(self):
        self.assertIn("HTTPS", self._rights_error(evidence_uri="urn:test:rights-evidence:001"))
        self.assertIn("HTTPS", self._rights_error(evidence_uri="https://user:pw@example.test/x"))

    def test_n04_rights_requires_the_digest_of_the_evidence(self):
        for value in (None, "", "e" * 63, "g" * 64, "e" * 64 + "\n", 7):
            with self.subTest(value=value):
                self.assertIn("evidence_sha256", self._rights_error(evidence_sha256=value))
        with tempfile.TemporaryDirectory() as temporary:
            digest = hashlib.sha256(b"rights").hexdigest()
            manifest = Path(temporary) / "rights.json"
            manifest.write_text(json.dumps({"books": [{**rights_row(digest), "evidence_sha256": "E" * 64}]}), encoding="utf-8")
            self.assertEqual(book_extraction.load_rights_record(manifest, digest)["evidence_sha256"], "e" * 64)

    def test_f11_rights_rejects_future_verification_time(self):
        self.assertIn("future", self._rights_error(verified_at="2999-01-01T00:00:00Z"))

    def test_f11_rights_actions_must_be_strings(self):
        self.assertIn("permitted_actions",
                      self._rights_error(permitted_actions=["internal_extraction", 7]))

    # N-11: an output path must never replace the book or its rights record.
    def test_n11_output_cannot_replace_the_source_or_the_rights_manifest(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source, manifest = root / "book.pdf", root / "rights.json"
            document = self.fitz.open()
            document.new_page().insert_text((50, 50), "Synthetic page")
            document.save(source)
            document.close()
            manifest.write_text(json.dumps({"books": [rights_row(book_extraction.sha256_file(source))]}), encoding="utf-8")
            before = source.read_bytes(), manifest.read_bytes()
            outputs = [source, manifest, root / "new.pdf"]
            for name, original in (("source-link.json", source), ("rights-link.json", manifest)):
                os.link(original, root / name)
                outputs.append(root / name)
            for output in outputs:
                with self.subTest(output=output.name), contextlib.redirect_stdout(io.StringIO()), \
                        contextlib.redirect_stderr(io.StringIO()):
                    self.assertEqual(book_extraction.main(
                        [str(source), "--rights-manifest", str(manifest), "--output", str(output)]), 2)
                self.assertEqual((source.read_bytes(), manifest.read_bytes()), before)
            self.assertFalse((root / "new.pdf").exists())
            with contextlib.redirect_stdout(io.StringIO()):
                for _ in range(2):  # An earlier result may be replaced.
                    self.assertEqual(book_extraction.main(
                        [str(source), "--rights-manifest", str(manifest), "--output", str(root / "out.json")]), 0)

    # N-12: the asset keeps the stored pixels, so the record says how the page shows them.
    def _placed_figure(self, turn, mirrored, page_rotation, soft_mask=False):
        """A dark mark in the image's top left corner, placed with a known turn."""
        image = self.fitz.Pixmap(self.fitz.csRGB, self.fitz.IRect(0, 0, 40, 40), soft_mask)
        image.clear_with(200)
        if soft_mask:
            image.set_alpha(bytes([255]) * 1600)
        image.set_rect(self.fitz.IRect(0, 0, 12, 12), (0, 0, 0) + ((255,) if soft_mask else ()))
        document = self.fitz.open()
        page = document.new_page(width=400, height=400)
        page.insert_image(self.fitz.Rect(100, 100, 300, 300), stream=image.tobytes("png"))
        # PDF space points up: (cos, -sin) turns clockwise on the page.
        cos, sin = {0: (1, 0), 90: (0, 1), 180: (-1, 0), 270: (0, -1)}[turn]
        flip = -1 if mirrored else 1
        a, b, c, d = flip * cos, -flip * sin, sin, cos
        # Turn about the page centre, which is also the centre of the image.
        shift = 200 - 200 * a - 200 * c, 200 - 200 * b - 200 * d
        content = page.get_contents()[0]
        document.update_stream(content, b"q %d %d %d %d %d %d cm\n" % (a, b, c, d, *shift)
                               + document.xref_stream(content) + b"\nQ")
        page.set_rotation(page_rotation)
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source = root / "placed.pdf"
            document.save(source)
            document.close()
            manifest = self._rights(root, book_extraction.sha256_file(source))
            figure = book_extraction.extract_pdf_figures(
                source, rights_manifest=manifest, assets_dir=root / "assets")["figures"][0]
            asset = root / "assets" / figure["asset_file"]
            sidecar = json.loads((root / "assets" / (figure["asset_file"] + ".provenance.json")).read_text(encoding="utf-8"))
            self.assertEqual(sidecar["placement"], figure["placement"])
            stored = self.fitz.Pixmap(str(asset))
            with self.fitz.open(source) as reopened:
                shown = reopened[0].get_pixmap()
        dark = lambda pixmap, x, y: pixmap.pixel(x, y)[0] < 100
        self.assertTrue(dark(stored, 5, 5))  # The asset itself is never turned.
        corners = [name for name, xy in {"top_left": (115, 115), "top_right": (285, 115),
                                         "bottom_right": (285, 285), "bottom_left": (115, 285)}.items() if dark(shown, *xy)]
        return figure["placement"], corners

    def test_n12_mirrored_and_turned_images_are_flagged(self):
        order = ["top_left", "top_right", "bottom_right", "bottom_left"]  # clockwise
        for page_rotation in (0, 90, 180, 270):
            for turn in (0, 90, 180, 270):
                for mirrored in (False, True):
                    with self.subTest(page=page_rotation, turn=turn, mirrored=mirrored):
                        placement, corners = self._placed_figure(turn, mirrored, page_rotation)
                        shown_turn = (turn + page_rotation) % 360
                        self.assertEqual((placement["mirrored_as_displayed"], placement["clockwise_rotation_as_displayed"],
                                          placement["page_rotation_degrees"]), (mirrored, shown_turn, page_rotation))
                        # The rendered page agrees with the record: mirror first, then turn.
                        start = 1 if mirrored else 0
                        self.assertEqual(corners, [order[(start + shown_turn // 90) % 4]])
                        self.assertEqual(placement["orientation_review_required"], mirrored or shown_turn != 0)

    def test_n12_soft_mask_is_recorded(self):
        self.assertFalse(self._placed_figure(0, False, 0)[0]["has_soft_mask"])
        placement = self._placed_figure(0, False, 0, soft_mask=True)[0]
        self.assertTrue(placement["has_soft_mask"])
        self.assertFalse(placement["orientation_review_required"])

    # F-12: columns, shared captions and page margins.
    def test_f12_same_baseline_captions_in_two_columns_are_split(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=595, height=842)
            page.insert_text((60, 300), "Figure 5. Left column caption.")
            page.insert_text((320, 300), "Figure 6. Right column caption.")
            left = book_extraction._caption_candidates(page, self.fitz.Rect(60, 100, 280, 285))
            right = book_extraction._caption_candidates(page, self.fitz.Rect(320, 100, 540, 285))
            self.assertEqual(left[0]["text"], "Figure 5. Left column caption.")
            self.assertEqual(right[0]["text"], "Figure 6. Right column caption.")
        finally:
            document.close()

    def test_f12_multiline_caption_stays_one_candidate(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=595, height=842)
            page.insert_text((150, 350), "Figure 2. Frontal radiograph of a child with\n"
                                         "right lower lobe consolidation.")
            top = book_extraction._caption_candidates(page, self.fitz.Rect(150, 100, 445, 330))[0]
            self.assertEqual(top["text"], "Figure 2. Frontal radiograph of a child with "
                                          "right lower lobe consolidation.")
        finally:
            document.close()

    def test_f12_header_footer_text_is_flagged_and_ranked_below_caption(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=595, height=842)
            page.insert_text((150, 785), "Figure 3. Bottom figure caption.")
            page.insert_text((290, 830), "57", fontsize=9)
            candidates = book_extraction._caption_candidates(page, self.fitz.Rect(150, 560, 445, 770))
            self.assertIn("Figure 3", candidates[0]["text"])
            footer = [c for c in candidates if c["text"] == "57"][0]
            self.assertTrue(footer["page_margin_text"])
            self.assertFalse(candidates[0]["page_margin_text"])
        finally:
            document.close()

    def test_f12_caption_shared_by_two_panels_is_marked(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            document = self.fitz.open()
            page = document.new_page(width=595, height=842)
            page.insert_image(self.fitz.Rect(150, 100, 295, 330), stream=self._png(40, 60, 60))
            page.insert_image(self.fitz.Rect(300, 100, 445, 330), stream=self._png(40, 60, 120))
            page.insert_text((150, 350), "Figure 9. (A) Ultrasound. (B) CT of the same child.")
            source, digest = self._save(root, document)
            manifest = self._rights(root, digest)
            result = book_extraction.extract_pdf_figures(source, rights_manifest=manifest,
                                                         assets_dir=root / "assets")
            first, second = result["figures"]
            top_a, top_b = first["caption_candidates"][0], second["caption_candidates"][0]
            self.assertEqual(top_a["shared_with_figure_ids"], [second["figure_id"]])
            self.assertEqual(top_b["shared_with_figure_ids"], [first["figure_id"]])
            self.assertFalse(top_a["exclusive"])
            self.assertEqual(first["possible_panel_group"], second["possible_panel_group"])
            self.assertTrue(first["possible_panel_group"].startswith("PG-P0001-"))


@unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
class AuditLowFixTests(unittest.TestCase):
    """Regression tests for audit findings F-15, F-16, F-17, F-19 (PR #17 audit)."""

    fitz = book_extraction.fitz

    def _ocr(self, page, tsv):
        completed = [
            book_extraction.subprocess.CompletedProcess([], 0, stdout="tesseract 5.3.4\n", stderr=""),
            OSD_NOT_DETERMINED,
            book_extraction.subprocess.CompletedProcess([], 0, stdout=tsv, stderr=""),
        ]
        with patch.object(book_extraction.shutil, "which", return_value="tesseract"):
            with patch.object(book_extraction.subprocess, "run", side_effect=completed):
                return book_extraction._ocr_page(page, language="eng", max_chars=10000)

    def _figure_pdf(self, root):
        document = self.fitz.open()
        page = document.new_page(width=595, height=842)
        pix = self.fitz.Pixmap(self.fitz.csRGB, self.fitz.IRect(0, 0, 40, 30), False)
        pix.clear_with(90)
        page.insert_image(self.fitz.Rect(150, 100, 445, 330), stream=pix.tobytes("png"))
        page.insert_text((150, 350), "Figure 1. Synthetic figure")
        source = root / "book.pdf"
        document.save(source)
        document.close()
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        manifest = root / "rights.json"
        manifest.write_text(json.dumps({"books": [rights_row(digest)]}), encoding="utf-8")
        return source, manifest

    # F-15: OCR boxes must lie on the visible page.
    def test_f15_ocr_boxes_outside_page_rejected_and_partial_boxes_clipped(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=300, height=200)
            tsv = TSV_HEADER
            tsv += "5\t1\t1\t1\t1\t1\t-500\t-500\t30\t12\t90\toff\n"
            tsv += "5\t1\t1\t1\t1\t2\t99999\t10\t30\t12\t90\tfar\n"
            tsv += "5\t1\t1\t1\t1\t3\t580\t10\t60\t12\t90\tedge\n"
            tsv += "5\t1\t1\t1\t1\t4\t100\t100\t30\t12\t90\tinside\n"
            result = self._ocr(page, tsv)
            self.assertEqual([b["text"] for b in result["ocr_word_boxes"]], ["edge", "inside"])
            edge, inside = result["ocr_word_boxes"]
            self.assertEqual(edge["bbox_points"], [290.0, 5.0, 300.0, 11.0])
            self.assertTrue(edge["bbox_clipped_to_page"])
            self.assertFalse(inside["bbox_clipped_to_page"])
            self.assertEqual(result["ocr_rejected_word_count"], 2)
        finally:
            document.close()

    # F-16: the reason an OCR run failed must reach the caller, without temp paths.
    def test_f16_tesseract_missing_reason_reaches_public_api(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source, manifest = self._figure_pdf(root)
            with patch.object(book_extraction.shutil, "which", return_value=None):
                with self.assertRaisesRegex(RuntimeError, "Tesseract is not installed"):
                    book_extraction.extract_pdf_pages(source, rights_manifest=manifest,
                                                      output=root / "out.json", ocr=True,
                                                      ocr_pages="all")
            self.assertFalse((root / "out.json").exists())

    def test_f16_tesseract_failure_message_hides_temporary_paths(self):
        document = self.fitz.open()
        try:
            page = document.new_page(width=300, height=200)

            def failing(args, **kwargs):
                if "--version" in args:
                    return book_extraction.subprocess.CompletedProcess(args, 0, stdout="tesseract 5\n", stderr="")
                if "--psm" in args:
                    return OSD_NOT_DETERMINED
                raise book_extraction.subprocess.CalledProcessError(
                    1, args, stderr="Error, could not read input image " + str(args[1]))
            with patch.object(book_extraction.shutil, "which", return_value="tesseract"):
                with patch.object(book_extraction.subprocess, "run", side_effect=failing):
                    with self.assertRaises(RuntimeError) as raised:
                        book_extraction._ocr_page(page, language="eng", max_chars=100)
            message = str(raised.exception)
            self.assertIn("could not read input image", message)
            self.assertNotIn("sana-ocr-", message)
            self.assertIn("<page-image>", message)
        finally:
            document.close()

    # F-17: the JSON and its assets are committed together or not at all.
    def test_f17_json_failure_rolls_back_new_assets(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source, manifest = self._figure_pdf(root)
            assets = root / "assets"
            assets.mkdir()
            (assets / "keep-me.txt").write_text("earlier run", encoding="utf-8")
            with patch.object(book_extraction, "_atomic_json", side_effect=OSError("disk full")):
                with self.assertRaises(OSError):
                    book_extraction.extract_pdf_pages(source, rights_manifest=manifest,
                                                      output=root / "out.json",
                                                      extract_figures=True, assets_dir=assets)
            self.assertEqual(sorted(p.name for p in assets.iterdir()), ["keep-me.txt"])
            self.assertEqual([p.name for p in root.iterdir() if "staging" in p.name], [])
            self.assertFalse((root / "out.json").exists())

    def test_f17_successful_run_writes_json_and_assets_together(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source, manifest = self._figure_pdf(root)
            book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=root / "out.json",
                                              extract_figures=True, assets_dir=root / "assets")
            data = json.loads((root / "out.json").read_text(encoding="utf-8"))
            for figure in data["figures"]["figures"]:
                self.assertTrue((root / "assets" / figure["asset_file"]).is_file())
                self.assertTrue((root / "assets" / (figure["asset_file"] + ".provenance.json")).is_file())
            self.assertEqual([p.name for p in root.iterdir() if "staging" in p.name], [])

    # F-19: figure payloads go to a staging directory as they are produced.
    def test_f19_assets_are_staged_on_disk_during_extraction(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source, manifest = self._figure_pdf(root)
            seen = {}
            real = book_extraction._commit_staged_assets

            def inspect(staging, destination, names):
                seen["files"] = sorted(p.name for p in Path(staging).iterdir())
                seen["names"] = sorted(names)
                return real(staging, destination, names)
            with patch.object(book_extraction, "_commit_staged_assets", side_effect=inspect):
                result = book_extraction.extract_pdf_figures(source, rights_manifest=manifest,
                                                             assets_dir=root / "assets")
            self.assertEqual(seen["files"], seen["names"])
            self.assertIn(result["figures"][0]["asset_file"], seen["files"])
            self.assertEqual([p.name for p in root.iterdir() if "staging" in p.name], [])

    def test_f19_source_change_leaves_no_staged_or_final_assets(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source, manifest = self._figure_pdf(root)
            real = book_extraction.sha256_file
            calls = {"n": 0}

            def changing(path):
                if Path(path) == source:
                    calls["n"] += 1
                    if calls["n"] == 2:
                        return "0" * 64
                return real(path)
            with patch.object(book_extraction, "sha256_file", side_effect=changing):
                with self.assertRaisesRegex(RuntimeError, "source PDF changed"):
                    book_extraction.extract_pdf_figures(source, rights_manifest=manifest,
                                                        assets_dir=root / "assets")
            self.assertFalse((root / "assets").exists() and any((root / "assets").iterdir()))
            self.assertEqual([p.name for p in root.iterdir() if "staging" in p.name], [])


@unittest.skipIf(book_extraction.fitz is None, "PyMuPDF optional extra is not installed")
class ReReviewFixTests(unittest.TestCase):
    """Regression tests for re-review findings N-01 and N-02 (PR #17 at 407b87f)."""

    fitz = book_extraction.fitz

    # N-01: Tesseract writes UTF-8. Without an explicit encoding, Windows Python
    # decodes it with the ANSI code page and Vietnamese text is corrupted.
    def _windows_like_run(self, calls, tsv_bytes):
        outputs = [b"tesseract 5.3.4\n", b"", tsv_bytes]

        def run(args, **kwargs):
            calls.append(kwargs)
            payload = outputs[len(calls) - 1]
            encoding = kwargs.get("encoding") or "cp1252"  # Windows default without UTF-8 mode
            text = payload.decode(encoding) if kwargs.get("text") or kwargs.get("encoding") else payload
            code = 1 if len(calls) == 2 else 0  # OSD: too few characters
            return book_extraction.subprocess.CompletedProcess(args, code, stdout=text, stderr="")
        return run

    def test_n01_vietnamese_ocr_text_survives_windows_default_decoding(self):
        words = ["Hình", "3.2.", "Viêm", "ruột", "thừa", "ở", "trẻ", "em."]
        tsv = TSV_HEADER + "".join(tsv_row(i, w) for i, w in enumerate(words, start=1))
        calls = []
        document = self.fitz.open()
        try:
            page = document.new_page(width=600, height=300)
            with patch.object(book_extraction.shutil, "which", return_value="tesseract"):
                with patch.object(book_extraction.subprocess, "run",
                                  side_effect=self._windows_like_run(calls, tsv.encode("utf-8"))):
                    result = book_extraction._ocr_page(page, language="vie+eng", max_chars=10000)
        finally:
            document.close()
        self.assertEqual(result["text"], " ".join(words))
        self.assertTrue(book_extraction._is_caption_label(result["text"]))
        self.assertEqual(len(calls), 3)
        self.assertTrue(all(call.get("encoding") == "utf-8" for call in calls), calls)

    def test_n01_invalid_utf8_from_tesseract_is_an_ocr_error(self):
        def run(args, **kwargs):
            if "--version" in args:
                return book_extraction.subprocess.CompletedProcess(args, 0, stdout="tesseract 5.3.4\n", stderr="")
            if "--psm" in args:
                return OSD_NOT_DETERMINED
            raise UnicodeDecodeError("utf-8", b"\xff", 0, 1, "invalid start byte")
        document = self.fitz.open()
        try:
            page = document.new_page(width=600, height=300)
            with patch.object(book_extraction.shutil, "which", return_value="tesseract"):
                with patch.object(book_extraction.subprocess, "run", side_effect=run):
                    with self.assertRaises(book_extraction.OcrError) as caught:
                        book_extraction._ocr_page(page, language="vie", max_chars=100)
        finally:
            document.close()
        self.assertIn("UTF-8", str(caught.exception))

    # N-02: a page-sized image is a scan only when the page looks like a scan.
    def _page_image_pdf(self, root, build):
        document = self.fitz.open()
        page = document.new_page(width=595, height=842)
        pix = self.fitz.Pixmap(self.fitz.csRGB, self.fitz.IRect(0, 0, 30, 40), False)
        pix.clear_with(120)
        build(page, pix.tobytes("png"))
        source = root / "book.pdf"
        document.save(source)
        document.close()
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        manifest = root / "rights.json"
        manifest.write_text(json.dumps({"books": [rights_row(digest)]}), encoding="utf-8")
        return book_extraction.extract_pdf_figures(source, rights_manifest=manifest,
                                                   assets_dir=root / "assets")

    def test_n02_born_digital_plate_with_labelled_caption_is_a_figure(self):
        def build(page, png):
            page.insert_image(self.fitz.Rect(5, 5, 590, 800), stream=png, keep_proportion=False)
            page.insert_text((40, 815), "Plate 12. Normal neonatal cranial ultrasound, coronal views.",
                             fontsize=11)
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            result = self._page_image_pdf(root, build)
            self.assertEqual(result["full_page_scan_count"], 0)
            self.assertEqual(result["figure_count"], 1)
            figure = result["figures"][0]
            self.assertTrue(figure["large_page_image"])
            self.assertEqual(figure["page_image_classification"]["decision"], "born_digital_page_figure")
            self.assertEqual(figure["page_image_classification"]["status"],
                             "provisional_heuristic_not_calibrated")
            self.assertIn("Plate 12", figure["caption_candidates"][0]["text"])
            self.assertEqual(figure["caption_status"], "candidate_only_requires_human_verification")
            self.assertTrue((root / "assets" / figure["asset_file"]).is_file())
            self.assertTrue((root / "assets" / (figure["asset_file"] + ".provenance.json")).is_file())

    def test_n02_searchable_scan_text_layer_inside_image_stays_page_scan(self):
        def build(page, png):
            page.insert_image(self.fitz.Rect(5, 5, 590, 800), stream=png, keep_proportion=False)
            # Invisible OCR text layer over the page image, as in searchable scans.
            page.insert_text((60, 300), "Figure 2.4. Chest radiograph of a child with pneumonia.",
                             fontsize=11, render_mode=3)
            page.insert_text((60, 320), "The right lower lobe shows a dense consolidation.",
                             fontsize=11, render_mode=3)
            page.insert_text((290, 825), "12", fontsize=10)
        with tempfile.TemporaryDirectory() as temporary:
            result = self._page_image_pdf(Path(temporary), build)
            self.assertEqual(result["figure_count"], 0)
            self.assertEqual(result["full_page_scan_count"], 1)
            scan = result["full_page_scans"][0]
            self.assertEqual(scan["page_image_classification"]["decision"], "full_page_scan")
            self.assertGreater(scan["page_image_classification"]["native_chars_inside_image"],
                               scan["page_image_classification"]["native_chars_outside_image"])

    def test_n02_unlabelled_text_outside_page_image_stays_page_scan(self):
        def build(page, png):
            page.insert_image(self.fitz.Rect(5, 5, 590, 800), stream=png, keep_proportion=False)
            page.insert_text((40, 815), "Digitized by an example library for internal study.", fontsize=9)
        with tempfile.TemporaryDirectory() as temporary:
            result = self._page_image_pdf(Path(temporary), build)
            self.assertEqual(result["figure_count"], 0)
            self.assertEqual(result["full_page_scan_count"], 1)
            classification = result["full_page_scans"][0]["page_image_classification"]
            self.assertFalse(classification["labelled_caption_outside_image"])
            self.assertEqual(classification["full_page_coverage_threshold"], 0.9)


if __name__ == "__main__":
    unittest.main()
