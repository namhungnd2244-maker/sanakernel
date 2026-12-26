"""Disease history timelines: how practice got here, one verified milestone at a time.

A timeline bundle holds HISTORY_MILESTONE and TREND_NOTE knowledge records for one disease,
plus links to the documents current practice rests on. It has two views of the same records:
a short "key milestones" view for residents and the full timeline for specialists. The
timeline itself never recommends anything; current practice is only linked.
"""
from __future__ import annotations

import copy
import json
from pathlib import Path
import re
from datetime import date, datetime, timezone
from typing import Any, Dict, List, Optional, Union

from .advice import advice_in
from .models import KnowledgeRecord, ValidationError, _bilingual, _valid_date
from .timeline_vi import VI_STATUS, load_translations

SCHEMA = "sana-timeline/1"
MAX_KEY_MILESTONES = 7  # in the view of one tumour type
MAX_KEY_TOTAL = 10  # in the whole resident view
# Without a declared vocabulary, these groups are shown with every tumour type.
CROSS_CUTTING_ENTITIES = {"all mediastinal", "anterior mediastinal mass"}
VIEWS = ("resident", "specialist")
LANGS = ("en", "vi", "both")
PILOT_DIR = Path(__file__).with_name("timelines")
PILOT = PILOT_DIR / "peds-mediastinal-tumour.json"
IMPORT_KEYS = {"from", "id", "entity", "key_milestone"}
# Carried by most records as a standing reminder; the notice at the top of a view says the same.
STANDING_LIMITATION = "Historical milestone: describes what changed, not what to do today."
_SLUG = r"[a-z0-9]+(-[a-z0-9]+)*"

_LABELS = {
    "resident": {"en": "Key milestones", "vi": "Mốc chính"},
    "specialist": {"en": "Full timeline", "vi": "Trục thời gian đầy đủ"},
    "trends": {"en": "Trends", "vi": "Xu hướng"},
    "current": {"en": "Current practice (links only)", "vi": "Thực hành hiện tại (chỉ liên kết)"},
    "gaps": {"en": "Gaps", "vi": "Khoảng trống"},
    "unverified": {"en": "Unverified", "vi": "Chưa kiểm chứng"},
    "replaced_by": {"en": "replaced by", "vi": "đã thay bởi"},
    "review_due": {"en": "review due", "vi": "rà soát lại"},
    "as_of": {"en": "checked as of", "vi": "kiểm tra tính đến"},
    "published": {"en": "source published", "vi": "nguồn xuất bản"},
    "certainty": {"en": "certainty", "vi": "độ chắc chắn"},
    "status_note": {"en": "Since then", "vi": "Về sau"},
    "local_caveat": {"en": "In this timeline", "vi": "Trong trục này"},
    "legend": {"en": "What the status words mean", "vi": "Ý nghĩa các trạng thái"},
    "draft": {"en": "draft", "vi": "bản nháp"},
    "ai": {"en": "AI-assisted", "vi": "có AI hỗ trợ"},
    "overdue": {"en": "review overdue", "vi": "quá hạn rà soát"},
    "population": {"en": "Evidence from {pop} populations, not children alone", "vi": "Bằng chứng từ quần thể {pop}, không riêng trẻ em"},
    "pop_mixed": {"en": "mixed", "vi": "hỗn hợp"},
    "pop_adult": {"en": "adult", "vi": "người lớn"},
    "population_unknown": {"en": "Population behind this evidence not assessed",
                           "vi": "Chưa đánh giá quần thể của bằng chứng này"},
    "limitations": {"en": "Limitations", "vi": "Hạn chế"},
    "correction": {"en": "correction", "vi": "đính chính"},
    "imported": {"en": "shared with", "vi": "dùng chung với"},
    "english_title": {"en": "English title", "vi": "Tiêu đề gốc tiếng Anh"},
    "untranslated": {"en": "not translated yet", "vi": "chưa dịch"},
    "translation": {"en": ("The Vietnamese text is an AI draft translation that nobody has reviewed. "
                           "Where the two differ, the English text is the original."),
                    "vi": ("Phần tiếng Việt là bản dịch nháp do AI làm, chưa có người duyệt. "
                           "Nếu hai bản khác nhau, bản tiếng Anh là bản gốc.")},
    "no_advice": {"en": "This timeline explains how practice got here. It gives no recommendation.",
                  "vi": "Trục thời gian này giải thích vì sao thực hành ngày nay như vậy. Nó không đưa ra khuyến cáo."},
}

