from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime, timezone
import json
from pathlib import Path
import re
from typing import Any, Dict, List, Optional
from urllib.parse import urlsplit

_TAXONOMY = json.loads(Path(__file__).with_name("taxonomy.json").read_text(encoding="utf-8"))
RECORD_TYPES = set(_TAXONOMY["record_types"])
DOMAINS = {item["id"] for item in _TAXONOMY["domains"]}
AGE_GROUPS = set(_TAXONOMY["age_groups"])
STATUSES = {
    "DRAFT", "EVIDENCE_REVIEWED", "APPROVED_REFERENCE",
    "LOCAL_VALIDATION_REQUIRED", "CLINICALLY_APPROVED", "SUPERSEDED", "RETIRED",
}
OFFICIAL_STATUSES = {"APPROVED_REFERENCE", "CLINICALLY_APPROVED"}
# Charter article 9.2 names five minimum states; the registry refines two of them.
CHARTER_STATES = {
    "DRAFT": "PROPOSED", "EVIDENCE_REVIEWED": "UNDER_REVIEW",
    "LOCAL_VALIDATION_REQUIRED": "UNDER_REVIEW", "APPROVED_REFERENCE": "APPROVED",
    "CLINICALLY_APPROVED": "APPROVED", "SUPERSEDED": "SUPERSEDED", "RETIRED": "RETIRED",
}
CLAIM_KINDS = {"fact", "evidence", "interpretation", "definition", "hypothesis", "expert_consensus"}
UNSOURCED_CLAIM_KINDS = {"definition", "hypothesis", "expert_consensus"}
EVIDENCE_POPULATIONS = {"pediatric", "adult", "mixed", "not_applicable", "not_assessed"}
CERTAINTY = {"high", "moderate", "low", "very_low", "not_assessed"}
RIGHTS_STATES = {"open", "restricted", "permission_pending", "unknown"}

# These fields indicate patient-level or imaging payloads, which are outside this
# metadata-only knowledge registry. This is a guardrail, not a PHI detector.
FORBIDDEN_KEYS = {
    "patientname", "patientid", "patientidentifier", "patientaddress", "patientphone",
    "patientemail", "patientcontact", "patientfile", "patientimagepath", "mrn",
    "medicalrecordnumber", "accessionnumber", "dateofbirth", "dob", "imagedata",
    "clinicalnote", "guardianname", "nationalid",
}
FORBIDDEN_KEY_PREFIXES = ("dicom", "pixeldata")

# Set only by the registry from an authenticated identity or a governed transition.
SERVER_FIELDS = (
    "contributor", "reviewer", "reviewed_at", "approval_authority", "approved_by",
    "approved_at", "clinical_approval_ref", "superseded_by", "change_history",
)
STRING_FIELDS = (
    "id", "title", "record_type", "domain", "summary", "certainty", "local_applicability",
    "status", "rights", "version", "created_at", "updated_at", "evidence_population",
)
OPTIONAL_STRING_FIELDS = (
    "age_scope_note", "owner", "deputy_owner", "contributor", "reviewer", "reviewed_at",
    "approval_authority", "approved_by", "approved_at", "clinical_approval_ref", "review_due",
    "license", "pediatric_appraisal", "supersedes", "superseded_by",
)
STRING_LIST_FIELDS = (
    "age_groups", "settings", "modalities", "indications", "limitations",
    "validation_needs", "conflicting_evidence",
)
OBJECT_LIST_FIELDS = ("claims", "sources", "change_history")


class ValidationError(ValueError):
    """Raised when a knowledge record violates the SANA Kernel contract."""


def utc_now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def _contains_forbidden_key(value: Any, path: str = "record") -> Optional[str]:
    if isinstance(value, dict):
        for key, child in value.items():
            normalized = re.sub(r"[^a-z0-9]", "", str(key).lower())
            if normalized in FORBIDDEN_KEYS or normalized.startswith(FORBIDDEN_KEY_PREFIXES):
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


def _valid_url(value: Any) -> bool:
    try:
        parsed = urlsplit(value)
        return (parsed.scheme in {"http", "https"} and bool(parsed.hostname)
                and not parsed.username and not parsed.password)
    except (ValueError, TypeError, AttributeError):
        return False


def _valid_date(value: Any) -> bool:
    try:
        date.fromisoformat(value)
        return True
    except (ValueError, TypeError):
        return False


