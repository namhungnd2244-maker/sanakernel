from __future__ import annotations

import json
import os
from pathlib import Path
import re
import tempfile
from typing import Any, Dict, List, Optional
import unicodedata

from .iam import AuthenticatedPrincipal
from .models import (
    CHARTER_STATES, OFFICIAL_STATUSES, SERVER_FIELDS, STATUSES, KnowledgeRecord,
    ValidationError, _version_key, utc_now,
)
from .store import SQLiteStore, sha256_text, verify_history

READER_ROLES = frozenset({"vki_reader", "vki_auditor", "steward"})
AUDITOR_ROLES = frozenset({"vki_auditor", "steward"})
EXPORT_ROLES = frozenset({"vki_backup_operator", "vki_auditor", "steward"})
REVISABLE_STATUSES = {"DRAFT", "EVIDENCE_REVIEWED", "LOCAL_VALIDATION_REQUIRED"}
TRANSITION_ROLES = {
    "DRAFT": "scientific_reviewer",
    "EVIDENCE_REVIEWED": "scientific_reviewer",
    "LOCAL_VALIDATION_REQUIRED": "scientific_reviewer",
    "APPROVED_REFERENCE": "knowledge_approver",
    "CLINICALLY_APPROVED": "knowledge_approver",
    "SUPERSEDED": "steward",
    "RETIRED": "steward",
}
NOTICE = "Knowledge retrieval only; not patient-specific advice or a diagnostic recommendation."
BUNDLE_FORMAT = "SANA-KERNEL-KNOWLEDGE-EXPORT"


def _fold(value: str) -> str:
    """Case- and accent-insensitive text, so 'phoi so sinh' finds 'phổi sơ sinh'."""
    decomposed = unicodedata.normalize("NFD", value.casefold())
    return "".join(c for c in decomposed if not unicodedata.combining(c)).replace("đ", "d")


