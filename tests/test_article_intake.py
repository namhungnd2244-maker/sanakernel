"""Reading an article by DOI: synthetic provider answers, no network."""
import contextlib
import http.client
import io
import json
import os
import socket
from pathlib import Path
import tempfile
import threading
import time
import unittest
from unittest.mock import patch
import urllib.parse

from sana_kernel import web_server
from sana_kernel.article_intake import IntakeError, analyze_article, classify_caption, find_by_title, parse_doi, parse_reference
from sana_kernel.provenance import ProvenanceError
from sana_kernel.visual_models import VisualAsset

DOI = "10.1234/synthetic.1"
CC_BY = "https://creativecommons.org/licenses/by/4.0/"


def figure(number, caption, *, extra="", href=None):
    return (f'<fig id="F{number}"><label>Fig. {number}</label><caption><p>{caption}</p></caption>{extra}'
            f'<graphic xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="{href or f"fig{number}"}"/></fig>')


class Providers:
    """Answers like Crossref, PubMed and the PMC open dataset for one synthetic article."""

    def __init__(self):
        self.calls = []
        self.title = "Synthetic chest imaging in children"
        self.pubmed_title = self.title + "."
        self.pmcid = "PMC1"
        self.crossref_year = self.print_year = 2024
        self.in_pubmed = True
        self.pubmed_issn, self.linking_issn = "1234-5679", ""
        self.publication_type = "Journal Article"
        self.pmc_doi = DOI
        self.licence_url = CC_BY
        self.licence_code = "CC BY"
        self.abstract = '<AbstractText Label="METHODS">We studied children &amp; infants.</AbstractText>'
        self.body = (
            figure(1, "Chest radiograph of a 4-year-old child with pneumonia.")
            + figure(2, "Flow diagram of patient selection.")
            + '<table-wrap id="T1"><label>Table 1</label><caption><p>Doses by age.</p></caption></table-wrap>')
        self.files = ["fig1.jpg", "fig2.jpg"]
        self.front = "<article-meta>"

    def __call__(self, url, **_kwargs):
        self.calls.append(url)
        parts = urllib.parse.urlsplit(url)
        if parts.hostname == "api.crossref.org":
            body = {"message": {"DOI": DOI.upper(), "title": [self.title], "container-title": ["Synthetic Journal"],
                                "ISSN": ["1234-5679"], "published-online": {"date-parts": [[self.crossref_year, 1, 2]]},
                                "author": [{"given": "A.", "family": "Tester"}], "abstract": "<jats:p>From Crossref</jats:p>"}}
        elif parts.path.endswith("esearch.fcgi"):
            body = {"esearchresult": {"idlist": ["99"] if self.in_pubmed else []}}
        elif parts.path.endswith("efetch.fcgi"):
            return (f"""<PubmedArticleSet><PubmedArticle><MedlineCitation><PMID>99</PMID><Article>
                <Journal><ISSN>{self.pubmed_issn}</ISSN><JournalIssue><PubDate><Year>{self.print_year}</Year></PubDate></JournalIssue><Title>Synthetic journal (print)</Title></Journal>
                <ArticleTitle>{self.pubmed_title}</ArticleTitle><AuthorList><Author><LastName>Tester</LastName><ForeName>A.</ForeName></Author></AuthorList><Abstract>{self.abstract}</Abstract>
                <PublicationTypeList><PublicationType>{self.publication_type}</PublicationType></PublicationTypeList>
                <ArticleDate><Year>2024</Year></ArticleDate></Article><MedlineJournalInfo><ISSNLinking>{self.linking_issn}</ISSNLinking></MedlineJournalInfo></MedlineCitation>
                <PubmedData><ArticleIdList><ArticleId IdType="doi">{DOI}</ArticleId>
                <ArticleId IdType="pmc">{self.pmcid}</ArticleId></ArticleIdList><ReferenceList><Reference><ArticleIdList>
                <ArticleId IdType="doi">10.9999/cited</ArticleId></ArticleIdList></Reference></ReferenceList></PubmedData>
                </PubmedArticle></PubmedArticleSet>""".encode(), url, "")
        elif parts.query:
            names = ["PMC1.1/PMC1.1.xml", "PMC1.2/PMC1.2.xml", "PMC1.2/PMC1.2.json", *(f"PMC1.2/{f}" for f in self.files)]
            keys = "".join(f"<Contents><Key>{name}</Key></Contents>" for name in names)
            return (f'<ListBucketResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/">{keys}</ListBucketResult>'.encode(), url, "")
        elif parts.path.endswith(".json"):
            body = {"doi": self.pmc_doi, "license_code": self.licence_code, "is_retracted": False}
        else:
            return (f"""<!DOCTYPE article><article><front>{self.front}<permissions><license>
                <license-p>{self.licence_url}</license-p></license></permissions>
                <abstract><p>From PMC</p></abstract></article-meta></front><body>{self.body}</body></article>""".encode(), url, "")
        return json.dumps(body).encode(), url, "application/json"


