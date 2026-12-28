"""The Vietnamese view reads in Vietnamese, says it is an unreviewed AI draft, and keeps the English."""
import json
from pathlib import Path
import re
import tempfile
import unittest

from sana_kernel.models import ValidationError
from sana_kernel.timeline import PILOT_DIR, TimelineBundle, build_view, load_bundle, packaged_diseases, render_markdown
from sana_kernel.timeline_vi import figures, translation_problems

TRANSLATED = ("peds-mediastinal-tumour", "peds-renal-tumour", "peds-retroperitoneal-tumour",
              "peds-intussusception", "peds-pyloric-stenosis", "peds-hip-dysplasia",
              "peds-pneumonia", "peds-appendicitis", "peds-uti-reflux",
              "peds-malrotation", "peds-necrotising-enterocolitis", "peds-ivh-prematurity",
              "peds-hirschsprung", "peds-biliary-atresia", "peds-choledochal-cyst", "peds-oesophageal-atresia")


def vi_file(disease):
    return json.loads((PILOT_DIR / "vi" / f"{disease}.json").read_text(encoding="utf-8"))


class PackagedTranslationTests(unittest.TestCase):
    def test_nothing_a_vietnamese_reader_sees_is_left_untranslated(self):
        for disease in TRANSLATED:
            bundle = load_bundle(disease=disease)
            for view in ("resident", "specialist"):
                for entity in (None, *bundle.entities):
                    built = build_view(bundle, view, entity=entity)
                    self.assertEqual(built["translation"]["untranslated"], 0, (disease, view, entity))
                    text = render_markdown(built, "vi")
                    self.assertNotIn("chưa dịch", text)
                    # The words left in English are names, paper titles and drug names, not our own labels.
                    for english in ("Draft appraisal", "Only the abstract", "all mediastinal", "all renal",
                                    "all retroperitoneal", "Limitations", "Unverified"):
                        self.assertNotIn(english, text)

    def test_every_translation_belongs_to_a_text_still_in_use(self):
        for disease in TRANSLATED:
            raw, used = json.loads((PILOT_DIR / f"{disease}.json").read_text(encoding="utf-8")), set()
            for r in raw["records"]:
                used.update((r["title"], r.get("pediatric_appraisal"), *r["limitations"],
                             *r["timeline"]["verification"].get("unverified", [])))
            self.assertEqual(set(vi_file(disease)["texts"]), used - {None, ""})
            self.assertEqual(set(vi_file(disease)["groups"]), set(raw["shared_entities"]))

    def test_the_same_english_has_the_same_vietnamese_everywhere(self):
        seen = {}
        for disease in TRANSLATED:
            for english, vietnamese in vi_file(disease)["texts"].items():
                self.assertEqual(seen.setdefault(english, vietnamese), vietnamese)

    def test_packaged_with_the_library(self):
        config = (Path(__file__).parents[1] / "pyproject.toml").read_text(encoding="utf-8")
        self.assertIn('"timelines/vi/*.json"', config)
        self.assertEqual([d for d in packaged_diseases() if d == "vi"], [])


class ViewTests(unittest.TestCase):
    def test_translations_are_marked_as_unreviewed_drafts(self):
        for view in ("resident", "specialist"):
            built = build_view(load_bundle(), view)
            self.assertEqual(built["translation"]["status"], "AI_DRAFT_UNREVIEWED")
            self.assertIn("bản dịch nháp do AI làm, chưa có người duyệt", render_markdown(built, "vi"))
            self.assertIn("AI draft translation that nobody has reviewed", render_markdown(built, "both"))
            self.assertNotIn("draft translation", render_markdown(built, "en"))

    def test_english_stays_available(self):
        built = build_view(load_bundle(), "specialist")
        entry = next(m for m in built["milestones"] if m["id"] == "SANA-HIS-D02-0009")
        self.assertEqual(entry["title"], "Anti-GD2 immunotherapy for high-risk neuroblastoma (2010)")
        vi, both, en = (render_markdown(built, lang) for lang in ("vi", "both", "en"))
        self.assertIn(f"Tiêu đề gốc tiếng Anh: {entry['title']}", vi)
        self.assertIn(f"## {entry['event_date']} · {entry['vi']['title']}\n", vi)
        self.assertIn(f"{entry['title']} / {entry['vi']['title']}", both)
        self.assertIn(f"## {entry['event_date']} · {entry['title']}\n", en)
        self.assertNotIn(entry["vi"]["title"], en)

    def test_a_shared_record_brings_its_translation(self):
        built = build_view(load_bundle(disease="peds-retroperitoneal-tumour"), "specialist")
        shared = [m for m in built["milestones"] if m["imported_from"]]
        self.assertTrue(shared and all(m["vi"]["title"] for m in shared))

    def test_a_changed_english_text_drops_its_old_translation(self):
        raw = json.loads((PILOT_DIR / "peds-mediastinal-tumour.json").read_text(encoding="utf-8"))
        raw["records"][1]["title"] = "Staging of neuroblastoma proposed for children (1971)"
        built = build_view(TimelineBundle(raw), "specialist")
        self.assertGreaterEqual(built["translation"]["untranslated"], 1)
        self.assertIn("Staging of neuroblastoma proposed for children (1971) (chưa dịch)", render_markdown(built, "vi"))

    def test_a_timeline_without_translations_still_shows(self):
        raw = json.loads((PILOT_DIR / "peds-mediastinal-tumour.json").read_text(encoding="utf-8"))
        raw["disease_id"] = "another-disease"
        for r in raw["records"]:
            r["timeline"]["disease_id"] = "another-disease"
        built = build_view(TimelineBundle(raw), "specialist")
        self.assertGreater(built["translation"]["untranslated"], 100)
        self.assertIn("(chưa dịch)", render_markdown(built, "vi"))
        self.assertNotIn("chưa dịch", render_markdown(built, "en"))


