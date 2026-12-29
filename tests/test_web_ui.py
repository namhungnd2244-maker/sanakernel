from html.parser import HTMLParser
import json
from pathlib import Path
import re
import unittest

from sana_kernel.article_intake import classify_caption
from sana_kernel.community import EVIDENCE, PERSONAL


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
        self.assertIn("./terms.js", parser.assets)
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
            {"overview", "documents", "cme", "translate", "reports", "discussion", "timelines", "desk", "evidence", "figures", "rights", "review", "audit", "governance", "terms"},
        )

    def test_six_governance_gates_are_explicit_and_distinct(self):
        js = (WEB / "app.js").read_text(encoding="utf-8")
        gates = js.split("const gates = [", 1)[1].split("];\n", 1)[0]
        self.assertEqual(gates.count("{ title:"), 6)
        self.assertEqual(gates.count("meta:"), 6)
        for gate in (
            "Article identity", "Journal ranking", "Figure provenance",
            "Rights decision", "Scientific review", "Final approval",
        ):
            self.assertIn(f'title: ["{gate}"', gates)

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
        self.assertIn("Bản xem trước", html)
        self.assertIn("no live providers", html.lower())
        self.assertIn("no network request", js.lower())
        self.assertNotRegex(js, r"localStorage|sessionStorage|indexedDB")
        # The only request goes to the local server that served the page, never another site.
        self.assertEqual(re.findall(r"fetch\(([^,]*)", js), ["`./api/${path}`"])
        self.assertIn('if (!window.location.protocol.startsWith("http")) return;', js)

    def test_no_external_runtime_dependencies(self):
        html = (WEB / "index.html").read_text(encoding="utf-8")
        self.assertNotRegex(html, r'<script[^>]+src=["\']https?://')
        self.assertNotRegex(html, r'<link[^>]+href=["\']https?://')
        css = (WEB / "styles.css").read_text(encoding="utf-8")
        self.assertNotIn("@import", css)
        fonts = re.findall(r"url\((\./[^)]+)\)", css)
        self.assertEqual(len(fonts), 6)
        for font in fonts:
            self.assertTrue((WEB / font.removeprefix("./")).is_file(), font)


class WorkedExampleTests(unittest.TestCase):
    def setUp(self):
        script = (WEB / "example.js").read_text(encoding="utf-8")
        self.example = json.loads(script.split("window.SANA_EXAMPLE = ", 1)[1].rstrip().removesuffix(";"))

    def test_example_is_openly_licensed_and_still_a_draft(self):
        self.assertEqual(self.example["status"], "DRAFT_FOR_HUMAN_REVIEW")
        self.assertEqual(self.example["licence"]["name"], "CC BY 4.0")
        self.assertEqual(self.example["checks"]["scientific_review"]["state"], "person")
        self.assertTrue(self.example["abstract"]["sections"])

    def test_example_labels_match_the_current_rules(self):
        for figure in self.example["figures"]:
            with self.subTest(figure["label"]):
                self.assertEqual(figure["suggested"], classify_caption(figure["caption"], is_table=figure["is_table"]))


class GovernanceStandardTests(unittest.TestCase):
    def test_the_draft_covers_what_the_charter_asks_for_and_claims_no_force(self):
        js = (WEB / "governance.js").read_text(encoding="utf-8")
        # Charter 13.2, in its order.
        self.assertEqual(re.findall(r'\{\s+id: "(\w+)"', js),
                         ["roles", "interests", "risk", "procedures", "history", "rights", "updates"])
        self.assertIn("no force until Owner_A approves it", js)
        self.assertIn("It takes effect only when *Owner_A* approves it", (WEB / "app.js").read_text(encoding="utf-8"))


class NavigationTests(unittest.TestCase):
    def test_the_menu_starts_with_what_a_reader_opens_every_day(self):
        html = (WEB / "index.html").read_text(encoding="utf-8")
        menu = html.split('<nav id="nav">', 1)[1].split("</nav>", 1)[0]
        self.assertEqual(re.findall(r'data-view="(\w+)"', menu)[:7],
                         ["overview", "documents", "cme", "translate", "figures", "reports", "discussion"])
        js = (WEB / "app.js").read_text(encoding="utf-8")
        for name in ('documents: ["Documents", "Tài liệu"]', 'discussion: ["Discussion", "Thảo luận"]', 'cme: ["CME", "CME"]'):
            self.assertIn(name, js)


