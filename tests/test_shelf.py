"""PDF shelf: which PDFs may be kept, and that they are kept unchanged. No network."""
import hashlib
import http.client
import json
import os
from pathlib import Path
import tempfile
import threading
import unittest
from unittest.mock import patch
import urllib.parse

from sana_kernel import web_server
from sana_kernel.provenance import ProvenanceError
from sana_kernel.shelf import Shelf, ShelfError, download_file, item_key
from test_article_intake import CC_BY, DOI, Providers, figure

PDF = b"%PDF-1.7 synthetic"
ITEM = {"doi": DOI, "pmid": "99", "pmc": "PMC1"}


class Dataset(Providers):
    """The synthetic article with a PDF, and PubMed's summary of it."""

    def __init__(self):
        super().__init__()
        self.files.append("PMC1.2.pdf")
        self.pdf = PDF
        self.retracted_in_dataset = False
        self.pubtype, self.concern, self.summary_pmcid = ["Journal Article"], [], "PMC1"
        self.pubmed_down = False
        self.downloads = []
        self.text = ("Journal\nAuthor a.b@example.org\nLicense: CC BY\nAn appendicolith was seen on "
                     "ultrasound in children.\nReferences\n1 Intussusception outcomes\n")

    def __call__(self, url, **kwargs):
        path = urllib.parse.urlsplit(url).path
        if "eutils" in url and self.pubmed_down:
            raise ProvenanceError("PubMed is unreachable")
        if path.endswith("esummary.fcgi"):
            record = {"pubtype": self.pubtype, "articleids": [{"idtype": "pmc", "value": self.summary_pmcid}]}
            return json.dumps({"result": {"99": record}}).encode(), url, ""
        if path.endswith("esearch.fcgi") and "concern" in url:
            return json.dumps({"esearchresult": {"idlist": self.concern}}).encode(), url, ""
        if path.endswith(".txt"):
            return self.text.encode(), url, ""
        body = super().__call__(url, **kwargs)
        if path.endswith(".json"):
            info = {**json.loads(body[0]), "pmid": 99, "is_retracted": self.retracted_in_dataset,
                    "text_url": "s3://pmc-oa-opendata/PMC1.2/PMC1.2.txt?md5=0",
                    "pdf_url": f"s3://pmc-oa-opendata/PMC1.2/PMC1.2.pdf?md5={hashlib.md5(PDF).hexdigest()}"}
            return json.dumps(info).encode(), url, ""
        return body

    def download(self, url, destination, _limit):
        self.downloads.append(url)
        destination.write_bytes(self.pdf)
        return hashlib.md5(self.pdf).hexdigest()


class ShelfCase(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        environment = patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "ops@example.org"})
        environment.start()
        self.addCleanup(environment.stop)
        self.dataset = Dataset()
        self.root = Path(self.tmp.name) / "shelf"
        self.shelf = self.new_shelf()

    def new_shelf(self, **options):
        return Shelf(self.root, fetch=self.dataset, download=self.dataset.download, **options)