# What each historical status is called and what it claims. "current" is the easiest to misread,
# so every view spells it out.
STATUS_LABELS = {
    "current": {"en": "not replaced in this timeline", "vi": "chưa có mốc thay thế trong trục này"},
    "replaced": {"en": "replaced", "vi": "đã được thay thế"},
    "historical": {"en": "historical step", "vi": "mốc lịch sử"},
    "abandoned": {"en": "abandoned", "vi": "đã bỏ"},
    "emerging": {"en": "emerging", "vi": "mới nổi"},
}
STATUS_MEANINGS = {
    "current": {"en": "no later milestone here replaces it; this does not say it is valid practice today",
                "vi": "không có mốc nào sau đó trong trục này thay thế; không có nghĩa đây là thực hành đúng ngày nay"},
    "replaced": {"en": "a later milestone in this timeline, named beside it, took its place",
                 "vi": "một mốc sau trong trục này, ghi ngay bên cạnh, đã thay thế"},
    "historical": {"en": "later work moved on from it, as its note says",
                   "vi": "các công trình sau đã đi tiếp, xem ghi chú đi kèm"},
    "abandoned": {"en": "given up without a replacement", "vi": "đã bỏ mà không có mốc thay thế"},
    "emerging": {"en": "early evidence, not established", "vi": "bằng chứng ban đầu, chưa được khẳng định"},
}
_WORDS_VI = {
    # milestone types
    "classification": "phân loại", "imaging_method": "phương pháp hình ảnh", "discovery": "phát hiện",
    "treatment_trial": "nghiên cứu điều trị", "safety": "an toàn", "guideline": "hướng dẫn",
    # evidence designs
    "rct": "thử nghiệm ngẫu nhiên có đối chứng", "non_randomised_trial": "thử nghiệm không ngẫu nhiên",
    "cohort": "nghiên cứu đoàn hệ", "case_series": "loạt ca", "laboratory": "nghiên cứu phòng thí nghiệm",
    "consensus": "đồng thuận", "technical_report": "báo cáo kỹ thuật", "workshop_report": "báo cáo hội thảo",
    "editorial": "bài xã luận", "review": "tổng quan",
    # populations
    "pediatric": "trẻ em", "adult": "người lớn", "mixed": "hỗn hợp", "not_applicable": "không áp dụng",
    # certainty
    "high": "cao", "moderate": "trung bình", "low": "thấp", "very_low": "rất thấp", "not_assessed": "chưa đánh giá",
}


def _word(value: str, lang: str) -> str:
    """A vocabulary word (type, design, population, certainty) in the reader's language."""
    english = value.replace("_", " ")
    vietnamese = _WORDS_VI.get(value, english)
    return {"en": english, "vi": vietnamese}.get(lang, f"{english} / {vietnamese}")


def vocabulary(view: Dict[str, Any]) -> Dict[str, Dict[str, str]]:
    """The coded words that a view uses, in both languages, for a page that draws it."""
    fields = ("milestone_type", "evidence_design", "evidence_population", "certainty")
    used = {entry[name] for entry in view["milestones"] + view.get("trends", []) for name in fields if entry.get(name)}
    return {value: {"en": _word(value, "en"), "vi": _word(value, "vi")} for value in sorted(used)}


