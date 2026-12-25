import hashlib
import io
import json
from pathlib import Path
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout

from sana_kernel.book_intake import inventory_library, main, write_manifest


class BookIntakeTests(unittest.TestCase):
    def test_inventory_is_read_only_and_hashes_valid_pdf_candidates(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary) / "drive-export"
            root.mkdir()
            payload = b"%PDF-1.4\n% synthetic fixture, not a real clinical book\n"
            (root / "book-a.pdf").write_bytes(payload)
            (root / "nested").mkdir()
            (root / "nested" / "book-b.PDF").write_bytes(payload)
            (root / "notes.txt").write_text("ignored", encoding="utf-8")
            before = sorted(str(p.relative_to(root)) for p in root.rglob("*"))
            result = inventory_library(root, inspect_pdfs=False)
            after = sorted(str(p.relative_to(root)) for p in root.rglob("*"))
            self.assertEqual(before, after)
            self.assertEqual(result["counts"]["total_pdf_candidates"], 2)
            self.assertEqual(result["books"][0]["sha256"], hashlib.sha256(payload).hexdigest())
            self.assertEqual(result["books"][1]["duplicate_of"], result["books"][0]["id"])
            self.assertEqual({item["rights_status"] for item in result["books"]}, {"unknown"})
            self.assertTrue(all(not Path(item["relative_path"]).is_absolute() for item in result["books"]))

    def test_invalid_pdf_header_is_quarantined_not_parsed(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            (root / "fake.pdf").write_bytes(b"not a pdf")
            result = inventory_library(root)
            self.assertEqual(result["books"][0]["inventory_status"], "invalid_pdf_header")
            self.assertIsNone(result["books"][0]["sha256"])

    def test_manifest_is_valid_json_and_written_atomically(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            (root / "book.pdf").write_bytes(b"%PDF-1.4\n")
            result = inventory_library(root, inspect_pdfs=False)
            destination = root / "out" / "inventory.json"
            write_manifest(result, destination)
            loaded = json.loads(destination.read_text(encoding="utf-8"))
            self.assertEqual(loaded["schema_version"], "1.0")
            self.assertFalse(list(destination.parent.glob("*.tmp")))

    def test_cli_writes_manifest_and_reports_inventory(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary) / "library"
            root.mkdir()
            (root / "sample.pdf").write_bytes(b"%PDF-1.4\\n")
            destination = Path(temporary) / "inventory.json"
            output = io.StringIO()
            with redirect_stdout(output):
                code = main([str(root), "--output", str(destination), "--no-pdf-inspection"])
            self.assertEqual(code, 0)
            report = json.loads(output.getvalue())
            self.assertEqual(report["status"], "INVENTORIED")
            self.assertEqual(report["counts"]["total_pdf_candidates"], 1)
            self.assertTrue(destination.is_file())

    # N-11: an output path must never replace a book.
    def test_n11_output_cannot_replace_a_library_pdf(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            book = root / "book.pdf"
            book.write_bytes(b"%PDF-1.4\n% synthetic\n")
            renamed = root / "book.backup"
            renamed.write_bytes(book.read_bytes())
            before = book.read_bytes()
            for output in (book, root / "new.PDF", renamed):
                with self.subTest(output=output.name), redirect_stdout(io.StringIO()), \
                        redirect_stderr(io.StringIO()) as errors:
                    code = main([str(root), "--output", str(output), "--no-pdf-inspection"])
                    self.assertEqual(code, 2)
                    self.assertIn("PDF", errors.getvalue())
            self.assertEqual((book.read_bytes(), renamed.read_bytes()), (before, before))
            self.assertFalse((root / "new.PDF").exists())
            with self.assertRaises(ValueError):
                write_manifest({}, book)
            self.assertEqual(book.read_bytes(), before)

    def test_missing_root_is_rejected(self):
        with tempfile.TemporaryDirectory() as temporary:
            with self.assertRaisesRegex(ValueError, "existing directory"):
                inventory_library(Path(temporary) / "missing")


if __name__ == "__main__":
    unittest.main()
