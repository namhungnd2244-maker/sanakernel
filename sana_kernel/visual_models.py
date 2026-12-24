from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime, timezone
import json
from pathlib import Path
import re
from typing import Any, Dict, List, Optional
from urllib.parse import urlsplit

_TAXONOMY = json.loads(Path(__file__).with_name("taxonomy.json").read_text(encoding="utf-8"))
_VISUAL_TAXONOMY = json.loads(Path(__file__).with_name("visual_taxonomy.json").read_text(encoding="utf-8"))
DOMAINS = {item["id"] for item in _TAXONOMY["domains"]}
AGE_GROUPS = set(_TAXONOMY["age_groups"])
ANATOMY_REGIONS = set(_VISUAL_TAXONOMY["anatomy_regions"])
CROSS_CUTTING_DOMAINS = set(_VISUAL_TAXONOMY["cross_cutting_domains"])
DIAGNOSTIC_TASKS = set(_VISUAL_TAXONOMY["diagnostic_tasks"])

VISUAL_TYPES = {
    "radiograph", "ultrasound_image", "ct_image", "mri_image", "nuclear_medicine_image",
    "fluoroscopy_image", "pathology_image", "clinical_photograph", "anatomical_illustration",
    "diagram", "flowchart", "algorithm", "graph", "chart", "table", "infographic",
    "workflow_screenshot", "reconstruction", "other",
}
MODALITIES = {
    "radiography", "fluoroscopy", "ultrasound", "ct", "mri", "pet", "spect", "hybrid",
    "not_applicable", "other",
}
JOURNAL_VERIFICATION = {"unverified", "verified", "rejected"}
QUARTILE_SYSTEMS = {"JCR_JIF", "JCR_JCI", "SCIMAGO_SJR"}
RIGHTS_STATES = {"unknown", "open_license", "permission_granted", "permission_pending", "restricted"}
RIGHTS_ACTIONS = {"store", "display", "annotate", "distribute"}
ASSET_STATUSES = {"DRAFT", "SOURCE_VERIFIED", "SCIENTIFICALLY_REVIEWED", "RIGHTS_CLEARED", "APPROVED_REFERENCE", "RETIRED"}
OPTIONAL_STRING_FIELDS = {
    "journal_issn", "article_doi", "article_pmid", "panel_label",
    "article_source_verifier", "article_source_verified_at", "article_source_evidence_url",
    "article_source_record_title", "article_source_record_journal", "article_source_record_doi",
    "article_source_record_pmid", "article_source_record_url", "figure_source_url",
    "figure_caption_evidence_url", "figure_caption_verified_by", "figure_caption_verified_at",
    "journal_verifier", "journal_verified_at", "quartile_system", "quartile", "subject_category",
    "quartile_evidence_url", "scientific_reviewer", "scientific_reviewed_at", "scientific_review_note",
    "rights_reviewer", "rights_reviewed_at", "rights_evidence_url", "rights_scope", "rights_restrictions",
    "approver", "approved_at", "license_name", "license_url", "permission_reference",
    "asset_uri", "sha256", "curator", "created_at", "updated_at",
}
FORBIDDEN_KEYS = {
    "patientname", "patientid", "mrn", "medicalrecordnumber", "accessionnumber",
    "dateofbirth", "dob", "dicom", "dicompath", "dicomstudyuid", "dicomseriesuid",
    "dicominstanceuid", "imagedata", "pixeldata", "clinicalnote", "patientaddress",
    "patientphone", "guardianname", "nationalid", "patientimagepath", "patientfile",
    "patientidentifier", "patientcontact", "patientemail",
}


class VisualValidationError(ValueError):
    """Raised when a visual knowledge asset violates the VKI metadata contract."""


def _contains_forbidden(value: Any, path: str = "asset") -> Optional[str]:
    if isinstance(value, dict):
        for key, child in value.items():
            normalized = re.sub(r"[^a-z0-9]", "", str(key).casefold())
            if (normalized in FORBIDDEN_KEYS
                    or normalized.startswith("dicom")
                    or normalized.startswith("pixeldata")
                    or normalized.startswith("patient")):
                return f"{path}.{key} is patient-level or imaging-payload data and is not accepted"
            found = _contains_forbidden(child, f"{path}.{key}")
            if found:
                return found
    elif isinstance(value, list):
        for i, child in enumerate(value):
            found = _contains_forbidden(child, f"{path}[{i}]")
            if found:
                return found
    return None


