import hashlib
import tempfile
import time
import unittest
from datetime import datetime, timezone
from pathlib import Path

from sana_kernel.iam import AuthenticatedPrincipal
from sana_kernel.rights_governance import (
    FigureRightsGovernance,
    RightsGovernanceError,
    RightsGovernanceStore,
    figure_identity_sha256,
)
from test_visual import sample_asset
from sana_kernel.visual_models import VisualAsset


class TestAuthenticator:
    def __init__(self):
        self.tokens = {}

    def issue(self, subject, roles, *, human=True):
        token = f"token-{len(self.tokens) + 1}"
        self.tokens[token] = AuthenticatedPrincipal(
            issuer="https://iam.example.test/realms/sana",
            subject=subject,
            audience=("sana-vki",),
            client_id="sana-vki",
            roles=frozenset(roles),
            token_id=f"jti-{len(self.tokens) + 1}",
            issued_at=1800000000,
            expires_at=1800003600,
            auth_time=int(time.time()) if human else None,
            acr="1",
            amr=("pwd", "otp"),
        )
        return token

    def verify_access_token(self, token):
        if token not in self.tokens:
            raise ValueError("invalid test token")
        return self.tokens[token]


class FigureRightsGovernanceTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = RightsGovernanceStore(Path(self.tmp.name) / "rights.sqlite3")
        self.auth = TestAuthenticator()
        self.service = FigureRightsGovernance(self.store, self.auth)
        self.asset = VisualAsset.from_dict(sample_asset(
            status="RIGHTS_CLEARED",
            permitted_uses=["store", "display", "annotate", "distribute"],
        ))
        self.rights_token = self.auth.issue("rights-reviewer", ["rights_officer"])
        self.reader_token = self.auth.issue("reader", ["vki_reader"])
        self.auditor_token = self.auth.issue("auditor", ["vki_auditor"])

    def tearDown(self):
        self.tmp.cleanup()

    def decision(self, action="display", **term_overrides):
        now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
        terms = {
            "rights_holder": "Example publisher",
            "basis": "CC_LICENSE",
            "license_id": "CC-BY-4.0",
                    "license_url": "https://creativecommons.org/licenses/by/4.0/",
            "territories": ["VN"],
            "valid_from": now,
            "valid_until": None,
            "derivatives_allowed": False,
            "sublicensing_allowed": False,
            "attribution_required": True,
            "attribution_text": "Original authors, journal and DOI; CC BY 4.0.",
        }
        terms.update(term_overrides)
        return {
            "action": action,
            "evidence_url": "https://publisher.example/rights/figure-1",
            "evidence_sha256": hashlib.sha256(b"synthetic rights evidence").hexdigest(),
            "terms": terms,
        }

    def grant(self, *decisions):
        return self.service.grant(
            self.asset, list(decisions), access_token=self.rights_token,
            reason="Independent rights review of the identified figure",
        )

    def test_action_is_denied_without_explicit_figure_grant(self):
        with self.assertRaisesRegex(RightsGovernanceError, "not authorized"):
            self.service.authorize_action(
                self.asset, "display", territory="VN", access_token=self.reader_token
            )

    def test_a_service_account_cannot_grant_rights(self):
        self.rights_token = self.auth.issue("robot", ["rights_officer"], human=False)
        with self.assertRaisesRegex(RightsGovernanceError, "human login"):
            self.grant(self.decision("display"))

    def test_each_action_requires_its_own_grant(self):
        self.grant(self.decision("display"))
        self.service.authorize_action(
            self.asset, "display", territory="VN", access_token=self.reader_token
        )
        with self.assertRaisesRegex(RightsGovernanceError, "not authorized"):
            self.service.authorize_action(
                self.asset, "store", territory="VN", access_token=self.reader_token
            )

    def test_territory_is_enforced(self):
        self.grant(self.decision("display"))
        with self.assertRaisesRegex(RightsGovernanceError, "not authorized in territory"):
            self.service.authorize_action(
                self.asset, "display", territory="US", access_token=self.reader_token
            )

    def test_derivative_use_is_separately_enforced(self):
        self.grant(self.decision("annotate", derivatives_allowed=False))
        self.service.authorize_action(
            self.asset, "annotate", territory="VN", access_token=self.reader_token
        )
        with self.assertRaisesRegex(RightsGovernanceError, "derivative use is not authorized"):
            self.service.authorize_action(
                self.asset, "annotate", territory="VN", derivative=True,
                access_token=self.reader_token,
            )

    def test_expired_grant_is_denied(self):
        self.grant(self.decision(
            "display", valid_from="2020-01-01T00:00:00+00:00",
            valid_until="2021-01-01T00:00:00+00:00",
        ))
        with self.assertRaisesRegex(RightsGovernanceError, "outside its authorized time window"):
            self.service.authorize_action(
                self.asset, "display", territory="VN", access_token=self.reader_token
            )

    def test_revocation_is_append_only_and_immediately_denies_action(self):
        self.grant(self.decision("display"))
        self.service.revoke(
            self.asset, "display", access_token=self.rights_token,
            reason="Publisher withdrew permission",
        )
        with self.assertRaisesRegex(RightsGovernanceError, "not authorized"):
            self.service.authorize_action(
                self.asset, "display", territory="VN", access_token=self.reader_token
            )
        history = self.service.history(self.asset, access_token=self.auditor_token)
        self.assertEqual([event["event_type"] for event in history], ["GRANT", "REVOKE"])
        with self.assertRaisesRegex(Exception, "immutable"):
            with self.store._connect() as db:
                db.execute("UPDATE figure_rights_events SET reason='tampered' WHERE event_id=1")

    def test_rights_evidence_digest_and_https_are_mandatory(self):
        bad = self.decision("display")
        bad["evidence_sha256"] = "not-a-hash"
        with self.assertRaisesRegex(RightsGovernanceError, "SHA-256"):
            self.grant(bad)
        bad = self.decision("display")
        bad["evidence_url"] = "http://publisher.example/rights"
        with self.assertRaisesRegex(RightsGovernanceError, "HTTPS"):
            self.grant(bad)

    def test_distribution_never_implies_sublicensing(self):
        bad = self.decision("distribute", sublicensing_allowed=True)
        with self.assertRaisesRegex(RightsGovernanceError, "sublicensing_reference"):
            self.grant(bad)

    def test_reviewer_must_be_independent(self):
        token = self.auth.issue("Test reviewer", ["rights_officer"])
        with self.assertRaisesRegex(RightsGovernanceError, "independent"):
            self.service.grant(
                self.asset, [self.decision()], access_token=token,
                reason="Must be rejected",
            )

    def test_asset_identity_is_bound_to_caption_and_source(self):
        self.grant(self.decision("display"))
        changed = VisualAsset.from_dict(sample_asset(
            status="RIGHTS_CLEARED",
            original_caption="Figure 1. Altered caption.",
        ))
        with self.assertRaisesRegex(RightsGovernanceError, "not authorized"):
            self.service.authorize_action(
                changed, "display", territory="VN", access_token=self.reader_token
            )
        self.assertEqual(len(figure_identity_sha256(self.asset)), 64)


if __name__ == "__main__":
    unittest.main()
