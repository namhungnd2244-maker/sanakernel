# CME lessons for the 200 report conditions / Bài CME cho 200 bệnh lý của kết quả mẫu

**DRAFT, AI-assisted, for Hung to change. / BẢN NHÁP, có AI hỗ trợ, để Hưng điều chỉnh.**

One lesson per condition of the report templates (`web/report-data.js` with `web/reports/*.js`), for paediatric radiology residents. Each lesson explains the template's descriptive terms, the classification in current use (or says there is none), the look-alikes and their distinguishing findings, and the common pitfalls. The condition id is the lesson's key (`condition`). Each batch is one file in `web/cme/` and one PR. The 28 earlier lessons in `web/cme-lessons.js` stay.

Mỗi bệnh lý của kết quả mẫu có một bài, dành cho bác sĩ nội trú chẩn đoán hình ảnh nhi. Bài giải thích thuật ngữ mô tả trong mẫu, phân loại đang dùng (hoặc nói rõ là không có), bệnh dễ nhầm và dấu hiệu phân biệt, và các bẫy thường gặp. Mã bệnh lý là khóa chung của bài (`condition`). Mỗi đợt là một tệp trong `web/cme/` và một PR.

| Batch / Đợt | File / Tệp | Condition ids / Mã bệnh lý | Status / Trạng thái |
|---|---|---|---|
| 1 | `web/cme/c01.js` | `hydronephrosis`, `vur`, `ivh`, `neuroblastoma`, `ddh`, `choledochal`, `physeal-injury`, `lung-malformation`, `torsion`, `malrotation` | in progress / đang làm |
| 2 | `web/cme/c02.js` | `appendicitis`, `intussusception`, `pyloric`, `adenitis`, `nec`, `obstruction`, `swallowed`, `contrast-studies`, `hirschsprung`, `bowel-atresia` | planned / dự kiến |
| 3 | `web/cme/c03.js` | `anorectal`, `oesophageal-atresia`, `abdominal-wall`, `ibd`, `meckel`, `gastroenteritis`, `constipation`, `reflux`, `iga-vasculitis`, `spleen` | planned / dự kiến |
| 4 | `web/cme/c04.js` | `oesophagus`, `stomach`, `duplication-cyst`, `omental-infarction`, `biliary-atresia`, `gallstones`, `liver-focal`, `pancreatitis`, `mrcp`, `dengue` | planned / dự kiến |
| 5 | `web/cme/c05.js` | `portal-hypertension`, `fatty-liver`, `liver-transplant`, `parasitic`, `uti`, `stones-kidney`, `duplex`, `mcdk`, `renal-tumour`, `puv` | planned / dự kiến |
| 6 | `web/cme/c06.js` | `nephrotic`, `adrenal-newborn`, `cystic-kidney`, `renovascular`, `kidney-transplant`, `neurogenic-bladder`, `hus`, `urachus`, `neonatal-rvt`, `appendix-testis` | planned / dự kiến |
| 7 | `web/cme/c07.js` | `epididymitis`, `undescended`, `hernia`, `varicocele`, `ovarian-torsion`, `ovarian-cyst`, `hematocolpos`, `precocious-puberty`, `dsd`, `effusion-us` | planned / dự kiến |
| 8 | `web/cme/c08.js` | `pneumonia`, `bronchiolitis`, `foreign-body`, `pneumothorax`, `neonatal-chest`, `tuberculosis`, `cdh`, `asthma`, `bpd`, `bronchiectasis` | planned / dự kiến |
| 9 | `web/cme/c09.js` | `cystic-fibrosis`, `breast-mass`, `pectus-excavatum`, `child-ild`, `pulmonary-embolism`, `chylothorax`, `croup`, `choanal-atresia`, `laryngeal-airway`, `vsd` | planned / dự kiến |
| 10 | `web/cme/c10.js` | `asd`, `pda`, `cyanotic`, `coarctation`, `avsd`, `pulmonary-stenosis`, `kawasaki`, `pericardial`, `pphn`, `myocarditis` | planned / dự kiến |
| 11 | `web/cme/c11.js` | `rhd`, `vascular-ring`, `cardiomyopathy`, `endocarditis`, `tapvr`, `pulmonary-hypertension`, `hlhs`, `aortopathy`, `coronary-anomaly`, `pvl` | planned / dự kiến |
| 12 | `web/cme/c12.js` | `dysraphism`, `head-trauma`, `hydrocephalus`, `brain-tumour`, `brain-infection`, `hie`, `epilepsy`, `spine-mr`, `abusive-head-trauma`, `stroke` | planned / dự kiến |
| 13 | `web/cme/c13.js` | `craniosynostosis`, `nf1`, `headache`, `myelitis`, `incidental-brain`, `csvt`, `bess`, `brain-malformation`, `vein-of-galen`, `tuberous-sclerosis` | planned / dự kiến |
| 14 | `web/cme/c14.js` | `demyelination`, `leukodystrophy`, `pituitary`, `hypoglycaemia-kernicterus`, `spinal-cord-tumour`, `congenital-cmv`, `cerebral-palsy`, `sinus-mastoid`, `orbital-cellulitis`, `retinoblastoma` | planned / dự kiến |
| 15 | `web/cme/c15.js` | `hearing-loss`, `cholesteatoma`, `nasal-mass`, `neck-cyst`, `neck-nodes`, `torticollis`, `thyroid`, `salivary`, `deep-neck-infection`, `hip-effusion` | planned / dự kiến |
| 16 | `web/cme/c16.js` | `soft-tissue`, `hip-xr`, `bone-lesion`, `osteomyelitis-mr`, `perthes`, `scfe`, `rickets`, `bone-sarcoma`, `jia`, `knee-ocd` | planned / dự kiến |
| 17 | `web/cme/c17.js` | `scoliosis`, `bone-age`, `spondylolysis`, `skeletal-dysplasia`, `tarsal-coalition`, `lymphatic-malformation`, `pyomyositis`, `knee-injury`, `apophysitis`, `dermatomyositis` | planned / dự kiến |
| 18 | `web/cme/c18.js` | `trauma-abdomen`, `fracture`, `spine-trauma`, `abuse-skeletal`, `scrotal-trauma`, `orbital-fracture`, `mediastinal-mass`, `lymphoma`, `rhabdomyosarcoma`, `germ-cell` | planned / dự kiến |
| 19 | `web/cme/c19.js` | `lch`, `leukaemia`, `hepatoblastoma`, `lung-metastases`, `ptld`, `phaeochromocytoma`, `sickle-cell`, `thalassaemia`, `haemophilia`, `dvt` | planned / dự kiến |
| 20 | `web/cme/c20.js` | `ir-intussusception`, `ir-drainage`, `ir-chestdrain`, `ir-sclerotherapy`, `ir-access`, `ir-biopsy`, `ir-embolisation`, `ir-biliary`, `ir-oesophagus`, `incidental-abdomen` | planned / dự kiến |

