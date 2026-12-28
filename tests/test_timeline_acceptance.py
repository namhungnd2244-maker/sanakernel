"""What the acceptance review of the disease history timelines found, kept fixed."""
import json
from pathlib import Path
import tempfile
import unittest

from sana_kernel.advice import advice_in
from sana_kernel.models import KnowledgeRecord, ValidationError
from sana_kernel.timeline import (MAX_KEY_TOTAL, PILOT_DIR, STATUS_MEANINGS, TimelineBundle, build_view, load_bundle,
                                  packaged_diseases, render_markdown)

from test_timeline import milestone, pilot_raw, run_cli, trend
from test_timeline_retroperitoneal import load_from, mediastinal_raw, retro_raw

RENAL = "peds-renal-tumour"
RETRO = "peds-retroperitoneal-tumour"


def record(bundle, number, kind="HIS"):
    return next(r for r in bundle.records if r.id == f"SANA-{kind}-D02-{number:04d}")


def entry(bundle, number, view="specialist"):
    return next(m for m in build_view(bundle, view)["milestones"] if m["id"] == f"SANA-HIS-D02-{number:04d}")


class RecordFixTests(unittest.TestCase):
    def setUp(self):
        self.renal, self.retro, self.pilot = load_bundle(disease=RENAL), load_bundle(disease=RETRO), load_bundle()

    def test_doxorubicin_figure_is_about_ct_only_nodules(self):
        nodules = record(self.renal, 54)
        texts = [nodules.claims[0]["text"], *nodules.timeline["what_changed"].values()]
        for text, group in zip(texts, ("In those CT-only patients", "In those CT-only patients", "Ở nhóm chỉ thấy trên CT này")):
            self.assertLess(text.index(group), text.index("80%"))
            self.assertIn("87%", text)

    def test_siop_radiotherapy_gave_way_to_chemotherapy(self):
        old = record(self.renal, 47).timeline
        self.assertEqual((old["milestone_status"], old["replaced_by"]), ("replaced", ["SANA-HIS-D02-0063"]))
        self.assertFalse(old["key_milestone"])
        new = record(self.renal, 63)
        self.assertEqual(new.sources[0]["pmid"], "6321673")
        self.assertIn("without any radiotherapy", new.timeline["what_changed"]["en"])

    def test_surveillance_follows_the_newer_guidelines(self):
        self.assertEqual(record(self.renal, 57).timeline["replaced_by"], ["SANA-HIS-D02-0065"])
        self.assertEqual(record(self.renal, 65).timeline["event_date"], "2024-12")
        self.assertTrue(any("abstract" in n for n in record(self.renal, 64).timeline["verification"]["unverified"]))
        group = next(g for g in self.renal.raw["current_practice"] if g["topic"]["en"].startswith("Surveillance"))
        pmids = [link["pmid"] for link in group["links"]]
        self.assertEqual(pmids[0], "39320341")
        self.assertIn("34134020", pmids)
        self.assertNotIn("28674120", pmids)

    def test_steps_later_work_moved_on_from_are_not_called_current(self):
        for bundle, numbers in ((self.renal, (46, 49, 51)), (self.retro, (35, 41))):
            for number in numbers:
                found = entry(bundle, number)
                self.assertEqual(found["milestone_status"], "historical", number)
                self.assertTrue(found["status_note"]["en"] and found["status_note"]["vi"])

    def test_anti_gd2_antibody_is_not_called_a_step_left_behind(self):
        """Review of PR #27, M-1: the 2018 trial dropped interleukin-2, not the antibody."""
        for bundle in (self.pilot, self.retro):
            found = entry(bundle, 9)
            self.assertEqual(found["milestone_status"], "current")
            self.assertIn("both groups received the anti-GD2 antibody", found["status_note"]["en"])
            self.assertIn("cả hai nhóm đều dùng kháng thể kháng GD2", found["status_note"]["vi"])
            self.assertIn("standard of care", found["status_note"]["en"])

    def test_later_trials_are_cited_as_sources(self):
        self.assertIn("31454045", [s["pmid"] for s in record(self.retro, 35).sources])
        self.assertIn("30442501", [s["pmid"] for s in record(self.pilot, 9).sources])
        self.assertIn("61.6%", record(self.retro, 35).timeline["status_note"]["vi"].replace(",", "."))

    def test_figures_the_review_corrected(self):
        lung = record(self.renal, 58).timeline["what_changed"]
        for figure in ("79.5%", "96.1%", "88.5%", "95.4%"):
            self.assertIn(figure, lung["en"])
            self.assertIn(figure.replace(".", ","), lung["vi"])
        self.assertIn("4.4 years", record(self.renal, 62).timeline["what_changed"]["en"])
        self.assertIn("182 trial patients", record(self.renal, 60).timeline["what_changed"]["en"])
        self.assertNotIn("strongest", record(self.renal, 61).title)
        self.assertIn("raise the possibility", record(self.renal, 51).timeline["what_changed"]["en"])
        self.assertIn("two of sepsis", record(self.pilot, 28).timeline["what_changed"]["en"])

    def test_added_milestones_reach_the_timelines_they_belong_to(self):
        self.assertEqual(self.retro.imported["SANA-HIS-D02-0068"], "peds-mediastinal-tumour")
        for bundle in (self.renal, self.retro):
            self.assertEqual(entry(bundle, 69)["population_caveat"]["label"]["en"],
                             "Evidence from mixed populations, not children alone")
        self.assertIn("PAX3-FOXO1", record(self.retro, 70).timeline["what_changed"]["en"])

    def test_studies_with_young_adults_are_marked_mixed(self):
        for bundle, number in ((self.pilot, 13), (self.pilot, 18), (self.pilot, 20), (self.pilot, 69), (self.retro, 41)):
            found = record(bundle, number)
            self.assertEqual(found.evidence_population, "mixed", number)
            self.assertTrue(found.pediatric_appraisal)

    def test_unread_corrections_are_said_to_be_unread(self):
        for bundle, number, pmid in ((self.pilot, 16, "27411915"), (self.pilot, 32, "35793564"), (self.renal, 56, "29401136")):
            self.assertTrue(any(pmid in n for n in record(bundle, number).timeline["verification"]["unverified"]), number)


