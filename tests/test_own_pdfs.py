"""The reader's own PDFs, and links to free copies elsewhere. Synthetic files, no network."""
import http.client
import io
import json
import os
from pathlib import Path
import sqlite3
import tempfile
import threading
import time
import unittest
from unittest.mock import patch
import urllib.parse
import zipfile

from sana_kernel import free_copies, web_server
from sana_kernel.own_pdfs import OwnPdfError, OwnPdfs, describe
from sana_kernel.provenance import ProvenanceError
from sana_kernel.shelf import Shelf

FIRST, SECOND = "10.1234/first.1", "10.1234/second(2)"
ITEMS = {FIRST: {"title": "Appendicitis® in Children", "doi": FIRST}, SECOND: {"title": "Bowel ultrasound", "doi": SECOND},
         "pmid:7": {"title": "No number", "pmid": "7"}}


def pdf(doi="", title="", body=""):
    number = f"<prism:doi>{doi}</prism:doi><dc:identifier>doi:{doi}</dc:identifier>" if doi else ""
    return (f"%PDF-1.7\n<rdf:RDF>{number}<dc:title><rdf:Alt><rdf:li xml:lang='x-default'>{title}</rdf:li></rdf:Alt></dc:title></rdf:RDF>\n{body}").encode()


def packed(files):
    held = io.BytesIO()
    with zipfile.ZipFile(held, "w") as archive:
        for name, body in files.items():
            archive.writestr(name, body)
    return held.getvalue()


