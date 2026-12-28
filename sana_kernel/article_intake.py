"""Automatic first reading of one article: identity, abstract, figures and draft labels.

Everything here is a draft for a person to check. The labels come from words in the
publisher's captions; the pixels are never interpreted. Nothing is written to a registry,
and no draft claims a verified source, a scientific review or cleared rights.
"""
from __future__ import annotations

import hashlib
import html
import json
import re
from typing import Any, Callable, Dict, List, Optional, Tuple
import urllib.parse
import xml.etree.ElementTree as ET

from .provenance import (
    ProvenanceError, _http_get, _now, _provider_params, linked_issns, normalize_title, parse_xml,
)
from .visual_models import VisualAsset, VisualValidationError

FORMAT = "SANA-ARTICLE-INTAKE"
PMC_BUCKET = "https://pmc-oa-opendata.s3.amazonaws.com"
EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/"
XLINK_HREF = "{http://www.w3.org/1999/xlink}href"
IMAGE_SUFFIXES = (".jpg", ".jpeg", ".png", ".gif")
Fetch = Callable[..., Tuple[bytes, str, str]]


class IntakeError(ValueError):
    """The article cannot be read automatically."""


DOI_PATTERN = r"10\.\d{4,9}/[^\s\"<>]+"
# What publishers add after the DOI in the address of an article page.
PAGE_PARTS = re.compile(r"/(?:full|abstract|abs|pdf|epdf|pdfft|html|fulltext|full-text|figures?|tables?|references|metrics|"
                        r"suppl_file|supplementary-material|meta|xml|summary)(?:/.*)?$|\.(?:pdf|html?|full|abstract|long|short)$",
                        re.IGNORECASE)


def _doi_in_link(link: str) -> str:
    """The DOI written in the address of a publisher's page, or nothing. The page is not opened."""
    parts = urllib.parse.urlsplit(link)
    path = urllib.parse.unquote(parts.path)
    for text in (path, *(value for _, value in urllib.parse.parse_qsl(parts.query))):
        found = re.search(DOI_PATTERN, text)
        if found:
            doi = found.group(0).rstrip("/")
            while PAGE_PARTS.search(doi) and re.fullmatch(DOI_PATTERN, PAGE_PARTS.sub("", doi)):
                doi = PAGE_PARTS.sub("", doi)
            return re.sub(r"^(10\.1101/[\d.]+)v\d+$", r"\1", doi)
    nature = re.fullmatch(r"/articles/([a-z]*\d[\w.-]+?)(?:\.pdf)?/?", path)
    if nature and re.fullmatch(r"(?:[\w-]+\.)*nature\.com", parts.hostname or ""):
        return "10.1038/" + nature.group(1)
    return ""


def parse_doi(value: Any) -> str:
    text = str(value or "").strip()
    if re.match(r"https?://(?!(?:dx\.)?doi\.org/)", text, flags=re.IGNORECASE):
        text = _doi_in_link(text)
    text = re.sub(r"^(?:(?:https?://)?(?:dx\.)?doi\.org/|doi:\s*)", "", urllib.parse.unquote(text), flags=re.IGNORECASE)
    text = text.split("?")[0].split("#")[0].rstrip(".,;")
    if len(text) > 300 or not re.fullmatch(DOI_PATTERN, text):
        raise IntakeError("not a DOI; expected something like 10.1007/s00247-023-05604-x")
    return text.lower()


def parse_reference(value: Any) -> Tuple[str, str]:
    """What a reader pasted: a DOI, PMID, PMCID or publisher item number (PII), alone or in a link."""
    text = str(value or "").strip()
    link = bool(re.match(r"https?://|(?:www\.|pmc\.|pubmed\.)", text, flags=re.IGNORECASE))
    if link and not text.lower().startswith("http"):
        text = "https://" + text
    pmcid = re.fullmatch(r"(?:pmcid:?\s*)?(PMC\d{1,10})(?:\.\d+)?", text, flags=re.IGNORECASE)
    pmid = re.fullmatch(r"(?:pmid:?\s*)?([1-9]\d{0,8})", text, flags=re.IGNORECASE)
    if link:
        try:
            parts = urllib.parse.urlsplit(text)
        except ValueError as exc:
            raise IntakeError("this link cannot be read") from exc
        if re.search(r"(?:^|\.)(?:ncbi\.nlm\.nih\.gov|europepmc\.org)$", parts.hostname or ""):
            pmcid = re.search(r"/(PMC\d{1,10})(?![\d])", parts.path, flags=re.IGNORECASE)
            pmid = re.search(r"^/(?:pubmed/|article/MED/|abstract/MED/|m/pubmed/)?([1-9]\d{0,8})(?:/|$)", parts.path, flags=re.IGNORECASE)
    if pmcid:
        return "pmcid", pmcid.group(1).upper()
    if pmid:
        return "pmid", pmid.group(1)
    try:
        return "doi", parse_doi(text)
    except IntakeError:
        pii = re.search(r"/(?:PII)?(S\d{4}-?\d{3}[\dX]\(?\d{2}\)?\d{5}-?[\dX])(?![\w])", urllib.parse.unquote(text), flags=re.IGNORECASE)
        if link and pii:
            return "pii", re.sub(r"\W", "", pii.group(1)).upper()
        if link:
            raise IntakeError("no DOI in this link") from None
        raise


