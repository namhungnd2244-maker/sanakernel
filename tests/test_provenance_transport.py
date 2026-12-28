import json
import os
from pathlib import Path
import tempfile
import threading
import urllib.parse
import unittest
from unittest.mock import MagicMock, patch
from urllib.error import HTTPError

from sana_kernel import provenance
from sana_kernel.provenance import (
    ProviderPaused,
    ProvenanceError,
    _crossref_record,
    _http_get,
    _NoRedirectHandler,
    _provider_params,
    _provider_transport_metadata,
    _pubmed_record,
    _retry_delay,
    _safe_provider_url,
)


INTERVALS = dict(provenance._PROVIDER_INTERVALS)
EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed"


class ProviderPauseTests(unittest.TestCase):
    """A provider that refuses is left alone, also by the next start and by a second copy."""

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.file = Path(tmp.name) / "home" / "pauses" / "eutils.ncbi.nlm.nih.gov.txt"
        self.opener = MagicMock()
        for patcher in (patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "provenance@example.org"}), patch.object(provenance, "_PAUSES", {}),
                        patch.object(provenance, "_PAUSE_FOLDER", self.file.parent), patch.dict(provenance._PROVIDER_INTERVALS, {"eutils.ncbi.nlm.nih.gov": 0.05}), patch("sana_kernel.provenance._retry_delay", return_value=0),
                        patch("sana_kernel.provenance.urllib.request.build_opener", return_value=self.opener)):
            patcher.start()
            self.addCleanup(patcher.stop)

    def blocked(self, *_args, **_kwargs):
        import urllib.request
        _NoRedirectHandler().redirect_request(urllib.request.Request(EUTILS + "&email=person"), None, 302, "Found", {}, "https://misuse.ncbi.nlm.nih.gov/error/abuse.shtml")

    def test_a_block_ends_all_questions_for_a_day(self):
        self.opener.open.side_effect = self.blocked
        with self.assertRaisesRegex(ProviderPaused, "misuse.ncbi.nlm.nih.gov"):
            _http_get(EUTILS)
        self.assertEqual(self.opener.open.call_count, 1)
        provenance._PAUSES.clear()  # Another start, or another copy: only the file is left.
        with self.assertRaisesRegex(ProviderPaused, "not asked again before"):
            _http_get(EUTILS)
        self.assertEqual(self.opener.open.call_count, 1)
        self.assertNotIn("person", self.file.read_text(encoding="utf-8"))
        with patch("sana_kernel.provenance.time.time", return_value=provenance.time.time() + provenance.BLOCKED_SECONDS + 60):
            with self.assertRaisesRegex(ProviderPaused, "misuse"):
                _http_get(EUTILS)
        self.assertEqual(self.opener.open.call_count, 2)

    def test_those_already_waiting_their_turn_do_not_ask_either(self):
        self.opener.open.side_effect = self.blocked
        refused = []

        def ask():
            try:
                _http_get(EUTILS)
            except ProviderPaused:
                refused.append(True)
        threads = [threading.Thread(target=ask) for _ in range(4)]
        for thread in threads:
            thread.start()
        for thread in threads:
            thread.join(10)
        self.assertEqual((len(refused), self.opener.open.call_count), (4, 1))

    def test_other_providers_are_not_held_back(self):
        provenance.pause_provider("eutils.ncbi.nlm.nih.gov", 60)
        self.opener.open.side_effect = HTTPError("https://api.crossref.org/x", 404, "not found", {}, None)
        with self.assertRaisesRegex(ProvenanceError, "status=404"):
            _http_get("https://api.crossref.org/x")

    def test_a_long_wait_that_the_provider_asks_for_is_kept(self):
        self.opener.open.side_effect = HTTPError(EUTILS, 429, "slow down", {"Retry-After": "3600"}, None)
        with self.assertRaisesRegex(ProvenanceError, "status=429"):
            _http_get(EUTILS)
        with self.assertRaises(ProviderPaused):
            _http_get(EUTILS)
        self.assertEqual(self.opener.open.call_count, 1)

    def test_too_many_requests_after_all_retries_means_a_pause(self):
        self.opener.open.side_effect = HTTPError(EUTILS, 429, "slow down", {}, None)
        for _ in range(2):
            with self.assertRaises(ProvenanceError):
                _http_get(EUTILS)
        self.assertEqual(self.opener.open.call_count, 3)

    def test_a_damaged_file_or_a_wrong_clock_does_not_stop_the_program(self):
        self.file.parent.mkdir(parents=True)
        for text in ("", "{", "99999999999", "nan", "inf", "-1"):
            self.file.write_text(text, encoding="utf-8")
            self.assertEqual(provenance._paused_until("eutils.ncbi.nlm.nih.gov"), 0.0, text)

    def test_the_pace_stays_below_the_published_limits(self):
        # Seconds between two questions: NCBI allows 3 a second for one address, Europe PMC 10 a second and 500 a minute.
        self.assertGreaterEqual(INTERVALS["eutils.ncbi.nlm.nih.gov"], 2 / 3)
        self.assertGreaterEqual(INTERVALS["www.ebi.ac.uk"], 60 / 500)


