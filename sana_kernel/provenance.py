from __future__ import annotations

import csv
import hashlib
import html
from html.parser import HTMLParser
import io
import json
import os
import re
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from email.utils import parsedate_to_datetime
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
import unicodedata


class ProvenanceError(ValueError):
    """Raised when independent scholarly provenance cannot be established."""


class ProviderPaused(ProvenanceError):
    """The provider refuses this computer, and is not asked again before the time it was given."""


MAX_SNAPSHOT_BYTES = 2_000_000
USER_AGENT = "SANA-VKI-Provenance/1.1"
_PROVIDER_LOCK = threading.Lock()
_PROVIDER_NEXT_ALLOWED: Dict[str, float] = {}
# A reader waits for the sections of a poster, so EPOS is asked a little faster than an unknown
# site; what is read in the background pauses longer on top of this.
# NCBI allows 3 requests a second from one address, for all programs on it together: at one a second,
# a second copy of this program or another tool still fits. Europe PMC allows 10 a second.
_PROVIDER_INTERVALS = {"eutils.ncbi.nlm.nih.gov": 1.0, "www.ebi.ac.uk": 1.0, "api.crossref.org": 1.0, "epos.myesr.org": 0.4,
                       "pmc-oa-opendata.s3.amazonaws.com": 0.005}
_PROVIDER_MAX_RETRIES = 2
_PROVIDER_REQUEST_STATE = threading.local()
# How long a provider is left alone: after it blocked this address, and after it kept answering "too many requests".
BLOCKED_SECONDS, BUSY_SECONDS, LONGEST_WAIT = 24 * 3600, 600, 30.0
_PAUSES: Dict[str, float] = {}
_PAUSE_FOLDER: Optional[Path] = None


def remember_pauses(folder: Optional[Path]) -> None:
    """Keep pauses in files, so that they outlast this program and count for its other copies.

    One file for each host, so that two copies never write over each other's pauses.
    """
    global _PAUSE_FOLDER
    _PAUSE_FOLDER = folder


def _paused_until(host: str) -> float:
    """The time before which the host is not asked, or 0."""
    times = [_PAUSES.get(host, 0.0)]
    if _PAUSE_FOLDER is not None:
        try:
            times.append(float((_PAUSE_FOLDER / f"{host}.txt").read_text(encoding="utf-8")))
        except (OSError, ValueError):
            pass
    now = time.time()
    # A time further away than any pause is a fault of the clock or the file.
    return max((until for until in times if now < until <= now + BLOCKED_SECONDS), default=0.0)


def pause_provider(host: str, seconds: float) -> None:
    with _PROVIDER_LOCK:
        until = _PAUSES[host] = max(time.time() + min(seconds, BLOCKED_SECONDS), _paused_until(host))
        if _PAUSE_FOLDER is None:
            return
        file = _PAUSE_FOLDER / f"{host}.txt"
        partial = _PAUSE_FOLDER / f"{host}.{os.getpid()}.part"
        for _ in range(5):
            try:
                _PAUSE_FOLDER.mkdir(parents=True, exist_ok=True)
                partial.write_text(str(until), encoding="utf-8")
                os.replace(partial, file)
                return
            except OSError:  # Windows refuses while another copy reads the file.
                time.sleep(0.05)
        # The pause still holds in this program.


def _refuse_while_paused(host: str) -> None:
    until = _paused_until(host)
    if until:
        when = datetime.fromtimestamp(until, timezone.utc).isoformat(timespec="minutes")
        raise ProviderPaused(f"{host} refused this computer; it is not asked again before {when}")


def _provider_transport_metadata() -> Dict[str, Any]:
    return dict(getattr(_PROVIDER_REQUEST_STATE, "last", {}))


def _provider_contact_email() -> str:
    email = os.environ.get("SANA_PROVENANCE_CONTACT_EMAIL", "").strip()
    if (len(email) > 254 or not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email)):
        raise ProvenanceError(
            "SANA_PROVENANCE_CONTACT_EMAIL must be configured with a valid operational contact email"
        )
    return email


def _provider_params(provider: str, params: Dict[str, str]) -> Dict[str, str]:
    contact = _provider_contact_email()
    result = dict(params)
    if provider == "PUBMED":
        result.update({"tool": "SANA-VKI", "email": contact})
        api_key = os.environ.get("NCBI_API_KEY", "").strip()
        if api_key:
            if not re.fullmatch(r"[A-Za-z0-9_-]{20,64}", api_key):
                raise ProvenanceError("NCBI_API_KEY has an invalid format")
            result["api_key"] = api_key
    elif provider == "CROSSREF":
        result["mailto"] = contact
    return result


def _pace_provider(host: str) -> None:
    interval = _PROVIDER_INTERVALS.get(host, 1.0)
    now = time.monotonic()
    with _PROVIDER_LOCK:
        scheduled = max(now, _PROVIDER_NEXT_ALLOWED.get(host, 0.0))
        _PROVIDER_NEXT_ALLOWED[host] = scheduled + interval
    if scheduled > now:
        time.sleep(scheduled - now)


def _safe_provider_url(url: str) -> str:
    parsed = urllib.parse.urlsplit(url)
    sensitive = {"api_key", "email", "mailto"}
    query = [
        (key, "[REDACTED]" if key.lower() in sensitive else value)
        for key, value in urllib.parse.parse_qsl(parsed.query, keep_blank_values=True)
    ]
    return urllib.parse.urlunsplit((
        parsed.scheme, parsed.netloc, parsed.path,
        urllib.parse.urlencode(query), parsed.fragment,
    ))


