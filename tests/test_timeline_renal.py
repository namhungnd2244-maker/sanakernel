import json
import re
import unittest

from sana_kernel.models import KnowledgeRecord
from sana_kernel.timeline import MAX_KEY_MILESTONES, PILOT, PILOT_DIR, build_view, load_bundle, packaged_diseases, render_markdown

from test_timeline import PUBMED_PRINT_DATES, run_cli
from test_timeline_retroperitoneal import content

DISEASE = "peds-renal-tumour"

# Print-issue dates as PubMed gave them on 2026-12-26, for this timeline's own milestones.
RENAL_PRINT_DATES = {
    "184912": "1976-08", "184913": "1976-08", "206343": "1978-05", "1309213": "1992-01",
    "9672980": "1998", "10348287": "1999-06", "11208843": "2001-01", "16129848": "2005-10",
    "22422736": "2012-10", "26164096": "2015-09", "28795993": "2017-09", "28674120": "2017-07",
    "29659330": "2018-06", "25135711": "2015-02", "10632483": "2000-01", "16234525": "2005-10",
    "18278810": "2008-04", "36349564": "2023-05", "6321673": "1983-10", "2156243": "1990",
    "29089605": "2017-12", "34134020": "2021-08", "39320341": "2024-12",
}
ADVICE = re.compile(r"\b(is enough|can be|should|must|recommended)\b|, not ", re.IGNORECASE)
OWN_IDS = {f"SANA-HIS-D02-{n:04d}" for n in (*range(46, 68),)}
NORTH_AMERICAN = {"SANA-HIS-D02-0046", "SANA-HIS-D02-0048", "SANA-HIS-D02-0053", "SANA-HIS-D02-0056", "SANA-HIS-D02-0058"}
EUROPEAN = {"SANA-HIS-D02-0047", "SANA-HIS-D02-0063", "SANA-HIS-D02-0067", "SANA-HIS-D02-0052", "SANA-HIS-D02-0055"}


