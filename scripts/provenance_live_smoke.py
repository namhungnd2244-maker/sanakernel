#!/usr/bin/env python3
"""Opt-in live Crossref + PubMed smoke test. Never run as part of ordinary CI."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import platform
import subprocess
import sys
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from sana_kernel.provenance import (
    _crossref_record, _norm, _pubmed_record, linked_issns, normalize_title,
)


DEFAULT_DOI = "10.1007/s00247-023-05604-x"
DEFAULT_PMID = "36882594"


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def git_value(*args: str) -> str | None:
    try:
        return subprocess.check_output(
            ["git", *args], cwd=ROOT, stderr=subprocess.DEVNULL, text=True
        ).strip()
    except Exception:
        return None


def provider_evidence(snapshot: dict, record: dict) -> dict:
    return {
        "provider": snapshot.get("provider"),
        "retrieved_at": snapshot.get("retrieved_at"),
        "http_status": snapshot.get("http_status"),
        "content_type": snapshot.get("content_type"),
        "request_url": snapshot.get("request_url"),
        "final_url": snapshot.get("final_url"),
        "source_response_sha256": snapshot.get("source_response_sha256"),
        "normalized_snapshot_sha256": snapshot.get("payload_sha256"),
        "transport": snapshot.get("transport", {}),
        "metadata": {
            key: record.get(key)
            for key in (
                "doi", "pmid", "title", "journal", "publication_year",
                "publication_date_policy", "publication_dates", "issn",
                "publisher", "type",
            )
            if key in record
        },
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--doi", default=DEFAULT_DOI)
    parser.add_argument("--pmid", default=DEFAULT_PMID)
    parser.add_argument(
        "--output",
        default=None,
        help="Evidence JSON path (default: evidence/provenance-live-smoke-UTC.json)",
    )
    args = parser.parse_args()

    if not os.environ.get("SANA_PROVENANCE_CONTACT_EMAIL", "").strip():
        parser.error("set SANA_PROVENANCE_CONTACT_EMAIL to an operational contact email")
    started = utc_now()
    evidence = {
        "schema": "SANA-PROVENANCE-LIVE-SMOKE",
        "schema_version": 1,
        "started_at": started,
        "completed_at": None,
        "runtime": {
            "python": platform.python_version(),
            "platform": platform.platform(),
            "implementation": platform.python_implementation(),
        },
        "source": {
            "commit": git_value("rev-parse", "HEAD"),
            "branch": git_value("branch", "--show-current"),
            "dirty": bool(git_value("status", "--porcelain")),
        },
        "requested_identity": {"doi": args.doi.lower(), "pmid": str(args.pmid)},
        "providers": {},
        "comparison": {},
        "result": "FAIL",
        "limitations": [
            "This is a live metadata smoke test, not proof of journal ranking, article rights, figure provenance, or production readiness.",
            "Response bodies and abstracts are not stored; only sanitized bibliographic metadata and response digests are retained.",
            "Contact email and NCBI API key values are redacted from evidence URLs.",
        ],
    }

    crossref_record = pubmed_record = None
    try:
        crossref_record, crossref_snapshot = _crossref_record(args.doi)
        evidence["providers"]["crossref"] = provider_evidence(crossref_snapshot, crossref_record)
    except Exception as exc:
        evidence["providers"]["crossref"] = {
            "status": "ERROR",
            "error_type": type(exc).__name__,
            "error": str(exc)[:500],
        }

    try:
        pubmed_record, pubmed_snapshot = _pubmed_record(pmid=str(args.pmid))
        evidence["providers"]["pubmed"] = provider_evidence(pubmed_snapshot, pubmed_record)
    except Exception as exc:
        evidence["providers"]["pubmed"] = {
            "status": "ERROR",
            "error_type": type(exc).__name__,
            "error": str(exc)[:500],
        }

    if crossref_record is not None and pubmed_record is not None:
        checks = {
            "crossref_doi_matches_request": _norm(crossref_record.get("doi")) == _norm(args.doi),
            "pubmed_pmid_matches_request": _norm(pubmed_record.get("pmid")) == _norm(args.pmid),
            "pubmed_doi_matches_request": _norm(pubmed_record.get("doi")) == _norm(args.doi),
            "cross_provider_doi_match": _norm(crossref_record.get("doi")) == _norm(pubmed_record.get("doi")),
            "cross_provider_title_match": normalize_title(crossref_record.get("title")) == normalize_title(pubmed_record.get("title")),
            "cross_provider_journal_match": bool(linked_issns(crossref_record, pubmed_record))
            or normalize_title(crossref_record.get("journal")) == normalize_title(pubmed_record.get("journal")),
            "cross_provider_canonical_year_match": crossref_record.get("publication_year") == pubmed_record.get("publication_year"),
        }
        evidence["comparison"] = {
            "checks": checks,
            "all_checks_pass": all(checks.values()),
            "publication_date_policy": "first publication year: Crossref online > print > issued; PubMed electronic ArticleDate > journal issue PubDate > print ArticleDate fallback > MedlineDate",
            "crossref_publication_dates": crossref_record.get("publication_dates", {}),
            "pubmed_publication_dates": pubmed_record.get("publication_dates", {}),
        }
        if all(checks.values()):
            evidence["result"] = "PASS"
    evidence["completed_at"] = utc_now()

    output = Path(args.output) if args.output else (
        ROOT / "evidence" / ("provenance-live-smoke-" + datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ") + ".json")
    )
    if not output.is_absolute():
        output = ROOT / output
    output.parent.mkdir(parents=True, exist_ok=True)
    encoded = (json.dumps(evidence, ensure_ascii=False, indent=2, sort_keys=True) + "\n").encode("utf-8")
    output.write_bytes(encoded)
    digest = hashlib.sha256(encoded).hexdigest()
    print(json.dumps({
        "result": evidence["result"],
        "evidence_file": str(output),
        "evidence_sha256": digest,
        "crossref_status": evidence["providers"].get("crossref", {}).get("http_status", "ERROR"),
        "pubmed_status": evidence["providers"].get("pubmed", {}).get("http_status", "ERROR"),
        "comparison": evidence.get("comparison", {}).get("checks", {}),
        "commit": evidence["source"]["commit"],
    }, ensure_ascii=False, indent=2))
    return 0 if evidence["result"] == "PASS" else 2


if __name__ == "__main__":
    raise SystemExit(main())
