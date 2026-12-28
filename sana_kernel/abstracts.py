"""Abstracts for the articles on the screen, one question for the whole page of the list.

Europe PMC is asked first: it carries the abstracts of PubMed and is built for programs, while NCBI blocks
computers that ask too much. PubMed is asked only for what Europe PMC does not know. The abstracts are held
in memory while the program runs and never written to disk: the journals keep their rights.
"""
from __future__ import annotations

from html import unescape
import re
import threading
from typing import Any, Callable, Dict, Iterable, List
import urllib.parse

from .article_intake import EUTILS, IntakeError, _json, _parse_xml, _text
from .provenance import ProvenanceError, _provider_params

EUROPE = "https://www.ebi.ac.uk/europepmc/webservices/rest/search?"
MOST = 25  # articles in one page of the list
HELD = 3000


def _plain(html: str) -> str:
    return re.sub(r"\s+", " ", unescape(re.sub(r"</?[a-zA-Z][^>]*>", "", html))).strip()


def _sections(html: str) -> List[Dict[str, str]]:
    """The abstract of Europe PMC is one text with its headings as <h4>."""
    parts = re.split(r"<h4>(.*?)</h4>", html, flags=re.DOTALL)
    found = [{"heading": "", "text": _plain(parts[0])}] + [{"heading": _plain(name), "text": _plain(text)} for name, text in zip(parts[1::2], parts[2::2])]
    return [section for section in found if section["text"]]


def from_europe(pmids: List[str], fetch: Callable) -> Dict[str, Dict[str, Any]]:
    query = {"query": f"({' OR '.join(f'EXT_ID:{pmid}' for pmid in pmids)}) AND SRC:MED", "resultType": "core", "format": "json", "pageSize": str(len(pmids))}
    answer = _json(fetch(EUROPE + urllib.parse.urlencode(query))[0], "Europe PMC")
    found = {}
    for record in (answer.get("resultList") or {}).get("result") or []:
        pmid = str(record.get("pmid") or "")
        if pmid in pmids:
            authors = str(record.get("authorString") or "").rstrip(".")
            found[pmid] = {"abstract": _sections(str(record.get("abstractText") or "")), "keywords": list((record.get("keywordList") or {}).get("keyword") or [])[:12],
                           "authors": [name for name in authors.split(", ") if name], "rights": "", "source": "Europe PMC"}
    return found


def from_pubmed(pmids: List[str], fetch: Callable) -> Dict[str, Dict[str, Any]]:
    query = _provider_params("PUBMED", {"db": "pubmed", "id": ",".join(pmids), "retmode": "xml"})
    found = {}
    for article in _parse_xml(fetch(EUTILS + "efetch.fcgi?" + urllib.parse.urlencode(query))[0], "PubMed").findall(".//PubmedArticle"):
        pmid = article.findtext("./MedlineCitation/PMID") or ""
        if pmid in pmids:
            found[pmid] = {"abstract": [{"heading": node.get("Label") or "", "text": _text(node)} for node in article.findall(".//Article/Abstract/AbstractText") if _text(node)],
                           "keywords": [_text(node) for node in article.findall(".//KeywordList/Keyword") if _text(node)][:12],
                           "authors": [" ".join(filter(None, (_text(node.find("LastName")), _text(node.find("Initials"))))) or _text(node.find("CollectiveName"))
                                       for node in article.findall(".//Article/AuthorList/Author")],
                           "rights": _text(article.find(".//Article/Abstract/CopyrightInformation")), "source": "PubMed"}
    return found


class Abstracts:
    def __init__(self, fetch: Callable):
        self.fetch = fetch
        self._held: Dict[str, Dict[str, Any]] = {}
        self._lock = threading.Lock()

    def read(self, pmids: Iterable[str]) -> Dict[str, Dict[str, Any]]:
        """What is known of each article. One that no source answered for is left out, not called empty."""
        asked: List[str] = list(dict.fromkeys(pmid for pmid in pmids if re.fullmatch(r"[1-9]\d{0,8}", pmid)))[:MOST]
        with self._lock:
            for source in (from_europe, from_pubmed):
                missing = [pmid for pmid in asked if pmid not in self._held]
                if not missing:
                    break
                try:
                    found = source(missing, self.fetch)
                except (ProvenanceError, IntakeError):
                    continue
                while self._held and len(self._held) + len(found) > HELD:
                    self._held.pop(next(iter(self._held)))
                self._held.update(found)
            return {pmid: self._held[pmid] for pmid in asked if pmid in self._held}
