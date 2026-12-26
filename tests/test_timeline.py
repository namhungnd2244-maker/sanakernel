import contextlib
import copy
import io
import json
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest

from sana_kernel import cli
from sana_kernel.models import KnowledgeRecord, ValidationError
from sana_kernel.store import SQLiteStore, verify_history
from sana_kernel.timeline import (MAX_KEY_MILESTONES, PILOT, TimelineBundle, build_view, load_bundle,
                                  render_markdown)

from test_core import sample_record


def pilot_raw():
    return json.loads(PILOT.read_text(encoding="utf-8"))


def milestone(**timeline_overrides):
    raw = copy.deepcopy(pilot_raw()["records"][2])  # SANA-HIS-D02-0003, the CT system
    raw["timeline"].update(timeline_overrides)
    return raw


def trend(**overrides):
    raw = copy.deepcopy([r for r in pilot_raw()["records"] if r["record_type"] == "TREND_NOTE"][0])
    raw.update(overrides)
    return raw


def run_cli(*argv):
    out, err = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        code = cli.main(list(argv))
    return code, out.getvalue(), err.getvalue()


class PilotTimelineTests(unittest.TestCase):
    def setUp(self):
        self.bundle = load_bundle()

    def test_pilot_is_shipped_with_the_package(self):
        self.assertTrue(PILOT.is_file())
        self.assertEqual(self.bundle.disease_id, "peds-mediastinal-tumour")

    def test_pilot_holds_twenty_milestones_and_four_trends(self):
        self.assertEqual(len(self.bundle.milestones), 20)
        self.assertEqual(len(self.bundle.trends), 4)

    def test_every_pilot_source_is_citable(self):
        for record in self.bundle.records:
            for source in record.sources:
                self.assertTrue(source.get("pmid"), f"{record.id} {source['id']} has no PMID")
                self.assertEqual(source["id"], f"PMID-{source['pmid']}")
            self.assertEqual(record.timeline["verification"]["checked_in"], ["PubMed"])

    def test_pilot_records_are_drafts_marked_as_ai_assisted(self):
        for record in self.bundle.records:
            self.assertEqual(record.status, "DRAFT")
            self.assertTrue(record.ai_assisted)

    def test_every_milestone_is_bilingual(self):
        for record in self.bundle.milestones:
            self.assertTrue(record.timeline["what_changed"]["vi"].strip())
            self.assertNotEqual(record.timeline["what_changed"]["en"], record.timeline["what_changed"]["vi"])

    def test_resident_view_keeps_only_key_milestones_in_date_order(self):
        view = build_view(self.bundle, "resident")
        dates = [m["event_date"] for m in view["milestones"]]
        self.assertEqual(len(dates), 7)
        self.assertEqual(dates, sorted(dates))
        self.assertNotIn("trends", view)
        self.assertNotIn("people_as_listed", view["milestones"][0])

    def test_specialist_view_holds_everything(self):
        view = build_view(self.bundle, "specialist")
        self.assertEqual(len(view["milestones"]), 20)
        self.assertEqual(len(view["trends"]), 4)
        self.assertTrue(view["current_practice"])
        self.assertTrue(view["gaps"])
        first = view["milestones"][0]
        self.assertIn("evidence_design", first)
        self.assertEqual(first["governance_status"], "DRAFT")
        self.assertEqual([m["event_date"] for m in view["milestones"]],
                         sorted(m["event_date"] for m in view["milestones"]))

    def test_unknown_view_is_refused(self):
        with self.assertRaisesRegex(ValidationError, "view must be"):
            build_view(self.bundle, "student")

    def test_markdown_follows_the_language(self):
        view = build_view(self.bundle, "specialist")
        english = render_markdown(view, "en")
        vietnamese = render_markdown(view, "vi")
        both = render_markdown(view, "both")
        self.assertIn("gives no recommendation", english)
        self.assertNotIn("**VI:**", english)
        self.assertIn("không đưa ra khuyến cáo", vietnamese)
        self.assertNotIn("**EN:**", vietnamese)
        self.assertIn("**EN:**", both)
        self.assertIn("**VI:**", both)
        self.assertIn("https://doi.org/10.1097/JTO.0000000000000292", both)
        with self.assertRaisesRegex(ValidationError, "lang must be"):
            render_markdown(view, "fr")