class TimelineBundle:
    """A validated timeline for one disease."""

    def __init__(self, raw: Dict[str, Any], base_dir: Optional[Union[str, Path]] = None):
        self.raw = raw
        self.base_dir = Path(base_dir) if base_dir else PILOT_DIR
        self.problems: List[str] = []
        self.records: List[KnowledgeRecord] = []
        # Records shared from another timeline, by id: which timeline they come from.
        self.imported: Dict[str, str] = {}
        # Vietnamese for the English-only texts, and for the names of shared groups.
        self.vi_texts: Dict[str, str] = {}
        self.vi_groups: Dict[str, str] = {}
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
    def shared(self) -> Dict[str, List[str]]:
        """Groups shown with several tumour types, and with which ones."""
        declared = self.raw.get("shared_entities")
        if declared is not None:
            return declared
        return {name: self._found_types() for name in CROSS_CUTTING_ENTITIES}

    def _found_types(self) -> List[str]:
        found = {r.timeline["entity"] for r in self.records if r.timeline.get("entity")}
        return sorted(found - CROSS_CUTTING_ENTITIES)

    @property
    def entities(self) -> List[str]:
        """Tumour types in this timeline, without the shared groups."""
        declared = self.raw.get("entities")
        return sorted(declared) if declared is not None else self._found_types()

    def matches(self, entity: Optional[str], wanted: Optional[str]) -> bool:
        """Does a record belong in a view filtered to one tumour type? No filter shows everything."""
        if not wanted or not entity or entity == wanted:
            return True
        return wanted in self.shared.get(entity, [])

    @property
    def trends(self) -> List[KnowledgeRecord]:
        return sorted((r for r in self.records if r.record_type == "TREND_NOTE"), key=lambda r: r.id)

    def _validate(self) -> None:
        raw, need = self.raw, self.problems.append
        if not isinstance(raw, dict):
            raise ValidationError("timeline bundle must be a JSON object")
        unknown = set(raw) - {"schema", "disease_id", "title", "scope", "prepared_at", "current_practice", "gaps",
                              "records", "entities", "shared_entities", "imports", "local_caveats"}
        if unknown:
            need(f"unknown fields: {', '.join(sorted(unknown))}")
        if raw.get("schema") != SCHEMA:
            need(f"schema must be {SCHEMA}")
        if not isinstance(raw.get("disease_id"), str) or not re.fullmatch(_SLUG, raw["disease_id"]):
            need("disease_id must be a lowercase slug")
        for name in ("title", "scope"):
            if not _bilingual(raw.get(name)):
                need(f"{name} needs non-empty en and vi text")
        if not _valid_date(raw.get("prepared_at")):
            need("prepared_at must be YYYY-MM-DD")
        gaps = raw.get("gaps", [])
        if not isinstance(gaps, list) or not all(_bilingual(g) for g in gaps):
            need("gaps must be bilingual notes")
        else:
            for gap in gaps:
                self._refuse_advice("gaps", gap)
        for name in ("title", "scope"):
            if _bilingual(raw.get(name)):
                self._refuse_advice(name, raw[name])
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
        self._resolve_imports(seen)
        self._validate_vocabulary()
        self._validate_local_caveats()
        if not self.problems:
            self._validate_links()
            self._load_vietnamese()

    def _load_vietnamese(self) -> None:
        """Translations are optional: a text without one is shown in English and says so."""
        for disease in dict.fromkeys((*self.imported.values(), self.disease_id)):
            for folder in dict.fromkeys((self.base_dir, PILOT_DIR)):
                path = folder / "vi" / f"{disease}.json"
                if path.is_file():
                    texts, groups, problems = load_translations(path, disease)
                    self.vi_texts.update(texts)
                    self.vi_groups.update(groups)
                    self.problems += problems
                    break

    def entity_label(self, entity: Optional[str]) -> Dict[str, Optional[str]]:
        """A tumour type or shared group as shown to readers; vi is None when there is no translation."""
        label = (self.raw.get("entities") or {}).get(entity)
        return label or {"en": entity, "vi": self.vi_groups.get(entity)}

    def vietnamese(self, record: KnowledgeRecord, limitations: List[str], titles: List[str]) -> Dict[str, Any]:
        """The record's English-only texts in Vietnamese, None where not translated yet."""
        find = self.vi_texts.get
        return {
            "title": find(record.title),
            "limitations": [find(x) for x in limitations],
            "unverified": [find(x) for x in record.timeline["verification"].get("unverified", [])],
            "pediatric_appraisal": find((record.pediatric_appraisal or "").strip()),
            "replaced_by": [find(x) for x in titles],
        }

    def _refuse_advice(self, name: str, pair: Dict[str, str]) -> None:
        for text in pair.values():
            words = advice_in(text)
            if words:
                self.problems.append(f"{name} reads as advice ({words!r}); link current practice instead")

    def _validate_local_caveats(self) -> None:
        """Caveats that hold only in this timeline, such as "not specific to this organ".

        They are kept in the bundle, not in the record, so they never travel with a shared record.
        """
        need, caveats = self.problems.append, self.raw.get("local_caveats", {})
        if not isinstance(caveats, dict):
            need("local_caveats must map record ids to bilingual notes")
            return
        known = {r.id for r in self.records}
        for rid, note in caveats.items():
            if rid not in known:
                need(f"local_caveats names {rid}, which is not in this timeline")
            if not _bilingual(note):
                need(f"local_caveats {rid}: needs non-empty en and vi text")
            else:
                self._refuse_advice(f"local_caveats {rid}", note)

    def _resolve_imports(self, seen: set) -> None:
        """Share a record with another timeline instead of copying it.

        The record is read from the other packaged timeline at load time, so a correction made
        there reaches both. The tumour type it is shown under can be set, and whether a milestone
        is key must be said here: that choice belongs to each timeline, so changing it at the
        source never changes this resident view. Content, sources and verification stay the source's.
        """
        need, imports = self.problems.append, self.raw.get("imports", [])
        if not isinstance(imports, list):
            need("imports must be an array")
            return
        sources: Dict[str, Optional[TimelineBundle]] = {}
        for item in imports:
            if not isinstance(item, dict) or not isinstance(item.get("from"), str) or not isinstance(item.get("id"), str):
                need(f"each import needs 'from' (a timeline) and 'id' (a record): {item!r:.80}")
                continue
            unknown = set(item) - IMPORT_KEYS
            if unknown:
                need(f"import {item['id']}: unknown fields: {', '.join(sorted(unknown))}")
                continue
            origin, rid = item["from"], item["id"]
            if "key_milestone" in item and not isinstance(item["key_milestone"], bool):
                need(f"import {rid}: key_milestone must be true or false")
                continue
            if "entity" in item and (not isinstance(item["entity"], str) or not item["entity"].strip()):
                need(f"import {rid}: entity must be a non-empty string")
                continue
            if origin not in sources:
                sources[origin] = self._load_import_source(origin)
            source = sources[origin]
            if source is None:
                continue
            found = next((r for r in source.raw["records"] if r.get("id") == rid), None)
            if found is None:
                need(f"import {rid}: not found in timeline {origin}")
                continue
            if rid in seen:
                need(f"import {rid}: duplicate record id")
                continue
            data = copy.deepcopy(found)
            if "entity" in item:
                data["timeline"]["entity"] = item["entity"]
            if "key_milestone" in item:
                if data["record_type"] != "HISTORY_MILESTONE":
                    need(f"import {rid}: only a milestone can be a key milestone")
                    continue
                data["timeline"]["key_milestone"] = item["key_milestone"]
            elif data["record_type"] == "HISTORY_MILESTONE":
                need(f"import {rid}: say whether it is a key_milestone in this timeline")
                continue
            try:
                record = KnowledgeRecord.from_dict(data)
            except ValidationError as exc:
                need(f"import {rid}: {exc}")
                continue
            seen.add(rid)
            self.imported[rid] = origin
            self.records.append(record)

    def _load_import_source(self, origin: str) -> Optional["TimelineBundle"]:
        need = self.problems.append
        if not re.fullmatch(_SLUG, origin):
            need(f"import source {origin!r} must be a timeline's disease_id")
            return None
        if origin == self.raw.get("disease_id"):
            need("a timeline cannot import from itself")
            return None
        for folder in dict.fromkeys((self.base_dir, PILOT_DIR)):
            path = folder / f"{origin}.json"
            if path.is_file():
                break
        else:
            need(f"import source {origin} not found next to this timeline or among the packaged ones")
            return None
        raw = json.loads(path.read_text(encoding="utf-8-sig"))
        if isinstance(raw, dict) and raw.get("imports"):
            # One level only: no chains to follow and no loops between timelines.
            need(f"import source {origin} imports records itself; share from the timeline that owns them")
            return None
        try:
            source = TimelineBundle(raw, base_dir=path.parent)
        except ValidationError as exc:
            need(f"import source {origin} is not valid: {exc}")
            return None
        if source.disease_id != origin:
            need(f"import source {origin}: its disease_id is {source.disease_id}")
            return None
        return source

    def _validate_vocabulary(self) -> None:
        """A declared list of tumour types catches typos such as "germ-cell" for "germ cell"."""
        need, raw = self.problems.append, self.raw
        declared, shared = raw.get("entities"), raw.get("shared_entities")
        if declared is None and shared is None:
            return
        if not isinstance(declared, dict) or not declared or not all(_bilingual(v) for v in declared.values()):
            need("entities must map each tumour type to a bilingual label")
            return
        if not isinstance(shared, dict) or not all(
                isinstance(v, list) and v and all(isinstance(t, str) and t in declared for t in v) for v in shared.values()):
            need("shared_entities must map each shared group to declared tumour types")
            return
        if set(declared) & set(shared):
            need("a name cannot be both a tumour type and a shared group")
        known = set(declared) | set(shared)
        for record in self.records:
            entity = record.timeline.get("entity")
            if entity is not None and entity not in known:
                need(f"{record.id}: entity {entity!r} is not declared in entities or shared_entities")

    def _validate_current_practice(self, groups: Any) -> None:
        need = self.problems.append
        if not isinstance(groups, list):
            need("current_practice must be an array")
            return
        for group in groups:
            if not isinstance(group, dict) or not _bilingual(group.get("topic")) or not isinstance(group.get("links"), list) or not group["links"]:
                need("each current_practice entry needs a bilingual topic and links")
                continue
            self._refuse_advice("current_practice topic", group["topic"])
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
        elif not keys:
            need("the key-milestone view needs at least one milestone")
        # A resident reads one tumour type at a time: its own key milestones plus the
        # cross-cutting ones must stay short.
        for entity in self.entities or [""]:
            shown = [r for r in keys if self.matches(r.timeline["entity"], entity)]
            if len(shown) > MAX_KEY_MILESTONES:
                label = entity or "all"
                need(f"the key-milestone view for {label} must hold at most {MAX_KEY_MILESTONES} milestones, not {len(shown)}")
        if len(keys) > MAX_KEY_TOTAL:
            need(f"the resident view must hold at most {MAX_KEY_TOTAL} key milestones, not {len(keys)}")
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