class RenalTimelineTests(unittest.TestCase):
    def setUp(self):
        self.bundle = load_bundle(disease=DISEASE)
        self.by_id = {r.id: r for r in self.bundle.records}

    def test_timeline_is_packaged(self):
        self.assertIn(DISEASE, packaged_diseases())
        self.assertTrue((PILOT_DIR / f"{DISEASE}.json").is_file())

    def test_counts_and_tumour_types(self):
        self.assertEqual(len(self.bundle.milestones), 27)
        self.assertEqual(len(self.bundle.trends), 2)
        self.assertEqual(self.bundle.entities, ["other renal", "wilms"])
        self.assertEqual({r.id for r in self.bundle.milestones} - set(self.bundle.imported), OWN_IDS)

    def test_wilms_is_the_focus(self):
        wilms = [r for r in self.bundle.milestones if r.timeline["entity"] == "wilms"]
        other = [r for r in self.bundle.milestones if r.timeline["entity"] == "other renal"]
        self.assertGreater(len(wilms), 3 * len(other))

    def test_both_cooperative_traditions_are_told(self):
        for rid in NORTH_AMERICAN | EUROPEAN:
            self.assertIn(rid, self.by_id)
        key = {m["id"] for m in build_view(self.bundle, "resident")["milestones"]}
        self.assertIn("SANA-HIS-D02-0046", key)  # NWTS-1, immediate nephrectomy
        self.assertIn("SANA-HIS-D02-0063", key)  # SIOP, chemotherapy before surgery
        scope = self.bundle.raw["scope"]["en"]
        self.assertIn("without choosing between them", scope)
        topics = " ".join(g["topic"]["en"] for g in self.bundle.raw["current_practice"])
        self.assertIn("SIOP-RTSG", topics)
        self.assertIn("COG", topics)

    def test_resident_view_holds_ten_key_milestones(self):
        view = build_view(self.bundle, "resident")
        dates = [m["event_date"] for m in view["milestones"]]
        self.assertEqual(len(dates), 10)
        self.assertEqual(dates, sorted(dates))

    def test_each_tumour_type_view_stays_short(self):
        sizes = {e: len(build_view(self.bundle, "resident", entity=e)["milestones"]) for e in self.bundle.entities}
        self.assertEqual(sizes, {"other renal": 6, "wilms": 7})
        self.assertTrue(all(n <= MAX_KEY_MILESTONES for n in sizes.values()))

    def test_imaging_runs_through_the_timeline(self):
        imaging = {r.id for r in self.bundle.milestones if r.timeline["imaging_thread"]}
        for rid in ("SANA-HIS-D02-0049", "SANA-HIS-D02-0050", "SANA-HIS-D02-0051", "SANA-HIS-D02-0054",
                    "SANA-HIS-D02-0057", "SANA-HIS-D02-0059"):
            self.assertIn(rid, imaging)

    def test_milestone_dates_follow_pubmed_print_dates(self):
        dates = {**PUBMED_PRINT_DATES, **RENAL_PRINT_DATES}
        for record in self.bundle.milestones:
            t = record.timeline
            earliest = min(dates[s["pmid"]] for s in record.sources)
            self.assertEqual(t["event_date"], earliest[:len(t["event_date"])], record.id)

    def test_every_source_is_citable_and_every_record_a_draft(self):
        for record in self.bundle.records:
            for source in record.sources:
                self.assertEqual(source["id"], f"PMID-{source['pmid']}")
            self.assertEqual(record.timeline["verification"]["checked_in"], ["PubMed"])
            self.assertEqual(record.status, "DRAFT")
            self.assertTrue(record.ai_assisted)

    def test_figures_match_their_sources(self):
        text = lambda rid: self.by_id[rid].timeline["what_changed"]["en"]
        self.assertIn("3 of 73 versus 20 of 64", text("SANA-HIS-D02-0047"))
        self.assertIn("57.1%", text("SANA-HIS-D02-0048"))
        self.assertIn("every 3 months", text("SANA-HIS-D02-0057"))
        self.assertIn("88.2% versus 92.6%", text("SANA-HIS-D02-0055"))
        self.assertIn("82.1%", text("SANA-HIS-D02-0056"))

    def test_published_correction_is_cited(self):
        source = self.by_id["SANA-HIS-D02-0056"].sources[0]
        self.assertEqual(source["correction"]["pmid"], "29401136")
        markdown = render_markdown(build_view(self.bundle, "specialist", entity="wilms"), "en")
        self.assertIn("correction: PMID 29401136", markdown)

    def test_aren0533_erratum_is_cited_and_marked_unread(self):
        record = self.by_id["SANA-HIS-D02-0058"]
        correction = record.sources[0]["correction"]
        self.assertEqual((correction["pmid"], correction["doi"]), ("42912888", "10.1200/JCO-26-02522"))
        self.assertTrue(any("42912888" in note for note in record.timeline["verification"]["unverified"]))

    def test_titles_report_findings_and_do_not_advise(self):
        for disease in packaged_diseases():
            for record in load_bundle(disease=disease).records:
                self.assertIsNone(ADVICE.search(record.title), f"{disease} {record.id}: {record.title}")
        titles = {rid: self.by_id[rid].title for rid in ("SANA-HIS-D02-0052", "SANA-HIS-D02-0054",
                                                          "SANA-HIS-D02-0055", "SANA-HIS-D02-0058")}
        for rid, prefix in (("SANA-HIS-D02-0052", "SIOP-9:"), ("SANA-HIS-D02-0054", "NWTS-4/5:"),
                            ("SANA-HIS-D02-0055", "SIOP WT 2001:"), ("SANA-HIS-D02-0058", "AREN0533:")):
            self.assertTrue(titles[rid].startswith(prefix), titles[rid])
        hedged = self.by_id["SANA-HIS-D02-0054"].timeline["what_changed"]
        self.assertIn("may gain", hedged["en"])
        self.assertIn("có thể", hedged["vi"])

    def test_resident_imaging_view_names_both_groups(self):
        staging = self.by_id["SANA-HIS-D02-0059"]
        self.assertIn("SIOP-RTSG prefers MRI", staging.timeline["what_changed"]["en"])
        self.assertIn("36349564", [s["pmid"] for s in staging.sources])
        self.assertIn("52.9%", staging.timeline["what_changed"]["en"])

    def test_nwts5_cohort_is_described_with_all_its_histologies(self):
        self.assertIn("clear cell sarcoma or rhabdoid tumour", self.by_id["SANA-HIS-D02-0053"].timeline["what_changed"]["en"])

    def test_shaky_points_are_marked_unverified(self):
        self.assertTrue(self.by_id["SANA-HIS-D02-0047"].timeline["verification"]["unverified"])
        self.assertTrue(any("review" in n for n in self.by_id["SANA-HIS-D02-0057"].timeline["verification"]["unverified"]))
        self.assertEqual(self.by_id["SANA-HIS-D02-0050"].timeline["date_precision"], "year")

    def test_trends_are_review_findings(self):
        for record in self.bundle.trends:
            self.assertTrue(all(s["publication_type"] == "review" for s in record.sources), record.id)
            self.assertIn("review", record.timeline["statement"]["en"])
            self.assertIn("tổng quan", record.timeline["statement"]["vi"])

    def test_shared_imaging_records_come_from_the_mediastinal_timeline(self):
        self.assertEqual(set(self.bundle.imported.values()), {"peds-mediastinal-tumour"})
        source = {r["id"]: r for r in json.loads(PILOT.read_text(encoding="utf-8"))["records"]}
        for rid in self.bundle.imported:
            mine = content(self.by_id[rid])
            original = content(KnowledgeRecord.from_dict(source[rid]))
            self.assertEqual(mine["timeline"].pop("entity"), "all renal")
            original["timeline"].pop("entity")
            self.assertEqual(mine, original, rid)

    def test_cli_shows_the_renal_timeline(self):
        code, out, _ = run_cli("timeline", "--disease", DISEASE, "--entity", "wilms")
        self.assertEqual(code, 0)
        self.assertEqual(len(json.loads(out)["milestones"]), 7)
        code, out, _ = run_cli("timeline", "--disease", DISEASE, "--view", "specialist",
                               "--format", "markdown", "--lang", "vi")
        self.assertEqual(code, 0)
        self.assertIn("U thận trẻ em (u Wilms)", out)


if __name__ == "__main__":
    unittest.main()
