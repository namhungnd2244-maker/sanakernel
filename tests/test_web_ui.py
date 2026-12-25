from html.parser import HTMLParser
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"


class DocumentParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.assets = []
        self.nav_views = set()

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if "id" in values:
            self.ids.add(values["id"])
        if tag in {"script", "link"}:
            target = values.get("src") or values.get("href", "")
            if target.endswith((".js", ".css")):
                self.assets.append(target)
        if "data-view" in values:
            self.nav_views.add(values["data-view"])


class WebPreviewTests(unittest.TestCase):
    def test_preview_assets_exist_and_are_local(self):
        html = (WEB / "index.html").read_text(encoding="utf-8")
        parser = DocumentParser()
        parser.feed(html)
        self.assertIn("./styles.css", parser.assets)
        self.assertIn("./app.js", parser.assets)
        self.assertTrue(all(not asset.startswith(("http:", "https:")) for asset in parser.assets))
        for asset in parser.assets:
            self.assertTrue((WEB / asset.removeprefix("./")).is_file(), asset)

    def test_required_shell_elements_exist(self):
        parser = DocumentParser()
        parser.feed((WEB / "index.html").read_text(encoding="utf-8"))
        for required_id in {
            "sidebar", "breadcrumb-current", "page-content", "global-search",
            "theme-toggle", "mobile-menu", "command-dialog", "command-trigger", "close-command",
        }:
            self.assertIn(required_id, parser.ids)
        self.assertEqual(
            parser.nav_views,
            {"overview", "evidence", "figures", "rights", "review", "audit"},
        )

    def test_six_governance_gates_are_explicit_and_distinct(self):
        js = (WEB / "app.js").read_text(encoding="utf-8")
        self.assertEqual(js.count('<div class="chain-item">'), 6)
        self.assertEqual(js.count('<div class="gate-row">'), 6)
        for gate in (
            "Article identity", "Journal ranking", "Figure provenance",
            "Rights decision", "Scientific review", "Final approval",
        ):
            self.assertIn(gate, js)

    def test_navigation_controls_expose_accessible_state(self):
        html = (WEB / "index.html").read_text(encoding="utf-8")
        js = (WEB / "app.js").read_text(encoding="utf-8")
        self.assertIn('id="mobile-menu"', html)
        self.assertIn('aria-controls="sidebar"', html)
        self.assertIn('aria-expanded="false"', html)
        self.assertIn('id="command-trigger"', html)
        self.assertIn('setAttribute("aria-expanded", String(isOpen))', js)
        self.assertIn('setAttribute("aria-expanded", "false")', js)

    def test_browser_history_restores_selected_workspace(self):
        js = (WEB / "app.js").read_text(encoding="utf-8")
        self.assertIn('window.addEventListener("hashchange"', js)
        self.assertIn("setView(nextView, false)", js)

    def test_evidence_form_is_intercepted_wherever_it_is_rendered(self):
        # The form does not exist when the script runs; a direct listener would never
        # attach and the browser would send the query to the server.
        js = (WEB / "app.js").read_text(encoding="utf-8")
        self.assertIn('pageContent.addEventListener("submit"', js)
        self.assertNotIn('getElementById("evidence-form")', js)

    def test_preview_boundary_is_visible(self):
        html = (WEB / "index.html").read_text(encoding="utf-8")
        js = (WEB / "app.js").read_text(encoding="utf-8")
        self.assertIn("Prototype environment", html)
        self.assertIn("PREVIEW", html)
        self.assertIn("no live providers", html.lower())
        self.assertIn("no network request", js.lower())
        self.assertNotIn("localStorage", js)
        self.assertNotIn("fetch(", js)

    def test_no_external_runtime_dependencies(self):
        html = (WEB / "index.html").read_text(encoding="utf-8")
        self.assertNotRegex(html, r'<script[^>]+src=["\']https?://')
        self.assertNotRegex(html, r'<link[^>]+href=["\']https?://')
        css = (WEB / "styles.css").read_text(encoding="utf-8")
        self.assertNotIn("@import", css)


if __name__ == "__main__":
    unittest.main()