class FigureLibraryTests(unittest.TestCase):
    def test_every_figure_carries_its_credit_and_nothing_is_interpreted(self):
        js = (WEB / "figures.js").read_text(encoding="utf-8")
        for part in ("Chép dòng ghi công", "figure.licence[1]", "Gợi ý từ chú thích, chưa kiểm tra:", "vì có thể nhận ra trẻ"):
            self.assertIn(part, js)
        self.assertNotIn("fetch(", js)

    def test_translation_stays_in_the_program_and_is_labelled_a_draft(self):
        self.assertNotIn("claude.ai", (WEB / "app.js").read_text(encoding="utf-8") + (WEB / "index.html").read_text(encoding="utf-8"))
        js = (WEB / "translate.js").read_text(encoding="utf-8")
        self.assertNotRegex(js, r"https?:|fetch\(|localStorage")
        for part in ("Không dùng cho lâm sàng", "chưa có bác sĩ kiểm tra", "Không có cảnh báo không có nghĩa là không có lỗi"):
            self.assertIn(part, js)


class DashboardTests(unittest.TestCase):
    def test_no_number_is_written_into_the_page(self):
        js = (WEB / "dashboard.js").read_text(encoding="utf-8")
        self.assertNotRegex(js, r"\b(4[.,]?44[01]|924|169|310)\b")
        self.assertIn('value === null ? "—"', js)

    def test_a_year_opens_that_year_and_not_a_text_search(self):
        self.assertIn('data-filter-year="${year}"', (WEB / "dashboard.js").read_text(encoding="utf-8"))
        documents = (WEB / "documents.js").read_text(encoding="utf-8")
        self.assertIn('year: year ? String(year) : ""', documents)
        self.assertIn("entry.facets[name].includes(value)", documents)

    def test_the_reading_list_is_never_counted_as_approved_knowledge(self):
        js = (WEB / "dashboard.js").read_text(encoding="utf-8")
        self.assertIn("(knowledge.APPROVED_REFERENCE || 0) + (knowledge.CLINICALLY_APPROVED || 0)", js)
        self.assertIn("not reviewed knowledge", js)


class CommunityStationTests(unittest.TestCase):
    def setUp(self):
        self.js = (WEB / "community.js").read_text(encoding="utf-8")

    def test_station_has_no_request_or_storage_of_its_own(self):
        self.assertNotRegex(self.js, r"fetch\(|localStorage|sessionStorage|indexedDB|style=")
        self.assertIn('script.src = "./library.js"', self.js)

    def test_station_says_what_its_content_is_not(self):
        for text in ("A reading list, not medical advice", "not that it is *approved knowledge*",
                     "does *not* mean no evidence exists", "*Never* include patient names"):
            self.assertIn(text, self.js + (WEB / "documents.js").read_text(encoding="utf-8"))

    def test_every_study_type_of_the_library_has_a_name(self):
        kinds = self.js.split("const kinds = {", 1)[1].split("};", 1)[0]
        self.assertEqual(set(re.findall(r"^    (\w+): \[", kinds, flags=re.M)), {*EVIDENCE.values(), "other"})

    def test_every_privacy_refusal_is_explained_in_vietnamese(self):
        for name, _ in PERSONAL:
            self.assertIn(f'"{re.sub("^an? ", "", name)}":', self.js)

    def test_the_owners_library_is_never_committed(self):
        self.assertIn("web/library.js", (ROOT / ".gitignore").read_text(encoding="utf-8"))