def _version_key(value: str) -> tuple:
    return tuple(int(part) for part in value.split("."))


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
    conflicting_evidence: List[str] = field(default_factory=list)
    evidence_population: str = "not_assessed"
    pediatric_appraisal: Optional[str] = None
    ai_assisted: bool = False
    critical: bool = False
    local_applicability: str = "not_assessed"
    validation_needs: List[str] = field(default_factory=list)
    owner: Optional[str] = None
    deputy_owner: Optional[str] = None
    contributor: Optional[str] = None
    reviewer: Optional[str] = None
    reviewed_at: Optional[str] = None
    approval_authority: Optional[str] = None
    approved_by: Optional[str] = None
    approved_at: Optional[str] = None
    clinical_approval_ref: Optional[str] = None
    status: str = "DRAFT"
    review_due: Optional[str] = None
    rights: str = "unknown"
    license: Optional[str] = None
    supersedes: Optional[str] = None
    superseded_by: Optional[str] = None
    version: str = "1.0.0"
    created_at: str = field(default_factory=utc_now)
    updated_at: str = field(default_factory=utc_now)
    change_history: List[Dict[str, Any]] = field(default_factory=list)

    def __post_init__(self):
        # Registry revision this object was read at; bookkeeping, not record content.
        self.revision = 0

    @property
    def is_critical(self) -> bool:
        return self.critical or self.record_type == "SAFETY_ALERT"

    @property
    def is_official(self) -> bool:
        return self.status in OFFICIAL_STATUSES

    def clear_review(self) -> None:
        """Withdraw review and approval; content must earn them again."""
        self.reviewer = self.reviewed_at = None
        self.clear_approval()

    def clear_approval(self) -> None:
        self.approval_authority = self.approved_by = self.approved_at = None
        self.clinical_approval_ref = None
        if self.local_applicability == "approved":
            self.local_applicability = "not_assessed"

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

    def _validate_types(self) -> None:
        for name in STRING_FIELDS:
            if not isinstance(getattr(self, name), str):
                raise ValidationError(f"{name} must be a string")
        for name in OPTIONAL_STRING_FIELDS:
            if not isinstance(getattr(self, name), (str, type(None))):
                raise ValidationError(f"{name} must be a string or null")
        for name in STRING_LIST_FIELDS:
            value = getattr(self, name)
            if not isinstance(value, list) or any(not isinstance(x, str) or not x.strip() for x in value):
                raise ValidationError(f"{name} must be an array of non-empty strings")
        for name in OBJECT_LIST_FIELDS:
            value = getattr(self, name)
            if not isinstance(value, list) or any(not isinstance(x, dict) for x in value):
                raise ValidationError(f"{name} must be arrays of objects")
        for name in ("critical", "ai_assisted"):
            if not isinstance(getattr(self, name), bool):
                raise ValidationError(f"{name} must be true or false")

    @staticmethod
    def _validate_source(source: Dict[str, Any]) -> None:
        sid = source["id"]
        if not any(source.get(k) for k in ("doi", "pmid", "url")):
            raise ValidationError(f"source {sid} requires DOI, PMID, or URL")
        if source.get("doi") and not re.fullmatch(r"10\.\d{4,9}/\S+", str(source["doi"])):
            raise ValidationError(f"source {sid} has an invalid DOI")
        if source.get("pmid") and not re.fullmatch(r"[1-9]\d{0,8}", str(source["pmid"])):
            raise ValidationError(f"source {sid} has an invalid PMID")
        if source.get("url") and not _valid_url(source["url"]):
            raise ValidationError(f"source {sid} URL must be http(s) without embedded credentials")

    def validate(self) -> None:
        self._validate_types()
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
        if self.evidence_population not in EVIDENCE_POPULATIONS:
            raise ValidationError(f"unsupported evidence_population: {self.evidence_population}")
        if not re.fullmatch(r"\d{1,6}\.\d{1,6}\.\d{1,6}", self.version):
            raise ValidationError("version must be MAJOR.MINOR.PATCH")
        source_ids = set()
        for source in self.sources:
            if not source.get("title"):
                raise ValidationError("each source must be an object with a title")
            sid = source.get("id")
            if not isinstance(sid, str) or not sid.strip() or sid in source_ids:
                raise ValidationError("each source requires a unique id")
            source_ids.add(sid)
            self._validate_source(source)
        for claim in self.claims:
            if not isinstance(claim.get("text"), str) or not claim["text"].strip():
                raise ValidationError("each claim must be an object with non-empty text")
            source_refs = claim.get("source_ids", [])
            if not isinstance(source_refs, list) or any(not isinstance(x, str) for x in source_refs):
                raise ValidationError("claim source_ids must be an array of source IDs")
            linked = set(source_refs)
            if linked - source_ids:
                raise ValidationError(f"claim references unknown source IDs: {', '.join(sorted(linked - source_ids))}")
            kind = claim.get("kind", "evidence")
            if kind not in CLAIM_KINDS:
                raise ValidationError(f"claim kind must be one of: {', '.join(sorted(CLAIM_KINDS))}")
            if not linked and kind not in UNSOURCED_CLAIM_KINDS:
                raise ValidationError(f"a claim of kind {kind} must link to at least one source")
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
        if self.review_due and not _valid_date(self.review_due):
            raise ValidationError("review_due must be YYYY-MM-DD")
        if self.supersedes == self.id or self.superseded_by == self.id:
            raise ValidationError("a record cannot supersede itself")

    def official_gaps(self) -> Dict[str, List[str]]:
        """What the charter still requires before this content may be official, by indicator.

        Kept apart from validate(): an incomplete record is a legitimate draft.
        """
        gaps: Dict[str, List[str]] = {}

        def need(condition: Any, indicator: str, message: str) -> None:
            if not condition:
                gaps.setdefault(indicator, []).append(message)

        need(self.claims, "traceable_sources", "at least one claim is required")
        need(self.sources, "traceable_sources", "at least one source is required")
        need(all(c.get("source_ids") or c.get("kind") in {"hypothesis", "expert_consensus"} for c in self.claims),
             "traceable_sources", "every claim needs a source, except a labelled hypothesis or expert consensus")
        for source in self.sources:
            need(source.get("year") or source.get("publication_date"), "traceable_sources",
                 f"source {source['id']} needs year or publication_date")
            need(source.get("doi") or source.get("pmid") or source.get("retrieved_at"), "traceable_sources",
                 f"web source {source['id']} needs retrieved_at")
        need((self.owner or "").strip(), "accountable_steward", "owner (accountable steward) is required")
        need(self.evidence_population != "not_assessed", "age_stratification",
             "evidence_population must be assessed")
        need(self.evidence_population not in {"adult", "mixed"} or (self.pediatric_appraisal or "").strip(),
             "age_stratification", "adult-derived evidence needs a pediatric_appraisal")
        need(self.certainty != "not_assessed", "evidence_appraisal", "certainty must be assessed")
        need(self.limitations, "evidence_appraisal", "limitations must be stated")
        need(self.review_due, "review_schedule", "review_due is required")
        need(self.rights in {"open", "restricted"} and (self.license or "").strip(), "rights_defined",
             "a determined rights state and its license or terms are required")
        need(not self.is_critical or ((self.deputy_owner or "").strip()
                                      and self.deputy_owner.strip() != (self.owner or "").strip()),
             "succession_coverage", "critical knowledge needs a deputy_owner other than the owner")
        return gaps

    def review_overdue(self, today: Optional[date] = None) -> bool:
        today = today or datetime.now(timezone.utc).date()
        return bool(self.review_due) and date.fromisoformat(self.review_due) <= today

    def can_transition(self, target: str) -> None:
        transitions = {
            "DRAFT": {"EVIDENCE_REVIEWED", "LOCAL_VALIDATION_REQUIRED", "RETIRED"},
            "EVIDENCE_REVIEWED": {"APPROVED_REFERENCE", "LOCAL_VALIDATION_REQUIRED", "DRAFT", "RETIRED"},
            "APPROVED_REFERENCE": {"CLINICALLY_APPROVED", "SUPERSEDED", "RETIRED", "LOCAL_VALIDATION_REQUIRED"},
            "LOCAL_VALIDATION_REQUIRED": {"APPROVED_REFERENCE", "EVIDENCE_REVIEWED", "DRAFT", "RETIRED"},
            "CLINICALLY_APPROVED": {"SUPERSEDED", "RETIRED", "LOCAL_VALIDATION_REQUIRED"},
            "SUPERSEDED": {"RETIRED"},
            "RETIRED": set(),
        }
        if target not in transitions.get(self.status, set()):
            raise ValidationError(f"invalid status transition: {self.status} -> {target}")
