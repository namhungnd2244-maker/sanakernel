from __future__ import annotations

import hashlib
import json
import re
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, Iterable, Optional
from urllib.parse import urlsplit

from .store import secure_database_file
from .visual_models import RIGHTS_ACTIONS, VisualAsset, VisualValidationError


class RightsGovernanceError(VisualValidationError):
    """Raised when figure-level rights cannot be established for an action."""


def _parse_time(value: str, field: str) -> datetime:
    if not isinstance(value, str):
        raise RightsGovernanceError(f"{field} must be an ISO-8601 timestamp")
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError as exc:
        raise RightsGovernanceError(f"{field} must be an ISO-8601 timestamp") from exc
    if parsed.tzinfo is None:
        raise RightsGovernanceError(f"{field} must include a timezone")
    return parsed.astimezone(timezone.utc)


def _https(value: Any) -> bool:
    if not isinstance(value, str) or not value.strip():
        return False
    try:
        parsed = urlsplit(value.strip())
        return (parsed.scheme.lower() == "https" and bool(parsed.hostname)
                and not parsed.username and not parsed.password)
    except ValueError:
        return False


def figure_identity(asset: VisualAsset) -> Dict[str, str]:
    """Stable identity for the specific figure; never includes image bytes or patient data."""
    asset.validate()
    if not asset.figure_source_url or not asset.figure_number or not asset.original_caption:
        raise RightsGovernanceError("figure identity requires source URL, figure number and original caption")
    return {
        "asset_id": asset.id,
        "article_doi": (asset.article_doi or "").casefold(),
        "article_pmid": asset.article_pmid or "",
        "figure_number": asset.figure_number.strip(),
        "figure_source_url": asset.figure_source_url.strip(),
        "caption_sha256": hashlib.sha256(asset.original_caption.encode("utf-8")).hexdigest(),
    }


