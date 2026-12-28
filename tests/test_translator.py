"""The medical translation page: its text work is tested in Node, its promises here."""
from pathlib import Path
import re
import shutil
import subprocess
import unittest

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "translator"


class TranslatorTests(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_text_work(self):
        done = subprocess.run([shutil.which("node"), "--test", str(ROOT / "tests" / "translator.test.js")],
                              capture_output=True, text=True, encoding="utf-8", timeout=120)
        self.assertEqual(done.returncode, 0, done.stdout[-3000:] + done.stderr[-1000:])

    def test_the_page_makes_no_request_of_its_own(self):
        text = "".join(path.read_text(encoding="utf-8") for path in (PAGE / "app.js", ROOT / "web" / "engine.js", PAGE / "index.html"))
        self.assertNotRegex(text, r"\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon|eval\(|new Function")
        self.assertNotRegex(text, r"<(?:script|link)[^>]+(?:src|href)=\"https?:")
        self.assertIn("isEvalSupported: false", text)

    def test_the_page_promises_nothing_it_has_not_measured(self):
        app = (PAGE / "app.js").read_text(encoding="utf-8")
        self.assertIn("Chưa có số liệu nào chứng minh trang này dịch hơn Google Dịch", app)
        self.assertIn("Bản dịch máy, chưa thẩm định.", app)
        self.assertIn("Không đưa hồ sơ người bệnh vào đây", (PAGE / "index.html").read_text(encoding="utf-8"))

    def test_no_private_address_is_published(self):
        for path in PAGE.iterdir():
            if path.is_file():
                self.assertIsNone(re.search(r"claude\.ai/(?:artifact|public)/\w", path.read_text(encoding="utf-8")), path.name)


if __name__ == "__main__":
    unittest.main()
