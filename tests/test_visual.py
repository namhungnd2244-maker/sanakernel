import json
import hashlib
import sqlite3
import tempfile
import time
import unittest
from datetime import datetime, timedelta, timezone
from concurrent.futures import ThreadPoolExecutor
from unittest.mock import patch
from pathlib import Path

from sana_kernel.iam import AuthenticatedPrincipal
from sana_kernel.visual_engine import VisualKnowledgeEngine
from sana_kernel.visual_models import VisualAsset, VisualValidationError
from sana_kernel.provenance import ProvenanceError
from sana_kernel.visual_store import VisualSQLiteStore



class FakeAuthenticator:
    """Test-only issuer boundary. Production uses OIDCAuthenticator and signed JWTs."""
    def __init__(self):
        self.tokens = {}

    def issue(self, subject, roles, *, human=True, signed_in_seconds_ago=0):
        token = "test-token-" + str(len(self.tokens) + 1)
        self.tokens[token] = AuthenticatedPrincipal(
            issuer="https://iam.example.test/realms/sana",
            subject=subject,
            audience=("sana-vki",),
            client_id="sana-vki",
            roles=frozenset(roles),
            token_id="jti-" + str(len(self.tokens) + 1),
            issued_at=1800000000,
            expires_at=1800003600,
            auth_time=int(time.time()) - signed_in_seconds_ago if human else None,
            acr="1",
            amr=("pwd", "otp"),
        )
        return token

    def verify_access_token(self, token):
        if token not in self.tokens:
            raise ValueError("invalid test token")
        return self.tokens[token]


def sample_asset(**overrides):
    data = {
        "id": "SANA-VIS-D01-000001",
        "title": "Age-dependent pediatric anatomy diagram",
        "primary_domain": "D01",
        "visual_type": "diagram",
        "modality": "not_applicable",
        "age_groups": ["neonate", "infant"],
        "anatomy": ["normal anatomy"],
        "anatomy_regions": ["Brain"],
        "cross_cutting_domains": ["Neonatal"],
        "clinical_concepts": ["development"],
        "diagnostic_tasks": ["detection"],
        "original_caption": "Figure 1. Example original publisher caption.",
        "sana_annotation": "SANA annotation: synthetic example for metadata tests; not clinical guidance.",
        "article_title": "Synthetic test article",
        "journal_title": "Example Journal",
        "journal_issn": "1234-5679",
        "publication_year": 2026,
        "article_doi": "10.0000/example",
        "article_pmid": None,
        "source_url": "https://example.org/article",
        "figure_number": "Figure 1",
        "article_source_verification": "verified",
        "article_source_verifier": "article-source-1",
        "article_source_verified_at": "2026-12-24T09:00:00+00:00",
        "article_source_evidence_url": "https://example.org/article-source-evidence",
        "article_source_record_title": "Synthetic test article",
        "article_source_record_journal": "Example Journal",
        "article_source_record_year": 2026,
        "article_source_record_doi": "10.0000/example",
        "article_source_record_url": "https://api.crossref.org/works/10.0000%2Fexample",
        "article_source_snapshot_ids": ["VKS-ARTICLE-SOURCE-TEST"],
        "ranking_snapshot_ids": ["VKS-JCR-TEST", "VKS-SCIMAGO-TEST"],
        "ranking_records": [
            {"provider": "JCR_JIF", "issn": "1234-5679", "journal_title": "Example Journal",
             "ranking_year": 2026, "subject_category": "Radiology", "quartile": "Q1",
             "evidence_url": "https://example.org/jcr-evidence", "verifier": "source-1",
             "verified_at": "2026-12-24T10:00:00+00:00", "snapshot_sha256": "a" * 64},
            {"provider": "SCIMAGO_SJR", "issn": "1234-5679", "journal_title": "Example Journal",
             "ranking_year": 2026, "subject_category": "Radiology", "quartile": "Q1",
             "evidence_url": "https://www.scimagojr.com/journalrank.php?issn=1234-5679",
             "verifier": "source-1", "verified_at": "2026-12-24T10:01:00+00:00",
             "snapshot_sha256": "b" * 64},
        ],
        "figure_source_url": "https://example.org/article#figure-1",
        "figure_caption_evidence_url": "https://example.org/article#figure-1-caption",
        "figure_caption_verified_by": "article-source-1",
        "figure_caption_verified_at": "2026-12-24T09:05:00+00:00",
        "journal_verification": "verified",
        "journal_verifier": "source-1",
        "journal_verified_at": "2026-12-24T10:00:00+00:00",
        "ranking_year": 2026,
        "quartile_system": "JCR_JIF",
        "quartile": "Q1",
        "subject_category": "Radiology",
        "quartile_evidence_url": "https://example.org/jcr-evidence",
        "scientific_review_status": "reviewed",
        "scientific_reviewer": "Test reviewer",
        "scientific_reviewed_at": "2026-12-24T10:00:00+00:00",
        "scientific_review_note": "Reviewed source methods, figure interpretation, pediatric applicability and limitations.",
        "rights_status": "open_license",
        "rights_reviewer": "rights-1",
        "rights_reviewed_at": "2026-12-24T10:00:00+00:00",
        "rights_evidence_url": "https://example.org/rights-evidence",
        "rights_scope": "figure",
        "rights_restrictions": "Attribution to the original authors and source is required.",
        "approver": "approver-1",
        "approved_at": "2026-12-24T10:00:00+00:00",
        "license_name": "CC BY 4.0",
        "license_url": "https://creativecommons.org/licenses/by/4.0/",
        "permitted_uses": ["display", "annotate"],
        "status": "DRAFT",
    }
    data.update(overrides)
    return data


