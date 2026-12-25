# Keycloak live IAM, authorization and actor-audit smoke

## Purpose and acceptance boundary

This is an opt-in live test against the real configured Keycloak realm. It exercises Authorization Code + PKCE S256 in a system browser, verifies the returned access token against discovery/JWKS, tests an allowed and denied application role, and writes one synthetic metadata record into a temporary local SQLite database to verify actor attribution.

The test does not create or change Keycloak configuration, write to a configured SANOS/VKI database, persist tokens, or deploy anything. A mocked JWT test is not a live IAM result.

Block 4 cannot be accepted from CI alone. Required evidence is a successful run against the intended Keycloak realm, a verified principal, actual role allow/deny, actor audit matching that principal, and a SHA-256 of the evidence JSON. Owner_A retains final acceptance authority.

## Required Keycloak client configuration

Configure this in the intended realm using an administrator-controlled change process. Do not use a client secret for this public native CLI client.

- Client ID: `sana-kernel`.
- Client type: OpenID Connect; public client / client authentication disabled.
- Standard flow / Authorization Code: enabled.
- PKCE: S256 required (not merely optional).
- Redirect URI allowlist: exactly `http://127.0.0.1:8765/callback`.
- Implicit flow: disabled.
- Direct access grants / Resource Owner Password Credentials: disabled.
- Service accounts: disabled unless separately justified.
- Access-token client role mapper: emit `resource_access.sana-kernel.roles`.
- Audience mapper: access token must contain audience `sana-kernel`.
- Access-token type: Keycloak access token claim `typ=Bearer`.
- ID token type: `typ=ID`; ID token must carry nonce and client audience.
- Signing algorithm: RS256 unless a separately approved asymmetric algorithm is configured in SANA.

Assign a dedicated, non-production test user the minimum roles needed for this smoke:
- `metadata_ingestor`: required to create the synthetic audit probe.
- `vki_auditor`: required only when invoking the protected audit-history API with `--audit-read`.

The test harness chooses a known application role absent from the user's token and confirms that the application authorization boundary denies it. If every known role is assigned, the negative-role subtest is recorded as not available; use a least-privilege test user.

Do not assign `steward`, `vki_backup_operator`, or governance approval roles just to make the smoke pass.

## Configure the local workstation

PowerShell example:

```powershell
$env:SANA_IAM_ISSUER = "https://<keycloak-host>/realms/<realm>"
$env:SANA_IAM_AUDIENCE = "sana-kernel"
$env:SANA_IAM_CLIENT_ID = "sana-kernel"
$env:SANA_IAM_ALGORITHMS = "RS256"
# Optional only if the realm uses a non-default claim path:
# $env:SANA_IAM_ROLES_CLAIM = "resource_access.sana-kernel.roles"

python scripts/iam_live_smoke.py --audit-read
```

Use the exact `issuer` value published by Keycloak discovery. Do not add a trailing slash. The harness always launches a real browser Authorization Code + PKCE flow; it does not accept `SANA_IAM_ACCESS_TOKEN` as a shortcut.

The local workstation must be able to reach the Keycloak issuer and the browser must be able to return to the loopback callback. Close any process already listening on TCP 8765 before running.

## What the harness verifies

1. Discovery issuer exactly matches configured issuer; Authorization Code and PKCE S256 are advertised; endpoint evidence omits query and fragment components.
2. Browser login returns an access token and ID token; access-token signature, issuer, audience, authorized party, expiry, Keycloak `typ=Bearer`, and client roles are verified. ID-token signature, issuer, client audience, `typ=ID`, nonce, azp and subject binding are verified by the PKCE flow.
3. The real principal has `metadata_ingestor`; an absent application role is denied by the engine authorization method.
4. A synthetic DRAFT record is ingested into a temporary SQLite database. The resulting audit event must match the verified issuer, subject, client ID and `metadata_ingestor` role, with decision `ALLOW`.
5. With `--audit-read`, the same live principal must also have `vki_auditor` and retrieve that event through the protected audit API.

The temporary database is deleted when the process exits. Evidence contains a SHA-256 pseudonym of the subject and token ID, not the raw subject, JWT, authorization code, or PKCE verifier. No clinical/patient information is used.

## Evidence

Default output: `evidence/iam-live-smoke-UTC.json` with a timestamped filename.

Retain the JSON and the printed `evidence_sha256` together. The artifact records:
- UTC start/completion times, runtime and repository commit/branch/dirty state;
- sanitized discovery endpoints and discovery metadata SHA-256;
- verified issuer, client, audience, role names and pseudonymous subject/token identifiers;
- allowed/denied role test results;
- actor audit attribution and whether protected audit retrieval passed.

A PASS means the configured realm, account and current code passed this smoke at that time. It does not prove realm-wide role governance, MFA policy, account lifecycle/deprovisioning, revocation propagation, HA, production deployment, or independent security acceptance.

## Block 4 evidence gate

Do not mark Block 4 complete until:
- live smoke result is PASS against the intended Keycloak realm;
- role allow and deny evidence is present;
- actor audit matches the verified principal;
- `--audit-read` passes using a principal with `vki_auditor`;
- evidence JSON and SHA-256 are retained and independently reviewed by Claude Duet;
- any residuals are classified and Owner_A explicitly accepts the outcome.