## The bar every lesson meets / Chuẩn mà mọi bài phải đạt

> **On hold (2026-12-28 23:05 VN).** Hung read the model lesson and said it is not yet at the CME
> standard; he will send a standard CME sample. Until it arrives, the bar below and the model lesson
> `cme-tpl-neuroblastoma` are on hold: no further lessons, no pull request, no reading copy. The bar
> will be rewritten from his sample. / **Tạm dừng.** Anh Hưng đánh giá bài mẫu chưa đạt chuẩn CME và sẽ
> gửi bài chuẩn; chuẩn dưới đây và bài mẫu tạm dừng cho đến khi có bài chuẩn của anh.

Hung asked for a core knowledge asset in which the reader can see the writer's thinking (2026-12-28).
The model is `cme-tpl-neuroblastoma` in `web/cme/c01.js`. Each lesson:

1. **One governing idea**, the insight an experienced paediatric radiologist has and a resident lacks,
   stated in the title and carried through. Neuroblastoma: *it wraps, Wilms pushes; and the stage is
   written in your report.* Let the disease decide the shape; no fixed outline.
2. **Explains why**: the anatomy, embryology or physiology that makes the sign, so it can be derived,
   not memorised (sympathetic tissue around the vessels and roots, hence encasement and foramina).
3. **Teaches the reasoning**: what to look at first, which finding changes the probability, what
   changes management, what to write in the report and what not to claim ("L2", never "unresectable").
