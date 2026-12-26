"""Duet batch A of the top-100 disease timelines: Hirschsprung disease, biliary atresia,
choledochal cyst and oesophageal atresia (record IDs SANA-HIS-D02-1001 to 1060, SANA-TRN-D02-0501 to 0515)."""
import json
import re
import unittest

from sana_kernel.timeline import (MAX_KEY_MILESTONES, STANDING_LIMITATION, build_view, load_bundle,
                                  packaged_diseases, render_markdown)

from test_timeline import run_cli

# disease_id: (milestones, trends, key milestones, first and last record number)
BATCH = {
    "peds-hirschsprung": (13, 2, 7, 1001, 1013),
    "peds-biliary-atresia": (8, 2, 7, 1021, 1028),
    "peds-choledochal-cyst": (10, 2, 7, 1041, 1050),
    "peds-oesophageal-atresia": (8, 2, 6, 1051, 1058),
}

# Print-issue dates as PubMed gave them on 2026-12-26, for the milestones' sources.
PRINT_DATES = {
    "480094": "1979-06", "889044": "1977-08", "926469": "1977-09", "1123698": "1975-04", "3739995": "1986-09",
    "5013118": "1972-02", "5803818": "1969-08", "5803819": "1969-08", "7472924": "1995-07", "8014760": "1994-02",
    "8078005": "1994-06", "8114938": "1994-01-27", "8114939": "1994-01-27", "8546511": "1995-12", "8845978": "1995-10",
    "9290267": "1997-08", "9396524": "1997-11", "9549842": "1998-02", "9722005": "1998-08", "11479866": "2001-08",
    "12695863": "2003-05", "13625059": "1959-01", "13818513": "1960-02", "14005235": "1962-04-21", "14598133": "2003",
    "16135928": "2005-09", "16585309": "2006-04", "16707970": "2006-05", "17858517": "1944-10", "18306391": "2008-04",
    "18872852": "1948-08", "18903381": "1948-01", "24440126": "2014-06", "24794368": "2014-05-07", "27010179": "2016-05",
    "27579697": "2016-11", "32052081": "2020-05", "32098631": "2020-02-25", "32207797": "2020-03-24", "32668485": "2021-06",
    "36180266": "2023-08",
}

NOT_CONFIRMED = "no current guideline or review was checked to confirm it as today's practice"


