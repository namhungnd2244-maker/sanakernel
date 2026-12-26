import contextlib
import copy
from datetime import date
import io
import json
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest

from sana_kernel import cli
from sana_kernel.models import KnowledgeRecord, ValidationError
from sana_kernel.store import SQLiteStore, verify_history
from sana_kernel.timeline import (MAX_KEY_MILESTONES, PILOT, TimelineBundle, build_view, content_status,
                                  load_bundle, render_markdown)

from test_core import sample_record


# Print-issue dates as PubMed gave them on 2026-12-26 (the pilot's dating rule).
PUBMED_PRINT_DATES = {
    "5121694": "1971-11", "5100400": "1971-02", "4757352": "1973-12", "7414342": "1980-09",
    "6719137": "1984-06", "2353088": "1990-07", "2023069": "1991-02", "7652680": "1995-09",
    "8336186": "1993-08", "20879881": "2010-09", "18212208": "2008-02", "18202842": "2008-03",
    "19047290": "2009-01", "19544140": "2009-08", "21077737": "2010-12", "22681860": "2012-08",
    "21586679": "2011-10", "25396318": "2014-09", "25113753": "2014-09", "25113771": "2014-09",
    "25940716": "2015-06", "36322844": "2022-11", "34895479": "2022-01", "36858722": "2023-03",
    "24559803": "2014-03",
    # germ cell tumours
    "71004": "1977-09", "2437455": "1987-06", "3040921": "1987-08", "1326777": "1992-09",
    "9053482": "1997-02", "9308448": "1997-10", "10673525": "2000-02", "11150432": "2001-01",
    "15226336": "2004-07", "16735707": "2006-06", "25452439": "2015-01", "33822655": "2021-05",
    # added after the acceptance review
    "30442501": "2018-12", "28471719": "2017-08", "36493793": "2023-01", "37946058": "2023-12",
}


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

    def test_pilot_holds_thirty_four_milestones_and_six_trends(self):
        self.assertEqual(len(self.bundle.milestones), 34)
        self.assertEqual(len(self.bundle.trends), 6)
        self.assertEqual(self.bundle.entities, ["germ cell", "lymphoma", "neuroblastic"])

    def test_germ_cell_tumours_are_covered(self):
        germ = [r for r in self.bundle.milestones if r.timeline["entity"] == "germ cell"]
        self.assertEqual(len(germ), 12)
        self.assertEqual(sum(r.timeline["key_milestone"] for r in germ), 3)
        for record in germ:
            if record.evidence_population in {"adult", "mixed"}:
                self.assertTrue((record.pediatric_appraisal or "").strip(), record.id)
        pvb = next(r for r in germ if r.id == "SANA-HIS-D02-0021")
        self.assertEqual(pvb.timeline["replaced_by"], ["SANA-HIS-D02-0022"])

    def test_germ_cell_view_keeps_its_own_and_shared_milestones(self):
        view = build_view(self.bundle, "resident", entity="germ cell")
        entities = {m["entity"] for m in view["milestones"]}
        self.assertEqual(entities, {"germ cell", "all mediastinal", "anterior mediastinal mass"})
        self.assertEqual(len(view["milestones"]), 7)
        self.assertIn("(germ cell)", render_markdown(view, "en"))
        full = build_view(self.bundle, "specialist", entity="germ cell")
        self.assertEqual({t["entity"] for t in full["trends"]}, {None, "germ cell"})
        lymphoma = build_view(self.bundle, "specialist", entity="lymphoma")
        self.assertNotIn("germ cell", {t["entity"] for t in lymphoma["trends"]})
        self.assertNotIn("germ cell", {m["entity"] for m in lymphoma["milestones"]})

    def test_germ_cell_figures_match_their_sources(self):
        poor_risk = next(r for r in self.bundle.trends if r.id == "SANA-TRN-D02-0006")
        self.assertNotIn("50%", poor_risk.timeline["statement"]["en"])
        klinefelter = next(r for r in self.bundle.trends if r.id == "SANA-TRN-D02-0005")
        self.assertIn("64%", klinefelter.timeline["statement"]["en"])
        bep = next(r for r in self.bundle.milestones if r.id == "SANA-HIS-D02-0022")
        self.assertIn("superior", bep.timeline["what_changed"]["en"])
        self.assertIn("35065204", " ".join(bep.timeline["verification"]["unverified"]))
        links = [l["pmid"] for g in self.bundle.raw["current_practice"] for l in g["links"]]
        self.assertIn("35065204", links)

    def test_anterior_mass_milestones_stay_with_prevascular_types(self):
        neuro = build_view(self.bundle, "resident", entity="neuroblastic")
        self.assertNotIn("SANA-HIS-D02-0007", [m["id"] for m in neuro["milestones"]])
        self.assertEqual(len(neuro["milestones"]), 4)
        germ = build_view(self.bundle, "resident", entity="germ cell")
        self.assertIn("SANA-HIS-D02-0007", [m["id"] for m in germ["milestones"]])

    def test_unknown_tumour_type_is_refused(self):
        with self.assertRaisesRegex(ValidationError, "entity must be one of: germ cell, lymphoma, neuroblastic"):
            build_view(self.bundle, "resident", entity="thymic")

    def test_milestone_dates_follow_pubmed_print_dates(self):
        for record in self.bundle.milestones:
            t = record.timeline
            earliest = min(PUBMED_PRINT_DATES[s["pmid"]] for s in record.sources)
            self.assertEqual(t["event_date"], earliest[:len(t["event_date"])], record.id)

    def test_deauville_scale_is_credited_to_the_2009_workshop(self):
        deauville = next(r for r in self.bundle.milestones if r.id == "SANA-HIS-D02-0012")
        self.assertEqual(deauville.timeline["event_date"], "2009-08")
        self.assertIn("19544140", [s["pmid"] for s in deauville.sources])

    def test_single_centre_chart_review_is_not_a_trend_source(self):
        pmids = {s["pmid"] for r in self.bundle.trends for s in r.sources}
        self.assertNotIn("35920632", pmids)
        for record in self.bundle.trends:
            # A trend is told as its review's finding, not as the timeline's own advice.
            self.assertIn("review", record.timeline["statement"]["en"])
            self.assertIn("tổng quan", record.timeline["statement"]["vi"])

    def test_every_author_of_a_cited_paper_is_listed(self):
        airway = next(r for r in self.bundle.milestones if r.id == "SANA-HIS-D02-0007")
        self.assertIn("Wohl ME (1995)", airway.timeline["people_as_listed"])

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
        self.assertEqual(len(dates), 10)
        self.assertEqual(dates, sorted(dates))
        self.assertNotIn("trends", view)
        self.assertNotIn("people_as_listed", view["milestones"][0])

    def test_specialist_view_holds_everything(self):
        view = build_view(self.bundle, "specialist")
        self.assertEqual(len(view["milestones"]), 34)
        self.assertEqual(len(view["trends"]), 6)
        self.assertTrue(view["current_practice"])
        self.assertTrue(view["gaps"])
        first = view["milestones"][0]
        self.assertIn("evidence_design", first)
        self.assertEqual(first["governance_status"], "DRAFT")
        self.assertEqual([m["event_date"] for m in view["milestones"]],
                         sorted(m["event_date"] for m in view["milestones"]))

    def test_both_views_say_the_content_is_draft_and_ai_assisted(self):
        for name in ("resident", "specialist"):
            view = build_view(self.bundle, name)
            status = view["content_status"]
            self.assertEqual(status["not_approved"], status["records"])
            self.assertEqual(status["ai_assisted"], status["records"])
            self.assertTrue(status["banner"])
            for entry in view["milestones"]:
                self.assertEqual(entry["governance_status"], "DRAFT")
                self.assertTrue(entry["ai_assisted"])
            for lang in ("en", "vi", "both"):
                text = render_markdown(view, lang)
                self.assertIn("DRAFT", text)
                self.assertIn("Not reviewed" if lang != "vi" else "Chưa duyệt", text)

    def test_resident_view_keeps_caveats_and_unverified_notes(self):
        view = build_view(self.bundle, "resident")
        lugano = next(m for m in view["milestones"] if m["id"] == "SANA-HIS-D02-0016")
        self.assertEqual(lugano["evidence_population"], "mixed")
        self.assertIn("adult-focused", lugano["population_caveat"]["appraisal"])
        ct = next(m for m in view["milestones"] if m["id"] == "SANA-HIS-D02-0003")
        self.assertTrue(ct["unverified"])
        text = render_markdown(view, "en")
        self.assertIn("Evidence from mixed populations, not children alone", text)
        self.assertIn("adult-focused", text)
        self.assertIn("Unverified: No abstract in PubMed", text)
        self.assertIn("Bằng chứng từ quần thể hỗn hợp", render_markdown(view, "vi"))

    def test_specialist_markdown_prints_appraisals_limitations_and_corrections(self):
        text = render_markdown(build_view(self.bundle, "specialist"), "en")
        self.assertIn("Limitations: Single-centre series", text)
        self.assertIn("Draft appraisal (AI-assisted, needs reviewer)", text)
        self.assertIn("correction: PMID 27411915", text)

    def test_banner_goes_once_everything_is_approved(self):
        records = copy.deepcopy(self.bundle.milestones[:2])
        for record in records:
            record.status, record.ai_assisted = "APPROVED_REFERENCE", False
            record.timeline["verification"]["unverified"] = []
        self.assertIsNone(content_status(records)["banner"])

    def test_overdue_trends_are_flagged(self):
        view = build_view(self.bundle, "specialist", today=date(2028, 1, 1))
        self.assertTrue(all(t["review_overdue"] for t in view["trends"]))
        self.assertIn("review overdue", render_markdown(view, "en"))
        fresh = build_view(self.bundle, "specialist", today=date(2027, 1, 1))
        self.assertFalse(any(t["review_overdue"] for t in fresh["trends"]))

    def test_replacements_are_named_by_title(self):
        view = build_view(self.bundle, "specialist")
        ann_arbor = next(m for m in view["milestones"] if m["id"] == "SANA-HIS-D02-0001")
        self.assertEqual(ann_arbor["replaced_by"][0]["id"], "SANA-HIS-D02-0016")
        self.assertIn("Lugano", ann_arbor["replaced_by"][0]["title"])
        self.assertIn("replaced by Lugano classification", render_markdown(view, "en"))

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

    def test_priority_words_are_read_everywhere(self):
        self.assertRefused(dict(milestone(), title="First CT scanner ever invented"), "priority word")
        self.assertRefused(dict(milestone(), summary="Hounsfield invented CT."), "priority word")
        raw = milestone()
        raw["claims"][0]["text"] = "Hounsfield was the first to describe CT."
        self.assertRefused(raw, "priority word")
        self.assertRefused(milestone(what_changed={"en": "CT system.", "vi": "Lần đầu mô tả hệ thống CT."}),
                           "priority word")

    def test_dates_cannot_be_in_the_future(self):
        self.assertRefused(milestone(event_date="2099-01"), "event_date cannot be in the future")
        self.assertRefused(milestone(event_date="2099", date_precision="year"), "event_date cannot be in the future")
        self.assertRefused(milestone(verification={"checked_at": "2099-01-01", "checked_in": ["PubMed"]}),
                           "checked_at cannot be in the future")
        raw = trend(review_due="2099-06-01")
        raw["timeline"]["as_of"] = "2099-01-01"
        self.assertRefused(raw, "as_of cannot be in the future")

    def test_history_is_never_clinical_sign_off(self):
        raw = milestone()
        raw.update(status="CLINICALLY_APPROVED", reviewer="r", reviewed_at="2026-12-26", rights="open",
                   approval_authority="board", clinical_approval_ref="REF-1", local_applicability="approved")
        self.assertRefused(raw, "never clinically approved")
        self.assertRefused(dict(milestone(), indications=["anterior mediastinal mass"]), "gives no indications")

    def test_same_replacement_cannot_be_listed_twice(self):
        self.assertRefused(milestone(milestone_status="replaced",
                                     replaced_by=["SANA-HIS-D02-0016", "SANA-HIS-D02-0016"]), "twice")

    def test_correction_needs_a_valid_identifier(self):
        raw = milestone()
        raw["sources"][0]["correction"] = {"note": "erratum somewhere"}
        self.assertRefused(raw, "correction needs")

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
        self.assertBundleRefused(raw, f"for lymphoma must hold at most {MAX_KEY_MILESTONES}")

    def test_tumour_types_come_from_the_declared_list(self):
        raw = pilot_raw()
        record = next(r for r in raw["records"] if r["id"] == "SANA-HIS-D02-0026")
        record["timeline"]["entity"] = "germ-cell"
        self.assertBundleRefused(raw, "'germ-cell' is not declared")
        raw = pilot_raw()
        raw["shared_entities"]["anterior mediastinal mass"].append("thymic")
        self.assertBundleRefused(raw, "shared_entities must map")
        raw = pilot_raw()
        raw["entities"]["all mediastinal"] = {"en": "All", "vi": "Tất cả"}
        self.assertBundleRefused(raw, "both a tumour type and a shared group")
        raw = pilot_raw()
        del raw["entities"]
        self.assertBundleRefused(raw, "entities must map")

    def test_without_a_declared_list_shared_groups_go_everywhere(self):
        raw = pilot_raw()
        del raw["entities"], raw["shared_entities"]
        bundle = TimelineBundle(raw)
        self.assertEqual(bundle.entities, ["germ cell", "lymphoma", "neuroblastic"])
        neuro = build_view(bundle, "resident", entity="neuroblastic")
        self.assertIn("SANA-HIS-D02-0007", [m["id"] for m in neuro["milestones"]])

    def test_trend_entity_must_be_text(self):
        raw = pilot_raw()
        trend_raw = next(r for r in raw["records"] if r["record_type"] == "TREND_NOTE")
        trend_raw["timeline"]["entity"] = ""
        self.assertBundleRefused(raw, "timeline.entity, when given")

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

    def test_entity_filter(self):
        code, out, _ = run_cli("timeline", "--entity", "germ cell")
        self.assertEqual(code, 0)
        self.assertEqual(json.loads(out)["entity"], "germ cell")
        code, _, err = run_cli("timeline", "--entity", "bone")
        self.assertEqual(code, 2)
        self.assertIn("entity must be one of", err)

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
