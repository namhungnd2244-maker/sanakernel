#!/usr/bin/env python3
"""Build lessons for the report conditions from compact drafts, and put them in a batch file.

    python scripts/cme_build.py web/cme/c01.js draft1.json draft2.json ...

A draft is a short JSON file (see docs/cme/PLAN.md, "Drafts"). The script:
- reads the open article, if the draft names one ("pmc"), from the PMC open-access dataset with the
  program's own reader, so its details, figure captions and image addresses are copied exactly;
- takes the details of PubMed references from the report templates (web/report-data.js and
  web/reports/*.js), which already list them, or from the draft;
- checks the lesson with sana_kernel.cme.check_lesson, that its condition, look-alikes and variants
  exist in the templates, that every outcome is tested and every option explained, and that a
  quotation from an abstract stays short;
- writes the lesson into the batch file, replacing a lesson with the same id.
It does not look the quotations up: scripts/cme_check_sources.py does that.
"""
from __future__ import annotations

import json
import os
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))
os.environ.setdefault("SANA_PROVENANCE_CONTACT_EMAIL", "sana-kernel-cme-check@example.org")

from sana_kernel.cme import PART, check_lesson, cited_quotes, read_part  # noqa: E402
from sana_kernel.reports import read_shipped as read_templates  # noqa: E402

PREPARED, EXPIRES = "2026-12-28", "2028-12-28"
DISCLOSURE = {
    "authors": ["Drafted by Claude (AI) for SANA Kernel from the cited sources. No person has reviewed it yet.",
                "Claude (AI) soạn cho SANA Kernel từ các nguồn được trích dẫn. Chưa có người thẩm định."],
    "conflicts": ["None for the lesson. For the authors of the sources, see the sources.",
                  "Bài học không có xung đột lợi ích. Về tác giả các nguồn, hãy xem trong nguồn."],
    "funding": ["No funding and no commercial support.", "Không nhận tài trợ và không có hỗ trợ thương mại."],
    "ai": ["The text was written by AI. Every sourced statement and every answer quotes its source, and a program has checked that each quotation is really there. Sentences without a reference number, and boxes marked as reasoning, are the writer's own reasoning. Levels of evidence marked as assigned by AI are a judgement, not the source's own.",
           "Nội dung do AI viết. Mỗi ý có nguồn và mỗi đáp án đều trích nguyên văn nguồn của nó, và chương trình đã kiểm tra rằng câu trích có thật trong nguồn. Câu không có số tài liệu, và các ô ghi là lập luận, là lập luận của người viết. Mức chứng cứ ghi do AI xác định là nhận định, không phải của nguồn."],
}
AUDIENCE = ["Paediatric radiology residents, and radiologists who report children's imaging",
            "Bác sĩ nội trú chẩn đoán hình ảnh nhi khoa, và bác sĩ chẩn đoán hình ảnh đọc phim trẻ em"]


def templates():
    data = read_templates(ROOT / "web" / "report-data.js")
    return {condition["id"]: condition for condition in data["conditions"]}, data["refs"]


def open_article(pmc: str):
    from sana_kernel.article_intake import _open_full_text, _pmc_article
    from sana_kernel.reader import _http_get, read_document
    full = _open_full_text(pmc, "", _http_get)[0]
    meta, info = _pmc_article(full), full["info"]
    document = read_document({"doi": "", "pmid": "", "title": ""}, pmc, pubmed=False)
    assert document["licence"]["name"] == "CC BY 4.0", (pmc, document["licence"])
    names = meta["authors"]
    authors = ", ".join(names[:3]) + (", et al." if len(names) > 3 else ".")
    title = meta["title"].rstrip(".")
    return {"doi": info["doi"], "pmid": str(info.get("pmid") or ""), "pmcid": pmc, "title": title, "authors": authors,
            "journal": meta["journal"], "year": str(meta["year"])}, document


def pubmed_reference(item: dict, refs: dict) -> dict:
    known = refs.get(item["pmid"], {})
    meta = {**known, **item.get("meta", {})}
    assert meta.get("title"), f"PubMed {item['pmid']} is not in the templates: give its meta"
    authors = meta["authors"].rstrip(". ") + "."
    return {"doi": meta.get("doi", ""), "pmid": item["pmid"], "title": meta["title"].rstrip("."), "authors": authors, "journal": meta["journal"], "year": str(meta["year"])}


