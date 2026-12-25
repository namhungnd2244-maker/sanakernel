# Crossref / PubMed provider policy and live smoke evidence

## Scope

The provider adapter requires independent Crossref and PubMed metadata. The live smoke command is opt-in and is deliberately not part of ordinary CI: unit tests must remain deterministic and must not depend on outbound network access.

## Provider identity (BLK3-F01)

Configure a real operational contact before any Crossref or NCBI E-utilities request:

- `SANA_PROVENANCE_CONTACT_EMAIL`: required, non-secret contact email for the service owner.
- `NCBI_API_KEY`: optional NCBI key. Never commit it, print it, or include it in evidence artifacts.

Crossref requests include `mailto`. NCBI requests include `tool=SANA-VKI` and `email`; the API key is included only when configured. Evidence URLs redact `mailto`, `email`, and `api_key` values. Provider redirects are refused rather than followed, preventing query credentials from being forwarded to another origin. Do not set a personal address merely to satisfy a test; use an address monitored by the service owner.

## Rate and retry policy (BLK3-F02)

The adapter applies process-local per-host pacing (NCBI E-utilities: at least 0.34 seconds between requests; Crossref: at least 1 second). Transient HTTP 429/500/502/503/504 and transport failures receive at most two retries after the initial attempt. Numeric or HTTP-date `Retry-After` is honored and capped at 30 seconds; otherwise bounded exponential backoff is used. Other HTTP 4xx responses are not retried.

This governor is process-local, not distributed. A multi-process or multi-host deployment must add a shared service-level quota coordinator or centralize provider calls; do not assume this module enforces an aggregate fleet-wide rate.

## Publication-date semantics (BLK3-F03)

The canonical comparison year means **first publication year**, not issue/print year and not PubMed indexing date.

- Crossref precedence: `published-online` → `published-print` → `issued`.
- PubMed precedence: electronic `ArticleDate` → `JournalIssue/PubDate` → print `ArticleDate` (fallback only) → `MedlineDate`. Unspecified `ArticleDate` values are retained separately and do not override a known canonical date.
- Preserve all available source date fields, including month/day and precision.
- Compare canonical years across the supplied asset, Crossref and PubMed. A year mismatch remains a verification failure; it is not silently waived.
- If source date fields differ but canonical years agree, return a structured `PUBLICATION_DATE_VARIANCE` warning with the source date values. Review the source record rather than rewriting dates.

For legacy assets whose `publication_year` was entered as print/issue year, verify and correct that metadata explicitly before relying on this policy. Do not automatically rewrite historical records.

## Run the live smoke harness

From the repository root, configure the operational contact and run:

```powershell
$env:SANA_PROVENANCE_CONTACT_EMAIL = "metadata-contact@your-organization.example"
# Optional: set NCBI_API_KEY in the process environment; do not paste it into reports.
python scripts/provenance_live_smoke.py
```

Optional fixture override:

```powershell
python scripts/provenance_live_smoke.py --doi "10.1007/s00247-023-05604-x" --pmid "36882594"
```

The command calls Crossref and PubMed independently, compares DOI, PMID, title, journal and canonical publication year, and writes a JSON evidence file under `evidence/`. The output prints the evidence file SHA-256. The evidence contains UTC retrieval times, runtime and commit identity, HTTP status, sanitized request/final URLs, normalized bibliographic metadata and raw response SHA-256 digests, attempt counts, retry statuses and retry delays. It does not store raw response bodies or abstracts.

A run is accepted as a **live smoke PASS** only if both providers return successfully and all cross-provider identity checks pass. A smoke PASS does not prove journal ranking, figure-level provenance, rights, IAM, or production readiness. Retain the evidence JSON and its SHA-256 together; do not edit the file after hashing.

## Optional GitHub Actions live run

For a network-enabled runner, configure repository Actions secrets `SANA_PROVENANCE_CONTACT_EMAIL` (required) and optionally `NCBI_API_KEY`. Then manually run the **SANA provenance live provider smoke** workflow from the Actions tab, supplying the DOI and expected PMID. It uploads the JSON evidence as the `provenance-live-smoke` artifact even when the provider comparison fails (provided the harness wrote the file).

The workflow is manual-only and does not run during normal CI. It does not modify repository contents. Do not put contact addresses or API keys in workflow inputs or source files; use Actions secrets.

## Acceptance gate

Block 3 remains incomplete until there is a successful live run with both providers, a complete comparison record, an evidence-file SHA-256, and independent review of the resulting artifact. A mocked unit test, search result, or HTTP response from only one provider is not sufficient.
