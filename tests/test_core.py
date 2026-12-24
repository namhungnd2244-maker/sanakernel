import tempfile
import unittest
from pathlib import Path

from sana_kernel.engine import KnowledgeEngine
from sana_kernel.models import KnowledgeRecord, ValidationError
from sana_kernel.store import SQLiteStore


def sample_record(**overrides):
    data = {
        "id": "SANA-CON-D01-0001",
        "title": "Pediatric age-dependent anatomy concept",
        "record_type": "CONCEPT",
        "domain": "D01",
        "summary": "A synthetic example record for testing metadata and provenance rules.",
        "claims": [{"text": "This is a test definition, not clinical guidance.", "kind": "definition", "source_ids": []}],
        "age_groups": ["neonate", "infant"],
        "modalities": ["ultrasound"],
        "sources": [{"id": "SRC-1", "title": "Example reference metadata", "doi": "10.0000/example", "year": 2026}],
        "certainty": "not_assessed",
        "rights": "open",
        "status": "DRAFT"
    }
    data.update(overrides)
    return data


class KnowledgeRecordTests(unittest.TestCase):
    def test_valid_draft(self):
        record = KnowledgeRecord.from_dict(sample_record())
        self.assertEqual(record.status, "DRAFT")

    def test_id_must_match_record_type_and_domain(self):
        raw = sample_record(id="SANA-EVD-D02-0001")
        with self.assertRaisesRegex(ValidationError, "must match"):
            KnowledgeRecord.from_dict(raw)

    def test_age_scope_must_be_explicit(self):
        raw = sample_record(age_groups=[], age_scope_note=None)
        with self.assertRaisesRegex(ValidationError, "age_scope_note"):
            KnowledgeRecord.from_dict(raw)

    def test_reject_patient_level_fields(self):
        raw = sample_record()
        raw["mrn"] = "12345"
        with self.assertRaisesRegex(ValidationError, "patient-level"):
            KnowledgeRecord.from_dict(raw)

    def test_reject_unlinked_evidence_claim(self):
        raw = sample_record(claims=[{"text": "Unsupported clinical claim", "kind": "evidence", "source_ids": []}])
        with self.assertRaisesRegex(ValidationError, "must link"):
            KnowledgeRecord.from_dict(raw)

    def test_reject_unknown_source_reference(self):
        raw = sample_record(claims=[{"text": "Claim", "kind": "evidence", "source_ids": ["MISSING"]}])
        with self.assertRaisesRegex(ValidationError, "unknown source"):
            KnowledgeRecord.from_dict(raw)

    def test_approval_requires_review_metadata(self):
        raw = sample_record(status="APPROVED_REFERENCE")
        with self.assertRaisesRegex(ValidationError, "requires reviewer"):
            KnowledgeRecord.from_dict(raw)

    def test_approved_reference_requires_approval_authority(self):
        raw = sample_record(status="APPROVED_REFERENCE", reviewer="Reviewer", reviewed_at="2026-12-24")
        with self.assertRaisesRegex(ValidationError, "approval_authority"):
            KnowledgeRecord.from_dict(raw)

    def test_clinical_approval_requires_external_authority(self):
        raw = sample_record(status="CLINICALLY_APPROVED", reviewer="Reviewer", reviewed_at="2026-12-24", approval_authority="Hospital Board")
        with self.assertRaisesRegex(ValidationError, "clinical_approval_ref"):
            KnowledgeRecord.from_dict(raw)

    def test_unknown_rights_cannot_be_evidence_reviewed(self):
        raw = sample_record(status="EVIDENCE_REVIEWED", reviewer="Reviewer", reviewed_at="2026-12-24", rights="unknown")
        with self.assertRaisesRegex(ValidationError, "rights state"):
            KnowledgeRecord.from_dict(raw)

    def test_clinical_approval_requires_local_approval(self):
        raw = sample_record(status="CLINICALLY_APPROVED", reviewer="Reviewer", reviewed_at="2026-12-24",
                            approval_authority="Hospital Board", clinical_approval_ref="POLICY-123")
        with self.assertRaisesRegex(ValidationError, "local_applicability=approved"):
            KnowledgeRecord.from_dict(raw)

    def test_pending_rights_cannot_be_approved(self):
        raw = sample_record(status="EVIDENCE_REVIEWED", reviewer="Reviewer", reviewed_at="2026-12-24", rights="permission_pending")
        with self.assertRaisesRegex(ValidationError, "pending rights"):
            KnowledgeRecord.from_dict(raw)


class EngineTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.engine = KnowledgeEngine(SQLiteStore(Path(self.tmp.name) / "knowledge.sqlite3"))

    def tearDown(self):
        self.tmp.cleanup()

    def test_store_connections_are_closed_after_context_exit(self):
        connection = None
        with self.engine.store._connect() as db:
            connection = db
            self.assertEqual(db.execute("SELECT 1").fetchone()[0], 1)
        with self.assertRaisesRegex(Exception, "closed"):
            connection.execute("SELECT 1")

    def test_ingest_and_retrieve_only_approved_by_default(self):
        self.engine.ingest(sample_record())
        self.assertEqual(self.engine.search("pediatric anatomy"), [])
        self.assertEqual(len(self.engine.search("pediatric anatomy", include_unapproved=True)), 1)

    def test_transition_to_evidence_reviewed_requires_reviewer(self):
        self.engine.ingest(sample_record())
        with self.assertRaisesRegex(ValidationError, "requires reviewer"):
            self.engine.transition("SANA-CON-D01-0001", "EVIDENCE_REVIEWED", "editor", "reviewed")

    def test_review_and_approve_with_provenance(self):
        self.engine.ingest(sample_record())
        self.engine.transition("SANA-CON-D01-0001", "EVIDENCE_REVIEWED", "reviewer", "evidence checked", reviewer="Dr Reviewer")
        self.engine.transition("SANA-CON-D01-0001", "APPROVED_REFERENCE", "editor", "approved for reference", reviewer="Dr Reviewer", approval_authority="Knowledge Editor")
        results = self.engine.search("pediatric anatomy", age_group="neonate")
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]["status"], "APPROVED_REFERENCE")
        self.assertIn("not patient-specific", results[0]["notice"])

    def test_unapproved_status_cannot_be_exposed_without_override(self):
        self.engine.ingest(sample_record())
        with self.assertRaisesRegex(ValidationError, "include_unapproved"):
            self.engine.search("anatomy", statuses=["DRAFT"])

    def test_invalid_transition_is_blocked(self):
        self.engine.ingest(sample_record())
        with self.assertRaisesRegex(ValidationError, "invalid status transition"):
            self.engine.transition("SANA-CON-D01-0001", "CLINICALLY_APPROVED", "actor", "skip gates")

    def test_domain_and_modality_filters(self):
        self.engine.ingest(sample_record())
        self.assertEqual(self.engine.search("anatomy", domain="D02", include_unapproved=True), [])
        self.assertEqual(self.engine.search("anatomy", modality="CT", include_unapproved=True), [])

    def test_transition_requires_actor_and_note(self):
        self.engine.ingest(sample_record())
        with self.assertRaisesRegex(ValidationError, "non-empty actor and note"):
            self.engine.transition("SANA-CON-D01-0001", "RETIRED", "", "")

    def test_duplicate_id_rejected(self):
        self.engine.ingest(sample_record())
        with self.assertRaisesRegex(ValidationError, "already exists"):
            self.engine.ingest(sample_record())


if __name__ == "__main__":
    unittest.main()