class ProviderTransportPolicyTests(unittest.TestCase):
    def test_crossref_requires_configured_contact_and_uses_mailto(self):
        with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "provenance@example.org"}):
            params = _provider_params("CROSSREF", {"filter": "type:journal-article"})
        self.assertEqual(params["mailto"], "provenance@example.org")
        self.assertEqual(params["filter"], "type:journal-article")

    def test_pubmed_identifies_tool_contact_and_optional_api_key(self):
        with patch.dict(os.environ, {
            "SANA_PROVENANCE_CONTACT_EMAIL": "provenance@example.org",
            "NCBI_API_KEY": "A" * 36,
        }):
            params = _provider_params("PUBMED", {"db": "pubmed"})
        self.assertEqual(params["tool"], "SANA-VKI")
        self.assertEqual(params["email"], "provenance@example.org")
        self.assertEqual(params["api_key"], "A" * 36)

    def test_invalid_contact_fails_closed(self):
        with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "not-an-email"}):
            with self.assertRaisesRegex(ProvenanceError, "SANA_PROVENANCE_CONTACT_EMAIL"):
                _provider_params("PUBMED", {"db": "pubmed"})

    def test_api_key_is_redacted_from_evidence_urls(self):
        url = "https://eutils.ncbi.nlm.nih.gov/efetch?db=pubmed&email=person%40example.org&api_key=secret"
        safe = _safe_provider_url(url)
        self.assertNotIn("person%40example.org", safe)
        self.assertNotIn("secret", safe)
        self.assertIn("db=pubmed", safe)
        self.assertEqual(urllib.parse.parse_qs(urllib.parse.urlsplit(safe).query)["api_key"], ["[REDACTED]"])

    def test_retry_after_numeric_is_bounded(self):
        headers = {"Retry-After": "999"}
        self.assertEqual(_retry_delay(headers, 0), 30.0)

    def test_http_get_retries_transient_503_and_then_succeeds(self):
        response = MagicMock()
        response.__enter__.return_value = response
        response.geturl.return_value = "https://api.crossref.org/works/10.1%2Ftest"
        response.read.return_value = b'{"message": {}}'
        response.headers = {"Content-Type": "application/json"}
        transient = HTTPError(
            "https://api.crossref.org/works/10.1%2Ftest", 503, "busy",
            {"Retry-After": "0"}, None,
        )
        opener = MagicMock()
        opener.open.side_effect = [transient, response]
        with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "provenance@example.org"}), \
             patch("sana_kernel.provenance._pace_provider"), \
             patch("sana_kernel.provenance.time.sleep"), \
             patch("sana_kernel.provenance.urllib.request.build_opener", return_value=opener):
            body, final_url, content_type = _http_get("https://api.crossref.org/works/10.1%2Ftest")
        self.assertEqual(body, b'{"message": {}}')
        self.assertEqual(final_url, "https://api.crossref.org/works/10.1%2Ftest")
        self.assertEqual(content_type, "application/json")
        self.assertEqual(opener.open.call_count, 2)
        self.assertEqual(_provider_transport_metadata()["attempt_count"], 2)
        self.assertEqual(_provider_transport_metadata()["retry_statuses"], [503])

    def test_non_transient_4xx_is_not_retried(self):
        response_error = HTTPError(
            "https://api.crossref.org/works/10.1%2Ftest", 404, "not found", {}, None,
        )
        opener = MagicMock()
        opener.open.side_effect = response_error
        with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "provenance@example.org"}), \
             patch("sana_kernel.provenance._pace_provider"), \
             patch("sana_kernel.provenance.urllib.request.build_opener", return_value=opener):
            with self.assertRaisesRegex(ProvenanceError, "status=404"):
                _http_get("https://api.crossref.org/works/10.1%2Ftest")
        self.assertEqual(opener.open.call_count, 1)

    def test_provider_redirects_are_rejected_before_credentials_can_be_forwarded(self):
        import urllib.request
        handler = _NoRedirectHandler()
        request = urllib.request.Request("https://eutils.ncbi.nlm.nih.gov/efetch.fcgi?api_key=secret")
        with self.assertRaisesRegex(ProvenanceError, "redirects are not permitted"):
            handler.redirect_request(request, None, 302, "Found", {}, "https://attacker.example/collect")
        for elsewhere in ("http://eutils.ncbi.nlm.nih.gov/x", "https://eutils.ncbi.nlm.nih.gov:8443/x", "https://eutils.ncbi.nlm.nih.gov.evil.example/x"):
            with self.subTest(elsewhere), self.assertRaises(ProvenanceError) as refused:
                handler.redirect_request(request, None, 302, "Found", {}, elsewhere)
            self.assertNotIn("secret", str(refused.exception))

    def test_a_redirect_within_the_provider_is_followed(self):
        import urllib.request
        request = urllib.request.Request("https://api.crossref.org/works/10.1%2Fold?mailto=ops%40example.org")
        moved = _NoRedirectHandler().redirect_request(request, None, 301, "Moved", {}, "https://api.crossref.org/works/10.1/new")
        self.assertEqual(moved.full_url, "https://api.crossref.org/works/10.1/new")

    def test_crossref_uses_online_year_and_preserves_print_date(self):
        payload = {"message": {
            "DOI": "10.0000/example",
            "title": ["Example article"],
            "container-title": ["Example Journal"],
            "published-online": {"date-parts": [[2022, 11, 4]]},
            "published-print": {"date-parts": [[2023, 2]]},
            "issued": {"date-parts": [[2023]]},
        }}
        body = json.dumps(payload).encode()
        with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "provenance@example.org"}), \
             patch("sana_kernel.provenance._http_get", return_value=(
                 body, "https://api.crossref.org/works/10.0000%2Fexample", "application/json"
             )):
            record, snap = _crossref_record("10.0000/example")
        self.assertEqual(record["publication_year"], 2022)
        self.assertEqual(record["publication_dates"]["published-print"]["year"], 2023)
        self.assertEqual(record["publication_dates"]["published-online"]["precision"], "day")
        self.assertNotIn("provenance@example.org", snap["request_url"])

    def test_pubmed_prefers_article_date_over_issue_year(self):
        xml = b"""<PubmedArticleSet><PubmedArticle>
        <MedlineCitation><PMID>12345678</PMID><Article>
        <ArticleTitle>Example article</ArticleTitle><Journal><Title>Example Journal</Title>
        <ISSN IssnType="Electronic">2049-3630</ISSN><JournalIssue><PubDate><Year>2023</Year></PubDate></JournalIssue></Journal>
        <ArticleDate DateType="Electronic"><Year>2022</Year><Month>11</Month><Day>4</Day></ArticleDate>
        <ELocationID EIdType="doi">10.0000/example</ELocationID>
        </Article><MedlineJournalInfo><ISSNLinking>1234-5679</ISSNLinking></MedlineJournalInfo></MedlineCitation></PubmedArticle></PubmedArticleSet>"""
        with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "provenance@example.org"}), \
             patch("sana_kernel.provenance._http_get", return_value=(
                 xml, "https://eutils.ncbi.nlm.nih.gov/efetch.fcgi", "application/xml"
             )):
            record, snap = _pubmed_record(pmid="12345678")
        self.assertEqual(record["issn"], ["2049-3630", "1234-5679"])
        self.assertEqual(record["publication_year"], 2022)
        self.assertEqual(record["publication_dates"]["journal_issue_date"]["year"], 2023)
        self.assertEqual(record["publication_dates"]["article_date_electronic"]["precision"], "day")
        self.assertNotIn("provenance@example.org", snap["request_url"])

    def test_pubmed_print_article_date_does_not_override_issue_canonical_date(self):
        xml = b"""<PubmedArticleSet><PubmedArticle>
        <MedlineCitation><PMID>12345678</PMID><Article>
        <ArticleTitle>Example article</ArticleTitle><Journal><Title>Example Journal</Title>
        <JournalIssue><PubDate><Year>2023</Year></PubDate></JournalIssue></Journal>
        <ArticleDate DateType="Print"><Year>2022</Year><Month>11</Month><Day>4</Day></ArticleDate>
        <ELocationID EIdType="doi">10.0000/example</ELocationID>
        </Article></MedlineCitation></PubmedArticle></PubmedArticleSet>"""
        with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "provenance@example.org"}), \
             patch("sana_kernel.provenance._http_get", return_value=(
                 xml, "https://eutils.ncbi.nlm.nih.gov/efetch.fcgi", "application/xml"
             )):
            record, _ = _pubmed_record(pmid="12345678")
        self.assertEqual(record["publication_year"], 2023)
        self.assertEqual(record["publication_dates"]["article_date_print"]["year"], 2022)


if __name__ == "__main__":
    unittest.main()
