import json
from pathlib import Path
import re
import unittest

from sana_kernel.timeline import MAX_KEY_MILESTONES, build_view, load_bundle, packaged_diseases, render_markdown

from test_timeline import run_cli

TOP100 = Path(__file__).resolve().parents[1] / "docs" / "timeline" / "top-100.md"

# disease_id: (own milestones, trends, key milestones, first and last record number)
BATCH = {
    "peds-malrotation": (18, 2, 7, 211, 228),
    "peds-necrotising-enterocolitis": (17, 2, 7, 231, 247),
    "peds-ivh-prematurity": (20, 2, 7, 251, 270),
}
TRANSLATED = (
    "peds-intussusception", "peds-pyloric-stenosis", "peds-hip-dysplasia",
    "peds-pneumonia", "peds-appendicitis", "peds-uti-reflux", *BATCH,
)

# Print-issue dates as PubMed gave them on 2026-12-26, for the milestones' sources.
PRINT_DATES = {
    "87913": "1979-07-07", "305471": "1978-04", "313409": "1979-08", "413500": "1978-01",
    "592076": "1977-12", "943799": "1976-04", "1143976": "1975-03", "1584922": "1992-06",
    "1594304": "1992", "1594305": "1992", "1979363": "1990-12", "2769545": "1989-08",
    "3081865": "1986-02", "3545635": "1987-01", "5023200": "1972-04", "6114279": "1981-08-01",
    "6385670": "1984-11", "6604422": "1983-10", "6721450": "1984-03", "6773378": "1980-09",
    "7332336": "1981-12", "7332337": "1981-12", "8628870": "1996-03", "8633156": "1996-04",
    "9788854": "1998-11", "11430325": "2001-06-28", "12084869": "2002-06-25", "14229131": "1964-11",
    "15313724": "2004-08", "15858098": "2005-05", "16140713": "2005-09", "16723614": "2006-05-25",
    "17225155": "2007-03", "18265969": "2008-05", "19308381": "2009-04", "19843760": "2009-11",
    "20211949": "2010-04", "22684229": "2012-08", "25554820": "2015-01", "25988778": "2014-11",
    "26205079": "2015-10", "26628328": "2016-02-13", "27709290": "2016-12", "29369246": "2018-09",
    "29440132": "2019-01", "31742630": "2019-11-19", "32800815": "2020-11", "33106343": "2020-11",
    "33763394": "2021", "33879472": "2021-12", "34506326": "2021-10-01", "38007334": "2024-02",
    "38497706": "2024-02-20", "39239939": "2024-09-06", "39925108": "2025", "40499019": "2025-09",
}


