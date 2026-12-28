"""One article laid out for reading: the whole abstract, and the text and figures where its licence allows.

The full text is given only for articles under a confirmed Creative Commons licence. For the
others the abstract is fetched from PubMed when a reader opens it, and is not stored.
"""
from __future__ import annotations

from collections import OrderedDict
import re
import threading
from typing import Any, Callable, Dict, List, Optional
import xml.etree.ElementTree as ET  # nosec B405 - parsing goes through article_intake

from .abstracts import from_europe
from .article_intake import (Fetch, IntakeError, _licence, _open_full_text, _pmc_abstract, _pubmed,
                             _pubmed_record, _text, open_pdf, read_figures)
from . import europe_pmc
from .provenance import ProvenanceError, _http_get

MAX_ROWS, MAX_REFERENCES = 80, 400


def _paragraph(node: ET.Element) -> str:
    """The words of a paragraph without the figures, tables and formula sources set inside it."""
    parts: List[str] = []

    def walk(part: ET.Element, top: bool = False) -> None:
        if not top and part.tag in {"fig", "fig-group", "table-wrap", "table-wrap-group", "disp-formula", "tex-math", "supplementary-material"}:
            parts.append(part.tail or "")
            return
        parts.append(part.text or "")
        for child in part:
            walk(child)
        if not top:
            parts.append(part.tail or "")
    walk(node, True)
    return re.sub(r"\s+", " ", "".join(parts)).strip()


def _rows(wrap: ET.Element) -> List[List[str]]:
    return [[_text(cell) for cell in row if cell.tag in {"td", "th"}] for row in list(wrap.iter("tr"))[:MAX_ROWS]]


