import json
import os
import urllib.parse
import unittest
from unittest.mock import MagicMock, patch
from urllib.error import HTTPError

from sana_kernel.provenance import (
    ProvenanceError,
    ProviderBlocked,
    _crossref_record,
    _http_get,
    _NoRedirectHandler,
    _provider_params,
    _provider_transport_metadata,
    _pubmed_record,
    _retry_delay,
    _safe_provider_url,
)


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
        with self.assertRaisesRegex(ProvenanceError, "redirects are not permitted") as raised:
            handler.redirect_request(request, None, 302, "Found", {}, "https://attacker.example/collect?api_key=secret")
        self.assertNotIsInstance(raised.exception, ProviderBlocked)
        self.assertNotIn("secret", str(raised.exception))

    def test_ncbi_block_is_named_and_still_not_followed(self):
        import urllib.request
        page = "https://misuse.ncbi.nlm.nih.gov/error/abuse.shtml?orig_args=/entrez/eutils/esearch.fcgi"
        handler = _NoRedirectHandler()
        request = urllib.request.Request("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?api_key=secret")
        with self.assertRaisesRegex(ProviderBlocked, "temporarily blocking"):
            handler.redirect_request(request, None, 302, "Found", {}, page)
        for source, target in (("https://api.crossref.org/works/10.1/x", page),
                               (request.full_url, "https://misuse.ncbi.nlm.nih.gov.attacker.example/")):
            with self.assertRaises(ProvenanceError) as raised:
                handler.redirect_request(urllib.request.Request(source), None, 302, "Found", {}, target)
            self.assertNotIsInstance(raised.exception, ProviderBlocked)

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
        <JournalIssue><PubDate><Year>2023</Year></PubDate></JournalIssue></Journal>
        <ArticleDate DateType="Electronic"><Year>2022</Year><Month>11</Month><Day>4</Day></ArticleDate>
        <ELocationID EIdType="doi">10.0000/example</ELocationID>
        </Article></MedlineCitation></PubmedArticle></PubmedArticleSet>"""
        with patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "provenance@example.org"}), \
             patch("sana_kernel.provenance._http_get", return_value=(
                 xml, "https://eutils.ncbi.nlm.nih.gov/efetch.fcgi", "application/xml"
             )):
            record, snap = _pubmed_record(pmid="12345678")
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
