import json
from pathlib import Path
import re
import unittest

from sana_kernel.timeline import MAX_KEY_MILESTONES, build_view, load_bundle, packaged_diseases, render_markdown

from test_timeline import run_cli

TOP100 = Path(__file__).resolve().parents[1] / "docs" / "timeline" / "top-100.md"

# disease_id: (own milestones, trends, key milestones, first and last record number)
BATCH = {
    "peds-pneumonia": (20, 2, 7, 141, 160),
    "peds-appendicitis": (16, 3, 6, 161, 176),
    "peds-uti-reflux": (20, 3, 7, 177, 196),
}

# Print-issue dates as PubMed gave them on 2026-12-26, for the milestones' sources.
PRINT_DATES = {
    "13714877": "1960-10", "5054263": "1972-08", "4852544": "1974-07", "202157": "1978-01",
    "6221925": "1983-03", "6334573": "1984", "6428669": "1984-07-07", "3975102": "1985",
    "3880909": "1985-02", "3725443": "1986", "2934762": "1986-02", "3963537": "1986-05",
    "3523415": "1986-07", "2888509": "1987-07-25", "3282253": "1988-05", "2846898": "1988-11",
    "2195594": "1990-08", "1433585": "1992-11", "8129430": "1994-02", "9130939": "1997-04-26",
    "9482294": "1998-02-07", "9885609": "1999-01", "10103321": "1999-04", "10493202": "1999-09-15",
    "11110362": "2000-11", "11978922": "2002-05", "12037754": "2002-06", "12529459": "2003-01-16",
    "15794968": "2005-03", "15976876": "2005-05", "16510640": "2006-03", "16906429": "2006-10",
    "16928974": "2006-10", "18386121": "2008-03", "20488494": "2010-07", "21324843": "2011-04",
    "21873693": "2011-09", "21880587": "2011-10", "21903691": "2011-10", "22677910": "2012-09",
    "23229753": "2013-02", "24442338": "2014-06", "24795142": "2014-06-19", "25444823": "2014-12-05",
    "25072441": "2015-01", "25714161": "2015-02-26", "26923626": "2016-07", "28223114": "2017-05",
    "28575359": "2017-06-15", "30154120": "2018-09", "32079719": "2020-03", "32295644": "2020-04-15",
    "32730561": "2020-08-11", "37702442": "2023-09-14", "38049531": "2024-01", "39826968": "2025-01-18",
    "41839546": "2026-03-16", "41839537": "2026-03-16", "42803578": "2026-10-01",
}