# -- Caption rules ------------------------------------------------------------------
# Each label keeps the words that produced it, so a reviewer can see why it was chosen.

MODALITY_RULES = (
    ("hybrid", r"\bPET\s*[/-]\s*(?:CT|MRI?)\b|\bSPECT\s*/\s*CT\b"),
    ("mri", r"\bMRI?\b|\bmagnetic resonance\b|\bT[12]\*?(?:-weighted|w\b)|\bFLAIR\b|\bdiffusion-weighted\b|\bHASTE\b|\bbSSFP\b|\bspin[- ]echo\b|\bgradient[- ](?:recalled[- ])?echo\b|\bsteady-state free precession\b"),
    ("ct", r"\bCT\b|\bcomputed tomograph\w*"),
    ("ultrasound", r"\bultraso\w+|\bsonogra\w+|\bdoppler\b|\bechocardiogra\w+"),
    ("fluoroscopy", r"\bfluoroscop\w+|\bcystourethrogra\w+|\bVCUG\b|\bbarium\b|\bcontrast enema\b"),
    ("pet", r"\bPET\b"),
    ("spect", r"\bSPECT\b"),
    ("radiography", r"\bradiograph\w*|\bx-?rays?\b"),
)
VISUAL_TYPE_RULES = (
    ("flowchart", r"\bflow\s?charts?\b|\bflow diagrams?\b|\bPRISMA\b|\bCONSORT\b|\bworkflow\b"),
    ("algorithm", r"\bdecision trees?\b|\b(?:diagnostic|management|imaging|treatment|clinical) algorithms?\b"),
    ("chart", r"\b(?:bar|pie) (?:charts?|graphs?)\b"),
    ("graph", r"\bBland[- ]Altman\b|\bscatter\s?plots?\b|\bROC\b|\breceiver operating\b|\bKaplan\b|\bhistograms?\b|\bbox\s?plots?\b|\bviolin plots?\b|\bplots?\b|\bgraphs?\b|\bregression line\b|\bcurves\b|\bconfusion matri\w+|\bSHAP\b|\bcorrelation between\b"),
    ("diagram", r"\bschematic\w*|\bdiagrams?\b|\b(?:network|model) architecture\b|\bpipeline\b|\bframework\b|\b(?:process|overview|concept) of\b|\bproposed (?:method|model|multimodal model)\b"),
    ("anatomical_illustration", r"\billustrations?\b|\bdrawings?\b"),
    ("pathology_image", r"\bhistolog\w+|\bhistopatholog\w+|\bmicrograph\w*|\bhematoxylin\b|\bhaematoxylin\b"),
    ("clinical_photograph", r"\bphotographs?\b"),
    ("reconstruction", r"\bvolume[- ]render\w+|\b(?:3D|three-dimensional) reconstructions?\b"),
)
IMAGE_TYPE_OF = {
    "mri": "mri_image", "ct": "ct_image", "ultrasound": "ultrasound_image", "radiography": "radiograph",
    "fluoroscopy": "fluoroscopy_image", "pet": "nuclear_medicine_image", "spect": "nuclear_medicine_image",
    "hybrid": "nuclear_medicine_image",
}
NOT_AN_ACQUISITION = {"flowchart", "algorithm", "chart", "graph", "diagram", "table", "anatomical_illustration",
                      "pathology_image", "clinical_photograph"}
