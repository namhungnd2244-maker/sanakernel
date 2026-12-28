import json
from pathlib import Path
import re
import unittest

from sana_kernel.timeline import MAX_KEY_MILESTONES, build_view, load_bundle, packaged_diseases, render_markdown

from test_timeline import run_cli

TOP100 = Path(__file__).resolve().parents[1] / "docs" / "timeline" / "top-100.md"

# disease_id: (milestones, trends, key milestones, first and last record number)
BATCH = {
    "peds-intussusception": (12, 3, 7, 101, 112),
    "peds-pyloric-stenosis": (9, 3, 7, 113, 121),
    "peds-hip-dysplasia": (12, 2, 7, 122, 133),
}

# Print-issue dates as PubMed gave them on 2026-12-26, for the milestones' sources.
PRINT_DATES = {
    "17859248": "1948-11", "410843": "1977-10", "3903639": "1985", "3794988": "1986-12",
    "3054041": "1988-09", "1509059": "1992-09", "8327705": "1993-08", "10052810": "1999-02",
    "11207352": "2001-02-22", "17180657": "2007-02", "24238857": "2014-02", "28827051": "2018-08",
    "854046": "1977-05-19", "6600332": "1983-02", "3517794": "1986", "1838119": "1991-10",
    "7972822": "1994-12", "8856585": "1996-08", "10609814": "1999-12", "19155060": "2009-01-31",
    "30281099": "2019-01-15", "13531504": "1957", "1499225": "1992-08", "14080075": "1963-09",
    "954324": "1976-09", "7458597": "1980", "6726860": "1984-03", "2914985": "1989-01",
    "10742345": "2000-04", "8008537": "1994-07", "12211684": "2002-08", "12504396": "2002-12",
    "20026501": "2010-01", "27940740": "2016-12", "31195424": "2019-08",
}