def build(draft: dict) -> dict:
    conditions, refs = templates()
    condition = draft["condition"]
    assert condition in conditions, condition
    for other in draft.get("compares", []):
        assert other in conditions and other != condition, other
    for one in draft["variants"]:
        place, variant = one.split("/")
        assert variant in {v["id"] for v in conditions[place]["variants"]}, one
    references, sources, document = [], [], None
    if draft.get("pmc"):
        source, document = open_article(draft["pmc"])
        sources.append({**source, "kind": "article"})
    for item in draft["refs"]:
        # A further reference is an open article ("pmc") read in full, or a PubMed abstract ("pmid").
        sources.append({**open_article(item["pmc"])[0], "kind": "article"} if item.get("pmc") else {**pubmed_reference(item, refs), "kind": "abstract"})
    for number, (one, item) in enumerate(zip(sources, ([draft["article"]] if draft.get("pmc") else []) + draft["refs"]), 1):
        ref = {"text": f"{one['authors']} {one['title']}. {one['journal']}, {one['year']}.", "doi": one["doi"], "pmid": one["pmid"],
               "design": item["design"], "level": item["level"], "level_by": item.get("level_by", "AI")}
        if one["kind"] == "article":
            ref["pmcid"] = one["pmcid"]
        references.append(ref)
    first = sources[0]
    if first["kind"] == "article":
        source = {**{k: first[k] for k in ("doi", "pmid", "pmcid", "title", "authors", "journal", "year")}, "kind": "article",
                  "licence": ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"]}
    else:
        source = {**{k: first[k] for k in ("doi", "pmid", "title", "authors", "journal", "year")}, "pmcid": "", "kind": "abstracts",
                  "licence": ["PubMed abstracts, quoted briefly", f"https://pubmed.ncbi.nlm.nih.gov/{first['pmid']}/"]}
    sections = []
    for part in draft["sections"]:
        blocks = []
        for block in part["b"]:
            if isinstance(block, list):
                assert len(block) in (3, 4), block
                blocks.append({"text": block[:2], "refs": [block[3] if len(block) == 4 else 1], "quote": block[2]})
            elif "reason" in block:
                blocks.append({"reason": block["reason"]})
            elif "p" in block and "c" in block:
                blocks.append({"prose": block["p"], "cites": [{"ref": ref, "quote": quote} for ref, quote in block["c"]]})
            elif "table" in block:
                table = block["table"]
                blocks.append({"table": {"caption": table["cap"], "head": table["head"], "rows": table["rows"]}})
            elif "fig" in block:
                figure = document["figures"][block["fig"]]
                assert not figure["is_table"] and figure["image_url"], block
                blocks.append({"figure": {"image": figure["image_url"], "label": figure["label"], "caption": figure["caption"], "page": figure["page_url"]}, "point": block["p"]})
            else:
                blocks.append({"ask": block["ask"], "answer": block["ans"]})
        sections.append({"title": part["t"], "blocks": blocks})
    lesson = {
        "format": "SANA-CME", "version": 1, "id": f"cme-tpl-{condition}", "prepared": PREPARED, "expires": EXPIRES, "minutes": draft.get("minutes", 30),
        "title": draft["title"], "audience": AUDIENCE, "needs": draft["needs"], "source": source, "keywords": draft["keywords"], "outcomes": draft["outcomes"],
        "references": references, "classifications": draft.get("classifications", []),
        "links": {"condition": condition, "compares": draft.get("compares", []), "variants": draft["variants"]},
        "sections": sections, "points": draft["points"],
        "questions": [{"stem": q["s"], "options": q["o"], "answer": q["a"], "outcome": q["out"], "why": q["w"], "reasons": q["why"], "quote": q["q"], "refs": [q.get("r", 1)]}
                      for q in draft["questions"]],
        "disclosure": DISCLOSURE, "responsible": "",
    }
    checked = check_lesson(lesson)
    questions = checked["questions"]
    assert len({q["answer"] for q in questions}) >= 3, "the right answers stand in too few places"
    assert {q["outcome"] for q in questions} == set(range(len(checked["outcomes"]))), "an outcome is not tested"
    assert sum("ask" in b for s in checked["sections"] for b in s["blocks"]) >= 2, "a lesson needs two questions to think about"
    every = [b for s in checked["sections"] for b in s["blocks"]]
    assert sum("reason" in b for b in every) <= sum("text" in b or "prose" in b for b in every) // 2, "reasoning stays a minority beside what the sources state"
    for quote, cited in cited_quotes(checked):
        if not all(checked["references"][ref - 1].get("pmcid") for ref in cited):
            assert len(quote.split()) <= 45, f"a quotation from an abstract stays short: {quote}"
    return lesson


def main(arguments: list[str]) -> int:
    target, drafts = Path(arguments[0]), arguments[1:]
    head, _ = target.read_text(encoding="utf-8").split(PART, 1)
    lessons = read_part(target)
    for path in drafts:
        lesson = build(json.loads(Path(path).read_text(encoding="utf-8")))
        lessons = [one for one in lessons if one["id"] != lesson["id"]] + [lesson]
        print("built", lesson["id"], len(lesson["questions"]), "questions")
    target.write_text(head + PART + json.dumps(lessons, ensure_ascii=False, indent=1) + ");\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