def _sections(root: ET.Element, figures: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """The body as sections of paragraphs, lists, figures and tables, in reading order."""
    body = root.find("./body")
    if body is None:
        return []
    place = {figure["page_url"].split("#")[-1]: number for number, figure in enumerate(figures) if "#" in figure["page_url"]}
    sections: List[Dict[str, Any]] = []

    def add(block: Dict[str, Any]) -> None:
        if not sections:
            sections.append({"title": "", "level": 1, "blocks": []})
        sections[-1]["blocks"].append(block)

    def read(node: ET.Element, level: int) -> None:
        for child in node:
            if child.tag == "sec":
                title = _text(child.find("title"))
                sections.append({"title": title, "level": level, "blocks": []})
                read(child, level + 1)
            elif child.tag == "p":
                words = _paragraph(child)
                if words:
                    add({"text": words})
                held(child)
            elif child.tag == "list":
                add({"list": [words for words in (_paragraph(item) for item in child.iter("list-item")) if words]})
                held(child)
            elif child.tag in {"fig", "table-wrap"}:
                shown(child)
            elif child.tag in {"fig-group", "table-wrap-group", "boxed-text", "disp-quote"}:
                read(child, level)

    def held(node: ET.Element) -> None:
        for inner in node.iter():
            if inner.tag in {"fig", "table-wrap"}:
                shown(inner)

    def shown(node: ET.Element) -> None:
        number = place.get(node.get("id") or "")
        if number is None:
            return
        block: Dict[str, Any] = {"figure": number}
        if node.tag == "table-wrap":
            block["rows"] = _rows(node)
        add(block)

    read(body, 1)
    # Figures that the publisher collects at the end go where the text first speaks of them.
    used = {block["figure"] for section in sections for block in section["blocks"] if "figure" in block}
    rest = []
    for number in (number for number in range(len(figures)) if number not in used):
        named = re.match(r"\s*(Fig|Tab)\D*(\d+)", figures[number]["label"], flags=re.IGNORECASE)
        mention = re.compile(rf"\b{named.group(1)}[a-z]*\.?\s*{named.group(2)}(?!\d)", re.IGNORECASE) if named else None
        spot = next(((section, i) for section in sections for i, block in enumerate(section["blocks"])
                     if mention and mention.search(block.get("text", ""))), None)
        if spot is None:
            rest.append(number)
            continue
        section, i = spot
        while i + 1 < len(section["blocks"]) and "figure" in section["blocks"][i + 1]:
            i += 1
        section["blocks"].insert(i + 1, {"figure": number})
    if rest:
        sections.append({"title": "", "level": 1, "blocks": [{"figure": number} for number in rest]})
    return [section for section in sections if section["title"] or section["blocks"]]


def _references(root: ET.Element) -> List[Dict[str, str]]:
    found = []
    for ref in list(root.iter("ref"))[:MAX_REFERENCES]:
        ids = {node.get("pub-id-type"): _text(node) for node in ref.iter("pub-id")}
        citation = next((node for node in ref if node.tag in {"mixed-citation", "element-citation", "citation", "nlm-citation"}), None)
        if citation is None:
            continue
        names = [" ".join(filter(None, (_text(n.find("surname")), _text(n.find("given-names"))))) for n in citation.iter("name")]
        title = _text(citation.find("article-title")) or _text(citation.find("chapter-title"))
        if names and title:
            words = ". ".join(filter(None, (", ".join(names[:3]) + (", et al" if len(names) > 3 else ""), title.rstrip("."),
                                            " ".join(filter(None, (_text(citation.find("source")), _text(citation.find("year"))))))))
        else:
            words = re.sub(r"\s*(?:doi:?|PMID:?|PMCID:?)\s*\S*\s*$", "", _text(citation))
        found.append({"text": words, "doi": ids.get("doi", ""), "pmid": ids.get("pmid", "")})
    return found


def read_document(item: Dict[str, Any], pmcid: str = "", *, fetch: Optional[Fetch] = None, pubmed: bool = True) -> Dict[str, Any]:
    """Everything a reader may see of one article of the library. A source that fails is named.

    Reading many articles in the background leaves PubMed out: NCBI blocks computers that ask too much.
    """
    fetch = fetch or _http_get
    problems: List[Dict[str, str]] = []
    record = None
    try:
        if not pubmed:
            pass
        elif re.fullmatch(r"\d{1,9}", item.get("pmid") or ""):
            record = _pubmed_record(item["pmid"], fetch)[0]
        elif item.get("doi"):
            record = _pubmed(item["doi"].lower(), fetch)[0]
    except (ProvenanceError, IntakeError) as exc:
        try:
            record = europe_pmc.record(fetch, pmid=item.get("pmid") or "", doi=item.get("doi") or "")
        except (ProvenanceError, IntakeError):
            pass
        if record is None:
            problems.append({"provider": "PubMed", "problem": str(exc)})
    # PubMed may refuse this computer. Europe PMC carries the same abstracts.
    if pubmed and not (record or {}).get("abstract") and re.fullmatch(r"[1-9]\d{0,8}", item.get("pmid") or ""):
        try:
            other = from_europe([item["pmid"]], fetch).get(item["pmid"])
            if other:
                names = (record or {}).get("authors") or []
                record = {**(record or {}), "abstract": other["abstract"], "authors": names if names and "et al." not in names else other["authors"], "mesh": (record or {}).get("mesh") or other["keywords"]}
                if other["abstract"]:
                    problems = [one for one in problems if one["provider"] != "PubMed"]
        except (ProvenanceError, IntakeError) as exc:
            problems.append({"provider": "Europe PMC", "problem": str(exc)})
    pmcid = pmcid or (record or {}).get("pmcid") or item.get("pmc") or ""
    full = None
    try:
        full = _open_full_text(pmcid, (item.get("doi") or "").lower(), fetch)[0]
    except (ProvenanceError, IntakeError) as exc:
        problems.append({"provider": "PMC", "problem": str(exc)})
    licence = _licence(full)
    if full is not None and (not licence["open"] or full["info"].get("is_retracted")):
        full = None
    figures = read_figures(full, licence) if full else []
    abstract = (record or {}).get("abstract") or (_pmc_abstract(full["root"]) if full else [])
    return {
        "key": item["doi"].lower() if item.get("doi") else f"pmid:{item.get('pmid') or ''}",
        "title": item.get("title") or (record or {}).get("title", ""), "vi": item.get("vi", ""),
        "authors": (record or {}).get("authors") or [name.strip() for name in (item.get("by") or "").split(",") if name.strip()],
        "journal": (record or {}).get("journal") or item.get("in", ""), "year": item.get("year"),
        "doi": item.get("doi", ""), "pmid": item.get("pmid") or (record or {}).get("pmid", ""), "pmcid": pmcid,
        "keywords": (record or {}).get("mesh") or list(dict.fromkeys(filter(None, map(_text, full["root"].iter("kwd"))))) if full else (record or {}).get("mesh", []), "retracted": bool((record or {}).get("retracted")),
        "abstract": abstract, "licence": licence, "pdf": open_pdf(full, licence),
        "sections": _sections(full["root"], figures) if full else [],
        "figures": [{name: figure[name] for name in ("label", "caption", "is_table", "page_url", "image_url", "image_status")}
                    for figure in figures],
        "references": _references(full["root"]) if full else [], "problems": problems,
    }


class Reader:
    """Remembers the last articles opened, in memory only."""

    def __init__(self, read: Callable[..., Dict[str, Any]] = read_document, size: int = 60):
        self.read, self.size = read, size
        self._kept: "OrderedDict[str, Dict[str, Any]]" = OrderedDict()
        self._lock = threading.Lock()

    def open(self, key: str, item: Dict[str, Any], pmcid: str = "") -> Dict[str, Any]:
        return self.keep(key, lambda: self.read(item, pmcid))

    def keep(self, key: str, read: Callable[[], Dict[str, Any]]) -> Dict[str, Any]:
        with self._lock:
            if key in self._kept:
                self._kept.move_to_end(key)
                return self._kept[key]
        document = read()
        # An answer with a missing source is asked for again next time.
        if not document["problems"]:
            with self._lock:
                self._kept[key] = document
                while len(self._kept) > self.size:
                    self._kept.popitem(last=False)
        return document

