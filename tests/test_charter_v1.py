"""Executable form of the SANA Kernel Charter v1.0 rules for the knowledge core.

scripts/acceptance_v1.py maps charter clauses to these tests.
"""
from concurrent.futures import ThreadPoolExecutor
import contextlib
from datetime import date, timedelta
import io
import json
import os
from pathlib import Path
import sqlite3
import tempfile
import time
import unittest
from unittest.mock import patch

from sana_kernel import cli, web_server
from sana_kernel.engine import KnowledgeEngine, verify_bundle
from sana_kernel.iam import AuthenticatedPrincipal
from sana_kernel.models import CHARTER_STATES, KnowledgeRecord, ValidationError
from sana_kernel.rights_governance import RightsGovernanceStore
from sana_kernel.security_assurance import create_verified_backup, inspect_database, restore_verified_backup
from sana_kernel.store import KNOWLEDGE_TRIGGERS, SQLiteStore
from sana_kernel.visual_store import VisualSQLiteStore
from test_core import sample_record

RID = "SANA-CON-D01-0001"
ROLES = {
    "contributor": "metadata_ingestor", "reviewer": "scientific_reviewer",
    "approver": "knowledge_approver", "steward": "steward",
    "auditor": "vki_auditor", "reader": "vki_reader",
}


class Tokens:
    """Test-only issuer. Production uses OIDCAuthenticator and signed JWTs."""

    def __init__(self):
        self.principals = {}

    def __call__(self, subject, *roles, human=True, signed_in_seconds_ago=0):
        token = f"token-{len(self.principals)}"
        self.principals[token] = AuthenticatedPrincipal(
            issuer="https://iam.example.test/realms/sana", subject=subject, audience=("sana",),
            client_id="sana-kernel", roles=frozenset(roles or {ROLES[subject]}), token_id=f"jti-{token}",
            issued_at=int(time.time()), expires_at=int(time.time()) + 3600, auth_time=int(time.time()) - signed_in_seconds_ago if human else None,
            acr=None, amr=())
        return token

    def verify_access_token(self, token):
        return self.principals[token]


def ready_record(**overrides):
    """A synthetic record with everything the charter needs before approval."""
    data = sample_record(
        claims=[{"text": "Synthetic claim for testing.", "kind": "evidence", "source_ids": ["SRC-1"]}],
        owner="steward-a", certainty="moderate", evidence_population="pediatric",
        limitations=["Synthetic test content."], license="CC BY 4.0",
        review_due=(date.today() + timedelta(days=365)).isoformat())
    data.update(overrides)
    return data


