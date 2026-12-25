import hashlib
import json
from pathlib import Path
import tempfile
import unittest

from sana_kernel import book_extraction


class BookExtractionTests(unittest.TestCase):
    def test_rights_manifest_only_accepts_known_sha_and_approved_status(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            digest = hashlib.sha256(b"book").hexdigest()
            manifest = root / "rights.json"
            manifest.write_text(json.dumps({"books": [
                {"sha256": digest, "rights_status": "authorized_internal"},
                {"sha256": "a" * 64, "rights_status": "unknown"},
                {"sha256": "short", "rights_status": "public_domain"},
            ]}), encoding="utf-8")
            rights = book_extraction.load_rights_manifest(manifest)
            self.assertEqual(rights, {digest: "authorized_internal"})

    def test_rights_gate_blocks_unapproved_source_before_writing_output(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source = root / "book.pdf"
            source.write_bytes(b"%PDF-1.4\\n")
            manifest = root / "rights.json"
            manifest.write_text('{"books":[]}', encoding="utf-8")
            output = root / "derived.json"
            if book_extraction.fitz is None:
                self.skipTest("PyMuPDF optional extra is not installed in base CI")
            with self.assertRaisesRegex(PermissionError, "extraction blocked"):
                book_extraction.extract_pdf_pages(source, rights_manifest=manifest, output=output)
            self.assertFalse(output.exists())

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
                {"sha256": digest, "rights_status": "authorized_internal"}
            ]}), encoding="utf-8")
            output = root / "derived.json"
            result = book_extraction.extract_pdf_pages(
                source, rights_manifest=manifest, output=output)
            data = json.loads(output.read_text(encoding="utf-8"))
            self.assertEqual(result["status"], "EXTRACTED")
            self.assertEqual(data["pages"][0]["page_number"], 1)
            self.assertIn("Pediatric radiology", data["pages"][0]["text"])
            self.assertEqual(data["source"]["sha256"], digest)
            self.assertEqual(data["publication_status"], "local_derived_artifact_not_published")


if __name__ == "__main__":
    unittest.main()