def _asked_wait(headers: Any) -> Optional[float]:
    """The seconds that the provider asks to wait, if it says so."""
    value = headers.get("Retry-After") if headers is not None else None
    if value:
        try:
            return max(0.0, float(value))
        except (TypeError, ValueError):
            try:
                return max(0.0, (parsedate_to_datetime(value) - datetime.now(timezone.utc)).total_seconds())
            except (TypeError, ValueError, OverflowError):
                pass
    return None


def _retry_delay(headers: Any, attempt: int) -> float:
    asked = _asked_wait(headers)
    return min(8.0, 0.5 * (2 ** attempt)) if asked is None else min(LONGEST_WAIT, asked)


def _now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _norm(value: Any) -> str:
    if value is None:
        return ""
    return re.sub(r"\s+", " ", str(value)).strip().casefold()


def normalize_title(value: Any) -> str:
    """Compare article titles across providers without loosening what they say.

    PubMed closes titles with a full stop and Crossref embeds markup such as <i>;
    dash and quote glyphs differ too. The words themselves must still match exactly.
    """
    text = unicodedata.normalize("NFKC", html.unescape(str(value or "")))
    text = re.sub(r"</?(?:i|b|em|strong|sub|sup|scp|jats:[a-z-]+)\b[^<>]*>", "", text, flags=re.IGNORECASE)
    text = re.sub("[\u2010-\u2015\u2212]", "-", text)
    text = re.sub("[\u2018\u2019]", "'", text)
    text = re.sub("[\u201c\u201d]", '"', text)
    return _norm(text).rstrip(". ")


def _issn(value: Any) -> str:
    return re.sub(r"[^0-9X]", "", str(value or "").upper())


def _issn_set(record: Dict[str, Any]) -> set:
    values = record.get("issn") or []
    return {_issn(value) for value in (values if isinstance(values, list) else [values])} - {""}


def linked_issns(first: Dict[str, Any], second: Dict[str, Any]) -> set:
    """All ISSNs of one journal, when two providers share at least one of them.

    Print and electronic ISSNs name the same journal and a provider may list only one.
    """
    one, other = _issn_set(first), _issn_set(second)
    return one | other if one & other else set()


def journal_matches(record: Dict[str, Any], journal_title: str, journal_issn: Optional[str],
                    issns: set) -> bool:
    """Same journal by title or, where PubMed styles the title differently, by linked ISSN."""
    if not record.get("journal"):
        return False
    return (normalize_title(record["journal"]) == normalize_title(journal_title)
            or bool(journal_issn) and _issn(journal_issn) in issns)


def _json_snapshot(provider: str, request_url: str, final_url: str, body: bytes,
                   normalized: Dict[str, Any], retrieved_at: str) -> Dict[str, Any]:
    if len(body) > MAX_SNAPSHOT_BYTES:
        raise ProvenanceError("provider response exceeds the 2 MB metadata snapshot limit")
    return {
        "provider": provider,
        "request_url": request_url,
        "final_url": final_url,
        "retrieved_at": retrieved_at,
        "http_status": 200,
        "content_type": "application/json" if body.lstrip().startswith((b"{", b"[")) else "application/xml",
        "payload_sha256": hashlib.sha256(body).hexdigest(),
        "source_response_sha256": hashlib.sha256(body).hexdigest(),
        "snapshot_payload": body.decode("utf-8", errors="strict"),
        "normalized_payload": normalized,
    }


class _NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    """Refuse redirects to another address, so query credentials cannot be forwarded elsewhere.

    Within the same HTTPS origin they are followed: Crossref answers that way for a DOI that
    was merged into another one.
    """

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        old, new = urllib.parse.urlsplit(req.full_url), urllib.parse.urlsplit(newurl)
        if (new.scheme, new.netloc) != ("https", old.netloc):
            # NCBI sends a blocked address here. Asking on would only prolong the block.
            blocked = new.hostname == "misuse.ncbi.nlm.nih.gov"
            if blocked:
                pause_provider(old.hostname, BLOCKED_SECONDS)
            # The host alone: the query may hold the contact address.
            raise (ProviderPaused if blocked else ProvenanceError)(
                f"provider redirects are not permitted: {old.hostname} sent the request to {new.scheme}://{new.hostname}")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def parse_xml(body: bytes) -> ET.Element:
    """Parse a provider answer. Entity declarations are refused: they can expand without limit."""
    if b"<!ENTITY" in body:
        raise ProvenanceError("XML with entity declarations is not accepted")
    return ET.fromstring(body)  # nosec B314 - entity declarations are refused above


