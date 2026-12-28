"""Europe PMC, asked when PubMed does not answer: the same records, kept by EMBL-EBI for programs.

Only the lists and abstracts come from here. Figures and full texts still come from the PMC open data
alone, after the article's own licence was read there. Nothing about the person asking is sent.
"""
from __future__ import annotations

from html import unescape
import re
from typing import Any, Dict, Iterator, List, Optional, Tuple
import urllib.parse

from .article_intake import Fetch, IntakeError, _json

SEARCH = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"
PER_PAGE = 500  # At most 1000; an answer of this size stays well below the limit of the transport.
MAX_PAGES = 40


def _ask(fetch: Fetch, query: str, **options: str) -> Dict[str, Any]:
    address = SEARCH + "?" + urllib.parse.urlencode({"query": query, "format": "json", **options})
    return _json(fetch(address)[0], "Europe PMC")


def _records(answer: Dict[str, Any]) -> List[Dict[str, Any]]:
    found = (answer.get("resultList") or {}).get("result") or []
    return [record for record in found if isinstance(record, dict)]


def _plain(html: Any) -> str:
    # Only the tags of a text: Europe PMC leaves "P<0.05 ... >180 cm/s" as it is, and losing that would change a finding.
    text = re.sub(r"</?(?:p|div|br|li|ul|ol|h[1-6]|sec|title)(?:\s[^<>]*)?/?>", " ", str(html or ""), flags=re.IGNORECASE)
    text = re.sub(r"</?(?:b|i|u|em|strong|sub|sup|span|small|a|italic|bold|sc)(?:\s[^<>]*)?/?>", "", text, flags=re.IGNORECASE)
    return re.sub(r"\s+", " ", unescape(text)).strip()


def _entry(record: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """One article in the form of a channel's list, under the key that PubMed's list would give it."""
    pmid, doi, pmc = (str(record.get(name) or "") for name in ("pmid", "doi", "pmcid"))
    title = _plain(record.get("title")).rstrip(".")
    if not re.fullmatch(r"\d{1,9}", pmid) or not title or "published erratum" in str(record.get("pubType") or "").lower():
        return None
    names = [name.strip() for name in str(record.get("authorString") or "").rstrip(".").split(",") if name.strip()]
    year = re.match(r"\d{4}", str(record.get("pubYear") or ""))
    return {"key": doi.lower() or f"pmid:{pmid}", "year": int(year.group(0)) if year else 0, "title": title,
            "authors": ", ".join(names[:3]) + (", et al." if len(names) > 3 else ""),
            "facts": {"in": str(record.get("journalTitle") or ""), "date": str(record.get("firstPublicationDate") or "")[:10].replace("-", "/"),
                      "doi": doi, "pmid": pmid, "pmc": pmc if re.fullmatch(r"PMC\d+", pmc) else ""}}


def pages(query: str, fetch: Fetch) -> Iterator[Tuple[int, List[Dict[str, Any]]]]:
    """The articles that a query finds, page by page, with the number of all of them.

    A list that ends early is an error: it would otherwise pass for the whole list until the next check.
    """
    mark, total, received = "*", 0, 0
    for _ in range(MAX_PAGES):
        answer = _ask(fetch, query, resultType="lite", pageSize=str(PER_PAGE), cursorMark=mark)
        records = _records(answer)
        total, received = max(total, int(answer.get("hitCount") or 0)), received + len(records)
        if not records:
            break
        yield total, [entry for entry in map(_entry, records) if entry]
        following = str(answer.get("nextCursorMark") or "")
        if len(records) < PER_PAGE or not following or following == mark:
            break
        mark = following
    # The number may move a little while the pages are read.
    if received < total * 0.98:
        raise IntakeError(f"the list ended after {received} of {total} articles")


def _abstract(html: str) -> List[Dict[str, str]]:
    """Sections as PubMed has them. Europe PMC sets their names as headings inside one text."""
    parts = re.split(r"<h4>(.*?)</h4>", html, flags=re.DOTALL)
    sections = [{"heading": "", "text": _plain(parts[0])}] + [
        {"heading": _plain(heading), "text": _plain(text)} for heading, text in zip(parts[1::2], parts[2::2])]
    return [section for section in sections if section["text"]]


def record(fetch: Fetch, *, pmid: str = "", doi: str = "") -> Optional[Dict[str, Any]]:
    """One article as the reader needs it, or None when it is not known here."""
    if re.fullmatch(r"\d{1,9}", pmid or ""):
        query = f"EXT_ID:{pmid} AND SRC:MED"
    elif doi and not re.search(r'["\\\s]', doi):
        query = f'DOI:"{doi}" AND SRC:MED'
    else:
        return None
    found = [one for one in _records(_ask(fetch, query, resultType="core", pageSize="2"))
             if (str(one.get("pmid") or "") == pmid if pmid else str(one.get("doi") or "").lower() == doi.lower())]
    if len(found) != 1:
        return None
    one = found[0]
    inside = lambda group, name: [part for part in (one.get(group) or {}).get(name) or []]
    pmc = str(one.get("pmcid") or "")
    return {
        "pmid": str(one.get("pmid") or ""), "pmcid": pmc if re.fullmatch(r"PMC\d+", pmc) else "", "doi": str(one.get("doi") or "").lower(),
        "title": _plain(one.get("title")), "journal": _plain(((one.get("journalInfo") or {}).get("journal") or {}).get("title")),
        "abstract": _abstract(str(one.get("abstractText") or "")),
        "authors": [name for name in (" ".join(filter(None, (_plain(a.get("firstName")), _plain(a.get("lastName"))))) or _plain(a.get("collectiveName"))
                                      for a in inside("authorList", "author")) if name]
                   or [name for name in str(one.get("authorString") or "").rstrip(".").split(", ") if name],
        "mesh": [_plain(heading.get("descriptorName")) for heading in inside("meshHeadingList", "meshHeading")],
        "retracted": any(str(kind).lower() == "retracted publication" for kind in inside("pubTypeList", "pubType")),
    }
