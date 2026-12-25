import hashlib
import http.client
import io
import json
import threading
import time
import unittest
import urllib.parse
import urllib.request
from unittest.mock import patch

import jwt
from cryptography.hazmat.primitives.asymmetric import rsa

from sana_kernel.iam import IAMSettings, OIDCAuthenticator, IAMAuthenticationError
from sana_kernel.oidc_login import login_with_pkce


class FakeJWKS:
    def __init__(self, key):
        self.key = key

    def get_signing_key_from_jwt(self, token):
        return type("SigningKey", (), {"key": self.key})()


class PKCELoginTests(unittest.TestCase):
    def setUp(self):
        self.private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
        self.settings = IAMSettings(
            issuer="http://localhost:8180/realms/sana",
            audience="sana-kernel",
            client_id="sana-kernel",
            roles_claim="resource_access.sana-kernel.roles",
        )
        self.discovery = {
            "issuer": self.settings.issuer,
            "authorization_endpoint": self.settings.issuer + "/protocol/openid-connect/auth",
            "token_endpoint": self.settings.issuer + "/protocol/openid-connect/token",
            "jwks_uri": self.settings.issuer + "/protocol/openid-connect/certs",
        }
        self.auth = OIDCAuthenticator(
            self.settings,
            jwks_client=FakeJWKS(self.private_key.public_key()),
            discovery=self.discovery,
        )

    def _tokens(self, nonce):
        now = int(time.time())
        access = jwt.encode({
            "iss": self.settings.issuer, "typ": "Bearer", "sub": "synthetic-user",
            "aud": self.settings.audience, "azp": self.settings.client_id,
            "iat": now - 1, "exp": now + 300, "jti": "access-jti",
            "resource_access": {"sana-kernel": {"roles": ["vki_reader"]}},
        }, self.private_key, algorithm="RS256", headers={"kid": "test"})
        identity = jwt.encode({
            "iss": self.settings.issuer, "typ": "ID", "sub": "synthetic-user",
            "aud": self.settings.client_id, "azp": self.settings.client_id,
            "iat": now - 1, "exp": now + 300, "nonce": nonce,
        }, self.private_key, algorithm="RS256", headers={"kid": "test"})
        return access, identity

    def _browser_callback(self, state_override=None):
        captured = {}

        def open_browser(url):
            query = urllib.parse.parse_qs(urllib.parse.urlsplit(url).query)
            captured.update({key: values[0] for key, values in query.items()})
            state = state_override if state_override is not None else captured["state"]

            def callback():
                connection = http.client.HTTPConnection("127.0.0.1", 8765, timeout=5)
                connection.request("GET", "/callback?" + urllib.parse.urlencode({
                    "code": "synthetic-code", "state": state,
                }))
                response = connection.getresponse()
                response.read()
                connection.close()

            threading.Thread(target=callback, daemon=True).start()
            return True

        return open_browser, captured

    def test_successful_authorization_code_pkce_flow(self):
        browser, captured = self._browser_callback()
        def token_endpoint(request, timeout):
            form = urllib.parse.parse_qs(request.data.decode("ascii"))
            self.assertEqual(form["grant_type"], ["authorization_code"])
            self.assertEqual(form["client_id"], ["sana-kernel"])
            self.assertEqual(form["redirect_uri"], ["http://127.0.0.1:8765/callback"])
            verifier = form["code_verifier"][0]
            challenge = __import__("base64").urlsafe_b64encode(
                hashlib.sha256(verifier.encode("ascii")).digest()
            ).rstrip(b"=").decode("ascii")
            self.assertEqual(challenge, captured["code_challenge"])
            self.assertEqual(captured["code_challenge_method"], "S256")
            access_token, id_token = self._tokens(captured["nonce"])
            return io.BytesIO(json.dumps({
                "token_type": "Bearer", "access_token": access_token,
                "id_token": id_token, "expires_in": 300,
            }).encode("utf-8"))

        with patch("sana_kernel.oidc_login._post_token_endpoint", side_effect=token_endpoint):
            token = login_with_pkce(self.settings, self.auth, open_browser=browser, max_age=3600)
        self.assertEqual(captured["max_age"], "3600")
        self.assertTrue(token)
        self.assertEqual(self.auth.verify_access_token(token).subject, "synthetic-user")

    def test_rejects_duplicate_callback_code_parameters(self):
        captured = {}

        def open_browser(url):
            query = urllib.parse.parse_qs(urllib.parse.urlsplit(url).query)
            state = query["state"][0]

            def callback():
                connection = http.client.HTTPConnection("127.0.0.1", 8765, timeout=5)
                connection.request(
                    "GET",
                    "/callback?" + urllib.parse.urlencode([
                        ("code", "first-code"), ("code", "second-code"), ("state", state),
                    ]),
                )
                response = connection.getresponse()
                response.read()
                connection.close()

            threading.Thread(target=callback, daemon=True).start()
            return True

        with patch("sana_kernel.oidc_login._post_token_endpoint") as exchange:
            with self.assertRaisesRegex(IAMAuthenticationError, "ambiguous duplicate parameters"):
                login_with_pkce(self.settings, self.auth, open_browser=open_browser)
            exchange.assert_not_called()

    def test_rejects_token_endpoint_redirect_without_forwarding_code_verifier(self):
        from sana_kernel.oidc_login import _NoRedirectHandler
        handler = _NoRedirectHandler()
        request = urllib.request.Request(
            self.settings.issuer + "/protocol/openid-connect/token",
            data=b"code=synthetic-code&code_verifier=secret-verifier",
            method="POST",
        )
        with self.assertRaisesRegex(IAMAuthenticationError, "redirects are not permitted"):
            handler.redirect_request(
                request, io.BytesIO(), 307, "Temporary Redirect", {},
                "https://attacker.invalid/collect",
            )

    def test_rejects_callback_state_mismatch_before_token_exchange(self):
        browser, _ = self._browser_callback(state_override="attacker-state")
        with patch("sana_kernel.oidc_login._post_token_endpoint") as exchange:
            with self.assertRaisesRegex(IAMAuthenticationError, "state mismatch"):
                login_with_pkce(self.settings, self.auth, open_browser=browser)
            exchange.assert_not_called()

    def test_rejects_access_token_substituted_for_id_token(self):
        browser, captured = self._browser_callback()

        def token_endpoint(_request, timeout):
            access, _identity = self._tokens(captured["nonce"])
            # A valid signed Bearer access token is not an ID token, even if
            # it is substituted into the id_token response field.
            identity_claims = {
                "iss": self.settings.issuer, "typ": "Bearer", "sub": "synthetic-user",
                "aud": self.settings.client_id, "azp": self.settings.client_id,
                "iat": int(time.time()) - 1, "exp": int(time.time()) + 300,
                "nonce": captured["nonce"],
            }
            identity = jwt.encode(identity_claims, self.private_key, algorithm="RS256", headers={"kid": "test"})
            return io.BytesIO(json.dumps({
                "token_type": "Bearer", "access_token": access, "id_token": identity,
            }).encode("utf-8"))

        with patch("sana_kernel.oidc_login._post_token_endpoint", side_effect=token_endpoint):
            with self.assertRaisesRegex(IAMAuthenticationError, "Keycloak ID token"):
                login_with_pkce(self.settings, self.auth, open_browser=browser)

    def test_rejects_id_token_nonce_mismatch(self):
        browser, captured = self._browser_callback()
        def token_endpoint(_request, timeout):
            access, identity = self._tokens("wrong-nonce")
            return io.BytesIO(json.dumps({
                "token_type": "Bearer", "access_token": access, "id_token": identity,
            }).encode("utf-8"))
        with patch("sana_kernel.oidc_login._post_token_endpoint", side_effect=token_endpoint):
            with self.assertRaisesRegex(IAMAuthenticationError, "nonce mismatch"):
                login_with_pkce(self.settings, self.auth, open_browser=browser)


if __name__ == "__main__":
    unittest.main()