def _http_get(url: str, headers: Optional[Dict[str, str]] = None,
              timeout: int = 15) -> Tuple[bytes, str, str]:
    parsed = urllib.parse.urlsplit(url)
    if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password:
        raise ProvenanceError("provenance source must use HTTPS without embedded credentials")
    if parsed.hostname in {"api.crossref.org", "eutils.ncbi.nlm.nih.gov"}:
        _provider_contact_email()
    request = urllib.request.Request(
        url, headers={"Accept": "application/json, application/xml, text/csv;q=0.9, */*;q=0.1",
                      "User-Agent": USER_AGENT, **(headers or {})}
    )
    opener = urllib.request.build_opener(_NoRedirectHandler())
    retry_statuses = []
    retry_delays = []
    for attempt in range(_PROVIDER_MAX_RETRIES + 1):
        _refuse_while_paused(parsed.hostname)
        _pace_provider(parsed.hostname)
        # Another thread may have been refused while this one waited its turn.
        _refuse_while_paused(parsed.hostname)
        try:
            with opener.open(request, timeout=timeout) as response:
                final_url = response.geturl()
                final = urllib.parse.urlsplit(final_url)
                if (final.scheme != "https" or final.hostname != parsed.hostname
                        or final.port != parsed.port):
                    raise ProvenanceError("provider redirected outside its verified HTTPS origin")
                body = response.read(MAX_SNAPSHOT_BYTES + 1)
                if len(body) > MAX_SNAPSHOT_BYTES:
                    raise ProvenanceError("provider response exceeds the 2 MB metadata snapshot limit")
                _PROVIDER_REQUEST_STATE.last = {
                    "host": parsed.hostname,
                    "attempt_count": attempt + 1,
                    "retry_statuses": retry_statuses,
                    "retry_delays_seconds": retry_delays,
                    "final_http_status": 200,
                    "outcome": "success",
                }
                return body, final_url, response.headers.get("Content-Type", "")
        except urllib.error.HTTPError as exc:
            status = int(exc.code)
            retryable = status in {429, 500, 502, 503, 504}
            asked = _asked_wait(exc.headers) if retryable else None
            if asked is not None and asked > LONGEST_WAIT:
                pause_provider(parsed.hostname, asked)
                retryable = False  # Asking earlier than the provider allows is what leads to a block.
            elif status == 429 and attempt >= _PROVIDER_MAX_RETRIES:
                pause_provider(parsed.hostname, BUSY_SECONDS)
            if not retryable or attempt >= _PROVIDER_MAX_RETRIES:
                _PROVIDER_REQUEST_STATE.last = {
                    "host": parsed.hostname,
                    "attempt_count": attempt + 1,
                    "retry_statuses": retry_statuses,
                    "retry_delays_seconds": retry_delays,
                    "final_http_status": status,
                    "outcome": "http_error",
                }
                raise ProvenanceError(f"provider HTTP failure: status={status}; retryable={retryable}") from exc
            delay = _retry_delay(exc.headers, attempt)
            retry_statuses.append(status)
            retry_delays.append(delay)
            time.sleep(delay)
        except ProvenanceError:
            _PROVIDER_REQUEST_STATE.last = {
                "host": parsed.hostname,
                "attempt_count": attempt + 1,
                "retry_statuses": retry_statuses,
                "retry_delays_seconds": retry_delays,
                "outcome": "rejected",
            }
            raise
        except (urllib.error.URLError, TimeoutError, OSError) as exc:
            if attempt >= _PROVIDER_MAX_RETRIES:
                reason = getattr(exc, "reason", exc)
                _PROVIDER_REQUEST_STATE.last = {
                    "host": parsed.hostname,
                    "attempt_count": attempt + 1,
                    "retry_statuses": retry_statuses,
                    "retry_delays_seconds": retry_delays,
                    "outcome": "transport_error",
                    "error_type": type(reason).__name__,
                }
                raise ProvenanceError(f"provider transport failure after {attempt + 1} attempts: {type(reason).__name__}") from exc
            delay = _retry_delay(None, attempt)
            retry_statuses.append("TRANSPORT")
            retry_delays.append(delay)
            time.sleep(delay)
        except Exception as exc:
            _PROVIDER_REQUEST_STATE.last = {
                "host": parsed.hostname,
                "attempt_count": attempt + 1,
                "retry_statuses": retry_statuses,
                "retry_delays_seconds": retry_delays,
                "outcome": "request_error",
                "error_type": type(exc).__name__,
            }
            raise ProvenanceError(f"provider request failed: {type(exc).__name__}") from exc
    raise ProvenanceError("provider request exhausted bounded retries")


def _crossref_record(doi: str, timeout: int = 15) -> Tuple[Dict[str, Any], Dict[str, Any]]:
    encoded = urllib.parse.quote(doi, safe="")
    url = "https://api.crossref.org/works/" + encoded + "?" + urllib.parse.urlencode(_provider_params("CROSSREF", {}))
    retrieved = _now()
    body, final_url, content_type = _http_get(url, timeout=timeout)
    transport = _provider_transport_metadata()
    try:
        payload = json.loads(body.decode("utf-8"))
        message = payload["message"]
        titles = message.get("title") or []
        journals = message.get("container-title") or []
        date_fields = {}
        for field in ("published-online", "published-print", "issued"):
            parts = (message.get(field) or {}).get("date-parts") or []
            if parts and parts[0]:
                values = parts[0]
                date_fields[field] = {
                    "year": int(values[0]),
                    "month": int(values[1]) if len(values) > 1 else None,
                    "day": int(values[2]) if len(values) > 2 else None,
                    "precision": ("day" if len(values) > 2 else "month" if len(values) > 1 else "year"),
                }
        canonical_date = date_fields.get("published-online") or date_fields.get("published-print") or date_fields.get("issued")
        year = canonical_date["year"] if canonical_date else None
        normalized = {
            "doi": str(message.get("DOI", "")).lower(),
            "title": titles[0] if titles else "",
            "journal": journals[0] if journals else "",
            "publication_year": year,
            "publication_date_policy": "first_publication_online_then_print_then_issued",
            "publication_dates": date_fields,
            "issn": message.get("ISSN", []),
            "publisher": message.get("publisher"),
            "type": message.get("type"),
        }
    except Exception as exc:
        raise ProvenanceError("Crossref response is not a valid work metadata record") from exc
    snapshot_body = json.dumps(normalized, ensure_ascii=False, sort_keys=True).encode("utf-8")
    snap = _json_snapshot("CROSSREF", _safe_provider_url(url), _safe_provider_url(final_url), snapshot_body, normalized, retrieved)
    snap["source_response_sha256"] = hashlib.sha256(body).hexdigest()
    snap["transport"] = transport
    snap["content_type"] = "application/json"
    return normalized, snap


