"""Community station: the reading library and the inbox of proposals. Synthetic data only."""
import contextlib
import hashlib
import io
import json
import os
from pathlib import Path
import sqlite3
import tempfile
import unittest
from unittest.mock import patch

from sana_kernel import community
from sana_kernel.community import CommunityError, CommunityInbox, clean_proposal, load_library
from test_charter_v1 import Tokens

SCHEMA = """
CREATE TABLE sources (id TEXT, title TEXT, title_vi TEXT, authors TEXT, year INTEGER, journal TEXT, doi TEXT,
    pmid TEXT, pmcid TEXT, study_design TEXT, status TEXT, journal_quartile TEXT, age_context TEXT, citation TEXT);
CREATE TABLE source_rights (source_id TEXT, purpose TEXT, asset_type TEXT, decision TEXT, expires_at TEXT);
CREATE TABLE concepts (id TEXT, code TEXT, axis TEXT, label_vi TEXT, label_en TEXT, parent_id TEXT);
CREATE TABLE source_concepts (source_id TEXT, concept_id TEXT, method TEXT, status TEXT, evidence_ref TEXT);
CREATE TABLE catalogues (id TEXT, slug TEXT);
CREATE TABLE catalogue_entries (source_id TEXT, catalogue_id TEXT, code TEXT, topic_group TEXT, topic_label TEXT);
INSERT INTO concepts VALUES ('b', 'REG.B', 'REGISTER', 'B. Lộ trình', 'B. Pathways', NULL),
    ('d', 'DOM.B1', 'DOMAIN', 'B1 Cấp cứu bụng cấp', NULL, 'b'),
    ('g', 'EVT.GUIDELINE', 'EVIDENCE_TYPE', 'Khuyến cáo', 'Guideline', NULL),
    ('u', 'MOD.US', 'MODALITY', 'Siêu âm', 'Ultrasound', NULL),
    ('c', 'MOD.CT', 'MODALITY', 'CT', 'CT', NULL),
    ('s', 'CUR.CORE_STAR', 'CURATION', 'sao', 'star', NULL);
INSERT INTO catalogues VALUES ('k', 'cap_cuu_bung_cap_tre_em');
"""


class LibraryTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path = Path(self.tmp.name) / "prki.sqlite"
        db = sqlite3.connect(str(self.path))
        with db:
            db.executescript(SCHEMA)
            for name, year, design in (("review", 2025, "Tổng quan"), ("guide", 2019, "Tổng quan"), ("old", 2010, "Hồi cứu")):
                db.execute("INSERT INTO sources VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)", (
                    name, f"Title {name}", "Tên bài", "A. Tester", year, "Journal", f"10.1234/{name}", "1", "PMC1", design,
                    "DRAFT", "SECRET-Q1", "SECRET quoted abstract", "SECRET citation"))
                db.execute("INSERT INTO catalogue_entries VALUES(?, 'k', 'A01', 'A', 'Viêm ruột thừa')", (name,))
                db.execute("INSERT INTO source_concepts VALUES(?, 'd', 'CATALOGUE_SCOPE', 'DRAFT', "
                           "'danh mục cap_cuu_bung_cap_tre_em v1 [A01]')", (name,))
                for purpose in ("STORE_METADATA", "LINK_OUT"):
                    db.execute("INSERT INTO source_rights VALUES(?, ?, 'ALL', 'ALLOWED', NULL)", (name, purpose))
            db.executescript("""
                INSERT INTO source_concepts VALUES ('guide', 'g', 'INDEX', 'DRAFT', ''),
                    ('guide', 'u', 'INDEX', 'DRAFT', ''), ('guide', 'c', 'INDEX_SUGGESTED', 'DRAFT', ''),
                    ('guide', 's', 'INDEX', 'DRAFT', '');""")
        db.close()

    def change(self, sql):
        db = sqlite3.connect(str(self.path))
        with db:
            db.execute(sql)
        db.close()

    def test_sources_are_grouped_by_topic_and_ordered_by_study_type(self):
        library = load_library(self.path)
        self.assertEqual([i["title"] for i in library["items"]], ["Title guide", "Title old", "Title review"])
        self.assertEqual([i["kind"] for i in library["items"]], ["guideline", "study", "review"])
        topic = library["topics"][0]
        self.assertEqual((topic["name"], topic["parts"]), (["Acute abdomen", "Cấp cứu bụng cấp"], ["Viêm ruột thừa"]))
        self.assertEqual(library["branches"], {"REG.B": ["Pathways", "Lộ trình"]})
        self.assertEqual(library["excerpts"], 0)
        self.change("INSERT INTO source_rights VALUES ('guide', 'EXCERPT', 'ALL', 'CONDITIONAL', NULL)")
        self.assertEqual(load_library(self.path)["excerpts"], 1)

    def test_registry_is_only_read(self):
        before = hashlib.sha256(self.path.read_bytes()).hexdigest()
        load_library(self.path)
        self.assertEqual(hashlib.sha256(self.path.read_bytes()).hexdigest(), before)
        self.assertEqual(os.listdir(self.tmp.name), ["prki.sqlite"])

    def test_internal_fields_never_leave_the_registry(self):
        library = load_library(self.path)
        text = json.dumps(library)
        self.assertNotIn("SECRET", text)
        self.assertNotIn("CORE_STAR", text)
        self.assertEqual(library["items"][0]["mod"], ["MOD.US"])

    def test_sources_and_links_need_an_allowed_right(self):
        self.change("UPDATE source_rights SET decision='UNKNOWN' WHERE source_id='guide' AND purpose='LINK_OUT'")
        self.change("UPDATE source_rights SET decision='NOT_ALLOWED' WHERE source_id='old' AND purpose='STORE_METADATA'")
        self.change("UPDATE source_rights SET expires_at='2020-01-01' WHERE source_id='review' AND purpose='LINK_OUT'")
        self.assertEqual([(i["title"], i["doi"], i["pmid"]) for i in load_library(self.path)["items"]],
                         [("Title guide", "", ""), ("Title review", "", "")])

    def test_a_file_that_is_not_a_registry_is_explained(self):
        other = Path(self.tmp.name) / "other.sqlite"
        with self.assertRaisesRegex(CommunityError, "no PRKI registry"):
            load_library(other)
        self.assertFalse(other.exists())
        for content in (b"", b"plain text, not a database at all"):
            other.write_bytes(content)
            with self.assertRaisesRegex(CommunityError, "not a PRKI registry"):
                load_library(other)

    def test_a_library_file_opens_on_another_computer(self):
        target = Path(self.tmp.name) / "SANA-library.json"
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(community.main(["export-library", str(self.path), str(target)]), 0)
        copied, original = load_library(target), load_library(self.path)
        self.assertEqual({**copied, "read_at": ""}, {**original, "read_at": ""})
        self.assertNotIn("SECRET", target.read_text(encoding="utf-8"))

    def test_a_damaged_or_altered_library_file_is_refused(self):
        original = json.dumps(load_library(self.path))
        target = Path(self.tmp.name) / "library.json"
        for change in (lambda v: v.update(format="OTHER"), lambda v: v.update(version=2), lambda v: v.update(items=[]),
                       lambda v: v.update(read_at="<b>"), lambda v: v["items"][0].update(doi="javascript:alert(1)"),
                       lambda v: v["items"][0].update(at=[[9, 0]]), lambda v: v["items"][0].update(at=[[True, 0]]),
                       lambda v: v["items"][0].update(mod=["MOD.UNKNOWN"]), lambda v: v["items"][0].update(kind="proof"),
                       lambda v: v["items"][0].update(title=None), lambda v: v["items"][0].update(year="2024"),
                       lambda v: v["topics"][0].update(code='x" onclick="'), lambda v: v["topics"][0].update(name=["one"])):
            value = json.loads(original)
            change(value)
            target.write_text(json.dumps(value), encoding="utf-8")
            with self.subTest(changed=str(value)[:60]), self.assertRaisesRegex(CommunityError, "not a SANA library file"):
                load_library(target)
        target.write_text(original[:200], encoding="utf-8")
        with self.assertRaisesRegex(CommunityError, "damaged"):
            load_library(target)
        value = json.loads(original)
        value["items"][0]["extra"] = value["extra"] = "SECRET"
        target.write_text(json.dumps(value), encoding="utf-8")
        self.assertNotIn("SECRET", json.dumps(load_library(target)))

    def test_export_can_be_loaded_by_a_page_without_a_server(self):
        target = Path(self.tmp.name) / "library.js"
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(community.main(["export-library", str(self.path), str(target)]), 0)
        text = target.read_text(encoding="utf-8")
        self.assertEqual(len(json.loads(text[len("window.SANA_LIBRARY = "):].rstrip().rstrip(";"))["items"]), 3)