def packaged_diseases() -> List[str]:
    """The timelines that ship with the package, by disease_id."""
    return sorted(p.stem for p in PILOT_DIR.glob("*.json"))


def load_bundle(path: Optional[Union[str, Path]] = None, disease: Optional[str] = None) -> TimelineBundle:
    """Load and validate a timeline bundle: a file, a packaged disease, or by default the pilot."""
    if path and disease:
        raise ValidationError("give a timeline file or a packaged disease, not both")
    if disease:
        if disease not in packaged_diseases():
            raise ValidationError(f"disease must be one of: {', '.join(packaged_diseases())}")
        target = PILOT_DIR / f"{disease}.json"
    else:
        target = Path(path) if path else PILOT
    return TimelineBundle(json.loads(target.read_text(encoding="utf-8-sig")), base_dir=target.parent)


def _source_refs(record: KnowledgeRecord) -> List[Dict[str, Any]]:
    keep = ("id", "first_author", "year", "journal", "pmid", "doi", "title", "correction")
    return [{k: s[k] for k in keep if s.get(k)} for s in record.sources]


def _population_caveat(record: KnowledgeRecord) -> Optional[Dict[str, Any]]:
    """Evidence that is not from children alone, or not assessed, is flagged in every view."""
    if record.evidence_population == "not_assessed":
        return {"label": _LABELS["population_unknown"], "appraisal": (record.pediatric_appraisal or "").strip() or None}
    if record.evidence_population not in {"adult", "mixed"}:
        return None
    pop = _LABELS["pop_" + record.evidence_population]
    return {"label": {code: _LABELS["population"][code].format(pop=pop[code]) for code in ("en", "vi")},
            "appraisal": (record.pediatric_appraisal or "").strip() or None}