class OwnCase(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.tmp = Path(folder.name)
        self.own = OwnPdfs(self.tmp / "my-pdfs")

    def add(self, body, name="a.pdf", key=""):
        upload = self.tmp / "upload"
        upload.write_bytes(body)
        return self.own.add(upload, name, ITEMS, key)


class FilingTests(OwnCase):
    def test_a_pdf_joins_its_article_by_the_doi_in_its_metadata(self):
        for doi in (FIRST.upper(), SECOND):
            with self.subTest(doi):
                body = pdf(doi, "Any")
                answer = self.add(body)
                self.assertEqual((answer["matched"], answer["files"][0]["key"]), (1, doi.lower()))
                self.assertEqual(self.own.open(answer["files"][0]["id"]).read_bytes(), body)

    def test_a_doi_on_the_page_or_two_different_ones_file_nothing(self):
        self.assertEqual(self.add(pdf(body=f"see https://doi.org/{FIRST}"))["matched"], 0)
        self.assertEqual(self.add(pdf(FIRST) + pdf(SECOND))["matched"], 0)

    def test_the_same_title_is_only_a_suggestion(self):
        self.add(pdf("10.9999/other", "APPENDICITIS in children"))
        row, = self.own.list(ITEMS)
        self.assertEqual((row["key"], row["suggested"]), ("", [FIRST]))
        self.own.match(row["id"], FIRST, ITEMS)
        self.assertEqual(self.own.list(ITEMS)[0]["key"], FIRST)
        self.add(pdf("10.9999/other", "APPENDICITIS in children"))
        self.assertEqual(self.own.list(ITEMS)[0]["key"], FIRST, "a second upload keeps the reader's choice")

    def test_a_title_with_encoded_signs_is_kept(self):
        self.assertEqual(self.add(pdf(title="Children &lt;5 years &amp; &lt;i&gt;E. coli&lt;/i&gt;"))["files"][0]["title"], "Children <5 years & E. coli")

    def test_a_reader_may_attach_a_file_and_is_told_when_it_names_another(self):
        self.assertFalse(self.add(pdf(), key="pmid:7")["files"][0]["differs"])
        self.assertTrue(self.add(pdf(SECOND), key=FIRST)["files"][0]["differs"])
        with self.assertRaises(OwnPdfError):
            self.add(pdf(), key="10.1/unknown")

    def test_a_library_that_comes_later_finds_the_file(self):
        self.add(pdf("10.9999/later"))
        self.assertEqual(self.own.list(ITEMS)[0]["key"], "")
        self.assertEqual(self.own.list({"10.9999/later": {"title": "x"}})[0]["key"], "10.9999/later")

    def test_a_zip_is_unpacked_without_using_its_names(self):
        answer = self.add(packed({"folder/one.pdf": pdf(FIRST), "../../out.pdf": pdf(SECOND), "note.txt": b"x", "bad.pdf": b"no", "._one.pdf": b"x"}), "all.zip")
        self.assertEqual((answer["kept"], answer["matched"], [one["name"] for one in answer["refused"]]), (2, 2, ["bad.pdf"]))
        self.assertEqual({path.name for path in self.tmp.iterdir()}, {"upload", "my-pdfs"})
        self.assertEqual(list(self.own.root.glob("*.part")), [])

    def test_a_damaged_pdf_in_a_zip_does_not_stop_the_others(self):
        held = io.BytesIO()
        with zipfile.ZipFile(held, "w", zipfile.ZIP_DEFLATED) as archive:
            for number in range(3):
                archive.writestr(f"{number}.pdf", pdf(f"10.9999/{number}", body=str(list(range(900)))))
            place = archive.infolist()[1].header_offset + 45
        body = bytearray(held.getvalue())
        body[place:place + 200] = b"\xff" * 200
        answer = self.add(bytes(body))
        self.assertEqual((answer["kept"], [one["name"] for one in answer["refused"]]), (2, ["1.pdf"]))

    def test_a_file_made_to_stall_the_reading_does_not(self):
        path = self.tmp / "x.pdf"
        for body in (b"<rdf:RDF " * 200_000, b"<rdf:RDF>" + b"<prism:doi " * 100_000 + b"</rdf:RDF>", b"<rdf:RDF>" + b"<prism:doi>" * 50_000 + b" " * 90_000 + b"</rdf:RDF>",
                     b"<rdf:RDF><dc:title>" + b"<rdf:li " * 100_000 + b"</rdf:RDF>", b"/doi (10.5555/" * 100_000, b"<rdf:RDF></rdf:RDF>" * 100_000):
            path.write_bytes(b"%PDF-1.7 " + body)
            start = time.perf_counter()
            describe(path)
            self.assertLess(time.perf_counter() - start, 2, body[:30])

    def test_an_open_pdf_can_be_added_again_and_a_replaced_library_frees_it(self):
        identifier = self.add(pdf(FIRST))["files"][0]["id"]
        with self.own.open(identifier).open("rb"):
            self.assertEqual(self.add(pdf(FIRST))["kept"], 1)
            if os.name == "nt":
                with self.assertRaisesRegex(OwnPdfError, "close it"):
                    self.own.remove(identifier)
        self.assertEqual(self.own.list({})[0]["key"], "")
        self.assertEqual(self.own.list(ITEMS)[0]["key"], FIRST)

    def test_other_files_are_refused_and_leave_nothing(self):
        for body in (b"", b"text", packed({"note.txt": b"x"})):
            with self.assertRaises(OwnPdfError):
                self.add(body)
        self.assertEqual(self.own.list(ITEMS), [])
        with patch("sana_kernel.own_pdfs.MAX_FILE_BYTES", 10), self.assertRaisesRegex(OwnPdfError, "too large"):
            self.add(pdf(FIRST))
        self.assertEqual(list(self.own.root.glob("*.p*")), [])

    def test_removing_deletes_the_copy_only_and_no_other_path(self):
        identifier = self.add(pdf(FIRST))["files"][0]["id"]
        self.own.remove(identifier)
        self.assertEqual((self.own.list(ITEMS), list(self.own.root.glob("*.pdf"))), ([], []))
        self.assertTrue((self.tmp / "upload").is_file())
        for wrong in ("../upload", "", None, 5, identifier):
            with self.assertRaises(OwnPdfError):
                self.own.open(wrong)

    def test_the_document_information_is_read_too(self):
        path = self.tmp / "x.pdf"
        path.write_bytes(b"%PDF-1.4 /doi (10.5555/abc.9) /Title (T)")
        self.assertEqual(describe(path)["doi"], "10.5555/abc.9")


def work(doi, **place):
    return {"doi": f"https://doi.org/{doi}", "best_oa_location": {
        "is_oa": True, "landing_page_url": "http://j.example/1", "license": None, "source": {"display_name": "J"}, **place} if place else None}


class ElsewhereTests(OwnCase):
    def setUp(self):
        super().setUp()
        self.asked, self.works, self.refuse = [], [], False
        self.shelf = Shelf(self.tmp / "shelf", fetch=self.fetch)

    def fetch(self, url, **_kwargs):
        self.asked.append(url)
        if self.refuse:
            raise ProvenanceError("status=429")
        return json.dumps({"results": self.works}).encode(), url, ""

    def ask(self, *dois):
        self.shelf.ask_elsewhere([{"doi": doi} for doi in dois])

    def test_a_licence_and_free_reading_are_kept_apart(self):
        self.works = [work("10.1234/a", license="cc-by"), work("10.1234/b", license=None), work("10.1234/c", license="other-oa"), work("10.1234/d")]
        self.ask("10.1234/A", "10.1234/b", "10.1234/c", "10.1234/d", "10.1234/unknown")
        found = self.shelf.elsewhere()
        self.assertEqual({doi: (one["kind"], one["licence"]) for doi, one in found.items()},
                         {"10.1234/a": ("licensed", "CC BY"), "10.1234/b": ("free", ""), "10.1234/c": ("free", "")})
        self.assertEqual(found["10.1234/a"]["url"], "https://j.example/1")

    def test_only_dois_are_sent_and_not_again_for_a_month(self):
        with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "ops@example.org"}):
            self.ask("10.1234/a", "10.1234/x,y", "", "not a doi")
            self.ask("10.1234/a")
        self.assertEqual(len(self.asked), 1)
        asked = urllib.parse.parse_qs(urllib.parse.urlsplit(self.asked[0]).query)
        self.assertEqual(asked["filter"], ["doi:10.1234/a"])
        self.assertNotIn("ops", self.asked[0])

    def test_a_refusal_ends_the_round(self):
        self.refuse = True
        with self.assertRaises(ProvenanceError):
            self.ask(*(f"10.1234/{n}" for n in range(free_copies.BATCH * 3)))
        self.assertEqual(len(self.asked), 1)

    def test_an_article_on_the_shelf_is_not_asked_about_or_listed(self):
        self.shelf.record("10.1234/a", "PMC1", {"licence": ["CC BY 4.0", "x"], "source": "PMC1.1/PMC1.1.pdf", "md5": "0", "bytes": 1}, "text")
        self.ask("10.1234/a")
        self.assertEqual((self.asked, self.shelf.elsewhere()), ([], {}))

    def test_an_unsafe_link_is_left_out(self):
        for url in ("javascript:alert(1)", "https://user:x@j.example/", "", "http://["):
            self.assertEqual(free_copies.read(work("10.1234/a", landing_page_url=url))["kind"], "", url)


