import copy
import json
from pathlib import Path
import tempfile
import unittest

from sana_kernel.models import KnowledgeRecord, ValidationError
from sana_kernel.timeline import (MAX_KEY_MILESTONES, PILOT, PILOT_DIR, TimelineBundle, build_view, load_bundle,
                                  packaged_diseases, render_markdown)

from test_timeline import PUBMED_PRINT_DATES, run_cli

DISEASE = "peds-retroperitoneal-tumour"
RETRO = PILOT_DIR / f"{DISEASE}.json"

# Print-issue dates as PubMed gave them on 2026-12-26, for this timeline's own milestones.
RETRO_PRINT_DATES = {
    "6589432": "1984-08", "10421273": "1999-07", "10519894": "1999-10", "11932470": "2002-04",
    "11932471": "2002-04", "19047291": "2009-01", "22964741": "2012-10", "2664866": "1989-08",
    "31239061": "2019-07", "3275486": "1988-01", "11408506": "2001-06", "17502193": "2007-05",
    "31786124": "2020-01", "34137936": "2021-09", "31454045": "2019-08", "23526739": "2013-09",
}
OWN_IDS = {f"SANA-HIS-D02-{n:04d}" for n in (*range(33, 46), 70)}


def content(record):
    """A record without the load-time stamps that from_dict adds when the file has none."""
    data = record.to_dict()
    for stamp in ("created_at", "updated_at"):
        data.pop(stamp, None)
    return data


def retro_raw():
    return json.loads(RETRO.read_text(encoding="utf-8"))


def mediastinal_raw():
    return json.loads(PILOT.read_text(encoding="utf-8"))


def load_from(tmp, retro, mediastinal=None):
    """Load a retroperitoneal bundle from a folder that may hold its own mediastinal source."""
    folder = Path(tmp)
    if mediastinal is not None:
        (folder / "peds-mediastinal-tumour.json").write_text(json.dumps(mediastinal), encoding="utf-8")
    path = folder / f"{DISEASE}.json"
    path.write_text(json.dumps(retro), encoding="utf-8")
    return load_bundle(path)


class RetroperitonealTimelineTests(unittest.TestCase):
    def setUp(self):
        self.bundle = load_bundle(disease=DISEASE)
        self.by_id = {r.id: r for r in self.bundle.records}

    def test_timeline_is_packaged_and_listed(self):
        self.assertIn(DISEASE, packaged_diseases())
        self.assertEqual(self.bundle.disease_id, DISEASE)

    def test_counts_and_tumour_types(self):
        self.assertEqual(len(self.bundle.milestones), 29)
        self.assertEqual(len(self.bundle.trends), 3)
        self.assertEqual(self.bundle.entities, ["germ cell", "neuroblastic", "sarcoma"])
        self.assertEqual(set(self.bundle.imported), {r.id for r in self.bundle.milestones} - OWN_IDS)
        self.assertEqual(len(self.bundle.imported), 15)

    def test_wilms_and_renal_tumours_are_left_out(self):
        for record in self.bundle.records:
            text = json.dumps(record.to_dict()).lower()
            for word in ("wilms", "nephroblastoma"):
                self.assertNotIn(word, text, record.id)
        self.assertIn("Wilms", self.bundle.raw["scope"]["en"])
        self.assertIn("Wilms", self.bundle.raw["scope"]["vi"])
        self.assertTrue(any("Wilms" in gap["en"] for gap in self.bundle.raw["gaps"]))

    def test_resident_view_holds_ten_key_milestones_in_date_order(self):
        view = build_view(self.bundle, "resident")
        dates = [m["event_date"] for m in view["milestones"]]
        self.assertEqual(len(dates), 10)
        self.assertEqual(dates, sorted(dates))

    def test_each_tumour_type_view_stays_short(self):
        sizes = {e: len(build_view(self.bundle, "resident", entity=e)["milestones"]) for e in self.bundle.entities}
        self.assertEqual(sizes, {"germ cell": 5, "neuroblastic": 5, "sarcoma": 4})
        self.assertTrue(all(n <= MAX_KEY_MILESTONES for n in sizes.values()))

    def test_shared_group_shows_with_every_tumour_type(self):
        ct = "SANA-HIS-D02-0003"
        for entity in self.bundle.entities:
            ids = [m["id"] for m in build_view(self.bundle, "resident", entity=entity)["milestones"]]
            self.assertIn(ct, ids, entity)
        sarcoma = [m["id"] for m in build_view(self.bundle, "specialist", entity="sarcoma")["milestones"]]
        self.assertNotIn("SANA-HIS-D02-0011", sarcoma)

    def test_own_milestone_dates_follow_pubmed_print_dates(self):
        dates = {**PUBMED_PRINT_DATES, **RETRO_PRINT_DATES}
        for record in self.bundle.milestones:
            t = record.timeline
            earliest = min(dates[s["pmid"]] for s in record.sources)
            self.assertEqual(t["event_date"], earliest[:len(t["event_date"])], record.id)

    def test_every_source_is_citable_and_checked_on_pubmed(self):
        for record in self.bundle.records:
            for source in record.sources:
                self.assertEqual(source["id"], f"PMID-{source['pmid']}")
            self.assertEqual(record.timeline["verification"]["checked_in"], ["PubMed"])
            self.assertEqual(record.status, "DRAFT")
            self.assertTrue(record.ai_assisted)

    def test_figures_match_their_sources(self):
        irs = self.by_id["SANA-HIS-D02-0041"].timeline["what_changed"]["en"]
        self.assertIn("retroperitoneum the worst", irs)
        self.assertIn("81%", self.by_id["SANA-HIS-D02-0038"].timeline["what_changed"]["en"])
        self.assertIn("41%", self.by_id["SANA-HIS-D02-0040"].timeline["what_changed"]["en"])
        self.assertIn("8,800", self.by_id["SANA-HIS-D02-0037"].timeline["what_changed"]["en"])

    def test_shaky_points_are_marked_unverified(self):
        teratoma = self.by_id["SANA-HIS-D02-0040"].timeline["verification"]["unverified"]
        self.assertTrue(any("female" in note for note in teratoma))
        korean = self.by_id["SANA-TRN-D02-0010"].timeline["verification"]["unverified"]
        self.assertTrue(any("Korean" in note for note in korean))

    def test_trends_are_told_as_review_findings(self):
        for record in self.bundle.trends:
            self.assertTrue(all(s["publication_type"] == "review" for s in record.sources), record.id)
            self.assertIn("review", record.timeline["statement"]["en"])
            self.assertIn("tổng quan", record.timeline["statement"]["vi"])

    def test_site_agnostic_sarcoma_evidence_says_so(self):
        for rid in ("SANA-HIS-D02-0042", "SANA-HIS-D02-0044", "SANA-HIS-D02-0045"):
            self.assertIn("Not specific to the retroperitoneum", self.bundle.raw["local_caveats"][rid]["en"], rid)