4. **Look-alikes** compared on the few findings that truly separate them, in one short table
   (`table`), with the cases where the rule fails and what to write when the answer stays uncertain
   (Wilms tumour in the cava, intrarenal neuroblastoma, mesoblastic nephroma under one year).
5. **Honest about disagreement and about the size of the evidence**: when sources disagree, say so,
   cite both, and say which is larger (IDRFs: one centre of 106 children against a European cohort of
   534 and a meta-analysis of 1132). Look for the larger or later evidence before leaning on one series.
   Say what a classification covers and when it does not apply (INRGSS is set before treatment).
6. **Classifications** by their proper name and version, cited to the original or current source
   (`classifications`); levels of evidence on every reference, marked `level_by: "AI"` unless the
   source states its own.
7. **Questions** are single best answer, from described images, with wrong options a thoughtful
   resident might pick, and a reason for every option (`reasons`) on imaging grounds.
8. **Continuous prose that carries an argument** (`prose`): each paragraph makes a point, with the
   reference number in the sentence it supports and the quoted words under it (`cites`). A sentence
   without a number is the writer's own reasoning, and the page says so. Lists only for real lists.
   A longer synthesis goes in a `reason` box. No invented cases, experience or anecdotes.
9. **Vietnamese** written by a specialist for Vietnamese readers, not translated line by line;
   English equally natural.
10. **Sources**: an open CC BY article where there is one (figures allowed); otherwise PubMed
    abstracts, quoted briefly (45 words at most) and cited as abstracts. Every quotation is checked
    word for word (`scripts/cme_check_sources.py`). A template that looks wrong is reported, not taught.
11. **Links** (`links`): the condition id, the look-alike condition ids, the variants explained.
12. **Self-review**: after drafting, read it as a demanding senior: cut anything generic that could
    stand in any lesson, check each claim against its source, ask what a senior would raise that the
    lesson leaves out, rewrite. A claim that no quotable source supports is named and left out
    (the marrow limit for MS, the size limits of the COG observation study).
13. **Practice that follows from evidence**: when the lesson says what to do (watch or operate, which
    test next), it states the evidence for that practice, with its limits (age, size, triggers), and
    the questions agree with it.

All lessons stay marked as AI drafts not reviewed by a doctor. They carry no CME credit.

## Drafts / Bản nháp

A lesson is written as a compact draft and built with `scripts/cme_build.py web/cme/cNN.js draft.json`.
Fields: `condition`, `compares`, `variants`, `pmc` (optional open article) with `article` (its design
and level), `refs` (PubMed numbers, or `pmc` for a further open article, with design and level;
details come from the templates' `refs` or from `meta`),
`classifications`, `title`, `needs`, `keywords`, `outcomes`, `sections` (blocks:
`{"p": [en, vi], "c": [[ref, quote], ...]}` for a paragraph with `[ref]` marks,
`{"table": {"cap": [en, vi], "head": [...], "rows": [[...]]}}`, `[en, vi, quote, ref]`,
`{"reason": [en, vi]}`, `{"fig": n, "p": [en, vi]}`, `{"ask": [..], "ans": [..]}`),
`points`, `questions` (`s`, `o`, `a`, `out`, `w`, `why`, `q`, `r`). The id becomes `cme-tpl-<condition>`.
