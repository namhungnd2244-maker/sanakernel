"""The map between templates, lessons, histories, measurements and terms: every name must point to something."""
import copy
from pathlib import Path
import shutil
import subprocess
import unittest

from sana_kernel import links

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"


class MapTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data, cls.known = links.read_map(WEB / "links.js"), links.Known()

    def test_every_link_points_to_something(self):
        counts = links.check_map(self.data, self.known)
        self.assertEqual(len(self.data["conditions"]), len(self.known.conditions))
        for kind in links.KINDS:
            self.assertGreater(counts[kind], 20, kind)

    def test_every_lesson_that_names_a_condition_names_one_that_exists(self):
        links.check_lessons(self.known.lessons.values(), self.known)

    def test_every_measurement_is_made_with_the_technique_of_the_template(self):
        technique = {exam["id"]: exam["mod"] for exam in links.reports.read_shipped(WEB / "report-data.js")["exams"]}
        for number, entry in self.data["conditions"].items():
            used = {technique[variant["exam"]] for variant in self.known.conditions[number]["variants"]}
            for name in entry.get("normals", []):
                self.assertTrue(used & {technique[exam] for exam in self.known.normals[name]["exams"]}, f"{number} {name}")

    def broken(self, change):
        data = copy.deepcopy(self.data)
        change(data)
        with self.assertRaises(ValueError):
            links.check_map(data, self.known)

    def test_a_name_that_points_to_nothing_is_refused(self):
        at = lambda data: data["conditions"]["torsion"]
        for change in (lambda d: at(d)["lessons"].append("cme-none-1"), lambda d: at(d).update(histories=["peds-none"]), lambda d: at(d).update(histories=["peds-mediastinal-tumour/none"]),
                       lambda d: at(d).update(normals=["none"]), lambda d: at(d).update(terms=["None"]), lambda d: at(d)["looks"].append(["none", "epididymitis"]),
                       lambda d: at(d)["looks"].append(["torsion", "incarcerated hernia"]), lambda d: at(d)["looks"].append(["ovarian-torsion", "words it does not say"]),
                       lambda d: at(d)["looks"].append(["hernia", "incarcerated hernia"]), lambda d: at(d).update(search=""), lambda d: at(d).update(lesson=[]),
                       lambda d: d["conditions"].pop("torsion"), lambda d: d["conditions"].update(none={"search": "none"}),
                       lambda d: d["histories"].update({"peds-pneumonia": ["Other", "Khác"]}), lambda d: d["uncertain"][0].update(to="peds-none"), lambda d: d["uncertain"][0].update(why=["", ""])):
            self.broken(change)

    def test_a_link_is_not_both_shown_and_uncertain(self):
        def change(data):
            item = data["uncertain"][0]
            data["conditions"][item["condition"]].setdefault("histories", []).append(item["to"])
        self.broken(change)

    def test_the_links_of_a_lesson(self):
        good = {"condition": "torsion", "compares": ["appendix-testis", "epididymitis"], "variants": ["torsion/partial", "appendix-testis/acute"]}
        self.assertEqual(links.check_lessons([{"id": "old"}, {"id": "new", "links": good}], self.known), 1)
        for wrong in ({"condition": "none"}, {"compares": ["none"]}, {"compares": ["torsion"]}, {"compares": ["epididymitis", "epididymitis"]},
                      {"variants": ["torsion/none"]}, {"variants": ["partial"]}, {"variants": ["pyloric/typical"]}, {"variants": ["torsion/partial", "torsion/partial"]}):
            with self.subTest(wrong), self.assertRaises(ValueError):
                links.check_lessons([{"id": "new", "links": {**good, **wrong}}], self.known)

    def test_the_list_of_what_is_missing(self):
        text = links.report(self.data, self.known)
        for number in self.known.conditions:
            self.assertIn(f"| `{number}` ", text)
        for item in self.data["uncertain"]:
            self.assertIn(item["why"][1], text)
        rows = {row["id"]: row for row in links.missing(self.data, self.known)}
        self.assertTrue(rows["torsion"]["lesson"])
        self.assertTrue(rows["pyloric"]["history"])
        self.assertFalse(rows["torsion"]["history"])
        self.assertTrue(links.GAPS.is_file())


