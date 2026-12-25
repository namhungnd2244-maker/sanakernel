from __future__ import annotations

from dataclasses import dataclass
import json
import os
import time
from typing import Any, Dict, FrozenSet, Optional, Sequence, Tuple
from urllib.parse import urlparse
from urllib.request import Request, urlopen

import jwt
from jwt import PyJWKClient


class IAMAuthenticationError(ValueError):
    """Raised when an OIDC identity token cannot be trusted."""


@dataclass(frozen=True)
class IAMSettings:
    issuer: str
    audience: str
    client_id: str
    roles_claim: str = ""
    discovery_url: Optional[str] = None
    jwks_url: Optional[str] = None
    algorithms: Tuple[str, ...] = ("RS256",)
    leeway_seconds: int = 30
    timeout_seconds: int = 5

    @classmethod
    def from_env(cls) -> "IAMSettings":
        issuer = os.environ.get("SANA_IAM_ISSUER", "").strip().rstrip("/")
        audience = os.environ.get("SANA_IAM_AUDIENCE", "").strip()
        client_id = os.environ.get("SANA_IAM_CLIENT_ID", "").strip()
        if not issuer or not audience or not client_id:
            raise IAMAuthenticationError(
                "SANA_IAM_ISSUER, SANA_IAM_AUDIENCE and SANA_IAM_CLIENT_ID are required"
            )
        roles_claim = os.environ.get("SANA_IAM_ROLES_CLAIM", f"resource_access.{client_id}.roles").strip()
        algorithms = tuple(x.strip() for x in os.environ.get("SANA_IAM_ALGORITHMS", "RS256").split(",") if x.strip())
        asymmetric = {"RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512", "EdDSA"}
        if not algorithms or any(x not in asymmetric for x in algorithms):
            raise IAMAuthenticationError("IAM algorithms must be an explicit asymmetric-signature allowlist")
        return cls(
            issuer=issuer,
            audience=audience,
            client_id=client_id,
            roles_claim=roles_claim,
            discovery_url=os.environ.get("SANA_IAM_DISCOVERY_URL") or None,
            jwks_url=os.environ.get("SANA_IAM_JWKS_URL") or None,
            algorithms=algorithms,
        )


MAX_REVIEW_LOGIN_AGE_SECONDS = 3600


@dataclass(frozen=True)
class AuthenticatedPrincipal:
    """Identity derived only from a successfully verified OIDC access token."""

    issuer: str
    subject: str
    audience: Tuple[str, ...]
    client_id: str
    roles: FrozenSet[str]
    token_id: Optional[str]
    issued_at: int
    expires_at: int
    auth_time: Optional[int]
    acr: Optional[str]
    amr: Tuple[str, ...]

    def human_presence_problem(self) -> str:
        """Why this login cannot carry a review or approval; empty when it can."""
        # Service accounts and other client-credential tokens carry no auth_time.
        if self.auth_time is None:
            return "review and approval require an interactive human login (auth_time claim)"
        # An old browser session does not show that the person is present for this decision.
        if time.time() - self.auth_time > MAX_REVIEW_LOGIN_AGE_SECONDS:
            return "review and approval require a sign-in within the last hour; sign in again"
        return ""