class IntakeCase(unittest.TestCase):
    def setUp(self):
        environment = patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "ops@example.org"})
        environment.start()
        self.addCleanup(environment.stop)
        self.providers = Providers()

    def analyze(self):
        return analyze_article(DOI, fetch=self.providers)


class ReadingTests(IntakeCase):
    def test_doi_links_are_accepted_and_other_text_is_not(self):
        for text in (DOI, f"https://doi.org/{DOI.upper()}", f"doi: {DOI}", f" https://dx.doi.org/{DOI}?x=1 "):
            self.assertEqual(parse_doi(text), DOI)
        for text in ("", "12345", "a title", "https://publisher.example/articles/5", '10.1234/"><script>', None):
            with self.subTest(text), self.assertRaises(IntakeError):
                parse_doi(text)

    def test_a_link_to_the_article_gives_its_identifier(self):
        for link, expected in {
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC13008210/": ("pmcid", "PMC13008210"),
            "pmc.ncbi.nlm.nih.gov/articles/PMC13008210/#F1": ("pmcid", "PMC13008210"),
            "https://www.ncbi.nlm.nih.gov/pmc/articles/pmc123/pdf/main.pdf": ("pmcid", "PMC123"),
            "https://europepmc.org/article/MED/41861187": ("pmid", "41861187"),
            "https://pubmed.ncbi.nlm.nih.gov/41861187/?term=x": ("pmid", "41861187"),
            "PMCID: PMC123.1": ("pmcid", "PMC123"), "PMID: 99": ("pmid", "99"),
            "https://link.springer.com/article/10.1007/s00247-023-05604-x": ("doi", "10.1007/s00247-023-05604-x"),
            "https://link.springer.com/content/pdf/10.1007/s00247-023-05604-x.pdf": ("doi", "10.1007/s00247-023-05604-x"),
            "https://pubs.rsna.org/doi/full/10.1148/radiol.220680": ("doi", "10.1148/radiol.220680"),
            "https://onlinelibrary.wiley.com/doi/10.1002/jmri.28000/full#sec-2": ("doi", "10.1002/jmri.28000"),
            "https://www.frontiersin.org/journals/pediatrics/articles/10.3389/fped.2023.1/full": ("doi", "10.3389/fped.2023.1"),
            "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0000001&type=printable": ("doi", "10.1371/journal.pone.0000001"),
            "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(20)30183-5/fulltext": ("pii", "S0140673620301835"),
            "https://www.sciencedirect.com/science/article/abs/pii/S0140673620301835": ("pii", "S0140673620301835"),
            "https://www.nature.com/articles/s41598-020-12345-6.pdf": ("doi", "10.1038/s41598-020-12345-6"),
            "https://www.medrxiv.org/content/10.1101/2020.01.02.20000001v2.full": ("doi", "10.1101/2020.01.02.20000001"),
        }.items():
            with self.subTest(link):
                self.assertEqual(parse_reference(link), expected)
        for text in ("https://publisher.example/articles/5", "https://ncbi.nlm.nih.gov.evil.example/articles/PMC1/", "https://notnature.com/articles/s41598-020-12345-6", "https://["):
            with self.subTest(text), self.assertRaises(IntakeError):
                parse_reference(text)

    def test_a_pmc_link_is_read_even_when_the_other_sources_are_blocked(self):
        def blocked(url, **options):
            if "pmc-oa-opendata" not in url:
                raise ProvenanceError("provider redirects are not permitted: elsewhere")
            return self.providers(url, **options)
        self.providers.front = """<journal-meta><journal-title-group><journal-title>Synthetic Journal</journal-title></journal-title-group></journal-meta>
            <article-meta><title-group><article-title>From the full text</article-title></title-group>
            <contrib-group><contrib contrib-type="author"><name><surname>Tester</surname><given-names>A.</given-names></name></contrib></contrib-group>
            <pub-date><year>2024</year></pub-date>"""
        result = analyze_article("https://pmc.ncbi.nlm.nih.gov/articles/PMC1/", fetch=blocked)
        self.assertEqual({name: result["article"][name] for name in ("doi", "pmcid", "title", "journal", "year", "authors")}, {
            "doi": DOI, "pmcid": "PMC1", "title": "From the full text", "journal": "Synthetic Journal", "year": 2024, "authors": ["A. Tester"]})
        self.assertEqual((result["abstract"]["source"], len(result["figures"])), ("PMC", 3))
        self.assertEqual([entry["provider"] for entry in result["problems"]], ["Crossref", "PubMed"])
        self.assertEqual(result["checks"]["identity"], {"state": "unknown", "details": ["Crossref", "PubMed"]})
        with self.assertRaisesRegex(ProvenanceError, "Crossref: .*PubMed: "):
            analyze_article(DOI, fetch=blocked)

    def test_one_blocked_source_does_not_stop_the_reading(self):
        for host, name, source in (("api.crossref.org", "Crossref", "PubMed"), ("eutils.ncbi.nlm.nih.gov", "PubMed", "Crossref")):
            def fetch(url, **options):
                if host in url:
                    raise ProvenanceError("provider transport failure after 3 attempts: timeout")
                return self.providers(url, **options)
            with self.subTest(name):
                result = analyze_article(DOI, fetch=fetch)
                self.assertEqual(([p["provider"] for p in result["problems"]], result["checks"]["identity"]["state"]), ([name], "unknown"))
                self.assertEqual((result["abstract"]["source"], result["article"]["authors"]), (source, ["A. Tester"]))

    def test_an_unknown_doi_is_still_an_error(self):
        def fetch(url, **options):
            if "crossref" in url:
                raise ProvenanceError("provider HTTP failure: status=404; retryable=False")
            return self.providers(url, **options)
        with self.assertRaisesRegex(ProvenanceError, "status=404"):
            analyze_article(DOI, fetch=fetch)

    def test_a_merged_doi_leads_to_the_one_that_replaced_it(self):
        def fetch(url, **options):
            body, final, kind = self.providers(url, **options)
            return body, final.replace("old", "synthetic.1"), kind
        self.assertEqual(analyze_article("10.1234/old", fetch=fetch)["article"]["doi"], DOI)
        with self.assertRaisesRegex(IntakeError, "different DOI"):
            analyze_article("10.1234/old", fetch=self.providers)

    def test_a_publisher_item_number_is_looked_up_in_crossref(self):
        items = [{"DOI": DOI.upper()}]
        fetch = lambda url, **k: ((json.dumps({"message": {"items": items}}).encode(), url, "") if "alternative-id" in url else self.providers(url, **k))
        link = "https://www.sciencedirect.com/science/article/pii/S0140673620301835"
        self.assertEqual(analyze_article(link, fetch=fetch)["article"]["doi"], DOI)
        items.clear()
        with self.assertRaisesRegex(IntakeError, "no DOI in this link"):
            analyze_article(link, fetch=fetch)

    def test_one_doi_gives_identity_abstract_licence_and_figures(self):
        result = self.analyze()
        self.assertEqual((result["article"]["doi"], result["article"]["pmid"]), (DOI, "99"))
        self.assertEqual(result["abstract"], {"source": "PubMed", "sections": [
            {"heading": "METHODS", "text": "We studied children & infants."}]})
        self.assertEqual({name: check["state"] for name, check in result["checks"].items()}, {
            "identity": "pass", "retraction": "pass", "pediatric": "pass", "licence": "pass",
            "journal_ranking": "person", "scientific_review": "person"})
        self.assertEqual([f["label"] for f in result["figures"]], ["Fig. 1", "Fig. 2", "Table 1"])
        self.assertTrue(result["figures"][0]["image_url"].endswith("/PMC1.2/fig1.jpg"))
        self.assertEqual([s["provider"] for s in result["sources"]], ["Crossref", "PubMed", "PMC"])

    def test_a_pmid_leads_to_the_same_article(self):
        summary = {"result": {"99": {"articleids": [{"idtype": "doi", "value": DOI.upper()}]}}}
        fetch = lambda url, **k: ((json.dumps(summary).encode(), url, "") if "esummary" in url else self.providers(url, **k))
        self.assertEqual(analyze_article("PMID: 99", fetch=fetch)["article"]["doi"], DOI)
        summary["result"]["99"]["articleids"] = []
        with self.assertRaisesRegex(IntakeError, "no DOI"):
            analyze_article("99", fetch=fetch)

    def test_a_title_gives_choices_not_an_answer(self):
        items = [{"DOI": "10.1/A", "title": ["<i>One</i> &amp; two"], "container-title": ["J"], "issued": {"date-parts": [[2020]]}},
                 {"DOI": "10.1/b", "title": ["No date"], "issued": {"date-parts": [[None]]}}, {"title": ["No DOI"]}]
        fetch = lambda url, **_: (json.dumps({"message": {"items": items}}).encode(), url, "")
        self.assertEqual(find_by_title("one and two", fetch=fetch), [
            {"doi": "10.1/a", "title": "One & two", "journal": "J", "year": 2020},
            {"doi": "10.1/b", "title": "No date", "journal": "", "year": None}])
        with self.assertRaises(IntakeError):
            find_by_title("abc", fetch=fetch)

    def test_disagreement_and_retraction_are_reported(self):
        self.providers.pubmed_title = "Another article"
        self.providers.publication_type = "Retracted Publication"
        checks = self.analyze()["checks"]
        self.assertEqual(checks["identity"], {"state": "fail", "details": ["title"]})
        self.assertEqual(checks["retraction"]["state"], "fail")

    def test_print_and_online_editions_of_a_journal_are_the_same_journal(self):
        self.providers.pubmed_issn = "2049-3630"
        self.assertEqual(self.analyze()["checks"]["identity"], {"state": "fail", "details": ["journal"]})
        self.providers.linking_issn = "1234-5679"
        self.assertEqual(self.analyze()["checks"]["identity"]["state"], "pass")

    def test_print_and_online_years_are_left_to_a_person(self):
        self.providers.crossref_year = 2025
        self.assertEqual(self.analyze()["checks"]["identity"], {"state": "fail", "details": ["year"]})
        self.providers.print_year = 2025
        self.assertEqual(self.analyze()["checks"]["identity"], {"state": "person", "details": ["2025", "2024"]})

    def test_an_article_outside_pubmed_is_not_called_verified(self):
        self.providers.in_pubmed = False
        result = self.analyze()
        self.assertEqual(result["checks"]["identity"]["state"], "unknown")
        self.assertEqual(result["checks"]["retraction"]["state"], "unknown")
        self.assertEqual((result["abstract"]["source"], result["figures"]), ("Crossref", []))

    def test_an_article_without_open_full_text_still_gives_its_abstract(self):
        self.providers.pmcid = ""
        result = self.analyze()
        self.assertFalse(result["full_text"]["available"])
        self.assertEqual((result["figures"], result["abstract"]["source"]), ([], "PubMed"))

    def test_full_text_of_another_article_is_refused(self):
        self.providers.pmc_doi = "10.1234/other"
        result = self.analyze()
        self.assertFalse(result["full_text"]["available"])
        self.assertIn("different DOI", result["full_text"]["problem"])

    def test_xml_with_entities_is_refused(self):
        self.providers.body = "<!ENTITY x 'y'>"
        self.assertIn("entity", self.analyze()["full_text"]["problem"])