REGION_RULES = (
    ("Airway", r"\btrache\w+|\bbronch\w+|\bairways?\b|\blaryn\w+"),
    ("Chest", r"\blungs?\b|\bpulmonary\b|\bchest\b|\bthora\w+|\bpleura\w*|\bmediastin\w+|\bthymus\b|\bpneumon\w+"),
    ("Cardiac", r"\bcardiac\b|\bhearts?\b|\b(?:left|right) ventric\w+|\baort\w+|\batri(?:um|al)\b|\bmyocard\w+"),
    ("Gastrointestinal", r"\bbowels?\b|\bintestin\w+|\bappendi\w+|\bliver\b|\bhepat\w+|\bstomach\b|\bgastr\w+|\bpancrea\w+|\bbilia\w+|\bo?esophag\w+|\bspleen\b|\bcolon\w*"),
    ("Genitourinary", r"\bkidneys?\b|\brenal\b|\bureter\w*|\b(?:urinary )?bladder\b|\buter(?:us|ine)\b|\bovar\w+|\btest(?:is|es|icular)\b|\bhydroneph\w+"),
    ("Musculoskeletal", r"\bbones?\b|\bwrists?\b|\bcarpal\w*|\bhand radiograph\w*|\bfemur\w*|\bfemoral\b|\bhips?\b|\bknees?\b|\belbows?\b|\bfractur\w+|\bskelet\w+|\bgrowth plates?\b|\bepiphys\w+|\bmuscles?\b|\btibia\w*"),
    ("Brain", r"\bbrain\b|\bcerebr\w+|\bcerebell\w+|\bintracranial\b|\bcorpus callosum\b|\bcavum septi\b|\blateral ventricles?\b|\bhydroceph\w+|\bhippocamp\w+"),
    ("Spine", r"\bspin(?:e|al)\b|\bvertebra\w*|\bscolio\w+|\btethered cord\b"),
    ("Head and Neck", r"(?<!bladder )(?<!femoral )(?<!pancreatic )(?<!gallbladder )\bneck\b(?! of the (?:femur|bladder|pancreas|gallbladder))|\bneck (?:mass|lesion|ultrasound|US|MRI|CT)|\borbit\w*|\bparanasal\b|\btemporal bone\b|\binner ears?\b|\bcochlea\w*|\bthyroid\b|\bmandib\w+"),
)
TOPIC_RULES = (
    ("Fetal", r"\bfet(?:us|uses|al)\b|\bfoet(?:us|al)\b|\bprenatal\b|\bgestational age fetus\b"),
    ("Neonatal", r"\bneonat\w+|\bnewborns?\b|\bpreterm\b"),
    ("Emergency and Trauma", r"\btrauma\w*|\bfractur\w+|\bemergency\b"),
    ("Oncology", r"\btumou?rs?\b|\bcancers?\b|\bcarcinoma\w*|\bsarcoma\w*|\bblastoma\w*|\bneuroblastoma\w*|\bmetasta\w+|\blymphoma\w*"),
    ("Vascular and Lymphatic", r"\bangiogra\w+|\bvascular\b|\blymphatic\b|\bvessels?\b"),
)
AGE_WORD_RULES = (
    ("fetus", r"\bfet(?:us|uses|al)\b|\bfoet(?:us|uses|al)\b"),
    ("neonate", r"\bneonat\w+|\bnewborns?\b|\bpreterm infants?\b"),
    ("infant", r"\binfants?\b"),
    ("toddler", r"\btoddlers?\b"),
    ("preschool", r"\bpreschool\w*"),
    ("school_age", r"\bschool[- ]age\w*"),
    ("adolescent", r"\badolescen\w+|\bteenage\w*"),
)
TASK_RULES = (
    ("differential_diagnosis", r"\bdifferential diagnos\w+"),
    ("measurement", r"\bmeasure\w*|\bvolumetr\w+"),
    ("staging", r"\bstag(?:e|ing)\b"),
    ("follow_up", r"\bfollow-?up\b"),
    ("classification", r"\bclassif\w+"),
    ("detection", r"\bdetect\w+"),
)
PEDIATRIC = r"\bchild(?:ren|hood)?\b|\bp(?:a)?ediatric\w*|\binfan\w+|\bneonat\w+|\bnewborns?\b|\badolescen\w+|\bfet(?:us|uses|al)\b|\bfoet(?:us|al)\b"
THIRD_PARTY = r"\b(?:reproduced|reprinted|adapted|modified|republished)\b[^.]{0,60}\b(?:from|with permission|by permission)\b|\bwith permission\b|\bcourtesy of\b|©|\bcopyright\b"


def _matches(pattern: str, text: str) -> List[str]:
    # Abbreviations are case-sensitive: "CT" and "ROC" are terms, "ct" and "roc" are not.
    found = []
    for hit in re.finditer(pattern, text, flags=re.IGNORECASE):
        word = hit.group(0)
        if re.fullmatch(r"(?:ct|mr|mri|pet|spect|roc|haste|flair)", word):
            continue
        if word.casefold() not in {w.casefold() for w in found}:
            found.append(word)
    return found


def _apply(rules, text: str) -> List[Dict[str, Any]]:
    return [{"value": value, "because": words[:4]} for value, pattern in rules
            for words in [_matches(pattern, text)] if words]


def _ages(text: str) -> List[Dict[str, Any]]:
    """Age groups from words and stated ages. Adult ages give no group."""
    found: Dict[str, List[str]] = {}
    for item in _apply(AGE_WORD_RULES, text):
        found[item["value"]] = item["because"]
    for hit in re.finditer(r"\b(\d{1,2})[- ](day|week|month|year)s?[- ]old\b", text, flags=re.IGNORECASE):
        count, unit = int(hit.group(1)), hit.group(2).lower()
        years = count / {"day": 365, "week": 52, "month": 12, "year": 1}[unit]
        if years >= 18:
            continue
        group = ("neonate" if years <= 28 / 365 else "infant" if years < 1 else "toddler" if years < 3
                 else "preschool" if years < 6 else "school_age" if years < 12 else "adolescent")
        found.setdefault(group, []).append(hit.group(0))
    return [{"value": value, "because": words[:4]} for value, words in found.items()]


