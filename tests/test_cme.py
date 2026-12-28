"""Self-study lessons: their form, their evidence, results, and the service behind the new pages."""
import copy
import http.client
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import threading
import unittest
from unittest.mock import patch

from sana_kernel import web_server
from sana_kernel.channels import Assistant, Channel
from sana_kernel.cme import PASS_MARK, Academy, LessonError, check_lesson, cited_quotes, missing_cited, missing_quotes, part_files, quotes_of, read_part, read_shipped
from sana_kernel.provenance import ProvenanceError
from sana_kernel.reader import Reader, read_document
from sana_kernel.shelf import Shelf
from test_article_intake import DOI, Providers
from test_channels import Site

ROOT = Path(__file__).resolve().parents[1]
SHIPPED = read_shipped(ROOT / "web" / "cme-lessons.js")


def document_for(lesson, *, without=""):
    quotes = [quote for quote in quotes_of(lesson) if quote != without]
    return {"abstract": [{"heading": "", "text": "Intro [1,2]."}], "sections": [{"title": "", "blocks": [{"text": quote + " [3–5]"} for quote in quotes]}], "figures": []}


class LessonFormTests(unittest.TestCase):
    def test_the_lessons_that_come_with_the_program_have_the_required_form(self):
        self.assertGreaterEqual(len(SHIPPED), 4)
        self.assertEqual(len({lesson["id"] for lesson in SHIPPED}), len(SHIPPED))
        for lesson in SHIPPED:
            with self.subTest(lesson["id"]):
                if lesson["source"]["kind"] == "article":
                    self.assertEqual(lesson["source"]["licence"][0], "CC BY 4.0")
                self.assertGreaterEqual(len(lesson["questions"]) * 6, lesson["minutes"])
                self.assertGreaterEqual(sum("ask" in block for part in lesson["sections"] for block in part["blocks"]), 2)
                # The right answer does not stand in one favourite place, and every outcome is tested.
                self.assertGreaterEqual(len({question["answer"] for question in lesson["questions"]}), 3)
                self.assertEqual({question["outcome"] for question in lesson["questions"]}, set(range(len(lesson["outcomes"]))))
                self.assertIn("No person has reviewed it yet", lesson["disclosure"]["authors"][0])
                self.assertEqual(lesson["responsible"], "")

    def test_a_lesson_without_a_required_part_is_refused(self):
        changes = {"format": "x", "id": "Lesson 1", "expires": "2020-01-01", "minutes": 20, "title": ["only English"], "needs": ["", ""], "outcomes": [["a", "b"]], "points": [],
                   "questions": SHIPPED[0]["questions"][:4], "references": [], "disclosure": {}, "sections": [], "source": {**SHIPPED[0]["source"], "licence": ["All rights reserved", "https://example.org/"]}}
        for name, value in changes.items():
            with self.subTest(name), self.assertRaises(LessonError):
                check_lesson({**SHIPPED[0], name: value})
        for place, change in ((0, {"answer": 9}), (1, {"options": [["same", "a"], ["Same", "b"], ["c", "c"]]}), (2, {"outcome": 7}), (3, {"quote": "short"})):
            broken = copy.deepcopy(SHIPPED[0])
            broken["questions"][place].update(change)
            with self.subTest(change), self.assertRaises(LessonError):
                check_lesson(broken)
        foreign = copy.deepcopy(SHIPPED[0])
        next(block for part in foreign["sections"] for block in part["blocks"] if "figure" in block)["figure"]["image"] = "https://example.org/a.jpg"
        with self.assertRaises(LessonError):
            check_lesson(foreign)

    def test_what_is_not_known_is_left_out(self):
        self.assertNotIn("accredited", check_lesson({**SHIPPED[0], "accredited": True}))

    def test_a_quotation_must_stand_in_the_article(self):
        lesson = SHIPPED[0]
        self.assertEqual(missing_quotes(lesson, document_for(lesson)), [])
        gone = lesson["questions"][0]["quote"]
        self.assertEqual(missing_quotes(lesson, document_for(lesson, without=gone)), [gone])


    def test_the_batch_files_are_loaded_after_the_first_lessons(self):
        html = (ROOT / "web" / "index.html").read_text(encoding="utf-8")
        place = html.index('src="./cme-lessons.js"')
        files = part_files(ROOT / "web" / "cme-lessons.js")
        self.assertEqual(len(files), 20)
        for path in files:
            self.assertGreater(html.index(f'src="./cme/{path.name}"'), place, path.name)
        self.assertLess(html.index('src="./cme/c20.js"'), html.index('src="./cme.js"'))

    def test_a_lesson_for_a_report_condition_links_it_and_explains_every_option(self):
        new = [lesson for path in part_files(ROOT / "web" / "cme-lessons.js") for lesson in map(check_lesson, read_part(path))]
        for lesson in new:
            with self.subTest(lesson["id"]):
                self.assertEqual(lesson["id"], f"cme-tpl-{lesson['links']['condition']}")
                self.assertTrue(lesson["links"]["variants"])
                self.assertTrue(all(ref.get("level") and ref.get("level_by") for ref in lesson["references"]))
                for question in lesson["questions"]:
                    self.assertEqual(len(question["reasons"]), len(question["options"]))
                    self.assertIn("refs", question)
                # A quotation from an abstract, which is not under an open licence, stays short.
                for quote, refs in cited_quotes(lesson):
                    if not all(lesson["references"][ref - 1].get("pmcid") for ref in refs):
                        self.assertLessEqual(len(quote.split()), 45, quote)
        self.assertEqual(len({lesson["links"]["condition"] for lesson in new}), len(new))

    def test_links_classifications_and_abstract_sources_have_their_form(self):
        lesson = copy.deepcopy(SHIPPED[0])
        lesson["links"] = {"condition": "torsion", "compares": ["epididymitis"], "variants": ["torsion/typical"]}
        lesson["classifications"] = [{"name": ["Grade", "Độ"], "version": "UTD 2014", "ref": 1}]
        lesson["references"][0].update({"level": "OCEBM 2011 level 5", "level_by": "AI", "design": "narrative review"})
        checked = check_lesson(lesson)
        self.assertEqual((checked["links"]["condition"], checked["classifications"][0]["version"], checked["references"][0]["level_by"]), ("torsion", "UTD 2014", "AI"))
        for broken in ({"condition": "torsion", "compares": ["torsion"], "variants": ["torsion/typical"]}, {"condition": "torsion", "variants": []},
                       {"condition": "Torsion", "variants": ["torsion/typical"]}, {"condition": "torsion", "variants": ["typical"]}):
            with self.subTest(broken), self.assertRaises(LessonError):
                check_lesson({**lesson, "links": broken})
        with self.assertRaises(LessonError):
            check_lesson({**lesson, "references": [{**lesson["references"][0], "level_by": ""}]})
        with self.assertRaises(LessonError):
            check_lesson({**lesson, "questions": [{**question, "reasons": [["only one", "chỉ một"]]} for question in lesson["questions"]]})
        abstracts = {**lesson, "source": {"kind": "abstracts", "pmid": "123", "doi": "", "pmcid": "", "title": "T", "authors": "A", "journal": "J", "year": "2020",
                                          "licence": ["PubMed abstract, quoted briefly", "https://pubmed.ncbi.nlm.nih.gov/123/"]}}
        with self.assertRaises(LessonError):
            check_lesson(abstracts)  # it still shows a figure
        abstracts["sections"] = [{**part, "blocks": [block for block in part["blocks"] if "figure" not in block]} for part in abstracts["sections"]]
        self.assertEqual(check_lesson(abstracts)["source"]["kind"], "abstracts")

    def test_a_quotation_is_looked_up_in_the_reference_it_cites(self):
        lesson = copy.deepcopy(SHIPPED[0])
        lesson["references"].append({"text": "Second. J, 2020.", "pmid": "2"})
        lesson["questions"][0]["refs"] = [2]
        checked = check_lesson(lesson)
        first = document_for(checked)
        second = {"abstract": [{"heading": "", "text": checked["questions"][0]["quote"]}]}
        self.assertEqual(missing_cited(checked, {1: first, 2: second}), [])
        self.assertEqual(missing_cited(checked, {1: first, 2: {"abstract": []}}), [checked["questions"][0]["quote"]])


    def test_a_paragraph_marks_what_its_sources_support(self):
        lesson = copy.deepcopy(SHIPPED[0])
        lesson["references"].append({"text": "Second. J, 2020.", "pmid": "2"})
        quote = lesson["questions"][0]["quote"]
        good = {"prose": ["The first source says so [1], and a second agrees [2]. This sentence is the writer's.", "Nguồn thứ nhất nói vậy [1], nguồn thứ hai đồng ý [2]. Câu này là của người viết."],
                "cites": [{"ref": 1, "quote": quote}, {"ref": 2, "quote": "A second source says the same thing."}]}
        lesson["sections"][0]["blocks"].append(good)
        checked = check_lesson(lesson)
        self.assertIn((quote, [1]), cited_quotes(checked))
        self.assertIn(("A second source says the same thing.", [2]), cited_quotes(checked))
        for broken in ({**good, "prose": ["Only one mark [1].", "Chỉ một số [1]."]},  # a quotation is not marked
                       {**good, "prose": [good["prose"][0], "Thiếu số."]},  # the languages differ
                       {**good, "cites": []}, {**good, "cites": [{"ref": 9, "quote": quote}]}):
            with self.subTest(broken), self.assertRaises(LessonError):
                check_lesson({**lesson, "sections": [{**lesson["sections"][0], "blocks": [broken]}]})
        table = {"table": {"caption": ["Look-alikes", "Bệnh giống"], "head": [["Sign", "Dấu hiệu"], ["A", "A"]], "rows": [[["Vessels", "Mạch"], ["Wrapped [1]", "Bị ôm [1]"]]]}}
        self.assertTrue(check_lesson({**lesson, "sections": [{**lesson["sections"][0], "blocks": [table]}]}))
        for broken in ({"table": {**table["table"], "rows": [[["Vessels", "Mạch"]]]}},  # a row misses a column
                       {"table": {**table["table"], "rows": [[["Vessels", "Mạch"], ["Wrapped [7]", "Bị ôm [7]"]]]}}):
            with self.subTest(broken), self.assertRaises(LessonError):
                check_lesson({**lesson, "sections": [{**lesson["sections"][0], "blocks": [broken]}]})


class AcademyTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.path = Path(tmp.name) / "learning.sqlite3"
        self.academy = Academy(self.path, SHIPPED)
        self.right = [question["answer"] for question in SHIPPED[0]["questions"]]

    def test_opening_the_page_keeps_nothing(self):
        self.assertEqual((self.academy.own(), self.academy.records()), ([], {}))
        self.assertFalse(self.path.exists())

    def test_the_best_result_counts_and_the_pass_mark_is_checked_here(self):
        wrong = [(answer + 1) % 4 for answer in self.right]
        number = SHIPPED[0]["id"]
        self.assertFalse(self.academy.attempt(number, wrong[:2] + self.right[2:], 60)["passed"])
        self.assertTrue(self.academy.attempt(number, wrong[:1] + self.right[1:], 60)["passed"])
        record = self.academy.records()[number]
        self.assertEqual((record["best"], record["total"], record["passed"], record["tries"]), (4, 5, True, 2))
        self.assertEqual(PASS_MARK, 80)
        for answers in (self.right[:3], None, ["1"] * 5):
            with self.assertRaises(LessonError):
                self.academy.attempt(number, answers, 1)

    def test_feedback_asks_about_bias(self):
        number = SHIPPED[0]["id"]
        self.academy.attempt(number, self.right, 1)
        self.academy.feedback(number, {"outcomes": 5, "level": 4, "useful": 4, "bias": 5}, "Clear")
        self.assertTrue(self.academy.records()[number]["feedback"])
        with self.assertRaises(LessonError):
            self.academy.feedback(number, {"outcomes": 5, "level": 4, "useful": 4}, "")

    def test_an_added_lesson_shows_the_quotations_that_were_not_found(self):
        lesson = {**SHIPPED[0], "id": "cme-mine-1"}
        gone = lesson["questions"][0]["quote"]
        self.assertEqual(self.academy.add(lesson, document_for(lesson, without=gone))["missing"], [gone])
        # Without the article nothing is confirmed.
        self.assertEqual(self.academy.add(lesson, None)["missing"], quotes_of(check_lesson(lesson)))
        self.assertEqual([own["id"] for own in self.academy.own()], ["cme-mine-1"])
        with self.assertRaises(LessonError):
            self.academy.add(SHIPPED[0], None)
        self.academy.remove("cme-mine-1")
        self.assertEqual(self.academy.own(), [])


