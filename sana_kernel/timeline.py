"""Disease history timelines: how practice got here, one verified milestone at a time.

A timeline bundle holds HISTORY_MILESTONE and TREND_NOTE knowledge records for one disease,
plus links to the documents current practice rests on. It has two views of the same records:
a short "key milestones" view for residents and the full timeline for specialists. The
timeline itself never recommends anything; current practice is only linked.
"""
from __future__ import annotations

import json
from pathlib import Path
import re
from typing import Any, Dict, List, Optional, Union

from .models import KnowledgeRecord, ValidationError, _bilingual, _valid_date

SCHEMA = "sana-timeline/1"
MAX_KEY_MILESTONES = 7
VIEWS = ("resident", "specialist")
LANGS = ("en", "vi", "both")
PILOT_DIR = Path(__file__).with_name("timelines")
PILOT = PILOT_DIR / "peds-mediastinal-tumour.json"

_LABELS = {
    "resident": {"en": "Key milestones", "vi": "Mốc chính"},
    "specialist": {"en": "Full timeline", "vi": "Trục thời gian đầy đủ"},
    "trends": {"en": "Trends", "vi": "Xu hướng"},
    "current": {"en": "Current practice (links only)", "vi": "Thực hành hiện tại (chỉ liên kết)"},
    "gaps": {"en": "Gaps", "vi": "Khoảng trống"},
    "unverified": {"en": "Unverified", "vi": "Chưa kiểm chứng"},
    "replaced_by": {"en": "replaced by", "vi": "đã thay bởi"},
    "review_due": {"en": "review due", "vi": "rà soát lại"},
    "as_of": {"en": "as of", "vi": "tính đến"},
    "no_advice": {"en": "This timeline explains how practice got here. It gives no recommendation.",
                  "vi": "Trục thời gian này giải thích vì sao thực hành ngày nay như vậy. Nó không đưa ra khuyến cáo."},
}


