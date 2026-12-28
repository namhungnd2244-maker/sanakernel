"""Report templates, the reader's own wording, pinned figures and shared cases."""
import base64
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import unittest

from sana_kernel.cases import Cases
from sana_kernel.community import CommunityError
from sana_kernel.reports import ReportDesk, check_templates, merge_parts, part_files, read_part, read_shipped, tokens

from report_line_subjects import NOT_ORGAN_LINES, SUBJECTS

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"
DATA = read_shipped(WEB / "report-data.js")


class TemplateTests(unittest.TestCase):
    def test_every_template_can_be_filled_in_both_languages(self):
        counted = check_templates(DATA)
        self.assertGreaterEqual(counted["variants"], 750)
        self.assertGreaterEqual(counted["quotes"], 1200)
        self.assertEqual({exam["mod"] for exam in DATA["exams"]}, {"us", "echo", "xr", "fl", "ct", "mr", "ir"})

    def test_the_files_in_reports_are_loaded_and_replace_by_id(self):
        html = (WEB / "index.html").read_text(encoding="utf-8")
        files = part_files(WEB / "report-data.js")
        self.assertTrue(files)
        place = html.index('src="./report-data.js"')
        for path in files:
            self.assertGreater(html.index(f'src="./reports/{path.name}"'), place, path.name)
        base = read_shipped(WEB / "report-data.js", parts=False)
        merged = merge_parts(base, [{"conditions": [{**base["conditions"][0], "name": ["New", "Mới"]}, {**base["conditions"][0], "id": "added"}], "refs": {}}])
        self.assertEqual((merged["conditions"][0]["name"], merged["conditions"][-1]["id"], len(merged["conditions"])), (["New", "Mới"], "added", len(base["conditions"]) + 1))
        self.assertEqual(base["conditions"][0]["name"], read_shipped(WEB / "report-data.js", parts=False)["conditions"][0]["name"])

    def test_every_new_condition_cites_its_sources(self):
        # A rewritten or new condition says where its numbers come from: at least three quoted notes and a next step.
        for path in part_files(WEB / "report-data.js"):
            part = read_part(path)
            for condition in part["conditions"]:
                with self.subTest(condition["id"]):
                    self.assertGreaterEqual(sum("quote" in note for note in condition["notes"]), 3)
                    self.assertGreaterEqual(len(condition["variants"]), 3)
                    self.assertTrue({"ctx", "ddx", "next"} <= {note["kind"] for note in condition["notes"]})
                    for note in condition["notes"]:
                        if "quote" in note:
                            self.assertLessEqual(len(note["quote"].split()), 45, "a quotation stays short")

    def test_batch_one_covers_the_digestive_tract(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"hirschsprung", "malrotation", "nec", "bowel-atresia", "anorectal", "oesophageal-atresia", "cdh", "abdominal-wall", "ibd", "meckel", "gastroenteritis", "constipation", "reflux", "dengue"}, ids)
        # The ids that other pages may link to stay valid after a rewrite.
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        self.assertLessEqual({"malrotation/volvulus", "malrotation/noVolvulus", "nec/us", "nec/xr"}, variants)

    def test_batch_two_covers_the_chest(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"asthma", "bronchiolitis", "pneumonia", "effusion-us", "tuberculosis", "foreign-body", "pneumothorax", "neonatal-chest", "bpd", "lung-malformation", "bronchiectasis"}, ids)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        kept = {"pneumonia/lobar", "pneumonia/broncho", "pneumonia/round", "pneumonia/complicated", "pneumonia/ct", "bronchiolitis/typical", "foreign-body/trapping", "foreign-body/normal",
                "pneumothorax/simple", "pneumothorax/tension", "neonatal-chest/rds", "neonatal-chest/ttn", "neonatal-chest/mas", "neonatal-chest/cdh", "neonatal-chest/tubes",
                "tuberculosis/primary", "tuberculosis/miliary", "effusion-us/simple", "effusion-us/complex", "lung-malformation/cpam", "lung-malformation/sequestration"}
        self.assertLessEqual(kept, variants)

    def test_batch_three_covers_the_urinary_tract(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"uti", "vur", "hydronephrosis", "puv", "duplex", "mcdk", "stones-kidney", "nephrotic", "undescended", "ovarian-torsion", "varicocele", "appendix-testis", "epididymitis"}, ids)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        kept = {"uti/pyelo", "uti/abscess", "uti/cystitis", "hydronephrosis/p1", "hydronephrosis/p2", "hydronephrosis/p3", "hydronephrosis/upj", "puv/typical", "duplex/ureterocele", "mcdk/typical",
                "stones-kidney/stone", "undescended/inguinal", "undescended/notseen", "ovarian-torsion/acute", "varicocele/grade", "appendix-testis/acute", "epididymitis/simple", "epididymitis/orchitis", "epididymitis/abscess"}
        self.assertLessEqual(kept, variants)
        # A finding on one side never sits beside the normal line of that same side.
        exams = {exam["id"]: exam for exam in DATA["exams"]}
        for condition in DATA["conditions"]:
            for variant in condition["variants"]:
                lines = [name for name, _ in exams[variant["exam"]]["lines"]]
                if variant["exam"] in {"us-urinary", "fl-vcug", "us-cevus"} and "{side}" in variant["set"].get("right", ["", ""])[0]:
                    with self.subTest(f"{condition['id']}/{variant['id']}"):
                        self.assertTrue("left" in variant["set"] or "left" in variant["drop"] or "left" not in lines)

    def test_batch_four_covers_the_brain(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"ivh", "pvl", "hie", "head-trauma", "abusive-head-trauma", "hydrocephalus", "brain-infection", "epilepsy", "stroke", "craniosynostosis", "nf1", "headache"}, ids)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        kept = {"ivh/g1", "ivh/g2", "ivh/g3", "ivh/g4", "ivh/phh", "pvl/echogenic", "pvl/cystic", "hie/central", "hie/watershed", "hie/stroke",
                "head-trauma/epidural", "head-trauma/subdural", "head-trauma/contusion", "head-trauma/fracture", "hydrocephalus/obstructive", "hydrocephalus/shunt",
                "brain-infection/abscess", "brain-infection/encephalitis", "brain-infection/adem", "brain-infection/meningitis", "epilepsy/fcd", "epilepsy/mts", "epilepsy/tsc", "brain-tumour/posterior"}
        self.assertLessEqual(kept, variants)
        self.assertIn("us-skull", {exam["id"] for exam in DATA["exams"]})

    def test_batch_five_covers_the_spine_head_and_neck(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"dysraphism", "spine-mr", "myelitis", "spine-trauma", "torticollis", "neck-cyst", "neck-nodes", "croup", "thyroid", "sinus-mastoid", "salivary"}, ids)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        kept = {"dysraphism/tethered", "dysraphism/dimple", "spine-mr/tethered", "spine-mr/discitis", "spine-mr/compression", "torticollis/typical",
                "neck-cyst/thyroglossal", "neck-cyst/branchial", "neck-cyst/lymphatic", "neck-nodes/reactive", "neck-nodes/abscess", "neck-nodes/suspicious",
                "croup/croup", "croup/retro", "croup/ctabscess", "thyroid/nodule", "thyroid/thyroiditis", "sinus-mastoid/orbital", "sinus-mastoid/mastoid"}
        self.assertLessEqual(kept, variants)
        self.assertLessEqual({"xr-neck", "xr-cspine"}, {exam["id"] for exam in DATA["exams"]})

    def test_batch_six_covers_bones_and_joints(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"ddh", "hip-effusion", "perthes", "scfe", "osteomyelitis-mr", "fracture", "physeal-injury", "abuse-skeletal", "rickets",
                              "bone-lesion", "bone-sarcoma", "jia", "knee-ocd", "soft-tissue"}, ids)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        kept = {"ddh/g2a", "ddh/g2b", "ddh/g34", "hip-effusion/simple", "hip-effusion/septic", "osteomyelitis-mr/osteomyelitis", "osteomyelitis-mr/tumour",
                "fracture/torus", "fracture/supracondylar", "fracture/salter", "fracture/toddler", "fracture/occult", "bone-lesion/osteomyelitis",
                "bone-lesion/rickets", "bone-lesion/benign", "bone-lesion/aggressive", "soft-tissue/haemangioma", "soft-tissue/venous", "soft-tissue/abscess",
                "hip-xr/ddh", "hip-xr/perthes", "hip-xr/scfe"}
        self.assertLessEqual(kept, variants)
        self.assertLessEqual({"xr-survey", "us-synovial"}, {exam["id"] for exam in DATA["exams"]})

    def test_batch_seven_covers_the_heart(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"vsd", "asd", "pda", "avsd", "cyanotic", "coarctation", "pulmonary-stenosis", "kawasaki", "pericardial", "pphn", "myocarditis", "rhd"}, ids)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        kept = {"vsd/small", "vsd/large", "asd/secundum", "asd/pfo", "pda/preterm", "pda/child", "cyanotic/tof", "cyanotic/tga", "coarctation/typical",
                "avsd/complete", "pulmonary-stenosis/valve", "kawasaki/coronary", "pericardial/effusion", "pphn/typical"}
        self.assertLessEqual(kept, variants)
        self.assertIn("mr-heart", {exam["id"] for exam in DATA["exams"]})

    def test_batch_eight_covers_tumours_and_blood(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"renal-tumour", "neuroblastoma", "adrenal-newborn", "mediastinal-mass", "lymphoma", "rhabdomyosarcoma", "germ-cell", "lch",
                              "leukaemia", "sickle-cell", "thalassaemia", "haemophilia"}, ids)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        self.assertLessEqual({"renal-tumour/wilms", "renal-tumour/neuroblastoma", "renal-tumour/haemorrhage"}, variants)
        self.assertLessEqual({"us-tcd", "mr-iron"}, {exam["id"] for exam in DATA["exams"]})
        regions = (WEB / "reports.js").read_text(encoding="utf-8")
        for region in {condition["region"] for condition in DATA["conditions"]}:
            self.assertIn(f"{region}: [", regions, region)

    def test_batch_nine_covers_the_liver_and_abdominal_trauma(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"choledochal", "biliary-atresia", "gallstones", "liver-focal", "hepatoblastoma", "pancreatitis", "trauma-abdomen",
                              "portal-hypertension", "fatty-liver", "liver-transplant"}, ids)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        kept = {"choledochal/type1", "choledochal/type4", "biliary-atresia/suspected", "biliary-atresia/nosign", "gallstones/stones", "gallstones/cholecystitis",
                "liver-focal/abscess", "liver-focal/tumour", "liver-focal/haemangioma", "pancreatitis/acute", "pancreatitis/pseudocyst",
                "trauma-abdomen/fast", "trauma-abdomen/spleen", "trauma-abdomen/liver", "trauma-abdomen/kidney"}
        self.assertLessEqual(kept, variants)
        self.assertIn("us-liver-doppler", {exam["id"] for exam in DATA["exams"]})

    def test_batch_ten_covers_intervention_and_incidental_findings(self):
        conditions = {condition["id"]: condition for condition in DATA["conditions"]}
        self.assertLessEqual({"incidental-brain", "incidental-abdomen"}, set(conditions))
        for cid in ("ir-intussusception", "ir-drainage", "ir-chestdrain", "ir-sclerotherapy", "ir-access", "ir-biopsy", "ir-embolisation", "ir-biliary", "ir-oesophagus"):
            self.assertGreaterEqual(len(conditions[cid]["variants"]), 3, cid)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        kept = {"ir-intussusception/success", "ir-intussusception/failed", "ir-drainage/drain", "ir-drainage/aspiration", "ir-chestdrain/drain",
                "ir-sclerotherapy/venous", "ir-sclerotherapy/lymphatic", "ir-access/picc", "ir-biopsy/biopsy", "ir-embolisation/arterial",
                "ir-biliary/ptbd", "ir-oesophagus/dilatation"}
        self.assertLessEqual(kept, variants)

    def test_batch_eleven_deepens_the_thin_digestive_templates(self):
        conditions = {condition["id"]: condition for condition in DATA["conditions"]}
        for cid in ("appendicitis", "intussusception", "pyloric", "adenitis", "obstruction", "swallowed", "contrast-studies"):
            self.assertGreaterEqual(sum("quote" in note for note in conditions[cid]["notes"]), 5, cid)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        self.assertLessEqual({"appendicitis/normal", "appendicitis/equivocal", "intussusception/recurrence", "pyloric/newborn", "adenitis/normal-nodes",
                              "obstruction/us", "swallowed/battery-passed", "contrast-studies/meconium"}, variants)

    def test_batch_twelve_deepens_genital_hip_brain_and_mrcp(self):
        conditions = {condition["id"]: condition for condition in DATA["conditions"]}
        for cid in ("torsion", "hernia", "ovarian-cyst", "hematocolpos", "hip-xr", "brain-tumour", "mrcp"):
            self.assertGreaterEqual(len(conditions[cid]["variants"]), 3, cid)
            self.assertGreaterEqual(sum("quote" in note for note in conditions[cid]["notes"]), 5, cid)
        variants = {f"{condition['id']}/{variant['id']}" for condition in DATA["conditions"] for variant in condition["variants"]}
        self.assertLessEqual({"torsion/whirlpool", "hernia/ovary", "ovarian-cyst/neonatal", "hematocolpos/ohvira", "hip-xr/scfe-frog",
                              "brain-tumour/dipg", "brain-tumour/posterior", "mrcp/psc"}, variants)

    def test_batch_thirteen_adds_conditions_that_had_no_template(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"scoliosis", "bone-age", "precocious-puberty", "orbital-cellulitis", "deep-neck-infection", "iga-vasculitis",
                              "cystic-kidney", "csvt", "bess", "cystic-fibrosis", "dvt"}, ids)
        self.assertLessEqual({"xr-spine", "xr-hand", "mr-chest", "us-venous"}, {exam["id"] for exam in DATA["exams"]})

    def test_batch_fourteen_adds_more_new_conditions(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"spondylolysis", "renovascular", "breast-mass", "skeletal-dysplasia", "spleen", "retinoblastoma",
                              "tarsal-coalition", "lymphatic-malformation"}, ids)
        self.assertLessEqual({"us-renal-doppler", "us-breast", "us-eye"}, {exam["id"] for exam in DATA["exams"]})

    def test_batch_fifteen_adds_more_new_conditions(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"brain-malformation", "vein-of-galen", "pectus-excavatum", "vascular-ring", "kidney-transplant",
                              "neurogenic-bladder", "pyomyositis", "hearing-loss"}, ids)
        self.assertLessEqual({"us-renal-transplant", "ct-temporal", "mr-iac"}, {exam["id"] for exam in DATA["exams"]})

    def test_batch_sixteen_adds_more_new_conditions(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"tuberous-sclerosis", "demyelination", "leukodystrophy", "child-ild", "pulmonary-embolism",
                              "cardiomyopathy", "knee-injury", "oesophagus"}, ids)
        self.assertIn("mr-knee", {exam["id"] for exam in DATA["exams"]})

    def test_batch_seventeen_adds_more_new_conditions(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"apophysitis", "hus", "stomach", "duplication-cyst", "omental-infarction", "pituitary", "urachus",
                              "neonatal-rvt", "dermatomyositis", "endocarditis"}, ids)

    def test_batch_eighteen_adds_more_new_conditions(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"choanal-atresia", "dsd", "parasitic", "hypoglycaemia-kernicterus", "chylothorax", "tapvr",
                              "pulmonary-hypertension", "hlhs", "spinal-cord-tumour", "laryngeal-airway"}, ids)

    def test_batch_nineteen_brings_the_library_to_two_hundred_conditions(self):
        ids = {condition["id"] for condition in DATA["conditions"]}
        self.assertLessEqual({"congenital-cmv", "cerebral-palsy", "scrotal-trauma", "orbital-fracture", "cholesteatoma", "nasal-mass",
                              "lung-metastases", "ptld", "aortopathy", "coronary-anomaly", "phaeochromocytoma"}, ids)
        self.assertGreaterEqual(len(ids), 200)

    def test_every_exam_line_has_a_subject(self):
        # A new exam line needs its words in tests/report_line_subjects.py, so the next test can watch it.
        for exam in DATA["exams"]:
            for key, _ in exam["lines"]:
                if key not in NOT_ORGAN_LINES:
                    self.assertTrue(SUBJECTS.get(exam["id"], {}).get(key), f"{exam['id']}/{key} has no subject words")

    def test_a_finding_does_not_write_over_an_organ(self):
        # A variant that writes its finding over an exam line must still say something about that
        # line's organ, in that line or elsewhere in the report; otherwise the copied report leaves
        # the organ out without saying so (once: an adrenal mass written over "Spleen, kidneys and adrenal glands").
        exams = {exam["id"]: exam for exam in DATA["exams"]}
        sides = {"right", "left", "right kidney", "left kidney", "right ovary", "left ovary"}
        missing = []
        for condition in DATA["conditions"]:
            for variant in condition["variants"]:
                own, drop = variant.get("set", {}), set(variant.get("drop", []))
                report = " ".join((own[key] if key in own else text)[0] for key, text in exams[variant["exam"]]["lines"] if key not in drop).lower()
                for key, text in own.items():
                    line = text[0].lower()
                    for group in SUBJECTS.get(variant["exam"], {}).get(key, []):
                        if any(word in line for word in group):
                            continue
                        if any(word in sides for word in group) and ("{side}" in line or "{opp}" in line):
                            continue
                        if any(word in report for word in group if word not in sides):
                            continue
                        missing.append(f"{condition['id']}/{variant['id']} {key}: {group[0]}")
        self.assertEqual(missing, [])

    def test_damaged_templates_are_found(self):
        self.assertEqual(tokens("a {b} {c|d {e} f|} g {x|{y|z}}"), ({"b", "e"}, [3, 2, 2]))
        for text in ("{open", "close}", "{two words}", "{a {b}}"):
            with self.subTest(text), self.assertRaises(ValueError):
                tokens(text)
        for change in (lambda d: d["conditions"][0]["variants"][0]["end"][0].__setitem__(1, "không có chỗ trống"),
                       lambda d: d["conditions"][0]["variants"][0]["set"].__setitem__("no such line", ["a", "b"]),
                       lambda d: d["conditions"][0]["notes"][1].__setitem__("ref", "1"), lambda d: d["conditions"].append(d["conditions"][0])):
            broken = json.loads(json.dumps(DATA))
            change(broken)
            with self.assertRaises(ValueError):
                check_templates(broken)

    def test_a_normal_line_does_not_contradict_the_finding(self):
        # Pairs that once stood together in a report and must not again.
        variants = {f"{condition['id']}/{variant['id']}": variant for condition in DATA["conditions"] for variant in condition["variants"]}
        for name, line in {"torsion/necrotic": "epididymis", "pneumothorax/simple": "lungs", "cyanotic/tof": "valves", "appendicitis/local": "bowel", "ovarian-cyst/simple": "right",
                           "hie/watershed": "dwi", "pulmonary-stenosis/valve": "valves", "fracture/supracondylar": "soft"}.items():
            self.assertIn(line, variants[name]["set"], name)
        self.assertIn("appendix", variants["pyloric/typical"]["drop"])
        self.assertNotIn("thân não: tín hiệu bình thường", variants["brain-tumour/posterior"]["set"]["deep"][1])
        # Each contrast study starts from its own route, not from the first one on a list.
        for name, route in {"vcug": "ống thông bàng quang", "ugi": "đường uống", "enema": "trực tràng"}.items():
            self.assertRegex(variants[f"contrast-studies/{name}"]["set"]["technique"][1], r"đưa qua \{?" + route)
        self.assertIn("stool", variants["obstruction/small"]["drop"])

    def test_a_grade_is_never_copied_by_accident(self):
        # A grade follows from measurements, so its list starts empty; the copy then says that a blank is left.
        for condition in DATA["conditions"]:
            for variant in condition["variants"]:
                for text in [*(pair for pair in variant["set"].values()), *variant["end"]]:
                    for side in text:
                        with self.subTest(f"{condition['id']}/{variant['id']}"):
                            self.assertNotRegex(side, r"(AAST|TI-RADS|PRETEXT|IHDI|Salter-Harris|màng trong|respiratory distress)[^{}]*\{(I|1)\|")

    def test_the_first_choices_agree_with_each_other(self):
        variants = {f"{condition['id']}/{variant['id']}": variant for condition in DATA["conditions"] for variant in condition["variants"]}
        self.assertTrue(variants["trauma-abdomen/fast"]["set"]["fluid"][1].startswith("{Không có dịch tự do|"))
        self.assertTrue(variants["trauma-abdomen/fast"]["end"][0][1].startswith("{Không có dịch tự do"))
        # Batch 7 rewrote these three; the findings' first choices still describe the same case as the conclusion's.
        self.assertIn("Thông liên thất phần buồng nhận", variants["avsd/complete"]["set"]["ventricular"][1])
        self.assertIn("hẹp phễu {và van |}", variants["cyanotic/tof"]["set"]["outflow"][1])
        self.assertIn("{tại phễu và van|", variants["cyanotic/tof"]["end"][0][1])
        self.assertIn("{dạng giảm, mạch đập thấp|", variants["coarctation/typical"]["set"]["function"][1])

    def test_enhancement_is_not_described_without_contrast(self):
        lines = {exam["id"]: dict(exam["lines"]) for exam in DATA["exams"]}
        for condition in DATA["conditions"]:
            for variant in condition["variants"]:
                technique = variant["set"].get("technique") or lines[variant["exam"]].get("technique")
                if not technique or "technique" in variant["drop"]:
                    continue
                found = " ".join(pair[0] for key, pair in variant["set"].items() if key != "technique")
                if re.search(r"enhanc", found, re.I) and re.search(r"\{,? ?without contrast\|", technique[0], re.I):
                    self.fail(f"{condition['id']}/{variant['id']}: enhancement, but the technique starts without contrast")

    def test_emergencies_say_what_to_do(self):
        for condition in DATA["conditions"]:
            with self.subTest(condition["id"]):
                self.assertTrue(any(note["kind"] == "next" for note in condition["notes"]))
                self.assertTrue(condition["fig"])

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_copied_text_is_complete_in_both_languages(self):
        script = r"""
            const fs = require("node:fs"), assert = require("node:assert");
            global.window = { addEventListener() {}, history: { state: null, pushState() {} }, scrollTo() {} };
            const nodes = {}, node = (id) => nodes[id] = nodes[id] || { innerHTML: "", addEventListener() {} };
            global.document = { getElementById: node, documentElement: { lang: "vi" }, querySelectorAll: () => [], querySelector: () => null };
            let copied = "";
            Object.defineProperty(globalThis, "navigator", { value: { clipboard: { writeText: async (text) => { copied = text; } } }, configurable: true });
            eval(fs.readFileSync("web/report-data.js", "utf8"));
            for (const part of PARTS) eval(fs.readFileSync(part, "utf8"));
            eval(fs.readFileSync("web/reports-books.js", "utf8"));
            eval(fs.readFileSync("web/normals-data.js", "utf8"));
            eval(fs.readFileSync("web/normals.js", "utf8"));
            eval(fs.readFileSync("web/reports.js", "utf8"));
            for (const name of ["links", "terms", "related"]) eval(fs.readFileSync(`web/${name}.js`, "utf8"));
            const pair = (value) => value.join("|");
            const relations = window.SANA_RELATED({ bi: pair, esc: String, templates: () => page.conditions(), lessons: () => [] });
            const page = window.SANA_REPORT_PAGE({ bi: pair, esc: String, fold: (text) => text.toLowerCase(), heading: pair, rule: pair, notice: pair, ask: null, isLocal: () => false, connected: async () => {}, safeLink: () => "", gallery: null, relations: () => relations });
            const press = (name, value) => page.click({ closest: (selector) => (selector === `[data-${name}]` ? { dataset: { [name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase())]: value } } : null) });
            (async () => {
              let count = 0;
              const all = CHOSEN;
              for (const chosen of all) for (const [side, first, second] of [["vi", "MÔ TẢ", "KẾT LUẬN"], ["en", "FINDINGS", "CONCLUSION"]]) {
                page.show(chosen);
                press("report-side", side);
                press("copy-report", "all");
                await null;
                assert(copied.includes(`${first}:`) && copied.includes(`${second}:`), chosen);
                assert(!/[{}|]|undefined|NaN| ,| \.| {2}/.test(copied), chosen + "\n" + copied);
                assert(copied.split("\r\n").length > 5, chosen);
                count += 1;
              }
              // A changed finding that the conclusion does not follow asks the reader to look again.
              page.show("fracture/supracondylar");
              press("report-side", "vi");
              assert(!nodes["report-frame"].innerHTML.includes("data-rechecked"));
              const pick = nodes["report-frame"].innerHTML.match(/data-pick="(\[\["I, không di lệch.*?#1)" aria/)[1];
              page.input({ dataset: { pick }, value: "1", id: "" });
              assert(nodes["report-frame"].innerHTML.includes("data-rechecked"));
              press("rechecked", "");
              assert(!nodes["report-frame"].innerHTML.includes("data-rechecked"));
              page.show("torsion/necrotic");
              press("report-side", "vi");
              page.input({ dataset: { side: "" }, value: "left", id: "" });
              press("copy-report", "end");
              await null;
              assert.match(copied, /^Xoắn tinh hoàn trái, /);
              assert(!copied.includes("KẾT LUẬN"));
              page.input({ dataset: {}, id: "report-plain", checked: true });
              press("copy-report", "end");
              await null;
              assert.match(copied, /^Xoan tinh hoan trai, .*De nghi/);
              console.log(count);
            })().catch((error) => { console.error(error); process.exit(1); });
        """
        chosen = [f"{one['id']}/{variant['id']}" for one in DATA["conditions"] for variant in one["variants"]] + [f"normal-{exam['id']}/normal" for exam in DATA["exams"]]
        parts = [str(path.relative_to(ROOT)).replace("\\", "/") for path in part_files(WEB / "report-data.js")]
        script = f"const PARTS = {json.dumps(parts)}, CHOSEN = {json.dumps(chosen)};" + script
        done = subprocess.run([shutil.which("node"), "-e", script], capture_output=True, text=True, encoding="utf-8", timeout=90, cwd=ROOT)
        self.assertEqual(done.returncode, 0, done.stderr[-2500:])
        self.assertEqual(int(done.stdout), 2 * (sum(len(condition["variants"]) for condition in DATA["conditions"]) + len(DATA["exams"])))