class PageTests(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_blocks_lead_there_and_back(self):
        script = r"""
            const fs = require("node:fs"), assert = require("node:assert");
            global.window = {};
            global.document = { documentElement: { lang: "vi" } };
            const read = (name) => eval(fs.readFileSync(`web/${name}`, "utf8"));
            for (const name of ["links.js", "normals-data.js", "terms.js", "cme-lessons.js", "report-data.js", ...fs.readdirSync("web/reports").sort().map((name) => `reports/${name}`), "related.js"]) read(name);
            const templates = new Map([window.SANA_REPORTS, ...window.SANA_REPORT_PARTS].flatMap((part) => part.conditions || []).map((one) => [one.id, one]));
            const lesson = { id: "cme-new-1", title: ["New", "Mới"], source: { doi: "10.1/x", pmid: "1" }, links: { condition: "torsion", compares: ["epididymitis"], variants: ["torsion/partial"] } };
            const all = [...window.SANA_CME, lesson];
            const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
            const page = window.SANA_RELATED({ bi: (pair) => pair.map(esc).join("|"), esc, templates: () => [...templates.values()], lessons: () => all });
            const has = (html, link) => assert(html.includes(`data-link="${link}"`), `${link} is missing`);
            const torsion = page.template("torsion");
            for (const link of ["lesson:cme-new-1", "lesson:cme-testicular-torsion-1", "report:epididymitis/simple", "figures:testicular torsion", "articles:testicular torsion", "terms:Testicular torsion"]) has(torsion, link);
            assert(torsion.indexOf("cme-new-1") < torsion.indexOf("cme-testicular-torsion-1"), "the lesson written for the condition comes first");
            has(page.template("epididymitis"), "lesson:cme-new-1");
            has(page.template("neuroblastoma"), "history:peds-mediastinal-tumour/neuroblastic");
            has(page.template("fatty-liver"), "normals:stiffness");
            for (const link of ["report:torsion/early", "report:torsion/partial", "report:epididymitis/simple"]) has(page.lesson(lesson), link);
            has(page.lesson(window.SANA_CME.find((one) => one.id === "cme-ddh-screening-1")), "history:peds-hip-dysplasia");
            has(page.history("peds-pyloric-stenosis"), "report:pyloric/typical");
            assert(!page.history("peds-mediastinal-tumour", "lymphoma").includes("report:neuroblastoma/"), "one tumour type shows its own templates");
            has(page.history("peds-mediastinal-tumour", ""), "report:neuroblastoma/idrf");
            has(page.article({ doi: "10.1007/S00247-018-4093-0" }), "lesson:cme-testicular-torsion-1");
            const quoted = [...templates.values()].flatMap((one) => one.notes.filter((note) => note.ref).map((note) => [one, note.ref]))[0];
            has(page.article({ pmid: quoted[1] }), `report:${quoted[0].id}/${quoted[0].variants[0].id}`);
            assert.equal(page.article({ pmid: "0", doi: "" }), "");
            assert.equal(page.article({}), "", "an article without numbers belongs to nothing");
            has(page.term("Testicular torsion"), "report:torsion/early");
            has(page.measure("thyroid"), "report:thyroid/nodule");
            assert.equal(page.template("normal-us-abdomen"), "");
            for (const id of templates.keys()) assert.doesNotMatch(page.template(id), /undefined|\[object/, id);
            for (const one of all) assert.doesNotMatch(page.lesson(one), /undefined|\[object/, one.id);
        """
        done = subprocess.run([shutil.which("node"), "-e", script], capture_output=True, text=True, encoding="utf-8", timeout=60, cwd=ROOT)
        self.assertEqual(done.returncode, 0, done.stderr[-1800:])

    def test_the_page_keeps_nothing_and_asks_nobody(self):
        self.assertNotRegex((WEB / "related.js").read_text(encoding="utf-8"), r"\bfetch\(|\bask\(|localStorage|sessionStorage|style=")

    def test_every_button_has_a_page_to_open(self):
        script = (WEB / "app.js").read_text(encoding="utf-8")
        for kind in ("report", "lesson", "history", "figures", "articles", "terms"):
            self.assertRegex(script, rf"\b{kind}: \[\"")
        self.assertIn('kind === "normals"', script)


if __name__ == "__main__":
    unittest.main()