class MilestoneValidationTests(unittest.TestCase):
    def assertRefused(self, raw, message):
        with self.assertRaisesRegex(ValidationError, message):
            KnowledgeRecord.from_dict(raw)

    def test_other_records_stay_byte_identical(self):
        """Records stored before timelines existed must keep their audited payload."""
        self.assertNotIn("timeline", KnowledgeRecord.from_dict(sample_record()).to_dict())

    def test_timeline_only_on_timeline_records(self):
        self.assertRefused(sample_record(timeline={"disease_id": "x"}), "only for HISTORY_MILESTONE")

    def test_milestone_needs_a_timeline(self):
        raw = milestone()
        del raw["timeline"]
        self.assertRefused(raw, "requires a timeline object")

    def test_web_page_alone_is_not_a_source(self):
        raw = milestone()
        raw["sources"] = [{"id": "WEB", "title": "A history page", "url": "https://example.org/history"}]
        raw["claims"][0]["source_ids"] = ["WEB"]
        self.assertRefused(raw, "needs a DOI or PMID")

    def test_replaced_needs_its_replacement(self):
        self.assertRefused(milestone(milestone_status="replaced", replaced_by=[]), "must name what replaced it")
        self.assertRefused(milestone(milestone_status="current", replaced_by=["SANA-HIS-D02-0016"]),
                           "only a replaced milestone")
        self.assertRefused(milestone(milestone_status="replaced", replaced_by=["SANA-HIS-D02-0003"]),
                           "cannot replace itself")
        self.assertRefused(milestone(milestone_status="replaced", replaced_by=["SANA-CON-D01-0001"]),
                           "must list HISTORY_MILESTONE")

    def test_priority_words_need_a_source_that_says_so(self):
        claim = {"en": "The first CT system was described.", "vi": "Mô tả hệ thống CT đầu tiên."}
        self.assertRefused(milestone(what_changed=claim), "priority word")
        self.assertRefused(milestone(what_changed={"en": "CT system.", "vi": "Hệ thống CT đầu tiên."}), "priority word")
        record = KnowledgeRecord.from_dict(milestone(what_changed=claim, priority_claim_source_id="PMID-4757352"))
        self.assertEqual(record.timeline["priority_claim_source_id"], "PMID-4757352")

    def test_date_must_match_its_precision(self):
        self.assertRefused(milestone(event_date="1973", date_precision="month"), "does not match")
        self.assertRefused(milestone(event_date="1973-13", date_precision="month"), "not a real date")
        self.assertRefused(milestone(date_precision="decade"), "date_precision must be")
        KnowledgeRecord.from_dict(milestone(event_date="1973", date_precision="circa"))

    def test_text_must_be_in_both_languages(self):
        self.assertRefused(milestone(what_changed={"en": "CT system described."}), "en and vi")
        self.assertRefused(milestone(what_changed={"en": "CT", "vi": " "}), "en and vi")

    def test_closed_vocabularies(self):
        self.assertRefused(milestone(milestone_type="anecdote"), "milestone_type")
        self.assertRefused(milestone(evidence_design="opinion"), "evidence_design")
        self.assertRefused(milestone(milestone_status="famous"), "milestone_status")
        self.assertRefused(milestone(key_milestone="yes"), "key_milestone")
        self.assertRefused(milestone(disease_id="Mediastinal Tumour"), "lowercase slug")
        self.assertRefused(milestone(inventor="Someone"), "unknown timeline fields")

    def test_where_it_was_checked_is_required(self):
        self.assertRefused(milestone(verification={"checked_at": "2026-12-26", "checked_in": []}), "checked_in")
        self.assertRefused(milestone(verification={"checked_in": ["PubMed"]}), "checked_at")
        self.assertRefused(milestone(people_as_listed=[]), "people_as_listed")

    def test_patient_fields_are_refused_inside_the_timeline(self):
        self.assertRefused(milestone(mrn="123"), "patient-level")


class TrendValidationTests(unittest.TestCase):
    def test_trend_needs_a_review_date(self):
        with self.assertRaisesRegex(ValidationError, "needs review_due"):
            KnowledgeRecord.from_dict(trend(review_due=None))

    def test_trend_goes_stale_within_two_years(self):
        with self.assertRaisesRegex(ValidationError, "within 731 days"):
            KnowledgeRecord.from_dict(trend(review_due="2029-12-26"))
        with self.assertRaisesRegex(ValidationError, "within 731 days"):
            KnowledgeRecord.from_dict(trend(review_due="2026-12-01"))

    def test_trend_rests_only_on_reviews_or_guidelines(self):
        raw = trend()
        raw["sources"][0]["publication_type"] = "journal_article"
        with self.assertRaisesRegex(ValidationError, "must be a"):
            KnowledgeRecord.from_dict(raw)