def _milestone_entry(record: KnowledgeRecord, full: bool, titles: Dict[str, str],
                     imported_from: Optional[str] = None, local_caveat: Optional[Dict[str, str]] = None) -> Dict[str, Any]:
    t = record.timeline
    entry = {
        "id": record.id, "title": record.title, "event_date": t["event_date"],
        "date_precision": t["date_precision"], "milestone_type": t["milestone_type"], "entity": t["entity"],
        "what_changed": t["what_changed"], "milestone_status": t["milestone_status"],
        "milestone_status_label": STATUS_LABELS[t["milestone_status"]], "status_note": t.get("status_note"),
        "replaced_by": [{"id": rid, "title": titles.get(rid, "")} for rid in t.get("replaced_by", [])],
        "sources": _source_refs(record),
        # Provenance travels with every entry, in every view: a trainee view that drops it
        # would let draft, AI-assisted history read like settled guidance.
        "governance_status": record.status, "ai_assisted": record.ai_assisted,
        "evidence_population": record.evidence_population,
        # How strong the evidence is matters most to the reader who sees the least of it.
        "evidence_design": t["evidence_design"], "certainty": record.certainty,
        "limitations": [x for x in record.limitations if x != STANDING_LIMITATION],
        "local_caveat": local_caveat,
        "population_caveat": _population_caveat(record),
        "unverified": t["verification"].get("unverified", []),
        "imported_from": imported_from,
    }
    if full:
        entry.update({
            "people_as_listed": t["people_as_listed"],
            "pediatric_appraisal": record.pediatric_appraisal,
            "key_milestone": t["key_milestone"], "imaging_thread": t["imaging_thread"],
            "limitations": record.limitations, "verification": t["verification"],
        })
    return entry


