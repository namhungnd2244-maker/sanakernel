import hashlib
import json
import unittest
from unittest.mock import patch

from sana_kernel.provenance import (
    ProvenanceError,
    capture_journal_ranking,
    capture_figure_caption,
    normalize_title,
    verify_article,
    _crossref_record,
    _pubmed_record,
)
from test_visual import sample_asset


def snapshot(provider, payload):
    raw = json.dumps(payload, sort_keys=True)
    return {
        "provider": provider,
        "request_url": "https://provider.example/record",
        "final_url": "https://provider.example/record",
        "retrieved_at": "2026-12-24T00:00:00+00:00",
        "http_status": 200,
        "content_type": "application/json",
        "payload_sha256": hashlib.sha256(raw.encode()).hexdigest(),
        "snapshot_payload": raw,
        "normalized_payload": payload,
    }


@patch.dict("os.environ", {"SANA_PROVENANCE_CONTACT_EMAIL": "provenance-tests@example.org"})
class ArticleProvenanceTests(unittest.TestCase):
    def test_crossref_and_pubmed_are_checked_independently(self):
        asset = type("Asset", (), sample_asset(article_pmid="25256565"))()
        crossref = {"doi": asset.article_doi, "title": asset.article_title,
                    "journal": asset.journal_title, "publication_year": asset.publication_year}
        pubmed = {"doi": asset.article_doi, "pmid": asset.article_pmid,
                  "title": asset.article_title, "journal": asset.journal_title,
                  "publication_year": asset.publication_year}
        with patch("sana_kernel.provenance._crossref_record",
                   return_value=(crossref, snapshot("CROSSREF", crossref))), \
             patch("sana_kernel.provenance._pubmed_record",
                   return_value=(pubmed, snapshot("PUBMED", pubmed))):
            result, snapshots = verify_article(asset)
        self.assertEqual(result["providers"], ["Crossref", "PubMed"])
        self.assertTrue(result["verified"])
        self.assertEqual(len(snapshots), 2)

    def test_doi_only_input_is_resolved_by_pubmed_then_reconciled_with_crossref(self):
        asset = type("Asset", (), sample_asset(article_pmid=None))()
        crossref = {"doi": asset.article_doi, "title": asset.article_title,
                    "journal": asset.journal_title, "publication_year": asset.publication_year}
        pubmed = {"doi": asset.article_doi, "pmid": "25256565",
                  "title": asset.article_title, "journal": asset.journal_title,
                  "publication_year": asset.publication_year}
        with patch("sana_kernel.provenance._crossref_record",
                   return_value=(crossref, snapshot("CROSSREF", crossref))), \
             patch("sana_kernel.provenance._pubmed_record",
                   return_value=(pubmed, snapshot("PUBMED", pubmed))) as pubmed_lookup:
            result, snapshots = verify_article(asset)
        pubmed_lookup.assert_called_once_with(pmid=None, doi=asset.article_doi, timeout=15)
        self.assertEqual(result["providers"], ["Crossref", "PubMed"])
        self.assertEqual({item["provider"] for item in snapshots}, {"CROSSREF", "PUBMED"})

    def test_pubmed_only_input_must_supply_doi_for_crossref_reconciliation(self):
        asset = type("Asset", (), sample_asset(article_doi=None, article_pmid="25256565"))()
        pubmed = {"doi": "", "pmid": asset.article_pmid, "title": asset.article_title,
                  "journal": asset.journal_title, "publication_year": asset.publication_year}
        with patch("sana_kernel.provenance._pubmed_record",
                   return_value=(pubmed, snapshot("PUBMED", pubmed))):
            with self.assertRaisesRegex(ProvenanceError, "does not expose a DOI"):
                verify_article(asset)

    def test_publisher_figure_caption_is_captured_without_storing_full_page(self):
        asset = type("Asset", (), sample_asset(
            figure_source_url="https://example.org/images/figure-1.png"
        ))()
        html = (b"<html><body><h1>Synthetic test article</h1>"
                b'<figure><img src="https://example.org/images/figure-1.png">'
                b"<figcaption>Figure 1. Example original publisher caption.</figcaption></figure>"
                b"<p>unrelated publisher page content</p></body></html>")
        with patch("sana_kernel.provenance._http_get",
                   return_value=(html, asset.source_url, "text/html; charset=utf-8")):
            snap = capture_figure_caption(asset)
        self.assertEqual(snap["provider"], "PUBLISHER_FIGURE")
        self.assertEqual(snap["normalized_payload"]["original_caption"], asset.original_caption)
        self.assertNotIn("unrelated publisher page content", snap["snapshot_payload"])
        self.assertEqual(snap["source_response_sha256"], hashlib.sha256(html).hexdigest())
        self.assertNotIn("<html>", snap["snapshot_payload"])

    def test_publisher_figure_caption_must_match_page_text(self):
        asset = type("Asset", (), sample_asset(
            figure_source_url="https://example.org/images/figure-1.png"
        ))()
        html = (b'<html><body><figure><img src="https://example.org/images/figure-1.png">'
                b"<figcaption>Figure 1. A different caption.</figcaption></figure></body></html>")
        with patch("sana_kernel.provenance._http_get",
                   return_value=(html, asset.source_url, "text/html")):
            with self.assertRaisesRegex(ProvenanceError, "not found verbatim"):
                capture_figure_caption(asset)

    def test_publisher_figure_image_and_caption_must_be_in_same_figure(self):
        asset = type("Asset", (), sample_asset(
            figure_source_url="https://example.org/images/figure-1.png"
        ))()
        html = (b'<html><body><figure><img src="https://example.org/images/figure-1.png"></figure>'
                b"<figure><figcaption>Figure 1. Example original publisher caption.</figcaption></figure>"
                b"</body></html>")
        with patch("sana_kernel.provenance._http_get",
                   return_value=(html, asset.source_url, "text/html")):
            with self.assertRaisesRegex(ProvenanceError, "not associated"):
                capture_figure_caption(asset)

    def test_publisher_figure_evidence_must_share_article_origin(self):
        asset = type("Asset", (), sample_asset(figure_caption_evidence_url="https://other.example/article"))()
        with patch("sana_kernel.provenance._http_get") as fetch:
            with self.assertRaisesRegex(ProvenanceError, "publisher origin"):
                capture_figure_caption(asset)
            fetch.assert_not_called()

    def test_pubmed_doi_lookup_requires_exactly_one_result(self):
        search_body = json.dumps({"esearchresult": {"idlist": ["25256565", "87654321"]}}).encode()
        with patch("sana_kernel.provenance._http_get",
                   return_value=(search_body, "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi",
                                 "application/json")):
            with self.assertRaisesRegex(ProvenanceError, "exactly one article"):
                _pubmed_record(doi="10.0000/example")

    def test_pubmed_doi_lookup_captures_esearch_and_efetch_evidence(self):
        search = json.dumps({"esearchresult": {"idlist": ["25256565"]}}).encode()
        xml = """<PubmedArticleSet><PubmedArticle><MedlineCitation><PMID>25256565</PMID>
        <Article><ArticleTitle>Synthetic test article</ArticleTitle><Journal>
        <ISSN IssnType="Print">1234-5679</ISSN><Title>Example Journal</Title>
        <JournalIssue><PubDate><Year>2026</Year></PubDate></JournalIssue></Journal>
        <ELocationID EIdType="doi">10.0000/example</ELocationID></Article>
        </MedlineCitation></PubmedArticle></PubmedArticleSet>""".encode()
        with patch("sana_kernel.provenance._http_get", side_effect=[
            (search, "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi", "application/json"),
            (xml, "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi", "application/xml"),
        ]):
            record, snap = _pubmed_record(doi="10.0000/example")
        self.assertEqual(record["pmid"], "25256565")
        self.assertEqual(record["doi"], "10.0000/example")
        lookup = snap["normalized_payload"]["pubmed_doi_lookup"]
        self.assertEqual(lookup["response_sha256"], hashlib.sha256(search).hexdigest())
        self.assertIn("esearch.fcgi", lookup["request_url"])
        self.assertIn("efetch.fcgi", snap["request_url"])
        self.assertEqual(
            snap["payload_sha256"],
            hashlib.sha256(snap["snapshot_payload"].encode("utf-8")).hexdigest(),
        )
        self.assertIn("pubmed_doi_lookup", snap["snapshot_payload"])

    def test_crossref_snapshot_excludes_abstract_but_preserves_original_response_hash(self):
        payload = {"message": {
            "DOI": "10.0000/example", "title": ["Synthetic test article"],
            "container-title": ["Example Journal"], "published-print": {"date-parts": [[2026]]},
            "ISSN": ["1234-5679"], "abstract": "<jats:p>copyrighted abstract</jats:p>",
        }}
        body = json.dumps(payload).encode()
        with patch("sana_kernel.provenance._http_get",
                   return_value=(body, "https://api.crossref.org/works/10.0000%2Fexample",
                                 "application/json")):
            _, snap = _crossref_record("10.0000/example")
        self.assertNotIn("copyrighted abstract", snap["snapshot_payload"])
        self.assertEqual(snap["source_response_sha256"], hashlib.sha256(body).hexdigest())
        self.assertEqual(snap["payload_sha256"], hashlib.sha256(snap["snapshot_payload"].encode()).hexdigest())

    def test_pubmed_snapshot_excludes_abstract_and_preserves_original_response_hash(self):
        xml = """<PubmedArticleSet><PubmedArticle><MedlineCitation><PMID>25256565</PMID>
        <Article><ArticleTitle>Synthetic test article</ArticleTitle><Journal>
        <ISSN IssnType="Print">1234-5679</ISSN><Title>Example Journal</Title>
        <JournalIssue><PubDate><Year>2026</Year></PubDate></JournalIssue></Journal>
        <ELocationID EIdType="doi">10.0000/example</ELocationID>
        <Abstract><AbstractText>copyrighted abstract</AbstractText></Abstract></Article>
        </MedlineCitation><PubmedData><ArticleIdList>
        <ArticleId IdType="pubmed">25256565</ArticleId><ArticleId IdType="doi">10.0000/example</ArticleId>
        </ArticleIdList></PubmedData></PubmedArticle></PubmedArticleSet>"""
        body = xml.encode()
        with patch("sana_kernel.provenance._http_get",
                   return_value=(body, "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi",
                                 "application/xml")):
            _, snap = _pubmed_record("25256565")
        self.assertNotIn("copyrighted abstract", snap["snapshot_payload"])
        self.assertEqual(snap["source_response_sha256"], hashlib.sha256(body).hexdigest())

    def test_article_title_mismatch_fails_closed(self):
        asset = type("Asset", (), sample_asset(article_pmid=None))()
        bad = {"doi": asset.article_doi, "title": "Different title",
               "journal": asset.journal_title, "publication_year": asset.publication_year}
        good_pubmed = {"doi": asset.article_doi, "pmid": "25256565",
                       "title": asset.article_title, "journal": asset.journal_title,
                       "publication_year": asset.publication_year}
        with patch("sana_kernel.provenance._crossref_record",
                   return_value=(bad, snapshot("CROSSREF", bad))), \
             patch("sana_kernel.provenance._pubmed_record",
                   return_value=(good_pubmed, snapshot("PUBMED", good_pubmed))):
            with self.assertRaisesRegex(ProvenanceError, "title mismatch"):
                verify_article(asset)

    def verify_real_shapes(self, *, crossref=None, pubmed=None, confirm_print_year=False, **asset_changes):
        """Provider records shaped as the live services return them for one article."""
        title = "Low-field 0.55 T MRI evaluation of the fetus"
        asset = type("Asset", (), sample_asset(**{
            "article_doi": "10.1007/s00247-023-05604-x", "article_pmid": "36882594", "article_title": title,
            "journal_title": "Pediatric Radiology", "journal_issn": "0301-0449", "publication_year": 2023,
            **asset_changes}))()
        one = {"doi": asset.article_doi, "title": title, "journal": "Pediatric Radiology",
               "issn": ["1432-1998", "0301-0449"], "publication_year": 2023, **(crossref or {})}
        two = {"doi": asset.article_doi, "pmid": "36882594", "title": title + ".", "journal": "Pediatric radiology",
               "issn": ["1432-1998"], "publication_year": 2023, **(pubmed or {})}
        with patch("sana_kernel.provenance._crossref_record", return_value=(one, snapshot("CROSSREF", one))), \
             patch("sana_kernel.provenance._pubmed_record", return_value=(two, snapshot("PUBMED", two))):
            return verify_article(asset, confirm_print_year=confirm_print_year)[0]["verified"]

    def test_real_provider_formatting_differences_are_not_mismatches(self):
        # PubMed adds a full stop and may list only the electronic ISSN.
        self.assertTrue(self.verify_real_shapes())
        self.assertTrue(self.verify_real_shapes(
            pubmed={"journal": "Pediatric radiology : official journal of a society"}))

    def test_formatting_tolerance_does_not_accept_different_articles_or_journals(self):
        for change, message in (
            ({"pubmed": {"title": "Low-field 0.55 T MRI evaluation of the neonate."}}, "title mismatch"),
            ({"pubmed": {"journal": "Another journal", "issn": ["9999-9994"]}}, "journal"),
            ({"crossref": {"journal": "Another journal"}}, "Crossref: journal mismatch"),
            ({"journal_issn": "1234-5679"}, "ISSN mismatch"),
        ):
            with self.subTest(change), self.assertRaisesRegex(ProvenanceError, message):
                self.verify_real_shapes(**change)

    def test_a_print_year_needs_the_verifiers_confirmation(self):
        # As the live services answer for 10.1148/radiol.2018180736: online 2018, printed 2019.
        printed = {"crossref": {"publication_year": 2024, "publication_dates": {"published-print": {"year": 2024}}},
                   "pubmed": {"publication_year": 2023, "publication_dates": {
                       "article_date_electronic": {"year": 2023}, "journal_issue_date": {"year": 2024}}}}
        with self.assertRaisesRegex(ProvenanceError, "--confirm-print-year"):
            self.verify_real_shapes(**printed)
        self.assertTrue(self.verify_real_shapes(**printed, confirm_print_year=True))
        with self.assertRaisesRegex(ProvenanceError, "year mismatch"):
            self.verify_real_shapes(**printed, confirm_print_year=True, publication_year=2024)

    def test_the_confirmation_excuses_no_other_difference(self):
        online = {"published-online": {"year": 2024}, "published-print": {"year": 2024}}
        cases = (
            {"crossref": {"publication_year": 2024, "publication_dates": online}},
            {"crossref": {"publication_year": 2024, "publication_dates": {"published-print": {"year": 2024}}},
             "pubmed": {"publication_dates": {"journal_issue_date": {"year": 2025}}}},
        )
        for case in cases:
            with self.subTest(case), self.assertRaisesRegex(ProvenanceError, "year"):
                self.verify_real_shapes(**case, confirm_print_year=True)

    def test_a_cited_articles_doi_is_never_taken_as_the_articles_own(self):
        xml = b"""<PubmedArticleSet><PubmedArticle><MedlineCitation><PMID>25256565</PMID>
            <Article><ArticleTitle>T</ArticleTitle><Journal><Title>J</Title></Journal>
            <ELocationID EIdType="doi">10.0000/own</ELocationID></Article></MedlineCitation>
            <PubmedData><ArticleIdList><ArticleId IdType="pubmed">25256565</ArticleId></ArticleIdList>
            <ReferenceList><Reference><ArticleIdList><ArticleId IdType="doi">10.9999/cited</ArticleId></ArticleIdList>
            </Reference></ReferenceList></PubmedData></PubmedArticle></PubmedArticleSet>"""
        with patch("sana_kernel.provenance._http_get", return_value=(xml, "https://eutils.ncbi.nlm.nih.gov/x", "")):
            self.assertEqual(_pubmed_record("25256565")[0]["doi"], "10.0000/own")

    def test_title_normalization_keeps_the_words(self):
        self.assertEqual(normalize_title("<i>In utero</i> MRI \u2013 a review."), "in utero mri - a review")
        self.assertNotEqual(normalize_title("Lesions <5 mm in infants"), normalize_title("Lesions >5 mm in infants"))

    def test_journal_issn_mismatch_fails_closed(self):
        asset = type("Asset", (), sample_asset(article_pmid=None))()
        bad = {"doi": asset.article_doi, "title": asset.article_title,
               "journal": asset.journal_title, "publication_year": asset.publication_year,
               "issn": ["9999-9999"]}
        good_pubmed = {"doi": asset.article_doi, "pmid": "25256565",
                       "title": asset.article_title, "journal": asset.journal_title,
                       "publication_year": asset.publication_year, "issn": ["1234-5679"]}
        with patch("sana_kernel.provenance._crossref_record",
                   return_value=(bad, snapshot("CROSSREF", bad))), \
             patch("sana_kernel.provenance._pubmed_record",
                   return_value=(good_pubmed, snapshot("PUBMED", good_pubmed))):
            with self.assertRaisesRegex(ProvenanceError, "journal ISSN mismatch"):
                verify_article(asset)

    def test_provider_xml_with_entities_is_refused(self):
        bomb = b'<!DOCTYPE x [<!ENTITY a "aaaa">]><PubmedArticleSet><PubmedArticle>&a;</PubmedArticle></PubmedArticleSet>'
        with patch("sana_kernel.provenance._http_get", return_value=(bomb, "https://eutils.ncbi.nlm.nih.gov/", "text/xml")), \
                self.assertRaises(ProvenanceError) as caught:
            _pubmed_record("25256565", None)
        self.assertIn("entity", str(caught.exception.__cause__))

    def test_pubmed_identifier_must_be_confirmed(self):
        asset = type("Asset", (), sample_asset(article_doi=None, article_pmid="25256565"))()
        bad = {"doi": "", "pmid": "", "title": asset.article_title,
               "journal": asset.journal_title, "publication_year": asset.publication_year}
        with patch("sana_kernel.provenance._pubmed_record",
                   return_value=(bad, snapshot("PUBMED", bad))):
            with self.assertRaisesRegex(ProvenanceError, "PMID not independently confirmed"):
                verify_article(asset)