class CharterTests(IntakeCase):
    def test_images_are_shown_only_under_a_confirmed_open_licence(self):
        for code, url in (("CC BY", "no licence"), ("", CC_BY), ("CC BY-NC", CC_BY)):
            with self.subTest(code=code, url=url):
                self.providers.licence_code, self.providers.licence_url = code, url
                result = self.analyze()
                self.assertFalse(result["licence"]["open"])
                self.assertEqual({f["image_url"] for f in result["figures"]}, {""})

    def test_third_party_figures_are_not_shown(self):
        self.providers.body = (
            figure(1, "Chest radiograph. Reproduced with permission from a publisher.")
            + figure(2, "Chest radiograph.", extra="<permissions><copyright-holder>X</copyright-holder></permissions>"))
        self.assertEqual([(f["image_url"], f["image_status"]) for f in self.analyze()["figures"]], [("", "third_party")] * 2)

    def test_a_draft_is_valid_and_claims_nothing(self):
        draft = self.analyze()["figures"][0]["draft"]
        asset = VisualAsset.from_dict(draft)
        self.assertEqual((asset.status, asset.article_source_verification, asset.scientific_review_status,
                          asset.rights_status, asset.permitted_uses), ("DRAFT", "unverified", "unreviewed", "unknown", []))
        self.assertEqual((asset.age_groups, asset.anatomy_regions), (["preschool"], ["Chest"]))
        self.assertIn("not reviewed by a person", asset.sana_annotation)

    def test_what_the_caption_does_not_say_is_left_to_a_person(self):
        flow = self.analyze()["figures"][1]
        self.assertIn("age_groups", flow["needs_person"])
        self.assertIn("age group", flow["draft_problem"])

    def test_adult_articles_are_not_presented_as_pediatric(self):
        self.providers.title, self.providers.pubmed_title = "Imaging in adults", "Imaging in adults."
        self.providers.abstract = "<AbstractText>Adults only.</AbstractText>"
        self.assertEqual(self.analyze()["checks"]["pediatric"]["state"], "unknown")