def _pubmed_record(pmid: Optional[str] = None, doi: Optional[str] = None,
                    timeout: int = 15) -> Tuple[Dict[str, Any], Dict[str, Any]]:
    """Resolve a PubMed record by PMID or DOI and snapshot the canonical EFetch record."""
    lookup_url = None
    lookup_final_url = None
    lookup_sha256 = None
    lookup_transport = None
    if pmid:
        if not re.fullmatch(r"\d+", str(pmid)):
            raise ProvenanceError("PubMed lookup requires a numeric PMID")
    elif doi:
        # PubMed DOI lookup is a separate provider reconciliation, not a Crossref-only pass.
        lookup_url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?" + urllib.parse.urlencode(
            _provider_params("PUBMED", {
                "db": "pubmed", "term": '"' + doi.replace('"', '') + '"[AID]',
                "retmode": "json", "retmax": "2",
            })
        )
        lookup_body, lookup_final, _ = _http_get(lookup_url, timeout=timeout)
        lookup_transport = _provider_transport_metadata()
        lookup_final_url = lookup_final
        try:
            search_payload = json.loads(lookup_body.decode("utf-8"))
            identifiers = search_payload["esearchresult"]["idlist"]
        except Exception as exc:
            raise ProvenanceError("PubMed DOI lookup returned an invalid ESearch response") from exc
        if len(identifiers) != 1:
            raise ProvenanceError("PubMed DOI lookup must resolve to exactly one article")
        pmid = str(identifiers[0])
        if not re.fullmatch(r"\d+", pmid):
            raise ProvenanceError("PubMed DOI lookup returned an invalid PMID")
        lookup_sha256 = hashlib.sha256(lookup_body).hexdigest()
    else:
        raise ProvenanceError("PubMed verification requires a PMID or DOI")

    query = urllib.parse.urlencode(_provider_params("PUBMED", {"db": "pubmed", "id": pmid, "retmode": "xml"}))
    url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?" + query
    retrieved = _now()
    body, final_url, content_type = _http_get(url, timeout=timeout)
    transport = _provider_transport_metadata()
    try:
        root = parse_xml(body)
        article = root.find(".//PubmedArticle")
        if article is None:
            raise ValueError("PubMed article not found")
        title_node = article.find(".//ArticleTitle")
        journal_node = article.find(".//Journal/Title")
        title = "".join(title_node.itertext()) if title_node is not None else ""
        journal = "".join(journal_node.itertext()) if journal_node is not None else ""
        date_fields = {}
        article_date = article.find(".//Article/ArticleDate")
        if article_date is not None:
            y = article_date.findtext("Year")
            m = article_date.findtext("Month")
            d = article_date.findtext("Day")
            date_type = (article_date.attrib.get("DateType") or "").strip().lower()
            if y and y.isdigit():
                key = "article_date_electronic" if date_type == "electronic" else (
                    "article_date_print" if date_type == "print" else "article_date_unspecified"
                )
                date_fields[key] = {
                    "year": int(y), "month": int(m) if m and m.isdigit() else None,
                    "day": int(d) if d and d.isdigit() else None,
                    "precision": "day" if d and d.isdigit() else "month" if m and m.isdigit() else "year",
                    "date_type": date_type or "unspecified",
                }
        issue_date = article.find(".//Journal/JournalIssue/PubDate")
        if issue_date is not None:
            y = issue_date.findtext("Year")
            if not y:
                medline = issue_date.findtext("MedlineDate") or ""
                match = re.search(r"(19|20)\d{2}", medline)
                y = match.group(0) if match else None
            m = issue_date.findtext("Month")
            d = issue_date.findtext("Day")
            if y and str(y).isdigit():
                date_fields["journal_issue_date"] = {
                    "year": int(y), "month": int(m) if m and m.isdigit() else None,
                    "day": int(d) if d and d.isdigit() else None,
                    "precision": "day" if d and d.isdigit() else "month" if m and m.isdigit() else "year",
                }
        medline_date = article.findtext(".//PubDate/MedlineDate") or ""
        match = re.search(r"(19|20)\d{2}", medline_date)
        if match:
            date_fields["medline_date"] = {"year": int(match.group(0)), "precision": "year_or_range"}
        canonical_date = date_fields.get("article_date_electronic") or date_fields.get("journal_issue_date") or date_fields.get("article_date_print") or date_fields.get("article_date_unspecified") or date_fields.get("medline_date")
        year_match = canonical_date["year"] if canonical_date else None
        doi_value = ""
        for node in article.findall(".//ELocationID"):
            if node.attrib.get("EIdType", "").lower() == "doi":
                doi_value = (node.text or "").strip()
                break
        # Only the article's own list: the reference list below it holds other articles' DOIs.
        for node in article.findall("./PubmedData/ArticleIdList/ArticleId"):
            if node.attrib.get("IdType", "").lower() == "doi":
                doi_value = (node.text or "").strip()
                break
        pmid_node = article.find(".//MedlineCitation/PMID")
        normalized = {
            "pmid": (pmid_node.text or "").strip() if pmid_node is not None else str(pmid),
            "doi": doi_value.lower(),
            "title": title,
            "journal": journal,
            "issn": [node.text.strip() for path in (".//Journal/ISSN", ".//MedlineJournalInfo/ISSNLinking")
                     for node in article.findall(path) if node.text and node.text.strip()],
            "publication_year": int(year_match) if year_match else None,
            "publication_date_policy": "first_publication_article_date_then_journal_issue_then_medline",
            "publication_dates": date_fields,
        }
    except Exception as exc:
        raise ProvenanceError("PubMed response is not a valid article record") from exc
    snapshot_body = json.dumps(normalized, ensure_ascii=False, sort_keys=True).encode("utf-8")
    snap = _json_snapshot("PUBMED", _safe_provider_url(url), _safe_provider_url(final_url), snapshot_body, normalized, retrieved)
    snap["source_response_sha256"] = hashlib.sha256(body).hexdigest()
    snap["transport"] = transport
    snap["content_type"] = "application/json"
    if lookup_url:
        snap["normalized_payload"]["pubmed_doi_lookup"] = {
            "request_url": _safe_provider_url(lookup_url),
            "final_url": _safe_provider_url(lookup_final_url),
            "response_sha256": lookup_sha256,
            "transport": lookup_transport,
        }
        # Bind the DOI search evidence into the immutable sanitized snapshot hash.
        snapshot_body = json.dumps(snap["normalized_payload"], ensure_ascii=False, sort_keys=True).encode("utf-8")
        snap["snapshot_payload"] = snapshot_body.decode("utf-8")
        snap["payload_sha256"] = hashlib.sha256(snapshot_body).hexdigest()
    return normalized, snap

