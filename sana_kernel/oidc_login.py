from __future__ import annotations

"""Loopback Authorization Code + PKCE login for the public SANA Kernel OIDC client.

No password, client secret, refresh token, or access token is persisted by this module.
"""

import base64
import hashlib
import hmac
import json
import os
import secrets
import urllib.parse
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer
from typing import Any, Dict, Optional

import jwt

from .iam import IAMAuthenticationError, IAMSettings, OIDCAuthenticator


class _NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    """Never forward an authorization code or PKCE verifier to a redirect target."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise IAMAuthenticationError("OIDC token endpoint redirects are not permitted")


def _post_token_endpoint(request, timeout):
    opener = urllib.request.build_opener(_NoRedirectHandler())
    return opener.open(request, timeout=timeout)


class _CallbackServer(HTTPServer):
    # Permit immediate sequential CLI logins after the previous loopback socket closes. On Windows
    # that already works, and the option would let another program take over the callback port.
    allow_reuse_address = os.name != "nt"


def _b64url(raw: bytes) -> str:
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode("ascii")


def access_token_from_env_or_login(settings: IAMSettings, authenticator: OIDCAuthenticator, *,
                                   max_age: Optional[int] = None) -> str:
    """Use SANA_IAM_ACCESS_TOKEN when supplied, otherwise a browser login. Never stored."""
    return os.environ.get("SANA_IAM_ACCESS_TOKEN", "").strip() or login_with_pkce(
        settings, authenticator, max_age=max_age)


def login_with_pkce(
    settings: IAMSettings,
    authenticator: OIDCAuthenticator,
    *,
    redirect_host: str = "127.0.0.1",
    redirect_port: int = 8765,
    timeout_seconds: int = 300,
    open_browser=webbrowser.open,
    max_age: Optional[int] = None,
) -> str:
    """Perform a loopback OIDC Authorization Code flow with PKCE S256.

    The callback binds only to IPv4 loopback. State, nonce and PKCE verifier are
    one-time random values. The resulting access token is returned in memory only.
    max_age asks the provider to sign the person in again if their session is older.
    """
    if redirect_host != "127.0.0.1" or redirect_port != 8765:
        raise IAMAuthenticationError("SANA PKCE callback must use the approved 127.0.0.1:8765 loopback URI")
    discovery = authenticator._load_discovery()
    authorization_endpoint = discovery.get("authorization_endpoint")
    token_endpoint = discovery.get("token_endpoint")
    if not isinstance(authorization_endpoint, str) or not isinstance(token_endpoint, str):
        raise IAMAuthenticationError("OIDC discovery is missing authorization or token endpoint")
    if not authenticator._https_or_loopback(authorization_endpoint) or not authenticator._https_or_loopback(token_endpoint):
        raise IAMAuthenticationError("OIDC authorization and token endpoints must use HTTPS or loopback development")

    redirect_uri = f"http://{redirect_host}:{redirect_port}/callback"
    state = secrets.token_urlsafe(32)
    nonce = secrets.token_urlsafe(32)
    verifier = secrets.token_urlsafe(64)
    challenge = _b64url(hashlib.sha256(verifier.encode("ascii")).digest())
    received: Dict[str, str] = {}

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            parsed = urllib.parse.urlsplit(self.path)
            if parsed.path != "/callback":
                self.send_error(404)
                return
            if len(self.path) > 8192:
                self.send_error(414)
                return
            params = urllib.parse.parse_qs(parsed.query, keep_blank_values=True)
            states = params.get("state", [])
            codes = params.get("code", [])
            errors = params.get("error", [])
            if len(states) != 1 or len(codes) > 1 or len(errors) > 1:
                received["error"] = "OIDC callback contains ambiguous duplicate parameters"
            elif not hmac.compare_digest(states[0], state):
                received["error"] = "OIDC callback state mismatch"
            elif errors:
                received["error"] = "OIDC authorization was denied"
            elif len(codes) != 1 or not codes[0] or len(codes[0]) > 4096:
                received["error"] = "OIDC callback did not contain a valid authorization code"
            else:
                received["code"] = codes[0]
            body = (b"Authentication completed. You may close this browser window."
                    if "code" in received else b"Authentication failed. Return to SANA Kernel.")
            self.send_response(200 if "code" in received else 400)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *_args):
            return

    try:
        server = _CallbackServer((redirect_host, redirect_port), Handler)
    except OSError as exc:
        raise IAMAuthenticationError("OIDC callback port 8765 is unavailable; close the existing listener and retry") from exc
    server.timeout = 1
    authorization_url = authorization_endpoint + "?" + urllib.parse.urlencode({
        "client_id": settings.client_id,
        "response_type": "code",
        "redirect_uri": redirect_uri,
        "scope": "openid",
        "state": state,
        "nonce": nonce,
        "code_challenge": challenge,
        "code_challenge_method": "S256",
        **({"max_age": str(max_age)} if max_age is not None else {}),
    })
    try:
        if not open_browser(authorization_url):
            raise IAMAuthenticationError("could not open the system browser for OIDC login")
        # Handle one callback only. The fixed loopback listener is never exposed externally.
        import time
        end_at = time.monotonic() + timeout_seconds
        while time.monotonic() < end_at and not received:
            server.handle_request()
        if "error" in received:
            raise IAMAuthenticationError(received["error"])
        if "code" not in received:
            raise IAMAuthenticationError("OIDC login timed out waiting for the loopback callback")

        body = urllib.parse.urlencode({
            "grant_type": "authorization_code",
            "client_id": settings.client_id,
            "code": received["code"],
            "redirect_uri": redirect_uri,
            "code_verifier": verifier,
        }).encode("ascii")
        request = urllib.request.Request(
            token_endpoint, data=body,
            headers={"Accept": "application/json", "Content-Type": "application/x-www-form-urlencoded",
                     "Cache-Control": "no-store", "User-Agent": "SANA-Kernel/1"},
            method="POST",
        )
        try:
            with _post_token_endpoint(request, timeout=settings.timeout_seconds) as response:
                raw = response.read(1_000_001)
        except IAMAuthenticationError:
            raise
        except Exception as exc:
            raise IAMAuthenticationError("OIDC authorization-code exchange failed") from exc
        if len(raw) > 1_000_000:
            raise IAMAuthenticationError("OIDC token response exceeds the configured size limit")
        try:
            token_response = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            raise IAMAuthenticationError("OIDC token response is not valid JSON") from exc
        token_type = token_response.get("token_type") if isinstance(token_response, dict) else None
        if not isinstance(token_type, str) or token_type.lower() != "bearer":
            raise IAMAuthenticationError("OIDC token response is missing Bearer token type")
        access_token = token_response.get("access_token")
        id_token = token_response.get("id_token")
        if (
            not isinstance(access_token, str) or not access_token
            or len(access_token) > 16384
            or not isinstance(id_token, str) or not id_token
            or len(id_token) > 16384
        ):
            raise IAMAuthenticationError("OIDC response must contain bounded access_token and id_token values")

        principal = authenticator.verify_access_token(access_token)
        try:
            header = jwt.get_unverified_header(id_token)
            if header.get("alg") not in settings.algorithms or header.get("alg") == "none":
                raise IAMAuthenticationError("OIDC ID token signing algorithm is not allowed")
            key = authenticator._get_jwks_client().get_signing_key_from_jwt(id_token).key
            id_claims = jwt.decode(
                id_token, key, algorithms=list(settings.algorithms),
                audience=settings.client_id, issuer=settings.issuer,
                leeway=settings.leeway_seconds,
                options={"require": ["iss", "sub", "aud", "exp", "iat", "nonce"],
                         "verify_signature": True, "verify_exp": True,
                         "verify_iat": True, "verify_nbf": True,
                         "verify_aud": True, "verify_iss": True},
            )
        except IAMAuthenticationError:
            raise
        except Exception as exc:
            raise IAMAuthenticationError("OIDC ID token validation failed") from exc
        if id_claims.get("typ") != "ID":
            raise IAMAuthenticationError("OIDC token response did not contain a Keycloak ID token")
        if not isinstance(id_claims.get("nonce"), str) or not hmac.compare_digest(id_claims["nonce"], nonce):
            raise IAMAuthenticationError("OIDC ID token nonce mismatch")
        if id_claims.get("azp") != settings.client_id:
            raise IAMAuthenticationError("OIDC ID token authorized party does not match the configured client")
        if id_claims.get("sub") != principal.subject:
            raise IAMAuthenticationError("OIDC ID token and access token subjects do not match")
        return access_token
    finally:
        server.server_close()