class StatusTests(unittest.TestCase):
    def test_every_view_explains_its_status_words(self):
        for disease in packaged_diseases():
            for name in ("resident", "specialist"):
                view = build_view(load_bundle(disease=disease), name)
                self.assertEqual(set(view["status_legend"]), {m["milestone_status"] for m in view["milestones"]})
                for lang in ("en", "vi"):
                    text = render_markdown(view, lang)
                    self.assertIn(STATUS_MEANINGS["current"][lang], text)
                    self.assertNotRegex(text, r"· current ·")

    def test_historical_needs_a_note_in_both_languages(self):
        with self.assertRaisesRegex(ValidationError, "needs a status_note"):
            KnowledgeRecord.from_dict(milestone(milestone_status="historical"))
        with self.assertRaisesRegex(ValidationError, "status_note needs"):
            KnowledgeRecord.from_dict(milestone(milestone_status="historical", status_note={"en": "Later work."}))
        note = {"en": "Helical CT followed.", "vi": "Sau đó có CT xoắn ốc."}
        KnowledgeRecord.from_dict(milestone(milestone_status="historical", status_note=note))

    def test_priority_words_are_read_in_the_note(self):
        note = {"en": "The first helical CT followed.", "vi": "Sau đó có CT xoắn ốc."}
        with self.assertRaisesRegex(ValidationError, "priority word"):
            KnowledgeRecord.from_dict(milestone(milestone_status="historical", status_note=note))


class SourceTests(unittest.TestCase):
    def test_a_year_that_is_not_a_number_is_refused(self):
        for year in (["2021"], {"y": 2021}, "2021", True, 21):
            for raw in (milestone(), trend()):
                raw["sources"][0]["year"] = year
                with self.assertRaisesRegex(ValidationError, "whole number"):
                    KnowledgeRecord.from_dict(raw)

    def test_studies_with_young_adults_say_so(self):
        for disease, record_id in (("peds-mediastinal-tumour", "0009"), ("peds-retroperitoneal-tumour", "0009"),
                                   ("peds-retroperitoneal-tumour", "0070"), ("peds-renal-tumour", "0056")):
            view = build_view(load_bundle(disease=disease), "specialist")
            entry = next(m for m in view["milestones"] if m["id"] == "SANA-HIS-D02-" + record_id)
            self.assertIn("young adults", entry["population_caveat"]["appraisal"])

    def test_what_came_later_rests_on_the_later_paper(self):
        by_id = {record.id: record for record in load_bundle(disease="peds-renal-tumour").records}
        radiotherapy = by_id["SANA-HIS-D02-0047"].to_dict()
        self.assertEqual([claim["source_ids"] for claim in radiotherapy["claims"]],
                         [["PMID-184913"], ["PMID-6321673", "PMID-29089605"]])


