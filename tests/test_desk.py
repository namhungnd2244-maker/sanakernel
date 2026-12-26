"""Knowledge desk: the page can do no more than the person who signed in. No network."""
import http.client
import json
from pathlib import Path
import tempfile
import threading
import unittest

from sana_kernel import web_server
from sana_kernel.desk import Desk, DeskError, SignInNeeded, build_record
from sana_kernel.iam import IAMAuthenticationError, IAMSettings
from sana_kernel.models import ValidationError
from sana_kernel.store import SQLiteStore
from test_charter_v1 import ROLES, Tokens

SETTINGS = IAMSettings(issuer="https://iam.example.test", audience="sana-kernel", client_id="sana-kernel")


def filled(**changes):
    return {"kind": "CONCEPT", "domain": "D02", "title": "Ultrasound first", "summary": "Synthetic summary.",
            "sources": [{"title": "Synthetic article", "doi": "10.1234/a", "year": 2024}],
            "claims": [{"text": "A synthetic statement.", "sources": [1]}], "age_groups": ["infant"], "modalities": ["ultrasound"],
            "evidence_population": "pediatric", "certainty": "moderate", "limitations": ["Synthetic."], "owner": "Dr A",
            "review_due": "2099-01-01", "rights": "open", "license": "CC BY 4.0", **changes}


