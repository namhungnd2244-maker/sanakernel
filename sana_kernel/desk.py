"""Knowledge desk: write, review and approve records in the local workbench.

The desk adds no authority of its own. Every action goes through KnowledgeEngine with the
access token of the person who signed in, so the charter's rules hold here as they do on the
command line. The token stays in memory and is never sent to the page.
"""
from __future__ import annotations

import re
import threading
import time
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional

from .community import personal_details
from .engine import READER_ROLES, TRANSITION_ROLES, KnowledgeEngine
from .iam import MAX_REVIEW_LOGIN_AGE_SECONDS, IAMAuthenticationError, IAMSettings, OIDCAuthenticator
from .models import KnowledgeRecord, ValidationError
from .oidc_login import login_with_pkce
from .store import SQLiteStore

# The kinds of record a clinician writes; the command line offers all of them.
KINDS = {"CONCEPT": "CON", "EVIDENCE": "EVD", "GUIDELINE": "GDL", "SAFETY_ALERT": "SAF", "LEARNING_MODULE": "LRN"}
TEXT = ("title", "summary", "domain", "certainty", "evidence_population", "rights")
OPTIONAL = ("pediatric_appraisal", "owner", "deputy_owner", "review_due", "license", "supersedes")
LISTS = ("age_groups", "modalities", "limitations")
SIGN_IN_SECONDS = 180


class DeskError(ValueError):
    """The desk cannot do this; the message says what the person can do."""


class SignInNeeded(DeskError):
    pass


def build_record(form: Any, record_id: str = "", version: str = "1.0.0") -> Dict[str, Any]:
    """Turn the page's form into a record. Whatever the form may not state is refused."""
    if not isinstance(form, dict):
        raise DeskError("the form is not readable")
    unknown = set(form) - {*TEXT, *OPTIONAL, *LISTS, "id", "kind", "claims", "sources", "ai_assisted"}
    if unknown:
        raise DeskError(f"the form has unexpected fields: {', '.join(sorted(unknown))}")
    kind = form.get("kind")
    if kind not in KINDS:
        raise DeskError("choose the kind of record")
    record: Dict[str, Any] = {name: str(form.get(name) or "").strip() for name in TEXT}
    record.update({name: str(form.get(name) or "").strip() or None for name in OPTIONAL})
    record.update({name: [str(item).strip() for item in form.get(name) or [] if str(item).strip()] for name in LISTS})
    sources, claims = form.get("sources") or [], form.get("claims") or []
    if not all(isinstance(item, dict) for item in [*sources, *claims]):
        raise DeskError("the form is not readable")
    record["sources"] = [{key: value for key, value in {
        "id": f"SRC-{number}", "title": str(source.get("title") or "").strip(), "doi": str(source.get("doi") or "").strip(),
        "pmid": str(source.get("pmid") or "").strip(), "year": source.get("year")}.items() if value}
        for number, source in enumerate(sources, 1)]
    record["claims"] = [{"text": str(claim.get("text") or "").strip(), "kind": "evidence",
                         "source_ids": [f"SRC-{int(n)}" for n in claim.get("sources") or [] if str(n).isdigit()]}
                        for claim in claims]
    record.update(record_type=kind, ai_assisted=bool(form.get("ai_assisted")), version=version,
                  id=record_id or f"SANA-{KINDS[kind]}-{record['domain']}-0001")
    if kind == "SAFETY_ALERT":
        record["critical"] = True
    texts = [record["title"], record["summary"], *record["limitations"], *(claim["text"] for claim in record["claims"])]
    found = next(filter(None, map(personal_details, texts)), None)
    if found:
        raise DeskError(f"the text seems to contain {found}; remove it")
    return record