class ReaderTests(unittest.TestCase):
    def setUp(self):
        contact = patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "tests@example.org"})
        contact.start()
        self.addCleanup(contact.stop)

    def test_an_open_article_is_laid_out_and_a_closed_one_gives_its_abstract(self):
        providers = Providers()
        item = {"title": "T", "doi": DOI, "pmid": "99", "by": "A. Tester", "in": "J", "year": 2024}
        opened = read_document(item, "PMC1", fetch=providers)
        self.assertEqual((opened["licence"]["name"], len(opened["figures"]), opened["problems"]), ("CC BY 4.0", 3, []))
        self.assertEqual([block["figure"] for part in opened["sections"] for block in part["blocks"] if "figure" in block], [0, 1, 2])
        providers.licence_url = providers.licence_code = ""
        closed = read_document(item, "PMC1", fetch=providers)
        self.assertEqual((closed["sections"], closed["figures"], closed["abstract"][0]["text"]), ([], [], "We studied children & infants."))

    def test_what_was_read_completely_is_remembered(self):
        calls = []
        reader = Reader(lambda item, pmcid: calls.append(pmcid) or {"problems": item["problems"]}, size=1)
        for key, problems in (("a", []), ("a", []), ("b", ["x"]), ("b", ["x"]), ("a", [])):
            reader.open(key, {"problems": problems}, key)
        self.assertEqual(calls, ["a", "b", "b"])


class ServiceTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        contact = patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "tests@example.org"})
        contact.start()
        self.addCleanup(contact.stop)
        folder = Path(self.tmp.name)
        self.images = []

        def fetch(url, **_):
            self.images.append(url)
            if url.endswith("broken.jpg"):
                raise ProvenanceError("provider HTTP failure")
            return (b"<html>" if url.endswith("page.jpg") else b"\xff\xd8 image"), url, ""
        channel = Channel(folder / "channels", Assistant(), fetch=Site(), pause=0)
        channel.sync()
        library = {"items": [{"title": "T", "vi": "", "doi": DOI, "pmid": "99", "by": "A", "in": "J", "year": 2024, "pmc": ""}], "topics": []}
        self.server = web_server.Workbench(0, ROOT / "web", library=library, inbox=folder / "community.sqlite3", store=folder / "none.sqlite3", shelf=Shelf(folder / "shelf", fetch=Providers()),
                                           channels={"assistant": channel}, fetch=fetch, reader=Reader(lambda item, pmcid="": read_document(item, pmcid, fetch=Providers())))
        thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        thread.start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)

    def ask(self, path, body=None):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=30)
        self.addCleanup(connection.close)
        connection.request("GET" if body is None else "POST", path, None if body is None else json.dumps(body), {"X-SANA-Request": "1"})
        response = connection.getresponse()
        content = response.read()
        return response.status, json.loads(content) if "json" in response.headers["Content-Type"] else content, response.headers

    def test_channels_documents_and_figures_are_served(self):
        self.assertEqual([channel["id"] for channel in self.ask("/api/channels")[1]["channels"]], ["assistant"])
        listed = self.ask("/api/channel?id=assistant")[1]
        key = listed["entries"][0]["key"]
        self.assertEqual((listed["status"]["entries"], listed["found"]), (1, None))
        self.assertEqual(self.ask(f"/api/document?channel=assistant&key={key}")[1]["note"], "images_only")
        self.assertEqual(self.ask(f"/api/document?key={DOI}")[1]["abstract"][0]["heading"], "METHODS")
        self.assertEqual(self.ask("/api/figures?source=assistant&q=torsion")[1]["total"], 1)
        self.assertEqual(self.ask("/api/latest")[1]["channels"][0]["entries"][0]["title"], "Acute testis")
        self.assertEqual(self.ask("/api/covers")[1], {"covers": {}})
        for path in ("/api/channel?id=none", "/api/document?key=10.1/none", "/api/document?channel=assistant&key=x", "/api/discussion?id=x"):
            self.assertEqual(self.ask(path)[0], 422, path)

    def test_every_figure_of_a_lesson_is_ready_to_be_discussed(self):
        found = self.ask("/api/discussion")[1]
        expected = sum("figure" in block for lesson in SHIPPED for part in lesson["sections"] for block in part["blocks"])
        self.assertEqual((found["subjects"], len(found["figures"])), ([], expected))
        # Looking does not create the community file.
        self.assertFalse(self.server.inbox.exists())
        figure = found["figures"][0]
        body = {name: figure[name] for name in ("kind", "ref", "title", "detail", "image", "link", "credit")}
        status, opened, _ = self.ask("/api/discussion/remark", {"subject": body, "name": "", "text": "Rõ ràng"})
        self.assertEqual((status, opened["id"]), (200, figure["id"]))
        self.assertEqual(self.ask("/api/discussion")[1]["subjects"][0]["remarks"], 1)
        self.assertEqual(self.ask("/api/overview")[1]["remarks"], {"remarks": 1})
        self.assertEqual(self.ask("/api/discussion/withdraw", {"id": opened["remarks"][0]["id"]})[1]["remarks"][0]["text"], "")
        self.assertEqual(self.ask("/api/discussion/remark", {"subject": body, "name": "", "text": "Gọi 0912345678"})[0], 422)

    def test_a_lesson_is_taken_answered_and_added(self):
        lesson = SHIPPED[0]
        answers = [question["answer"] for question in lesson["questions"]]
        self.assertTrue(self.ask("/api/cme/attempt", {"id": lesson["id"], "answers": answers, "seconds": 9})[1]["passed"])
        self.assertTrue(self.ask("/api/cme")[1]["records"][lesson["id"]]["passed"])
        self.assertEqual(self.ask("/api/overview")[1]["lessons"], {"held": len(SHIPPED), "passed": 1})
        mine = {**lesson, "id": "cme-mine-1", "source": {**lesson["source"], "doi": DOI, "pmcid": "PMC1"}}
        status, added, _ = self.ask("/api/cme/add", {"lesson": mine})
        # The synthetic article holds none of these quotations.
        self.assertEqual((status, len(added["missing"])), (200, added["quotes"]))
        self.assertEqual(self.ask("/api/cme/add", {"lesson": {"format": "SANA-CME"}})[0], 422)
        for action in ("attempt", "feedback"):
            for number in (None, [], {"a": 1}):  # Once a list ended the connection without an answer.
                self.assertEqual(self.ask(f"/api/cme/{action}", {"id": number})[0], 422, (action, number))
        self.assertEqual(self.ask("/api/cme/remove", {"id": "cme-mine-1"})[1], {"removed": True})

    def test_images_are_passed_on_from_the_open_collections_only(self):
        base = "https://pmc-oa-opendata.s3.amazonaws.com/PMC1.1/"
        status, body, headers = self.ask("/api/image?url=" + base + "a.jpg")
        self.assertEqual((status, body[:2], headers["Content-Type"]), (200, b"\xff\xd8", "image/jpeg"))
        self.assertEqual([self.ask("/api/image?url=" + base + name)[0] for name in ("page.jpg", "broken.jpg")], [422, 422])
        self.images.clear()
        for bad in ("http://127.0.0.1:22/", "https://example.org/a.jpg", "file:///etc/passwd", base + "../a.jpg", ""):
            self.assertEqual(self.ask("/api/image?url=" + bad)[0], 404, bad)
        self.assertEqual(self.images, [])