class OIDCAuthenticator:
    """OIDC JWT verifier using issuer discovery and cached JWKS; fail-closed."""

    def __init__(self, settings: IAMSettings, *, jwks_client: Any = None,
                 discovery: Optional[Dict[str, Any]] = None):
        if not settings.issuer or not settings.audience or not settings.client_id:
            raise IAMAuthenticationError("issuer, audience and client_id are required")
        if not self._https_or_loopback(settings.issuer):
            raise IAMAuthenticationError("OIDC issuer must use HTTPS except for loopback development")
        asymmetric = {"RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512", "EdDSA"}
        if not settings.algorithms or any(alg not in asymmetric for alg in settings.algorithms):
            raise IAMAuthenticationError("OIDC algorithms must be an explicit asymmetric-signature allowlist")
        self.settings = settings
        self._jwks_client = jwks_client
        self._discovery = discovery

    @staticmethod
    def _https_or_loopback(url: str) -> bool:
        parsed = urlparse(url)
        if parsed.scheme == "https":
            return True
        return parsed.scheme == "http" and parsed.hostname in {"localhost", "127.0.0.1", "::1"}

    def _load_discovery(self) -> Dict[str, Any]:
        if self._discovery is None:
            url = self.settings.discovery_url or self.settings.issuer + "/.well-known/openid-configuration"
            if not self._https_or_loopback(url):
                raise IAMAuthenticationError("OIDC discovery URL must use HTTPS")
            request = Request(url, headers={"Accept": "application/json", "User-Agent": "SANA-VKI/1"})
            try:
                with urlopen(request, timeout=self.settings.timeout_seconds) as response:  # nosec B310 - scheme checked above
                    self._discovery = json.loads(response.read().decode("utf-8"))
            except Exception as exc:
                raise IAMAuthenticationError("OIDC discovery endpoint is unavailable") from exc
        payload = self._discovery
        if not isinstance(payload, dict) or payload.get("issuer") != self.settings.issuer:
            raise IAMAuthenticationError("OIDC discovery issuer mismatch")
        if not isinstance(payload.get("jwks_uri"), str) or not self._https_or_loopback(payload["jwks_uri"]):
            raise IAMAuthenticationError("OIDC discovery did not provide a secure JWKS URI")
        return payload

    def _get_jwks_client(self) -> Any:
        if self._jwks_client is not None:
            return self._jwks_client
        jwks_url = self.settings.jwks_url or self._load_discovery()["jwks_uri"]
        if not self._https_or_loopback(jwks_url):
            raise IAMAuthenticationError("JWKS URL must use HTTPS")
        self._jwks_client = PyJWKClient(jwks_url, timeout=self.settings.timeout_seconds)
        return self._jwks_client

    @staticmethod
    def _claim(payload: Dict[str, Any], path: str) -> Any:
        value: Any = payload
        for key in path.split("."):
            if not isinstance(value, dict):
                return None
            value = value.get(key)
        return value

    def verify_access_token(self, token: str) -> AuthenticatedPrincipal:
        if not isinstance(token, str) or not token.strip() or len(token) > 16384:
            raise IAMAuthenticationError("a bounded bearer access token is required")
        try:
            header = jwt.get_unverified_header(token)
            algorithm = header.get("alg")
            if algorithm not in self.settings.algorithms or algorithm == "none":
                raise IAMAuthenticationError("token signing algorithm is not allowed")
            signing_key = self._get_jwks_client().get_signing_key_from_jwt(token).key
            claims = jwt.decode(
                token,
                signing_key,
                algorithms=list(self.settings.algorithms),
                audience=self.settings.audience,
                issuer=self.settings.issuer,
                leeway=self.settings.leeway_seconds,
                options={
                    "require": ["iss", "sub", "aud", "exp", "iat"],
                    "verify_signature": True,
                    "verify_exp": True,
                    "verify_iat": True,
                    "verify_nbf": True,
                    "verify_aud": True,
                    "verify_iss": True,
                },
            )
        except IAMAuthenticationError:
            raise
        except Exception as exc:
            raise IAMAuthenticationError("OIDC access token validation failed") from exc

        # Keycloak emits typ=Bearer in access-token claims and typ=ID in ID
        # tokens. Audience/azp alone cannot distinguish them when both target the
        # same public client; reject missing or non-access token types.
        if claims.get("typ") != "Bearer":
            raise IAMAuthenticationError("token is not a Keycloak Bearer access token")

        subject = claims.get("sub")
        issuer = claims.get("iss")
        if not isinstance(subject, str) or not subject.strip() or issuer != self.settings.issuer:
            raise IAMAuthenticationError("token subject or issuer is invalid")

        audience = claims.get("aud")
        audiences = (audience,) if isinstance(audience, str) else tuple(audience or ())
        authorized_party = claims.get("azp")
        if authorized_party != self.settings.client_id:
            raise IAMAuthenticationError("token authorized party does not match the configured OIDC client")

        roles_claim = self.settings.roles_claim or f"resource_access.{self.settings.client_id}.roles"
        roles = self._claim(claims, roles_claim)
        if not isinstance(roles, list) or any(not isinstance(role, str) for role in roles):
            raise IAMAuthenticationError("required IAM roles claim is missing or malformed")
        allowed_roles = {
            "vki_reader", "vki_auditor", "vki_backup_operator",
            "metadata_ingestor", "article_source_verifier", "journal_verifier", "scientific_reviewer",
            "rights_officer", "knowledge_approver", "steward",
        }
        if set(roles) - allowed_roles:
            raise IAMAuthenticationError("IAM token contains an unknown SANA VKI role")

        issued_at = claims.get("iat")
        expires_at = claims.get("exp")
        if (
            isinstance(issued_at, bool) or not isinstance(issued_at, int)
            or isinstance(expires_at, bool) or not isinstance(expires_at, int)
            or expires_at <= issued_at
        ):
            raise IAMAuthenticationError("token timestamps are invalid or expiration does not follow issuance")
        auth_time = claims.get("auth_time")
        if auth_time is not None and (isinstance(auth_time, bool) or not isinstance(auth_time, int)):
            raise IAMAuthenticationError("auth_time is invalid")
        amr = claims.get("amr", [])
        if not isinstance(amr, list) or any(not isinstance(item, str) for item in amr):
            raise IAMAuthenticationError("amr claim is invalid")

        return AuthenticatedPrincipal(
            issuer=issuer,
            subject=subject,
            audience=audiences,
            client_id=authorized_party or self.settings.client_id,
            roles=frozenset(roles),
            token_id=claims.get("jti") if isinstance(claims.get("jti"), str) else None,
            issued_at=issued_at,
            expires_at=expires_at,
            auth_time=auth_time,
            acr=claims.get("acr") if isinstance(claims.get("acr"), str) else None,
            amr=tuple(amr),
        )