class NewerTests(unittest.TestCase):
    def setUp(self):
        environment = patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "ops@example.org"})
        environment.start()
        self.addCleanup(environment.stop)

    def search(self, records, known=(), topic="DOM.B1"):
        self.asked = []

        def fetch(url, **_):
            self.asked.append(url)
            body = ({"esearchresult": {"idlist": list(records)}} if "esearch" in url else {"result": records})
            return json.dumps(body).encode(), url, ""
        return community.find_new(topic, known, fetch=fetch)

    def test_only_articles_missing_from_the_library_are_listed(self):
        record = {"title": "Imaging of appendicitis: a guideline.", "pubtype": ["Practice Guideline"], "source": "J",
                  "pubdate": "2026 Mar", "articleids": [{"idtype": "doi", "value": "10.1/A"}]}
        found = self.search({"1": record, "2": record}, known=["1"])
        self.assertEqual(found, [{"pmid": "2", "title": "Imaging of appendicitis: a guideline", "in": "J", "year": 2026,
                                  "doi": "10.1/a", "kind": "guideline"}])
        self.assertEqual(self.search({"1": record}, known=["1"]), [])
        self.assertEqual(len(self.asked), 1)

    def test_retracted_articles_are_never_suggested(self):
        self.assertEqual(self.search({"1": {"title": "T", "pubtype": ["Meta-Analysis", "Retracted Publication"]}}), [])

    def test_every_topic_has_a_search_and_unknown_ones_are_refused(self):
        self.assertEqual(set(community.TOPIC_QUERIES), set(community.TOPIC_NAMES))
        self.assertTrue(all(query.count('"') % 2 == 0 for query in community.TOPIC_QUERIES.values()))
        with self.assertRaises(CommunityError):
            self.search({}, topic="x) OR (y")


def proposal(**changes):
    return {"kind": "question", "topic": "DOM.B1", "subject": "Ultrasound first?", "detail": "Two lists differ.",
            "name": "", **changes}


class InboxTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path = Path(self.tmp.name) / "community.sqlite3"
        self.inbox = CommunityInbox(self.path)
        self.token = Tokens()

    def decide(self, proposal_id, token, decision="ACCEPTED", reason="Useful"):
        self.inbox.decide(proposal_id, decision, reason=reason, access_token=token, authenticator=self.token)

    def test_a_proposal_waits_until_it_is_decided(self):
        entry = self.inbox.propose(proposal())
        self.assertEqual([(p["id"], p["status"]) for p in self.inbox.list()], [(entry["id"], "PROPOSED")])
        self.decide(entry["id"], self.token("steward"), "DECLINED", "Already in the list")
        self.assertEqual([(p["status"], p["reason"]) for p in self.inbox.list()], [("DECLINED", "Already in the list")])
        with self.assertRaisesRegex(CommunityError, "already decided"):
            self.decide(entry["id"], self.token("steward"))

    def test_only_a_present_steward_decides_and_gives_a_reason(self):
        entry = self.inbox.propose(proposal())
        for token, reason, message in (
                ("unknown", "r", "authentication"), (self.token("reviewer"), "r", "role steward"),
                (self.token("steward", human=False), "r", "human login"),
                (self.token("steward", signed_in_seconds_ago=3700), "r", "last hour"),
                (self.token("steward"), " ", "reason")):
            with self.subTest(message), self.assertRaisesRegex(CommunityError, message):
                self.decide(entry["id"], token, reason=reason)
        self.assertEqual(self.inbox.list()[0]["status"], "PROPOSED")

    def test_accepting_a_proposal_creates_no_knowledge(self):
        entry = self.inbox.propose(proposal())
        self.decide(entry["id"], self.token("steward"))
        self.assertEqual(sorted(p.name for p in Path(self.tmp.name).iterdir() if "-" not in p.name), ["community.sqlite3"])
        with self.inbox._connect() as db:
            tables = {row[0] for row in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        self.assertEqual(tables, {"proposals", "proposal_decisions"})

    def test_who_decided_is_kept_but_not_listed(self):
        entry = self.inbox.propose(proposal())
        self.decide(entry["id"], self.token("steward"))
        with self.inbox._connect() as db:
            self.assertEqual(db.execute("SELECT actor_subject FROM proposal_decisions").fetchone()[0], "steward")
        self.assertFalse([key for key in self.inbox.list()[0] if key.startswith("actor")])

    def test_proposals_and_decisions_cannot_be_rewritten(self):
        entry = self.inbox.propose(proposal())
        self.decide(entry["id"], self.token("steward"))
        for sql in ("UPDATE proposals SET detail='x'", "DELETE FROM proposals", "DELETE FROM proposal_decisions",
                    "UPDATE proposal_decisions SET decision='DECLINED'",
                    "INSERT OR REPLACE INTO proposals SELECT id, kind, topic, 'x', detail, name, received_at FROM proposals",
                    "INSERT OR REPLACE INTO proposal_decisions SELECT proposal_id, 'DECLINED', reason, actor_issuer, "
                    "actor_subject, actor_role, decided_at FROM proposal_decisions"):
            with self.subTest(sql), self.assertRaises(sqlite3.DatabaseError), self.inbox._connect() as db:
                db.execute(sql)

    def test_personal_details_are_refused_without_repeating_them(self):
        for text in ("Họ và tên: Nguyễn Văn A", "mã bệnh nhân 123", "gọi 0912 345 678", "a.b@example.org",
                     "sinh 01/02/2020", "CCCD 012345678901", "Patient ID 77", "MRN 5"):
            for field in ("subject", "detail", "name"):
                with self.subTest(text=text, field=field), self.assertRaises(CommunityError) as caught:
                    clean_proposal(proposal(**{field: text}))
                self.assertNotIn(text, str(caught.exception))
        self.assertEqual(self.inbox.list(), [])

    def test_ordinary_scientific_text_is_accepted(self):
        for text in ("PMID 41701130, 2026;170(3):111229", "https://doi.org/10.1016/j.jacr.2026.01.018 and 10.1007/012345678901",
                     "CT liều 0.5 mGy ở trẻ 3-5 tuổi, n = 1.234", "Bệnh nhân nhi có nên siêu âm trước?"):
            with self.subTest(text):
                self.assertEqual(clean_proposal(proposal(detail=text))["detail"], text)

    def test_an_article_proposal_needs_a_doi(self):
        self.assertEqual(clean_proposal(proposal(kind="source", subject="https://doi.org/10.1234/ABC"))["subject"], "10.1234/abc")
        for changes in ({"kind": "source", "subject": "a title"}, {"kind": "approve"}, {"status": "ACCEPTED"},
                        {"detail": ""}, {"detail": "x" * 2001}, {"topic": "<b>"}, {"name": 5}):
            with self.subTest(changes), self.assertRaises(CommunityError):
                clean_proposal(proposal(**changes))

    def test_command_line_lists_and_decides(self):
        entry = self.inbox.propose(proposal())
        env = {"SANA_IAM_ISSUER": "https://iam.example.test", "SANA_IAM_AUDIENCE": "a", "SANA_IAM_CLIENT_ID": "c",
               "SANA_IAM_ACCESS_TOKEN": self.token("steward")}
        out = io.StringIO()
        with patch.dict(os.environ, env), patch.object(community, "OIDCAuthenticator", lambda _s: self.token), \
                contextlib.redirect_stdout(out):
            self.assertEqual(community.main(["--inbox", str(self.path), "decide", entry["id"], "ACCEPTED", "--reason", "ok"]), 0)
            self.assertEqual(community.main(["--inbox", str(self.path), "list"]), 0)
        self.assertIn('"status": "ACCEPTED"', out.getvalue())


if __name__ == "__main__":
    unittest.main()