class KeepingTests(ShelfCase):
    def test_an_openly_licensed_pdf_is_kept_unchanged(self):
        result = self.shelf.sync([ITEM])
        self.assertEqual((result["found"], result["saved"], result["problem"]), (1, 1, ""))
        entry = self.shelf.entries()[DOI]
        self.assertEqual((entry["licence"][0], entry["saved"]), ("CC BY 4.0", True))
        self.assertEqual(self.shelf.open("PMC1").read_bytes(), PDF)
        self.assertEqual(self.dataset.downloads, ["https://pmc-oa-opendata.s3.amazonaws.com/PMC1.2/PMC1.2.pdf"])

    def test_nothing_is_kept_without_a_confirmed_licence(self):
        cases = {"licence differs": {"licence_code": "CC BY-NC"}, "no licence in the article": {"licence_url": "Free to read"},
                 "another article": {"pmc_doi": "10.1234/other"}, "retracted": {"retracted_in_dataset": True}}
        for name, changes in cases.items():
            with self.subTest(name), tempfile.TemporaryDirectory() as folder:
                dataset = Dataset()
                for field, value in changes.items():
                    setattr(dataset, field, value)
                shelf = Shelf(Path(folder) / "s", fetch=dataset, download=dataset.download)
                self.assertEqual(shelf.sync([ITEM])["found"], 0)
                self.assertEqual(dataset.downloads, [])
                with self.assertRaises(ShelfError):
                    shelf.open("PMC1")

    def test_a_waiver_for_the_data_does_not_hide_the_licence_of_the_article(self):
        # The wording of BioMed Central: CC BY for the article, CC0 for its data.
        self.dataset.licence_url = f"{CC_BY}</license-p><license-p>https://creativecommons.org/publicdomain/zero/1.0/"
        self.assertEqual(self.shelf.sync([ITEM])["found"], 1)
        self.assertEqual(self.shelf.entries()[DOI]["licence"][0], "CC BY 4.0")

    def test_two_licences_of_the_article_are_still_not_a_confirmation(self):
        self.dataset.licence_url = f"{CC_BY}</license-p><license-p>https://creativecommons.org/licenses/by-nc/4.0/"
        self.assertEqual(self.shelf.sync([ITEM])["found"], 0)

    def test_closed_articles_are_looked_at_again_once_after_the_rules_change(self):
        self.shelf.record(DOI, "PMC1", None, "")
        with self.shelf._connect() as db:
            db.execute("PRAGMA user_version = 0")
        self.assertEqual(self.new_shelf().sync([ITEM])["found"], 1)
        self.shelf.record(DOI, "PMC1", None, "")
        self.assertEqual(self.new_shelf().sync([ITEM])["found"], 0)

    def test_an_article_without_a_doi_is_matched_by_its_pmid(self):
        self.shelf.sync([{"doi": "", "pmid": "99", "pmc": "PMC1"}, {"doi": "", "pmid": "98", "pmc": "PMC1"}])
        self.assertEqual(list(self.shelf.entries()), ["pmid:99"])

    def test_a_damaged_or_foreign_file_is_refused(self):
        for content in (PDF + b"changed", b"<html>login</html>"):
            self.dataset.pdf = content
            self.assertEqual(self.shelf.sync([ITEM])["saved"], 0)
            with self.assertRaisesRegex(ShelfError, "checksum"):
                self.shelf.open("PMC1")
        self.assertEqual(list((self.root / "pdf").iterdir()), [])

    def test_the_space_limit_stops_automatic_saving_but_not_reading(self):
        shelf = self.new_shelf(limit_bytes=0)
        self.dataset.files = {"PMC1.2.pdf": 18}
        with patch.object(Shelf, "_room_for", return_value=False):
            self.assertEqual(shelf.sync([ITEM])["saved"], 0)
        self.assertEqual(shelf.open("PMC1").read_bytes(), PDF)

    def test_a_second_start_asks_and_downloads_nothing(self):
        self.shelf.sync([ITEM])
        calls, downloads = len(self.dataset.calls), len(self.dataset.downloads)
        self.assertEqual(self.new_shelf().sync([ITEM])["saved"], 1)
        self.assertEqual((len(self.dataset.calls), len(self.dataset.downloads)), (calls, downloads))

    def test_only_the_open_dataset_is_ever_downloaded_from(self):
        for url in ("https://example.org/a.pdf", "http://pmc-oa-opendata.s3.amazonaws.com/a.pdf", "file:///etc/passwd",
                    "https://pmc-oa-opendata.s3.amazonaws.com.example.org/a.pdf"):
            with self.assertRaisesRegex(ShelfError, "only taken"):
                download_file(url, self.root / "x", 10)


class FullTextTests(ShelfCase):
    def found(self, query):
        return [hit["key"] for hit in self.shelf.search(query)]

    def test_words_inside_the_article_are_found_and_quoted(self):
        self.shelf.sync([ITEM])
        self.assertEqual(self.found("child ultrasound appendicol"), [DOI])
        self.assertIn("\x02appendicolith\x03", self.shelf.search("appendicolith")[0]["quote"])
        self.assertEqual(self.found("appendicolith fracture"), [])

    def test_british_and_american_spelling_find_each_other(self):
        self.dataset.text = "\nLicense: x\nPaediatric tumour with oedema and a hematoma near the oesophagus.\n"
        self.shelf.sync([ITEM])
        for query in ("pediatric tumor", "paediatric tumours", "edema", "haematoma", "esophagus"):
            self.assertEqual(self.found(query), [DOI], query)

    def test_references_names_and_addresses_are_not_searched(self):
        self.shelf.sync([ITEM])
        for query in ("intussusception", "example", "Journal"):
            self.assertEqual(self.found(query), [], query)

    def test_search_syntax_from_a_reader_is_only_text(self):
        self.shelf.sync([ITEM])
        for query in ('"', "NOT children", "body:children", "child* OR", "(", "a-b", "", "'; DROP TABLE texts; --", "\x00"):
            with self.subTest(query):
                self.shelf.search(query)
        self.assertEqual(self.found("children"), [DOI])

    def test_text_is_kept_only_under_an_open_licence(self):
        self.dataset.licence_code = ""
        self.shelf.sync([ITEM])
        self.assertEqual(self.found("children"), [])

    def test_an_article_opened_before_the_check_is_still_indexed(self):
        self.shelf.check(ITEM, "PMC1")
        entry = {**self.shelf.entries()[DOI], "source": "PMC1.2/PMC1.2.pdf", "md5": hashlib.md5(PDF).hexdigest()}
        other = Shelf(self.root.parent / "second", fetch=self.dataset, download=self.dataset.download)
        other.record(DOI, "PMC1", entry)
        self.assertEqual(other.search("children"), [])
        other.sync([ITEM])
        self.assertEqual([hit["key"] for hit in other.search("children")], [DOI])
        other.record(DOI, "PMC1", entry)
        self.assertTrue(other.entries()[DOI]["saved"])
        self.assertEqual(len(other.search("children")), 1)

    def test_text_goes_when_the_licence_is_no_longer_confirmed(self):
        self.shelf.sync([ITEM])
        self.dataset.licence_code = ""
        self.shelf.check(ITEM, "PMC1")
        self.assertEqual(self.found("children"), [])
        with self.assertRaises(ShelfError):
            self.shelf.open("PMC1")