class BundleValidationTests(unittest.TestCase):
    def assertBundleRefused(self, raw, message):
        with self.assertRaisesRegex(ValidationError, message):
            TimelineBundle(raw)

    def test_replacement_must_be_in_the_timeline(self):
        raw = pilot_raw()
        raw["records"] = [r for r in raw["records"] if r["id"] != "SANA-HIS-D02-0016"]
        self.assertBundleRefused(raw, "not in this timeline")

    def test_replacement_cannot_be_older(self):
        raw = pilot_raw()
        lugano = next(r for r in raw["records"] if r["id"] == "SANA-HIS-D02-0016")
        lugano["timeline"]["event_date"] = "1960"
        lugano["timeline"]["date_precision"] = "year"
        self.assertBundleRefused(raw, "dated earlier")

    def test_replacement_chain_cannot_loop(self):
        raw = pilot_raw()
        lugano = next(r for r in raw["records"] if r["id"] == "SANA-HIS-D02-0016")
        lugano["timeline"].update(milestone_status="replaced", replaced_by=["SANA-HIS-D02-0012"])
        deauville = next(r for r in raw["records"] if r["id"] == "SANA-HIS-D02-0012")
        deauville["timeline"].update(milestone_status="replaced", replaced_by=["SANA-HIS-D02-0016"])
        deauville["timeline"]["event_date"] = "2014-09"
        self.assertBundleRefused(raw, "loops back")

    def test_key_view_stays_short(self):
        raw = pilot_raw()
        for record in raw["records"]:
            if record["record_type"] == "HISTORY_MILESTONE":
                record["timeline"]["key_milestone"] = True
        self.assertBundleRefused(raw, f"1 to {MAX_KEY_MILESTONES}")

    def test_records_belong_to_the_bundle_disease(self):
        raw = pilot_raw()
        raw["records"][0]["timeline"]["disease_id"] = "hydrocephalus"
        self.assertBundleRefused(raw, "does not match the bundle")

    def test_duplicate_and_foreign_records_are_refused(self):
        raw = pilot_raw()
        raw["records"].append(copy.deepcopy(raw["records"][0]))
        self.assertBundleRefused(raw, "duplicate record id")
        raw = pilot_raw()
        raw["records"].append(sample_record())
        self.assertBundleRefused(raw, "only HISTORY_MILESTONE and TREND_NOTE")

    def test_current_practice_links_need_doi_or_pmid(self):
        raw = pilot_raw()
        raw["current_practice"][0]["links"] = [{"title": "A guideline", "url": "https://example.org"}]
        self.assertBundleRefused(raw, "valid DOI or PMID")

    def test_bundle_header_is_checked(self):
        raw = pilot_raw()
        raw["schema"] = "sana-timeline/0"
        self.assertBundleRefused(raw, "schema must be")
        raw = pilot_raw()
        raw["title"] = {"en": "Only English"}
        self.assertBundleRefused(raw, "title needs")


class TimelineRegistryTests(unittest.TestCase):
    def test_milestone_survives_the_audited_registry(self):
        record = load_bundle().milestones[0]
        actor = SimpleNamespace(issuer="https://idp.example", subject="reviewer-1", client_id="sana",
                                token_id=None, auth_time=None)
        with tempfile.TemporaryDirectory() as tmp:
            store = SQLiteStore(Path(tmp) / "k.sqlite3")
            store.put(record, actor=actor, actor_role="contributor", reason="timeline pilot")
            again = store.get(record.id)
            self.assertEqual(again.to_dict(), record.to_dict())
            snap = store.snapshot()
            self.assertEqual(verify_history(snap["records"], snap["versions"], snap["audit_events"]), [])


class TimelineCliTests(unittest.TestCase):
    def test_resident_json_needs_no_registry_or_login(self):
        code, out, _ = run_cli("--store", "does-not-exist.sqlite3", "timeline")
        self.assertEqual(code, 0)
        self.assertEqual(json.loads(out)["view"], "resident")

    def test_specialist_markdown(self):
        code, out, _ = run_cli("timeline", "--view", "specialist", "--format", "markdown", "--lang", "vi")
        self.assertEqual(code, 0)
        self.assertIn("Xu hướng", out)

    def test_broken_bundle_reports_an_error(self):
        raw = pilot_raw()
        raw["schema"] = "wrong"
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "bundle.json"
            path.write_text(json.dumps(raw), encoding="utf-8")
            code, _, err = run_cli("timeline", str(path))
        self.assertEqual(code, 2)
        self.assertIn("schema must be", err)


if __name__ == "__main__":
    unittest.main()