class TimelineBundle:
    """A validated timeline for one disease."""

    def __init__(self, raw: Dict[str, Any]):
        self.raw = raw
        self.problems: List[str] = []
        self.records: List[KnowledgeRecord] = []
        self._validate()
        if self.problems:
            raise ValidationError("timeline bundle: " + "; ".join(self.problems))

    @property
    def disease_id(self) -> str:
        return self.raw["disease_id"]

    @property
    def milestones(self) -> List[KnowledgeRecord]:
        found = [r for r in self.records if r.record_type == "HISTORY_MILESTONE"]
        return sorted(found, key=lambda r: (r.timeline["event_date"], r.id))

    @property
    def trends(self) -> List[KnowledgeRecord]:
        return sorted((r for r in self.records if r.record_type == "TREND_NOTE"), key=lambda r: r.id)

    def _validate(self) -> None:
        raw, need = self.raw, self.problems.append
        if not isinstance(raw, dict):
            raise ValidationError("timeline bundle must be a JSON object")
        unknown = set(raw) - {"schema", "disease_id", "title", "scope", "prepared_at", "current_practice", "gaps", "records"}
        if unknown:
            need(f"unknown fields: {', '.join(sorted(unknown))}")
        if raw.get("schema") != SCHEMA:
            need(f"schema must be {SCHEMA}")
        if not isinstance(raw.get("disease_id"), str) or not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", raw["disease_id"]):
            need("disease_id must be a lowercase slug")
        for name in ("title", "scope"):
            if not _bilingual(raw.get(name)):
                need(f"{name} needs non-empty en and vi text")
        if not _valid_date(raw.get("prepared_at")):
            need("prepared_at must be YYYY-MM-DD")
        gaps = raw.get("gaps", [])
        if not isinstance(gaps, list) or not all(_bilingual(g) for g in gaps):
            need("gaps must be bilingual notes")
        self._validate_current_practice(raw.get("current_practice", []))
        records = raw.get("records")
        if not isinstance(records, list) or not records:
            need("records must be a non-empty array")
            return
        seen = set()
        for item in records:
            try:
                record = KnowledgeRecord.from_dict(item)
            except ValidationError as exc:
                rid = item.get("id") if isinstance(item, dict) else None
                need(f"{rid or 'record'}: {exc}")
                continue
            if record.timeline is None:
                need(f"{record.id}: only HISTORY_MILESTONE and TREND_NOTE records belong in a timeline")
                continue
            if record.id in seen:
                need(f"{record.id}: duplicate record id")
                continue
            if record.timeline["disease_id"] != raw.get("disease_id"):
                need(f"{record.id}: timeline.disease_id does not match the bundle")
            seen.add(record.id)
            self.records.append(record)
        if not self.problems:
            self._validate_links()

    def _validate_current_practice(self, groups: Any) -> None:
        need = self.problems.append
        if not isinstance(groups, list):
            need("current_practice must be an array")
            return
        for group in groups:
            if not isinstance(group, dict) or not _bilingual(group.get("topic")) or not isinstance(group.get("links"), list) or not group["links"]:
                need("each current_practice entry needs a bilingual topic and links")
                continue
            for link in group["links"]:
                ok = isinstance(link, dict) and isinstance(link.get("title"), str) and link["title"].strip()
                doi, pmid = (link.get("doi"), link.get("pmid")) if isinstance(link, dict) else (None, None)
                ok = ok and bool(doi or pmid)
                ok = ok and (not doi or re.fullmatch(r"10\.\d{4,9}/\S+", str(doi)))
                ok = ok and (not pmid or re.fullmatch(r"[1-9]\d{0,8}", str(pmid)))
                if not ok:
                    need(f"current_practice link needs a title and a valid DOI or PMID: {link!r:.80}")

    def _validate_links(self) -> None:
        need = self.problems.append
        milestones = {r.id: r for r in self.milestones}
        keys = [r for r in milestones.values() if r.timeline["key_milestone"]]
        if not milestones:
            need("a timeline needs at least one HISTORY_MILESTONE")
        elif not 1 <= len(keys) <= MAX_KEY_MILESTONES:
            need(f"the key-milestone view must hold 1 to {MAX_KEY_MILESTONES} milestones, not {len(keys)}")
        for record in milestones.values():
            for target_id in record.timeline.get("replaced_by", []):
                target = milestones.get(target_id)
                if target is None:
                    need(f"{record.id}: replaced_by names {target_id}, which is not in this timeline")
                elif target.timeline["event_date"][:4] < record.timeline["event_date"][:4]:
                    need(f"{record.id}: replaced by {target_id}, which is dated earlier")
                elif target.timeline["milestone_status"] == "replaced" and record.id in _replacements(target_id, milestones):
                    need(f"{record.id}: replacement chain loops back to itself")


def _replacements(start: str, milestones: Dict[str, KnowledgeRecord]) -> set:
    seen, todo = set(), [start]
    while todo:
        current = milestones.get(todo.pop())
        if current is None:
            continue
        for nxt in current.timeline.get("replaced_by", []):
            if nxt not in seen:
                seen.add(nxt)
                todo.append(nxt)
    return seen


def load_bundle(path: Optional[Union[str, Path]] = None) -> TimelineBundle:
    """Load and validate a timeline bundle; without a path, the packaged pilot."""
    target = Path(path) if path else PILOT
    return TimelineBundle(json.loads(target.read_text(encoding="utf-8")))


def _source_refs(record: KnowledgeRecord) -> List[Dict[str, Any]]:
    keep = ("id", "first_author", "year", "journal", "pmid", "doi", "title")
    return [{k: s[k] for k in keep if s.get(k)} for s in record.sources]


def _milestone_entry(record: KnowledgeRecord, full: bool) -> Dict[str, Any]:
    t = record.timeline
    entry = {
        "id": record.id, "title": record.title, "event_date": t["event_date"],
        "date_precision": t["date_precision"], "milestone_type": t["milestone_type"], "entity": t["entity"],
        "what_changed": t["what_changed"], "milestone_status": t["milestone_status"],
        "replaced_by": t.get("replaced_by", []), "sources": _source_refs(record),
    }
    if full:
        entry.update({
            "people_as_listed": t["people_as_listed"], "evidence_design": t["evidence_design"],
            "evidence_population": record.evidence_population, "pediatric_appraisal": record.pediatric_appraisal,
            "key_milestone": t["key_milestone"], "imaging_thread": t["imaging_thread"],
            "limitations": record.limitations, "verification": t["verification"],
            "governance_status": record.status,
        })
    return entry


