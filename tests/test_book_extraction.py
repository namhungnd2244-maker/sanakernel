import hashlib
import json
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
        "evidence_uri": "urn:test:rights-evidence:001",
        "permitted_actions": ["internal_extraction"],
        "verified_at": "2026-12-25T00:00:00Z",
        "verified_by": "automated-test-fixture",
    }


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


if __name__ == "__main__":
    unittest.main()