class VideoTests(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_slides_subtitles_and_description(self):
        script = r"""
            const fs = require("node:fs"), assert = require("node:assert");
            global.window = {};
            const parts = fs.readdirSync("web/cme").filter((name) => name.endsWith(".js")).sort().map((name) => `cme/${name}`);
            for (const file of ["cme-lessons.js", ...parts, "video.js"]) eval(fs.readFileSync(`web/${file}`, "utf8"));
            const video = window.SANA_VIDEO({ bi: (pair) => pair.join("|"), esc: String, ask: null, safeLink: (url) => url });
            for (const lesson of window.SANA_CME.filter((one) => one.source.kind !== "abstracts")) for (const side of [0, 1]) {
              const slides = video.slidesOf(lesson, side);
              assert.equal(slides.filter((slide) => slide.kind === "figure").length, lesson.sections.flatMap((part) => part.blocks).filter((block) => block.figure).length);
              const total = slides.reduce((sum, slide) => sum + slide.seconds, 0);
              assert(total > 180 && total < lesson.minutes * 60, String(total));  // a video never runs longer than the lesson
              let at = 0;
              const times = slides.map((slide) => ({ slide, from: at, to: at += slide.seconds }));
              const cues = video.captions(times);
              assert.match(cues, /^1\n00:00:00,000 --> 00:00:0\d,\d{3}\n/);
              assert(!/NaN|undefined/.test(cues));
              const text = video.description(lesson, times, side);
              assert(text.includes(`https://doi.org/${lesson.source.doi}`) && text.includes("CC BY 4.0"));
              assert(text.includes("\n0:00 ") && text.includes(side ? "chưa có bác sĩ thẩm định" : "not reviewed by a doctor"));
            }
            const closed = { ...window.SANA_CME[0], source: { ...window.SANA_CME[0].source, licence: ["CC BY-NC-ND 4.0", "https://creativecommons.org/licenses/by-nc-nd/4.0/"] } };
            assert(!video.panel(closed).includes("data-video-start"));
        """
        done = subprocess.run([shutil.which("node"), "-e", script], capture_output=True, text=True, encoding="utf-8", timeout=60, cwd=ROOT)
        self.assertEqual(done.returncode, 0, done.stderr[-2000:])


class PageTests(unittest.TestCase):
    def page(self, name):
        return (ROOT / "web" / name).read_text(encoding="utf-8")

    def test_the_pages_say_what_they_are_not(self):
        lessons = self.page("cme.js")
        for text in ("Không cấp tín chỉ CME", "chưa được công nhận", "chưa có bác sĩ thẩm định", "SANA Kernel is independent of UEMS", "không phải chứng chỉ"):
            self.assertIn(text, lessons)
        # The parts no program can give are never shown as fulfilled.
        for missing in ("Level of evidence", "Independent scientific review", "Accreditation by an authorised body"):
            self.assertRegex(lessons, r"\[false, \[\"" + missing)
        self.assertIn("Opinions, not approved knowledge", self.page("discussion.js"))
        self.assertIn("Nothing is uploaded", self.page("video.js"))

    def test_the_new_pages_ask_only_the_local_server_and_store_nothing(self):
        for name in ("documents.js", "cme.js", "video.js", "discussion.js", "today.js"):
            self.assertNotRegex(self.page(name), r"\bfetch\(|localStorage|sessionStorage|indexedDB|style=|XMLHttpRequest", name)

    def test_images_may_come_only_from_the_open_collections(self):
        policy = web_server.SECURITY_HEADERS["Content-Security-Policy"]
        self.assertEqual(re.search(r"img-src ([^;]+);", policy).group(1).split(), ["'self'", "blob:", "https://pmc-oa-opendata.s3.amazonaws.com", "https://epos.myesr.org", "https://radiologyassistant.nl"])


if __name__ == "__main__":
    unittest.main()