class _VisibleTextParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.urls = []
        self.ids = []
        self.figures = []
        self._figure = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("src", "data-src", "href"):
            value = attrs.get(key)
            if value:
                self.urls.append(value.strip())
                if self._figure is not None:
                    self._figure["urls"].append(value.strip())
        element_id = attrs.get("id")
        if element_id:
            self.ids.append(element_id.strip())
            if self._figure is not None:
                self._figure["ids"].append(element_id.strip())
        srcset = attrs.get("srcset", "")
        for candidate in srcset.split(","):
            value = candidate.strip().split(" ")[0] if candidate.strip() else ""
            if value:
                self.urls.append(value)
                if self._figure is not None:
                    self._figure["urls"].append(value)
        if tag.lower() == "figure":
            self._figure = {"parts": [], "urls": [], "ids": [element_id.strip()] if element_id else []}

    def handle_endtag(self, tag):
        if tag.lower() == "figure" and self._figure is not None:
            self.figures.append(self._figure)
            self._figure = None

    def handle_data(self, data):
        if data and data.strip():
            self.parts.append(data.strip())
            if self._figure is not None:
                self._figure["parts"].append(data.strip())


def capture_figure_caption(asset: Any, timeout: int = 15) -> Dict[str, Any]:
    """Capture the publisher page hash and prove the declared image and caption co-occur."""
    if not asset.figure_source_url or not asset.original_caption or not asset.figure_number:
        raise ProvenanceError("figure source URL, figure number and original publisher caption are required")
    evidence_url = asset.figure_caption_evidence_url or asset.source_url
    source_parts = urllib.parse.urlsplit(asset.source_url)
    evidence_parts = urllib.parse.urlsplit(evidence_url)
    figure_parts = urllib.parse.urlsplit(asset.figure_source_url)
    if (not source_parts.hostname or evidence_parts.hostname != source_parts.hostname
            or evidence_parts.scheme != "https" or figure_parts.scheme != "https"
            or not figure_parts.hostname or figure_parts.username or figure_parts.password):
        raise ProvenanceError("figure and caption evidence must use secure URLs on the publisher origin")
    retrieved = _now()
    body, final_url, content_type = _http_get(evidence_url, timeout=timeout)
    final_parts = urllib.parse.urlsplit(final_url)
    if final_parts.hostname != source_parts.hostname:
        raise ProvenanceError("publisher figure-caption evidence redirected outside the article origin")
    if "html" not in content_type.lower() and not body.lstrip().lower().startswith((b"<!doctype html", b"<html")):
        raise ProvenanceError("figure-caption evidence must be a publisher HTML article page")
    try:
        parser = _VisibleTextParser()
        parser.feed(body.decode("utf-8", errors="strict"))
        parser.close()
    except Exception as exc:
        raise ProvenanceError("publisher figure-caption page could not be parsed") from exc
    page_text = _norm(" ".join(parser.parts))
    caption = _norm(asset.original_caption)
    target_url = urllib.parse.urljoin(final_url, asset.figure_source_url)
    page_urls = {urllib.parse.urljoin(final_url, value) for value in parser.urls}
    target_fragment = urllib.parse.urlsplit(target_url).fragment
    target_present = (target_fragment in parser.ids if target_fragment else target_url in page_urls)
    if not target_present:
        raise ProvenanceError("declared figure URL or figure anchor was not found in the publisher article page")
    if not caption or caption not in page_text:
        raise ProvenanceError("original publisher caption was not found verbatim in the captured article page")
    matching_figure = any(
        caption in _norm(" ".join(figure["parts"]))
        and (target_url in {urllib.parse.urljoin(final_url, value) for value in figure["urls"]}
             or (target_fragment and target_fragment in figure["ids"]))
        for figure in parser.figures
    )
    if parser.figures and not matching_figure:
        raise ProvenanceError("figure image and original caption are not associated within the same publisher figure")
    normalized = {
        "article_title": asset.article_title,
        "article_doi": asset.article_doi,
        "article_pmid": asset.article_pmid,
        "figure_number": asset.figure_number,
        "original_caption": asset.original_caption,
        "figure_source_url": asset.figure_source_url,
        "resolved_figure_url": target_url,
        "evidence_url": final_url,
        "publisher_host": source_parts.hostname,
    }
    snapshot_body = json.dumps(normalized, ensure_ascii=False, sort_keys=True).encode("utf-8")
    return {
        "provider": "PUBLISHER_FIGURE",
        "request_url": evidence_url,
        "final_url": final_url,
        "retrieved_at": retrieved,
        "http_status": 200,
        "content_type": "application/json",
        "payload_sha256": hashlib.sha256(snapshot_body).hexdigest(),
        "source_response_sha256": hashlib.sha256(body).hexdigest(),
        "snapshot_payload": snapshot_body.decode("utf-8"),
        "normalized_payload": normalized,
    }


def print_year_only(crossref: Dict[str, Any], pubmed: Dict[str, Any]) -> bool:
    """Crossref knows only the print year, and PubMed gives that same year for the printed issue.

    PubMed's earlier online date is then the first publication, and nothing else is in doubt.
    """
    printed = (pubmed.get("publication_dates") or {}).get("journal_issue_date") or {}
    return bool(crossref.get("publication_dates") and "published-online" not in crossref["publication_dates"]
                and crossref.get("publication_year") and crossref["publication_year"] == printed.get("year")
                and (pubmed.get("publication_year") or 0) < crossref["publication_year"])


