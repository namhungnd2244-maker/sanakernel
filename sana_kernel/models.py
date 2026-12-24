from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime, timezone
import json
from pathlib import Path
import re
from typing import Any, Dict, List, Optional

_TAXONOMY = json.loads(Path(__file__).with_name("taxonomy.json").read_text(encoding="utf-8"))
RECORD_TYPES = set(_TAXONOMY["record_types"])
DOMAINS = {item["id"] for item in _TAXONOMY["domains"]}
AGE_GROUPS = set(_TAXONOMY["age_groups"])
STATUSES = {
    "DRAFT", "EVIDENCE_REVIEWED", "APPROVED_REFERENCE",
    "LOCAL_VALIDATION_REQUIRED", "CLINICALLY_APPROVED", "SUPERSEDED", "RETIRED",
}
CERTAINTY = {"high", "moderate", "low", "very_low", "not_assessed"}
RIGHTS_STATES = {"open", "restricted", "permission_pending", "unknown"}

# These fields indicate patient-level or imaging payloads, which are outside this
# metadata-only knowledge registry. This is a guardrail, not a PHI detector.
FORBIDDEN_KEYS = {
    "patient_name", "patient_id", "mrn", "medical_record_number",
    "accession_number", "date_of_birth", "dob", "dicom", "dicom_path",
    "image_data", "pixel_data", "clinical_note", "patient_address",
    "patient_phone", "guardian_name", "national_id",
}


class ValidationError(ValueError):
    """Raised when a knowledge record violates the SANA Kernel contract."""


def utc_now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def _contains_forbidden_key(value: Any, path: str = "record") -> Optional[str]:
    if isinstance(value, dict):
        for key, child in value.items():
            normalized = re.sub(r"[^a-z0-9_]", "", str(key).lower())
            if normalized in FORBIDDEN_KEYS:
                return f"{path}.{key} is patient-level or imaging-payload data and is not accepted"
            found = _contains_forbidden_key(child, f"{path}.{key}")
            if found:
                return found
    elif isinstance(value, list):
        for index, child in enumerate(value):
            found = _contains_forbidden_key(child, f"{path}[{index}]")
            if found:
                return found
    return None