class SharedRecordTests(unittest.TestCase):
    def setUp(self):
        self.bundle = load_bundle(disease=DISEASE)
        self.source = {r["id"]: r for r in mediastinal_raw()["records"]}

    def test_shared_records_keep_the_source_content(self):
        for record in self.bundle.records:
            if record.id not in self.bundle.imported:
                continue
            original = content(KnowledgeRecord.from_dict(copy.deepcopy(self.source[record.id])))
            mine = content(record)
            original["timeline"].pop("entity", None)
            mine["timeline"].pop("entity", None)
            self.assertEqual(mine, original, record.id)
            self.assertEqual(record.timeline["disease_id"], "peds-mediastinal-tumour")

    def test_shared_imaging_is_shown_under_this_timeline_group(self):
        ct = next(r for r in self.bundle.records if r.id == "SANA-HIS-D02-0003")
        self.assertEqual(ct.timeline["entity"], "all retroperitoneal")

    def test_views_say_where_a_shared_record_comes_from(self):
        view = build_view(self.bundle, "specialist")
        entries = {m["id"]: m for m in view["milestones"]}
        self.assertEqual(entries["SANA-HIS-D02-0011"]["imported_from"], "peds-mediastinal-tumour")
        self.assertIsNone(entries["SANA-HIS-D02-0041"]["imported_from"])
        self.assertIn("shared with peds-mediastinal-tumour", render_markdown(view, "en"))
        self.assertIn("dùng chung với peds-mediastinal-tumour", render_markdown(view, "vi"))

    def test_the_mediastinal_timeline_is_unchanged(self):
        mediastinal = load_bundle()
        self.assertEqual(len(mediastinal.milestones), 34)
        self.assertEqual(mediastinal.imported, {})
        self.assertEqual(len(build_view(mediastinal, "resident")["milestones"]), 10)

    def test_a_correction_at_the_source_reaches_this_timeline(self):
        source = mediastinal_raw()
        target = next(r for r in source["records"] if r["id"] == "SANA-HIS-D02-0011")
        target["timeline"]["what_changed"]["en"] = "Corrected text."
        with tempfile.TemporaryDirectory() as tmp:
            bundle = load_from(tmp, retro_raw(), source)
        fixed = next(r for r in bundle.records if r.id == "SANA-HIS-D02-0011")
        self.assertEqual(fixed.timeline["what_changed"]["en"], "Corrected text.")

    def test_key_milestone_can_be_set_here(self):
        raw = retro_raw()
        for item in raw["imports"]:
            if item["id"] == "SANA-HIS-D02-0011":
                item["key_milestone"] = False
        with tempfile.TemporaryDirectory() as tmp:
            bundle = load_from(tmp, raw)
        ids = [m["id"] for m in build_view(bundle, "resident")["milestones"]]
        self.assertNotIn("SANA-HIS-D02-0011", ids)
        self.assertEqual(len(ids), 9)