class AdviceTests(unittest.TestCase):
    REFUSED = (
        "You should use MRI in every child.", "We recommend MRI in every child.",
        "Always order chest CT in a child with a mass.", "Use MRI in every child.", "Do not use CT in infants.",
        "MRI is recommended for all children.", "In this study, MRI is recommended for all children.",
        "MRI is now recommended for all children.", "Every child must have a CT.", "CT is the method of choice.",
        "The mass was large. Ultrasound should be repeated every 3 months.",
        "Bác sĩ nên chụp MRI cho mọi trẻ.", "Khuyến cáo dùng MRI cho mọi trẻ.", "Nên chụp MRI.",
        "Trẻ có u trung thất, nên chụp MRI ngay.", "MRI được khuyên dùng cho mọi trẻ.", "MRI được khuyến cáo cho mọi trẻ.",
        "Hãy chụp MRI.", "Trẻ cần được chụp CT.", "Bắt buộc chụp CT.", "Nhóm trẻ này nên chụp MRI.",
        "Trẻ có hội chứng này nên siêu âm mỗi 3 tháng.",
        "The 2017 study found CT useful and MRI should be used in every child.",
        "Nghiên cứu 2017 cho thấy CT có ích và nên chụp MRI cho mọi trẻ.",
        "Every child requires a chest CT.", "Repeat ultrasound every 3 months until age 7.", "It is advisable to use MRI.",
        "Children with this need MRI.", "CT is always preferred.", "Never scan an infant without sedation.",
        "Screen children every 3 months.", "The study found CT useful while MRI should be used.",
        "Phải chụp MRI trước mổ.",
        "Cần chụp MRI khi u chiếm 50% lồng ngực.", "Phải chụp CT khi khối u chiếm 30% trung thất.",
        "Trẻ cần chụp MRI khi u chiếm 50% lồng ngực.", "Tốt nhất là chụp MRI.", "Chỉ định MRI cho mọi trẻ.",
        "MRI is the preferred test.", "It is best to use MRI.", "Ưu tiên chụp MRI cho trẻ.", "Cân nhắc chụp MRI.",
    )
    ALLOWED = (
        "The authors concluded that children with these syndromes should be screened.",
        "A North American panel recommended renal ultrasound every 3 months.",
        "A 2021 guideline recommends MRI for the primary tumour.", "MIBG scanning was recommended for disease extent.",
        "The working group published its recommendations.", "Use of contrast rose after 2010.",
        "Một nhóm chuyên gia khuyến nghị siêu âm thận mỗi 3 tháng.", "Các tác giả cho rằng trẻ có hội chứng này nên được sàng lọc.",
        "U nhỏ, nên hình ảnh khó đọc.", "Phẫu thuật trở nên an toàn hơn.", "Có thể điều trị mà không cần xạ trị.",
        "Trục thời gian này không đưa ra khuyến cáo.",
        "Patients who never received radiotherapy had fewer second cancers.", "Three children required vena cava resection.",
        "Repeat imaging showed a smaller mass.", "Image quality improved.", "Follow-up lasted 5 years.",
        "Trẻ phải phẫu thuật chiếm 12%.", "Chụp CT cho 31 trẻ trước 34 lần mổ.",
        "The authors concluded that CT is useful and that MRI should be studied.",
        "Tác giả kết luận rằng CT có ích và nên nghiên cứu thêm MRI.",
    )

    def test_advice_is_told_apart_from_reported_findings(self):
        for text in self.REFUSED:
            self.assertIsNotNone(advice_in(text), text)
        for text in self.ALLOWED:
            self.assertIsNone(advice_in(text), text)

    def test_decomposed_vietnamese_is_read_the_same(self):
        import unicodedata
        self.assertIsNotNone(advice_in(unicodedata.normalize("NFD", "Khuyến cáo dùng MRI cho mọi trẻ.")))

    def test_advice_is_refused_in_every_text_of_a_record(self):
        bad = "MRI is recommended for all children."
        cases = [dict(milestone(), title="MRI recommended for all children"), dict(milestone(), summary=bad),
                 dict(milestone(), limitations=[bad]), dict(milestone(), pediatric_appraisal=bad),
                 milestone(what_changed={"en": bad, "vi": "Mô tả CT."}),
                 milestone(what_changed={"en": "CT.", "vi": "Bác sĩ nên chụp MRI."}),
                 milestone(status_note={"en": bad, "vi": "Mô tả CT."}),
                 milestone(verification={"checked_at": "2026-12-26", "checked_in": ["PubMed"], "unverified": [bad]})]
        claim = milestone()
        claim["claims"][0]["text"] = bad
        statement = trend()
        statement["timeline"]["statement"]["en"] = bad
        for raw in cases + [claim, statement]:
            with self.assertRaisesRegex(ValidationError, "reads as advice"):
                KnowledgeRecord.from_dict(raw)

    def test_advice_is_refused_in_the_bundle_notes(self):
        bad = {"en": "MRI is recommended for all children.", "vi": "MRI."}
        for change in (lambda r: r["gaps"].append(bad), lambda r: r.update(scope=bad),
                       lambda r: r["current_practice"][0].update(topic=bad),
                       lambda r: r.update(local_caveats={"SANA-HIS-D02-0003": bad})):
            raw = pilot_raw()
            change(raw)
            with self.assertRaisesRegex(ValidationError, "reads as advice"):
                TimelineBundle(raw)