class TopHundredBatchTwoTests(unittest.TestCase):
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
        for number in (177, 178):
            notes = self.record(number).timeline["verification"]["unverified"]
            self.assertTrue(any("no abstract" in note for note in notes), number)

    def test_guidelines_whose_content_was_not_read_say_so(self):
        for number in (152, 160, 175, 196):
            notes = self.record(number).timeline["verification"]["unverified"]
            self.assertTrue(any("abstract" in note for note in notes), number)

    def test_figures_match_their_sources(self):
        for number, figures in {
            141: ("123", "107", "61"), 142: ("200", "40 or 50"), 143: ("just over 90%",),
            144: ("42,848", "21.1%", "4.6 to 34.9"), 145: ("522", "295", "1.08", "60.8% versus 52.2%"),
            146: ("Five of 13",), 147: ("254", "71% of the 137", "half of the 77"),
            148: ("333 of 8,189", "513 of 8,151", "37%", "7%"), 149: ("208", "8% to 61%", "43%", "13 of the 20"),
            150: ("48", "25 of the 38", "all 10"), 151: ("79", "60", "53"), 153: ("200", "86%", "89%"),
            154: ("39%", "12 to 58"), 155: ("2,222", "66%", "8%", "7%"), 156: ("191", "38.8%"),
            157: ("4,172", "78%", "0.50", "43.5%", "0.25"), 158: ("411", "98.8%"),
            159: ("86.6% to 80.4%", "30.4% to 18.6%", "7.8% to 5.9%"),
            162: ("25 of 28", "32"), 163: ("305",), 164: ("250", "91", "84", "78"), 165: ("70", "94%", "89%", "17 of the 35"),
            166: ("139", "73.1% of 108", "18.7% of 139"), 167: ("1,170", "0.92"),
            168: ("88% and 94% for ultrasound", "94% and 95% for CT"), 169: ("631", "98.6%", "90.6%", "333 (53%)"),
            170: ("208", "97.6%", "97.0%", "12 minutes"), 171: ("22 of 24", "62%"),
            172: ("96,786", "62.6%", "32.7%", "25%", "61%", "1.0%"), 174: ("1,068", "67.1%", "6.6 versus 10.9"),
            176: ("936", "153 of 452 (34%)", "28 of 394 (7%)", "26.7"),
            179: ("386", "13 of 20", "12 of the 13"), 180: ("13", "14 of 18"), 182: ("59", "81", "73 (90.1%)"),
            183: ("161", "104", "98%"), 184: ("22", "87%", "100%"), 185: ("132", "22% of medical and 31% of surgical", "15 medical and 5"),
            186: ("76", "86%", "59%", "37%", "62%"), 187: ("110", "208 of 226"), 189: ("309", "88%", "39% of the 302", "9.5% of the 275"),
            190: ("218",), 191: ("19%", "23%", "57%", "0.0002"), 193: ("1,010", "37 (3.66%)"),
            194: ("39 of 302", "72 of 305", "0.50", "11.9% and 10.2%"), 195: ("292", "21.2%", "35.6%", "0.55"),
        }.items():
            for figure in figures:
                self.assertIn(figure, self.record(number).timeline["what_changed"]["en"], number)

    def test_both_languages_carry_the_same_figures(self):
        def figures(text):
            return sorted(re.sub(r"[.,]", "", n).lstrip("0") for n in re.findall(r"\d[\d.,]*\d|\d", text))
        for record in self.own:
            both = record.timeline.get("what_changed") or record.timeline["statement"]
            english = both["en"].replace("in July 2010", "in 7 2010")  # Vietnamese names months by number
            self.assertEqual(figures(english), figures(both["vi"]), record.id)
            note = record.timeline.get("status_note")
            if note:
                self.assertEqual(figures(note["en"]), figures(note["vi"]), record.id)

    def test_statuses(self):
        other = {r.id[-4:]: r.timeline["milestone_status"] for r in self.milestones
                 if r.timeline["milestone_status"] != "current"}
        self.assertEqual(other, {"0143": "historical", "0166": "historical", "0171": "historical", "0179": "historical",
                                 "0188": "replaced", "0192": "replaced"})
        self.assertEqual(self.record(188).timeline["replaced_by"], ["SANA-HIS-D02-0192"])
        self.assertEqual(self.record(192).timeline["replaced_by"], ["SANA-HIS-D02-0196"])

    def test_current_status_is_explained(self):
        """A record marked current either names a recent source for it or says none was found."""
        for record in self.milestones:
            if record.timeline["milestone_status"] == "current":
                named = any(n.startswith("Not replaced in this timeline. Later source checked: ") and "PMID" in n for n in record.limitations)
                caveat = any("none of the sources read for this timeline confirms it" in n
                             for n in record.timeline["verification"]["unverified"])
                self.assertNotEqual(named, caveat, record.id)

    def test_samples_with_adults_or_unknown_ages_carry_a_caveat(self):
        for number in (153, 156, 162, 163, 164, 166, 168, 173, 187):
            self.assertEqual(self.record(number).evidence_population, "mixed", number)
        for number in (161, 177):
            self.assertEqual(self.record(number).evidence_population, "not_assessed", number)
        self.assertEqual(self.record(184).evidence_population, "not_applicable")
        for record in self.own:
            if record.evidence_population != "pediatric":
                self.assertTrue(record.pediatric_appraisal, record.id)

    def test_shared_ct_risk_record_keeps_its_own_text_and_a_local_caveat(self):
        bundle = self.bundles["peds-appendicitis"]
        self.assertEqual(set(bundle.imported), {"SANA-HIS-D02-0013"})
        markdown = render_markdown(build_view(bundle, "specialist"), "en")
        self.assertIn("for any reason, not for appendicitis", markdown)

    def test_no_dose_is_quoted(self):
        for record in self.own:
            self.assertIsNone(re.search(r"\d\s*(mg|mcg|µg|ml|UI|IU)\b", json.dumps(record.to_dict(), ensure_ascii=False)),
                              record.id)

    def test_published_corrections_are_noted(self):
        for number, mark in {144: "350:524", 148: "366:28", 176: "39922672", 188: "105:141"}.items():
            notes = self.record(number).timeline["verification"]["unverified"]
            self.assertTrue(any(mark in note for note in notes), number)

    def test_trends_rest_on_reviews_or_guidelines(self):
        for record in self.own:
            if record.record_type == "TREND_NOTE":
                self.assertTrue(all(s["publication_type"] in {"review", "guideline"} for s in record.sources), record.id)
                self.assertRegex(record.timeline["statement"]["en"], r"review|meta-analysis|criteria|guideline")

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
            self.assertIn(f"batch 2 / đợt 2: `{disease}`", text)


if __name__ == "__main__":
    unittest.main()