class KnowledgeEngine:
    """Evidence-traceable knowledge registry and retrieval; not a diagnostic engine.

    Every write needs a verified OIDC access token. Review and approval also need an
    interactive human login, and people independent of the ones before them.
    """

    def __init__(self, store: SQLiteStore, authenticator: Any = None):
        if authenticator is not None and not callable(getattr(authenticator, "verify_access_token", None)):
            raise ValidationError("a trusted OIDC authenticator is required")
        self.store = store
        self.authenticator = authenticator

    # -- identity -----------------------------------------------------------------

    def authorize(self, access_token: Optional[str], roles) -> AuthenticatedPrincipal:
        if self.authenticator is None:
            raise ValidationError("IAM is not configured; the operation is denied")
        try:
            principal = self.authenticator.verify_access_token(access_token)
        except Exception as exc:
            raise ValidationError("IAM authentication failed; the operation is denied") from exc
        if not isinstance(principal, AuthenticatedPrincipal) or not (
                principal.issuer and principal.subject and principal.client_id):
            raise ValidationError("IAM authenticator returned an invalid principal")
        if not set(roles) & principal.roles:
            raise ValidationError(f"IAM role required: {' or '.join(sorted(roles))}")
        return principal

    @staticmethod
    def _require_human(principal: AuthenticatedPrincipal) -> None:
        problem = principal.human_presence_problem()
        if problem:
            raise ValidationError(problem)

    # -- contribution ---------------------------------------------------------------

    @staticmethod
    def _parse_contribution(raw: Dict[str, Any]) -> KnowledgeRecord:
        record = KnowledgeRecord.from_dict(raw)
        if record.status != "DRAFT":
            raise ValidationError("contributions are accepted as DRAFT only; use governed transitions")
        supplied = [name for name in SERVER_FIELDS if getattr(record, name)]
        if supplied or record.local_applicability == "approved":
            supplied = supplied or ["local_applicability"]
            raise ValidationError(f"set by governance, not by the contributor: {', '.join(supplied)}")
        return record

    def ingest(self, raw: Dict[str, Any], *, access_token: Optional[str] = None) -> KnowledgeRecord:
        principal = self.authorize(access_token, {"metadata_ingestor"})
        record = self._parse_contribution(raw)
        record.contributor = principal.subject
        record.created_at = record.updated_at = utc_now()
        self.store.put(record, actor=principal, actor_role="metadata_ingestor",
                       reason="Authenticated knowledge contribution")
        return record

    def revise(self, record_id: str, raw: Dict[str, Any], *, reason: str, access_token: Optional[str] = None,
               expected_revision: Optional[int] = None) -> KnowledgeRecord:
        """Replace content before approval; any review so far is withdrawn."""
        principal = self.authorize(access_token, {"metadata_ingestor"})
        current = self._get(record_id, expected_revision)
        if current.status not in REVISABLE_STATUSES:
            raise ValidationError(f"{current.status} content is not edited in place; contribute a new record "
                                  "whose supersedes field names this one")
        record = self._parse_contribution(raw)
        if record.id != current.id:
            raise ValidationError("a revision must keep the record id")
        if _version_key(record.version) <= _version_key(current.version):
            raise ValidationError(f"a revision must raise the version above {current.version}")
        record.contributor = principal.subject
        record.created_at = current.created_at
        record.change_history = current.change_history
        record.revision = current.revision
        return self._commit(record, current.status, "REVISE", principal, "metadata_ingestor", reason)

    # -- lifecycle ------------------------------------------------------------------

    def transition(self, record_id: str, target: str, *, reason: str, access_token: Optional[str] = None,
                   approval_authority: Optional[str] = None, clinical_approval_ref: Optional[str] = None,
                   superseded_by: Optional[str] = None,
                   expected_revision: Optional[int] = None) -> KnowledgeRecord:
        """expected_revision is the revision the person read: a decision never covers later content."""
        if target not in TRANSITION_ROLES:
            raise ValidationError(f"unsupported status: {target}")
        role = TRANSITION_ROLES[target]
        principal = self.authorize(access_token, {role})
        record = self._get(record_id, expected_revision)
        previous = record.status
        record.can_transition(target)
        if target in {"EVIDENCE_REVIEWED", "APPROVED_REFERENCE", "CLINICALLY_APPROVED"}:
            self._require_human(principal)
            self._require_independence(record_id, target, principal)
        now = utc_now()
        if target == "DRAFT":
            record.clear_review()
        elif target == "LOCAL_VALIDATION_REQUIRED":
            record.clear_approval()
        elif target == "EVIDENCE_REVIEWED":
            record.clear_approval()
            record.reviewer, record.reviewed_at = principal.subject, now
        elif target in OFFICIAL_STATUSES:
            self._require_official_metadata(record)
            record.approved_by, record.approved_at = principal.subject, now
            record.approval_authority = approval_authority or record.approval_authority
            if target == "CLINICALLY_APPROVED":
                record.clinical_approval_ref = clinical_approval_ref
                record.local_applicability = "approved"
        elif target == "SUPERSEDED":
            successor = self._get(superseded_by) if superseded_by else None
            if successor is None or not successor.is_official or successor.supersedes != record.id:
                raise ValidationError("SUPERSEDED requires superseded_by: an approved record whose "
                                      "supersedes field names this one")
            record.superseded_by = successor.id
        record.status = target
        return self._commit(record, previous, "TRANSITION", principal, role, reason)

    def _commit(self, record, previous, action, principal, role, reason) -> KnowledgeRecord:
        record.updated_at = utc_now()
        record.change_history = record.change_history + [{
            "from": previous, "to": record.status, "version": record.version,
            "actor": principal.subject, "role": role, "at": record.updated_at, "note": reason,
        }]
        self.store.replace(record, action=action, actor=principal, actor_role=role, reason=reason)
        return record

    def _require_independence(self, record_id, target, principal) -> None:
        events = self.store.audit(record_id)
        earlier = [e for e in events if e["action"] in {"INGEST", "REVISE"}]
        if target in OFFICIAL_STATUSES:
            earlier += [e for e in events if e["to_status"] == "EVIDENCE_REVIEWED"]
        if (principal.issuer, principal.subject) in {(e["actor_issuer"], e["actor_subject"]) for e in earlier}:
            raise ValidationError("review and approval must be done by someone independent of the "
                                  "contributors and, for approval, of the reviewers")

    @staticmethod
    def _require_official_metadata(record) -> None:
        if not record.reviewer:
            raise ValidationError("approval requires a completed evidence review")
        problems = [message for messages in record.official_gaps().values() for message in messages]
        if record.review_overdue():
            problems.append("review_due must be in the future")
        if problems:
            raise ValidationError("not ready for approval: " + "; ".join(problems))

    # -- retrieval --------------------------------------------------------------------

    def _get(self, record_id: str, expected_revision: Optional[int] = None) -> KnowledgeRecord:
        record = self.store.get(record_id)
        if record is None:
            raise ValidationError(f"record not found: {record_id}")
        if expected_revision is not None and record.revision != expected_revision:
            raise ValidationError("the record changed since you opened it; read it again before you decide")
        return record

    @staticmethod
    def _is_public(record: KnowledgeRecord) -> bool:
        return record.is_official and record.rights == "open"

    def get(self, record_id: str, *, access_token: Optional[str] = None) -> KnowledgeRecord:
        """Approved open knowledge is readable by anyone; everything else needs a reader role."""
        record = self.store.get(record_id)
        if record is None or not self._is_public(record):
            self.authorize(access_token, READER_ROLES)
        if record is None:
            raise ValidationError(f"record not found: {record_id}")
        return record

    def search(self, query: str, *, domain: Optional[str] = None, age_group: Optional[str] = None,
               modality: Optional[str] = None, statuses: Optional[List[str]] = None,
               include_unapproved: bool = False, limit: int = 20,
               access_token: Optional[str] = None) -> List[Dict[str, Any]]:
        if limit < 1 or limit > 100:
            raise ValidationError("limit must be between 1 and 100")
        allowed = set(statuses or (STATUSES if include_unapproved else OFFICIAL_STATUSES))
        if allowed - STATUSES:
            raise ValidationError(f"unsupported status: {', '.join(sorted(allowed - STATUSES))}")
        if not include_unapproved and allowed - OFFICIAL_STATUSES:
            raise ValidationError("unapproved statuses require include_unapproved=True")
        if include_unapproved or access_token:
            self.authorize(access_token, READER_ROLES)
        terms = {t for t in re.findall(r"[\w-]+", _fold(query)) if len(t) > 1}
        results = []
        for record in self.store.list():
            if record.status not in allowed or not (access_token or self._is_public(record)):
                continue
            if domain and record.domain != domain:
                continue
            if age_group and age_group not in record.age_groups:
                continue
            if modality and modality.lower() not in {m.lower() for m in record.modalities}:
                continue
            haystack = _fold(" ".join([
                record.title, record.summary, record.domain, record.record_type,
                *record.modalities, *record.indications, *record.age_groups,
                *(claim["text"] for claim in record.claims),
            ]))
            score = sum(1 for term in terms if term in haystack)
            if terms and score == 0:
                continue
            results.append(self._result(record, score))
        results.sort(key=lambda item: (-item["score"], item["id"]))
        return results[:limit]

    @staticmethod
    def _result(record: KnowledgeRecord, score: int) -> Dict[str, Any]:
        fields = (
            "id", "title", "record_type", "domain", "status", "version", "summary", "claims", "sources",
            "age_groups", "age_scope_note", "modalities", "certainty", "limitations", "conflicting_evidence",
            "evidence_population", "pediatric_appraisal", "local_applicability", "ai_assisted", "owner",
            "reviewer", "approval_authority", "approved_at", "review_due", "rights", "license", "superseded_by",
        )
        return {
            **{name: getattr(record, name) for name in fields},
            "charter_state": CHARTER_STATES[record.status], "official": record.is_official,
            "revision": record.revision, "review_overdue": record.review_overdue(),
            "score": score, "notice": NOTICE,
        }

    # -- assurance ----------------------------------------------------------------------

    def history(self, record_id: str, *, access_token: Optional[str] = None) -> List[Dict[str, Any]]:
        self.authorize(access_token, AUDITOR_ROLES)
        self._get(record_id)
        return self.store.audit(record_id)

    def verify(self, *, access_token: Optional[str] = None) -> List[str]:
        self.authorize(access_token, AUDITOR_ROLES)
        snapshot = self.store.snapshot()
        return verify_history(snapshot["records"], snapshot["versions"], snapshot["audit_events"])

    def indicators(self, *, access_token: Optional[str] = None) -> Dict[str, Any]:
        """Charter 8.2 indicators measured on official records. No data is reported as no data."""
        self.authorize(access_token, READER_ROLES)
        records = self.store.list()
        official = [r for r in records if r.is_official]
        critical = [r for r in official if r.is_critical]
        revisions = {(e["record_id"], e["revision"]) for e in self.store.audit()}
        gaps = {r.id: r.official_gaps() for r in official}

        def measure(population, passed):
            count = sum(1 for r in population if passed(r))
            return {"met": count, "of": len(population),
                    "percent": round(100 * count / len(population), 1) if population else None}

        def without(name):
            return lambda r: name not in gaps[r.id]

        return {
            "official_records": len(official),
            "by_charter_state": {state: sum(1 for r in records if CHARTER_STATES[r.status] == state)
                                 for state in dict.fromkeys(CHARTER_STATES.values())},
            "traceable_sources": measure(official, without("traceable_sources")),
            "accountable_steward": measure(official, without("accountable_steward")),
            "version_and_change_history": measure(
                official, lambda r: all((r.id, n) in revisions for n in range(1, r.revision + 1))),
            "age_stratification": measure(official, without("age_stratification")),
            "rights_defined": measure(official, without("rights_defined")),
            "critical_succession_coverage": measure(critical, without("succession_coverage")),
            "overdue_reviews": sorted(r.id for r in official if r.review_overdue()),
            "backup_restore_test": "NOT_MEASURED: run a sana-security backup and restore drill",
            "platform_portability_test": "NOT_MEASURED: run export, then verify-export on another platform",
            "unresolved_critical_safety_incidents": "NOT_MEASURED: no incident register is connected",
        }

    def export_bundle(self, destination: str | Path, *, access_token: Optional[str] = None) -> Path:
        """Vendor-neutral JSON export: every version and audit event, verifiable without SQLite."""
        self.authorize(access_token, EXPORT_ROLES)
        content = self.store.snapshot()
        problems = verify_history(content["records"], content["versions"], content["audit_events"])
        if problems:
            raise ValidationError("refusing to export a registry that fails verification: " + "; ".join(problems))
        bundle = {"format": BUNDLE_FORMAT, "format_version": 1, "exported_at": utc_now(),
                  "content": content, "content_sha256": _content_digest(content)}
        target = Path(destination).expanduser()
        target.parent.mkdir(parents=True, exist_ok=True)
        # mkstemp creates the file owner-only: an export includes restricted and draft records.
        fd, temporary = tempfile.mkstemp(prefix=target.name + ".", suffix=".tmp", dir=str(target.parent))
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as stream:
                json.dump(bundle, stream, ensure_ascii=False, sort_keys=True, indent=2)
                stream.flush()
                os.fsync(stream.fileno())
            os.replace(temporary, target)
        except Exception:
            Path(temporary).unlink(missing_ok=True)
            raise
        return target


