"""The overview's numbers: counts only, and nothing is created by counting."""
import json
from pathlib import Path
import sqlite3
import tempfile
import unittest

from sana_kernel.community import CommunityInbox
from sana_kernel.engine import KnowledgeEngine
from sana_kernel.inventory import take_inventory
from sana_kernel.shelf import Shelf
from sana_kernel.store import SQLiteStore
from sana_kernel.visual_store import VisualSQLiteStore
from test_charter_v1 import RID, Tokens, ready_record


class InventoryTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.store, self.inbox = self.root / "knowledge.sqlite3", self.root / "community.sqlite3"

    def test_an_empty_installation_holds_nothing_and_stays_empty(self):
        found = take_inventory(self.store, self.inbox)
        self.assertEqual((found["knowledge"], found["figures"], found["proposals"], found["shelf"]), ({}, {}, {}, None))
        self.assertEqual(list(self.root.iterdir()), [])

    def test_records_and_proposals_are_counted_by_state(self):
        token = Tokens()
        engine = KnowledgeEngine(SQLiteStore(self.store), token)
        engine.ingest(ready_record(title="SECRET draft"), access_token=token("contributor"))
        engine.ingest(ready_record(id="SANA-CON-D01-0002"), access_token=token("contributor"))
        engine.transition(RID, "EVIDENCE_REVIEWED", reason="r", access_token=token("reviewer"))
        inbox = CommunityInbox(self.inbox)
        proposal = {"kind": "question", "topic": "", "subject": "SECRET question", "detail": "Why?", "name": ""}
        first = inbox.propose(proposal)
        inbox.propose(proposal)
        inbox.decide(first["id"], "DECLINED", reason="r", access_token=token("steward"), authenticator=token)
        found = take_inventory(self.store, self.inbox)
        self.assertEqual(found["knowledge"], {"DRAFT": 1, "EVIDENCE_REVIEWED": 1})
        self.assertEqual(found["proposals"], {"PROPOSED": 1, "DECLINED": 1})
        self.assertNotIn("SECRET", json.dumps(found))

    def test_registries_that_share_a_file_are_counted_apart(self):
        SQLiteStore(self.store)
        self.assertEqual(take_inventory(self.store, self.inbox)["figures"], {})
        VisualSQLiteStore(self.store)
        self.assertEqual(take_inventory(self.store, self.inbox)["figures"], {})

    def test_a_file_that_cannot_be_read_is_unknown_not_zero(self):
        self.store.write_bytes(b"this is not a database, but it is long enough to be mistaken for one" * 20)
        self.assertIsNone(take_inventory(self.store, self.inbox)["knowledge"])

    def test_the_shelf_reports_searchable_articles_and_notices(self):
        shelf = Shelf(self.root / "shelf")
        with shelf._connect() as db:
            db.execute("INSERT INTO texts(key, body) VALUES('a', 'b')")
            db.execute("INSERT INTO pubmed VALUES('1', '', 'retracted', '2026-01-01'), ('2', '', '', '2026-01-01')")
        found = take_inventory(self.store, self.inbox, shelf)["shelf"]
        self.assertEqual((found["searchable"], found["notices"], found["found"]), (1, {"retracted": 1}, 0))


if __name__ == "__main__":
    unittest.main()