class CharterCase(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.path = self.root / "registry.sqlite3"
        self.token = Tokens()
        self.store = SQLiteStore(self.path)
        self.engine = KnowledgeEngine(self.store, self.token)

    def ingest(self, **overrides):
        return self.engine.ingest(ready_record(**overrides), access_token=self.token("contributor"))

    def move(self, target, actor, record_id=RID, **kwargs):
        return self.engine.transition(record_id, target, reason="test rationale",
                                      access_token=self.token(actor), **kwargs)

    def approve(self, **overrides):
        record = self.ingest(**overrides)
        self.move("EVIDENCE_REVIEWED", "reviewer", record.id)
        return self.move("APPROVED_REFERENCE", "approver", record.id, approval_authority="Test Board")

    def denied(self, pattern):
        return self.assertRaisesRegex(ValidationError, pattern)

    def execute(self, sql, *args):
        db = sqlite3.connect(str(self.path))
        try:
            with db:
                return db.execute(sql, args).fetchall()
        finally:
            db.close()


class LifecycleTests(CharterCase):
    def test_every_registry_status_maps_to_a_charter_state(self):
        self.assertEqual(set(CHARTER_STATES.values()),
                         {"PROPOSED", "UNDER_REVIEW", "APPROVED", "SUPERSEDED", "RETIRED"})

    def test_full_lifecycle_to_approval(self):
        record = self.approve()
        self.assertEqual((record.contributor, record.reviewer, record.approved_by),
                         ("contributor", "reviewer", "approver"))
        result = self.engine.search("anatomy")[0]
        self.assertEqual((result["charter_state"], result["official"], result["revision"]), ("APPROVED", True, 3))
        self.assertEqual(result["claims"][0]["kind"], "evidence")
        self.assertIn("not patient-specific", result["notice"])

    def test_contribution_cannot_assert_its_own_approval(self):
        for forged in ({"status": "CLINICALLY_APPROVED", "reviewer": "x", "reviewed_at": "x",
                        "approval_authority": "x", "clinical_approval_ref": "x", "local_applicability": "approved"},
                       {"reviewer": "x"}, {"approved_by": "x"}, {"contributor": "x"},
                       {"change_history": [{"to": "x"}]}, {"local_applicability": "approved"}):
            with self.subTest(forged), self.denied("DRAFT only|set by governance"):
                self.ingest(**forged)

    def test_unreviewed_content_cannot_be_approved(self):
        self.ingest()
        with self.denied("invalid status transition"):
            self.move("APPROVED_REFERENCE", "approver", approval_authority="Board")
        self.move("LOCAL_VALIDATION_REQUIRED", "reviewer")
        with self.denied("completed evidence review"):
            self.move("APPROVED_REFERENCE", "approver", approval_authority="Board")

    def test_revision_withdraws_the_review_and_raises_the_version(self):
        self.ingest()
        self.move("EVIDENCE_REVIEWED", "reviewer")
        with self.denied("raise the version"):
            self.engine.revise(RID, ready_record(), reason="r", access_token=self.token("contributor"))
        record = self.engine.revise(RID, ready_record(version="1.0.1", title="Corrected"), reason="correction",
                                    access_token=self.token("contributor"))
        self.assertEqual((record.status, record.reviewer, record.revision), ("DRAFT", None, 3))

    def test_approved_content_is_superseded_not_edited(self):
        self.approve()
        with self.denied("not edited in place"):
            self.engine.revise(RID, ready_record(version="2.0.0"), reason="r", access_token=self.token("contributor"))
        new = "SANA-CON-D01-0002"
        self.ingest(id=new, supersedes=RID)
        with self.denied("approved record"):
            self.move("SUPERSEDED", "steward", superseded_by=new)
        self.move("EVIDENCE_REVIEWED", "reviewer", new)
        self.move("APPROVED_REFERENCE", "approver", new, approval_authority="Board")
        self.move("SUPERSEDED", "steward", superseded_by=new)
        self.assertEqual([r["id"] for r in self.engine.search("anatomy")], [new])
        old = self.engine.get(RID, access_token=self.token("reader"))
        self.assertEqual((old.status, old.superseded_by), ("SUPERSEDED", new))

    def test_safety_concern_withdraws_official_status(self):
        self.approve()
        record = self.move("LOCAL_VALIDATION_REQUIRED", "reviewer")
        self.assertIsNone(record.approved_by)
        self.assertEqual(self.engine.search("anatomy"), [])

    def test_clinical_approval_needs_an_external_reference(self):
        self.approve()
        with self.denied("clinical_approval_ref"):
            self.move("CLINICALLY_APPROVED", "approver")
        self.assertEqual(self.store.get(RID).status, "APPROVED_REFERENCE")
        record = self.move("CLINICALLY_APPROVED", "approver", clinical_approval_ref="POLICY-1")
        self.assertEqual(record.local_applicability, "approved")


class AccountabilityTests(CharterCase):
    def test_writes_fail_closed_without_iam(self):
        with self.denied("IAM is not configured"):
            KnowledgeEngine(self.store).ingest(ready_record())
        with self.denied("authentication failed"):
            self.engine.ingest(ready_record(), access_token="forged")

    def test_each_step_needs_its_role(self):
        self.ingest()
        for target in ("EVIDENCE_REVIEWED", "RETIRED"):
            with self.subTest(target), self.denied("IAM role required"):
                self.move(target, "contributor")

    def test_nobody_reviews_or_approves_their_own_work(self):
        everything = ("metadata_ingestor", "scientific_reviewer", "knowledge_approver")
        one = self.token("one-person", *everything)
        self.engine.ingest(ready_record(), access_token=one)
        with self.denied("independent"):
            self.engine.transition(RID, "EVIDENCE_REVIEWED", reason="r", access_token=one)
        two = self.token("second-person", *everything)
        self.engine.transition(RID, "EVIDENCE_REVIEWED", reason="r", access_token=two)
        for token in (one, two):
            with self.denied("independent"):
                self.engine.transition(RID, "APPROVED_REFERENCE", reason="r", access_token=token,
                                       approval_authority="Board")

    def test_a_service_account_cannot_review_or_approve(self):
        self.ingest()
        robot = self.token("ai-agent", "scientific_reviewer", "knowledge_approver", human=False)
        with self.denied("human login"):
            self.engine.transition(RID, "EVIDENCE_REVIEWED", reason="r", access_token=robot)
        self.move("EVIDENCE_REVIEWED", "reviewer")
        with self.denied("human login"):
            self.engine.transition(RID, "APPROVED_REFERENCE", reason="r", access_token=robot,
                                   approval_authority="Board")

    def test_review_and_approval_need_a_recent_sign_in(self):
        self.ingest()
        for role, target in (("reviewer", "EVIDENCE_REVIEWED"), ("approver", "APPROVED_REFERENCE")):
            with self.denied("last hour"):
                self.engine.transition(RID, target, reason="r", approval_authority="Board",
                                       access_token=self.token(role, signed_in_seconds_ago=3700))
            if target == "EVIDENCE_REVIEWED":
                self.move(target, role)

    def test_ai_assistance_is_disclosed(self):
        self.approve(ai_assisted=True)
        self.assertTrue(self.engine.search("anatomy")[0]["ai_assisted"])

    def test_unapproved_and_restricted_content_needs_a_reader(self):
        self.approve(rights="restricted", license="Publisher terms")
        self.assertEqual(self.engine.search("anatomy"), [])
        for call in (lambda: self.engine.get(RID), lambda: self.engine.search("anatomy", include_unapproved=True)):
            with self.denied("authentication failed"):
                call()
        self.assertEqual(len(self.engine.search("anatomy", access_token=self.token("reader"))), 1)
        with self.denied("include_unapproved"):
            self.engine.search("anatomy", statuses=["DRAFT"])


class EvidenceTests(CharterCase):
    def test_approval_requires_charter_metadata(self):
        claim = {"text": "c", "kind": "definition", "source_ids": []}
        cases = {
            "every claim needs a source": {"claims": [claim]},
            "at least one claim": {"claims": []},
            "publication_date": {"sources": [{"id": "SRC-1", "title": "t", "doi": "10.1000/x"}]},
            "retrieved_at": {"sources": [{"id": "SRC-1", "title": "t", "url": "https://example.org", "year": 2026}]},
            "owner": {"owner": None}, "certainty": {"certainty": "not_assessed"},
            "limitations": {"limitations": []}, "review_due is required": {"review_due": None},
            "must be in the future": {"review_due": "2020-01-01"}, "license": {"license": " "},
        }
        for number, (message, change) in enumerate(cases.items(), start=1):
            with self.subTest(message):
                record_id = f"SANA-CON-D01-{number:04d}"
                self.ingest(id=record_id, **change)
                self.move("EVIDENCE_REVIEWED", "reviewer", record_id)
                with self.denied(message):
                    self.move("APPROVED_REFERENCE", "approver", record_id, approval_authority="Board")

    def test_adult_evidence_needs_a_pediatric_appraisal(self):
        self.ingest(evidence_population="adult")
        self.move("EVIDENCE_REVIEWED", "reviewer")
        with self.denied("pediatric_appraisal"):
            self.move("APPROVED_REFERENCE", "approver", approval_authority="Board")
        self.approve(id="SANA-CON-D01-0002", evidence_population="adult",
                     pediatric_appraisal="Synthetic appraisal of applicability to children.")

    def test_critical_knowledge_needs_a_deputy(self):
        for number, change in enumerate(({"critical": True}, {"critical": True, "deputy_owner": "steward-a"},
                                         {"id": "SANA-SAF-D06-0001", "record_type": "SAFETY_ALERT", "domain": "D06"})):
            record_id = change.setdefault("id", f"SANA-CON-D01-000{number + 1}")
            self.ingest(**change)
            self.move("EVIDENCE_REVIEWED", "reviewer", record_id)
            with self.subTest(change), self.denied("deputy_owner"):
                self.move("APPROVED_REFERENCE", "approver", record_id, approval_authority="Board")

    def test_disagreement_and_uncertainty_are_shown(self):
        self.approve(conflicting_evidence=["Synthetic study B disagrees."], certainty="low")
        result = self.engine.search("anatomy")[0]
        self.assertEqual((result["conflicting_evidence"], result["certainty"]),
                         (["Synthetic study B disagrees."], "low"))
        self.assertTrue(result["limitations"])

    def test_vietnamese_search_ignores_accents(self):
        self.approve(title="Bệnh màng trong ở phổi trẻ sơ sinh đẻ non")
        for query in ("phổi", "phoi", "ĐẺ NON", "de non"):
            with self.subTest(query):
                self.assertEqual(len(self.engine.search(query)), 1)

    def test_domain_modality_and_limit_filters(self):
        self.approve()
        self.assertEqual(self.engine.search("anatomy", domain="D02"), [])
        self.assertEqual(self.engine.search("anatomy", modality="CT"), [])
        self.assertEqual(len(self.engine.search("anatomy", modality="Ultrasound", age_group="neonate")), 1)
        with self.denied("limit"):
            self.engine.search("anatomy", limit=0)


class TraceabilityTests(CharterCase):
    def test_every_change_is_attributed_and_versioned(self):
        self.approve()
        events = self.engine.history(RID, access_token=self.token("auditor"))
        self.assertEqual([(e["to_status"], e["actor_subject"], e["revision"]) for e in events],
                         [("DRAFT", "contributor", 1), ("EVIDENCE_REVIEWED", "reviewer", 2),
                          ("APPROVED_REFERENCE", "approver", 3)])
        self.assertEqual(self.engine.verify(access_token=self.token("auditor")), [])

    def test_ordinary_sql_cannot_rewrite_history(self):
        self.approve()
        version = self.execute("SELECT * FROM knowledge_versions WHERE revision = 1")[0]
        audit = self.execute("SELECT * FROM knowledge_audit WHERE event_id = 1")[0]
        record = self.execute("SELECT * FROM knowledge_records")[0]
        marks = lambda row: ",".join("?" * len(row))
        for sql, args in (
            ("DELETE FROM knowledge_records", ()),
            ("UPDATE knowledge_records SET status = 'CLINICALLY_APPROVED'", ()),
            ("UPDATE knowledge_records SET payload = '{}', revision = revision + 1", ()),
            (f"INSERT OR REPLACE INTO knowledge_records VALUES({marks(record)})", record),
            ("INSERT INTO knowledge_records VALUES('X','D01','CONCEPT','APPROVED_REFERENCE','{}','t',1)", ()),
            ("DELETE FROM knowledge_versions", ()), ("UPDATE knowledge_versions SET payload = '{}'", ()),
            (f"INSERT OR REPLACE INTO knowledge_versions VALUES({marks(version)})", version),
            ("DELETE FROM knowledge_audit", ()), ("UPDATE knowledge_audit SET actor_subject = 'x'", ()),
            (f"INSERT OR REPLACE INTO knowledge_audit VALUES({marks(audit)})", audit),
        ):
            with self.subTest(sql), self.assertRaises(sqlite3.IntegrityError):
                self.execute(sql, *args)

    def test_tampering_with_guards_removed_is_detected(self):
        self.approve()
        for name in KNOWLEDGE_TRIGGERS:
            self.execute(f"DROP TRIGGER {name}")
        auditor = self.token("auditor")
        self.execute("UPDATE knowledge_audit SET actor_subject = 'someone-else' WHERE event_id = 2")
        self.assertTrue(any("event 2 was altered" in p for p in self.engine.verify(access_token=auditor)))
        self.execute("UPDATE knowledge_audit SET actor_subject = 'reviewer' WHERE event_id = 2")
        self.assertEqual(self.engine.verify(access_token=auditor), [])
        self.execute("UPDATE knowledge_records SET payload = replace(payload, 'Synthetic', 'Forged')")
        self.assertTrue(any("differs from its latest" in p for p in self.engine.verify(access_token=auditor)))

    def test_a_stale_writer_cannot_undo_a_decision(self):
        self.ingest()
        stale = self.store.get(RID)
        self.move("RETIRED", "steward")
        actor = self.token.principals[self.token("contributor")]
        with self.denied("changed concurrently"):
            self.store.replace(stale, action="REVISE", actor=actor, actor_role="metadata_ingestor", reason="r")
        self.assertEqual(self.store.get(RID).status, "RETIRED")

    def test_concurrent_contributions_keep_one_chain(self):
        def contribute(number):
            store = SQLiteStore(self.path)
            KnowledgeEngine(store, self.token).ingest(
                ready_record(id=f"SANA-CON-D01-{number:04d}"), access_token=token)
        token = self.token("contributor")
        with ThreadPoolExecutor(8) as pool:
            list(pool.map(contribute, range(1, 25)))
        self.assertEqual(len(self.store.audit()), 24)
        self.assertEqual(self.engine.verify(access_token=self.token("auditor")), [])

    def test_duplicate_id_is_rejected(self):
        self.ingest()
        with self.denied("already exists"):
            self.ingest()
        self.assertEqual(len(self.store.audit()), 1)


class SustainabilityTests(CharterCase):
    def test_indicators_report_absence_of_data_as_such(self):
        empty = self.engine.indicators(access_token=self.token("reader"))
        self.assertEqual(empty["traceable_sources"], {"met": 0, "of": 0, "percent": None})
        self.assertTrue(empty["backup_restore_test"].startswith("NOT_MEASURED"))

    def test_indicators_measure_official_records(self):
        self.approve(critical=True, deputy_owner="steward-b")
        self.ingest(id="SANA-CON-D01-0002", owner=None)
        measured = self.engine.indicators(access_token=self.token("reader"))
        for name in ("traceable_sources", "accountable_steward", "version_and_change_history",
                     "age_stratification", "rights_defined", "critical_succession_coverage"):
            with self.subTest(name):
                self.assertEqual(measured[name], {"met": 1, "of": 1, "percent": 100.0})
        self.assertEqual(measured["overdue_reviews"], [])

    def test_overdue_review_is_identified(self):
        record = KnowledgeRecord.from_dict(ready_record(review_due="2026-01-31"))
        self.assertTrue(record.review_overdue(date(2026, 1, 31)))
        self.assertFalse(record.review_overdue(date(2026, 1, 30)))

    def test_export_is_verifiable_without_the_database(self):
        self.approve()
        with self.denied("IAM role required"):
            self.engine.export_bundle(self.root / "x.json", access_token=self.token("reader"))
        target = self.engine.export_bundle(self.root / "x.json", access_token=self.token("auditor"))
        self.assertEqual(verify_bundle(target)["status"], "VALID")
        text = target.read_text(encoding="utf-8")
        target.write_text(text.replace("Synthetic claim", "Forged claim"), encoding="utf-8")
        self.assertEqual(verify_bundle(target)["status"], "INVALID")
        target.write_text(json.dumps({**json.loads(text), "content": {"records": 1}}), encoding="utf-8")
        with self.denied("malformed"):
            verify_bundle(target)

    @unittest.skipIf(os.name == "nt", "the Windows ACL setup is covered by test_security_assurance")
    def test_encrypted_backup_restores_the_knowledge_core(self):
        VisualSQLiteStore(self.path)
        RightsGovernanceStore(self.path)
        self.approve()
        keys = {"SANA_BACKUP_HMAC_KEY_ID": "h1", "SANA_BACKUP_ENCRYPTION_KEY_ID": "e1"}
        with patch.dict(os.environ, keys):
            created = create_verified_backup(self.path, self.root / "b.enc", key=b"h" * 32, encryption_key=b"e" * 32)
            restored = restore_verified_backup(self.root / "b.enc", self.root / "restored.sqlite3",
                                               key=b"h" * 32, encryption_key=b"e" * 32)
        self.assertEqual(created["table_counts"]["knowledge_audit"], 3)
        self.assertEqual(restored["assessment"], "PASS")
        engine = KnowledgeEngine(SQLiteStore(self.root / "restored.sqlite3"), self.token)
        self.assertEqual(engine.verify(access_token=self.token("auditor")), [])
        self.assertEqual(engine.get(RID).status, "APPROVED_REFERENCE")

    @unittest.skipIf(os.name == "nt", "POSIX file modes")
    def test_new_registry_is_private_and_passes_inspection(self):
        VisualSQLiteStore(self.path)
        RightsGovernanceStore(self.path)
        self.assertEqual(self.path.stat().st_mode & 0o777, 0o600)
        self.assertEqual(inspect_database(self.path)["assessment"], "PASS")
        self.execute("DROP TRIGGER knowledge_audit_no_update")
        self.assertEqual(inspect_database(self.path)["missing_immutable_triggers"], ["knowledge_audit_no_update"])


def write_v1_registry(path):
    """A registry as the unauthenticated v1 release left it, holding one approved record."""
    payload = {**sample_record(), "status": "APPROVED_REFERENCE", "reviewer": "typed name",
               "reviewed_at": "2026-12-24", "approval_authority": "typed name"}
    db = sqlite3.connect(str(path))
    with db:
        db.execute("""CREATE TABLE knowledge_records (id TEXT PRIMARY KEY, domain TEXT NOT NULL,
            record_type TEXT NOT NULL, status TEXT NOT NULL, payload TEXT NOT NULL, updated_at TEXT NOT NULL)""")
        db.execute("INSERT INTO knowledge_records VALUES(?,?,?,?,?,?)",
                   (RID, "D01", "CONCEPT", "APPROVED_REFERENCE", json.dumps(payload), "2026-12-24"))
        db.execute("PRAGMA user_version = 1")
    db.close()


class RegistryCompatibilityTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path = Path(self.tmp.name) / "registry.sqlite3"

    def test_core_and_visual_registries_share_a_file_in_either_order(self):
        for order in ((SQLiteStore, VisualSQLiteStore), (VisualSQLiteStore, SQLiteStore)):
            path = self.path.with_name(order[0].__name__ + ".sqlite3")
            for _ in range(2):
                for store in order:
                    store(path)

    def test_v1_registry_keeps_content_but_not_unauthenticated_approval(self):
        write_v1_registry(self.path)
        SQLiteStore(self.path)
        store = SQLiteStore(self.path)
        record = store.get(RID)
        self.assertEqual((record.status, record.reviewer, record.revision), ("DRAFT", None, 2))
        self.assertEqual({e["authorization_decision"] for e in store.audit()}, {"LEGACY_UNVERIFIED"})
        self.assertIn("typed name", store.snapshot()["versions"][0]["payload"])
        tokens = Tokens()
        self.assertEqual(KnowledgeEngine(store, tokens).verify(access_token=tokens("auditor")), [])


class CommandLineTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.path = self.root / "registry.sqlite3"
        self.tokens = Tokens()
        self.file = self.root / "record.json"
        self.file.write_text(json.dumps(ready_record()), encoding="utf-8")

    def run_cli(self, *args, token=None):
        out, err = io.StringIO(), io.StringIO()
        env = {k: v for k, v in os.environ.items() if not k.startswith("SANA_IAM_")}
        if token:
            env.update(SANA_IAM_ISSUER="https://iam.example.test", SANA_IAM_AUDIENCE="a",
                       SANA_IAM_CLIENT_ID="c", SANA_IAM_ACCESS_TOKEN=token)
        with patch.dict(os.environ, env, clear=True), patch.object(cli, "OIDCAuthenticator", lambda _s: self.tokens), \
                contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            code = cli.main(["--store", str(self.path), *map(str, args)])
        return code, out.getvalue(), err.getvalue()

    def test_command_line_lifecycle(self):
        token = self.tokens
        self.assertEqual(self.run_cli("init")[0], 0)
        self.assertEqual(self.run_cli("add", self.file, token=token("contributor"))[0], 0)
        self.assertEqual(self.run_cli("get", RID)[0], 2)
        self.assertEqual(self.run_cli("transition", RID, "EVIDENCE_REVIEWED", "--reason", "r",
                                      token=token("reviewer"))[0], 0)
        self.assertEqual(self.run_cli("transition", RID, "APPROVED_REFERENCE", "--reason", "r",
                                      "--approval-authority", "Board", token=token("approver"))[0], 0)
        code, out, _ = self.run_cli("search", "anatomy")
        self.assertEqual((code, json.loads(out)["results"][0]["id"]), (0, RID))
        self.assertTrue(json.loads(self.run_cli("get", RID)[1])["official"])
        for command in (("history", RID), ("verify",), ("indicators",), ("export", self.root / "e.json")):
            with self.subTest(command):
                self.assertEqual(self.run_cli(*command, token=token("auditor"))[0], 0)
        self.assertEqual(self.run_cli("verify-export", self.root / "e.json")[0], 0)

    def test_write_without_login_creates_and_changes_nothing(self):
        self.assertIn("init", self.run_cli("add", self.file)[2])
        self.assertFalse(self.path.exists())
        self.run_cli("init")
        code, _, err = self.run_cli("add", self.file)
        self.assertEqual(code, 2)
        self.assertIn("SANA_IAM_ISSUER", err)
        self.assertEqual(SQLiteStore(self.path).list(), [])

    def test_the_workbench_shows_approved_open_knowledge_only(self):
        token = self.tokens
        self.run_cli("init")
        server = web_server.Workbench(0, self.root, store=self.path)
        self.addCleanup(server.server_close)
        approved = lambda: [r["id"] for r in web_server.Handler._approved(type("Request", (), {"server": server})())]
        self.run_cli("add", self.file, token=token("contributor"))
        self.run_cli("transition", RID, "EVIDENCE_REVIEWED", "--reason", "r", token=token("reviewer"))
        before = self.path.read_bytes()
        self.assertEqual(approved(), [])
        self.assertEqual(self.path.read_bytes(), before)
        self.run_cli("transition", RID, "APPROVED_REFERENCE", "--reason", "r", "--approval-authority", "Board",
                     token=token("approver"))
        self.assertEqual(approved(), [RID])
        server.store = self.root / "missing.sqlite3"
        self.assertEqual(approved(), [])
        self.assertFalse(server.store.exists())

    def test_reading_without_login_never_upgrades_or_changes_the_registry(self):
        write_v1_registry(self.path)
        before = self.path.read_bytes()
        for command in (("get", RID), ("get", "missing"), ("search", "anatomy")):
            with self.subTest(command):
                code, out, err = self.run_cli(*command)
                self.assertEqual((code, out), (2, ""))
                self.assertIn("SANA_IAM_ISSUER", err)
                self.assertEqual(self.path.read_bytes(), before)
        self.assertEqual(self.run_cli("get", RID, token=self.tokens("reader"))[0], 0)
        self.assertNotEqual(self.path.read_bytes(), before)

    def test_public_reads_open_the_registry_read_only(self):
        self.run_cli("init")
        opened = []
        real = cli.SQLiteStore

        def spy(path, **options):
            opened.append(options.get("read_only", False))
            return real(path, **options)

        with patch.object(cli, "SQLiteStore", spy):
            self.assertEqual(self.run_cli("search", "anatomy")[0], 0)
            self.assertEqual(self.run_cli("get", RID)[0], 2)
        self.assertEqual(opened, [True, True, True])
        store = SQLiteStore(self.path, read_only=True)
        with self.assertRaises(sqlite3.OperationalError), store._connect() as db:
            db.execute("DELETE FROM knowledge_records")

    def test_validate_lists_what_approval_needs(self):
        self.file.write_text(json.dumps(sample_record()), encoding="utf-8")
        code, out, _ = self.run_cli("validate", self.file)
        self.assertEqual(code, 0)
        self.assertIn("accountable_steward", json.loads(out)["needed_for_approval"])

    def test_bad_input_is_an_error_message_not_a_traceback(self):
        self.path.write_bytes(b"this is not a database at all, just text")
        self.assertEqual(self.run_cli("search", "x")[0], 2)
        self.file.write_text("[1]", encoding="utf-8")
        self.assertEqual(self.run_cli("validate", self.file)[0], 2)


if __name__ == "__main__":
    unittest.main()
