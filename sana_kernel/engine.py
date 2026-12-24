from __future__ import annotations

from datetime import datetime, timezone
import re
from typing import Any, Dict, List, Optional

from .models import KnowledgeRecord, ValidationError, utc_now
from .store import SQLiteStore


class KnowledgeEngine:
    """Evidence-traceable knowledge registry and retrieval; not a diagnostic engine."""

    def __init__(self, store: SQLiteStore):
        self.store = store

    def ingest(self, raw: Dict[str, Any]) -> KnowledgeRecord:
        record = KnowledgeRecord.from_dict(raw)
        self.store.put(record)
        return record

    def get(self, record_id: str) -> KnowledgeRecord:
        record = self.store.get(record_id)
        if record is None:
            raise ValidationError(f"record not found: {record_id}")
        return record

    def transition(self, record_id: str, target: str, actor: str, note: str,
                   reviewer: Optional[str] = None, approval_authority: Optional[str] = None,
                   clinical_approval_ref: Optional[str] = None) -> KnowledgeRecord:
        if not actor.strip() or not note.strip():
            raise ValidationError("transition requires non-empty actor and note")
        record = self.get(record_id)
        record.can_transition(target)
        previous = record.status
        record.status = target
        record.updated_at = utc_now()
        if target in {"EVIDENCE_REVIEWED", "APPROVED_REFERENCE", "CLINICALLY_APPROVED"}:
            if reviewer:
                record.reviewer = reviewer
            if not record.reviewed_at:
                record.reviewed_at = utc_now()
        if target in {"APPROVED_REFERENCE", "CLINICALLY_APPROVED"}:
            record.approval_authority = approval_authority
        if target == "CLINICALLY_APPROVED":
            record.clinical_approval_ref = clinical_approval_ref
        record.change_history.append({
            "from": previous, "to": target, "actor": actor,
            "at": record.updated_at, "note": note,
        })
        record.validate()
        self.store.replace(record)
        return record

    def search(self, query: str, *, domain: Optional[str] = None,
               age_group: Optional[str] = None, modality: Optional[str] = None,
               statuses: Optional[List[str]] = None, include_unapproved: bool = False,
               limit: int = 20) -> List[Dict[str, Any]]:
        if limit < 1 or limit > 100:
            raise ValidationError("limit must be between 1 and 100")
        terms = {t for t in re.findall(r"[\w-]+", query.lower()) if len(t) > 1}
        allowed = set(statuses or (["APPROVED_REFERENCE", "CLINICALLY_APPROVED"] if not include_unapproved else []))
        if not include_unapproved and allowed - {"APPROVED_REFERENCE", "CLINICALLY_APPROVED"}:
            raise ValidationError("unapproved statuses require include_unapproved=True")
        results = []
        for record in self.store.list():
            if allowed and record.status not in allowed:
                continue
            if not include_unapproved and not statuses and record.status not in {"APPROVED_REFERENCE", "CLINICALLY_APPROVED"}:
                continue
            if domain and record.domain != domain:
                continue
            if age_group and age_group not in record.age_groups:
                continue
            if modality and modality.lower() not in {m.lower() for m in record.modalities}:
                continue
            haystack = " ".join([
                record.title, record.summary, record.domain, record.record_type,
                " ".join(record.modalities), " ".join(record.indications),
                " ".join(record.age_groups),
                " ".join(str(c.get("text", "")) for c in record.claims),
            ]).lower()
            score = sum(1 for term in terms if term in haystack)
            if terms and score == 0:
                continue
            results.append({
                "id": record.id, "title": record.title, "record_type": record.record_type,
                "domain": record.domain, "status": record.status,
                "age_groups": record.age_groups, "modalities": record.modalities,
                "certainty": record.certainty, "score": score,
                "review_due": record.review_due,
                "review_overdue": bool(record.review_due and record.review_due < datetime.now(timezone.utc).date().isoformat()),
                "summary": record.summary, "sources": record.sources,
                "limitations": record.limitations,
                "notice": "Knowledge retrieval only; not patient-specific advice or a diagnostic recommendation.",
            })
        results.sort(key=lambda item: (-item["score"], item["id"]))
        return results[:max(1, min(limit, 100))]