def classify_caption(caption: str, *, is_table: bool = False) -> Dict[str, Any]:
    """Suggest registry labels from the caption alone."""
    modalities = _apply(MODALITY_RULES, caption)
    if any(m["value"] == "hybrid" for m in modalities):
        modalities = [m for m in modalities if m["value"] not in {"pet", "spect", "ct"}]
    kinds = [{"value": "table", "because": ["table"]}] if is_table else _apply(VISUAL_TYPE_RULES, caption)
    modality: Optional[Dict[str, Any]] = modalities[0] if modalities else None
    if modalities:
        # The technique named most often comes first; the others stay visible as alternatives.
        counts = {m["value"]: len(re.findall(dict(MODALITY_RULES)[m["value"]], caption, flags=re.IGNORECASE))
                  for m in modalities}
        modalities.sort(key=lambda m: -counts[m["value"]])
        modality = modalities[0]
    kind = kinds[0] if kinds else None
    if kind is None and modality:
        kind = {"value": IMAGE_TYPE_OF[modality["value"]], "because": modality["because"]}
    if kind and kind["value"] in NOT_AN_ACQUISITION:
        modality = {"value": "not_applicable", "because": kind["because"]}
    return {
        "visual_type": kind, "modality": modality,
        "other_modalities": [m["value"] for m in modalities if modality is None or m["value"] != modality["value"]],
        "anatomy_regions": _apply(REGION_RULES, caption),
        "cross_cutting_domains": _apply(TOPIC_RULES, caption),
        "age_groups": _ages(caption),
        "diagnostic_tasks": _apply(TASK_RULES, caption),
    }


# -- Reading providers ---------------------------------------------------------------

def _text(node: Optional[ET.Element]) -> str:
    return re.sub(r"\s+", " ", "".join(node.itertext())).strip() if node is not None else ""


def _parse_xml(body: bytes, provider: str) -> ET.Element:
    try:
        return parse_xml(body)
    except ProvenanceError as exc:
        raise IntakeError(f"{provider}: {exc}") from exc
    except ET.ParseError as exc:
        raise IntakeError(f"{provider} returned unreadable XML") from exc


def _json(body: bytes, provider: str) -> Any:
    try:
        return json.loads(body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise IntakeError(f"{provider} returned unreadable JSON") from exc


def _source(provider: str, body: bytes) -> Dict[str, str]:
    return {"provider": provider, "retrieved_at": _now(), "response_sha256": hashlib.sha256(body).hexdigest()}


def _crossref(doi: str, fetch: Fetch):
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="")
    body, final_url = fetch(url + "?" + urllib.parse.urlencode(_provider_params("CROSSREF", {})))[:2]
    payload = _json(body, "Crossref")
    message = payload.get("message") if isinstance(payload, dict) else None
    if not isinstance(message, dict):
        raise IntakeError("Crossref returned no article for this DOI")
    year = None
    for name in ("published-online", "published-print", "issued"):
        parts = ((message.get(name) or {}).get("date-parts") or [[None]])[0]
        if parts and parts[0]:
            year = int(parts[0])
            break
    abstract = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", message.get("abstract") or ""))).strip()
    return {
        "doi": str(message.get("DOI") or "").lower(),
        "title": re.sub(r"\s+", " ", html.unescape(re.sub(r"</?[a-z:]+[^<>]*>", "", (message.get("title") or [""])[0]))).strip(),
        "journal": html.unescape((message.get("container-title") or [""])[0]),
        "issn": message.get("ISSN") or [], "year": year,
        "authors": [" ".join(filter(None, (a.get("given"), a.get("family")))) or a.get("name", "")
                    for a in message.get("author") or [] if isinstance(a, dict)],
        "publisher": message.get("publisher") or "", "abstract": abstract,
        # Crossref sends a merged DOI on to the one that replaced it.
        "moved": urllib.parse.urlsplit(final_url).path != urllib.parse.urlsplit(url).path,
    }, _source("Crossref", body)


def _pubmed(doi: str, fetch: Fetch):
    """The PubMed record for a DOI, or None when PubMed does not index the article."""
    query = _provider_params("PUBMED", {"db": "pubmed", "term": f'"{doi}"[AID]', "retmode": "json", "retmax": "2"})
    ids = _json(fetch(EUTILS + "esearch.fcgi?" + urllib.parse.urlencode(query))[0], "PubMed")
    ids = (ids.get("esearchresult") or {}).get("idlist") or []
    if len(ids) != 1 or not re.fullmatch(r"\d+", str(ids[0])):
        return None, None
    return _pubmed_record(str(ids[0]), fetch)