class ImportValidationTests(unittest.TestCase):
    def assertRefused(self, mutate, pattern, mediastinal=None):
        raw = retro_raw()
        mutate(raw)
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaisesRegex(ValidationError, pattern):
                load_from(tmp, raw, mediastinal)

    def test_unknown_record_is_refused(self):
        self.assertRefused(lambda r: r["imports"].append({"from": "peds-mediastinal-tumour", "id": "SANA-HIS-D02-0999"}),
                           "SANA-HIS-D02-0999: not found in timeline peds-mediastinal-tumour")

    def test_unknown_timeline_is_refused(self):
        self.assertRefused(lambda r: r["imports"].append({"from": "peds-hepatic-tumour", "id": "SANA-HIS-D02-0001"}),
                           "import source peds-hepatic-tumour not found")

    def test_source_must_be_a_slug(self):
        self.assertRefused(lambda r: r["imports"].append({"from": "../secrets", "id": "SANA-HIS-D02-0001"}),
                           "must be a timeline's disease_id")

    def test_timeline_cannot_import_from_itself(self):
        self.assertRefused(lambda r: r["imports"].append({"from": DISEASE, "id": "SANA-HIS-D02-0033"}),
                           "cannot import from itself")

    def test_chains_of_imports_are_refused(self):
        source = mediastinal_raw()
        source["imports"] = [{"from": "peds-other-tumour", "id": "SANA-HIS-D02-0001"}]
        self.assertRefused(lambda r: None, "imports records itself", mediastinal=source)

    def test_duplicate_ids_are_refused(self):
        self.assertRefused(lambda r: r["imports"].append({"from": "peds-mediastinal-tumour", "id": "SANA-HIS-D02-0003"}),
                           "SANA-HIS-D02-0003: duplicate record id")

    def test_unknown_fields_are_refused(self):
        def mutate(raw):
            raw["imports"][0]["what_changed"] = "rewritten here"
        self.assertRefused(mutate, "unknown fields: what_changed")

    def test_key_milestone_must_be_true_or_false(self):
        def mutate(raw):
            raw["imports"][0]["key_milestone"] = "yes"
        self.assertRefused(mutate, "key_milestone must be true or false")

    def test_trend_cannot_become_a_key_milestone(self):
        self.assertRefused(lambda r: r["imports"].append(
            {"from": "peds-mediastinal-tumour", "id": "SANA-TRN-D02-0006", "key_milestone": True}),
            "only a milestone can be a key milestone")

    def test_entity_must_be_declared_here(self):
        def mutate(raw):
            raw["imports"][0]["entity"] = "all mediastinal"
        self.assertRefused(mutate, "entity 'all mediastinal' is not declared")

    def test_mediastinal_group_name_is_not_kept_by_accident(self):
        def mutate(raw):
            raw["imports"][0].pop("entity")
        self.assertRefused(mutate, "entity 'all mediastinal' is not declared")

    def test_replacements_must_come_along(self):
        def mutate(raw):
            raw["imports"] = [i for i in raw["imports"] if i["id"] != "SANA-HIS-D02-0008"]
        self.assertRefused(mutate, "replaced_by names SANA-HIS-D02-0008, which is not in this timeline")

    def test_imports_must_be_a_list(self):
        def mutate(raw):
            raw["imports"] = {"from": "peds-mediastinal-tumour"}
        self.assertRefused(mutate, "imports must be an array")

    def test_shared_records_count_toward_the_key_cap(self):
        def mutate(raw):
            for rid in ("SANA-HIS-D02-0005", "SANA-HIS-D02-0008", "SANA-HIS-D02-0009"):
                next(i for i in raw["imports"] if i["id"] == rid)["key_milestone"] = True
        self.assertRefused(mutate, "key-milestone view for neuroblastic must hold at most 7 milestones, not 8")


class DiseaseOptionTests(unittest.TestCase):
    def test_load_by_disease(self):
        self.assertEqual(load_bundle(disease="peds-mediastinal-tumour").disease_id, "peds-mediastinal-tumour")
        with self.assertRaisesRegex(ValidationError, "disease must be one of"):
            load_bundle(disease="peds-hepatic-tumour")
        with self.assertRaisesRegex(ValidationError, "not both"):
            load_bundle(PILOT, disease=DISEASE)

    def test_cli_disease_option(self):
        code, out, _ = run_cli("timeline", "--disease", DISEASE, "--entity", "sarcoma")
        self.assertEqual(code, 0)
        view = json.loads(out)
        self.assertEqual(view["disease_id"], DISEASE)
        self.assertEqual(len(view["milestones"]), 4)

    def test_cli_markdown_in_vietnamese(self):
        code, out, _ = run_cli("timeline", "--disease", DISEASE, "--view", "specialist",
                               "--format", "markdown", "--lang", "vi")
        self.assertEqual(code, 0)
        self.assertIn("U sau phúc mạc trẻ em", out)
        self.assertIn("Xu hướng", out)

    def test_cli_refuses_a_file_and_a_disease_together(self):
        code, _, err = run_cli("timeline", str(PILOT), "--disease", DISEASE)
        self.assertEqual(code, 2)
        self.assertIn("not both", err)

    def test_bundle_without_a_folder_reads_packaged_sources(self):
        bundle = TimelineBundle(retro_raw())
        self.assertEqual(len(bundle.imported), 15)


if __name__ == "__main__":
    unittest.main()