class Desk:
    def __init__(self, store: str | Path, settings: Optional[IAMSettings] = None, *,
                 authenticator: Any = None, login: Callable = login_with_pkce):
        self.store = Path(store)
        self.settings = settings
        self.authenticator = authenticator or (OIDCAuthenticator(settings) if settings else None)
        self.login = login
        self._token: Optional[str] = None
        self._principal: Any = None
        self._signing_in = threading.Lock()

    # -- Who is here -----------------------------------------------------------------

    def session(self) -> Dict[str, Any]:
        signed_in = bool(self._principal and self._principal.expires_at > time.time())
        return {"configured": self.settings is not None, "signed_in": signed_in,
                "roles": sorted(self._principal.roles) if signed_in else []}

    def sign_in(self) -> Dict[str, Any]:
        if self.settings is None:
            raise DeskError("no login server is set; start sana-web with --issuer")
        if not self._signing_in.acquire(blocking=False):
            raise DeskError("a sign-in is already open in another tab")
        try:
            # Always recent enough for a review, so nobody is stopped halfway through one.
            token = self.login(self.settings, self.authenticator, max_age=MAX_REVIEW_LOGIN_AGE_SECONDS,
                               timeout_seconds=SIGN_IN_SECONDS)
            self._principal, self._token = self.authenticator.verify_access_token(token), token
        except IAMAuthenticationError as exc:
            raise DeskError(str(exc)) from exc
        finally:
            self._signing_in.release()
        return self.session()

    def sign_out(self) -> Dict[str, Any]:
        """Forget the person here. The login server's own session ends in the browser."""
        self._token = self._principal = None
        return self.session()

    def _engine(self) -> KnowledgeEngine:
        if not self.session()["signed_in"]:
            raise SignInNeeded("sign in first")
        return KnowledgeEngine(SQLiteStore(self.store), self.authenticator)

    # -- Records ---------------------------------------------------------------------

    def records(self) -> List[Dict[str, Any]]:
        """Every record with what this person may do next."""
        engine = self._engine()
        roles = self._principal.roles
        if not roles & READER_ROLES:
            return []
        engine.authorize(self._token, READER_ROLES)
        return [self._describe(engine, record, roles) for record in engine.store.list()]

    def _describe(self, engine, record: KnowledgeRecord, roles) -> Dict[str, Any]:
        def possible(target):
            try:
                record.can_transition(target)
                return True
            except ValidationError:
                return False

        return {
            **{name: getattr(record, name) for name in ("id", "title", "summary", "status", "version", "claims", "sources",
                                                        "limitations", "certainty", "review_due", "ai_assisted")},
            "gaps": [message for messages in record.official_gaps().values() for message in messages],
            "actions": [target for target, role in TRANSITION_ROLES.items()
                        if role in roles and target != "SUPERSEDED" and possible(target)],
            "editable": "metadata_ingestor" in roles and record.status in {"DRAFT", "EVIDENCE_REVIEWED"},
            "history": [{"action": event["action"], "to": event["to_status"], "role": event["actor_role"],
                         "at": event["occurred_at"], "reason": event["reason"]} for event in engine.store.audit(record.id)],
        }

    def form_of(self, record_id: str) -> Dict[str, Any]:
        """A stored record, as the form that made it."""
        record = self._engine().get(record_id, access_token=self._token)
        number = {source["id"]: index for index, source in enumerate(record.sources, 1)}
        return {
            **{name: getattr(record, name) or "" for name in (*TEXT, *OPTIONAL)},
            **{name: getattr(record, name) for name in LISTS},
            "id": record.id, "kind": record.record_type, "ai_assisted": record.ai_assisted,
            "sources": [{name: source.get(name, "") for name in ("title", "doi", "pmid", "year")} for source in record.sources],
            "claims": [{"text": claim["text"], "sources": [number[s] for s in claim.get("source_ids", [])]} for claim in record.claims],
        }

    @staticmethod
    def check(form: Any) -> Dict[str, Any]:
        """What is wrong, and what approval will still need. Works without signing in."""
        try:
            record = KnowledgeRecord.from_dict(build_record(form))
        except (DeskError, ValidationError) as exc:
            return {"problem": str(exc), "gaps": []}
        return {"problem": "", "gaps": [message for messages in record.official_gaps().values() for message in messages]}

    def save(self, form: Any, reason: str) -> Dict[str, Any]:
        engine = self._engine()
        record_id = str(form.get("id") or "") if isinstance(form, dict) else ""
        if record_id:
            current = engine.get(record_id, access_token=self._token)
            major, minor, _patch = current.version.split(".")
            record = engine.revise(record_id, build_record(form, record_id, f"{major}.{int(minor) + 1}.0"),
                                   reason=reason, access_token=self._token)
        else:
            first = build_record(form)["id"]
            used = [int(record.id[-4:]) for record in engine.store.list() if record.id[:-4] == first[:-4]]
            record = engine.ingest(build_record(form, f"{first[:-4]}{max(used, default=0) + 1:04d}"), access_token=self._token)
        return {"id": record.id, "status": record.status, "version": record.version}

    def move(self, record_id: str, target: str, reason: str, *, authority: str = "", reference: str = "") -> Dict[str, Any]:
        record = self._engine().transition(record_id, target, reason=reason, access_token=self._token,
                                           approval_authority=authority or None, clinical_approval_ref=reference or None)
        return {"id": record.id, "status": record.status, "version": record.version}


def read_identifier(value: Any) -> str:
    text = str(value or "")
    if not re.fullmatch(r"SANA-[A-Z]{3}-D\d{2}-\d{4}", text):
        raise DeskError("unknown record")
    return text