class PubMedTests(ShelfCase):
    def test_retractions_and_concerns_are_reported(self):
        self.dataset.pubtype = ["Journal Article", "Retracted Publication"]
        self.shelf.sync([ITEM])
        self.assertEqual(self.shelf.notices(), {"99": "retracted"})

    def test_an_expression_of_concern_is_reported(self):
        self.dataset.concern = ["99"]
        self.shelf.sync([ITEM])
        self.assertEqual(self.shelf.notices(), {"99": "concern"})

    def test_pubmed_supplies_a_missing_pmc_number(self):
        self.assertEqual(self.shelf.sync([{**ITEM, "pmc": ""}])["saved"], 1)

    def test_without_pubmed_the_known_pmc_numbers_still_work(self):
        self.dataset.pubmed_down = True
        result = self.shelf.sync([ITEM])
        self.assertEqual(result["saved"], 1)
        self.assertIn("unreachable", result["problem"])
        self.assertEqual(self.shelf.notices(), {})


class FigureTests(ShelfCase):
    ORDER = {DOI: 0}

    def figures(self, query="", **wanted):
        titles = {DOI: "Synthetic chest imaging in children"}
        return self.shelf.figures(query, wanted, self.ORDER, titles=titles)

    def test_open_figures_are_listed_with_their_source(self):
        self.shelf.sync([ITEM], save=False)
        found = self.figures()
        self.assertEqual((found["total"], found["unread"], self.shelf.status()["figures"]), (2, 0, 2))
        first = found["figures"][0]
        self.assertEqual((first["label"], first["kind"], first["regions"], first["ages"]), ("Fig. 1", "radiograph", ["Chest"], ["preschool"]))
        self.assertTrue(first["image"].endswith("/PMC1.2/fig1.jpg"))
        self.assertEqual((first["pmcid"], first["licence"][0]), ("PMC1", "CC BY 4.0"))
        self.assertEqual(found["counts"]["kind"], {"radiograph": 1, "flowchart": 1})

    def test_captions_and_titles_are_searched(self):
        self.shelf.sync([ITEM], save=False)
        self.assertEqual([f["label"] for f in self.figures("pneumonia")["figures"]], ["Fig. 1"])
        self.assertEqual([f["label"] for f in self.figures("patient selection")["figures"]], ["Fig. 2"])
        self.assertEqual(self.figures("synthetic")["total"], 2)  # From the title.
        self.assertEqual(self.figures('nothing "AND')["total"], 0)
        self.assertEqual(self.figures(kind="flowchart")["total"], 1)
        self.assertEqual(self.figures(kind="flowchart", region="Chest")["total"], 0)

    def test_figures_that_may_not_be_shown_are_left_out(self):
        self.dataset.body = (figure(1, "Chest radiograph. Reproduced with permission from a publisher.")
                             + figure(2, "Chest radiograph of a child."))
        self.shelf.sync([ITEM], save=False)
        self.assertEqual([f["label"] for f in self.figures()["figures"]], ["Fig. 2"])
        self.assertEqual(self.shelf.figures("", {}, self.ORDER, [DOI])["total"], 0)
        self.dataset.licence_code = "CC BY-NC"
        self.shelf.check(ITEM, "PMC1")
        self.assertEqual((self.figures()["total"], self.shelf.status()["figures"]), (0, 0))

    def test_photographs_of_patients_are_shown_only_on_request(self):
        self.dataset.body = figure(1, "Clinical photograph of an infant.") + figure(2, "Chest radiograph of a child.")
        self.shelf.sync([ITEM], save=False)
        found = self.figures()
        self.assertEqual((found["total"], found["held_back"], found["figures"][0]["label"]), (1, 1, "Fig. 2"))
        self.assertEqual(self.figures(kind="clinical_photograph")["figures"][0]["label"], "Fig. 1")

    def test_a_shelf_from_before_the_figure_library_is_read_once(self):
        self.shelf.sync([ITEM], save=False)
        with self.shelf._connect() as db:
            for table in ("figures", "figure_reads", "captions"):
                db.execute(f"DELETE FROM {table}")
        self.assertEqual(self.figures()["unread"], 1)
        self.shelf.sync([ITEM], save=False)
        self.assertEqual((self.figures()["total"], self.figures()["unread"]), (2, 0))
        self.dataset.calls.clear()
        self.shelf.sync([ITEM], save=False)
        self.assertEqual([url for url in self.dataset.calls if "pmc-oa" in url], [])