@dataclass
class KnowledgeRecord:
    id: str
    title: str
    record_type: str
    domain: str
    summary: str
    claims: List[Dict[str, Any]] = field(default_factory=list)
    age_groups: List[str] = field(default_factory=list)
    age_scope_note: Optional[str] = None
    settings: List[str] = field(default_factory=list)
    modalities: List[str] = field(default_factory=list)
    indications: List[str] = field(default_factory=list)
    sources: List[Dict[str, Any]] = field(default_factory=list)
    certainty: str = "not_assessed"
    limitations: List[str] = field(default_factory=list)
    local_applicability: str = "not_assessed"
    validation_needs: List[str] = field(default_factory=list)
    owner: Optional[str] = None
    reviewer: Optional[str] = None
    reviewed_at: Optional[str] = None
    approval_authority: Optional[str] = None
    clinical_approval_ref: Optional[str] = None
    status: str = "DRAFT"
    review_due: Optional[str] = None
    rights: str = "unknown"
    license: Optional[str] = None
    version: str = "1.0.0"
    created_at: str = field(default_factory=utc_now)
    updated_at: str = field(default_factory=utc_now)
    change_history: List[Dict[str, Any]] = field(default_factory=list)

    @classmethod
    def from_dict(cls, raw: Dict[str, Any]) -> "KnowledgeRecord":
        if not isinstance(raw, dict):
            raise ValidationError("record must be a JSON object")
        forbidden = _contains_forbidden_key(raw)
        if forbidden:
            raise ValidationError(forbidden)
        allowed = set(cls.__dataclass_fields__)
        unknown = set(raw) - allowed
        if unknown:
            raise ValidationError(f"unknown fields: {', '.join(sorted(unknown))}")
        try:
            record = cls(**raw)
        except TypeError as exc:
            raise ValidationError(str(exc)) from exc
        record.validate()
        return record

    def to_dict(self) -> Dict[str, Any]:
        return {name: getattr(self, name) for name in self.__dataclass_fields__}

    def validate(self) -> None:
        forbidden = _contains_forbidden_key(self.to_dict())
        if forbidden:
            raise ValidationError(forbidden)
        match = re.fullmatch(r"SANA-(CON|EVD|GDL|STD|SAF|LCL|PRT|RSQ|LRN|CHG|AUT|HUM|CAS|ROB|WFL|DWN|PJM)-(D\d{2})-\d{4}", self.id)
        if not match:
            raise ValidationError("id must use a stable SANA type/domain identifier, e.g. SANA-CON-D01-0001")
        type_prefix = {
            "CONCEPT": "CON", "EVIDENCE": "EVD", "GUIDELINE": "GDL", "STANDARD": "STD",
            "SAFETY_ALERT": "SAF", "LOCAL_ASSESSMENT": "LCL", "PROTOCOL_REFERENCE": "PRT",
            "RESEARCH_QUESTION": "RSQ", "LEARNING_MODULE": "LRN", "CHANGE_RECORD": "CHG",
            "AUTONOMY_USE_CASE": "AUT", "HUMAN_TASK_ALLOCATION": "HUM", "SAFETY_CASE": "CAS",
            "ROBOTICS_EVIDENCE": "ROB", "WORKFLOW_FAILURE": "WFL", "DOWNTIME_PLAYBOOK": "DWN",
            "PATIENT_JOURNEY_METRIC": "PJM",
        }
        if match.group(1) != type_prefix.get(self.record_type) or match.group(2) != self.domain:
            raise ValidationError("record ID prefix/domain must match record_type and domain")
        if not self.title.strip() or not self.summary.strip():
            raise ValidationError("title and summary are required")
        if not self.age_groups and not (self.age_scope_note and self.age_scope_note.strip()):
            raise ValidationError("age_groups are required, or provide age_scope_note explaining why age stratification is not applicable")
        if self.record_type not in RECORD_TYPES:
            raise ValidationError(f"unsupported record_type: {self.record_type}")
        if self.domain not in DOMAINS:
            raise ValidationError(f"domain must be one of D01..D18: {self.domain}")
        if self.status not in STATUSES:
            raise ValidationError(f"unsupported status: {self.status}")
        if self.certainty not in CERTAINTY:
            raise ValidationError(f"unsupported certainty: {self.certainty}")
        if self.rights not in RIGHTS_STATES:
            raise ValidationError(f"unsupported rights state: {self.rights}")
        unknown_ages = set(self.age_groups) - AGE_GROUPS
        if unknown_ages:
            raise ValidationError(f"unsupported age groups: {', '.join(sorted(unknown_ages))}")
        if not isinstance(self.sources, list) or not isinstance(self.claims, list):
            raise ValidationError("sources and claims must be arrays")
        source_ids = set()
        for source in self.sources:
            if not isinstance(source, dict) or not source.get("title"):
                raise ValidationError("each source must be an object with a title")
            sid = source.get("id")
            if not sid or sid in source_ids:
                raise ValidationError("each source requires a unique id")
            source_ids.add(sid)
            if not any(source.get(k) for k in ("doi", "pmid", "url")):
                raise ValidationError(f"source {sid} requires DOI, PMID, or URL")
        for claim in self.claims:
            if not isinstance(claim, dict) or not str(claim.get("text", "")).strip():
                raise ValidationError("each claim must be an object with non-empty text")
            source_refs = claim.get("source_ids", [])
            if not isinstance(source_refs, list):
                raise ValidationError("claim source_ids must be an array")
            linked = set(source_refs)
            if linked - source_ids:
                raise ValidationError(f"claim references unknown source IDs: {', '.join(sorted(linked - source_ids))}")
            kind = claim.get("kind", "evidence")
            if not linked and kind not in {"expert_consensus", "hypothesis", "definition"}:
                raise ValidationError("an evidence claim must link to at least one source")
            if not linked and kind in {"expert_consensus", "hypothesis"} and not claim.get("rationale"):
                raise ValidationError("unreferenced expert consensus or hypothesis requires rationale")
        if self.rights == "permission_pending" and self.status in {"EVIDENCE_REVIEWED", "APPROVED_REFERENCE", "CLINICALLY_APPROVED"}:
            raise ValidationError("content with pending rights permission cannot be reviewed or approved")
        if self.status in {"EVIDENCE_REVIEWED", "APPROVED_REFERENCE", "CLINICALLY_APPROVED"}:
            if not self.reviewer or not self.reviewed_at:
                raise ValidationError(f"{self.status} requires reviewer and reviewed_at")
            if not self.sources:
                raise ValidationError(f"{self.status} requires at least one traceable source")
            if self.rights == "unknown":
                raise ValidationError(f"{self.status} requires a determined rights state")
        if self.status in {"APPROVED_REFERENCE", "CLINICALLY_APPROVED"} and not self.approval_authority:
            raise ValidationError(f"{self.status} requires approval_authority")
        if self.status == "CLINICALLY_APPROVED":
            if not self.approval_authority or not self.clinical_approval_ref:
                raise ValidationError("CLINICALLY_APPROVED requires approval_authority and external clinical_approval_ref")
            if self.local_applicability != "approved":
                raise ValidationError("CLINICALLY_APPROVED requires local_applicability=approved")
        if self.review_due:
            try:
                date.fromisoformat(self.review_due)
            except ValueError as exc:
                raise ValidationError("review_due must be YYYY-MM-DD") from exc

    def can_transition(self, target: str) -> None:
        transitions = {
            "DRAFT": {"EVIDENCE_REVIEWED", "LOCAL_VALIDATION_REQUIRED", "RETIRED"},
            "EVIDENCE_REVIEWED": {"APPROVED_REFERENCE", "LOCAL_VALIDATION_REQUIRED", "RETIRED"},
            "APPROVED_REFERENCE": {"CLINICALLY_APPROVED", "SUPERSEDED", "RETIRED", "LOCAL_VALIDATION_REQUIRED"},
            "LOCAL_VALIDATION_REQUIRED": {"APPROVED_REFERENCE", "RETIRED"},
            "CLINICALLY_APPROVED": {"SUPERSEDED", "RETIRED", "LOCAL_VALIDATION_REQUIRED"},
            "SUPERSEDED": {"RETIRED"},
            "RETIRED": set(),
        }
        if target not in transitions.get(self.status, set()):
            raise ValidationError(f"invalid status transition: {self.status} -> {target}")