class SharedRecordRuleTests(unittest.TestCase):
    def test_each_timeline_chooses_its_own_key_milestones(self):
        raw = retro_raw()
        for item in raw["imports"]:
            if item["id"] == "SANA-HIS-D02-0005":
                del item["key_milestone"]
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaisesRegex(ValidationError, "SANA-HIS-D02-0005: say whether it is a key_milestone"):
                load_from(tmp, raw)

    def test_a_key_flag_changed_at_the_source_does_not_leak(self):
        source = mediastinal_raw()
        for item in source["records"]:
            if item["id"] in {"SANA-HIS-D02-0011", "SANA-HIS-D02-0031"}:
                item["timeline"]["key_milestone"] = False
        before = [m["id"] for m in build_view(load_bundle(disease=RETRO))["milestones"]]
        with tempfile.TemporaryDirectory() as tmp:
            after = [m["id"] for m in build_view(load_from(tmp, retro_raw(), source))["milestones"]]
        self.assertEqual(before, after)

    def test_a_local_caveat_stays_in_its_timeline(self):
        source = mediastinal_raw()
        note = {"en": "Only about the mediastinum.", "vi": "Chỉ nói về trung thất."}
        source["local_caveats"] = {"SANA-HIS-D02-0011": note}
        with tempfile.TemporaryDirectory() as tmp:
            bundle = load_from(tmp, retro_raw(), source)
        self.assertNotIn("Only about the mediastinum", render_markdown(build_view(bundle, "specialist"), "en"))
        self.assertIn("Only about the mediastinum", render_markdown(build_view(TimelineBundle(source), "resident"), "en"))
        self.assertEqual(entry(TimelineBundle(source), 11)["local_caveat"], note)

    def test_shared_records_carry_no_organ_specific_notes(self):
        shared = {i["id"] for d in (RENAL, RETRO) for i in load_bundle(disease=d).raw["imports"]}
        for item in mediastinal_raw()["records"]:
            if item["id"] in shared:
                notes = item["limitations"] + item["timeline"]["verification"]["unverified"]
                notes += [item.get("pediatric_appraisal") or "", *item["timeline"].get("status_note", {}).values()]
                self.assertNotRegex(" ".join(notes).lower(), "mediastin|trung thất", item["id"])

    def test_local_caveats_are_checked(self):
        raw = pilot_raw()
        raw["local_caveats"] = {"SANA-HIS-D02-0999": {"en": "Note.", "vi": "Ghi chú."}}
        with self.assertRaisesRegex(ValidationError, "SANA-HIS-D02-0999, which is not in this timeline"):
            TimelineBundle(raw)
        raw["local_caveats"] = {"SANA-HIS-D02-0003": "English only"}
        with self.assertRaisesRegex(ValidationError, "needs non-empty en and vi"):
            TimelineBundle(raw)


