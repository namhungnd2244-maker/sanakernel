"""The disease histories on a page of the workbench."""
import http.client
import json
from pathlib import Path
import tempfile
import threading
import unittest

from sana_kernel import web_server
from sana_kernel.timeline import build_view, load_bundle, packaged_diseases, vocabulary

ROOT = Path(__file__).resolve().parents[1]


class TimelinePageTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        home = Path(folder.name)
        self.server = web_server.Workbench(0, home, store=home / "k.sqlite3", inbox=home / "c.sqlite3")
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)

    def ask(self, path):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=30)
        self.addCleanup(connection.close)
        connection.request("GET", path, headers={"X-SANA-Request": "1"})
        response = connection.getresponse()
        return response.status, json.loads(response.read())

    def test_every_packaged_history_is_listed_and_counted(self):
        status, found = self.ask("/api/timelines")
        self.assertEqual(status, 200)
        self.assertEqual([item["id"] for item in found["timelines"]], packaged_diseases())
        for item in found["timelines"]:
            self.assertGreaterEqual(item["all"], item["key"])
            self.assertGreater(item["key"], 0)
        self.assertEqual(self.ask("/api/overview")[1]["timelines"], len(packaged_diseases()))

    def test_the_page_receives_exactly_what_the_kernel_exports(self):
        for disease in packaged_diseases():
            for view in ("resident", "specialist"):
                with self.subTest(disease=disease, view=view):
                    status, got = self.ask(f"/api/timeline?id={disease}&view={view}")
                    expected = json.loads(json.dumps(build_view(load_bundle(disease=disease), view)))
                    self.assertEqual(status, 200)
                    self.assertEqual({name: got[name] for name in expected}, expected)
                    self.assertEqual(got["words"], vocabulary(expected))
                    used = {word for entry in got["milestones"] for word in (entry["milestone_type"], entry["certainty"])}
                    self.assertLessEqual(used, set(got["words"]))

    def test_one_tumour_type_can_be_asked_for(self):
        got = self.ask("/api/timeline?id=peds-mediastinal-tumour&view=resident&entity=lymphoma")[1]
        everything = self.ask("/api/timeline?id=peds-mediastinal-tumour&view=resident&entity=")[1]
        self.assertEqual(got["entity"], "lymphoma")
        self.assertLess(len(got["milestones"]), len(everything["milestones"]))

    def test_unknown_names_are_refused_and_no_file_is_opened(self):
        for query in ("id=../taxonomy", "id=", "id=peds-renal-tumour&view=other", "id=peds-renal-tumour&entity=other"):
            self.assertEqual(self.ask(f"/api/timeline?{query}")[0], 422, query)

    def test_the_page_says_draft_and_draws_every_part(self):
        js = (ROOT / "web" / "timelines.js").read_text(encoding="utf-8")
        for part in ("Draft, not for clinical use", "không dùng cho lâm sàng", "content_status.banner", "translation.notice",
                     "population_caveat", "local_caveat", "limitations", "unverified", "imported_from", "replaced_by",
                     "status_note", "current_practice", "gaps", "(chưa dịch)"):
            self.assertIn(part, js)
        self.assertNotRegex(js, r"fetch\(|localStorage|style=")


if __name__ == "__main__":
    unittest.main()