def verify_article(asset: Any, timeout: int = 15, *,
                   confirm_print_year: bool = False) -> Tuple[Dict[str, Any], List[Dict[str, Any]]]:
    """Require independent Crossref AND PubMed reconciliation for every verified article.

    confirm_print_year is the verifier's own statement that the online year is the first one.
    """
    if not asset.article_doi and not asset.article_pmid:
        raise ProvenanceError("article DOI or PMID is required")

    crossref = None
    crossref_snapshot = None
    pubmed = None
    pubmed_snapshot = None
    if asset.article_doi:
        # Fail fast on a known DOI mismatch before making the second provider request.
        crossref, crossref_snapshot = _crossref_record(asset.article_doi, timeout)
        if not crossref.get("doi") or _norm(crossref["doi"]) != _norm(asset.article_doi):
            raise ProvenanceError("Crossref: DOI not independently confirmed")
        pubmed, pubmed_snapshot = _pubmed_record(
            pmid=asset.article_pmid, doi=None if asset.article_pmid else asset.article_doi,
            timeout=timeout,
        )
    else:
        # PMID-only input: PubMed resolves the DOI, which is then independently checked by Crossref.
        pubmed, pubmed_snapshot = _pubmed_record(pmid=asset.article_pmid, timeout=timeout)
        if _norm(pubmed.get("pmid")) != _norm(asset.article_pmid):
            raise ProvenanceError("PubMed: PMID not independently confirmed")
        doi = pubmed.get("doi")
        if not doi:
            raise ProvenanceError("PubMed record does not expose a DOI; Crossref cross-provider reconciliation is impossible")
        crossref, crossref_snapshot = _crossref_record(doi, timeout)

    records = [("Crossref", crossref), ("PubMed", pubmed)]
    issns = linked_issns(crossref, pubmed)
    print_year = print_year_only(crossref, pubmed)
    if print_year and not confirm_print_year:
        raise ProvenanceError(
            f"Crossref gives only the print year {crossref['publication_year']}, PubMed the first online year "
            f"{pubmed['publication_year']}; check the article and repeat with --confirm-print-year")
    mismatches: List[str] = []
    for provider, record in records:
        if not record.get("title") or not record.get("journal") or not record.get("publication_year"):
            mismatches.append(provider + ": incomplete bibliographic metadata")
        if record.get("title") and normalize_title(record["title"]) != normalize_title(asset.article_title):
            mismatches.append(provider + ": title mismatch")
        # Crossref carries the publisher's own journal title, so it must match as written.
        if record.get("journal") and not journal_matches(
                record, asset.journal_title, asset.journal_issn, issns if provider == "PubMed" else set()):
            mismatches.append(provider + ": journal mismatch")
        if (record.get("publication_year") and int(record["publication_year"]) != asset.publication_year
                and not (print_year and provider == "Crossref")):
            mismatches.append(provider + ": publication year mismatch")
        if asset.journal_issn and record.get("issn"):
            if _issn(asset.journal_issn) not in _issn_set(record) | issns:
                mismatches.append(provider + ": journal ISSN mismatch")
    resolved_doi = asset.article_doi or pubmed.get("doi")
    if not pubmed.get("pmid") or not re.fullmatch(r"\d+", str(pubmed["pmid"])):
        mismatches.append("PubMed: PMID not independently confirmed")
    if asset.article_pmid and _norm(pubmed.get("pmid")) != _norm(asset.article_pmid):
        mismatches.append("resolved PMID does not match the declared article_pmid")
    if not pubmed.get("doi") or _norm(pubmed["doi"]) != _norm(resolved_doi):
        mismatches.append("PubMed: DOI does not reconcile with Crossref")
    if asset.article_doi and _norm(crossref.get("doi")) != _norm(asset.article_doi):
        mismatches.append("resolved DOI does not match the declared article_doi")
    if _norm(crossref.get("doi")) != _norm(pubmed.get("doi")):
        mismatches.append("Crossref and PubMed disagree on DOI")
    if normalize_title(crossref.get("title")) != normalize_title(pubmed.get("title")):
        mismatches.append("Crossref and PubMed disagree on article title")
    if not issns and normalize_title(crossref.get("journal")) != normalize_title(pubmed.get("journal")):
        mismatches.append("Crossref and PubMed disagree on journal title")
    if crossref.get("publication_year") != pubmed.get("publication_year") and not print_year:
        mismatches.append("Crossref and PubMed disagree on canonical first-publication year")
    date_warning = None
    crossref_dates = crossref.get("publication_dates") or {}
    pubmed_dates = pubmed.get("publication_dates") or {}
    if crossref_dates and pubmed_dates and crossref_dates != pubmed_dates:
        date_warning = {
            "code": "PUBLICATION_DATE_VARIANCE",
            "message": "Provider publication date fields differ; canonical first-publication year was compared.",
            "crossref": crossref_dates,
            "pubmed": pubmed_dates,
        }
    if mismatches:
        raise ProvenanceError("; ".join(dict.fromkeys(mismatches)))
    return {
        "providers": ["Crossref", "PubMed"],
        "verified": True,
        "records": [crossref, pubmed],
        "publication_date_policy": "first_publication_year",
        "publication_date_warning": date_warning,
        "print_year_confirmed": print_year,
    }, [crossref_snapshot, pubmed_snapshot]

def _walk_dicts(value: Any):
    if isinstance(value, dict):
        yield value
        for child in value.values():
            yield from _walk_dicts(child)
    elif isinstance(value, list):
        for child in value:
            yield from _walk_dicts(child)


