import unittest
import time
from types import SimpleNamespace

import jwt
from cryptography.hazmat.primitives.asymmetric import rsa

from sana_kernel.iam import IAMAuthenticationError, IAMSettings, OIDCAuthenticator


class FakeJWKS:
    def __init__(self, key):
        self.key = key

    def get_signing_key_from_jwt(self, token):
        return SimpleNamespace(key=self.key)


class OIDCAuthenticatorTests(unittest.TestCase):
    def setUp(self):
        self.private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
        self.settings = IAMSettings(
            issuer="https://id.example.test/realms/sana",
            audience="sana-kernel",
            client_id="sana-kernel",
            roles_claim="resource_access.sana-kernel.roles",
        )
        self.auth = OIDCAuthenticator(self.settings, jwks_client=FakeJWKS(self.private_key.public_key()))

    def token(self, **overrides):
        claims = {
            "iss": self.settings.issuer,
            "typ": "Bearer",
            "sub": "user-123",
            "aud": self.settings.audience,
            "azp": self.settings.client_id,
            "iat": int(time.time()) - 5,
            "exp": int(time.time()) + 3600,
            "auth_time": int(time.time()) - 10,
            "jti": "jti-123",
            "amr": ["pwd", "otp"],
            "resource_access": {"sana-kernel": {"roles": ["journal_verifier"]}},
        }
        claims.update(overrides)
        return jwt.encode(claims, self.private_key, algorithm="RS256", headers={"kid": "test-key"})

    def test_verifies_signature_and_derives_identity_and_roles(self):
        principal = self.auth.verify_access_token(self.token())
        self.assertEqual(principal.subject, "user-123")
        self.assertEqual(principal.issuer, self.settings.issuer)
        self.assertEqual(principal.client_id, "sana-kernel")
        self.assertEqual(principal.roles, frozenset({"journal_verifier"}))
        self.assertEqual(principal.token_id, "jti-123")
        self.assertEqual(principal.amr, ("pwd", "otp"))

    def test_default_roles_claim_is_derived_from_configured_client(self):
        settings = IAMSettings(
            issuer=self.settings.issuer,
            audience=self.settings.audience,
            client_id=self.settings.client_id,
        )
        auth = OIDCAuthenticator(settings, jwks_client=FakeJWKS(self.private_key.public_key()))
        principal = auth.verify_access_token(self.token())
        self.assertEqual(principal.roles, frozenset({"journal_verifier"}))

    def test_rejects_keycloak_id_token_even_when_audience_and_azp_match(self):
        with self.assertRaisesRegex(IAMAuthenticationError, "not a Keycloak Bearer access token"):
            self.auth.verify_access_token(self.token(typ="ID", nonce="valid-id-token-nonce"))

    def test_rejects_missing_keycloak_access_token_type_claim(self):
        claims = {
            "iss": self.settings.issuer,
            "sub": "user-123",
            "aud": self.settings.audience,
            "azp": self.settings.client_id,
            "iat": int(time.time()) - 5,
            "exp": int(time.time()) + 3600,
            "resource_access": {"sana-kernel": {"roles": ["journal_verifier"]}},
        }
        token = jwt.encode(claims, self.private_key, algorithm="RS256", headers={"kid": "test-key"})
        with self.assertRaisesRegex(IAMAuthenticationError, "not a Keycloak Bearer access token"):
            self.auth.verify_access_token(token)

    def test_rejects_expiration_not_after_issuance(self):
        now = int(time.time())
        with self.assertRaisesRegex(IAMAuthenticationError, "timestamps are invalid"):
            self.auth.verify_access_token(self.token(iat=now + 5, exp=now + 4))

    def test_rejects_boolean_numeric_timestamps(self):
        with self.assertRaisesRegex(IAMAuthenticationError, "timestamps are invalid"):
            self.auth.verify_access_token(self.token(iat=True))

    def test_rejects_wrong_issuer(self):
        with self.assertRaises(IAMAuthenticationError):
            self.auth.verify_access_token(self.token(iss="https://attacker.invalid"))

    def test_rejects_wrong_audience(self):
        with self.assertRaises(IAMAuthenticationError):
            self.auth.verify_access_token(self.token(aud="another-api"))

    def test_rejects_wrong_authorized_party(self):
        with self.assertRaisesRegex(IAMAuthenticationError, "authorized party"):
            self.auth.verify_access_token(self.token(azp="other-client"))

    def test_rejects_expired_token(self):
        with self.assertRaises(IAMAuthenticationError):
            self.auth.verify_access_token(self.token(exp=1700000000))

    def test_rejects_missing_roles_claim(self):
        with self.assertRaisesRegex(IAMAuthenticationError, "roles claim"):
            self.auth.verify_access_token(self.token(resource_access={}))

    def test_rejects_unknown_application_role(self):
        with self.assertRaisesRegex(IAMAuthenticationError, "unknown SANA VKI role"):
            self.auth.verify_access_token(self.token(
                resource_access={"sana-kernel": {"roles": ["super_admin"]}}
            ))

    def test_rejects_modified_signature(self):
        token = self.token()
        parts = token.split(".")
        parts[2] = ("A" if parts[2][0] != "A" else "B") + parts[2][1:]
        with self.assertRaises(IAMAuthenticationError):
            self.auth.verify_access_token(".".join(parts))

    def test_rejects_unsigned_algorithm(self):
        token = jwt.encode(
            {"iss": self.settings.issuer, "sub": "x", "aud": self.settings.audience,
             "azp": self.settings.client_id, "iat": int(time.time()) - 5, "exp": int(time.time()) + 3600},
            key="",
            algorithm="none",
        )
        with self.assertRaises(IAMAuthenticationError):
            self.auth.verify_access_token(token)

    def test_discovery_issuer_mismatch_fails_closed(self):
        auth = OIDCAuthenticator(
            self.settings,
            jwks_client=FakeJWKS(self.private_key.public_key()),
            discovery={"issuer": "https://attacker.invalid", "jwks_uri": "https://id.example.test/keys"},
        )
        with self.assertRaisesRegex(IAMAuthenticationError, "discovery issuer mismatch"):
            auth._load_discovery()


if __name__ == "__main__":
    unittest.main()