class BilingualTests(unittest.TestCase):
    def test_three_display_modes_are_offered(self):
        html = (WEB / "index.html").read_text(encoding="utf-8")
        self.assertEqual(re.findall(r'data-set-lang="(\w+)"', html), ["vi", "en", "split"])

    def test_key_terms_are_paired_across_languages(self):
        # Side-by-side mode marks the n-th key term's counterpart, so counts must agree.
        js = "".join((WEB / name).read_text(encoding="utf-8") for name in ("app.js", "community.js", "governance.js", "desk.js", "dashboard.js", "figures.js", "documents.js", "cme.js", "video.js", "discussion.js", "today.js", "reports.js", "normals.js", "cases.js", "timelines.js", "about.js", "related.js"))
        text = r'"((?:[^"\\]|\\.)*)"'
        pairs = re.findall(r"\[" + text + ", " + text + r"\]", js)
        self.assertGreater(len(pairs), 100)
        for english, vietnamese in pairs:
            self.assertEqual(english.count("*"), vietnamese.count("*"), english)
            self.assertEqual(english.count("*") % 2, 0, english)

    def test_every_taxonomy_value_has_a_vietnamese_term(self):
        script = (WEB / "terms.js").read_text(encoding="utf-8")
        terms = json.loads(script.split("window.SANA_TERMS = ", 1)[1].rstrip().removesuffix(";"))
        package = ROOT / "sana_kernel"
        core = json.loads((package / "taxonomy.json").read_text(encoding="utf-8"))
        visual = json.loads((package / "visual_taxonomy.json").read_text(encoding="utf-8"))
        expected = {name: values for name, values in visual.items() if name != "version"}
        expected["age_groups"] = core["age_groups"]
        expected["domains"] = [domain["id"] for domain in core["domains"]]
        for name, values in expected.items():
            self.assertEqual([term[0] for term in terms[name]["terms"]], values, name)
        for group in terms.values():
            for _, english, vietnamese in group["terms"]:
                self.assertTrue(english.strip() and vietnamese.strip())
        self.assertEqual(
            [term[1] for term in terms["domains"]["terms"]], [domain["name"] for domain in core["domains"]],
        )

    def test_clinical_terms_are_unique_in_both_languages(self):
        script = (WEB / "terms.js").read_text(encoding="utf-8")
        terms = json.loads(script.split("window.SANA_TERMS = ", 1)[1].rstrip().removesuffix(";"))["clinical"]["terms"]
        self.assertGreater(len(terms), 150)
        for column in (1, 2):
            values = [term[column].casefold() for term in terms]
            self.assertEqual(len(values), len(set(values)))

    def test_the_translation_page_states_the_error_figures_that_the_repository_can_show(self):
        folder = WEB.parent / "docs/evidence/translation"
        grades, key, flags = (json.loads((folder / name).read_text(encoding="utf-8")) for name in ("grades.json", "blind_key.json", "flags.json"))
        page = (WEB / "translate.js").read_text(encoding="utf-8")
        for model in ("4b", "12b"):
            serious = [place for place, pair in enumerate(grades) if pair["a" if key[place] == model else "b"] == 2]
            silent = [place for place in serious if not flags[model][place]]
            self.assertIn(f'"translategemma:{model}": [{len(serious)}, {len(silent)}]', page)
        self.assertEqual(len(grades), 60)
        for words in ("test of 60 invented", "60 câu tự soạn"):
            self.assertIn(words, page)

    def test_every_page_with_ai_content_says_that_it_is_a_draft(self):
        for name in ("reports.js", "cme.js", "discussion.js"):
            page = (WEB / name).read_text(encoding="utf-8").split("  function page() {", 1)[1].split("\n  }\n", 1)[0]
            self.assertIn("drafted with AI", page, name)
            self.assertIn("AI soạn nháp", page, name)
        self.assertIn("AI draft, not reviewed", (WEB / "discussion.js").read_text(encoding="utf-8"))

    def test_translation_terms_are_unique_and_marked_as_unreviewed(self):
        script = (WEB / "translate-terms.js").read_text(encoding="utf-8")
        self.assertIn("not yet reviewed", script)
        pairs = json.loads(script.split("window.SANA_TRANSLATE_TERMS = ", 1)[1].rstrip().rstrip(";"))
        english = [en.lower() for en, _vi in pairs]
        self.assertEqual(len(english), len(set(english)))
        self.assertTrue(all(vi.strip() for _en, vi in pairs))

    def test_vietnamese_terms_are_marked_as_unreviewed(self):
        js = (WEB / "app.js").read_text(encoding="utf-8")
        self.assertIn("This wording still needs a radiologist", js)


if __name__ == "__main__":
    unittest.main()