def _pick(record: Dict[str, Any], names: Tuple[str, ...]) -> Any:
    lower = {str(key).casefold().replace(" ", "_"): value for key, value in record.items()}
    for name in names:
        if name in lower and lower[name] not in (None, ""):
            return lower[name]
    return None


def _normalise_ranking_record(record: Dict[str, Any], system: str) -> Dict[str, Any]:
    aliases = {
        "issn": ("issn", "journal_issn", "journalissn", "print_issn", "eissn"),
        "journal_title": ("journal_title", "journaltitle", "title", "source_title", "sourcetitle", "journal"),
        "ranking_year": ("ranking_year", "rankingyear", "year", "jcr_year", "jcryear", "sjr_year", "sjryear"),
        "subject_category": ("subject_category", "subjectcategory", "category", "wos_category", "woscategory", "categories"),
        "quartile": ("quartile", "category_quartile", "categoryquartile", "quartile_in_category", "quartileincategory"),
        "metric_name": ("metric_name", "metricname", "metric", "indicator"),
        "metric_value": ("metric_value", "metricvalue", "metric_value_jif", "jif", "jci", "sjr"),
        "rank": ("rank", "category_rank", "categoryrank", "rank_in_category", "rankincategory"),
        "category_size": ("category_size", "categorysize", "total_in_category", "category_total", "categorytotal"),
    }
    out = {key: _pick(record, names) for key, names in aliases.items()}
    out["quartile_system"] = system
    if isinstance(out["issn"], list):
        out["issn"] = [str(value).strip() for value in out["issn"] if value]
    if isinstance(out["subject_category"], list):
        out["subject_category"] = out["subject_category"][0] if len(out["subject_category"]) == 1 else None
    if out["ranking_year"] is not None:
        out["ranking_year"] = int(str(out["ranking_year"])[:4])
    if out["rank"] is not None:
        out["rank"] = int(out["rank"])
    if out["category_size"] is not None:
        out["category_size"] = int(out["category_size"])
    if out["metric_value"] is not None:
        try:
            out["metric_value"] = float(out["metric_value"])
        except (TypeError, ValueError):
            out["metric_value"] = str(out["metric_value"])
    return out


class _SJRProfileParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tables = []
        self._table = None
        self._row = None
        self._cell = None
        self._h1 = False
        self.heading = []
        self.title = []
        self._title = False
        self.text = []

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        if tag == "table":
            self._table = []
        elif tag == "tr" and self._table is not None:
            self._row = []
        elif tag in {"td", "th"} and self._row is not None:
            self._cell = []
        elif tag == "h1":
            self._h1 = True
        elif tag == "title":
            self._title = True

    def handle_data(self, data):
        value = data.strip()
        if not value:
            return
        self.text.append(value)
        if self._cell is not None:
            self._cell.append(value)
        if self._h1:
            self.heading.append(value)
        if self._title:
            self.title.append(value)

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag in {"td", "th"} and self._cell is not None:
            self._row.append(" ".join(self._cell))
            self._cell = None
        elif tag == "tr" and self._row is not None:
            if self._table is not None:
                self._table.append(self._row)
            self._row = None
        elif tag == "table" and self._table is not None:
            self.tables.append(self._table)
            self._table = None
        elif tag == "h1":
            self._h1 = False
        elif tag == "title":
            self._title = False


def _parse_scimago_profile(body: bytes, expected_issn: str,
                           expected_year: int, expected_category: str) -> Dict[str, Any]:
    try:
        parser = _SJRProfileParser()
        parser.feed(body.decode("utf-8", errors="strict"))
    except Exception as exc:
        raise ProvenanceError("SCImago journal profile HTML could not be parsed") from exc
    page_text = " ".join(parser.text)
    issns = re.findall(r"(?<!\d)(?:ISSN\s*)?(\d{4}-?\d{4})(?!\d)", page_text, flags=re.IGNORECASE)
    normalized_issn = re.sub(r"[^0-9Xx]", "", expected_issn)
    if normalized_issn not in {re.sub(r"[^0-9Xx]", "", value) for value in issns}:
        raise ProvenanceError("SCImago profile does not independently confirm the expected journal ISSN")
    journal_title = " ".join(parser.heading).strip() or " ".join(parser.title).split(" - ")[0].strip()
    if not journal_title:
        raise ProvenanceError("SCImago profile does not provide a journal title")
    category_quartile = None
    for table in parser.tables:
        for header_index, row in enumerate(table):
            if not row or _norm(row[0]) != "year":
                continue
            category_index = next((i for i, cell in enumerate(row[1:], start=1)
                                   if _norm(cell) == _norm(expected_category)), None)
            if category_index is None:
                continue
            for data_row in table[header_index + 1:]:
                if not data_row or not re.fullmatch(r"\d{4}", data_row[0].strip()):
                    continue
                if int(data_row[0]) != expected_year or category_index >= len(data_row):
                    continue
                value = data_row[category_index].strip().upper()
                if value in {"Q1", "Q2", "Q3", "Q4"}:
                    category_quartile = value
                    break
        if category_quartile:
            break
    if not category_quartile:
        raise ProvenanceError("SCImago profile has no quartile for the exact year and subject category")
    return {
        "issn": expected_issn,
        "journal_title": journal_title,
        "ranking_year": expected_year,
        "subject_category": expected_category,
        "quartile": category_quartile,
        "quartile_system": "SCIMAGO_SJR",
        "metric_name": "SJR",
    }