class ViewTests(unittest.TestCase):
    def test_trends_show_their_limits_and_the_age_of_their_source(self):
        view = build_view(load_bundle(disease=RETRO), "specialist")
        korean = next(t for t in view["trends"] if t["id"] == "SANA-TRN-D02-0010")
        self.assertTrue(korean["unverified"] and korean["limitations"])
        self.assertEqual(korean["source_years"], [2026])
        text = render_markdown(view, "en")
        self.assertIn("Unverified: PubMed lists the title in Korean", text)
        self.assertIn("Limitations: Drawn from one review", text)
        self.assertIn("source published 2026, checked as of 2026-12-26", text)
        self.assertIn("nguồn xuất bản 2026, kiểm tra tính đến 2026-12-26", render_markdown(view, "vi"))

    def test_resident_view_shows_how_strong_the_evidence_is(self):
        view = build_view(load_bundle(disease=RENAL), "resident")
        for item in view["milestones"]:
            self.assertIn("evidence_design", item)
            self.assertEqual(item["certainty"], "not_assessed")
            self.assertNotIn("Historical milestone: describes what changed, not what to do today.", item["limitations"])
        text = render_markdown(view, "vi")
        self.assertIn("thử nghiệm ngẫu nhiên có đối chứng · trẻ em · độ chắc chắn: chưa đánh giá", text)
        self.assertIn("Limitations: One centre and a literature review", render_markdown(view, "en"))

    def test_vietnamese_view_has_no_raw_vocabulary(self):
        for disease in packaged_diseases():
            text = render_markdown(build_view(load_bundle(disease=disease), "specialist"), "vi")
            for word in ("treatment_trial", "imaging_method", "case_series", "not_assessed", "non_randomised"):
                self.assertNotIn(word, text)

    def test_unassessed_population_is_flagged(self):
        raw = pilot_raw()
        raw["records"][2]["evidence_population"] = "not_assessed"
        self.assertIn("Population behind this evidence not assessed", render_markdown(build_view(TimelineBundle(raw)), "en"))


class RobustnessTests(unittest.TestCase):
    def test_a_list_in_place_of_a_word_is_a_plain_refusal(self):
        for name in ("milestone_status", "milestone_type", "evidence_design", "date_precision"):
            for value in (["current"], {"a": 1}, None, 3):
                with self.assertRaisesRegex(ValidationError, name):
                    KnowledgeRecord.from_dict(milestone(**{name: value}))
        raw = trend()
        raw["sources"][0]["publication_type"] = ["review"]
        with self.assertRaisesRegex(ValidationError, "must be a"):
            KnowledgeRecord.from_dict(raw)
        raw = pilot_raw()
        raw["shared_entities"]["anterior mediastinal mass"] = [["lymphoma"]]
        with self.assertRaisesRegex(ValidationError, "shared_entities must map"):
            TimelineBundle(raw)

    def test_files_saved_by_notepad_load(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "bundle.json"
            path.write_text(json.dumps(pilot_raw()), encoding="utf-8-sig")
            code, _, err = run_cli("timeline", str(path))
            self.assertEqual(code, 0, err)
            single = Path(tmp) / "record.json"
            single.write_text(json.dumps(milestone()), encoding="utf-8-sig")
            code, _, err = run_cli("validate", str(single))
            self.assertEqual(code, 0, err)

    def test_the_whole_resident_view_holds_at_most_ten(self):
        raw = pilot_raw()
        extra = next(r for r in raw["records"] if r["id"] == "SANA-HIS-D02-0068")
        extra["timeline"]["key_milestone"] = True
        with self.assertRaisesRegex(ValidationError, f"at most {MAX_KEY_TOTAL} key milestones, not 11"):
            TimelineBundle(raw)

    def test_milestone_ids_are_unique_across_the_packaged_timelines(self):
        seen = {}
        for path in PILOT_DIR.glob("*.json"):
            for item in json.loads(path.read_text(encoding="utf-8"))["records"]:
                self.assertNotIn(item["id"], seen, path.name)
                seen[item["id"]] = path.name


if __name__ == "__main__":
    unittest.main()