class DuetBatchATests(unittest.TestCase):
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

    def test_record_ids_stay_in_the_reserved_ranges(self):
        for record in self.by_id.values():
            number = int(record.id[-4:])
            if record.record_type == "HISTORY_MILESTONE":
                self.assertTrue(1001 <= number <= 1060, record.id)
            else:
                self.assertTrue(501 <= number <= 515, record.id)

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
                self.assertEqual(record.timeline["event_date"], earliest, record.id)

    def test_every_source_is_citable_and_every_record_a_draft(self):
        for record in self.by_id.values():
            for source in record.sources:
                self.assertEqual(source["id"], f"PMID-{source['pmid']}")
            self.assertEqual(record.timeline["verification"]["checked_in"], ["PubMed"])
            self.assertEqual(record.status, "DRAFT")
            self.assertTrue(record.ai_assisted)
            self.assertEqual(record.certainty, "not_assessed")

    def test_milestones_carry_the_standing_reminder(self):
        for bundle in self.bundles.values():
            for record in bundle.milestones:
                self.assertEqual(record.limitations[0], STANDING_LIMITATION, record.id)

    def test_papers_read_only_as_a_title_say_so(self):
        for number in (1001, 1002, 1003, 1004, 1005, 1041, 1051, 1052):
            notes = self.by_id[f"SANA-HIS-D02-{number:04d}"].timeline["verification"]["unverified"]
            self.assertTrue(any("no abstract" in note for note in notes), number)

    def test_figures_match_their_sources(self):
        for number, figures in {
            1006: ("58", "80%", "29%"), 1007: ("six", "27"), 1008: ("12", "3 days to 6 years", "4 days"),
            1009: ("five", "6 to 15 months"), 1010: ("24", "93%", "98%", "993", "91%", "94%", "70%", "83%", "425"),
            1011: ("36", "30.8%", "100%", "50%"), 1012: ("92", "50", "96%", "71.4%", "86%", "90.5%", "78%", "83.3%"),
            1013: ("180", "65.1%"), 1021: ("14", "2 years", "3"), 1022: ("73", "17 of 20", "43", "85%", "100%", "96%", "35%", "90%"),
            1023: ("217", "1.9 cm", "30 of 31", "24 of 31"), 1024: ("78,184", "65.2%", "26", "29", "89.7%", "99.9%", "28.6%"),
            1025: ("72.5%", "97.1%", "60%", "74.3%", "59.5%", "44 of 74", "37.0%"),
            1026: ("140", "58.6%", "48.6%", "P = .43", "58.7%", "59.4%"),
            1027: ("23", "0.85", "0.92", "0.74", "0.97", "0.95", "0.89"),
            1028: ("124,385", "7", "100%", "99.9%", "5.9%", "56", "36"),
            1041: ("94",), 1042: ("37",), 1043: ("51", "46", "10"), 1044: ("25",), 1045: ("5", "7", "8 of 12", "7 of 9"),
            1046: ("6-year-old",), 1047: ("78", "76%", "4 (6%)", "10"), 1048: ("31", "13", "8"), 1049: ("3", "2", "1"),
            1052: ("218",), 1053: ("357", "97%", "1,500 g", "59%", "22%"),
            1055: ("104", "12 (11.5%)", "33 (31.7%)", "5 (4.8%)"), 1056: ("50%",), 1057: ("36",),
            1058: ("56 of 97", "58%", "19", "20%"),
        }.items():
            for figure in figures:
                self.assertIn(figure, self.text(number), number)

    def test_trend_figures_match_their_sources(self):
        for number, figures in {
            501: ("33", "9", "ten"), 502: ("62", "4,781"), 503: ("49.6%", "70.3%"), 504: ("14", "774", "850", "85%", "82%"),
            505: ("18", "2,904", "36", "10.7%", "3.97"), 506: ("14", "1,767"),
            507: ("18 of 25", "72%", "7 (28%)", "82%"), 508: ("4", "283", "3.1%", "16%", "0%", "41.5%"),
        }.items():
            statement = self.by_id[f"SANA-TRN-D02-{number:04d}"].timeline["statement"]["en"]
            for figure in figures:
                self.assertIn(figure, statement, number)

    def test_both_languages_carry_the_same_figures(self):
        def figures(text):
            return sorted(re.sub(r"[.,]", "", n).lstrip("0") for n in re.findall(r"\d[\d.,]*\d|\d", text))
        for record in self.by_id.values():
            both = record.timeline.get("what_changed") or record.timeline["statement"]
            self.assertEqual(figures(both["en"]), figures(both["vi"]), record.id)

    def test_current_status_is_explained(self):
        """A milestone not replaced here either names a later source for it or says none was checked."""
        for bundle in self.bundles.values():
            for record in bundle.milestones:
                if record.timeline["milestone_status"] != "current":
                    continue
                named = any("PMID" in n and n.endswith("read as an abstract).") for n in record.limitations[1:])
                caveat = any(NOT_CONFIRMED in n for n in record.timeline["verification"]["unverified"])
                self.assertNotEqual(named, caveat, record.id)

    def test_waterston_groups_are_a_historical_step(self):
        record = self.by_id["SANA-HIS-D02-1052"]
        self.assertEqual(record.timeline["milestone_status"], "historical")
        self.assertIn("8078005", record.timeline["status_note"]["en"])

    def test_no_text_gives_advice(self):
        advice = re.compile(r"\b(should|must|always|is recommended|are recommended|we recommend)\b|\bnên (?!khác)|bắt buộc", re.I)
        for record in self.by_id.values():
            both = record.timeline.get("what_changed") or record.timeline["statement"]
            for text in (record.title, record.summary, both["en"], both["vi"]):
                self.assertIsNone(advice.search(text), f"{record.id}: {text}")

    def test_no_priority_claim_is_made(self):
        for record in self.by_id.values():
            self.assertNotIn("priority_claim_source_id", record.timeline, record.id)

    def test_no_dose_is_quoted(self):
        for record in self.by_id.values():
            self.assertIsNone(re.search(r"\d\s*(mg|mcg|µg|ml|UI|IU)\b", json.dumps(record.to_dict(), ensure_ascii=False)),
                              record.id)

    def test_adult_or_mixed_evidence_carries_an_appraisal(self):
        for record in self.by_id.values():
            if record.evidence_population in ("adult", "mixed", "not_assessed"):
                self.assertTrue(record.pediatric_appraisal and record.pediatric_appraisal.startswith("Draft appraisal"),
                                record.id)

    def test_published_corrections_are_noted(self):
        trend = self.by_id["SANA-TRN-D02-0502"]
        self.assertEqual(trend.sources[0]["correction"]["pmid"], "43099464")
        self.assertTrue(any("43099464" in n for n in trend.timeline["verification"]["unverified"]))

    def test_trends_rest_on_reviews_guidelines_or_consensus(self):
        for bundle in self.bundles.values():
            for record in bundle.trends:
                self.assertTrue(all(s["publication_type"] in ("review", "guideline", "consensus_statement")
                                    for s in record.sources), record.id)
                self.assertRegex(record.timeline["statement"]["en"], r"review|meta-analysis|guideline|consensus")
                self.assertRegex(record.timeline["statement"]["vi"], r"(?i)tổng quan|phân tích gộp|hướng dẫn|đồng thuận")

    def test_batch_shares_no_records(self):
        self.assertTrue(all(not b.imported for b in self.bundles.values()))

    def test_cli_and_markdown_show_the_draft_banner(self):
        for disease, (_, _, key, _, _) in BATCH.items():
            code, out, _ = run_cli("timeline", "--disease", disease)
            self.assertEqual(code, 0)
            self.assertEqual(len(json.loads(out)["milestones"]), key)
            markdown = render_markdown(build_view(self.bundles[disease], "specialist"), "vi")
            self.assertIn(self.bundles[disease].raw["title"]["vi"], markdown)
            self.assertIn("DRAFT", markdown)


if __name__ == "__main__":
    unittest.main()