class DeskCase(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path = Path(self.tmp.name) / "knowledge.sqlite3"
        self.tokens = Tokens()
        self.asked = []
        self.desk = Desk(self.path, SETTINGS, authenticator=self.tokens, login=self.login)

    def login(self, _settings, _authenticator, **options):
        self.asked.append(options)
        return self.next_token

    def enter(self, person, *roles, **options):
        self.next_token = self.tokens(person, *(roles or (ROLES[person], "vki_reader")), **options)
        return self.desk.sign_in()


class LifecycleTests(DeskCase):
    def test_three_people_take_a_record_from_the_form_to_official(self):
        self.enter("contributor")
        saved = self.desk.save(filled(), "")
        self.assertEqual(saved, {"id": "SANA-CON-D02-0001", "status": "DRAFT", "version": "1.0.0"})
        self.assertEqual(self.desk.save(filled(title="Second"), "")["id"], "SANA-CON-D02-0002")
        self.enter("reviewer")
        self.assertEqual(self.desk.records()[0]["actions"], ["EVIDENCE_REVIEWED", "LOCAL_VALIDATION_REQUIRED"])
        self.desk.move(saved["id"], "EVIDENCE_REVIEWED", "Checked the source")
        self.enter("approver")
        self.assertEqual(self.desk.move(saved["id"], "APPROVED_REFERENCE", "Fine", authority="Board")["status"], "APPROVED_REFERENCE")
        self.assertEqual([event["reason"] for event in self.desk.records()[0]["history"]][1:], ["Checked the source", "Fine"])

    def test_nobody_reviews_their_own_record_even_with_both_roles(self):
        self.enter("contributor", "metadata_ingestor", "scientific_reviewer", "vki_reader")
        saved = self.desk.save(filled(), "")
        with self.assertRaisesRegex(ValidationError, "independent"):
            self.desk.move(saved["id"], "EVIDENCE_REVIEWED", "Looks good to me")

    def test_an_edit_raises_the_version_and_withdraws_the_review(self):
        self.enter("contributor")
        saved = self.desk.save(filled(), "")
        self.enter("reviewer")
        self.desk.move(saved["id"], "EVIDENCE_REVIEWED", "Checked")
        self.enter("contributor")
        form = self.desk.form_of(saved["id"])
        self.assertEqual((form["claims"], form["sources"][0]["doi"]), ([{"text": "A synthetic statement.", "sources": [1]}], "10.1234/a"))
        self.assertEqual(self.desk.save({**form, "title": "Better title"}, "Clearer"),
                         {"id": saved["id"], "status": "DRAFT", "version": "1.1.0"})

    def test_the_desk_offers_only_what_the_role_allows(self):
        self.enter("contributor")
        self.desk.save(filled(), "")
        record = self.desk.records()[0]
        self.assertEqual((record["actions"], record["editable"]), ([], True))
        self.enter("reviewer")
        self.assertFalse(self.desk.records()[0]["editable"])
        self.enter("nobody", "vki_backup_operator")
        self.assertEqual(self.desk.records(), [])


class SignInTests(DeskCase):
    def test_nothing_is_read_or_created_before_a_sign_in(self):
        for action in (self.desk.records, lambda: self.desk.form_of("SANA-CON-D02-0001"), lambda: self.desk.save(filled(), ""),
                       lambda: self.desk.move("SANA-CON-D02-0001", "RETIRED", "r")):
            with self.assertRaises(SignInNeeded):
                action()
        self.assertFalse(self.path.exists())

    def test_every_sign_in_is_recent_enough_for_a_review(self):
        self.enter("reviewer")
        self.assertEqual(self.asked[0]["max_age"], 3600)

    def test_signing_out_and_expiry_end_the_session(self):
        self.assertEqual(self.enter("contributor")["roles"], ["metadata_ingestor", "vki_reader"])
        self.assertFalse(self.desk.sign_out()["signed_in"])
        self.enter("contributor")
        object.__setattr__(self.desk._principal, "expires_at", 1)
        with self.assertRaises(SignInNeeded):
            self.desk.records()

    def test_the_session_never_shows_the_token(self):
        self.assertNotIn(self.next_token if hasattr(self, "next_token") else "token-", json.dumps(self.enter("contributor")))

    def test_a_failed_or_missing_login_is_explained(self):
        with self.assertRaisesRegex(DeskError, "--issuer"):
            Desk(self.path).sign_in()

        def failing(*_args, **_options):
            raise IAMAuthenticationError("OIDC login timed out waiting for the loopback callback")
        desk = Desk(self.path, SETTINGS, authenticator=self.tokens, login=failing)
        for _ in range(2):  # The first failure must not leave the desk locked.
            with self.assertRaisesRegex(DeskError, "timed out"):
                desk.sign_in()


class FormTests(DeskCase):
    def test_check_says_what_is_missing_without_a_sign_in(self):
        self.assertEqual(self.desk.check(filled()), {"problem": "", "gaps": []})
        self.assertIn("review_due is required", self.desk.check(filled(review_due=""))["gaps"])
        self.assertIn("at least one source", self.desk.check(filled(claims=[{"text": "No source", "sources": []}]))["problem"])
        self.assertFalse(self.path.exists())

    def test_the_form_cannot_state_what_only_governance_may_set(self):
        for field in ("status", "reviewer", "approved_by", "contributor", "version", "local_applicability"):
            with self.subTest(field), self.assertRaisesRegex(DeskError, "unexpected"):
                build_record({**filled(), field: "x"})

    def test_patient_details_and_unreadable_forms_are_refused(self):
        for form in (filled(summary="Họ và tên: Nguyễn Văn A"), filled(claims=[{"text": "MRN 5", "sources": [1]}]),
                     filled(kind="PROTOCOL"), filled(sources=["x"]), None, []):
            with self.assertRaises(DeskError):
                build_record(form)

    def test_a_safety_alert_is_always_critical(self):
        self.assertTrue(build_record(filled(kind="SAFETY_ALERT"))["critical"])
        self.assertIn("deputy_owner", " ".join(self.desk.check(filled(kind="SAFETY_ALERT"))["gaps"]))


class ServerTests(DeskCase):
    def setUp(self):
        super().setUp()
        self.server = web_server.Workbench(0, Path(self.tmp.name), store=self.path, desk=self.desk)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)

    def ask(self, method, path, body=None, **headers):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=30)
        self.addCleanup(connection.close)
        connection.request(method, path, body=None if body is None else json.dumps(body), headers={"X-SANA-Request": "1", **headers})
        response = connection.getresponse()
        return response.status, json.loads(response.read())

    def test_the_page_signs_in_saves_and_reads_back(self):
        self.assertEqual(self.ask("GET", "/api/desk")[1], {"configured": True, "signed_in": False, "roles": [], "records": []})
        self.assertEqual(self.ask("POST", "/api/desk/save", {"form": filled()})[0], 401)
        self.next_token = self.tokens("contributor", "metadata_ingestor", "vki_reader")
        self.assertTrue(self.ask("POST", "/api/desk/sign-in", {})[1]["signed_in"])
        status, saved = self.ask("POST", "/api/desk/save", {"form": filled()})
        self.assertEqual((status, saved["id"]), (200, "SANA-CON-D02-0001"))
        self.assertEqual(self.ask("GET", "/api/desk/record?id=" + saved["id"])[1]["title"], "Ultrasound first")
        self.assertEqual(self.ask("POST", "/api/desk/move", {"id": saved["id"], "target": "EVIDENCE_REVIEWED", "reason": "r"})[0], 422)
        self.assertEqual(SQLiteStore(self.path).get(saved["id"]).status, "DRAFT")

    def test_another_site_cannot_use_an_open_session(self):
        self.enter("contributor")
        for headers in ({"X-SANA-Request": "0"}, {"Host": "evil.example"}):
            self.assertEqual(self.ask("POST", "/api/desk/save", {"form": filled()}, **headers)[0], 403)
        self.assertEqual(self.ask("POST", "/api/desk/move", {"id": "../x", "target": "RETIRED", "reason": "r"})[0], 422)
        self.assertFalse(self.path.exists())


if __name__ == "__main__":
    unittest.main()
