# SANA Kernel Web Workbench (Preview)

This is a dependency-free static interface prototype for SANA Kernel.

## Run locally

From the repository root:

```bash
python -m http.server 4173 --directory web
```

Then open http://127.0.0.1:4173.

No npm install, CDN, external font, database, API, or external network connection is required.

## Important boundary

- This is **PREVIEW ONLY**.
- All cards and states are illustrative interface copy.
- There is no live Crossref/PubMed connection, no real identity, no authorization session, and no operational data.
- Do not enter patient information, secrets, tokens, or real credentials.
- The browser controls only navigate the prototype; they do not perform governed writes.

The future API integration must use real server-side OIDC authentication and authorization. A frontend-only role check is never an access-control boundary.