def _pubmed_record(pmid: str, fetch: Fetch):
    query = _provider_params("PUBMED", {"db": "pubmed", "id": pmid, "retmode": "xml"})
    body = fetch(EUTILS + "efetch.fcgi?" + urllib.parse.urlencode(query))[0]
    article = _parse_xml(body, "PubMed").find(".//PubmedArticle")
    if article is None:
        return None, None
    own = {node.get("IdType"): _text(node) for node in article.findall("./PubmedData/ArticleIdList/ArticleId")}
    years = [int(match.group(0)) for path in
             (".//Article/ArticleDate/Year", ".//JournalIssue/PubDate/Year", ".//JournalIssue/PubDate/MedlineDate")
             for match in [re.search(r"\d{4}", article.findtext(path) or "")] if match]
    sections = [{"heading": node.get("Label") or "", "text": _text(node)}
                for node in article.findall(".//Article/Abstract/AbstractText") if _text(node)]
    return {
        "pmid": article.findtext("./MedlineCitation/PMID") or pmid,
        "pmcid": own.get("pmc", ""), "doi": own.get("doi", "").lower(),
        "title": _text(article.find(".//ArticleTitle")), "journal": _text(article.find(".//Journal/Title")),
        # The linking ISSN joins the print and online editions, of which Crossref may know only one.
        "issn": [_text(node) for path in (".//Journal/ISSN", ".//MedlineJournalInfo/ISSNLinking") for node in article.findall(path)], "years": years, "abstract": sections,
        "authors": [" ".join(filter(None, (_text(node.find("ForeName")), _text(node.find("LastName"))))) or _text(node.find("CollectiveName"))
                    for node in article.findall(".//Article/AuthorList/Author")],
        "mesh": [_text(node) for node in article.findall(".//MeshHeading/DescriptorName")],
        "retracted": any(_text(node) == "Retracted Publication" for node in article.findall(".//PublicationType")),
    }, _source("PubMed", body)


def _open_full_text(pmcid: str, doi: str, fetch: Fetch):
    """Newest version of the article in the PMC open-access dataset, or None."""
    if not re.fullmatch(r"PMC\d+", pmcid or ""):
        return None, None
    listing = _parse_xml(fetch(f"{PMC_BUCKET}/?list-type=2&prefix={pmcid}.")[0], "PMC")
    local = lambda node, name: next((child.text or "" for child in node if child.tag.split("}")[-1] == name), "")
    sizes = {local(node, "Key"): int(local(node, "Size") or 0)
             for node in listing.iter() if node.tag.split("}")[-1] == "Contents"}
    keys = list(sizes)
    versions = sorted({int(m.group(1)) for key in keys for m in [re.match(re.escape(pmcid) + r"\.(\d+)/", key)] if m})
    if not versions:
        return None, None
    base = f"{pmcid}.{versions[-1]}"
    if f"{base}/{base}.xml" not in keys or f"{base}/{base}.json" not in keys:
        return None, None
    info = _json(fetch(f"{PMC_BUCKET}/{base}/{base}.json")[0], "PMC")
    if doi and str(info.get("doi") or "").lower() != doi:
        raise IntakeError("the PMC record belongs to a different DOI")
    body = fetch(f"{PMC_BUCKET}/{base}/{base}.xml")[0]
    return {"base": base, "info": info, "root": _parse_xml(body, "PMC"),
            "files": {key.split("/", 1)[1]: size for key, size in sizes.items() if key.startswith(base + "/")}}, _source("PMC", body)


def _pmc_article(full: Dict[str, Any]) -> Dict[str, Any]:
    """The article as its own full text describes it."""
    front = full["root"].find("./front")
    if front is None:
        raise IntakeError("PMC returned an article without its description")
    years = [int(text) for text in (node.text or "" for node in front.findall("./article-meta/pub-date/year")) if re.fullmatch(r"\d{4}", text)]
    return {
        "title": _text(front.find("./article-meta/title-group/article-title")), "journal": _text(front.find("./journal-meta//journal-title")),
        "year": min(years, default=None), "publisher": _text(front.find("./journal-meta/publisher/publisher-name")),
        "authors": [" ".join(filter(None, (_text(node.find("given-names")), _text(node.find("surname")))))
                    for node in front.findall("./article-meta/contrib-group/contrib[@contrib-type='author']/name")],
    }


def _pmc_abstract(root: ET.Element) -> List[Dict[str, str]]:
    node = root.find("./front/article-meta/abstract")
    sections = [] if node is None else [
        {"heading": _text(part.find("title")) if part.tag == "sec" else "",
         "text": " ".join(filter(None, (_text(p) for p in (part.iter("p") if part.tag == "sec" else [part]))))}
        for part in node if part.tag in {"p", "sec"}]
    return [s for s in sections if s["text"] and s["heading"].casefold() != "supplementary information"]