class CheckTests(unittest.TestCase):
    def test_figures_are_compared_across_the_two_ways_of_writing_them(self):
        self.assertEqual(figures("18.5 years, 1,234 cases, stage II to III"),
                         figures("18,5 tuổi, 1.234 ca, giai đoạn II đến III", vietnamese=True))
        self.assertNotEqual(figures("79.5%"), figures("79,6%", vietnamese=True))
        self.assertNotEqual(figures("stage II"), figures("giai đoạn III", vietnamese=True))

    def test_a_translation_that_changes_the_meaning_is_refused(self):
        for english, vietnamese, problem in (
                ("In 21 patients.", "Ở 12 bệnh nhân.", "figures"),
                ("Figures may be affected.", "Số liệu bị ảnh hưởng.", "hedges"),
                ("Treatment was not randomised.", "Điều trị được phân ngẫu nhiên.", "'not'"),
                ("Preoperative radiotherapy reduced tumour rupture.", "Xạ trị trước mổ không làm giảm vỡ u.", "'not'"),
                ("Neither trial showed a benefit.", "Cả hai thử nghiệm cho thấy lợi ích.", "'not'"),
                ("The drug didn't help.", "Thuốc có ích.", "'not'"),
                ("Preoperative radiotherapy reduced tumour rupture.", "Xạ trị trước mổ có thể làm giảm vỡ u.", "hedges"),
                ("May affect children too.", "Ảnh hưởng cả trẻ em.", "hedges"),
                ("This possibly reduced relapse.", "Điều này làm giảm tái phát.", "hedges"),
                ("The data suggest a benefit.", "Dữ liệu cho thấy lợi ích.", "hedges"),
                ("A study of radiotherapy.", "Nghiên cứu sớm nhất về xạ trị.", "priority"),
                ("CT system (1973)", "Hệ thống CT đầu tiên (1973)", "priority"),
                ("MRI was used.", "Nên chụp MRI.", "advice")):
            self.assertTrue(any(problem in p for p in translation_problems(english, vietnamese)), vietnamese)

    def test_a_bad_translation_file_is_refused_with_its_name(self):
        raw = json.loads((PILOT_DIR / "peds-mediastinal-tumour.json").read_text(encoding="utf-8"))
        good = vi_file("peds-mediastinal-tumour")
        title = raw["records"][0]["title"]
        for change in ({"translation_status": "REVIEWED"}, {"schema": "x"}, {"disease_id": "x"}, {"translated_at": 5},
                       {"texts": []}, {"texts": {title: ""}}, {"texts": {title: "Báo cáo (1972)"}}, {"extra": 1}):
            with tempfile.TemporaryDirectory() as folder:
                (Path(folder) / "vi").mkdir()
                (Path(folder) / "vi" / "peds-mediastinal-tumour.json").write_text(
                    json.dumps({**good, **change}), encoding="utf-8")
                with self.assertRaisesRegex(ValidationError, re.escape("translation peds-mediastinal-tumour.json")):
                    TimelineBundle(raw, base_dir=folder)


if __name__ == "__main__":
    unittest.main()
