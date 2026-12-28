"""Normal measurements: the published numbers, and what the page shows for one child."""
import json
from pathlib import Path
import shutil
import subprocess
import unittest

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"


def measures():
    text = (WEB / "normals-data.js").read_text(encoding="utf-8")
    return json.loads(text.split("window.SANA_NORMALS = ", 1)[1].strip().rstrip(";"))


class DataTests(unittest.TestCase):
    def test_every_table_is_complete_and_in_order(self):
        for measure in measures():
            with self.subTest(measure["id"]):
                self.assertEqual(measure["source"]["licence"][0], "CC BY 4.0")
                self.assertTrue(measure["source"]["pmid"].isdigit() and measure["source"]["doi"])
                for pair in (measure["name"], measure["how"], measure["who"]):
                    self.assertTrue(len(pair) == 2 and all(pair))
                for table in measure.get("tables", []):
                    for sex in {row[2] for row in table["rows"] if isinstance(row[2], str)} or {None}:
                        rows = [[*row[:2], *row[3:]] if sex else row for row in table["rows"] if not sex or row[2] == sex]
                        for before, after in zip(rows, rows[1:]):
                            self.assertAlmostEqual(before[1], after[0], places=3)
                        for start, end, *values in rows:
                            self.assertLess(start, end)
                            if measure["kind"] == "range":
                                self.assertTrue(0 <= values[0] <= values[1] <= values[2])
                            else:
                                self.assertGreater(values[0], values[1])

    def test_some_numbers_as_printed_in_the_articles(self):
        found = {measure["id"]: measure for measure in measures()}
        self.assertIn([120, 125, 72.3, 83.5, 96.4], found["kidney"]["tables"][0]["rows"])
        self.assertIn([5, 6, "f", 69.9, 80.8, 92.5], found["kidney"]["tables"][1]["rows"])
        self.assertIn([5.0, 6.0, 94.0, 110.0, 127.0], found["liver"]["tables"][1]["rows"])
        self.assertIn([5.0, 6.0, 67.0, 82.0, 96.0], found["spleen"]["tables"][0]["rows"])
        self.assertIn([10, 11, 2.57, 1.46], found["testis"]["tables"][0]["rows"])
        self.assertIn([9, 11, 1.3, 2.5, 4.3], found["ovary"]["tables"][0]["rows"])


class PanelTests(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_right_row_is_shown(self):
        script = r"""
            const fs = require("node:fs"), assert = require("node:assert");
            const nodes = {};
            global.window = {};
            global.document = { documentElement: { lang: "vi" }, getElementById: (id) => nodes[id] = nodes[id] || { innerHTML: "" } };
            eval(fs.readFileSync("web/normals-data.js", "utf8"));
            eval(fs.readFileSync("web/normals.js", "utf8"));
            const panel = window.SANA_NORMALS_PANEL({ bi: (pair) => pair.join("|"), esc: String, safeLink: () => "" });
            const type = (name, value) => { panel.input({ dataset: { normal: name }, value }); return nodes["normal-results"].innerHTML; };
            const measured = (id, value) => { panel.input({ dataset: { measured: id }, value }); return nodes[`verdict-${id}`].innerHTML; };
            assert.equal(panel.panel("xr-bone"), "");
            assert.match(panel.panel("us-abdomen"), /Nhập \*tuổi\*/);
            const five = type("years", "5");
            assert.match(five, /Nam: \*70 đến 93 mm\*, ở giữa 81/);
            assert.match(five, /Nữ: \*70 đến 93 mm\*/);
            assert.match(five, /\*94 đến 127 mm\*, ở giữa 110/);
            assert.match(five, /\*69 đến 93 mm\*, ở giữa 81/, "a spleen at exactly five years belongs to the group over 4 and up to 5");
            assert(!five.includes("Thể tích tinh hoàn"));
            const tall = type("height", "122,5");
            assert.match(tall, /\*72 đến 96 mm\*, ở giữa 84[^]*chiều cao 120 đến 125 cm/);
            assert.match(measured("kidney", "97"), /Cao hơn/);
            assert.match(measured("kidney", "72,3"), /Trong khoảng/);
            assert.match(measured("kidney", "60"), /Thấp hơn/);
            assert.equal(measured("kidney", "abc"), "");
            panel.clear();
            panel.panel("us-scrotum");
            assert.match(type("years", "10"), /\*2,57 ± 1,46 ml\*/);
            assert(!type("sex", "f").includes("2,57"), "a girl has no testicular volume");
            panel.clear();
            panel.panel("us-neck");
            assert.match(type("months", "1"), /\*0,35 ± 0,16 ml\*[^]*0 đến 2 tháng/);
            assert.match(type("years", "12"), /Chưa có số liệu/);
            panel.panel("ct-abdomen");
            assert.match(panel.panel("ct-abdomen"), /Mạc treo[^]*6,1, tới \*9,0 mm\*/);
        """
        done = subprocess.run([shutil.which("node"), "-e", script], capture_output=True, text=True, encoding="utf-8", timeout=60, cwd=ROOT)
        self.assertEqual(done.returncode, 0, done.stderr[-1800:])

    def test_the_child_stays_on_the_page(self):
        self.assertNotRegex((WEB / "normals.js").read_text(encoding="utf-8"), r"\bfetch\(|\bask\(|localStorage|sessionStorage|style=|document\.cookie")


if __name__ == "__main__":
    unittest.main()