def _content_digest(content: Dict[str, Any]) -> str:
    return sha256_text(json.dumps(content, ensure_ascii=False, sort_keys=True, separators=(",", ":")))


def verify_bundle(path: str | Path) -> Dict[str, Any]:
    """Prove an export is complete and readable on its own. Integrity only: it does not prove
    who made the file, so a bundle is never imported as approved knowledge."""
    bundle = json.loads(Path(path).expanduser().read_text(encoding="utf-8"))
    if (not isinstance(bundle, dict) or bundle.get("format") != BUNDLE_FORMAT
            or bundle.get("format_version") != 1):
        raise ValidationError("not a supported SANA Kernel knowledge export")
    try:
        content = bundle["content"]
        problems = verify_history(content["records"], content["versions"], content["audit_events"])
        for row in content["records"]:
            KnowledgeRecord.from_dict(json.loads(row["payload"]))
        if _content_digest(content) != bundle["content_sha256"]:
            problems.append("bundle content does not match its SHA-256 digest")
    except (KeyError, TypeError, AttributeError) as exc:
        raise ValidationError("the export is malformed") from exc
    return {"status": "VALID" if not problems else "INVALID", "problems": problems,
            "records": len(content["records"]), "versions": len(content["versions"]),
            "audit_events": len(content["audit_events"])}