def content_status(records: List[KnowledgeRecord]) -> Dict[str, Any]:
    """How much of what a view shows is still unreviewed, so the view can say so up front."""
    counts: Dict[str, int] = {}
    for record in records:
        counts[record.status] = counts.get(record.status, 0) + 1
    unofficial = sum(1 for r in records if not r.is_official)
    ai = sum(1 for r in records if r.ai_assisted)
    unverified = sum(1 for r in records if r.timeline["verification"].get("unverified"))
    status = {"records": len(records), "by_status": counts, "not_approved": unofficial,
              "ai_assisted": ai, "with_unverified_notes": unverified, "banner": None}
    if unofficial or ai or unverified:
        status["banner"] = {
            "en": (f"Not reviewed: {unofficial} of {len(records)} records are not approved, "
                   f"{ai} were drafted with AI help and {unverified} carry unverified notes. "
                   "Check each source before relying on it."),
            "vi": (f"Chưa duyệt: {unofficial} trên {len(records)} bản ghi chưa được phê duyệt, "
                   f"{ai} bản ghi soạn có AI hỗ trợ và {unverified} bản ghi có ghi chú chưa kiểm chứng. "
                   "Hãy kiểm tra từng nguồn trước khi dựa vào."),
        }
    return status


def build_view(bundle: TimelineBundle, view: str = "resident", today: Optional[date] = None,
               entity: Optional[str] = None) -> Dict[str, Any]:
    """The resident view keeps the key milestones; the specialist view keeps everything.

    With an entity (a tumour type), both views keep that type plus the cross-cutting milestones.
    """
    if view not in VIEWS:
        raise ValidationError(f"view must be one of: {', '.join(VIEWS)}")
    if entity and entity not in bundle.entities:
        raise ValidationError(f"entity must be one of: {', '.join(bundle.entities)}")
    today = today or datetime.now(timezone.utc).date()
    full = view == "specialist"
    milestones = [r for r in bundle.milestones if bundle.matches(r.timeline["entity"], entity)]
    if not full:
        milestones = [r for r in milestones if r.timeline["key_milestone"]]
    trends = [r for r in bundle.trends if bundle.matches(r.timeline.get("entity"), entity)] if full else []
    titles = {r.id: r.title for r in bundle.milestones}
    local = bundle.raw.get("local_caveats", {})
    shown = {r.timeline["milestone_status"] for r in milestones}
    result = {
        "disease_id": bundle.disease_id, "view": view, "entity": entity, "title": bundle.raw["title"],
        "scope": bundle.raw["scope"], "prepared_at": bundle.raw["prepared_at"],
        "notice": _LABELS["no_advice"],
        "status_legend": {name: {"label": STATUS_LABELS[name], "meaning": STATUS_MEANINGS[name]}
                          for name in STATUS_LABELS if name in shown},
        "content_status": content_status(milestones + trends),
        "milestones": [_milestone_entry(r, full, titles, bundle.imported.get(r.id), local.get(r.id)) for r in milestones],
    }
    for entry, record in zip(result["milestones"], milestones):
        entry["entity_label"] = bundle.entity_label(entry["entity"])
        entry["vi"] = bundle.vietnamese(record, entry["limitations"], [r["title"] for r in entry["replaced_by"]])
    if full:
        result["trends"] = [{
            "id": r.id, "title": r.title, "entity": r.timeline.get("entity"),
            "statement": r.timeline["statement"], "as_of": r.timeline["as_of"],
            # as_of is when the source was checked; the finding itself is as old as the source.
            "source_years": sorted({s["year"] for s in r.sources if s.get("year")}),
            "certainty": r.certainty, "limitations": r.limitations,
            "unverified": r.timeline["verification"].get("unverified", []), "local_caveat": local.get(r.id),
            "review_due": r.review_due, "review_overdue": r.review_overdue(today),
            "governance_status": r.status, "ai_assisted": r.ai_assisted,
            "population_caveat": _population_caveat(r), "sources": _source_refs(r),
            "imported_from": bundle.imported.get(r.id),
            "vi": bundle.vietnamese(r, r.limitations, []),
        } for r in trends]
        result["current_practice"] = bundle.raw.get("current_practice", [])
        result["gaps"] = bundle.raw.get("gaps", [])
    result["entity_label"] = bundle.entity_label(entity) if entity else None
    result["translation"] = {"status": VI_STATUS, "notice": _LABELS["translation"], "untranslated": _untranslated(result)}
    return result