class ServingTests(OwnCase):
    def setUp(self):
        super().setUp()
        shelf = Shelf(self.tmp / "data" / "shelf", fetch=lambda *_a, **_k: self.fail("no network"))
        self.server = web_server.Workbench(0, self.tmp, library={"items": list(ITEMS.values())}, shelf=shelf, inbox=self.tmp / "data" / "inbox.sqlite3")
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)

    def ask(self, path, body=None, **headers):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=30)
        self.addCleanup(connection.close)
        connection.request("GET" if body is None else "POST", path, body, {"X-SANA-Request": "1", **headers})
        response = connection.getresponse()
        return response.status, response.read()

    def test_from_upload_to_reading_and_removal(self):
        body = pdf(FIRST, "T")
        status, answer = self.ask("/api/own?name=b%C3%A0i.pdf&key=", body)
        self.assertEqual((status, json.loads(answer)["files"][0]["name"]), (200, "bài.pdf"))
        row, = json.loads(self.ask("/api/shelf")[1])["own"]
        self.assertEqual(row["key"], FIRST)
        self.assertEqual(self.ask(f"/own/{row['id']}.pdf"), (200, body))
        self.assertEqual(self.ask(f"/own/{row['id']}.pdf", **{"Sec-Fetch-Site": "cross-site"})[0], 404)
        self.assertEqual(self.ask("/api/own/match", json.dumps({"id": row["id"], "key": "x"}))[0], 422)
        self.assertEqual(self.ask("/api/own/remove", json.dumps({"id": row["id"]}))[0], 200)
        self.assertEqual(self.ask(f"/own/{row['id']}.pdf")[0], 404)

    def test_refusals(self):
        self.assertEqual(self.ask("/api/own?name=a.pdf", b"text")[0], 422)
        self.assertEqual(self.ask("/api/own?name=a.pdf", b"")[0], 413)
        self.assertEqual(self.ask("/api/own?name=a.pdf", b"", **{"X-SANA-Request": ""})[0], 403)

    def test_own_files_stay_out_of_everything_that_is_shared(self):
        self.ask("/api/own?name=secret.pdf", pdf(FIRST, "Private title"))
        for path in ("/api/library", "/api/search?q=private", "/api/overview"):
            answer = self.ask(path)[1]
            self.assertNotIn(b"secret.pdf", answer, path)
            self.assertNotIn(b"Private title", answer, path)
        db = sqlite3.connect(self.server.shelf.database)
        self.addCleanup(db.close)
        self.assertEqual(db.execute("SELECT COUNT(*) FROM articles").fetchone()[0], 0)
        self.assertEqual(self.server.own.root, self.tmp / "data" / "my-pdfs")


if __name__ == "__main__":
    unittest.main()