def figure_identity_sha256(asset: VisualAsset) -> str:
    payload = json.dumps(figure_identity(asset), sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


class RightsGovernanceStore:
    """Append-only, figure-bound rights decisions. No copyrighted figure bytes are stored."""

    SCHEMA_VERSION = 1

    def __init__(self, path: str | Path):
        self.path = Path(path).expanduser()
        secure_database_file(self.path)
        self._initialize()

    @contextmanager
    def _connect(self):
        db = sqlite3.connect(str(self.path), timeout=10)
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA foreign_keys = ON")
        db.execute("PRAGMA busy_timeout = 10000")
        try:
            with db:
                yield db
        finally:
            db.close()

    def _initialize(self):
        with self._connect() as db:
            db.execute("PRAGMA journal_mode = WAL")
            db.execute("PRAGMA synchronous = FULL")
            db.execute("""
                CREATE TABLE IF NOT EXISTS figure_rights_schema (
                    singleton INTEGER PRIMARY KEY CHECK(singleton = 1),
                    version INTEGER NOT NULL
                )
            """)
            schema = db.execute(
                "SELECT version FROM figure_rights_schema WHERE singleton=1"
            ).fetchone()
            if schema and schema["version"] > self.SCHEMA_VERSION:
                raise RightsGovernanceError(
                    f"rights schema {schema['version']} is newer than supported {self.SCHEMA_VERSION}"
                )
            if not schema:
                db.execute(
                    "INSERT INTO figure_rights_schema(singleton, version) VALUES(1, ?)",
                    (self.SCHEMA_VERSION,),
                )
            db.execute("""
                CREATE TABLE IF NOT EXISTS figure_rights_events (
                    event_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    asset_id TEXT NOT NULL,
                    figure_identity_sha256 TEXT NOT NULL,
                    action TEXT NOT NULL CHECK(action IN ('store','display','annotate','distribute')),
                    event_type TEXT NOT NULL CHECK(event_type IN ('GRANT','REVOKE')),
                    terms_json TEXT NOT NULL,
                    evidence_url TEXT NOT NULL,
                    evidence_sha256 TEXT NOT NULL,
                    actor_issuer TEXT NOT NULL,
                    actor_subject TEXT NOT NULL,
                    actor_client_id TEXT NOT NULL,
                    actor_token_id TEXT,
                    actor_role TEXT NOT NULL,
                    reason TEXT NOT NULL,
                    occurred_at TEXT NOT NULL
                )
            """)
            db.execute("""
                CREATE INDEX IF NOT EXISTS idx_figure_rights_latest
                ON figure_rights_events(asset_id, figure_identity_sha256, action, event_id)
            """)
            db.execute("""
                CREATE TRIGGER IF NOT EXISTS figure_rights_no_update
                BEFORE UPDATE ON figure_rights_events BEGIN
                    SELECT RAISE(ABORT, 'figure rights events are immutable');
                END
            """)
            db.execute("""
                CREATE TRIGGER IF NOT EXISTS figure_rights_no_delete
                BEFORE DELETE ON figure_rights_events BEGIN
                    SELECT RAISE(ABORT, 'figure rights events are immutable');
                END
            """)
            # INSERT OR REPLACE deletes the old row without firing a DELETE trigger, which
            # would let a REVOKE be swapped for a GRANT.
            db.execute("""
                CREATE TRIGGER IF NOT EXISTS figure_rights_no_replace
                BEFORE INSERT ON figure_rights_events
                WHEN EXISTS (SELECT 1 FROM figure_rights_events WHERE event_id = NEW.event_id) BEGIN
                    SELECT RAISE(ABORT, 'figure rights events are immutable');
                END
            """)
            db.execute(
                "UPDATE figure_rights_schema SET version=? WHERE singleton=1",
                (self.SCHEMA_VERSION,),
            )

    def append_event(self, *, asset_id: str, identity_sha256: str, action: str,
                     event_type: str, terms: Dict[str, Any], evidence_url: str,
                     evidence_sha256: str, actor, actor_role: str, reason: str,
                     occurred_at: str) -> int:
        with self._connect() as db:
            cursor = db.execute("""
                INSERT INTO figure_rights_events (
                    asset_id, figure_identity_sha256, action, event_type, terms_json,
                    evidence_url, evidence_sha256, actor_issuer, actor_subject,
                    actor_client_id, actor_token_id, actor_role, reason, occurred_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                asset_id, identity_sha256, action, event_type,
                json.dumps(terms, ensure_ascii=False, sort_keys=True),
                evidence_url, evidence_sha256, actor.issuer, actor.subject,
                actor.client_id, getattr(actor, "token_id", None), actor_role,
                reason, occurred_at,
            ))
            return int(cursor.lastrowid)

    def append_events(self, events: Iterable[Dict[str, Any]]) -> Dict[str, int]:
        """Persist a multi-action review atomically; partial grants are never committed."""
        result = {}
        with self._connect() as db:
            for event in events:
                cursor = db.execute("""
                    INSERT INTO figure_rights_events (
                        asset_id, figure_identity_sha256, action, event_type, terms_json,
                        evidence_url, evidence_sha256, actor_issuer, actor_subject,
                        actor_client_id, actor_token_id, actor_role, reason, occurred_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    event["asset_id"], event["identity_sha256"], event["action"],
                    "GRANT", json.dumps(event["terms"], ensure_ascii=False, sort_keys=True),
                    event["evidence_url"], event["evidence_sha256"],
                    event["actor"].issuer, event["actor"].subject,
                    event["actor"].client_id, getattr(event["actor"], "token_id", None),
                    "rights_officer", event["reason"], event["occurred_at"],
                ))
                result[event["action"]] = int(cursor.lastrowid)
        return result

    def latest_events(self, asset_id: str, identity_sha256: str) -> Dict[str, Dict[str, Any]]:
        with self._connect() as db:
            rows = db.execute("""
                SELECT e.* FROM figure_rights_events e
                JOIN (
                    SELECT action, MAX(event_id) AS latest_id
                    FROM figure_rights_events
                    WHERE asset_id=? AND figure_identity_sha256=?
                    GROUP BY action
                ) latest ON latest.latest_id=e.event_id
                ORDER BY e.action
            """, (asset_id, identity_sha256)).fetchall()
        return {
            row["action"]: {
                "event_id": row["event_id"],
                "event_type": row["event_type"],
                "terms": json.loads(row["terms_json"]),
                "evidence_url": row["evidence_url"],
                "evidence_sha256": row["evidence_sha256"],
                "actor_issuer": row["actor_issuer"],
                "actor_subject": row["actor_subject"],
                "occurred_at": row["occurred_at"],
                "reason": row["reason"],
            }
            for row in rows
        }

    def history(self, asset_id: str, identity_sha256: str):
        with self._connect() as db:
            rows = db.execute("""
                SELECT event_id, action, event_type, evidence_url, evidence_sha256,
                       actor_issuer, actor_subject, actor_role, reason, occurred_at
                FROM figure_rights_events
                WHERE asset_id=? AND figure_identity_sha256=?
                ORDER BY event_id
            """, (asset_id, identity_sha256)).fetchall()
        return [dict(row) for row in rows]


class FigureRightsGovernance:
    """Independent IAM-gated rights review and action-level authorization."""

    def __init__(self, store: RightsGovernanceStore, authenticator):
        if not callable(getattr(authenticator, "verify_access_token", None)):
            raise RightsGovernanceError("trusted OIDC authenticator is required")
        self.store = store
        self.authenticator = authenticator

    def _principal(self, access_token: str, required_role: str):
        try:
            principal = self.authenticator.verify_access_token(access_token)
        except Exception as exc:
            raise RightsGovernanceError("IAM authentication failed; rights operation denied") from exc
        required = ("issuer", "subject", "client_id", "roles", "expires_at")
        if any(not hasattr(principal, field) for field in required):
            raise RightsGovernanceError("IAM authenticator returned an invalid principal")
        if not principal.issuer or not principal.subject or not principal.client_id:
            raise RightsGovernanceError("IAM principal identity is incomplete")
        if required_role not in principal.roles:
            raise RightsGovernanceError(f"operation requires IAM role {required_role}")
        return principal

    @staticmethod
    def _validate_terms(action: str, terms: Dict[str, Any]):
        if not isinstance(terms, dict):
            raise RightsGovernanceError("rights terms must be an object")
        required = ("rights_holder", "basis", "territories", "valid_from", "valid_until",
                    "derivatives_allowed", "sublicensing_allowed", "attribution_required")
        if any(key not in terms for key in required):
            raise RightsGovernanceError("rights terms are incomplete")
        for key in ("rights_holder", "basis"):
            if not isinstance(terms[key], str) or not terms[key].strip():
                raise RightsGovernanceError(f"{key} must be a non-empty string")
        if terms["basis"] not in {"CC_LICENSE", "PUBLISHER_PERMISSION", "PUBLIC_DOMAIN", "OTHER_DOCUMENTED"}:
            raise RightsGovernanceError("unsupported rights basis")
        if not isinstance(terms["territories"], list) or not terms["territories"]:
            raise RightsGovernanceError("territories must explicitly list permitted territories")
        if any(not isinstance(x, str) or not re.fullmatch(r"[A-Z]{2}|\*", x) for x in terms["territories"]):
            raise RightsGovernanceError("territories must use ISO 3166-1 alpha-2 country codes or '*'")
        if len(set(terms["territories"])) != len(terms["territories"]):
            raise RightsGovernanceError("territories must not contain duplicates")
        for key in ("derivatives_allowed", "sublicensing_allowed", "attribution_required"):
            if not isinstance(terms[key], bool):
                raise RightsGovernanceError(f"{key} must be boolean")
        _parse_time(terms["valid_from"], "valid_from")
        if terms.get("valid_until") is not None:
            if _parse_time(terms["valid_until"], "valid_until") <= _parse_time(terms["valid_from"], "valid_from"):
                raise RightsGovernanceError("valid_until must be later than valid_from")
        if terms["attribution_required"]:
            if not isinstance(terms.get("attribution_text"), str) or not terms["attribution_text"].strip():
                raise RightsGovernanceError("attribution_text is required by the rights terms")
        if terms["basis"] == "CC_LICENSE":
            if terms["attribution_required"] is not True:
                raise RightsGovernanceError("Creative Commons BY-family licenses require explicit attribution")
            license_id = terms.get("license_id")
            match = re.fullmatch(r"CC-(BY(?:-SA|-NC(?:-SA|-ND)?|-ND)?)-([0-9.]+)", str(license_id or ""))
            if not match:
                raise RightsGovernanceError("CC license decisions require an exact supported license_id and version")
            license_url = terms.get("license_url")
            if not _https(license_url):
                raise RightsGovernanceError("CC license decisions require the official HTTPS license URL")
            parsed_license_url = urlsplit(license_url)
            expected_path = f"/licenses/{match.group(1).lower()}/{match.group(2)}/"
            if parsed_license_url.hostname not in {"creativecommons.org", "www.creativecommons.org"} or parsed_license_url.path != expected_path:
                raise RightsGovernanceError("CC license URL must match the exact declared license and version")
        if terms["basis"] == "PUBLISHER_PERMISSION":
            if not isinstance(terms.get("permission_reference"), str) or not terms["permission_reference"].strip():
                raise RightsGovernanceError("publisher permission requires a permission_reference")
        if action == "distribute" and terms["sublicensing_allowed"]:
            if not isinstance(terms.get("sublicensing_reference"), str) or not terms["sublicensing_reference"].strip():
                raise RightsGovernanceError("distribution with sublicensing requires a separate explicit sublicensing_reference")

    def grant(self, asset: VisualAsset, decisions: Iterable[Dict[str, Any]], *,
              access_token: str, reason: str) -> Dict[str, int]:
        actor = self._principal(access_token, "rights_officer")
        problem = actor.human_presence_problem()
        if problem:
            raise RightsGovernanceError(problem)
        if not isinstance(reason, str) or not reason.strip():
            raise RightsGovernanceError("rights review reason is required")
        if asset.status not in {"SCIENTIFICALLY_REVIEWED", "RIGHTS_CLEARED", "APPROVED_REFERENCE"}:
            raise RightsGovernanceError("rights review requires a scientifically reviewed figure")
        identity = figure_identity_sha256(asset)
        if actor.subject in {asset.article_source_verifier, asset.journal_verifier, asset.scientific_reviewer}:
            raise RightsGovernanceError("rights reviewer must be independent from source and scientific reviewers")
        if not isinstance(decisions, (list, tuple)) or not decisions:
            raise RightsGovernanceError("at least one action-specific rights decision is required")
        seen = set()
        prepared = []
        for decision in decisions:
            if not isinstance(decision, dict):
                raise RightsGovernanceError("each rights decision must be an object")
            action = decision.get("action")
            if action not in RIGHTS_ACTIONS:
                raise RightsGovernanceError("unsupported rights action")
            if action in seen:
                raise RightsGovernanceError("duplicate action decision in one review")
            if action not in asset.permitted_uses:
                raise RightsGovernanceError("rights decision cannot exceed the asset's declared requested actions")
            seen.add(action)
            evidence_url = decision.get("evidence_url")
            evidence_sha256 = decision.get("evidence_sha256")
            terms = decision.get("terms")
            if not _https(evidence_url):
                raise RightsGovernanceError("each action requires an HTTPS rights evidence URL")
            if not isinstance(evidence_sha256, str) or not re.fullmatch(r"[a-fA-F0-9]{64}", evidence_sha256):
                raise RightsGovernanceError("each action requires a 64-character SHA-256 evidence digest")
            self._validate_terms(action, terms)
            prepared.append((action, evidence_url, evidence_sha256.lower(), terms))
        now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
        events = [{
            "asset_id": asset.id,
            "identity_sha256": identity,
            "action": action,
            "terms": terms,
            "evidence_url": evidence_url,
            "evidence_sha256": evidence_sha256,
            "actor": actor,
            "reason": reason.strip(),
            "occurred_at": now,
        } for action, evidence_url, evidence_sha256, terms in prepared]
        return self.store.append_events(events)

    def revoke(self, asset: VisualAsset, action: str, *, access_token: str,
               reason: str) -> int:
        actor = self._principal(access_token, "rights_officer")
        if action not in RIGHTS_ACTIONS:
            raise RightsGovernanceError("unsupported rights action")
        if not isinstance(reason, str) or not reason.strip():
            raise RightsGovernanceError("revocation reason is required")
        identity = figure_identity_sha256(asset)
        latest = self.store.latest_events(asset.id, identity).get(action)
        if not latest or latest["event_type"] != "GRANT":
            raise RightsGovernanceError("no active grant exists to revoke")
        return self.store.append_event(
            asset_id=asset.id, identity_sha256=identity, action=action,
            event_type="REVOKE", terms={"revokes_event_id": latest["event_id"]},
            evidence_url=latest["evidence_url"], evidence_sha256=latest["evidence_sha256"],
            actor=actor, actor_role="rights_officer", reason=reason.strip(),
            occurred_at=datetime.now(timezone.utc).replace(microsecond=0).isoformat(),
        )

    def clearance_summary(self, asset: VisualAsset) -> Dict[str, Any]:
        identity = figure_identity_sha256(asset)
        latest = self.store.latest_events(asset.id, identity)
        grants = {}
        for action, event in latest.items():
            if event["event_type"] != "GRANT":
                continue
            terms = event["terms"]
            now = datetime.now(timezone.utc)
            if now < _parse_time(terms["valid_from"], "valid_from"):
                continue
            if terms.get("valid_until") and now >= _parse_time(terms["valid_until"], "valid_until"):
                continue
            grants[action] = event
        if not grants:
            raise RightsGovernanceError("no current action-level rights grants exist")
        bases = {event["terms"]["basis"] for event in grants.values()}
        first = next(iter(grants.values()))
        first_terms = first["terms"]
        publisher_permissions = [
            event["terms"].get("permission_reference") or event["evidence_url"]
            for event in grants.values()
            if event["terms"]["basis"] != "CC_LICENSE"
        ]
        cc_terms = [
            event["terms"] for event in grants.values()
            if event["terms"]["basis"] == "CC_LICENSE"
        ]
        use_open_license = bases == {"CC_LICENSE"}
        return {
            "permitted_uses": sorted(grants),
            "rights_status": "open_license" if use_open_license else "permission_granted",
            "rights_evidence_url": first["evidence_url"],
            "rights_scope": "figure",
            "rights_restrictions": json.dumps(
                {action: event["terms"] for action, event in grants.items()},
                ensure_ascii=False, sort_keys=True,
            ),
            "license_name": cc_terms[0]["license_id"] if use_open_license else None,
            "license_url": cc_terms[0]["license_url"] if use_open_license else None,
            "permission_reference": ";".join(sorted(set(x for x in publisher_permissions if x)))
                if not use_open_license else None,
        }

    def assert_cleared(self, asset: VisualAsset, required_actions: Iterable[str]):
        """Lifecycle gate: every declared permitted action needs a current figure-bound grant."""
        identity = figure_identity_sha256(asset)
        latest = self.store.latest_events(asset.id, identity)
        now = datetime.now(timezone.utc)
        for action in required_actions:
            grant = latest.get(action)
            if not grant or grant["event_type"] != "GRANT":
                raise RightsGovernanceError(f"RIGHTS_CLEARED requires an independent figure-level grant for '{action}'")
            terms = grant["terms"]
            if now < _parse_time(terms["valid_from"], "valid_from"):
                raise RightsGovernanceError(f"rights grant for '{action}' is not yet effective")
            if terms.get("valid_until") and now >= _parse_time(terms["valid_until"], "valid_until"):
                raise RightsGovernanceError(f"rights grant for '{action}' has expired")

    def authorize_action(self, asset: VisualAsset, action: str, *,
                         territory: str, access_token: str,
                         derivative: bool = False,
                         at: Optional[str] = None) -> Dict[str, Any]:
        self._principal(access_token, "vki_reader")
        if action not in RIGHTS_ACTIONS:
            raise RightsGovernanceError("unsupported rights action")
        if asset.status not in {"RIGHTS_CLEARED", "APPROVED_REFERENCE"}:
            raise RightsGovernanceError("figure use is blocked until the rights lifecycle gate is cleared")
        if not isinstance(territory, str) or not territory.strip():
            raise RightsGovernanceError("request territory is required")
        identity = figure_identity_sha256(asset)
        grant = self.store.latest_events(asset.id, identity).get(action)
        if not grant or grant["event_type"] != "GRANT":
            raise RightsGovernanceError(f"figure action '{action}' is not authorized")
        terms = grant["terms"]
        now = _parse_time(at, "at") if at else datetime.now(timezone.utc)
        starts = _parse_time(terms["valid_from"], "valid_from")
        ends = _parse_time(terms["valid_until"], "valid_until") if terms.get("valid_until") else None
        if now < starts or (ends is not None and now >= ends):
            raise RightsGovernanceError(f"figure action '{action}' is outside its authorized time window")
        if territory not in terms["territories"] and "*" not in terms["territories"]:
            raise RightsGovernanceError(f"figure action '{action}' is not authorized in territory '{territory}'")
        if derivative and not terms["derivatives_allowed"]:
            raise RightsGovernanceError("derivative use is not authorized by the figure rights grant")
        return {
            "authorized": True,
            "asset_id": asset.id,
            "action": action,
            "territory": territory,
            "derivative": derivative,
            "rights_event_id": grant["event_id"],
            "evidence_url": grant["evidence_url"],
            "evidence_sha256": grant["evidence_sha256"],
            "attribution_required": terms["attribution_required"],
            "attribution_text": terms.get("attribution_text"),
            "derivatives_allowed": terms["derivatives_allowed"],
            "sublicensing_allowed": terms["sublicensing_allowed"],
            "valid_until": terms.get("valid_until"),
        }

    def history(self, asset: VisualAsset, *, access_token: str):
        self._principal(access_token, "vki_auditor")
        return self.store.history(asset.id, figure_identity_sha256(asset))