def _untranslated(view: Dict[str, Any]) -> int:
    """How many texts a Vietnamese reader will meet in English."""
    count = 0
    for entry in view["milestones"] + view.get("trends", []):
        vi, caveat = entry["vi"], entry["population_caveat"]
        shown = [vi["title"], *vi["limitations"], *vi["unverified"], *vi["replaced_by"]]
        if caveat and caveat["appraisal"]:
            shown.append(vi["pediatric_appraisal"])
        if "entity_label" in entry:
            shown.append(entry["entity_label"]["vi"])
        count += sum(1 for text in shown if text is None)
    return count


def _text(pair: Dict[str, str], lang: str) -> str:
    return f"{pair['en']} / {pair['vi']}" if lang == "both" else pair[lang]


def _translated(english: str, vietnamese: Optional[str], lang: str) -> str:
    """An English text and its translation; without one, the English stays and is marked in a Vietnamese view."""
    if lang == "en":
        return english
    if not vietnamese:
        return f"{english} ({_LABELS['untranslated']['vi']})"
    return vietnamese if lang == "vi" or vietnamese == english else f"{english} / {vietnamese}"


def _cite(ref: Dict[str, Any], lang: str = "en") -> str:
    parts = [f"{ref.get('first_author', '')} {ref.get('year', '')}".strip()]
    if ref.get("pmid"):
        parts.append(f"PMID {ref['pmid']}")
    if ref.get("doi"):
        parts.append(f"https://doi.org/{ref['doi']}")
    correction = ref.get("correction")
    if isinstance(correction, dict):
        fix = ", ".join(x for x in (f"PMID {correction['pmid']}" if correction.get("pmid") else "",
                                    f"https://doi.org/{correction['doi']}" if correction.get("doi") else "") if x)
        parts.append(f"{_text(_LABELS['correction'], lang)}: {fix}")
    return ", ".join(p for p in parts if p)


def _caveat(caveat: Dict[str, Any], vietnamese: Optional[str], lang: str) -> str:
    text = f"⚠ {_text(caveat['label'], lang)}"
    return text + (f": {_translated(caveat['appraisal'], vietnamese, lang)}" if caveat["appraisal"] else "")


def _provenance(entry: Dict[str, Any], lang: str) -> str:
    bits = [entry["governance_status"]]
    if entry["governance_status"] == "DRAFT" and lang != "en":
        bits[0] = f"DRAFT ({_LABELS['draft']['vi']})"
    if entry["ai_assisted"]:
        bits.append(_text(_LABELS["ai"], lang))
    return " · ".join(bits)