def build_view(bundle: TimelineBundle, view: str = "resident") -> Dict[str, Any]:
    """The resident view keeps the key milestones; the specialist view keeps everything."""
    if view not in VIEWS:
        raise ValidationError(f"view must be one of: {', '.join(VIEWS)}")
    full = view == "specialist"
    milestones = bundle.milestones if full else [r for r in bundle.milestones if r.timeline["key_milestone"]]
    result = {
        "disease_id": bundle.disease_id, "view": view, "title": bundle.raw["title"],
        "scope": bundle.raw["scope"], "prepared_at": bundle.raw["prepared_at"],
        "notice": _LABELS["no_advice"],
        "milestones": [_milestone_entry(r, full) for r in milestones],
    }
    if full:
        result["trends"] = [{
            "id": r.id, "title": r.title, "statement": r.timeline["statement"], "as_of": r.timeline["as_of"],
            "review_due": r.review_due, "sources": _source_refs(r),
        } for r in bundle.trends]
        result["current_practice"] = bundle.raw.get("current_practice", [])
        result["gaps"] = bundle.raw.get("gaps", [])
    return result


def _text(pair: Dict[str, str], lang: str) -> str:
    return f"{pair['en']} / {pair['vi']}" if lang == "both" else pair[lang]


def _cite(ref: Dict[str, Any]) -> str:
    parts = [f"{ref.get('first_author', '')} {ref.get('year', '')}".strip()]
    if ref.get("pmid"):
        parts.append(f"PMID {ref['pmid']}")
    if ref.get("doi"):
        parts.append(f"https://doi.org/{ref['doi']}")
    return ", ".join(p for p in parts if p)


def render_markdown(view: Dict[str, Any], lang: str = "both") -> str:
    """Plain markdown of a view, in English, Vietnamese or both."""
    if lang not in LANGS:
        raise ValidationError(f"lang must be one of: {', '.join(LANGS)}")
    langs = ("en", "vi") if lang == "both" else (lang,)
    lines = [f"# {_text(view['title'], lang)}: {_text(_LABELS[view['view']], lang)}", ""]
    for code in langs:
        lines.append(f"_{view['notice'][code]}_")
    lines.append("")
    for m in view["milestones"]:
        status = m["milestone_status"]
        if m["replaced_by"]:
            status += f" ({_text(_LABELS['replaced_by'], lang)} {', '.join(m['replaced_by'])})"
        lines.append(f"## {m['event_date']} · {m['title']}")
        lines.append(f"`{m['id']}` · {m['milestone_type']} · {m['entity']} · {status}")
        for code in langs:
            lines.append(f"- **{code.upper()}:** {m['what_changed'][code]}")
        if "people_as_listed" in m:
            lines.append(f"- {', '.join(m['people_as_listed'])} · {m['evidence_design']} · {m['evidence_population']}")
        for ref in m["sources"]:
            lines.append(f"- {_cite(ref)}")
        for note in m.get("verification", {}).get("unverified", []):
            lines.append(f"- {_text(_LABELS['unverified'], lang)}: {note}")
        lines.append("")
    if view["view"] == "specialist":
        lines += [f"## {_text(_LABELS['trends'], lang)}", ""]
        for t in view["trends"]:
            lines.append(f"- **{t['title']}** ({_text(_LABELS['as_of'], lang)} {t['as_of']}, "
                         f"{_text(_LABELS['review_due'], lang)} {t['review_due']})")
            for code in langs:
                lines.append(f"    - **{code.upper()}:** {t['statement'][code]}")
            for ref in t["sources"]:
                lines.append(f"    - {_cite(ref)}")
        lines += ["", f"## {_text(_LABELS['current'], lang)}", ""]
        for group in view["current_practice"]:
            lines.append(f"- **{_text(group['topic'], lang)}**")
            for link in group["links"]:
                lines.append(f"    - {link['title']} ({_cite(link)})")
        lines += ["", f"## {_text(_LABELS['gaps'], lang)}", ""]
        for gap in view["gaps"]:
            lines.append(f"- {_text(gap, lang)}")
    return "\n".join(lines).rstrip() + "\n"