class ServingTests(ShelfCase):
    def setUp(self):
        super().setUp()
        self.shelf.check(ITEM, "PMC1")
        analyze = lambda doi: {"article": {"doi": doi, "pmid": "5"}, "pdf": {
            "pmcid": "PMC7", "source": "PMC7.1/PMC7.1.pdf", "md5": hashlib.md5(PDF).hexdigest(), "bytes": 18,
            "licence": ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"]}}
        self.server = web_server.Workbench(0, self.root, analyze=analyze, shelf=self.shelf)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)

    def get(self, path, **headers):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=30)
        self.addCleanup(connection.close)
        connection.request("GET", path, headers={name.replace("_", "-"): value for name, value in headers.items()})
        response = connection.getresponse()
        return response.status, response.read(), response.headers

    def test_a_link_opens_the_pdf_even_before_it_was_saved(self):
        status, body, headers = self.get("/pdf/PMC1.pdf", Sec_Fetch_Site="same-origin")
        self.assertEqual((status, body, headers["Content-Type"]), (200, PDF, "application/pdf"))
        self.assertIn("inline", headers["Content-Disposition"])

    def test_other_pages_and_other_paths_get_nothing(self):
        self.assertEqual(self.get("/pdf/PMC1.pdf", Sec_Fetch_Site="cross-site")[0], 404)
        for path in ("/pdf/PMC2.pdf", "/pdf/../shelf.sqlite3", "/pdf/PMC1.pdf/x", "/pdf/%2e%2e/shelf.sqlite3"):
            self.assertEqual(self.get(path)[0], 404, path)
        self.assertEqual(self.dataset.downloads, [])

    def test_an_analysed_article_joins_the_shelf(self):
        self.assertEqual(self.get("/api/article?doi=10.1/new", X_SANA_Request="1")[0], 200)
        self.assertEqual(self.get("/pdf/PMC7.pdf")[1], PDF)

    def test_the_page_gets_figures_with_their_article(self):
        allowed = {"X_SANA_Request": "1"}
        self.assertEqual(self.get("/api/figures")[0], 403)
        self.assertEqual(self.get("/api/figures", **allowed)[0], 404)
        self.server.library = {"items": [{**ITEM, "title": "A title", "by": "A. Tester", "in": "J", "year": 2024}]}
        answer = json.loads(self.get("/api/figures?q=pneumonia&kind=radiograph&from=x", **allowed)[1])
        self.assertEqual((answer["total"], answer["figures"][0]["article"]["title"]), (1, "A title"))
        self.assertEqual(json.loads(self.get("/api/figures?from=5", **allowed)[1])["figures"], [])
        with self.shelf._connect() as db:
            db.execute("INSERT INTO pubmed VALUES('99', '', 'retracted', '2026-01-01')")
        self.assertEqual(json.loads(self.get("/api/figures", **allowed)[1])["total"], 0)

    def test_the_page_can_follow_the_shelf(self):
        answer = json.loads(self.get("/api/shelf", X_SANA_Request="1")[1])
        self.assertEqual((answer["status"]["found"], list(answer["articles"])), (1, [item_key(ITEM)]))
        self.assertEqual(self.get("/api/shelf")[0], 403)


if __name__ == "__main__":
    unittest.main()