class TopHundredBatchThreeTests(unittest.TestCase):
    def setUp(self):
        self.bundles = {d: load_bundle(disease=d) for d in BATCH}
        self.own = [r for b in self.bundles.values() for r in b.records if r.id not in b.imported]
        self.by_id = {r.id: r for r in self.own}
        self.milestones = [r for r in self.own if r.record_type == "HISTORY_MILESTONE"]

    def record(self, number, kind="HIS"):
        return self.by_id[f"SANA-{kind}-D02-{number:04d}"]

    def test_counts_and_record_numbers(self):
        for disease, (milestones, trends, key, first, last) in BATCH.items():
            bundle = self.bundles[disease]
            self.assertIn(disease, packaged_diseases())
            own = {r.id for r in bundle.milestones if r.id not in bundle.imported}
            self.assertEqual(own, {f"SANA-HIS-D02-{n:04d}" for n in range(first, last + 1)})
            self.assertEqual((len(own), len(bundle.trends)), (milestones, trends), disease)
            view = build_view(bundle, "resident")["milestones"]
            self.assertEqual(len(view), key)
            self.assertLessEqual(len(view), MAX_KEY_MILESTONES)

    def test_milestone_dates_follow_pubmed_print_dates(self):
        for record in self.milestones:
            earliest = min(PRINT_DATES[s["pmid"]] for s in record.sources)
            date = record.timeline["event_date"]
            self.assertEqual(date, earliest[:len(date)], record.id)

    def test_every_source_is_citable_and_every_record_a_draft(self):
        for record in self.own:
            for source in record.sources:
                self.assertEqual(source["id"], f"PMID-{source['pmid']}")
            self.assertEqual(record.timeline["verification"]["checked_in"], ["PubMed"])
            self.assertEqual(record.status, "DRAFT")
            self.assertTrue(record.ai_assisted)

    def test_papers_read_only_as_a_title_say_so(self):
        for number in (211, 212, 231, 253):
            notes = self.record(number).timeline["verification"]["unverified"]
            self.assertTrue(any("no abstract" in note for note in notes), number)

    def test_a_guideline_whose_content_was_not_read_says_so(self):
        notes = self.record(269).timeline["verification"]["unverified"]
        self.assertTrue(any("full text was not read" in note for note in notes))

    def test_figures_match_their_sources(self):
        for number, figures in {
            214: ("70", "27 (39%)", "35 (50%)", "seven deaths"), 215: ("24", "15 of the 18"),
            216: ("360", "4%", "28%", "91%", "67 of the 427"), 217: ("six (67%)", "three (33%)"),
            218: ("236", "12 of 13", "92%", "100%"), 219: ("81", "12 had false-positive", "11 had subtle"),
            221: ("163", "156", "96%", "30"), 223: ("85", "82 (96%)"),
            225: ("744", "259", "8% versus 21%", "3.5% versus 1.4%", "25.3%"),
            226: ("17 studies", "2,257", "94%", "89 to 97", "97 to 100"), 227: ("101", "7 of 8", "6 of 15", "23 of 34"),
            228: ("384", "900", "93%", "96%", "97%", "98%"),
            232: ("64",), 233: ("760 to 1600 g",), 234: ("48", "32 of 38 (85%)"), 235: ("12 infants", "five", "232"),
            237: ("926", "51 (5.5%)", "6 to 10 times"), 238: ("100%", "40%"),
            239: ("117", "19 of 55 (34.5%)", "22 of 62 (35.5%)"), 240: ("40", "22"),
            241: ("43", "86", "1.69", "1.40 to 2.03"), 242: ("1,310", "61 (9%)", "66 (10%)", "0.93"),
            243: ("462", "0.27 to 0.48", "0.91 to 0.99"), 244: ("2,261", "0.53", "0.37 to 0.76"),
            245: ("69%", "70%", "85%", "0.81", "0.64 to 1.04"), 246: ("80.7 and 81.1", "4.2%", "9.0%"),
            252: ("46", "20"), 254: ("30",), 255: ("29", "0.83 to 0.92"), 256: ("273", "27 to 42 weeks"),
            257: ("202", "68 (34%)", "39", "15"), 258: ("4 of 30 (13.3%)", "14 of 30 (46.7%)"), 259: ("460", "39%", "64", "70%"),
            260: ("9% versus 13%", "24% versus 50%", "47% versus 46%"), 261: ("30 weeks", "7 and 14 days"), 262: ("164", "32%"),
            263: ("35", "25 (71%)", "70"), 264: ("21 of 39 (54%)", "27 of 38 (71%)", "31% versus 59%"), 266: ("480",),
            267: ("126", "30%", "37%", "0.45", "35%", "51%", "0.24"), 268: ("474", "8%", "3%", "22% versus 6%"),
        }.items():
            for figure in figures:
                self.assertIn(figure, self.record(number).timeline["what_changed"]["en"], number)

    def test_both_languages_carry_the_same_figures(self):
        def figures(text):
            return sorted(re.sub(r"[.,]", "", n).lstrip("0") for n in re.findall(r"\d[\d.,]*\d|\d", text))
        for record in self.own:
            both = record.timeline.get("what_changed") or record.timeline["statement"]
            self.assertEqual(figures(both["en"]), figures(both["vi"]), record.id)
            note = record.timeline.get("status_note")
            if note:
                self.assertEqual(figures(note["en"]), figures(note["vi"]), record.id)

    def test_statuses(self):
        other = {r.id[-4:]: r.timeline["milestone_status"] for r in self.milestones
                 if r.timeline["milestone_status"] != "current"}
        self.assertEqual(other, {"0234": "replaced", "0251": "historical", "0254": "historical", "0258": "historical"})
        self.assertEqual(self.record(234).timeline["replaced_by"], ["SANA-HIS-D02-0236"])

    def test_current_status_is_explained(self):
        """A record marked current either names a recent source for it or says none was found."""
        for record in self.milestones:
            if record.timeline["milestone_status"] == "current":
                named = any(n.startswith("Not replaced in this timeline. Later source checked: ") and "PMID" in n for n in record.limitations)
                caveat = any("none of the sources read for this timeline confirms it" in n
                             for n in record.timeline["verification"]["unverified"])
                self.assertNotEqual(named, caveat, record.id)

    def test_samples_with_adults_or_unknown_ages_carry_a_caveat(self):
        for number in (213, 221, 226):
            self.assertEqual(self.record(number).evidence_population, "mixed", number)
        for number in (211, 212):
            self.assertEqual(self.record(number).evidence_population, "not_assessed", number)
        for record in self.own:
            if record.evidence_population != "pediatric":
                self.assertTrue(record.pediatric_appraisal, record.id)

    def test_batches_one_to_three_are_fully_translated_as_unreviewed_drafts(self):
        for disease in TRANSLATED:
            view = build_view(load_bundle(disease=disease), "specialist")
            self.assertEqual(view["translation"]["untranslated"], 0, disease)

    def test_no_dose_is_quoted(self):
        for record in self.own:
            self.assertIsNone(re.search(r"\d\s*(mg|mcg|µg|ml|UI|IU)\b", json.dumps(record.to_dict(), ensure_ascii=False)),
                              record.id)

    def test_published_corrections_are_noted(self):
        for number, mark in {213: "38:558", 239: "355:856"}.items():
            notes = self.record(number).timeline["verification"]["unverified"]
            self.assertTrue(any(mark in note for note in notes), number)

    def test_trends_rest_on_reviews_or_guidelines(self):
        for record in self.own:
            if record.record_type == "TREND_NOTE":
                self.assertTrue(all(s["publication_type"] in {"review", "guideline", "consensus_statement"} for s in record.sources), record.id)
                self.assertRegex(record.timeline["statement"]["en"], r"review|meta-analys")

    def test_cli_and_markdown_show_the_draft_banner(self):
        for disease, expected in BATCH.items():
            code, out, _ = run_cli("timeline", "--disease", disease)
            self.assertEqual(code, 0)
            self.assertEqual(len(json.loads(out)["milestones"]), expected[2])
            for lang in ("en", "vi"):
                markdown = render_markdown(build_view(self.bundles[disease], "specialist"), lang)
                self.assertIn(self.bundles[disease].raw["title"][lang], markdown)
                self.assertIn("DRAFT", markdown)

    def test_list_marks_the_batch(self):
        text = TOP100.read_text(encoding="utf-8")
        for disease in BATCH:
            self.assertIn(f"batch 3 / đợt 3: `{disease}`", text)


if __name__ == "__main__":
    unittest.main()