def capture_journal_ranking(system: str, source_url: str, expected_issn: str,
                            expected_year: int, expected_category: str,
                            api_key: Optional[str] = None, timeout: int = 15):
    if system not in {"JCR_JIF", "JCR_JCI", "SCIMAGO_SJR"}:
        raise ProvenanceError("unsupported journal ranking system")
    parsed = urllib.parse.urlsplit(source_url)
    host = (parsed.hostname or "").lower()
    allowed = {
        "JCR_JIF": {"api.clarivate.com", "developer.clarivate.com", "jcr.clarivate.com"},
        "JCR_JCI": {"api.clarivate.com", "developer.clarivate.com", "jcr.clarivate.com"},
        "SCIMAGO_SJR": {"www.scimagojr.com", "scimagojr.com"},
    }[system]
    if host not in allowed:
        raise ProvenanceError("ranking source URL is not on the official provider allowlist")
    if system.startswith("JCR") and not api_key:
        raise ProvenanceError("JCR verification requires a licensed Clarivate API key; no public fallback is permitted")
    headers = {"X-ApiKey": api_key} if system.startswith("JCR") and api_key else {}
    retrieved = _now()
    body, final_url, content_type = _http_get(source_url, headers=headers, timeout=timeout)
    if system == "SCIMAGO_SJR" and ("html" in content_type.lower() or body.lstrip().lower().startswith((b"<!doctype html", b"<html"))):
        normalized = _parse_scimago_profile(body, expected_issn, expected_year, expected_category)
    elif system == "SCIMAGO_SJR" and ("csv" in content_type.lower() or body[:100].lower().find(b"issn") >= 0):
        try:
            rows = list(csv.DictReader(io.StringIO(body.decode("utf-8-sig"))))
            matches = []
            for row in rows:
                record = _normalise_ranking_record(row, system)
                raw_issns = record.get("issn") or []
                raw_issns = raw_issns if isinstance(raw_issns, list) else [raw_issns]
                issns = {re.sub(r"[^0-9Xx]", "", str(value)) for value in raw_issns}
                expected = re.sub(r"[^0-9Xx]", "", expected_issn)
                if expected in issns:
                    matches.append(record)
            if len(matches) != 1:
                raise ProvenanceError("SCImago CSV must contain exactly one matching journal ISSN")
            normalized = matches[0]
        except ProvenanceError:
            raise
        except Exception as exc:
            raise ProvenanceError("SCImago response is not a parseable CSV snapshot") from exc
    else:
        try:
            payload = json.loads(body.decode("utf-8"))
            candidates = []
            for record in _walk_dicts(payload):
                normalized_record = _normalise_ranking_record(record, system)
                raw_issns = normalized_record.get("issn") or []
                raw_issns = raw_issns if isinstance(raw_issns, list) else [raw_issns]
                issns = {re.sub(r"[^0-9Xx]", "", str(value)) for value in raw_issns}
                expected = re.sub(r"[^0-9Xx]", "", expected_issn)
                if expected and expected in issns:
                    candidates.append(normalized_record)
            if len(candidates) != 1:
                raise ProvenanceError("provider response must contain exactly one matching journal ISSN")
            normalized = candidates[0]
        except ProvenanceError:
            raise
        except Exception as exc:
            raise ProvenanceError("ranking provider response is not supported JSON/CSV metadata") from exc
    raw_issns = normalized.get("issn") or []
    raw_issns = raw_issns if isinstance(raw_issns, list) else [raw_issns]
    normalized_issns = {re.sub(r"[^0-9Xx]", "", str(value)) for value in raw_issns}
    if re.sub(r"[^0-9Xx]", "", expected_issn) not in normalized_issns:
        raise ProvenanceError("ranking ISSN mismatch")
    normalized["issn"] = expected_issn
    if normalized.get("ranking_year") != expected_year:
        raise ProvenanceError("ranking year mismatch")
    if _norm(normalized.get("subject_category")) != _norm(expected_category):
        raise ProvenanceError("ranking subject category mismatch")
    if not normalized.get("quartile") or normalized["quartile"] not in {"Q1", "Q2", "Q3", "Q4"}:
        raise ProvenanceError("ranking snapshot does not provide a category-specific quartile")
    if not normalized.get("journal_title"):
        raise ProvenanceError("ranking snapshot does not provide journal title")
    if system == "JCR_JIF" and _norm(normalized.get("metric_name") or "jif") not in {"jif", "journal impact factor", "journal_impact_factor"}:
        raise ProvenanceError("JCR_JIF snapshot must identify the Journal Impact Factor metric")
    if system == "JCR_JCI" and _norm(normalized.get("metric_name") or "jci") not in {"jci", "journal citation indicator", "journal_citation_indicator"}:
        raise ProvenanceError("JCR_JCI snapshot must identify the Journal Citation Indicator metric")
    if system == "SCIMAGO_SJR" and _norm(normalized.get("metric_name") or "sjr") not in {"sjr", "scimago journal rank", "scimago_journal_rank"}:
        raise ProvenanceError("SCIMAGO_SJR snapshot must identify the SJR metric")
    if normalized.get("rank") is not None and normalized.get("category_size") is not None:
        if normalized["rank"] < 1 or normalized["category_size"] < normalized["rank"]:
            raise ProvenanceError("ranking position is invalid")
    # Persist only the one matched journal/category/year record. Keep the exact
    # provider response digest for integrity without retaining bulk/licensed exports.
    snapshot_body = json.dumps(normalized, ensure_ascii=False, sort_keys=True).encode("utf-8")
    snapshot = {
        "provider": system,
        "request_url": source_url,
        "final_url": final_url,
        "retrieved_at": retrieved,
        "http_status": 200,
        "content_type": "application/json",
        "payload_sha256": hashlib.sha256(snapshot_body).hexdigest(),
        "source_response_sha256": hashlib.sha256(body).hexdigest(),
        "snapshot_payload": snapshot_body.decode("utf-8"),
        "normalized_payload": normalized,
    }
    return normalized, snapshot