class TopHundredBatchOneTests(unittest.TestCase):
    def setUp(self):
        self.bundles = {d: load_bundle(disease=d) for d in BATCH}
        self.by_id = {r.id: r for b in self.bundles.values() for r in b.records}

    def text(self, number, lang="en"):
        return self.by_id[f"SANA-HIS-D02-{number:04d}"].timeline["what_changed"][lang]

    def test_counts_and_record_numbers(self):
        for disease, (milestones, trends, key, first, last) in BATCH.items():
            bundle = self.bundles[disease]
            self.assertIn(disease, packaged_diseases())
            self.assertEqual((len(bundle.milestones), len(bundle.trends)), (milestones, trends), disease)
            self.assertEqual({r.id for r in bundle.milestones},
                             {f"SANA-HIS-D02-{n:04d}" for n in range(first, last + 1)})
            view = build_view(bundle, "resident")["milestones"]
            self.assertEqual(len(view), key)
            self.assertLessEqual(len(view), MAX_KEY_MILESTONES)

    def test_record_ids_are_used_by_one_timeline_only(self):
        owner = {}
        for disease in packaged_diseases():
            bundle = load_bundle(disease=disease)
            for record in bundle.records:
                if record.id not in bundle.imported:
                    self.assertNotIn(record.id, owner, f"{disease} and {owner.get(record.id)}")
                    owner[record.id] = disease

    def test_milestone_dates_follow_pubmed_print_dates(self):
        for bundle in self.bundles.values():
            for record in bundle.milestones:
                earliest = min(PRINT_DATES[s["pmid"]] for s in record.sources)
                date = record.timeline["event_date"]
                self.assertEqual(date, earliest[:len(date)], record.id)

    def test_every_source_is_citable_and_every_record_a_draft(self):
        for record in self.by_id.values():
            for source in record.sources:
                self.assertEqual(source["id"], f"PMID-{source['pmid']}")
            self.assertEqual(record.timeline["verification"]["checked_in"], ["PubMed"])
            self.assertEqual(record.status, "DRAFT")
            self.assertTrue(record.ai_assisted)

    def test_papers_read_only_as_a_title_say_so(self):
        for number in (101, 113, 122, 123, 127):
            notes = self.by_id[f"SANA-HIS-D02-{number:04d}"].timeline["verification"]["unverified"]
            self.assertTrue(any("no abstract" in note for note in notes), number)

    def test_figures_match_their_sources(self):
        for number, figures in {
            104: ("6,396",), 105: ("377", "95.5%"), 106: ("83", "100%", "88%"), 107: ("19 of 25", "17 of 27", "P = .31"),
            108: ("45 of 50", "35 of 50", "32 of 47"), 109: ("429", "1,763", "21.7", "4,670 to 9,474"),
            110: ("640", "97.5%", "466 of 478", "106 of 107"), 111: ("869", "296 per 100,000", "97%"),
            112: ("96.77%", "83.87%", "p=0.015"), 114: ("169", "86 of 93"), 115: ("112", "88"), 117: ("152",),
            119: ("about 200", "6.8"), 120: ("180", "18.5", "23.9"), 121: ("3,822", "30%"),
            128: ("11,925", "3.4%", "0.3, 0.7 and 1.3", "P = .11"), 129: ("15,529", "0.13", "0.65", "p = 0.22"),
            130: ("629", "0.78", "21 children in each group"), 131: ("128", "24.2", "47%"),
        }.items():
            for figure in figures:
                self.assertIn(figure, self.text(number), number)

    def test_both_languages_carry_the_same_figures(self):
        def figures(text):
            return sorted(re.sub(r"[.,]", "", n).lstrip("0") for n in re.findall(r"\d[\d.,]*\d|\d", text))
        for record in self.by_id.values():
            both = record.timeline.get("what_changed") or record.timeline["statement"]
            english, vietnamese = figures(both["en"]), figures(both["vi"])
            self.assertEqual(english, vietnamese, record.id)

    def test_current_status_is_explained(self):
        """A record marked current either names a recent source for it or says none was found."""
        for bundle in self.bundles.values():
            for record in bundle.milestones:
                self.assertEqual(record.timeline["milestone_status"], "current")
                named = any(n.startswith("Not replaced in this timeline. Later source checked: ") and "PMID" in n for n in record.limitations)
                caveat = any("no current guideline was found" in n for n in record.timeline["verification"]["unverified"])
                self.assertNotEqual(named, caveat, record.id)

    def test_no_text_gives_advice(self):
        advice = re.compile(r"\b(should|must|always|is recommended|are recommended|we recommend)\b|\bnên (?!khác)|khuyến cáo|bắt buộc", re.I)
        for record in self.by_id.values():
            both = record.timeline.get("what_changed") or record.timeline["statement"]
            for text in (record.title, record.summary, both["en"], both["vi"]):
                self.assertIsNone(advice.search(text), f"{record.id}: {text}")

    def test_batch_shares_no_records(self):
        self.assertTrue(all(not b.imported for b in self.bundles.values()))

    def test_no_dose_is_quoted(self):
        for record in self.by_id.values():
            self.assertIsNone(re.search(r"\d\s*(mg|mcg|µg|ml|UI|IU)\b", json.dumps(record.to_dict(), ensure_ascii=False)),
                              record.id)

    def test_adult_case_carries_a_caveat(self):
        record = self.by_id["SANA-HIS-D02-0102"]
        self.assertEqual(record.evidence_population, "adult")
        self.assertIn("older adult", record.pediatric_appraisal)

    def test_published_corrections_are_noted(self):
        self.assertEqual(self.by_id["SANA-HIS-D02-0109"].sources[0]["correction"]["pmid"], "11357164")
        notes = self.by_id["SANA-HIS-D02-0119"].timeline["verification"]["unverified"]
        self.assertTrue(any("355(9205):758" in note for note in notes))

    def test_both_sides_of_hip_screening_are_told(self):
        bundle = self.bundles["peds-hip-dysplasia"]
        self.assertIn("without choosing between them", bundle.raw["scope"]["en"])
        trend = self.by_id["SANA-TRN-D02-0107"]
        self.assertEqual({s["pmid"] for s in trend.sources}, {"35980635", "36074166", "39699106"})

    def test_trends_are_review_findings(self):
        for bundle in self.bundles.values():
            for record in bundle.trends:
                self.assertTrue(all(s["publication_type"] == "review" for s in record.sources), record.id)
                self.assertRegex(record.timeline["statement"]["en"], r"review|meta-analysis")
                self.assertRegex(record.timeline["statement"]["vi"], r"tổng quan|phân tích gộp")

    def test_cli_and_markdown_show_the_draft_banner(self):
        for disease in BATCH:
            code, out, _ = run_cli("timeline", "--disease", disease)
            self.assertEqual(code, 0)
            self.assertEqual(len(json.loads(out)["milestones"]), 7)
            markdown = render_markdown(build_view(self.bundles[disease], "specialist"), "vi")
            self.assertIn(self.bundles[disease].raw["title"]["vi"], markdown)
            self.assertIn("DRAFT", markdown)

    def test_list_holds_one_hundred_diseases(self):
        rows = re.findall(r"^\| (\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|", TOP100.read_text(encoding="utf-8"), re.M)
        self.assertEqual([int(r[0]) for r in rows], list(range(1, 101)))
        self.assertEqual(len({r[1] for r in rows}), 100)
        text = TOP100.read_text(encoding="utf-8")
        self.assertIn(f"**{sum(r[3] == 'J' for r in rows)} are marked J", text)
        self.assertIn("not a ranking", text)
        for disease in BATCH:
            self.assertIn(f"`{disease}`", text)


class Batch1ReviewFollowUpTests(unittest.TestCase):
    """Findings of the independent review of PR #26 (REVIEW_PR26_3f0b9be.md)."""

    def setUp(self):
        self.by_id = {r.id: r for d in BATCH for r in load_bundle(disease=d).records}

    def test_atropine_trend_names_surgery_as_the_standard(self):
        trend = self.by_id["SANA-TRN-D02-0106"]
        statement = trend.timeline["statement"]
        self.assertIn("pyloromyotomy is universally considered the treatment", statement["en"])
        self.assertIn("điều trị chuẩn", statement["vi"])
        self.assertIn("pyloromyotomy", trend.title)
        self.assertTrue(any("41283384" in note for note in trend.limitations))

    def test_barium_milestone_points_to_the_later_methods(self):
        notes = self.by_id["SANA-HIS-D02-0101"].limitations
        self.assertTrue(any("air and to saline" in note and "10052810" in note for note in notes))

    def test_air_liquid_trend_keeps_the_cochrane_direction(self):
        statement = self.by_id["SANA-TRN-D02-0103"].timeline["statement"]
        self.assertIn("risk ratio 1.28", statement["en"])
        self.assertIn("1,28", statement["vi"])


if __name__ == "__main__":
    unittest.main()
