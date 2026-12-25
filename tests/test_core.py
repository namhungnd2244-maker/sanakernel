import unittest

from sana_kernel.models import KnowledgeRecord, ValidationError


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

    def test_reject_patient_level_field_name_variants(self):
        for name in ("patientName", "PatientID", "patient-id", "DICOMStudyUID", "Date Of Birth", "pixelData2"):
            with self.subTest(name), self.assertRaisesRegex(ValidationError, "patient-level"):
                KnowledgeRecord.from_dict(sample_record(sources=[
                    {"id": "S", "title": "t", "url": "https://example.org", name: "x"}]))

    def test_malformed_types_are_validation_errors(self):
        for change in ({"id": 1}, {"title": None}, {"claims": "x"}, {"sources": [1]}, {"age_groups": [[]]},
                       {"limitations": "none"}, {"critical": "no"}, {"owner": 5}, {"version": "latest"},
                       {"sources": [{"id": ["x"], "title": "t", "pmid": "1"}]},
                       {"claims": [{"text": "t", "source_ids": [{}]}]}):
            with self.subTest(change), self.assertRaises(ValidationError):
                KnowledgeRecord.from_dict(sample_record(**change))

    def test_source_identifiers_are_checked(self):
        for bad in ({"url": "javascript:alert(1)"}, {"url": "https://user:pw@example.org"},
                    {"url": "https://["}, {"doi": "not-a-doi"}, {"pmid": "PMC123"}):
            with self.subTest(bad), self.assertRaises(ValidationError):
                KnowledgeRecord.from_dict(sample_record(sources=[{"id": "S", "title": "t", **bad}]))

    def test_claim_kind_is_controlled(self):
        with self.assertRaisesRegex(ValidationError, "claim kind"):
            KnowledgeRecord.from_dict(sample_record(
                claims=[{"text": "c", "kind": "certain_truth", "source_ids": ["SRC-1"]}]))


if __name__ == "__main__":
    unittest.main()