def render_markdown(view: Dict[str, Any], lang: str = "both") -> str:
    """Plain markdown of a view, in English, Vietnamese or both."""
    if lang not in LANGS:
        raise ValidationError(f"lang must be one of: {', '.join(LANGS)}")
    langs = ("en", "vi") if lang == "both" else (lang,)
    heading = f"# {_text(view['title'], lang)}: {_text(_LABELS[view['view']], lang)}"
    if view.get("entity"):
        heading += f" ({_translated(view['entity'], view['entity_label']['vi'], lang)})"
    lines = [heading, ""]
    banner = view["content_status"]["banner"]
    if banner:
        for code in langs:
            lines.append(f"> **{banner[code]}**")
        lines.append("")
    for code in langs:
        lines.append(f"_{view['notice'][code]}_")
    if lang != "en":
        lines.append("")
        for code in langs:
            lines.append(f"> {view['translation']['notice'][code]}")
    lines += ["", f"**{_text(_LABELS['legend'], lang)}**", ""]
    for item in view["status_legend"].values():
        for code in langs:
            lines.append(f"- _{item['label'][code]}_: {item['meaning'][code]}")
    lines.append("")
    for m in view["milestones"]:
        status = _text(m["milestone_status_label"], lang)
        if m["replaced_by"]:
            names = ", ".join(f"{_translated(r['title'], vi, lang)} ({r['id']})" if r["title"] else r["id"]
                              for r, vi in zip(m["replaced_by"], m["vi"]["replaced_by"]))
            status += f" ({_text(_LABELS['replaced_by'], lang)} {names})"
        lines.append(f"## {m['event_date']} · {_translated(m['title'], m['vi']['title'], lang)}")
        shared = f" · {_text(_LABELS['imported'], lang)} {m['imported_from']}" if m.get("imported_from") else ""
        lines.append(f"`{m['id']}` · {_word(m['milestone_type'], lang)} · {_translated(m['entity'], m['entity_label']['vi'], lang)} · {status} · {_provenance(m, lang)}{shared}")
        if lang == "vi" and m["vi"]["title"]:
            lines.append(f"- {_LABELS['english_title']['vi']}: {m['title']}")
        for code in langs:
            lines.append(f"- **{code.upper()}:** {m['what_changed'][code]}")
        if m["status_note"]:
            for code in langs:
                lines.append(f"- **{_LABELS['status_note'][code]}:** {m['status_note'][code]}")
        if m["local_caveat"]:
            for code in langs:
                lines.append(f"- {_LABELS['local_caveat'][code]}: {m['local_caveat'][code]}")
        if m["population_caveat"]:
            lines.append(f"- {_caveat(m['population_caveat'], m['vi']['pediatric_appraisal'], lang)}")
        if "people_as_listed" in m:
            lines.append(f"- {', '.join(m['people_as_listed'])}")
        lines.append(f"- {_word(m['evidence_design'], lang)} · {_word(m['evidence_population'], lang)} · "
                     f"{_text(_LABELS['certainty'], lang)}: {_word(m['certainty'], lang)}")
        for item, vi in zip(m["limitations"], m["vi"]["limitations"]):
            lines.append(f"- {_text(_LABELS['limitations'], lang)}: {_translated(item, vi, lang)}")
        for ref in m["sources"]:
            lines.append(f"- {_cite(ref, lang)}")
        for note, vi in zip(m["unverified"], m["vi"]["unverified"]):
            lines.append(f"- {_text(_LABELS['unverified'], lang)}: {_translated(note, vi, lang)}")
        lines.append("")
    if view["view"] == "specialist":
        lines += [f"## {_text(_LABELS['trends'], lang)}", ""]
        for t in view["trends"]:
            due = f"{_text(_LABELS['review_due'], lang)} {t['review_due']}"
            if t["review_overdue"]:
                due += f", **{_text(_LABELS['overdue'], lang)}**"
            years = ", ".join(str(y) for y in t["source_years"])
            published = f"{_text(_LABELS['published'], lang)} {years}, " if years else ""
            lines.append(f"- **{_translated(t['title'], t['vi']['title'], lang)}** ({published}{_text(_LABELS['as_of'], lang)} {t['as_of']}, {due}) · {_provenance(t, lang)}")
            if lang == "vi" and t["vi"]["title"]:
                lines.append(f"    - {_LABELS['english_title']['vi']}: {t['title']}")
            for code in langs:
                lines.append(f"    - **{code.upper()}:** {t['statement'][code]}")
            if t["local_caveat"]:
                for code in langs:
                    lines.append(f"    - {_LABELS['local_caveat'][code]}: {t['local_caveat'][code]}")
            if t["population_caveat"]:
                lines.append(f"    - {_caveat(t['population_caveat'], t['vi']['pediatric_appraisal'], lang)}")
            lines.append(f"    - {_text(_LABELS['certainty'], lang)}: {_word(t['certainty'], lang)}")
            for item, vi in zip(t["limitations"], t["vi"]["limitations"]):
                lines.append(f"    - {_text(_LABELS['limitations'], lang)}: {_translated(item, vi, lang)}")
            for ref in t["sources"]:
                lines.append(f"    - {_cite(ref, lang)}")
            for note, vi in zip(t["unverified"], t["vi"]["unverified"]):
                lines.append(f"    - {_text(_LABELS['unverified'], lang)}: {_translated(note, vi, lang)}")
        lines += ["", f"## {_text(_LABELS['current'], lang)}", ""]
        for group in view["current_practice"]:
            lines.append(f"- **{_text(group['topic'], lang)}**")
            for link in group["links"]:
                lines.append(f"    - {link['title']} ({_cite(link, lang)})")
        lines += ["", f"## {_text(_LABELS['gaps'], lang)}", ""]
        for gap in view["gaps"]:
            lines.append(f"- {_text(gap, lang)}")
    return "\n".join(lines).rstrip() + "\n"