class CaptionTests(unittest.TestCase):
    def labels(self, caption):
        result = classify_caption(caption)
        return tuple(result[name] and result[name]["value"] for name in ("visual_type", "modality"))

    def test_figure_types(self):
        for caption, expected in {
            "Axial T2-weighted image of the brain": ("mri_image", "mri"),
            "Coronal steady-state free precession images": ("mri_image", "mri"),
            "Contrast-enhanced CT of the abdomen": ("ct_image", "ct"),
            "Renal ultrasound": ("ultrasound_image", "ultrasound"),
            "FDG PET/CT of the chest": ("nuclear_medicine_image", "hybrid"),
            "ROC curves for the CT model": ("graph", "not_applicable"),
            "Bar chart of radiographs per year": ("chart", "not_applicable"),
            "PRISMA flowchart of the review": ("flowchart", "not_applicable"),
            "Network architecture for MRI": ("diagram", "not_applicable"),
            "Nothing recognisable here": (None, None),
        }.items():
            with self.subTest(caption):
                self.assertEqual(self.labels(caption), expected)

    def test_every_label_shows_the_words_behind_it(self):
        result = classify_caption("Hip radiograph of a 13-year-old and a 45-year-old")
        self.assertEqual(result["anatomy_regions"], [{"value": "Musculoskeletal", "because": ["Hip"]}])
        self.assertEqual(result["age_groups"], [{"value": "adolescent", "because": ["13-year-old"]}])

    def test_stated_ages_map_to_the_registry_groups(self):
        self.assertEqual([a["value"] for a in classify_caption("34-week gestational age fetus")["age_groups"]], ["fetus"])
        for age, group in {"5-day-old": "neonate", "8-month-old": "infant", "2-year-old": "toddler", "4 years old": "preschool",
                           "9-year-old": "school_age", "17-year-old": "adolescent"}.items():
            self.assertEqual([a["value"] for a in classify_caption(f"A {age} child")["age_groups"]], [group], age)


class WorkbenchServerTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        root = Path(self.tmp.name)
        (root / "web").mkdir()
        (root / "web" / "index.html").write_text("page", encoding="utf-8")
        (root / "secret.txt").write_text("secret", encoding="utf-8")
        self.asked = []
        self.inbox = root / "community.sqlite3"
        self.server = web_server.Workbench(0, root / "web", analyze=self.analyze, inbox=self.inbox)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)

    def analyze(self, doi):
        self.asked.append(doi)
        if doi == "bad":
            raise IntakeError("not a DOI")
        if doi == "crash":
            raise RuntimeError("private detail")
        return {"doi": doi}

    def get(self, path, **headers):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=30)
        self.addCleanup(connection.close)
        connection.putrequest("GET", path, skip_host="Host" in headers)
        for name, value in headers.items():
            connection.putheader(name, value)
        connection.endheaders()
        response = connection.getresponse()
        return response.status, response.read().decode("utf-8"), response.headers

    def test_serves_pages_with_a_strict_content_policy(self):
        status, body, headers = self.get("/")
        self.assertEqual((status, body), (200, "page"))
        self.assertIn("default-src 'none'", headers["Content-Security-Policy"])
        for path in ("/../secret.txt", "/%2e%2e/secret.txt", "//secret.txt", "/C:/secret.txt", "/missing.js"):
            self.assertEqual(self.get(path)[0], 404, path)

    def test_a_double_slash_path_is_not_the_home_page_on_any_python(self):
        # Older Python versions hand the handler the path without collapsing "//".
        handler = web_server.Handler.__new__(web_server.Handler)
        handler.server, handler.headers = self.server, {"Host": next(iter(self.server.allowed_hosts))}
        handler.path, sent = "//secret.txt", []
        handler._send = lambda status, *_rest: sent.append(status)
        handler.do_GET()
        self.assertEqual(sent, [404])

    def test_only_this_page_can_ask_for_an_article(self):
        allowed = {"X-SANA-Request": "1"}
        self.assertEqual(self.get("/api/article?doi=x")[0], 403)
        self.assertEqual(self.get("/api/article?doi=x", Host="evil.example", **allowed)[0], 403)
        self.assertEqual(self.asked, [])
        self.assertEqual(json.loads(self.get("/api/article?doi=10.1%2Fa", **allowed)[1]), {"doi": "10.1/a"})

    def post(self, body, **headers):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=30)
        self.addCleanup(connection.close)
        connection.request("POST", "/api/proposals", body=body, headers=headers)
        response = connection.getresponse()
        return response.status, json.loads(response.read())

    def test_proposals_arrive_only_from_this_page(self):
        allowed = {"X-SANA-Request": "1"}
        proposal = {"kind": "question", "topic": "", "subject": "Which view first?", "detail": "Guidelines differ.", "name": ""}
        body = json.dumps(proposal).encode()
        self.assertEqual(self.post(body)[0], 403)
        self.assertEqual(json.loads(self.get("/api/proposals", **allowed)[1]), {"proposals": []})
        self.assertFalse(self.inbox.exists())
        self.assertEqual(self.post(body, **allowed)[0], 201)
        listed = json.loads(self.get("/api/proposals", **allowed)[1])["proposals"]
        self.assertEqual([(p["subject"], p["status"]) for p in listed], [("Which view first?", "PROPOSED")])

    def test_unusable_proposals_are_refused(self):
        allowed = {"X-SANA-Request": "1"}
        self.assertEqual(self.post(b"x" * 100_001, **allowed)[0], 413)
        for body in (b"not json", b"[]", b"{}", b"\xff"):
            self.assertEqual(self.post(body, **allowed)[0], 422, body)
        self.assertFalse(self.inbox.exists())

    def refused_before_the_body_arrives(self, path, length, body, *headers):
        """The status line a slow sender reads after its whole body is on the way."""
        with socket.create_connection(("127.0.0.1", self.server.server_port), timeout=5) as sender:
            lines = [f"POST {path} HTTP/1.1", f"Host: 127.0.0.1:{self.server.server_port}",
                     f"Content-Length: {length}", *headers, "", ""]
            sender.sendall("\r\n".join(lines).encode())
            for start in range(0, len(body), 50_000):
                time.sleep(0.1)
                sender.sendall(body[start:start + 50_000])
            time.sleep(0.1)
            return sender.recv(65536).split(b"\r\n")[0].split()[1]

    def test_a_refusal_reaches_a_sender_that_is_still_sending(self):
        # Closing with unread data resets the connection, and the answer can be lost with it.
        body, allowed = b"x" * 150_000, "X-SANA-Request: 1"
        self.assertEqual(self.refused_before_the_body_arrives("/api/proposals", len(body), body, allowed), b"413")
        self.assertEqual(self.refused_before_the_body_arrives("/api/proposals", len(body), body), b"403")
        self.assertEqual(self.refused_before_the_body_arrives("/api/nothing", len(body), body, allowed), b"404")
        self.assertFalse(self.inbox.exists())

    def test_a_refused_sender_cannot_hold_the_connection_open(self):
        with patch.object(web_server, "REFUSAL_DRAIN_SECONDS", 0.3), \
                socket.create_connection(("127.0.0.1", self.server.server_port), timeout=5) as sender:
            sender.sendall((f"POST /api/proposals HTTP/1.1\r\nHost: 127.0.0.1:{self.server.server_port}\r\n"
                            "Content-Length: 999999999999\r\n\r\n").encode())
            started, received = time.monotonic(), b""
            while chunk := sender.recv(65536):
                received += chunk
            self.assertLess(time.monotonic() - started, 3)
            self.assertIn(b" 403 ", received.split(b"\r\n")[0])

    def test_library_is_absent_until_one_is_given(self):
        allowed = {"X-SANA-Request": "1"}
        self.assertEqual(self.get("/api/library", **allowed)[0], 404)
        self.server.library = {"items": []}
        self.assertEqual(json.loads(self.get("/api/library", **allowed)[1]), {"items": []})
        self.assertEqual(self.get("/api/library")[0], 403)

    def test_errors_are_answers_without_private_details(self):
        allowed = {"X-SANA-Request": "1"}
        self.assertEqual(self.get("/api/article?doi=bad", **allowed)[0], 422)
        with contextlib.redirect_stderr(io.StringIO()):
            status, body, _ = self.get("/api/article?doi=crash", **allowed)
        self.assertEqual(status, 500)
        self.assertNotIn("private detail", body)

    def test_status_says_whether_a_contact_address_is_set(self):
        for address, ready in (("", False), ("ops@example.org", True)):
            with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": address}):
                self.assertEqual(json.loads(self.get("/api/status", **{"X-SANA-Request": "1"})[1])["ready"], ready)


class SettingsTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.home = Path(self.tmp.name)
        for change in (patch.object(web_server.Path, "home", return_value=self.home),
                       patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": ""})):
            change.start()
            self.addCleanup(change.stop)

    def run_main(self, *args):
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            return web_server.main([*args, "--no-channels"]), out.getvalue() + err.getvalue()

    def test_a_remembered_address_is_used_at_the_next_start(self):
        self.assertEqual(self.run_main("--remember", "--email", "ops@example.org")[0], 0)
        saved = web_server.saved_settings()
        self.assertEqual(saved["email"], "ops@example.org")
        self.assertTrue(Path(saved["shelf"]).is_absolute())
        os.environ["SANA_PROVENANCE_CONTACT_EMAIL"] = ""
        with patch.object(web_server, "analyze_article", side_effect=IntakeError("stop here")):
            self.run_main("--doi", "x")
        self.assertEqual(os.environ["SANA_PROVENANCE_CONTACT_EMAIL"], "ops@example.org")

    def test_a_whole_page_of_requests_can_wait_at_once(self):
        # The server is not answering yet, so every connection has to wait in the queue.
        server = web_server.Workbench(0, self.home)
        self.addCleanup(server.server_close)
        for _ in range(40):
            self.addCleanup(socket.create_connection(("127.0.0.1", server.server_port), timeout=5).close)

    def test_a_second_start_shows_the_first(self):
        first = web_server.Workbench(0, self.home)
        self.addCleanup(first.server_close)
        self.addCleanup(first.shutdown)
        threading.Thread(target=first.serve_forever, daemon=True).start()
        (self.home / "index.html").write_text("page", encoding="utf-8")
        options = ("--web-root", str(self.home), "--shelf", str(self.home / "s"), "--port")
        with patch.object(web_server.webbrowser, "open") as browser:
            code, text = self.run_main(*options, str(first.server_port))
            self.assertEqual(code, 0, text)
            browser.assert_called_once()
            with self.assertRaises(OSError):
                web_server.Workbench(first.server_port, self.home)
            with contextlib.closing(socket.create_server(("127.0.0.1", 0))) as other:
                code, text = self.run_main(*options, str(other.getsockname()[1]))
                self.assertEqual(code, 2)
                self.assertIn("--port", text)
            browser.assert_called_once()

    def test_another_program_on_the_port_is_avoided(self):
        with contextlib.closing(socket.create_server(("127.0.0.1", 0))) as other:
            taken = other.getsockname()[1]
            with patch.object(web_server, "DEFAULT_PORT", taken):
                self.assertGreater(web_server.free_port(), taken)
        first = web_server.Workbench(0, self.home)
        self.addCleanup(first.server_close)
        self.addCleanup(first.shutdown)
        threading.Thread(target=first.serve_forever, daemon=True).start()
        with patch.object(web_server, "DEFAULT_PORT", first.server_port):
            self.assertEqual(web_server.free_port(), first.server_port)

    def test_a_library_chosen_on_the_page_is_used_now_and_at_the_next_start(self):
        library = {"format": "SANA-COMMUNITY-LIBRARY", "version": 1, "read_at": "2026-12-25T00:00:00+00:00", "excerpts": 0,
                   "branches": {"REG.B": ["Pathways", "Lộ trình"]}, "labels": {},
                   "topics": [{"code": "DOM.B1", "branch": "REG.B", "name": ["A", "B"], "parts": ["C"]}],
                   "items": [{"title": "T", "vi": "", "by": "", "in": "", "doi": "10.1234/x", "pmid": "", "pmc": "", "year": 2024,
                              "kind": "study", "at": [[0, 0]], "mod": [], "age": [], "org": []}]}
        web_server.save_settings({"email": "ops@example.org"})
        server = web_server.Workbench(0, self.home)
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        threading.Thread(target=server.serve_forever, daemon=True).start()

        def send(body, **headers):
            connection = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=30)
            self.addCleanup(connection.close)
            connection.request("POST", "/api/library", body=body, headers=headers)
            response = connection.getresponse()
            return response.status, json.loads(response.read())
        allowed = {"X-SANA-Request": "1"}
        self.assertEqual(send(b"x")[0], 403)
        self.assertEqual(send(b"", **allowed)[0], 413)
        self.assertEqual(send(b"{}", **allowed)[0], 422)
        self.assertEqual(send(b"SQLite format 3\0 but not really", **allowed)[0], 422)
        self.assertIsNone(server.library)
        self.assertEqual(web_server.saved_settings(), {"email": "ops@example.org"})
        self.assertEqual(send(json.dumps(library).encode(), **allowed), (200, {"sources": 1}))
        self.assertEqual(server.library, library)
        saved = web_server.saved_settings()
        self.assertEqual((saved["email"], web_server.load_library(saved["library"])), ("ops@example.org", library))

    def test_only_a_claude_page_is_accepted_as_the_translator(self):
        for address in ("http://claude.ai/artifact/abc", "https://claude.ai.evil.example/artifact/abc", "https://claude.ai/artifact/a#b", "javascript:alert(1)"):
            self.assertEqual(self.run_main("--remember", "--translator", address)[0], 2, address)
        self.assertEqual(self.run_main("--remember", "--translator", "https://claude.ai/artifact/AbC-1")[0], 0)
        self.assertEqual(self.run_main("--remember", "--email", "ops@example.org")[0], 0)
        self.assertEqual(web_server.saved_settings()["translator"], "https://claude.ai/artifact/AbC-1")

    def test_a_remembered_library_that_was_moved_does_not_stop_the_start(self):
        (self.home / "index.html").write_text("page", encoding="utf-8")
        web_server.save_settings({"library": str(self.home / "gone.json")})
        options = ("--web-root", str(self.home), "--shelf", str(self.home / "s"), "--no-browser")
        with patch.object(web_server.Workbench, "serve_forever"), patch.object(web_server, "free_port", return_value=0):
            code, text = self.run_main(*options)
            self.assertEqual((code, "not connected" in text), (0, True), text)
            self.assertEqual(self.run_main(*options, "--library", str(self.home / "gone.json"))[0], 2)
        self.assertEqual(self.run_main("--remember", "--email", "ops@example.org")[0], 0)

    def test_wrong_settings_are_refused_and_damaged_ones_ignored(self):
        for args in (("--email", "nobody"), ("--library", str(self.home / "missing.sqlite"))):
            self.assertEqual(self.run_main("--remember", *args)[0], 2, args)
        self.assertEqual(web_server.saved_settings(), {})
        for text in ("not json", "[]", '{"email": 5}'):
            web_server.settings_file().parent.mkdir(exist_ok=True)
            web_server.settings_file().write_text(text, encoding="utf-8")
            self.assertEqual(web_server.saved_settings(), {})


if __name__ == "__main__":
    unittest.main()
