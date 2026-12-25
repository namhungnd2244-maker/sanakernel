#!/usr/bin/env python3
"""Check the login rules against a real Keycloak that runs on this computer.

Signs in as four throw-away people through Keycloak's own login page, without a browser:
the three-person lifecycle, refusal of missing roles, and a new password prompt when the
sign-in is too old. It creates users, so it refuses any address other than this computer.

  KC_ADMIN_PASSWORD=... python scripts/iam_keycloak_check.py [http://127.0.0.1:8180]
"""
from __future__ import annotations

import html
import http.cookiejar
import json
import os
from pathlib import Path
import re
import secrets
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT), str(ROOT / "tests")]

from sana_kernel.engine import KnowledgeEngine
from sana_kernel.iam import IAMSettings, OIDCAuthenticator
from sana_kernel.models import ValidationError
from sana_kernel.oidc_login import login_with_pkce
from sana_kernel.store import SQLiteStore
from test_charter_v1 import RID, ready_record

DIRECT = urllib.request.ProxyHandler({})  # Never through a proxy: everything is on this computer.


class Person:
    """Someone with a browser: keeps cookies, and types the password only when asked."""

    def __init__(self, name, password):
        self.name, self.password, self.prompts = name, password, 0
        # Browsers treat 127.0.0.1 as secure, and Keycloak marks its cookies so; Python needs to be told.
        policy = http.cookiejar.DefaultCookiePolicy(secure_protocols=("http", "https"))
        self.browser = urllib.request.build_opener(
            DIRECT, urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar(policy)))

    def _visit(self, url):
        page = self.browser.open(url, timeout=20).read().decode("utf-8")
        form = re.search(r'<form[^>]*id="kc-form-login"[^>]*action="([^"]+)"', page)
        if form:
            self.prompts += 1
            answer = urllib.parse.urlencode({"username": self.name, "password": self.password, "credentialId": ""}).encode()
            self.browser.open(html.unescape(form.group(1)), data=answer, timeout=20).read()

    def open(self, url):
        threading.Thread(target=self._visit, args=(url,), daemon=True).start()
        return True


def administer(base, password):
    direct = urllib.request.build_opener(DIRECT)

    def call(method, path, data=None, token=None, form=False):
        body = None if data is None else (urllib.parse.urlencode(data) if form else json.dumps(data)).encode()
        headers = {"Content-Type": "application/x-www-form-urlencoded" if form else "application/json"}
        if token:
            headers["Authorization"] = "Bearer " + token
        with direct.open(urllib.request.Request(base + path, data=body, headers=headers, method=method), timeout=20) as answer:
            text = answer.read()
            return json.loads(text) if text else answer.headers.get("Location")

    token = call("POST", "/realms/master/protocol/openid-connect/token",
                 {"grant_type": "password", "client_id": "admin-cli", "username": "admin", "password": password}, form=True)["access_token"]
    groups = {group["name"]: group["id"] for group in call("GET", "/admin/realms/sana/groups", token=token)}
    people, created = {}, []
    for role, group in (("contributor", "Contributors"), ("reviewer", "Reviewers"), ("approver", "Approvers"), ("steward", "Stewards")):
        name, phrase = f"{role}-{secrets.token_hex(3)}", secrets.token_urlsafe(24)
        user = call("POST", "/admin/realms/sana/users", {
            "username": name, "enabled": True, "email": f"{name}@example.org", "emailVerified": True, "firstName": role,
            "lastName": "Check", "credentials": [{"type": "password", "value": phrase, "temporary": False}]}, token).rsplit("/", 1)[1]
        created.append(user)
        call("PUT", f"/admin/realms/sana/users/{user}/groups/{groups[group]}", token=token)
        people[role] = Person(name, phrase)
    return people, lambda: [call("DELETE", f"/admin/realms/sana/users/{user}", token=token) for user in created]


def main() -> int:
    base = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8180").rstrip("/")
    if urllib.parse.urlsplit(base).hostname not in {"127.0.0.1", "localhost"}:
        print("error: this check creates users, so it only runs against a Keycloak on this computer", file=sys.stderr)
        return 2
    os.environ["NO_PROXY"] = os.environ["no_proxy"] = "127.0.0.1,localhost"
    settings = IAMSettings(issuer=f"{base}/realms/sana", audience="sana-kernel", client_id="sana-kernel")
    authenticator = OIDCAuthenticator(settings)
    people, clean_up = administer(base, os.environ.get("KC_ADMIN_PASSWORD", ""))
    failures = []

    def check(name, passed):
        print(("PASS  " if passed else "FAIL  ") + name)
        failures.extend([] if passed else [name])

    def sign_in(role, max_age=None):
        return login_with_pkce(settings, authenticator, open_browser=people[role].open, max_age=max_age, timeout_seconds=60)

    def refused(action):
        try:
            action()
        except ValidationError:
            return True
        return False

    try:
        with tempfile.TemporaryDirectory(prefix="sana-iam-check-") as folder:
            engine = KnowledgeEngine(SQLiteStore(Path(folder) / "check.sqlite3"), authenticator)
            contributor, reviewer, approver = (sign_in(role) for role in ("contributor", "reviewer", "approver"))
            move = lambda token, target, **more: engine.transition(RID, target, reason="check", access_token=token, **more)
            engine.ingest(ready_record(), access_token=contributor)
            check("a contributor adds a draft", engine.store.get(RID).status == "DRAFT")
            check("a contributor cannot review", refused(lambda: move(contributor, "EVIDENCE_REVIEWED")))
            move(reviewer, "EVIDENCE_REVIEWED")
            check("a reviewer cannot approve", refused(lambda: move(reviewer, "APPROVED_REFERENCE", approval_authority="Check board")))
            move(approver, "APPROVED_REFERENCE", approval_authority="Check board")
            check("three people make a record official", engine.get(RID).status == "APPROVED_REFERENCE")

        steward = people["steward"]
        when = lambda token: authenticator.verify_access_token(token).auth_time
        first = when(sign_in("steward"))
        check("the token says when the person signed in", isinstance(first, int))
        time.sleep(4)
        again = when(sign_in("steward"))
        check("an open session is reused without a password", steward.prompts == 1 and again == first)
        fresh = when(sign_in("steward", max_age=2))
        check("an old sign-in must be renewed for a review", steward.prompts == 2 and fresh > first)
    finally:
        clean_up()
    print("RESULT", "FAIL" if failures else "PASS")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
