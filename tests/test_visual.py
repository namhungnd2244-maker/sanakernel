import tempfile
import unittest
from pathlib import Path

from sana_kernel.visual_engine import VisualKnowledgeEngine
from sana_kernel.visual_models import VisualAsset, VisualValidationError
from sana_kernel.visual_store import VisualSQLiteStore


def sample_asset(**overrides):
    data = {
        "id": "SANA-VIS-D01-000001",
        "title": "Age-dependent pediatric anatomy diagram",
        "primary_domain": "D01",
        "visual_type": "diagram",
        "modality": "not_applicable",
        "age_groups": ["neonate", "infant"],
        "anatomy": ["normal anatomy"],
        "clinical_concepts": ["development"],
        "diagnostic_tasks": ["recognition"],
        "original_caption": "Figure 1. Example original publisher caption.",
        "sana_annotation": "SANA annotation: synthetic example for metadata tests; not clinical guidance.",
        "article_title": "Synthetic test article",
        "journal_title": "Example Journal",
        "journal_issn": "1234-5678",
        "publication_year": 2026,
        "article_doi": "10.0000/example",
        "source_url": "https://example.org/article",
        "figure_number": "Figure 1",
        "journal_verification": "verified",
        "quartile_system": "JCR_JIF",
        "quartile": "Q1",
        "subject_category": "Radiology",
        "quartile_evidence_url": "https://example.org/jcr-evidence",
        "scientific_review_status": "reviewed",
        "scientific_reviewer": "Test reviewer",
        "scientific_reviewed_at": "2026-12-24T10:00:00+00:00",
        "rights_status": "open_license",
        "license_name": "CC BY 4.0",
        "license_url": "https://creativecommons.org/licenses/by/4.0/",
        "permitted_uses": ["display", "annotate"],
        "status": "APPROVED_REFERENCE",
    }
    data.update(overrides)
    return data


class VisualModelTests(unittest.TestCase):
    def test_valid_q1_asset(self):
        asset = VisualAsset.from_dict(sample_asset())
        self.assertEqual(asset.quartile_system, "JCR_JIF")

    def test_q1_system_is_explicit(self):
        raw = sample_asset(quartile_system="JCR_JIF")
        self.assertEqual(VisualAsset.from_dict(raw).quartile_system, "JCR_JIF")
        raw["quartile_system"] = "SCIMAGO_SJR"
        self.assertEqual(VisualAsset.from_dict(raw).quartile_system, "SCIMAGO_SJR")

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
        raw = sample_asset(journal_verification="unverified")
        with self.assertRaisesRegex(VisualValidationError, "verified journal"):
            VisualAsset.from_dict(raw)

    def test_original_caption_and_annotation_required(self):
        with self.assertRaisesRegex(VisualValidationError, "original_caption"):
            VisualAsset.from_dict(sample_asset(original_caption=""))

    def test_reject_patient_level_fields(self):
        raw = sample_asset()
        raw["patient_id"] = "123"
        with self.assertRaisesRegex(VisualValidationError, "patient-level"):
            VisualAsset.from_dict(raw)

    def test_reject_non_https_source(self):
        with self.assertRaisesRegex(VisualValidationError, "HTTPS"):
            VisualAsset.from_dict(sample_asset(source_url="http://example.org/article"))

    def test_reject_bad_hash(self):
        with self.assertRaisesRegex(VisualValidationError, "64 hexadecimal"):
            VisualAsset.from_dict(sample_asset(sha256="bad"))


class VisualEngineTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = VisualSQLiteStore(Path(self.tmp.name) / "knowledge.sqlite3")
        self.engine = VisualKnowledgeEngine(self.store)

    def tearDown(self):
        self.tmp.cleanup()

    def test_ingest_search_and_stats(self):
        self.engine.ingest(sample_asset())
        found = self.engine.search("pediatric anatomy", quartile_system="JCR_JIF", quartile="Q1")
        self.assertEqual(len(found), 1)
        stats = self.store.stats()
        self.assertEqual(stats["total"], 1)
        self.assertEqual(stats["verified_q1"], 1)
        self.assertEqual(stats["rights_cleared"], 1)

    def test_duplicate_sha256_rejected(self):
        digest = "a" * 64
        self.engine.ingest(sample_asset(sha256=digest))
        raw = sample_asset(id="SANA-VIS-D01-000002", sha256=digest)
        with self.assertRaisesRegex(VisualValidationError, "duplicate content hash"):
            self.engine.ingest(raw)

    def test_rights_filter(self):
        self.engine.ingest(sample_asset(rights_status="unknown", status="DRAFT",
                                        journal_verification="unverified", quartile_system=None,
                                        quartile=None, subject_category=None, quartile_evidence_url=None,
                                        scientific_review_status="unreviewed", scientific_reviewer=None,
                                        scientific_reviewed_at=None, license_name=None, license_url=None))
        self.assertEqual(self.engine.search(rights_cleared=True), [])

    def test_get_missing_asset(self):
        with self.assertRaisesRegex(VisualValidationError, "not found"):
            self.engine.get("SANA-VIS-D01-999999")


if __name__ == "__main__":
    unittest.main()