class VisualModelTests(unittest.TestCase):
    def test_valid_q1_asset(self):
        asset = VisualAsset.from_dict(sample_asset(status="APPROVED_REFERENCE"))
        self.assertEqual(asset.quartile_system, "JCR_JIF")

    def test_article_source_and_journal_ranking_are_independently_verified(self):
        raw = sample_asset(article_source_verifier="source-1")
        with self.assertRaisesRegex(VisualValidationError, "different actors"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(article_source_evidence_url=None)
        with self.assertRaisesRegex(VisualValidationError, "independent verifier"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(article_source_evidence_url="https://example.org/jcr-evidence")
        with self.assertRaisesRegex(VisualValidationError, "distinct evidence sources"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(article_source_verification="unverified", article_source_verifier=None,
                           article_source_verified_at=None, article_source_evidence_url=None,
                           status="SOURCE_VERIFIED")
        with self.assertRaisesRegex(VisualValidationError, "independently verified article"):
            VisualAsset.from_dict(raw)

    def test_article_source_supports_pmid_only_and_checks_record_identifier(self):
        raw = sample_asset(article_doi=None, article_pmid="12345678", article_source_record_doi=None,
                           article_source_record_pmid="12345678")
        asset = VisualAsset.from_dict(raw)
        self.assertEqual(asset.article_pmid, "12345678")
        with self.assertRaisesRegex(VisualValidationError, "PMID does not match"):
            VisualAsset.from_dict(sample_asset(article_doi=None, article_pmid="12345678",
                                               article_source_record_doi=None,
                                               article_source_record_pmid="87654321"))

    def test_article_source_snapshot_must_match_declared_metadata(self):
        for overrides, message in [
            ({"article_source_record_title": "Different title"}, "does not match the declared article title"),
            ({"article_source_record_journal": "Different journal"}, "does not match the declared journal"),
            ({"article_source_record_year": 2025}, "does not match publication_year"),
            ({"article_source_record_doi": "10.0000/other"}, "does not match article_doi"),
            ({"figure_source_url": None}, "figure-level source and original-caption verification"),
        ]:
            with self.subTest(overrides=overrides):
                with self.assertRaisesRegex(VisualValidationError, message):
                    VisualAsset.from_dict(sample_asset(**overrides))

    def test_rights_governance_requires_action_scope_and_evidence(self):
        raw = sample_asset(status="RIGHTS_CLEARED", rights_evidence_url=None)
        with self.assertRaisesRegex(VisualValidationError, "evidence URL"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(status="RIGHTS_CLEARED", rights_restrictions=None)
        with self.assertRaisesRegex(VisualValidationError, "rights restrictions"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(status="RIGHTS_CLEARED", rights_scope=None)
        with self.assertRaisesRegex(VisualValidationError, "specific figure"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(status="RIGHTS_CLEARED", permitted_uses=[])
        with self.assertRaisesRegex(VisualValidationError, "explicitly permitted action"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(permitted_uses=["redistribute_everything"])
        with self.assertRaisesRegex(VisualValidationError, "unsupported rights action"):
            VisualAsset.from_dict(raw)

    def test_scientific_review_requires_rationale(self):
        with self.assertRaisesRegex(VisualValidationError, "review rationale"):
            VisualAsset.from_dict(sample_asset(scientific_review_note=None))

    def test_scientific_reviewer_must_be_independent(self):
        raw = sample_asset(scientific_reviewer="article-source-1")
        with self.assertRaisesRegex(VisualValidationError, "scientific review must be independent"):
            VisualAsset.from_dict(raw)

    def test_rights_reviewer_and_final_approver_are_independent(self):
        raw = sample_asset(status="RIGHTS_CLEARED", rights_reviewer="article-source-1")
        with self.assertRaisesRegex(VisualValidationError, "rights review must be independent"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(status="APPROVED_REFERENCE", approver="rights-1")
        with self.assertRaisesRegex(VisualValidationError, "final approver must be independent"):
            VisualAsset.from_dict(raw)

    def test_q1_system_is_explicit(self):
        raw = sample_asset(quartile_system="JCR_JIF")
        self.assertEqual(VisualAsset.from_dict(raw).quartile_system, "JCR_JIF")
        raw["quartile_system"] = "SCIMAGO_SJR"
        self.assertEqual(VisualAsset.from_dict(raw).quartile_system, "SCIMAGO_SJR")
        raw["quartile_system"] = "JCR_JCI"
        raw["ranking_records"][0]["provider"] = "JCR_JCI"
        self.assertEqual(VisualAsset.from_dict(raw).quartile_system, "JCR_JCI")
        raw["quartile_system"] = "OTHER"
        with self.assertRaisesRegex(VisualValidationError, "invalid quartile_system"):
            VisualAsset.from_dict(raw)

    def test_verified_journal_requires_evidence(self):
        raw = sample_asset(quartile_evidence_url=None)
        with self.assertRaisesRegex(VisualValidationError, "evidence URL"):
            VisualAsset.from_dict(raw)

    def test_q1_does_not_imply_rights(self):
        raw = sample_asset(rights_status="unknown", status="DRAFT")
        self.assertEqual(VisualAsset.from_dict(raw).journal_verification, "verified")
        with self.assertRaisesRegex(VisualValidationError, "requires cleared reuse rights"):
            VisualAsset.from_dict(dict(raw, status="RIGHTS_CLEARED"))

    def test_approval_requires_all_three_gates(self):
        raw = sample_asset(status="APPROVED_REFERENCE", journal_verification="unverified",
                           ranking_year=None, quartile_system=None, quartile=None,
                           subject_category=None, quartile_evidence_url=None,
                           journal_rank=None, category_size=None)
        with self.assertRaisesRegex(VisualValidationError, "independently verified article and journal sources"):
            VisualAsset.from_dict(raw)

    def test_original_caption_and_annotation_required(self):
        with self.assertRaisesRegex(VisualValidationError, "original_caption"):
            VisualAsset.from_dict(sample_asset(original_caption=""))

    def test_optional_metadata_fields_reject_non_string_types(self):
        for field_name in ("article_source_verifier", "license_name", "rights_restrictions", "figure_source_url"):
            with self.subTest(field=field_name):
                with self.assertRaisesRegex(VisualValidationError, f"{field_name} must be a string"):
                    VisualAsset.from_dict(sample_asset(**{field_name: 123}))

    def test_reject_patient_level_fields(self):
        raw = sample_asset()
        raw["patient_id"] = "123"
        with self.assertRaisesRegex(VisualValidationError, "patient-level"):
            VisualAsset.from_dict(raw)

    def test_reject_non_https_source(self):
        with self.assertRaisesRegex(VisualValidationError, "HTTPS"):
            VisualAsset.from_dict(sample_asset(source_url="http://example.org/article"))

    def test_reject_url_credentials_in_source(self):
        with self.assertRaisesRegex(VisualValidationError, "HTTPS"):
            VisualAsset.from_dict(sample_asset(source_url="https://user:pass@example.org/article"))

    def test_reject_bad_hash(self):
        with self.assertRaisesRegex(VisualValidationError, "64 hexadecimal"):
            VisualAsset.from_dict(sample_asset(sha256="bad"))


    def test_review_status_requires_reviewer_and_timezone(self):
        raw = sample_asset(status="SCIENTIFICALLY_REVIEWED",
                           scientific_review_status="unreviewed",
                           scientific_reviewer=None, scientific_reviewed_at=None)
        with self.assertRaisesRegex(VisualValidationError, "independently verified article and journal sources plus named scientific review"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(scientific_reviewed_at="2026-12-24T10:00:00")
        with self.assertRaisesRegex(VisualValidationError, "include a timezone"):
            VisualAsset.from_dict(raw)

    def test_status_lifecycle_enforces_all_prior_quality_gates(self):
        raw = sample_asset(status="SOURCE_VERIFIED", journal_verification="unverified",
                           ranking_year=None, quartile_system=None, quartile=None, subject_category=None,
                           quartile_evidence_url=None)
        with self.assertRaisesRegex(VisualValidationError, "SOURCE_VERIFIED requires"):
            VisualAsset.from_dict(raw)
        raw = sample_asset(status="RIGHTS_CLEARED", scientific_review_status="unreviewed",
                           scientific_reviewer=None, scientific_reviewed_at=None)
        with self.assertRaisesRegex(VisualValidationError, "independently verified article and journal sources plus named scientific review"):
            VisualAsset.from_dict(raw)

    def test_phi_guard_normalizes_field_name_variants(self):
        for key in ("patientName", "Patient-ID", "patient id", "dicomStudyUID",
                    "pixelData", "medicalRecordNumber", "patient_email"):
            raw = sample_asset()
            raw[key] = "must-not-enter-registry"
            with self.subTest(key=key):
                with self.assertRaises(VisualValidationError):
                    VisualAsset.from_dict(raw)

    def test_full_eighteen_domain_taxonomy_is_present_and_unique(self):
        from sana_kernel.visual_models import (AGE_GROUPS, ANATOMY_REGIONS, CROSS_CUTTING_DOMAINS,
                                                DIAGNOSTIC_TASKS, DOMAINS, MODALITIES, VISUAL_TYPES,
                                                _TAXONOMY, _VISUAL_TAXONOMY)
        domain_ids = [item["id"] for item in _TAXONOMY["domains"]]
        self.assertEqual(domain_ids, [f"D{i:02d}" for i in range(1, 19)])
        self.assertEqual(DOMAINS, set(domain_ids))
        self.assertEqual(len(_VISUAL_TAXONOMY["anatomy_regions"]), len(ANATOMY_REGIONS))
        self.assertEqual(len(_VISUAL_TAXONOMY["cross_cutting_domains"]), len(CROSS_CUTTING_DOMAINS))
        self.assertEqual(set(_VISUAL_TAXONOMY["modalities"]), MODALITIES)
        self.assertEqual(set(_VISUAL_TAXONOMY["visual_types"]), VISUAL_TYPES)
        self.assertEqual(set(_VISUAL_TAXONOMY["diagnostic_tasks"]), DIAGNOSTIC_TASKS)
        for axis in ("anatomy_regions", "cross_cutting_domains", "modalities", "visual_types", "diagnostic_tasks"):
            values = _VISUAL_TAXONOMY[axis]
            self.assertEqual(len(values), len(set(values)), f"{axis} contains duplicate taxonomy values")
        self.assertEqual(len(_TAXONOMY["age_groups"]), len(AGE_GROUPS))

    def test_anatomy_and_cross_cutting_taxonomies_are_controlled(self):
        from sana_kernel.visual_models import ANATOMY_REGIONS, CROSS_CUTTING_DOMAINS
        self.assertEqual(len(ANATOMY_REGIONS), 9)
        self.assertEqual(len(CROSS_CUTTING_DOMAINS), 12)
        with self.assertRaisesRegex(VisualValidationError, "unsupported anatomy_regions"):
            VisualAsset.from_dict(sample_asset(anatomy_regions=["Unknown Organ"]))
        with self.assertRaisesRegex(VisualValidationError, "unsupported cross_cutting_domains"):
            VisualAsset.from_dict(sample_asset(cross_cutting_domains=["Unknown Topic"]))
        with self.assertRaisesRegex(VisualValidationError, "unsupported diagnostic_tasks"):
            VisualAsset.from_dict(sample_asset(diagnostic_tasks=["invented-task"]))

    def test_duplicate_taxonomy_values_are_rejected(self):
        with self.assertRaisesRegex(VisualValidationError, "age_groups must not contain duplicates"):
            VisualAsset.from_dict(sample_asset(age_groups=["neonate", "neonate"]))
        with self.assertRaisesRegex(VisualValidationError, "permitted_uses must not contain duplicates"):
            VisualAsset.from_dict(sample_asset(permitted_uses=["display", "display"]))

    def test_pediatric_age_group_is_required(self):
        with self.assertRaisesRegex(VisualValidationError, "at least one pediatric age group"):
            VisualAsset.from_dict(sample_asset(age_groups=[]))

    def test_verified_journal_requires_ranking_year_and_valid_issn(self):
        with self.assertRaisesRegex(VisualValidationError, "ranking year"):
            VisualAsset.from_dict(sample_asset(ranking_year=None))
        with self.assertRaisesRegex(VisualValidationError, "valid ISSN including checksum"):
            VisualAsset.from_dict(sample_asset(journal_issn="1234-5678"))

    def test_asset_uri_requires_storage_rights(self):
        with self.assertRaisesRegex(VisualValidationError, "explicit storage permission"):
            VisualAsset.from_dict(sample_asset(asset_uri="https://cdn.example.org/figure.png"))
        asset = VisualAsset.from_dict(sample_asset(asset_uri="https://cdn.example.org/figure.png",
                                                   permitted_uses=["store", "display"]))
        self.assertEqual(asset.asset_uri, "https://cdn.example.org/figure.png")

    def test_approved_reference_requires_q1_journal(self):
        raw = sample_asset(status="APPROVED_REFERENCE", quartile="Q2")
        for record in raw["ranking_records"]:
            record["quartile"] = "Q2"
        with self.assertRaisesRegex(VisualValidationError, "requires independently evidenced Q1"):
            VisualAsset.from_dict(raw)

    def test_approved_reference_cannot_bypass_source_and_figure_rights_gates(self):
        cases = [
            ({"article_source_verification": "unverified", "article_source_verifier": None,
              "article_source_verified_at": None, "article_source_evidence_url": None,
              "article_source_record_title": None, "article_source_record_journal": None,
              "article_source_record_year": None, "article_source_record_url": None,
              "article_source_record_doi": None, "figure_source_url": None,
              "figure_caption_evidence_url": None, "figure_caption_verified_by": None,
              "figure_caption_verified_at": None}, "independently verified article and journal sources"),
            ({"rights_evidence_url": None}, "evidence URL"),
            ({"rights_scope": None}, "specific figure"),
            ({"permitted_uses": []}, "explicitly permitted action"),
            ({"rights_reviewer": None, "rights_reviewed_at": None}, "rights reviewer"),
        ]
        for overrides, message in cases:
            with self.subTest(overrides=overrides):
                with self.assertRaisesRegex(VisualValidationError, message):
                    VisualAsset.from_dict(sample_asset(status="APPROVED_REFERENCE", **overrides))

    def test_approved_reference_requires_cleared_rights(self):
        with self.assertRaisesRegex(VisualValidationError, "requires cleared reuse rights"):
            VisualAsset.from_dict(sample_asset(status="APPROVED_REFERENCE",
                                               rights_status="unknown",
                                               license_name=None, license_url=None))


class VisualEngineTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = VisualSQLiteStore(Path(self.tmp.name) / "knowledge.sqlite3")
        self.auth = FakeAuthenticator()
        self.engine = VisualKnowledgeEngine(self.store, authenticator=self.auth)

    def ingest_unverified(self, raw):
        """Only what a contributor may state; every verification field is empty."""
        clean = dict(raw)
        clean.update({
            "article_source_verification": "unverified", "article_source_verifier": None,
            "article_source_verified_at": None, "article_source_evidence_url": None,
            "article_source_record_title": None, "article_source_record_journal": None,
            "article_source_record_year": None, "article_source_record_doi": None,
            "article_source_record_pmid": None, "article_source_record_url": None,
            "article_source_snapshot_ids": [], "figure_caption_evidence_url": None,
            "figure_caption_verified_by": None, "figure_caption_verified_at": None,
            "journal_verification": "unverified", "journal_verifier": None,
            "journal_verified_at": None, "quartile_system": None, "quartile": None,
            "subject_category": None, "ranking_year": None, "journal_rank": None,
            "category_size": None, "quartile_evidence_url": None,
            "ranking_snapshot_ids": [], "ranking_records": [], "status": "DRAFT",
        })
        token = self.auth.issue("metadata-ingestor-1", ["metadata_ingestor"])
        self.engine.ingest(clean, access_token=token)
        return clean

    def ingest(self, raw):
        clean = self.ingest_unverified(raw)
        article_record = {"doi": clean.get("article_doi"), "title": clean["article_title"],
                          "journal": clean["journal_title"], "publication_year": clean["publication_year"]}
        article_raw = json.dumps(article_record, sort_keys=True)
        article_snapshot = {
            "provider": "CROSSREF", "request_url": "https://api.crossref.org/works/test",
            "final_url": "https://api.crossref.org/works/test", "retrieved_at": "2026-12-24T00:00:00+00:00",
            "http_status": 200, "content_type": "application/json",
            "payload_sha256": hashlib.sha256(article_raw.encode()).hexdigest(),
            "snapshot_payload": article_raw, "normalized_payload": article_record,
        }
        pubmed_record = dict(article_record, pmid="25256565")
        pubmed_raw = json.dumps(pubmed_record, sort_keys=True)
        pubmed_snapshot = {
            "provider": "PUBMED", "request_url": "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi",
            "final_url": "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi", "retrieved_at": "2026-12-24T00:00:01+00:00",
            "http_status": 200, "content_type": "application/json",
            "payload_sha256": hashlib.sha256(pubmed_raw.encode()).hexdigest(),
            "source_response_sha256": hashlib.sha256(b"<PubmedArticle/>").hexdigest(),
            "snapshot_payload": pubmed_raw, "normalized_payload": pubmed_record,
        }
        figure_record = {
            "article_title": clean["article_title"], "article_doi": clean["article_doi"],
            "article_pmid": None, "figure_number": clean["figure_number"],
            "original_caption": clean["original_caption"],
            "figure_source_url": clean["figure_source_url"],
            "evidence_url": clean["source_url"], "publisher_host": "example.org",
        }
        figure_raw = json.dumps(figure_record, ensure_ascii=False, sort_keys=True)
        figure_snapshot = {
            "provider": "PUBLISHER_FIGURE", "request_url": clean["source_url"],
            "final_url": clean["source_url"], "retrieved_at": "2026-12-24T00:00:02+00:00",
            "http_status": 200, "content_type": "application/json",
            "payload_sha256": hashlib.sha256(figure_raw.encode()).hexdigest(),
            "source_response_sha256": hashlib.sha256(b"<html>publisher figure caption</html>").hexdigest(),
            "snapshot_payload": figure_raw, "normalized_payload": figure_record,
        }
        article_token = self.auth.issue("article-source-1", ["article_source_verifier"])
        with patch("sana_kernel.visual_engine.verify_article",
                   return_value=({"providers": ["Crossref", "PubMed"], "verified": True,
                                  "records": [article_record, pubmed_record]},
                                 [article_snapshot, pubmed_snapshot])), \
             patch("sana_kernel.visual_engine.capture_figure_caption",
                   return_value=figure_snapshot):
            self.engine.verify_article_source(clean["id"], access_token=article_token,
                                               confirm_figure_caption=True)
        ranking_record = {"issn": clean["journal_issn"], "journal_title": clean["journal_title"],
                          "ranking_year": clean.get("ranking_year") or 2026,
                          "subject_category": clean.get("subject_category") or "Radiology",
                          "quartile": "Q1", "quartile_system": "JCR_JIF",
                          "metric_name": "JIF", "metric_value": 2.0, "rank": 10, "category_size": 100}
        ranking_raw = json.dumps(ranking_record, sort_keys=True)
        ranking_snapshot = {
            "provider": "JCR_JIF", "request_url": "https://api.clarivate.com/test",
            "final_url": "https://api.clarivate.com/test", "retrieved_at": "2026-12-24T00:01:00+00:00",
            "http_status": 200, "content_type": "application/json",
            "payload_sha256": hashlib.sha256(ranking_raw.encode()).hexdigest(),
            "snapshot_payload": ranking_raw, "normalized_payload": ranking_record,
        }
        journal_token = self.auth.issue("journal-source-1", ["journal_verifier"])
        with patch("sana_kernel.visual_engine.capture_journal_ranking",
                   return_value=(ranking_record, ranking_snapshot)):
            self.engine.verify_journal_ranking(
                clean["id"], access_token=journal_token, system="JCR_JIF",
                source_url="https://api.clarivate.com/test", ranking_year=2026,
                subject_category="Radiology",
            )
        scimago_record = dict(ranking_record, quartile_system="SCIMAGO_SJR",
                              metric_name="SJR", metric_value=1.25, rank=12)
        scimago_raw = json.dumps(scimago_record, sort_keys=True)
        scimago_snapshot = {
            "provider": "SCIMAGO_SJR",
            "request_url": "https://www.scimagojr.com/journalrank.php?issn=1234-5679",
            "final_url": "https://www.scimagojr.com/journalrank.php?issn=1234-5679",
            "retrieved_at": "2026-12-24T00:02:00+00:00", "http_status": 200,
            "content_type": "application/json",
            "payload_sha256": hashlib.sha256(scimago_raw.encode()).hexdigest(),
            "source_response_sha256": hashlib.sha256(b"synthetic SCImago response").hexdigest(),
            "snapshot_payload": scimago_raw, "normalized_payload": scimago_record,
        }
        with patch("sana_kernel.visual_engine.capture_journal_ranking",
                   return_value=(scimago_record, scimago_snapshot)):
            self.engine.verify_journal_ranking(
                clean["id"], access_token=journal_token, system="SCIMAGO_SJR",
                source_url="https://www.scimagojr.com/journalrank.php?issn=1234-5679",
                ranking_year=2026, subject_category="Radiology",
            )
        return self.store.get(clean["id"])

    def transition(self, asset_id, target_status, *, actor_id, actor_role, reason):
        token = self.auth.issue(actor_id, [actor_role])
        return self.engine.transition(asset_id, target_status, access_token=token, reason=reason)

    def search(self, query="", **kwargs):
        kwargs["access_token"] = self.auth.issue("reader", ["vki_reader"])
        return self.engine.search(query, **kwargs)

    def get(self, asset_id):
        token = self.auth.issue("reader", ["vki_reader"])
        return self.engine.get(asset_id, access_token=token)

    def audit_history(self, asset_id):
        token = self.auth.issue("auditor", ["vki_auditor"])
        return self.engine.audit_history(asset_id, access_token=token)

    def tearDown(self):
        self.tmp.cleanup()

    def test_ingestion_discards_caller_supplied_rights_and_asset_uri(self):
        self.ingest(sample_asset(
            permitted_uses=["store", "display"],
            asset_uri="https://cdn.example.org/figure.png",
            rights_status="open_license",
            rights_reviewer="forged-reviewer",
            rights_evidence_url="https://example.org/forged-rights",
        ))
        asset = self.store.get("SANA-VIS-D01-000001")
        self.assertEqual(asset.rights_status, "unknown")
        self.assertIsNone(asset.rights_reviewer)
        self.assertIsNone(asset.rights_evidence_url)
        self.assertIsNone(asset.asset_uri)
        self.assertEqual(asset.permitted_uses, ["store", "display"])

    def test_ingest_search_and_stats(self):
        self.ingest(sample_asset())
        found = self.search("pediatric anatomy", quartile_system="JCR_JIF", quartile="Q1", approved_only=False)
        self.assertEqual(len(found), 1)
        stats = self.store.stats()
        self.assertEqual(stats["total"], 1)
        self.assertEqual(stats["verified_q1"], 1)
        self.assertEqual(stats["rights_cleared"], 0)
        self.assertEqual(stats["article_sources_verified"], 1)
        self.assertEqual(len(stats["by_domain"]), 18)
        self.assertEqual(len(self.search(anatomy_region="Brain", approved_only=False)), 1)
        self.assertEqual(len(self.search(cross_cutting_domain="Neonatal", approved_only=False)), 1)

    def test_ingestion_rejects_unassigned_article_source_verifier(self):
        engine = VisualKnowledgeEngine(self.store, authenticator=self.auth)
        token = self.auth.issue("source-1", ["metadata_ingestor"])
        with self.assertRaisesRegex(VisualValidationError, "verification claims"):
            engine.ingest(sample_asset(), access_token=token)

    def test_search_hides_unapproved_assets_by_default(self):
        self.ingest(sample_asset())
        self.assertEqual(self.search("pediatric anatomy"), [])
        self.assertEqual(len(self.search("pediatric anatomy", approved_only=False)), 1)

    def test_search_treats_injected_sql_as_plain_text(self):
        self.ingest(sample_asset())
        self.assertEqual(self.search("\\'; DROP TABLE visual_assets; --", approved_only=False), [])
        self.assertEqual(self.store.stats()["total"], 1)

    def test_duplicate_sha256_rejected(self):
        digest = "a" * 64
        self.ingest(sample_asset(sha256=digest))
        raw = sample_asset(id="SANA-VIS-D01-000002", sha256=digest)
        with self.assertRaisesRegex(VisualValidationError, "duplicate content hash"):
            self.ingest(raw)

    def test_a_confirmed_print_year_is_recorded_and_nothing_else_is_excused(self):
        def snapshot(provider, record):
            raw = json.dumps(record, sort_keys=True)
            return {"provider": provider, "request_url": "https://example.org/a", "final_url": "https://example.org/a",
                    "retrieved_at": "2026-12-24T00:00:00+00:00", "http_status": 200, "content_type": "application/json",
                    "payload_sha256": hashlib.sha256(raw.encode()).hexdigest(), "snapshot_payload": raw,
                    "source_response_sha256": hashlib.sha256(raw.encode()).hexdigest(), "normalized_payload": record}

        raw = sample_asset(article_pmid="25256565")
        year = raw["publication_year"]
        article = {"doi": raw["article_doi"], "title": raw["article_title"], "journal": raw["journal_title"], "issn": []}
        crossref = {**article, "publication_year": year + 1, "publication_dates": {"published-print": {"year": year + 1}}}
        pubmed = {**article, "pmid": "25256565", "publication_year": year, "publication_dates": {
            "article_date_electronic": {"year": year}, "journal_issue_date": {"year": year + 1}}}
        figure = {"original_caption": raw["original_caption"], "figure_number": raw["figure_number"],
                  "figure_source_url": raw["figure_source_url"], "article_title": raw["article_title"]}
        self.ingest_unverified(raw)
        verify = lambda **options: self.engine.verify_article_source(
            raw["id"], access_token=self.auth.issue("source-1", ["article_source_verifier"]),
            confirm_figure_caption=True, **options)
        with patch("sana_kernel.provenance._crossref_record", return_value=(crossref, snapshot("CROSSREF", crossref))), \
                patch("sana_kernel.provenance._pubmed_record", return_value=(pubmed, snapshot("PUBMED", pubmed))), \
                patch("sana_kernel.visual_engine.capture_figure_caption", return_value=snapshot("PUBLISHER_FIGURE", figure)):
            with self.assertRaisesRegex(ProvenanceError, "print year"):
                verify()
            asset = verify(confirm_print_year=True)
        self.assertEqual((asset.article_source_verification, asset.article_source_record_year), ("verified", year))
        self.assertIn("print year", self.store.audit_history(raw["id"])[-1]["reason"])

    def test_figure_review_needs_a_person_who_signed_in_recently(self):
        self.ingest(sample_asset())
        for options, message in (({"human": False}, "human login"), ({"signed_in_seconds_ago": 3700}, "last hour")):
            token = self.auth.issue("source-1", ["journal_verifier"], **options)
            with self.assertRaisesRegex(VisualValidationError, message):
                self.engine.transition("SANA-VIS-D01-000001", "SOURCE_VERIFIED", access_token=token, reason="r")
        self.assertEqual(self.get("SANA-VIS-D01-000001").status, "DRAFT")

    def test_rights_filter_requires_governed_rights_clearance_not_license_metadata_alone(self):
        self.ingest(sample_asset(rights_status="open_license", status="DRAFT"))
        self.assertEqual(self.search(rights_cleared=True), [])
        self.assertEqual(self.store.stats()["rights_cleared"], 0)
        self.transition("SANA-VIS-D01-000001", "SOURCE_VERIFIED",
                               actor_id="source-1", actor_role="journal_verifier", reason="Source verified")
        self.transition("SANA-VIS-D01-000001", "SCIENTIFICALLY_REVIEWED",
                               actor_id="Test reviewer", actor_role="scientific_reviewer", reason="Scientific review")
        rights_token = self.auth.issue("rights-1", ["rights_officer"])
        now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
        decisions = []
        for action in ("display", "annotate"):
            decisions.append({
                "action": action,
                "evidence_url": "https://example.org/figure-rights-evidence",
                "evidence_sha256": "d" * 64,
                "terms": {
                    "rights_holder": "Example publisher",
                    "basis": "CC_LICENSE",
                    "license_id": "CC-BY-4.0",
                    "license_url": "https://creativecommons.org/licenses/by/4.0/",
                    "territories": ["VN"],
                    "valid_from": now,
                    "valid_until": None,
                    "derivatives_allowed": True,
                    "sublicensing_allowed": False,
                    "attribution_required": True,
                    "attribution_text": "Original authors, journal, DOI; CC BY 4.0.",
                },
            })
        self.engine.grant_figure_rights(
            "SANA-VIS-D01-000001", decisions, access_token=rights_token,
            reason="Independent figure-level license review",
        )
        self.transition("SANA-VIS-D01-000001", "RIGHTS_CLEARED",
                               actor_id="rights-1", actor_role="rights_officer", reason="License verified")
        self.assertEqual(len(self.search(rights_cleared=True, approved_only=False)), 1)
        self.assertEqual(self.store.stats()["rights_cleared"], 1)
        self.assertEqual(self.store.stats()["rights_by_action"],
                         {"store": 0, "display": 1, "annotate": 1, "distribute": 0})
        self.assertEqual(len(self.search(permitted_use="display", approved_only=False)), 1)
        self.assertEqual(self.search(permitted_use="distribute", approved_only=False), [])
        self.engine.revoke_figure_rights(
            "SANA-VIS-D01-000001", "display", access_token=rights_token,
            reason="Publisher permission withdrawn",
        )
        downgraded = self.store.get("SANA-VIS-D01-000001")
        self.assertEqual(downgraded.status, "SCIENTIFICALLY_REVIEWED")
        self.assertEqual(downgraded.rights_status, "unknown")
        self.assertEqual(self.store.stats()["rights_cleared"], 0)
        with self.assertRaisesRegex(VisualValidationError, "blocked until"):
            self.engine.authorize_figure_action(
                "SANA-VIS-D01-000001", "display", territory="VN",
                access_token=self.auth.issue("reader", ["vki_reader"]),
            )


    def test_expired_grant_is_not_reported_as_cleared(self):
        self.ingest(sample_asset(permitted_uses=["display"]))
        self.transition("SANA-VIS-D01-000001", "SOURCE_VERIFIED",
                        actor_id="s", actor_role="journal_verifier", reason="r")
        self.transition("SANA-VIS-D01-000001", "SCIENTIFICALLY_REVIEWED",
                        actor_id="r", actor_role="scientific_reviewer", reason="r")
        now = datetime.now(timezone.utc)
        self.engine.grant_figure_rights("SANA-VIS-D01-000001", [{
            "action": "display", "evidence_url": "https://example.org/permission", "evidence_sha256": "d" * 64,
            "terms": {"rights_holder": "Publisher", "basis": "PUBLISHER_PERMISSION", "permission_reference": "P-1",
                      "territories": ["VN"], "valid_from": now.isoformat(),
                      "valid_until": (now + timedelta(days=30)).isoformat(), "derivatives_allowed": False,
                      "sublicensing_allowed": False, "attribution_required": False},
        }], access_token=self.auth.issue("rights-1", ["rights_officer"]), reason="r")
        self.transition("SANA-VIS-D01-000001", "RIGHTS_CLEARED",
                        actor_id="rights-1", actor_role="rights_officer", reason="r")
        reader = self.auth.issue("reader", ["vki_reader"])
        self.assertEqual(self.engine.stats(access_token=reader)["rights_cleared_current"], 1)

        class Later(datetime):
            @classmethod
            def now(cls, tz=None):
                return datetime.now(tz) + timedelta(days=31)

        with patch("sana_kernel.rights_governance.datetime", Later):
            self.assertEqual(self.search(rights_cleared=True, approved_only=False), [])
            self.assertEqual(self.search(permitted_use="display", approved_only=False), [])
            self.assertFalse(self.search(approved_only=False)[0]["rights_current"])
            self.assertEqual(self.engine.stats(access_token=reader)["rights_cleared_current"], 0)

    def test_stale_writer_cannot_overwrite_newer_evidence(self):
        asset = self.ingest(sample_asset())
        stale = self.engine._payload(asset)
        actor = self.auth.verify_access_token(self.auth.issue("source-9", ["journal_verifier"]))
        asset.title = "Changed by someone else"
        self.store.transition(asset, "DRAFT", actor, "journal_verifier", "r", asset.updated_at)
        asset.title = "Stale"
        with self.assertRaisesRegex(VisualValidationError, "changed concurrently"):
            self.store.transition(asset, "DRAFT", actor, "journal_verifier", "r", asset.updated_at,
                                  expected_payload=stale)

    def test_insert_or_replace_cannot_rewrite_append_only_ledgers(self):
        self.ingest(sample_asset())
        with self.engine.rights_governance.store._connect() as db:
            db.execute("INSERT INTO figure_rights_events VALUES"
                       "(1,'A','f','display','REVOKE','{}','u','h','i','s','c',NULL,'rights_officer','r','t')")
        for table, column in (("visual_audit", "actor_id"), ("figure_rights_events", "actor_subject"),
                              ("provenance_snapshots", "actor_subject")):
            with self.subTest(table):
                db = sqlite3.connect(str(self.store.path))
                try:
                    before = db.execute(f"SELECT * FROM {table}").fetchall()
                    names = [row[1] for row in db.execute(f"PRAGMA table_info({table})")]
                    forged = list(before[0])
                    forged[names.index(column)] = "attacker"
                    try:
                        db.execute(f"INSERT OR REPLACE INTO {table} VALUES({','.join('?' * len(forged))})", forged)
                    except sqlite3.IntegrityError:
                        pass
                    self.assertEqual(db.execute(f"SELECT * FROM {table}").fetchall(), before)
                finally:
                    db.close()

    def test_duplicate_hash_is_rejected_atomically_by_store(self):
        digest = "b" * 64
        def unverified_asset(asset_id, content_hash):
            return VisualAsset.from_dict(sample_asset(
                id=asset_id, sha256=content_hash,
                article_source_verification="unverified", article_source_verifier=None,
                article_source_verified_at=None, article_source_evidence_url=None,
                article_source_record_title=None, article_source_record_journal=None,
                article_source_record_year=None, article_source_record_doi=None,
                article_source_record_pmid=None, article_source_record_url=None,
                article_source_snapshot_ids=[], journal_verification="unverified",
                journal_verifier=None, journal_verified_at=None, quartile_system=None,
                quartile=None, subject_category=None, ranking_year=None, journal_rank=None,
                category_size=None, quartile_evidence_url=None, ranking_snapshot_ids=[],
            ))
        self.store.put(unverified_asset("SANA-VIS-D01-000002", digest),
                       actor=self.auth.tokens[self.auth.issue("direct-store", ["metadata_ingestor"])],
                       actor_role="metadata_ingestor", reason="test direct persistence")
        with self.assertRaisesRegex(VisualValidationError, "duplicate content hash"):
            self.store.put(unverified_asset("SANA-VIS-D01-000003", digest.upper()),
                           actor=self.auth.tokens[self.auth.issue("direct-store-2", ["metadata_ingestor"])],
                           actor_role="metadata_ingestor", reason="test direct persistence")

    def test_concurrent_duplicate_hash_ingest_allows_exactly_one(self):
        digest = "c" * 64
        payloads = [
            sample_asset(id="SANA-VIS-D01-000010", sha256=digest),
            sample_asset(id="SANA-VIS-D01-000011", sha256=digest),
        ]
        def ingest(raw):
            try:
                self.ingest(raw)
                return "registered"
            except VisualValidationError:
                return "rejected"
        with ThreadPoolExecutor(max_workers=2) as pool:
            outcomes = list(pool.map(ingest, payloads))
        self.assertCountEqual(outcomes, ["registered", "rejected"])
        self.assertEqual(len(self.store.list()), 1)

    def test_registry_search_with_10000_metadata_records(self):
        template = VisualAsset.from_dict(sample_asset()).to_dict()
        rows = []
        for index in range(1, 10001):
            asset_id = f"SANA-VIS-D01-{index:06d}"
            raw = dict(template, id=asset_id)
            payload = json.dumps(raw, ensure_ascii=False, sort_keys=True)
            rows.append((asset_id, raw["primary_domain"], raw["visual_type"], raw["modality"],
                         raw["journal_verification"], raw["quartile_system"], raw["quartile"],
                         raw["rights_status"], raw["status"], raw["sha256"], payload,
                         raw["created_at"], raw["updated_at"]))
        with self.store._connect() as db:
            db.executemany("""
                INSERT INTO visual_assets
                (id, primary_domain, visual_type, modality, journal_verification,
                 quartile_system, quartile, rights_status, status, sha256, payload, created_at, updated_at)
                VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)
            """, rows)
        started = time.perf_counter()
        results = self.search("pediatric anatomy", limit=50, approved_only=False)
        elapsed = time.perf_counter() - started
        print(f"10k metadata search elapsed={elapsed:.3f}s")
        self.assertLess(elapsed, 30.0, "10k-record metadata search exceeded 30 seconds")
        self.assertEqual(len(results), 50)
        self.assertEqual(self.store.stats()["total"], 10000)

    def test_lifecycle_requires_ordered_independent_approvals_and_audit(self):
        self.ingest(sample_asset())
        self.transition("SANA-VIS-D01-000001", "SOURCE_VERIFIED",
                               actor_id="source-1", actor_role="journal_verifier", reason="Verified journal record")
        self.transition("SANA-VIS-D01-000001", "SCIENTIFICALLY_REVIEWED",
                               actor_id="Test reviewer", actor_role="scientific_reviewer", reason="Reviewed article and figure")
        rights_token = self.auth.issue("rights-1", ["rights_officer"])
        now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
        decisions = [{
            "action": action,
            "evidence_url": "https://example.org/figure-rights-evidence",
            "evidence_sha256": "e" * 64,
            "terms": {
                "rights_holder": "Example publisher",
                "basis": "CC_LICENSE",
                "license_id": "CC-BY-4.0",
                "license_url": "https://creativecommons.org/licenses/by/4.0/",
                "territories": ["VN"],
                "valid_from": now,
                "valid_until": None,
                "derivatives_allowed": True,
                "sublicensing_allowed": False,
                "attribution_required": True,
                "attribution_text": "Original authors, journal, DOI; CC BY 4.0.",
            },
        } for action in ("display", "annotate")]
        self.engine.grant_figure_rights(
            "SANA-VIS-D01-000001", decisions, access_token=rights_token,
            reason="Independent figure-level rights review",
        )
        self.transition("SANA-VIS-D01-000001", "RIGHTS_CLEARED",
                               actor_id="rights-1", actor_role="rights_officer", reason="Verified CC BY license")
        with self.assertRaisesRegex(VisualValidationError, "independent"):
            self.transition("SANA-VIS-D01-000001", "APPROVED_REFERENCE",
                                   actor_id="Test reviewer", actor_role="knowledge_approver", reason="Approve")
        self.transition("SANA-VIS-D01-000001", "APPROVED_REFERENCE",
                               actor_id="approver-1", actor_role="knowledge_approver", reason="Independent approval")
        history = self.audit_history("SANA-VIS-D01-000001")
        self.assertEqual([x["to_status"] for x in history],
                         ["DRAFT", "DRAFT", "DRAFT", "DRAFT", "SOURCE_VERIFIED",
                          "SCIENTIFICALLY_REVIEWED", "RIGHTS_CLEARED", "APPROVED_REFERENCE"])
        self.assertTrue(all(x["actor_issuer"] == "https://iam.example.test/realms/sana" for x in history))
        self.assertTrue(all(x["authorization_decision"] == "ALLOW" for x in history))
        verified = self.store.get("SANA-VIS-D01-000001")
        self.assertEqual(verified.journal_verifier, "source-1")
        self.assertNotEqual(verified.journal_verifier, verified.article_source_verifier)

    def test_lifecycle_fails_closed_without_iam_role(self):
        engine = VisualKnowledgeEngine(self.store, authenticator=self.auth)
        self.ingest(sample_asset())
        token = self.auth.issue("unregistered", ["metadata_ingestor"])
        with self.assertRaisesRegex(VisualValidationError, "requires IAM role journal_verifier"):
            engine.transition("SANA-VIS-D01-000001", "SOURCE_VERIFIED",
                              access_token=token, reason="try")

    def test_local_role_map_is_not_accepted_as_authentication(self):
        with self.assertRaises(TypeError):
            VisualKnowledgeEngine(self.store, role_map={"owner": ["steward"]})

    def test_writes_fail_closed_without_oidc_authenticator(self):
        engine = VisualKnowledgeEngine(self.store)
        with self.assertRaisesRegex(VisualValidationError, "IAM is not configured"):
            engine.ingest(sample_asset(), access_token="untrusted")

    def test_reads_require_iam_reader_role(self):
        self.ingest(sample_asset())
        token = self.auth.issue("unprivileged", ["metadata_ingestor"])
        with self.assertRaisesRegex(VisualValidationError, "authorization denied"):
            self.engine.search("pediatric", access_token=token)

    def test_audit_requires_auditor_role(self):
        self.ingest(sample_asset())
        token = self.auth.issue("reader", ["vki_reader"])
        with self.assertRaisesRegex(VisualValidationError, "authorization denied"):
            self.engine.audit_history("SANA-VIS-D01-000001", access_token=token)

    def test_audit_captures_authenticated_identity_without_bearer_token(self):
        self.ingest(sample_asset())
        event = next(e for e in self.audit_history("SANA-VIS-D01-000001")
                     if e["actor_id"] == "article-source-1")
        self.assertEqual(event["actor_id"], "article-source-1")
        self.assertEqual(event["actor_issuer"], "https://iam.example.test/realms/sana")
        self.assertEqual(event["actor_client_id"], "sana-vki")
        self.assertEqual(event["actor_token_id"], "jti-2")
        self.assertNotIn("test-token", repr(event))

    def test_ingestion_server_stamps_actor_and_timestamps(self):
        raw = sample_asset(
            article_source_verifier="article-source-1",
            article_source_verified_at="2000-01-01T00:00:00+00:00",
            created_at="2000-01-01T00:00:00+00:00",
            updated_at="2000-01-01T00:00:00+00:00",
        )
        self.ingest(raw)
        stored = self.store.get("SANA-VIS-D01-000001")
        self.assertNotEqual(stored.article_source_verified_at, "2000-01-01T00:00:00+00:00")
        self.assertNotEqual(stored.created_at, "2000-01-01T00:00:00+00:00")
        self.assertEqual(stored.article_source_verifier, "article-source-1")

    def test_schema_v1_migrates_audit_identity_columns(self):
        legacy_path = Path(self.tmp.name) / "legacy-v1.sqlite3"
        db = sqlite3.connect(legacy_path)
        try:
            db.execute("""CREATE TABLE visual_assets (
                id TEXT PRIMARY KEY, primary_domain TEXT NOT NULL, visual_type TEXT NOT NULL,
                modality TEXT NOT NULL, journal_verification TEXT NOT NULL, quartile_system TEXT,
                quartile TEXT, rights_status TEXT NOT NULL, status TEXT NOT NULL, sha256 TEXT,
                payload TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL
            )""")
            db.execute("""CREATE TABLE visual_audit (
                event_id INTEGER PRIMARY KEY AUTOINCREMENT,
                asset_id TEXT NOT NULL REFERENCES visual_assets(id),
                from_status TEXT NOT NULL, to_status TEXT NOT NULL, actor_id TEXT NOT NULL,
                actor_role TEXT NOT NULL, reason TEXT NOT NULL, occurred_at TEXT NOT NULL
            )""")
            db.execute("""INSERT INTO visual_assets
                (id, primary_domain, visual_type, modality, journal_verification,
                 quartile_system, quartile, rights_status, status, sha256, payload, created_at, updated_at)
                VALUES('legacy-asset','D01','diagram','not_applicable','unverified',
                       NULL,NULL,'unknown','DRAFT',NULL,'{}','2026-01-01T00:00:00+00:00',
                       '2026-01-01T00:00:00+00:00')""")
            db.execute("""INSERT INTO visual_audit
                (asset_id, from_status, to_status, actor_id, actor_role, reason, occurred_at)
                VALUES('legacy-asset','NONE','DRAFT','legacy-user','metadata_ingestor',
                       'pre-IAM event','2026-01-01T00:00:00+00:00')""")
            db.execute("PRAGMA user_version = 1")
            db.commit()
        finally:
            db.close()
        migrated = VisualSQLiteStore(legacy_path)
        with migrated._connect() as connection:
            version = connection.execute("PRAGMA user_version").fetchone()[0]
            columns = {row["name"] for row in connection.execute("PRAGMA table_info(visual_audit)")}
        self.assertEqual(version, 4)
        self.assertTrue({"actor_issuer", "actor_client_id", "actor_token_id",
                         "actor_auth_time", "actor_audience", "actor_amr",
                         "authorization_decision"}.issubset(columns))
        legacy_event = migrated.audit_history("legacy-asset")[0]
        self.assertEqual(legacy_event["authorization_decision"], "LEGACY_UNVERIFIED")
        self.assertEqual(legacy_event["actor_issuer"], "")

    def test_steward_cannot_bypass_governance_roles(self):
        self.ingest(sample_asset())
        with self.assertRaisesRegex(VisualValidationError, "requires IAM role journal_verifier"):
            self.transition("SANA-VIS-D01-000001", "SOURCE_VERIFIED",
                                   actor_id="steward", actor_role="steward", reason="not a bypass")

    def test_lifecycle_rejects_skipped_states_and_wrong_roles(self):
        self.ingest(sample_asset())
        with self.assertRaisesRegex(VisualValidationError, "invalid lifecycle transition"):
            self.transition("SANA-VIS-D01-000001", "APPROVED_REFERENCE",
                                   actor_id="approver", actor_role="knowledge_approver", reason="skip")
        with self.assertRaisesRegex(VisualValidationError, "requires IAM role"):
            self.transition("SANA-VIS-D01-000001", "SOURCE_VERIFIED",
                                   actor_id="reviewer", actor_role="scientific_reviewer", reason="wrong role")

    def test_failed_transition_does_not_write_audit(self):
        self.ingest(sample_asset())
        with self.assertRaises(VisualValidationError):
            self.transition("SANA-VIS-D01-000001", "APPROVED_REFERENCE",
                                   actor_id="approver", actor_role="knowledge_approver", reason="skip")
        history = self.audit_history("SANA-VIS-D01-000001")
        self.assertEqual(len(history), 4)
        self.assertEqual(history[-1]["to_status"], "DRAFT")

    def test_ingestion_cannot_bypass_approval_lifecycle(self):
        token = self.auth.issue("metadata-ingestor-1", ["metadata_ingestor"])
        with self.assertRaisesRegex(VisualValidationError, "verification claims"):
            self.engine.ingest(sample_asset(status="APPROVED_REFERENCE"), access_token=token)

    def test_audit_history_is_immutable(self):
        self.ingest(sample_asset())
        self.transition("SANA-VIS-D01-000001", "SOURCE_VERIFIED",
                               actor_id="source-1", actor_role="journal_verifier", reason="Source verified")
        with self.assertRaisesRegex(Exception, "immutable"):
            with self.store._connect() as db:
                db.execute("UPDATE visual_audit SET reason='tampered' WHERE asset_id=?",
                           ("SANA-VIS-D01-000001",))

    def test_visual_store_connections_are_closed_after_context_exit(self):
        connection = None
        with self.store._connect() as db:
            connection = db
            self.assertEqual(db.execute("SELECT 1").fetchone()[0], 1)
        with self.assertRaisesRegex(Exception, "closed"):
            connection.execute("SELECT 1")

    def test_backup_restores_registry_and_audit_history(self):
        self.ingest(sample_asset())
        self.transition("SANA-VIS-D01-000001", "SOURCE_VERIFIED",
                               actor_id="source-1", actor_role="journal_verifier", reason="Source verified")
        backup_path = Path(self.tmp.name) / "backup.sqlite3"
        self.store.backup(backup_path)
        restored_path = Path(self.tmp.name) / "restored.sqlite3"
        restored = VisualSQLiteStore.restore(backup_path, restored_path)
        self.assertEqual(restored.integrity_check(), "ok")
        self.assertEqual(restored.get("SANA-VIS-D01-000001").status, "SOURCE_VERIFIED")
        self.assertEqual(len(restored.audit_history("SANA-VIS-D01-000001")), 5)
        with self.assertRaisesRegex(VisualValidationError, "must not exist"):
            VisualSQLiteStore.restore(backup_path, restored_path)

    def test_portable_export_contains_metadata_not_binary_payload(self):
        self.ingest(sample_asset())
        destination = Path(self.tmp.name) / "export.json"
        self.store.export_json(destination)
        bundle = json.loads(destination.read_text(encoding="utf-8"))
        self.assertEqual(bundle["content_type"], "metadata-only")
        self.assertEqual(len(bundle["assets"]), 1)
        self.assertEqual(bundle["assets"][0]["id"], "SANA-VIS-D01-000001")
        self.assertNotIn("image_bytes", bundle["assets"][0])

    def test_sqlite_integrity_check(self):
        self.assertEqual(self.store.integrity_check(), "ok")

    def test_independent_provider_snapshots_are_persisted_and_hash_verifiable(self):
        self.ingest(sample_asset())
        snapshots = self.store.provenance_snapshots("SANA-VIS-D01-000001")
        self.assertEqual({s["verification_type"] for s in snapshots},
                         {"ARTICLE_SOURCE", "JOURNAL_RANKING"})
        self.assertEqual({s["provider"] for s in snapshots},
                         {"CROSSREF", "PUBMED", "PUBLISHER_FIGURE", "JCR_JIF", "SCIMAGO_SJR"})
        with self.store._connect() as db:
            rows = db.execute("SELECT payload_sha256, snapshot_payload FROM provenance_snapshots").fetchall()
        for row in rows:
            self.assertEqual(hashlib.sha256(row["snapshot_payload"].encode()).hexdigest(),
                             row["payload_sha256"])
        with self.assertRaisesRegex(Exception, "immutable"):
            with self.store._connect() as db:
                db.execute("UPDATE provenance_snapshots SET provider='FAKE'")

    def test_verification_snapshots_are_included_in_portable_evidence_export(self):
        self.ingest(sample_asset())
        target = Path(self.tmp.name) / "provenance-export.json"
        self.store.export_json(target)
        bundle = json.loads(target.read_text(encoding="utf-8"))
        self.assertEqual(len(bundle["provenance_snapshots"]), 5)
        self.assertTrue(all(item["snapshot_payload"] for item in bundle["provenance_snapshots"]))
        self.assertEqual(bundle["content_type"], "metadata-only")

    def test_ingestion_cannot_self_assert_verified_article_or_journal(self):
        token = self.auth.issue("metadata-ingestor-1", ["metadata_ingestor", "article_source_verifier"])
        with self.assertRaisesRegex(VisualValidationError, "verification claims cannot be supplied"):
            self.engine.ingest(sample_asset(), access_token=token)

    def test_store_put_cannot_bypass_provider_verification_service(self):
        asset = VisualAsset.from_dict(sample_asset())
        token = self.auth.issue("metadata-ingestor-1", ["metadata_ingestor"])
        actor = self.auth.verify_access_token(token)
        with self.assertRaisesRegex(VisualValidationError, "cannot self-assert provider verification"):
            self.store.put(asset, actor=actor, actor_role="metadata_ingestor", reason="bypass attempt")

    def test_article_source_verification_requires_human_figure_caption_confirmation(self):
        raw = sample_asset(article_source_verification="unverified", article_source_verifier=None,
                           article_source_verified_at=None, article_source_evidence_url=None,
                           article_source_record_title=None, article_source_record_journal=None,
                           article_source_record_year=None, article_source_record_doi=None,
                           article_source_record_url=None, article_source_snapshot_ids=[],
                           journal_verification="unverified", journal_verifier=None,
                           journal_verified_at=None, quartile_system=None, quartile=None,
                           ranking_year=None, subject_category=None, quartile_evidence_url=None,
                           ranking_snapshot_ids=[])
        token = self.auth.issue("metadata-ingestor-1", ["metadata_ingestor"])
        self.engine.ingest(raw, access_token=token)
        verifier = self.auth.issue("article-source-1", ["article_source_verifier"])
        with self.assertRaisesRegex(VisualValidationError, "human verifier must explicitly confirm"):
            self.engine.verify_article_source(raw["id"], access_token=verifier,
                                              confirm_figure_caption=False)

    def test_schema_v3_migration_sanitizes_legacy_abstract_payload(self):
        legacy_path = Path(self.tmp.name) / "legacy-v3.sqlite3"
        db = sqlite3.connect(legacy_path)
        original_payload = json.dumps({"title": "A journal record", "abstract": "copyrighted abstract"})
        original_hash = hashlib.sha256(original_payload.encode()).hexdigest()
        try:
            db.execute("""CREATE TABLE visual_assets (
                id TEXT PRIMARY KEY, primary_domain TEXT NOT NULL, visual_type TEXT NOT NULL,
                modality TEXT NOT NULL, journal_verification TEXT NOT NULL, quartile_system TEXT,
                quartile TEXT, rights_status TEXT NOT NULL, status TEXT NOT NULL, sha256 TEXT,
                payload TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL
            )""")
            db.execute("""CREATE TABLE visual_audit (
                event_id INTEGER PRIMARY KEY AUTOINCREMENT,
                asset_id TEXT NOT NULL REFERENCES visual_assets(id),
                from_status TEXT NOT NULL, to_status TEXT NOT NULL, actor_id TEXT NOT NULL,
                actor_role TEXT NOT NULL, reason TEXT NOT NULL, occurred_at TEXT NOT NULL,
                actor_issuer TEXT NOT NULL DEFAULT '', actor_client_id TEXT NOT NULL DEFAULT '',
                actor_token_id TEXT, actor_auth_time INTEGER, actor_issued_at INTEGER,
                actor_expires_at INTEGER, actor_audience TEXT NOT NULL DEFAULT '[]',
                actor_amr TEXT NOT NULL DEFAULT '[]', authorization_decision TEXT NOT NULL DEFAULT 'ALLOW'
            )""")
            db.execute("""CREATE TABLE provenance_snapshots (
                snapshot_id TEXT PRIMARY KEY, asset_id TEXT NOT NULL, verification_type TEXT NOT NULL,
                provider TEXT NOT NULL, request_url TEXT NOT NULL, final_url TEXT NOT NULL,
                retrieved_at TEXT NOT NULL, http_status INTEGER NOT NULL, content_type TEXT NOT NULL,
                payload_sha256 TEXT NOT NULL, raw_payload TEXT NOT NULL, normalized_payload TEXT NOT NULL,
                actor_issuer TEXT NOT NULL, actor_subject TEXT NOT NULL, actor_client_id TEXT NOT NULL,
                actor_role TEXT NOT NULL, UNIQUE(asset_id, verification_type, provider, payload_sha256)
            )""")
            db.execute("""INSERT INTO visual_assets VALUES
                ('legacy-asset','D01','diagram','not_applicable','unverified',NULL,NULL,'unknown',
                 'DRAFT',NULL,'{}','2026-01-01T00:00:00+00:00','2026-01-01T00:00:00+00:00')""")
            db.execute("""INSERT INTO provenance_snapshots VALUES
                ('legacy-snapshot','legacy-asset','ARTICLE_SOURCE','CROSSREF',
                 'https://api.crossref.org/works/test','https://api.crossref.org/works/test',
                 '2026-01-01T00:00:00+00:00',200,'application/json',? ,? ,?,
                 'https://issuer','actor','client','article_source_verifier')""",
                (original_hash, original_payload, json.dumps({"title": "A journal record"})))
            db.execute("PRAGMA user_version = 3")
            db.commit()
        finally:
            db.close()
        migrated = VisualSQLiteStore(legacy_path)
        with migrated._connect() as connection:
            row = connection.execute("""SELECT snapshot_payload, source_response_sha256,
                payload_sha256, raw_payload FROM provenance_snapshots WHERE snapshot_id='legacy-snapshot'""").fetchone()
            version = connection.execute("PRAGMA user_version").fetchone()[0]
        self.assertEqual(version, 4)
        self.assertEqual(row["source_response_sha256"], original_hash)
        self.assertEqual(row["raw_payload"], "{}")
        self.assertNotIn("copyrighted abstract", row["snapshot_payload"])
        self.assertEqual(hashlib.sha256(row["snapshot_payload"].encode()).hexdigest(),
                         row["payload_sha256"])

    def test_store_rejects_newer_schema_version(self):
        future_path = Path(self.tmp.name) / "future.sqlite3"
        db = sqlite3.connect(future_path)
        try:
            db.execute("PRAGMA user_version = 999")
        finally:
            db.close()
        with self.assertRaisesRegex(VisualValidationError, "newer than supported"):
            VisualSQLiteStore(future_path)

    def test_get_missing_asset(self):
        with self.assertRaisesRegex(VisualValidationError, "not found"):
            self.get("SANA-VIS-D01-999999")


if __name__ == "__main__":
    unittest.main()
