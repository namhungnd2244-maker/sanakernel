"""The ECR EPOS channel: paediatric posters of the European Congress of Radiology, 2014 onwards.

EPOS publishes the posters of ECR 2014 and later under its own open licence (Agreement for the use
of EPOS, July 2013, section 5): copying, storing, translating and showing them is allowed for
non-commercial purposes, with the authors, the title, the address and a link to the licence. Other
societies and earlier years are not covered, so they are never read. This module only reads pages;
channels.py decides when to ask for them.
"""
from __future__ import annotations

from html import unescape
from html.parser import HTMLParser
import re
from typing import Any, Dict, List, Tuple

SITE = "https://epos.myesr.org"
LICENCE = ["EPOS open licence (attribution, non-commercial)", SITE + "/files/AGREEMENT%20FOR%20THE%20USE%20OF%20EPOS_2013.pdf"]
FIRST_YEAR = 2014
AREA = "1||Paediatric"
PER_PAGE = 50
KEY = r"ecr(20\d\d)/([A-Z]{1,4}-\d{1,6})"


def allowed(key: str) -> bool:
    found = re.fullmatch(KEY, key or "")
    return bool(found) and int(found.group(1)) >= FIRST_YEAR


def _words(html: str) -> str:
    return re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<sup>.*?</sup>", "", html, flags=re.DOTALL)))).strip()


def read_listing(page: str) -> Tuple[int, List[Dict[str, Any]]]:
    """How many posters a search found, and the ones on this page that the licence covers."""
    total = re.search(r"<b>\s*([\d.,]+)\s*</b>\s*(?:&nbsp;)?\s*posters? found", page)
    posters = []
    for block in page.split('<div class="pc">')[1:]:
        link = re.search(re.escape(SITE) + r"/poster/esr/" + f"({KEY})" + r'"', block)
        text = re.search(r'<div class="postertext">(.*?)</div>', block, flags=re.DOTALL)
        if not link or not text or not allowed(link.group(1)):
            continue
        # The number stands in <b>, the title follows it up to the line break, and the authors stand in <i>.
        title = re.search(r"</b>(.*?)<br", text.group(1), flags=re.DOTALL)
        authors = re.search(r"<i>(.*?)</i>", text.group(1), flags=re.DOTALL)
        cover = re.search(r'src="(' + re.escape(SITE) + r'/posterimage/esr/[\w/]+/media/\d+)', block)
        award = re.search(r"award_(\w+)\.png|images/awards/[^\"]*_(mcl|cl|com|certificate)\w*\.png", text.group(1), flags=re.IGNORECASE)
        posters.append({"key": link.group(1), "title": _words(title.group(1)) if title else link.group(1),
                        "authors": re.sub(r"\s+,", ",", _words(authors.group(1)).split(";")[0]).strip() if authors else "",
                        "cover": cover.group(1) if cover else "", "award": (award.group(1) or award.group(2)).upper() if award else ""})
    return int(re.sub(r"\D", "", total.group(1))) if total else len(posters), posters


def _split(title: str) -> Tuple[str, str]:
    label, _, caption = unescape(title).partition(":")
    if not re.match(r"\s*(fig|table|video)", label, flags=re.IGNORECASE):
        return "Figure", re.sub(r"\s+", " ", unescape(title)).strip()
    return label.strip(), re.sub(r"\s+", " ", caption).strip()


def read_cover(page: str) -> Dict[str, Any]:
    """The cover of a poster: what it is, its sections, and every figure with its caption."""
    cell = lambda name: next(iter(re.findall(rf'<div class="cell"><b>{name}:</b></div>\s*<div class="cell">(.*?)</div>', page, flags=re.DOTALL)), "")
    figures, seen = [], set()
    for source, title in re.findall(r'<img[^>]+src="(' + re.escape(SITE) + r'/posterimage/esr/[\w/]+/media/\d+)\?[^"]*"\s+title="([^"]*)"', page):
        if source not in seen:
            seen.add(source)
            label, caption = _split(title)
            figures.append({"image": source, "label": label, "caption": caption})
    award = re.search(r'images/awards/[^"]+"\s+alt="([^"]+)"', page)
    sections = [unescape(name).strip() for name in re.findall(r'<a href="' + re.escape(SITE) + r'/poster/esr/ecr[^"]+/[^"/]+"\s*>\s*([^<]+?)\s*</a>', page)]
    return {"kind": _words(cell("Type")), "keywords": [word.strip() for word in _words(cell("Keywords")).split(",") if word.strip()],
            "authors": [re.sub(r"\s+", " ", name).strip() for name in _words(cell("Authors")).split(",") if name.strip()], "doi": _words(cell("DOI")),
            "award": unescape(award.group(1)) if award else "", "figures": figures,
            "sections": [name for name in dict.fromkeys(sections) if name.lower() not in {"coverpage", "read more"}]}


class _Section(HTMLParser):
    """The text of one section as paragraphs and figures. Markup from the page is not kept."""

    BREAKS = {"p", "li", "br", "div", "tr", "h1", "h2", "h3", "h4", "h5", "ul", "ol", "table", "blockquote"}

    def __init__(self, numbers: Dict[str, int]):
        super().__init__(convert_charrefs=True)
        self.numbers, self.blocks, self.words = numbers, [], []
        self.depth, self.quiet = 0, 0

    def flush(self) -> None:
        text = re.sub(r"\s+", " ", "".join(self.words)).strip()
        self.words = []
        if text:
            self.blocks.append({"text": text})

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "div":
            if self.depth:
                self.depth += 1
            elif "sectionteaser" in (attrs.get("class") or ""):
                self.depth = 1
            if self.depth and "image-inline-tile-desc" in (attrs.get("class") or "") and not self.quiet:
                self.quiet = self.depth
        if not self.depth:
            return
        if tag in self.BREAKS:
            self.flush()
        source = re.search(r"/media/(\d+)", attrs.get("src") or "") if tag == "img" else None
        if source and source.group(1) in self.numbers:
            number = self.numbers[source.group(1)]
            if {"figure": number} not in self.blocks:
                self.flush()
                self.blocks.append({"figure": number})

    def handle_endtag(self, tag):
        if self.depth and tag in self.BREAKS:
            self.flush()
        if tag == "div" and self.depth:
            if self.quiet == self.depth:
                self.words, self.quiet = [], 0
            self.depth -= 1

    def handle_data(self, data):
        if self.depth and not self.quiet:
            self.words.append(data)


def read_section(page: str, figures: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    parser = _Section({figure["image"].rsplit("/", 1)[1]: number for number, figure in enumerate(figures)})
    parser.feed(re.sub(r"(?s)<(script|style)\b.*?</\1>|<!--.*?-->", " ", page))
    parser.close()
    parser.flush()
    return parser.blocks
