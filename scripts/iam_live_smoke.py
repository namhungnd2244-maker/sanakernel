#!/usr/bin/env python3
"""Interactive, opt-in live Keycloak OIDC/PKCE, authorization and actor-audit smoke test.

Run locally from a trusted workstation. This script performs one real browser login,
creates one synthetic record only in a temporary SQLite database, and never writes
the bearer token or ID token to disk or evidence output.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import platform
import subprocess
import sys
import tempfile
from urllib.parse import urlsplit, urlunsplit
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from sana_kernel.iam import IAMSettings, OIDCAuthenticator
from sana_kernel.oidc_login import login_with_pkce
from sana_kernel.visual_engine import VisualKnowledgeEngine
from sana_kernel.visual_models import DIAGNOSTIC_TASKS, VisualAsset, VisualValidationError
from sana_kernel.visual_store import VisualSQLiteStore


APP_ROLES = (
    "vki_reader", "vki_auditor", "vki_backup_operator", "metadata_ingestor",
    "article_source_verifier", "journal_verifier", "scientific_reviewer",
    "rights_officer", "knowledge_approver", "steward",
)


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def git_value(*args: str):
    try:
        return subprocess.check_output(
            ["git", *args], cwd=ROOT, stderr=subprocess.DEVNULL, text=True
        ).strip()
    except Exception:
        return None


def sha256_text(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def safe_endpoint(value: str, authenticator: OIDCAuthenticator) -> str:
    parsed = urlsplit(value)
    if (not authenticator._https_or_loopback(value) or not parsed.hostname
            or parsed.username or parsed.password):
        raise RuntimeError("OIDC discovery contains an endpoint outside the secure HTTPS/loopback boundary")
    # Query and fragment components are intentionally omitted from retained evidence.
    return urlunsplit((parsed.scheme, parsed.netloc, parsed.path, "", ""))


def build_audit_probe() -> VisualAsset:
    return VisualAsset.from_dict({
        "id": "SANA-VIS-D01-999999",
        "title": "Synthetic IAM actor-audit smoke record",
        "primary_domain": "D01",
        "visual_type": "diagram",
        "modality": "not_applicable",
        "age_groups": ["infant"],
        "anatomy": ["synthetic test anatomy"],
        "clinical_concepts": ["IAM audit smoke test only"],
        "diagnostic_tasks": [sorted(DIAGNOSTIC_TASKS)[0]],
        "original_caption": "Synthetic caption; no clinical or publisher content.",
        "sana_annotation": "Synthetic metadata used only to verify live IAM actor attribution.",
        "article_title": "Synthetic IAM audit smoke article",
        "journal_title": "Synthetic Test Journal",
        "publication_year": datetime.now(timezone.utc).year,
        "article_doi": "10.9999/sana-iam-live-smoke",
        "source_url": "https://example.invalid/sana-iam-live-smoke",
        "figure_number": "Synthetic Figure 0",
    })


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--audit-read", action="store_true",
        help="also verify the protected audit-history API (requires vki_auditor)",
    )
    parser.add_argument(
        "--output", default=None,
        help="evidence JSON path (default: evidence/iam-live-smoke-UTC.json)",
    )
    args = parser.parse_args()

    evidence = {
        "schema": "SANA-IAM-LIVE-SMOKE",
        "schema_version": 1,
        "started_at": utc_now(),
        "completed_at": None,
        "runtime": {
            "python": platform.python_version(),
            "platform": platform.platform(),
        },
        "source": {
            "commit": git_value("rev-parse", "HEAD"),
            "branch": git_value("branch", "--show-current"),
            "dirty": bool(git_value("status", "--porcelain")),
        },
        "flow": "OIDC Authorization Code + PKCE S256",
        "discovery": {},
        "identity": {},
        "authorization": {},
        "actor_audit": {},
        "result": "FAIL",
        "limitations": [
            "This is an opt-in live smoke test, not a production IAM security certification.",
            "A synthetic asset is written only to a temporary local SQLite database and removed at process exit.",
            "Access and ID tokens, authorization codes, PKCE verifier, raw claims and raw subject are never written to evidence.",
            "Role assignment and user identity must be provisioned in the real Keycloak realm; this script does not create or change realm configuration.",
        ],
    }

    try:
        settings = IAMSettings.from_env()
        authenticator = OIDCAuthenticator(settings)
        discovery = authenticator._load_discovery()
        required_discovery = ("authorization_endpoint", "token_endpoint", "jwks_uri")
        if any(not isinstance(discovery.get(key), str) for key in required_discovery):
            raise RuntimeError("Keycloak discovery is missing a required OIDC endpoint")
        discovery_summary = {
            "issuer": safe_endpoint(discovery.get("issuer"), authenticator),
            "authorization_endpoint": safe_endpoint(discovery.get("authorization_endpoint"), authenticator),
            "token_endpoint": safe_endpoint(discovery.get("token_endpoint"), authenticator),
            "jwks_uri": safe_endpoint(discovery.get("jwks_uri"), authenticator),
            "response_types_supported": discovery.get("response_types_supported"),
            "code_challenge_methods_supported": discovery.get("code_challenge_methods_supported"),
            "id_token_signing_alg_values_supported": discovery.get("id_token_signing_alg_values_supported"),
        }
        discovery_bytes = json.dumps(
            discovery_summary, ensure_ascii=False, sort_keys=True, separators=(",", ":")
        ).encode("utf-8")
        evidence["discovery"] = {
            **discovery_summary,
            "metadata_sha256": hashlib.sha256(discovery_bytes).hexdigest(),
            "issuer_matches_config": discovery.get("issuer") == settings.issuer,
            "supports_authorization_code": "code" in (discovery.get("response_types_supported") or []),
            "supports_pkce_s256": "S256" in (discovery.get("code_challenge_methods_supported") or []),
        }
        if not evidence["discovery"]["issuer_matches_config"]:
            raise RuntimeError("Keycloak discovery issuer does not match SANA_IAM_ISSUER")
        if not evidence["discovery"]["supports_authorization_code"]:
            raise RuntimeError("Keycloak discovery does not advertise Authorization Code")
        if not evidence["discovery"]["supports_pkce_s256"]:
            raise RuntimeError("Keycloak discovery does not advertise PKCE S256")

        # Always exercise the actual interactive Authorization Code + PKCE flow.
        access_token = login_with_pkce(settings, authenticator)
        principal = authenticator.verify_access_token(access_token)
        roles = sorted(principal.roles)
        evidence["identity"] = {
            "authenticated": True,
            "issuer": principal.issuer,
            "subject_sha256": sha256_text(principal.issuer + "\0" + principal.subject),
            "client_id": principal.client_id,
            "audience": list(principal.audience),
            "roles": roles,
            "token_id_sha256": sha256_text(principal.token_id) if principal.token_id else None,
            "issued_at": principal.issued_at,
            "expires_at": principal.expires_at,
            "auth_time_present": principal.auth_time is not None,
            "acr": principal.acr,
            "amr": list(principal.amr),
            "bearer_token_persisted": False,
            "id_token_persisted": False,
        }
        if principal.issuer != settings.issuer or principal.client_id != settings.client_id:
            raise RuntimeError("verified principal issuer or client ID does not match configured OIDC settings")

        if "metadata_ingestor" not in principal.roles:
            raise RuntimeError("authenticated principal lacks required Keycloak client role: metadata_ingestor")
        evidence["authorization"]["required_role"] = "metadata_ingestor"
        evidence["authorization"]["required_role_allowed"] = True

        denied_role = next((role for role in APP_ROLES if role not in principal.roles), None)
        if denied_role:
            try:
                # Exercise the actual application authorization boundary with a real token.
                from sana_kernel.visual_engine import VisualKnowledgeEngine
                with tempfile.TemporaryDirectory(prefix="sana-iam-smoke-") as temp_dir:
                    probe_store = VisualSQLiteStore(Path(temp_dir) / "probe.sqlite3")
                    probe_engine = VisualKnowledgeEngine(probe_store, authenticator=authenticator)
                    probe_engine.authorize(access_token, {denied_role})
                raise RuntimeError("authorization unexpectedly allowed an absent role: " + denied_role)
            except VisualValidationError as exc:
                if "authorization denied" not in str(exc).lower():
                    raise
                evidence["authorization"]["denied_role"] = denied_role
                evidence["authorization"]["absent_role_denied"] = True
        else:
            raise RuntimeError("least-privilege smoke user must have at least one known application role absent")

        with tempfile.TemporaryDirectory(prefix="sana-iam-audit-") as temp_dir:
            store = VisualSQLiteStore(Path(temp_dir) / "audit-probe.sqlite3")
            engine = VisualKnowledgeEngine(store, authenticator=authenticator)
            asset = build_audit_probe()
            created = engine.ingest(asset.to_dict(), access_token=access_token)
            events = store.audit_history(created.id)
            if len(events) != 1:
                raise RuntimeError("temporary actor-audit probe did not create exactly one audit event")
            event = events[0]
            if access_token in json.dumps(event, ensure_ascii=False):
                raise RuntimeError("bearer token was unexpectedly persisted in the actor-audit event")
            actor_matches = (
                event.get("actor_id") == principal.subject
                and event.get("actor_issuer") == principal.issuer
                and event.get("actor_client_id") == principal.client_id
                and event.get("actor_role") == "metadata_ingestor"
                and event.get("authorization_decision") == "ALLOW"
            )
            if not actor_matches:
                raise RuntimeError("audit event actor attribution does not match the verified Keycloak principal")
            evidence["actor_audit"] = {
                "temporary_asset_id": created.id,
                "event_count": len(events),
                "actor_subject_sha256": sha256_text(event["actor_issuer"] + "\0" + event["actor_id"]),
                "actor_issuer": event["actor_issuer"],
                "actor_client_id": event["actor_client_id"],
                "actor_role": event["actor_role"],
                "actor_token_id_sha256": sha256_text(event["actor_token_id"]) if event.get("actor_token_id") else None,
                "authorization_decision": event["authorization_decision"],
                "actor_matches_verified_principal": True,
                "bearer_token_in_audit": False,
                "database_scope": "temporary-local-test-database",
            }
            if args.audit_read:
                if "vki_auditor" not in principal.roles:
                    raise RuntimeError("--audit-read requested but the real principal lacks vki_auditor")
                api_events = engine.audit_history(created.id, access_token=access_token)
                evidence["actor_audit"]["protected_audit_api_read"] = (
                    len(api_events) == 1 and api_events[0].get("actor_id") == principal.subject
                )
                if not evidence["actor_audit"]["protected_audit_api_read"]:
                    raise RuntimeError("protected audit-history API did not return the expected actor event")
            else:
                evidence["actor_audit"]["protected_audit_api_read"] = "NOT_REQUESTED"

        evidence["result"] = "PASS"
    except Exception as exc:
        evidence["error"] = {
            "type": type(exc).__name__,
            "message": str(exc)[:500],
        }

    evidence["completed_at"] = utc_now()
    output = Path(args.output) if args.output else (
        ROOT / "evidence" / (
            "iam-live-smoke-" + datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ") + ".json"
        )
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
        "issuer": evidence.get("identity", {}).get("issuer"),
        "client_id": evidence.get("identity", {}).get("client_id"),
        "roles": evidence.get("identity", {}).get("roles"),
        "actor_audit": evidence.get("actor_audit", {}),
        "commit": evidence["source"]["commit"],
    }, ensure_ascii=False, indent=2))
    return 0 if evidence["result"] == "PASS" else 2


if __name__ == "__main__":
    raise SystemExit(main())