def figure(**changes):
    return {"image": "https://pmc-oa-opendata.s3.amazonaws.com/PMC1.1/a.jpg", "label": "Fig 1", "caption": "Whirlpool", "page": "https://example.org/", "key": "10.1/x", "pmcid": "PMC1",
            "licence": ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"], "article": {"title": "T", "by": "A", "in": "J", "year": 2020, "doi": "10.1/x", "pmid": "1"}, **changes}


class DeskTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = Path(tmp.name)
        self.desk = ReportDesk(self.folder / "reports.sqlite3")

    def test_reading_creates_nothing_and_own_templates_are_kept(self):
        self.assertEqual(self.desk.everything(), {"own": [], "pins": {}})
        self.assertFalse(self.desk.path.exists())
        saved = self.desk.save({"title": "Của tôi", "text": "SIÊU ÂM BÌU\r\nMÔ TẢ: …", "template": "torsion/early"})["own"][0]
        self.assertEqual(saved["text"], "SIÊU ÂM BÌU\nMÔ TẢ: …")
        self.assertEqual(self.desk.save({"id": saved["id"], "title": "Sửa", "text": "x", "template": "torsion/early"})["own"][0]["title"], "Sửa")
        self.assertEqual(self.desk.remove(saved["id"])["own"], [])

    def test_a_template_with_a_patient_in_it_is_refused(self):
        for text in ("Họ và tên: Nguyễn Văn A", "Mã bệnh nhân 123", "", "x" * 12001):
            with self.subTest(text[:20]), self.assertRaises(CommunityError):
                self.desk.save({"title": "T", "text": text, "template": "torsion/early"})

    def test_only_figures_of_the_open_collections_are_pinned(self):
        self.assertEqual([one["caption"] for one in self.desk.pin("torsion", figure())["pins"]["torsion"]], ["Whirlpool"])
        for wrong in (figure(image="https://example.org/a.jpg"), figure(licence=[]), figure(article=None), None):
            with self.assertRaises(CommunityError):
                self.desk.pin("torsion", wrong)
        self.assertEqual(self.desk.unpin("torsion", figure()["image"])["pins"], {})


def jpeg(segments=b""):
    return base64.b64encode(b"\xff\xd8" + b"\xff\xe0\x00\x10JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00" + segments + b"\xff\xda\x00\x02picture\xff\xd9").decode()


def case(**changes):
    return {"format": "SANA-CASE", "version": 1, "title": "Khối vùng cổ", "age": "infant", "modality": "ultrasound", "story": "Khối mềm", "question": "Chẩn đoán gì?", "name": "BS A",
            "no_patient_data": True, "may_share": True, "pictures": [{"note": "", "data": jpeg()}], **changes}


class CaseTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.cases = Cases(Path(tmp.name) / "cases.sqlite3")

    def test_a_case_travels_as_a_file_and_arrives_once(self):
        self.assertEqual(self.cases.list(), [])
        self.assertFalse(self.cases.path.exists())
        sent = self.cases.add(case())
        again = self.cases.add(json.loads(json.dumps(sent)))
        self.assertEqual((again["id"], again["pictures"]), (sent["id"], sent["pictures"]))
        self.assertEqual([(one["title"], one["pictures"]) for one in self.cases.list()], [("Khối vùng cổ", 1)])
        self.cases.remove(sent["id"])
        self.assertEqual(self.cases.list(), [])
        self.assertNotIn("Khối vùng cổ".encode(), self.cases.path.read_bytes())

    def test_what_could_name_a_patient_is_refused(self):
        exif, comment = b"\xff\xe1\x00\x08Exif\x00\x00", b"\xff\xfe\x00\x08Nguyen"
        for changes in ({"no_patient_data": False}, {"may_share": "yes"}, {"story": "Mã hồ sơ 123"}, {"question": "Gọi 0912345678"}, {"pictures": [{"data": jpeg(exif)}]}, {"pictures": [{"data": jpeg(comment)}]},
                        {"pictures": [{"note": "sinh 01/02/2020", "data": jpeg()}]}, {"pictures": []}, {"pictures": [{"data": jpeg()}] * 9}, {"pictures": [{"data": "not base64!"}]},
                        {"pictures": [{"data": base64.b64encode(b"\x89PNG").decode()}]}, {"age": "2020-01-01"}, {"modality": "x"}, {"format": "x"}, {"title": "a"}):
            with self.subTest(str(changes)[:60]), self.assertRaises(CommunityError):
                self.cases.add(case(**changes))
        self.assertEqual(self.cases.list(), [])

    def test_a_colour_profile_is_not_hidden_data(self):
        self.cases.add(case(pictures=[{"data": jpeg(b"\xff\xe2\x00\x10ICC_PROFILE\x00\x01\x01")}]))


class PromiseTests(unittest.TestCase):
    def read(self, name):
        return (WEB / name).read_text(encoding="utf-8")

    def test_the_pages_say_who_is_responsible(self):
        self.assertIn("chưa có bác sĩ thẩm định", self.read("reports.js"))
        self.assertIn("Phần không có mục *Bằng chứng* là kiến thức chung do AI soạn", self.read("reports.js"))
        about = self.read("about.js")
        for text in ("Phòng khám Nhi Kiddo", "891 Quang Trung", "không phải thiết bị y tế", "*Không dùng cookie*", "*không phải* sản phẩm của Anthropic", "Không tổ chức nào kể trên đã thẩm định"):
            self.assertIn(text, about)

    def test_book_quotations_are_short_and_belong_to_a_note(self):
        text = self.read("reports-books.js")
        data = json.loads(text.split("window.SANA_REPORT_BOOKS = ", 1)[1].rstrip().rstrip(";"))
        notes = {(condition["id"], note["text"][0]) for condition in DATA["conditions"] for note in condition["notes"]}
        shown = [one for one in data["entries"] if (one["condition"], one["note"]) in notes]
        self.assertTrue(shown)
        for one in data["entries"]:
            self.assertLessEqual(len(one["quote"].split()), 25, "a quotation from a protected book stays short")
            self.assertTrue(one["page"] or one["pdf"])
            self.assertTrue(data["books"][one["book"]]["title"] and data["books"][one["book"]]["editors"])

    def test_radiopaedia_is_linked_and_never_read(self):
        for path in [*WEB.rglob("*.js"), *(ROOT / "sana_kernel").glob("*.py")]:
            for found in re.findall(r"[a-z]*\.?radiopaedia\.org[^`\"' ]*", path.read_text(encoding="utf-8")):
                self.assertRegex(found, r"^radiopaedia\.org/search\?scope=(cases|articles)&q=", path.name)

    def test_the_image_of_a_real_case_is_never_sent(self):
        js = self.read("reports.js")
        self.assertEqual(re.findall(r"field\.files\[0\]", js), ["field.files[0]"])
        self.assertIn("compare.mine = URL.createObjectURL(field.files[0])", js)

    def test_the_new_pages_ask_only_the_local_server_and_store_nothing(self):
        for name in ("reports.js", "cases.js", "about.js"):
            self.assertNotRegex(self.read(name), r"\bfetch\(|localStorage|sessionStorage|indexedDB|style=|document\.cookie|XMLHttpRequest", name)


if __name__ == "__main__":
    unittest.main()
