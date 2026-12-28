"""How the parts of the program fit together: one map with the report-template condition as its key.

web/links.js names, for each condition, the CME lessons, disease histories, normal measurements and
terms about the same disease, and the templates that its own differential diagnosis names. A CME lesson
written after the map names its condition itself, in "links". This module refuses a name that points to
nothing, and lists what is still missing for each condition:

    python -m sana_kernel.links            the counts
    python -m sana_kernel.links --write    also writes docs/links/GAPS.md
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
from typing import Any, Dict, Iterable, List, Set

from . import cme, reports, timeline

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"
GAPS = ROOT / "docs" / "links" / "GAPS.md"
KINDS = {"lessons": "lesson", "histories": "history", "normals": "normal measurement", "terms": "term", "looks": "template"}
UNCERTAIN = {"lesson": "lessons", "history": "histories", "normals": "normals", "looks": "looks"}


def read_map(path: Path) -> Dict[str, Any]:
    text = Path(path).read_text(encoding="utf-8")
    return json.loads(text.split("window.SANA_LINKS = ", 1)[1].rstrip().rstrip(";"))


def _script(path: Path, name: str) -> Any:
    text = Path(path).read_text(encoding="utf-8")
    return json.loads(text.split(f"window.{name} = ", 1)[1].strip().rstrip(";"))


class Known:
    """Everything a link may point to, read from the files that come with the program."""

    def __init__(self, web: Path = WEB):
        self.conditions = {one["id"]: one for one in reports.read_shipped(web / "report-data.js")["conditions"]}
        self.lessons = {one["id"]: one for one in cme.read_shipped(web / "cme-lessons.js")}
        self.histories: Dict[str, List[str]] = {}
        for name in timeline.packaged_diseases():
            bundle = timeline.load_bundle(disease=name)
            title = bundle.raw["title"]
            self.histories[name] = [title["en"], title["vi"]]
            for entity in bundle.entities if len(bundle.entities) > 1 else []:
                label = bundle.entity_label(entity)
                self.histories[f"{name}/{entity}"] = [f"{title['en']}: {label['en']}", f"{title['vi']}: {label['vi']}"]
        self.normals = {one["id"]: one for one in _script(web / "normals-data.js", "SANA_NORMALS")}
        self.terms = {english for _, english, _ in _script(web / "terms.js", "SANA_TERMS")["clinical"]["terms"]}
        self.variants = {f"{one['id']}/{variant['id']}" for one in self.conditions.values() for variant in one["variants"]}

    def has(self, kind: str, name: str) -> bool:
        return name in {"lessons": self.lessons, "histories": self.histories, "normals": self.normals, "terms": self.terms, "looks": self.conditions}[kind]


def _differential(condition: Dict[str, Any]) -> str:
    return " ".join(note["text"][0] for note in condition["notes"] if note["kind"] == "ddx")


def check_map(data: Dict[str, Any], known: Known) -> Dict[str, int]:
    """Counts the links, or raises on the first one that is wrong."""
    entries = data["conditions"]
    if set(entries) != set(known.conditions):
        raise ValueError(f"the map and the templates differ: {sorted(set(entries) ^ set(known.conditions))}")
    counts = {kind: 0 for kind in KINDS}
    for number, entry in entries.items():
        if set(entry) - set(KINDS) - {"search"} or not re.fullmatch(r"[a-z][a-z ]{2,50}", entry.get("search", "")):
            raise ValueError(f"{number}: an unknown field, or no search words")
        for kind in KINDS:
            names = [item[0] if kind == "looks" else item for item in entry.get(kind, [])]
            if len(set(names)) != len(names):
                raise ValueError(f"{number}: a {KINDS[kind]} is named twice")
            for name in names:
                if not known.has(kind, name) or (kind == "looks" and name == number):
                    raise ValueError(f"{number}: there is no {KINDS[kind]} {name}")
            counts[kind] += len(names)
        for name, words in entry.get("looks", []):
            if len(words) < 3 or words not in _differential(known.conditions[number]):
                raise ValueError(f"{number}: its differential diagnosis does not say “{words}”")
    used = {name for entry in entries.values() for name in entry.get("histories", [])}
    if data["histories"] != {name: known.histories[name] for name in used}:
        raise ValueError("the names of the histories are not those of the histories themselves")
    for item in data["uncertain"]:
        kind = UNCERTAIN[item["kind"]]
        if item["condition"] not in entries or not known.has(kind, item["to"]) or len(item["why"]) != 2 or not all(item["why"]):
            raise ValueError(f"an uncertain link of {item['condition']} points to nothing")
        entry = entries[item["condition"]]
        if item["to"] in [one[0] if kind == "looks" else one for one in entry.get(kind, [])]:
            raise ValueError(f"{item['condition']}: {item['to']} is both linked and uncertain")
    return counts


def check_lessons(lessons: Iterable[Dict[str, Any]], known: Known) -> int:
    """The "links" of the lessons themselves: every condition and every report they name must exist."""
    found = 0
    for lesson in lessons:
        links = lesson.get("links")
        if not links:
            continue
        found += 1
        number, compared, variants = links["condition"], links.get("compares", []), links.get("variants", [])
        for name in [number, *compared]:
            if name not in known.conditions:
                raise ValueError(f"{lesson['id']}: there is no template {name}")
        if number in compared or len(set(compared)) != len(compared) or len(set(variants)) != len(variants):
            raise ValueError(f"{lesson['id']}: compares its condition with itself, or names something twice")
        for name in variants:
            if name not in known.variants or name.split("/")[0] not in {number, *compared}:
                raise ValueError(f"{lesson['id']}: there is no report {name} in the conditions it teaches")
    return found


def missing(data: Dict[str, Any], known: Known) -> List[Dict[str, Any]]:
    """What each condition has and lacks. "own" is a lesson written for that condition."""
    own: Set[str] = {lesson["links"]["condition"] for lesson in known.lessons.values() if lesson.get("links")}
    told: Dict[str, Set[str]] = {}
    for number, entry in data["conditions"].items():
        for name, _ in entry.get("looks", []):
            told.setdefault(name, set()).add(number)
    rows = []
    for number, condition in known.conditions.items():
        entry = data["conditions"][number]
        rows.append({"id": number, "name": condition["name"], "region": condition["region"], "lesson": "own" if number in own else "related" if entry.get("lessons") else "",
                     "history": bool(entry.get("histories")), "normals": bool(entry.get("normals")), "terms": bool(entry.get("terms")), "quotes": sum(1 for note in condition["notes"] if note.get("quote")),
                     "looks": len({name for name, _ in entry.get("looks", [])} | told.get(number, set()))})
    return rows


def report(data: Dict[str, Any], known: Known) -> str:
    """The list for planning, in both languages."""
    rows, counts = missing(data, known), check_map(data, known)
    total = len(rows)
    have = lambda field: sum(1 for row in rows if row[field])
    mark = lambda value: "✓" if value else "–"
    linked = {name for entry in data["conditions"].values() for name in entry.get("lessons", [])}
    alone = [lesson for name, lesson in known.lessons.items() if name not in linked and not lesson.get("links")]
    lines = ["# What is linked and what is missing · Đã liên kết gì, còn thiếu gì", "",
             "Written by `python -m sana_kernel.links --write` from `web/links.js` and the files it points to. Do not edit by hand.", "",
             "Do `python -m sana_kernel.links --write` tạo từ `web/links.js` và các tệp liên quan. Không sửa tay.", "",
             "## Counts · Tổng số", "", "| | Conditions with it · Bệnh đã có | Without · Chưa có |", "|---|---|---|"]
    for field, name in (("lesson", "CME lesson · Bài CME"), ("history", "Disease history · Lịch sử bệnh"), ("normals", "Normal measurement · Số đo bình thường"), ("terms", "Term · Thuật ngữ"),
                        ("looks", "Look-alike template · Mẫu dễ nhầm"), ("quotes", "Quoted evidence in the template · Mẫu có trích dẫn")):
        lines.append(f"| {name} | {have(field)} | {total - have(field)} |")
    lines += ["", f"Lessons written for one condition: {sum(1 for row in rows if row['lesson'] == 'own')} of {total}. The map holds {counts['looks']} look-alike links, each with the words of the template that name it.", "",
              f"Bài soạn riêng cho từng bệnh: {sum(1 for row in rows if row['lesson'] == 'own')}/{total}. Bản đồ có {counts['looks']} liên kết bệnh dễ nhầm, mỗi liên kết kèm câu chữ của mẫu làm căn cứ.", "",
              "Not every condition needs a normal measurement or a history: the dash shows where there is none, not a fault.", "", "Không phải bệnh nào cũng cần số đo bình thường hay lịch sử bệnh: dấu gạch chỉ cho biết chưa có, không phải lỗi.", "",
              "The reader's own cases and discussions have no field for the condition yet, so nothing can be linked to them.", "", "Ca bệnh và thảo luận do người dùng thêm chưa có trường ghi tên bệnh, nên chưa liên kết được.", "",
              "## Uncertain links, not shown on any page · Liên kết chưa chắc, không hiện trên trang", "", "| Template · Mẫu | Points to · Trỏ đến | Why it is not certain · Vì sao chưa chắc |", "|---|---|---|"]
    lines += [f"| `{item['condition']}` | {item['kind']} `{item['to']}` | {item['why'][0]}<br>{item['why'][1]} |" for item in data["uncertain"]]
    lines += ["", "## Lessons without a template · Bài học chưa có mẫu tương ứng", ""]
    lines += [f"- `{lesson['id']}`: {lesson['title'][0]} · {lesson['title'][1]}" for lesson in alone] or ["None · Không có"]
    lines += ["", "## Each condition · Từng bệnh", "", "CME: ✓ written for this condition · soạn riêng, ~ an older lesson on the subject · bài cũ cùng chủ đề, – none · chưa có.", "",
              "| Condition · Bệnh | CME | History · Lịch sử | Normal · Số đo | Term · Thuật ngữ | Look-alikes · Dễ nhầm | Quotes · Trích dẫn |", "|---|---|---|---|---|---|---|"]
    lines += [f"| `{row['id']}` {row['name'][1]} | {({'own': '✓', 'related': '~'}).get(row['lesson'], '–')} | {mark(row['history'])} | {mark(row['normals'])} | {mark(row['terms'])} | {row['looks'] or '–'} | {row['quotes'] or '–'} |" for row in rows]
    return "\n".join(lines) + "\n"


def main(arguments: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Check the map between templates, lessons, histories, measurements and terms.")
    parser.add_argument("--write", action="store_true", help="write docs/links/GAPS.md")
    chosen = parser.parse_args(arguments)
    data, known = read_map(WEB / "links.js"), Known()
    counts = {**check_map(data, known), "lessons that name their condition": check_lessons(known.lessons.values(), known), "uncertain": len(data["uncertain"])}
    print(json.dumps(counts))
    if chosen.write:
        GAPS.parent.mkdir(parents=True, exist_ok=True)
        GAPS.write_bytes(report(data, known).encode("utf-8"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