def _norm_model(value: Any) -> str:
    return re.sub(r"\s+, " ", str(value or "")).strip().casefold()


def _valid_issn(value: str) -> bool:
    if not re.fullmatch(r"\d{4}-\d{3}[\dXx]", value):
        return False
    digits = value.replace("-", "").upper()
    checksum = (11 - (sum(int(digits[i]) * (8 - i) for i in range(7)) % 11)) % 11
    expected = "X" if checksum == 10 else str(checksum)
    return digits[-1] == expected


def _https(value: Optional[str]) -> bool:
    if not isinstance(value, str) or not value.strip():
        return False
    try:
        parsed = urlsplit(value.strip())
        return parsed.scheme.lower() == "https" and bool(parsed.hostname) and not parsed.username and not parsed.password
    except ValueError:
        return False


@dataclass
class VisualAsset:
    id: str
    title: str
    primary_domain: str
    visual_type: str
    modality: str
    age_groups: List[str]
    anatomy: List[str]
    clinical_concepts: List[str]
    diagnostic_tasks: List[str]
    original_caption: str
    sana_annotation: str
    article_title: str
    journal_title: str
    publication_year: int
    source_url: str
    figure_number: str
    anatomy_regions: List[str] = field(default_factory=list)
    cross_cutting_domains: List[str] = field(default_factory=list)
    journal_issn: Optional[str] = None
    article_doi: Optional[str] = None
    article_pmid: Optional[str] = None
    panel_label: Optional[str] = None
    article_source_verification: str = "unverified"
    article_source_verifier: Optional[str] = None
    article_source_verified_at: Optional[str] = None
    article_source_evidence_url: Optional[str] = None
    article_source_record_title: Optional[str] = None
    article_source_record_journal: Optional[str] = None
    article_source_record_year: Optional[int] = None
    article_source_record_doi: Optional[str] = None
    article_source_record_pmid: Optional[str] = None
    article_source_record_url: Optional[str] = None
    article_source_snapshot_ids: List[str] = field(default_factory=list)
    ranking_snapshot_ids: List[str] = field(default_factory=list)
    ranking_records: List[Dict[str, Any]] = field(default_factory=list)
    figure_source_url: Optional[str] = None
    figure_caption_evidence_url: Optional[str] = None
    figure_caption_verified_by: Optional[str] = None
    figure_caption_verified_at: Optional[str] = None
    journal_verification: str = "unverified"
    journal_verifier: Optional[str] = None
    journal_verified_at: Optional[str] = None
    quartile_system: Optional[str] = None
    quartile: Optional[str] = None
    subject_category: Optional[str] = None
    ranking_year: Optional[int] = None
    journal_rank: Optional[int] = None
    category_size: Optional[int] = None
    quartile_evidence_url: Optional[str] = None
    scientific_review_status: str = "unreviewed"
    scientific_reviewer: Optional[str] = None
    scientific_reviewed_at: Optional[str] = None
    scientific_review_note: Optional[str] = None
    rights_status: str = "unknown"
    rights_reviewer: Optional[str] = None
    rights_reviewed_at: Optional[str] = None
    rights_evidence_url: Optional[str] = None
    rights_scope: Optional[str] = None
    rights_restrictions: Optional[str] = None
    approver: Optional[str] = None
    approved_at: Optional[str] = None
    license_name: Optional[str] = None
    license_url: Optional[str] = None
    permitted_uses: List[str] = field(default_factory=list)
    permission_reference: Optional[str] = None
    asset_uri: Optional[str] = None
    sha256: Optional[str] = None
    knowledge_record_ids: List[str] = field(default_factory=list)
    tags: List[str] = field(default_factory=list)
    status: str = "DRAFT"
    curator: Optional[str] = None
    created_at: str = field(default_factory=lambda: datetime.now(timezone.utc).replace(microsecond=0).isoformat())
    updated_at: str = field(default_factory=lambda: datetime.now(timezone.utc).replace(microsecond=0).isoformat())

    @classmethod
    def from_dict(cls, raw: Dict[str, Any]) -> "VisualAsset":
        if not isinstance(raw, dict):
            raise VisualValidationError("visual asset must be a JSON object")
        forbidden = _contains_forbidden(raw)
        if forbidden:
            raise VisualValidationError(forbidden)
        unknown = set(raw) - set(cls.__dataclass_fields__)
        if unknown:
            raise VisualValidationError(f"unknown fields: {', '.join(sorted(unknown))}")
        try:
            item = cls(**raw)
        except TypeError as exc:
            raise VisualValidationError(str(exc)) from exc
        item.validate()
        return item

    def to_dict(self) -> Dict[str, Any]:
        return {name: getattr(self, name) for name in self.__dataclass_fields__}

    def validate(self) -> None:
        forbidden = _contains_forbidden(self.to_dict())
        if forbidden:
            raise VisualValidationError(forbidden)
        for name in ("id", "primary_domain", "visual_type", "modality", "article_source_verification", "journal_verification", "scientific_review_status", "rights_status", "status"):
            if not isinstance(getattr(self, name), str):
                raise VisualValidationError(f"{name} must be a string")
        if not isinstance(self.publication_year, int) or isinstance(self.publication_year, bool):
            raise VisualValidationError("publication_year must be an integer")
        for field_name in OPTIONAL_STRING_FIELDS:
            value = getattr(self, field_name)
            if value is not None and not isinstance(value, str):
                raise VisualValidationError(f"{field_name} must be a string when provided")
        if not isinstance(self.age_groups, list):
            raise VisualValidationError("age_groups must be an array")
        if not re.fullmatch(r"SANA-VIS-D\d{2}-\d{6}", self.id):
            raise VisualValidationError("id must use SANA-VIS-Dxx-000001")
        if self.primary_domain not in DOMAINS:
            raise VisualValidationError("primary_domain must be one of D01..D18")
        if self.visual_type not in VISUAL_TYPES:
            raise VisualValidationError(f"unsupported visual_type: {self.visual_type}")
        if self.modality not in MODALITIES:
            raise VisualValidationError(f"unsupported modality: {self.modality}")
        for field_name in ("title", "article_title", "journal_title", "original_caption", "sana_annotation", "figure_number"):
            value = getattr(self, field_name)
            if not isinstance(value, str) or not value.strip():
                raise VisualValidationError(f"{field_name} must be a non-empty string")
        if not self.original_caption.strip():
            raise VisualValidationError("original_caption is required; preserve the publisher's caption verbatim")
        if not self.sana_annotation.strip():
            raise VisualValidationError("sana_annotation is required and must be distinct from original_caption")
        if not self.figure_number.strip():
            raise VisualValidationError("figure_number is required")
        if not _https(self.source_url):
            raise VisualValidationError("source_url must be HTTPS")
        if not (self.article_doi or self.article_pmid):
            raise VisualValidationError("article DOI or PMID is required for traceability")
        if self.article_doi and (not isinstance(self.article_doi, str) or not re.fullmatch(r"10\.\d{4,9}/\S+", self.article_doi)):
            raise VisualValidationError("article_doi must use DOI syntax")
        if self.article_pmid and (not isinstance(self.article_pmid, str) or not re.fullmatch(r"\d+", self.article_pmid)):
            raise VisualValidationError("article_pmid must contain digits only")
        if self.publication_year < 1900 or self.publication_year > date.today().year + 1:
            raise VisualValidationError("publication_year is outside the accepted range")
        if not self.age_groups:
            raise VisualValidationError("at least one pediatric age group must be specified")
        unknown_ages = set(self.age_groups) - AGE_GROUPS
        if unknown_ages:
            raise VisualValidationError(f"unsupported age groups: {', '.join(sorted(unknown_ages))}")
        for name in ("age_groups", "anatomy", "clinical_concepts", "diagnostic_tasks", "anatomy_regions", "cross_cutting_domains", "permitted_uses",
                     "knowledge_record_ids", "tags", "article_source_snapshot_ids", "ranking_snapshot_ids"):
            value = getattr(self, name)
            if not isinstance(value, list):
                raise VisualValidationError(f"{name} must be an array")
            if any(not isinstance(entry, str) or not entry.strip() for entry in value):
                raise VisualValidationError(f"{name} entries must be non-empty strings")
            if len(value) != len(set(value)):
                raise VisualValidationError(f"{name} must not contain duplicates")
        invalid_regions = set(self.anatomy_regions) - ANATOMY_REGIONS
        if invalid_regions:
            raise VisualValidationError(f"unsupported anatomy_regions: {', '.join(sorted(invalid_regions))}")
        invalid_cross_cutting = set(self.cross_cutting_domains) - CROSS_CUTTING_DOMAINS
        if invalid_cross_cutting:
            raise VisualValidationError(f"unsupported cross_cutting_domains: {', '.join(sorted(invalid_cross_cutting))}")
        invalid_tasks = set(self.diagnostic_tasks) - DIAGNOSTIC_TASKS
        if invalid_tasks:
            raise VisualValidationError(f"unsupported diagnostic_tasks: {', '.join(sorted(invalid_tasks))}")
        if self.article_source_verification not in JOURNAL_VERIFICATION:
            raise VisualValidationError("invalid article_source_verification")
        if self.article_source_verification == "verified":
            if not all((self.article_source_verifier, self.article_source_verified_at, self.article_source_evidence_url)):
                raise VisualValidationError("verified article source requires independent verifier, timestamp and evidence URL")
            if not self.article_source_snapshot_ids:
                raise VisualValidationError("verified article source requires immutable Crossref/PubMed response snapshot IDs")
            if not _https(self.article_source_evidence_url):
                raise VisualValidationError("article_source_evidence_url must be HTTPS")
            if not all((self.article_source_record_title, self.article_source_record_journal,
                        self.article_source_record_year, self.article_source_record_url)):
                raise VisualValidationError("verified article source requires an independent bibliographic metadata snapshot")
            if not _https(self.article_source_record_url):
                raise VisualValidationError("article_source_record_url must be HTTPS")
            if not isinstance(self.article_source_record_year, int) or isinstance(self.article_source_record_year, bool):
                raise VisualValidationError("article_source_record_year must be an integer")
            if not isinstance(self.article_source_record_title, str) or not isinstance(self.article_source_record_journal, str):
                raise VisualValidationError("article source record title and journal must be strings")
            if self.article_source_record_doi is not None and (not isinstance(self.article_source_record_doi, str)
                    or not re.fullmatch(r"10\.\d{4,9}/\S+", self.article_source_record_doi)):
                raise VisualValidationError("article_source_record_doi must use DOI syntax")
            if self.article_source_record_pmid is not None and (not isinstance(self.article_source_record_pmid, str)
                    or not re.fullmatch(r"\d+", self.article_source_record_pmid)):
                raise VisualValidationError("article_source_record_pmid must contain digits only")
            if self.article_source_record_title.strip().casefold() != self.article_title.strip().casefold():
                raise VisualValidationError("article source record title does not match the declared article title")
            if self.article_source_record_journal.strip().casefold() != self.journal_title.strip().casefold():
                raise VisualValidationError("article source record journal does not match the declared journal")
            if self.article_source_record_year != self.publication_year:
                raise VisualValidationError("article source record year does not match publication_year")
            if self.article_doi and self.article_source_record_doi and self.article_doi.casefold() != self.article_source_record_doi.casefold():
                raise VisualValidationError("article source record DOI does not match article_doi")
            if self.article_pmid and self.article_source_record_pmid and self.article_pmid != self.article_source_record_pmid:
                raise VisualValidationError("article source record PMID does not match article_pmid")
            if self.article_doi and not self.article_source_record_doi:
                raise VisualValidationError("article source record must independently confirm article_doi")
            if self.article_pmid and not self.article_source_record_pmid:
                raise VisualValidationError("article source record must independently confirm article_pmid")
            if not all((self.figure_source_url, self.figure_caption_evidence_url,
                        self.figure_caption_verified_by, self.figure_caption_verified_at)):
                raise VisualValidationError("verified article source requires figure-level source and original-caption verification")
            if not _https(self.figure_source_url) or not _https(self.figure_caption_evidence_url):
                raise VisualValidationError("figure source and caption evidence URLs must be HTTPS")
            if self.article_source_verifier == self.journal_verifier:
                raise VisualValidationError("article source and journal ranking must be independently verified by different actors")
            if self.article_source_evidence_url == self.quartile_evidence_url:
                raise VisualValidationError("article source and journal ranking require distinct evidence sources")
        if self.journal_verification not in JOURNAL_VERIFICATION:
            raise VisualValidationError("invalid journal_verification")
        if self.quartile_system and self.quartile_system not in QUARTILE_SYSTEMS:
            raise VisualValidationError("invalid quartile_system")
        if self.quartile and self.quartile not in {"Q1", "Q2", "Q3", "Q4"}:
            raise VisualValidationError("quartile must be Q1, Q2, Q3 or Q4")
        if any((self.quartile_system, self.quartile, self.ranking_year, self.subject_category,
                self.quartile_evidence_url, self.journal_rank, self.category_size)) and self.journal_verification != "verified":
            raise VisualValidationError("ranking claims require journal_verification=verified")
        if self.ranking_year is not None and (not isinstance(self.ranking_year, int) or isinstance(self.ranking_year, bool) or self.ranking_year < 1900 or self.ranking_year > date.today().year + 1):
            raise VisualValidationError("ranking_year is outside the accepted range")
        if not isinstance(self.ranking_records, list):
            raise VisualValidationError("ranking_records must be an array")
        seen_ranking_records = set()
        for record in self.ranking_records:
            if not isinstance(record, dict):
                raise VisualValidationError("each ranking record must be an object")
            required = ("provider", "issn", "journal_title", "ranking_year", "subject_category",
                        "quartile", "evidence_url", "verifier", "verified_at", "snapshot_sha256")
            if any(not record.get(key) for key in required):
                raise VisualValidationError("ranking record is missing provider, journal identity, category, year, quartile or evidence")
            if record["provider"] not in QUARTILE_SYSTEMS:
                raise VisualValidationError("ranking record provider is unsupported")
            if not isinstance(record["issn"], str) or not _valid_issn(record["issn"]):
                raise VisualValidationError("ranking record ISSN is invalid")
            if re.sub(r"[^0-9Xx]", "", record["issn"]) != re.sub(r"[^0-9Xx]", "", self.journal_issn or ""):
                raise VisualValidationError("ranking record ISSN does not match the asset journal")
            if _norm_model(record["journal_title"]) != _norm_model(self.journal_title):
                raise VisualValidationError("ranking record journal title does not match the asset journal")
            if not isinstance(record["ranking_year"], int) or isinstance(record["ranking_year"], bool):
                raise VisualValidationError("ranking record year must be an integer")
            if record["quartile"] not in {"Q1", "Q2", "Q3", "Q4"}:
                raise VisualValidationError("ranking record quartile is invalid")
            if not isinstance(record["subject_category"], str) or not record["subject_category"].strip():
                raise VisualValidationError("ranking record subject category is required")
            if not _https(record["evidence_url"]):
                raise VisualValidationError("ranking record evidence URL must be HTTPS")
            if not isinstance(record["verifier"], str) or not record["verifier"].strip():
                raise VisualValidationError("ranking record verifier is required")
            try:
                record_time = datetime.fromisoformat(record["verified_at"].replace("Z", "+00:00"))
            except (TypeError, ValueError, AttributeError) as exc:
                raise VisualValidationError("ranking record verified_at must be ISO-8601") from exc
            if record_time.tzinfo is None:
                raise VisualValidationError("ranking record verified_at must include a timezone")
            if not isinstance(record["snapshot_sha256"], str) or not re.fullmatch(r"[a-fA-F0-9]{64}", record["snapshot_sha256"]):
                raise VisualValidationError("ranking record snapshot_sha256 must be 64 hexadecimal characters")
            identity = (record["provider"], record["ranking_year"], _norm_model(record["subject_category"]))
            if identity in seen_ranking_records:
                raise VisualValidationError("duplicate ranking provider/year/category record")
            seen_ranking_records.add(identity)
        if self.journal_verification == "verified":
            if not self.ranking_records:
                raise VisualValidationError("verified journal ranking requires normalized provider records")
            if not any(record["provider"] == self.quartile_system
                       and record["ranking_year"] == self.ranking_year
                       and _norm_model(record["subject_category"]) == _norm_model(self.subject_category)
                       and record["quartile"] == self.quartile
                       for record in self.ranking_records):
                raise VisualValidationError("selected journal ranking must match a preserved provider record")
            if not self.ranking_snapshot_ids:
                raise VisualValidationError("verified journal ranking requires immutable provider snapshot IDs")
            if not all((self.journal_issn, self.ranking_year, self.quartile_system, self.quartile,
                        self.subject_category, self.quartile_evidence_url, self.journal_verifier,
                        self.journal_verified_at)):
                raise VisualValidationError("verified journal requires ISSN, ranking year, ranking system, quartile, category, evidence URL, verifier and timestamp")
            if not isinstance(self.journal_issn, str) or not _valid_issn(self.journal_issn):
                raise VisualValidationError("journal_issn must be a valid ISSN including checksum")
            if not _https(self.quartile_evidence_url):
                raise VisualValidationError("quartile_evidence_url must be HTTPS")
        if self.journal_rank is not None and (not isinstance(self.journal_rank, int) or isinstance(self.journal_rank, bool) or self.journal_rank < 1):
            raise VisualValidationError("journal_rank must be positive")
        if self.category_size is not None and (not isinstance(self.category_size, int) or isinstance(self.category_size, bool) or self.category_size < 1):
            raise VisualValidationError("category_size must be positive")
        if self.journal_rank and self.category_size and self.journal_rank > self.category_size:
            raise VisualValidationError("journal_rank cannot exceed category_size")
        if self.scientific_review_status not in {"unreviewed", "reviewed", "rejected"}:
            raise VisualValidationError("invalid scientific_review_status")
        if self.scientific_review_status == "reviewed":
            if self.scientific_reviewer in {self.article_source_verifier, self.journal_verifier}:
                raise VisualValidationError("scientific review must be independent from article-source and journal-ranking verification")
            if not (self.scientific_reviewer and self.scientific_reviewed_at
                    and isinstance(self.scientific_review_note, str) and self.scientific_review_note.strip()):
                raise VisualValidationError("scientific review requires named reviewer, timestamp and review rationale")
            try:
                reviewed_at = datetime.fromisoformat(self.scientific_reviewed_at.replace("Z", "+00:00"))
            except (TypeError, ValueError) as exc:
                raise VisualValidationError("scientific_reviewed_at must be ISO-8601") from exc
            if reviewed_at.tzinfo is None:
                raise VisualValidationError("scientific_reviewed_at must include a timezone")
        if self.status == "SOURCE_VERIFIED" and not (
            self.article_source_verification == "verified" and self.article_source_verifier
            and self.article_source_verified_at and self.article_source_evidence_url
            and self.journal_verification == "verified" and self.journal_verifier and self.journal_verified_at
            and self.article_source_verifier != self.journal_verifier
        ):
            raise VisualValidationError("SOURCE_VERIFIED requires independently verified article identity/source and journal ranking records")
        if self.status == "SOURCE_VERIFIED":
            ranking_providers = {record["provider"] for record in self.ranking_records}
            has_clarivate = bool(ranking_providers & {"JCR_JIF", "JCR_JCI"})
            has_scimago = "SCIMAGO_SJR" in ranking_providers
            if not (has_clarivate and has_scimago):
                raise VisualValidationError("SOURCE_VERIFIED requires independent Clarivate JCR and SCImago SJR ranking snapshots")
            matching_year_category = {
                (record["ranking_year"], _norm_model(record["subject_category"]))
                for record in self.ranking_records
                if record["provider"] in {"JCR_JIF", "JCR_JCI", "SCIMAGO_SJR"}
            }
            if not any(record["provider"] in {"JCR_JIF", "JCR_JCI"}
                       and record["ranking_year"] == self.ranking_year
                       and _norm_model(record["subject_category"]) == _norm_model(self.subject_category)
                       for record in self.ranking_records):
                raise VisualValidationError("Clarivate JCR snapshot must match the selected ranking year and category")
            if not any(record["provider"] == "SCIMAGO_SJR"
                       and record["ranking_year"] == self.ranking_year
                       and _norm_model(record["subject_category"]) == _norm_model(self.subject_category)
                       for record in self.ranking_records):
                raise VisualValidationError("SCImago SJR snapshot must match the selected ranking year and category")
        if self.status in {"SCIENTIFICALLY_REVIEWED", "RIGHTS_CLEARED", "APPROVED_REFERENCE"}:
            if (self.article_source_verification != "verified" or self.journal_verification != "verified"
                    or self.article_source_verifier == self.journal_verifier
                    or self.scientific_review_status != "reviewed"):
                raise VisualValidationError(f"{self.status} requires independently verified article and journal sources plus named scientific review")
        if self.status in {"RIGHTS_CLEARED", "APPROVED_REFERENCE"}:
            if (self.article_source_verification != "verified" or self.journal_verification != "verified"
                    or self.scientific_review_status != "reviewed"):
                raise VisualValidationError(f"{self.status} requires verified article/journal provenance and scientific review")
            if self.rights_status not in {"open_license", "permission_granted"}:
                raise VisualValidationError("RIGHTS_CLEARED requires cleared reuse rights")
            if not (self.rights_reviewer and self.rights_reviewed_at and self.rights_evidence_url):
                raise VisualValidationError("RIGHTS_CLEARED requires named rights reviewer, timestamp and evidence URL")
            if self.rights_reviewer in {self.article_source_verifier, self.journal_verifier, self.scientific_reviewer}:
                raise VisualValidationError("rights review must be independent from source and scientific verification")
            if not self.permitted_uses:
                raise VisualValidationError("RIGHTS_CLEARED requires at least one explicitly permitted action")
            if not isinstance(self.rights_restrictions, str) or not self.rights_restrictions.strip():
                raise VisualValidationError("RIGHTS_CLEARED requires explicit rights restrictions or an explicit no-additional-restrictions statement")
            if self.rights_scope != "figure":
                raise VisualValidationError("RIGHTS_CLEARED requires rights evidence scoped to the specific figure")
        if self.rights_status not in RIGHTS_STATES:
            raise VisualValidationError("invalid rights_status")
        if any(use not in RIGHTS_ACTIONS for use in self.permitted_uses):
            raise VisualValidationError("permitted_uses contains an unsupported rights action")
        if self.rights_status == "open_license" and not (self.license_name and self.license_url and _https(self.license_url)):
            raise VisualValidationError("open_license requires license_name and HTTPS license_url")
        if self.rights_evidence_url and not _https(self.rights_evidence_url):
            raise VisualValidationError("rights_evidence_url must be HTTPS")
        if self.rights_status == "permission_granted" and not self.permission_reference:
            raise VisualValidationError("permission_granted requires permission_reference")
        if self.rights_scope is not None and self.rights_scope != "figure":
            raise VisualValidationError("rights_scope must explicitly identify the figure")
        if self.sha256 and not re.fullmatch(r"[a-fA-F0-9]{64}", self.sha256):
            raise VisualValidationError("sha256 must contain exactly 64 hexadecimal characters")
        if self.asset_uri and not _https(self.asset_uri):
            raise VisualValidationError("asset_uri must be HTTPS; do not store image bytes or local patient paths in metadata")
        if self.asset_uri and not (self.rights_status in {"open_license", "permission_granted"}
                                   and "store" in self.permitted_uses and self.rights_evidence_url):
            raise VisualValidationError("asset_uri requires explicit storage permission and rights evidence")
        if self.status not in ASSET_STATUSES:
            raise VisualValidationError("invalid asset status")
        if self.status in {"RIGHTS_CLEARED", "APPROVED_REFERENCE"} and self.rights_status not in {"open_license", "permission_granted"}:
            raise VisualValidationError(f"{self.status} requires cleared reuse rights")
        if self.status == "APPROVED_REFERENCE":
            if self.journal_verification != "verified" or self.scientific_review_status != "reviewed":
                raise VisualValidationError("APPROVED_REFERENCE requires verified journal and completed scientific review")
            if self.quartile != "Q1" or self.quartile_system not in QUARTILE_SYSTEMS:
                raise VisualValidationError("APPROVED_REFERENCE requires independently evidenced Q1 journal ranking")
            if not (self.approver and self.approved_at):
                raise VisualValidationError("APPROVED_REFERENCE requires named approver and approval timestamp")
            if self.approver in {self.article_source_verifier, self.journal_verifier, self.scientific_reviewer, self.rights_reviewer}:
                raise VisualValidationError("final approver must be independent from all prior verification gates")
        for timestamp_name in ("created_at", "updated_at", "article_source_verified_at", "journal_verified_at",
                               "figure_caption_verified_at", "scientific_reviewed_at", "rights_reviewed_at", "approved_at"):
            timestamp = getattr(self, timestamp_name)
            if timestamp is None:
                continue
            try:
                parsed_timestamp = datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
            except (TypeError, ValueError, AttributeError) as exc:
                raise VisualValidationError(f"{timestamp_name} must be ISO-8601") from exc
            if parsed_timestamp.tzinfo is None:
                raise VisualValidationError(f"{timestamp_name} must include a timezone")