class JournalRankingSnapshotTests(unittest.TestCase):
    def test_jcr_requires_licensed_api_key(self):
        with self.assertRaisesRegex(ProvenanceError, "licensed Clarivate API key"):
            capture_journal_ranking(
                "JCR_JIF", "https://api.clarivate.com/test", "1869-4101", 2025, "Radiology"
            )

    def test_ranking_url_must_be_official_provider_domain(self):
        with self.assertRaisesRegex(ProvenanceError, "official provider allowlist"):
            capture_journal_ranking(
                "SCIMAGO_SJR", "https://example.org/journal.csv", "1869-4101", 2025, "Radiology"
            )

    def test_scimago_csv_snapshot_matches_issn_year_category_and_quartile(self):
        body = (
            "Title,Issn,SJR,Category Quartile,Year,Categories\n"
            "Insights into Imaging,1869-4101,1.418,Q1,2025,Radiology\n"
        ).encode()
        with patch("sana_kernel.provenance._http_get",
                   return_value=(body, "https://www.scimagojr.com/journalrank.php?out=xls&year=2025",
                                 "text/csv")):
            record, snap = capture_journal_ranking(
                "SCIMAGO_SJR",
                "https://www.scimagojr.com/journalrank.php?out=xls&year=2025",
                "1869-4101", 2025, "Radiology",
            )
        self.assertEqual(record["quartile"], "Q1")
        self.assertEqual(record["metric_value"], 1.418)
        self.assertEqual(snap["source_response_sha256"], hashlib.sha256(body).hexdigest())
        self.assertEqual(snap["payload_sha256"],
                         hashlib.sha256(snap["snapshot_payload"].encode("utf-8")).hexdigest())
        self.assertNotIn("Title,Issn,SJR", snap["snapshot_payload"])

    def test_scimago_official_profile_html_reads_category_year_matrix(self):
        html = """<!doctype html><html><head><title>Insights into Imaging - SJR</title></head>
        <body><h1>Insights into Imaging</h1><p>ISSN 18694101</p>
        <table><tr><th>Year</th><th>Radiology, Nuclear Medicine and Imaging</th></tr>
        <tr><td>2024</td><td>Q1</td></tr><tr><td>2025</td><td>Q1</td></tr></table>
        </body></html>""".encode()
        with patch("sana_kernel.provenance._http_get",
                   return_value=(html, "https://www.scimagojr.com/journalsearch.php?q=21100212112&tip=sid",
                                 "text/html; charset=utf-8")):
            record, snap = capture_journal_ranking(
                "SCIMAGO_SJR",
                "https://www.scimagojr.com/journalsearch.php?q=21100212112&tip=sid",
                "1869-4101", 2025, "Radiology, Nuclear Medicine and Imaging",
            )
        self.assertEqual(record["journal_title"], "Insights into Imaging")
        self.assertEqual(record["quartile"], "Q1")
        self.assertEqual(record["ranking_year"], 2025)
        self.assertEqual(snap["source_response_sha256"], hashlib.sha256(html).hexdigest())

    def test_scimago_best_quartile_is_not_accepted_as_category_quartile(self):
        body = (
            "Title,Issn,SJR,SJR Best Quartile,Year,Categories\n"
            "Insights into Imaging,1869-4101,1.418,Q1,2025,Radiology\n"
        ).encode()
        with patch("sana_kernel.provenance._http_get",
                   return_value=(body, "https://www.scimagojr.com/journalrank.php?year=2025", "text/csv")):
            with self.assertRaisesRegex(ProvenanceError, "category-specific quartile"):
                capture_journal_ranking(
                    "SCIMAGO_SJR", "https://www.scimagojr.com/journalrank.php?year=2025",
                    "1869-4101", 2025, "Radiology",
                )

    def test_jcr_json_snapshot_requires_exact_category_and_year(self):
        payload = {"data": [{
            "issn": ["1234-5678", "1869-4101"], "title": "Insights into Imaging", "year": 2025,
            "category": "Radiology", "quartile": "Q1", "jif": 4.2,
            "rank": 12, "category_size": 150,
        }]}
        body = json.dumps(payload).encode()
        with patch("sana_kernel.provenance._http_get",
                   return_value=(body, "https://api.clarivate.com/test", "application/json")):
            record, _ = capture_journal_ranking(
                "JCR_JIF", "https://api.clarivate.com/test", "1869-4101", 2025,
                "Radiology", api_key="test-only",
            )
        self.assertEqual(record["quartile"], "Q1")
        self.assertEqual(record["issn"], "1869-4101")
        self.assertEqual(record["metric_value"], 4.2)
        self.assertEqual(record["rank"], 12)


if __name__ == "__main__":
    unittest.main()