# -- Rights ---------------------------------------------------------------------------

def _licence(full: Optional[Dict[str, Any]]) -> Dict[str, Any]:
    """The article's Creative Commons licence, when the text and the dataset agree on it."""
    unknown = {"name": "", "url": "", "open": False}
    if full is None:
        return unknown
    permissions = full["root"].find("./front/article-meta/permissions")
    urls = [] if permissions is None else re.findall(
        r"creativecommons\.org/(licenses/[a-z-]+/[\d.]+|publicdomain/zero/[\d.]+)",
        ET.tostring(permissions, encoding="unicode").lower())
    paths = {path.rstrip("./") for path in urls}
    # BioMed Central adds a CC0 waiver for the data to the licence of the article. The licence counts.
    paths = {path for path in paths if not path.startswith("publicdomain")} or paths
    if len(paths) != 1:
        return unknown
    path = paths.pop()
    name = "CC0" if path.startswith("publicdomain") else "CC " + path.split("/")[1].upper()
    declared = str(full["info"].get("license_code") or "").upper()
    if declared != name:
        return unknown
    return {"name": f"{name} {path.rsplit('/', 1)[1]}", "url": f"https://creativecommons.org/{path}/", "open": True}


def open_pdf(full: Optional[Dict[str, Any]], licence: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """The publisher's PDF in the open dataset, when its licence lets anyone keep a copy."""
    if full is None or not licence["open"] or full["info"].get("is_retracted"):
        return None
    found = re.fullmatch(r"s3://pmc-oa-opendata/((PMC\d+)\.\d+/(PMC\d+\.\d+\.pdf))\?md5=([0-9a-f]{32})",
                         str(full["info"].get("pdf_url") or ""))
    if not found:
        return None
    source, pmcid, name, md5 = found.groups()
    return {"pmcid": pmcid, "source": source, "md5": md5, "bytes": full["files"].get(name, 0),
            "url": f"{PMC_BUCKET}/{urllib.parse.quote(source)}", "licence": [licence["name"], licence["url"]]}


# -- Figures --------------------------------------------------------------------------

def read_figures(full: Dict[str, Any], licence: Dict[str, Any]) -> List[Dict[str, Any]]:
    """Every captioned figure and table, with its image only where the licence covers it."""
    root, pmcid = full["root"], full["base"].split(".")[0]
    skipped = {node for sub in root.iter("sub-article") for node in sub.iter()}
    figures = []
    for node in root.iter():
        if node.tag not in {"fig", "table-wrap"} or node in skipped:
            continue
        caption = " ".join(filter(None, (_text(part) for part in node.findall("./caption/*"))))
        label = _text(node.find("label"))
        if not caption:
            continue
        credit = " ".join([caption, *(_text(n) for n in node.iter() if n.tag in {"attrib", "permissions"})])
        third_party = _matches(THIRD_PARTY, credit) or (["permissions"] if node.find(".//permissions") is not None else [])
        graphic = node.find(".//graphic")
        name = (graphic.get(XLINK_HREF) or "") if graphic is not None else ""
        name = next((c for c in (name, *(name + s for s in IMAGE_SUFFIXES))
                     if c in full["files"] and c.lower().endswith(IMAGE_SUFFIXES)), "")
        is_table = node.tag == "table-wrap"
        may_show = bool(name) and licence["open"] and not third_party
        anchor = node.get("id") or ""
        figures.append({
            "label": label or ("Table" if is_table else "Figure"), "caption": caption, "is_table": is_table,
            "page_url": f"https://pmc.ncbi.nlm.nih.gov/articles/{pmcid}/"
                        + (f"#{urllib.parse.quote(anchor)}" if anchor else ""),
            "image_url": f"{PMC_BUCKET}/{full['base']}/{urllib.parse.quote(name)}" if may_show else "",
            "image_status": "shown" if may_show else "third_party" if third_party else
                            "table" if is_table and not name else "no_open_licence" if not licence["open"] else "no_file",
            "third_party_words": third_party,
            "suggested": classify_caption(caption, is_table=is_table),
        })
    return figures


def _figures(full: Dict[str, Any], article: Dict[str, Any], licence: Dict[str, Any]) -> List[Dict[str, Any]]:
    figures = read_figures(full, licence)
    for figure in figures:
        figure["draft"], figure["draft_problem"] = _draft(figure, article, licence)
        figure["needs_person"] = _needs_person(figure["suggested"])
    return figures


def _needs_person(suggested: Dict[str, Any]) -> List[str]:
    """Fields the caption did not settle. The other labels still need checking too."""
    missing = [name for name in ("visual_type", "modality") if not suggested[name]]
    return missing + [name for name in ("anatomy_regions", "age_groups", "diagnostic_tasks") if not suggested[name]]


def _draft(figure, article, licence) -> Tuple[Dict[str, Any], str]:
    """A VKI record in DRAFT that a person completes and submits. It claims nothing verified."""
    suggested = figure["suggested"]
    values = lambda name: [item["value"] for item in suggested[name]]
    one = lambda name: suggested[name]["value"] if suggested[name] else ""
    number = re.sub(r"^(?:fig(?:ure)?s?\.?|table)\s*", "", figure["label"], flags=re.IGNORECASE).strip(" .:")
    digest = hashlib.sha256(f"{article['doi']}|{figure['label']}|{figure['caption']}".encode("utf-8")).hexdigest()
    draft = {
        "id": f"SANA-VIS-D04-{int(digest, 16) % 1_000_000:06d}", "title": f"{figure['label']}: {article['title']}",
        "primary_domain": "D04", "visual_type": one("visual_type"), "modality": one("modality"),
        "age_groups": values("age_groups"), "anatomy": [], "clinical_concepts": [],
        "diagnostic_tasks": values("diagnostic_tasks"), "original_caption": figure["caption"],
        "sana_annotation": "Automatic draft: labels suggested from words in the caption, not reviewed by a person.",
        "article_title": article["title"], "journal_title": article["journal"], "publication_year": article["year"],
        "source_url": f"https://doi.org/{article['doi']}", "figure_number": number or figure["label"],
        "anatomy_regions": values("anatomy_regions"), "cross_cutting_domains": values("cross_cutting_domains"),
        "article_doi": article["doi"], "article_pmid": article["pmid"] or None,
        "figure_source_url": figure["page_url"], "license_name": licence["name"] or None,
        "license_url": licence["url"] or None, "tags": ["automatic-draft"],
    }
    try:
        VisualAsset.from_dict(draft)
        return draft, ""
    except VisualValidationError as exc:
        return draft, str(exc)


def _doi_of(pmid: str, fetch: Fetch, database: str = "pubmed") -> str:
    query = _provider_params("PUBMED", {"db": database, "id": pmid, "retmode": "json"})
    answer = _json(fetch(EUTILS + "esummary.fcgi?" + urllib.parse.urlencode(query))[0], "PubMed")
    record = (answer.get("result") or {}).get(pmid) or {}
    doi = next((i.get("value") for i in record.get("articleids") or [] if i.get("idtype") == "doi"), None)
    if not doi:
        raise IntakeError("PubMed gives no DOI for this article, so Crossref cannot confirm it")
    return parse_doi(doi)


def _doi_of_item(pii: str, fetch: Fetch) -> str:
    query = _provider_params("CROSSREF", {"filter": "alternative-id:" + pii, "rows": "2", "select": "DOI"})
    items = (_json(fetch("https://api.crossref.org/works?" + urllib.parse.urlencode(query))[0], "Crossref").get("message") or {}).get("items") or []
    if len(items) != 1:
        raise IntakeError("no DOI in this link")
    return parse_doi(items[0].get("DOI"))


def _find_doi(reference: Any, fetch: Fetch):
    """The DOI behind whatever the reader pasted, with the full text if that is where it was found."""
    kind, name = parse_reference(reference)
    if kind == "pmid":
        return _doi_of(name, fetch), (None, None)
    if kind == "pii":
        return _doi_of_item(name, fetch), (None, None)
    if kind == "pmcid":
        try:
            full = _open_full_text(name, "", fetch)
        except (IntakeError, ProvenanceError):
            full = None, None
        if full[0] and full[0]["info"].get("doi"):
            return parse_doi(full[0]["info"]["doi"]), full
        return _doi_of(name[3:], fetch, "pmc"), (None, None)
    return name, (None, None)


def describe_source(doi: Any, *, fetch: Optional[Fetch] = None) -> Dict[str, Any]:
    """Title and year of one article, for citing it as a source."""
    fetch = fetch or _http_get
    article = _crossref(_find_doi(doi, fetch)[0], fetch)[0]
    return {name: article[name] for name in ("doi", "title", "journal", "year")}


def find_by_title(title: Any, *, fetch: Optional[Fetch] = None) -> List[Dict[str, Any]]:
    """The closest titles in Crossref, for a person to choose from. A match proves nothing."""
    words = re.sub(r"\s+", " ", str(title or "")).strip()
    if not 5 <= len(words) <= 300:
        raise IntakeError("enter a title of 5 to 300 characters")
    query = _provider_params("CROSSREF", {"query.bibliographic": words, "rows": "6", "filter": "type:journal-article",
                                          "select": "DOI,title,container-title,issued"})
    answer = _json((fetch or _http_get)("https://api.crossref.org/works?" + urllib.parse.urlencode(query))[0], "Crossref")
    found = []
    for item in (answer.get("message") or {}).get("items") or []:
        if item.get("DOI") and item.get("title"):
            year = ((item.get("issued") or {}).get("date-parts") or [[None]])[0]
            found.append({"doi": item["DOI"].lower(), "title": html.unescape(re.sub(r"<[^>]+>", "", item["title"][0])).strip(),
                          "journal": html.unescape((item.get("container-title") or [""])[0]), "year": year[0] if year else None})
    return found


# -- The whole reading ----------------------------------------------------------------

def _identity_differences(first: Dict[str, Any], second: Dict[str, Any]) -> List[str]:
    differences = []
    if second["doi"] != first["doi"]:
        differences.append("doi")
    if normalize_title(first["title"]) != normalize_title(second["title"]):
        differences.append("title")
    if not linked_issns(first, second) and normalize_title(first["journal"]) != normalize_title(second["journal"]):
        differences.append("journal")
    if first["year"] not in second["years"][:1]:
        differences.append("year")
    return differences


def analyze_article(doi: Any, *, fetch: Optional[Fetch] = None) -> Dict[str, Any]:
    """Read one article from Crossref, PubMed and the PMC open-access dataset, given its DOI, PMID, PMCID or a link.

    A source that cannot be reached is named in the result; the others are still read.
    """
    fetch = fetch or _http_get
    doi, (full, full_source) = _find_doi(doi, fetch)
    problems: List[Dict[str, str]] = []

    def attempt(provider, read):
        try:
            return read(doi, fetch)
        except ProvenanceError as exc:
            if "status=404" in str(exc):
                raise
            problems.append({"provider": provider, "problem": str(exc)})
            return None, None

    crossref, crossref_source = attempt("Crossref", _crossref)
    if crossref and crossref["doi"] != doi:
        if not crossref["moved"]:
            raise IntakeError("Crossref returned a different DOI")
        doi, full, full_source = parse_doi(crossref["doi"]), None, None
    pubmed, pubmed_source = attempt("PubMed", _pubmed)
    full_problem = ""
    if full is None:
        try:
            full, full_source = _open_full_text(pubmed["pmcid"] if pubmed else "", doi, fetch)
        except (IntakeError, ProvenanceError) as exc:
            full_problem = str(exc)
    if crossref is None and pubmed is None and full is None:
        raise ProvenanceError("; ".join(f"{entry['provider']}: {entry['problem']}" for entry in problems)
                              or "no source describes this article")
    described = crossref or ({**pubmed, "year": pubmed["years"][0] if pubmed["years"] else None, "publisher": ""} if pubmed else _pmc_article(full))
    article = {
        "doi": doi, "pmid": pubmed["pmid"] if pubmed else "",
        "pmcid": pubmed["pmcid"] if pubmed else full["base"].split(".")[0] if full else "",
        **{name: described[name] for name in ("title", "journal", "year", "authors", "publisher")},
    }
    licence = _licence(full)

    abstract, abstract_source = (pubmed["abstract"], "PubMed") if pubmed else ([], "")
    if not abstract and full is not None:
        abstract, abstract_source = _pmc_abstract(full["root"]), "PMC"
    if not abstract and crossref and crossref["abstract"]:
        abstract, abstract_source = [{"heading": "", "text": crossref["abstract"]}], "Crossref"

    subject = " ".join([article["title"], *(s["text"] for s in abstract), *(pubmed["mesh"] if pubmed else [])])
    pediatric = _matches(PEDIATRIC, subject)
    compared = crossref is not None and pubmed is not None
    differences = _identity_differences(crossref, pubmed) if compared else []
    # Some publishers give Crossref only the print date. That is the same article with an
    # unsettled first-publication year: the formal verification still needs a person's decision.
    dates_only = differences == ["year"] and crossref["year"] in pubmed["years"]
    retracted = bool(pubmed and pubmed["retracted"]) or bool(full and full["info"].get("is_retracted"))
    return {
        "format": FORMAT, "version": 1, "status": "DRAFT_FOR_HUMAN_REVIEW",
        "article": article,
        "abstract": {"sections": abstract, "source": abstract_source if abstract else ""},
        "licence": licence,
        "checks": {
            "identity": {"state": "unknown" if not compared else "person" if dates_only else "fail" if differences else "pass",
                         "details": [str(crossref["year"]), str(pubmed["years"][0])] if dates_only else differences or [entry["provider"] for entry in problems]},
            "retraction": {"state": "fail" if retracted else "unknown" if pubmed is None and full is None else "pass", "details": []},
            "pediatric": {"state": "pass" if pediatric else "unknown", "details": pediatric[:5]},
            "licence": {"state": "pass" if licence["open"] else "unknown", "details": [licence["name"]] if licence["open"] else []},
            "journal_ranking": {"state": "person", "details": []},
            "scientific_review": {"state": "person", "details": []},
        },
        "pdf": open_pdf(full, licence),
        "full_text": {"available": full is not None, "problem": full_problem},
        "figures": _figures(full, article, licence) if full is not None else [],
        "problems": problems,
        "sources": [source for source in (crossref_source, pubmed_source, full_source) if source],
    }
