# Report templates: target and batches / Kết quả mẫu: mục tiêu và các đợt

**DRAFT, AI-assisted, for Hung to change. / BẢN NHÁP, có AI hỗ trợ, để Hưng điều chỉnh.**

**Source / Nguồn:** the Documents page reads *Pediatric Radiology* from 2010 on, 4,849 articles on PubMed
(checked 2026-12-27), plus RadioGraphics, ECR EPOS, Radiology Assistant and CIRSE. Templates cite
PubMed abstracts: each cited note carries a short quotation checked against the abstract; the rest is
paraphrased, never copied. / Trang Tài liệu đọc tạp chí *Pediatric Radiology* từ 2010, 4.849 bài trên
PubMed, cùng RadioGraphics, ECR EPOS, Radiology Assistant và CIRSE. Mỗi ghi chú có trích dẫn kèm một câu
ngắn đối chiếu với tóm tắt PubMed; phần còn lại viết lại bằng lời mình, không chép.

## Target / Mục tiêu

| | Before / Trước | Target / Mục tiêu |
|---|---|---|
| Conditions / Bệnh lý | 82 | about 150 / khoảng 150 |
| Variants / Biến thể (giai đoạn, biến chứng, giống bệnh, âm tính) | 202 | about 550 / khoảng 550 |
| Quoted notes / Ghi chú có trích dẫn | 91 | about 450 / khoảng 450 |

Why this size / Vì sao: every row of `docs/timeline/top-100.md` (on main) that imaging reports on, plus about
40 common findings and incidental findings, with 3 to 5 variants each: typical, stages or complications,
a mimic, and a negative or equivocal result, because these are the reports written every day.
Mọi dòng của danh sách 100 bệnh có vai trò chẩn đoán hình ảnh, thêm khoảng 40 dấu hiệu thường gặp và
phát hiện tình cờ, mỗi bệnh 3 đến 5 biến thể: điển hình, giai đoạn hoặc biến chứng, bệnh giống, và kết
quả âm tính hoặc không kết luận được, vì đây là những phiếu viết hằng ngày.

Each new or rewritten condition has at least 3 variants, at least 3 quoted notes, and notes for the
clinical setting, differential and next step (checked by `tests/test_reports.py`).
Mỗi bệnh mới hoặc viết lại có ít nhất 3 biến thể, 3 ghi chú có trích dẫn, và có bối cảnh lâm sàng, chẩn
đoán phân biệt, hướng xử trí.

## How the files work / Cách tổ chức tệp

`web/report-data.js` stays as it is. Each batch adds one file in `web/reports/`, loaded after it in
`index.html`. A condition or exam there with the same id replaces the old one; a new id is added.
So batches do not edit the large file and conflict little with other work.
`web/report-data.js` giữ nguyên. Mỗi đợt thêm một tệp trong `web/reports/`, nạp sau tệp cũ. Bệnh lý
hoặc loại khảo sát trùng mã sẽ thay thế bản cũ; mã mới được thêm vào.

## Batches / Các đợt

| # | Area / Nhóm | Status / Trạng thái |
|---|---|---|
| 1 | Digestive tract, newborn and child / Tiêu hóa sơ sinh và trẻ em (+ dengue) | merged / đã gộp, PR #33 |
| 2 | Chest and airway / Ngực và đường thở | merged / đã gộp, PR #34 |
| 3 | Kidney, urinary tract, genital / Thận, tiết niệu, sinh dục | merged / đã gộp, PR #35 |
| 4 | Brain: newborn and child / Não sơ sinh và trẻ em | merged / đã gộp, PR #36 |
| 5 | Spine, head and neck / Cột sống, đầu mặt cổ | merged / đã gộp, PR #37 |
| 6 | Bones and joints / Cơ xương khớp | merged / đã gộp, PR #38 |
| 7 | Heart / Tim mạch | merged / đã gộp, PR #39 |
| 8 | Tumours and blood / U bướu, huyết học | merged / đã gộp, PR #40 |
| 9 | Liver, bile ducts, pancreas, trauma / Gan mật tụy, chấn thương | merged / đã gộp, PR #41 |
| 10 | Interventional radiology and incidental findings / Điện quang can thiệp và phát hiện tình cờ | merged / đã gộp, PR #42 |
| 11 | Digestive templates that were still thin (appendicitis, intussusception, pyloric stenosis, mesenteric adenitis, obstruction, swallowed objects, contrast studies) / Các mẫu tiêu hóa còn mỏng (ruột thừa, lồng ruột, hẹp môn vị, viêm hạch mạc treo, tắc ruột, dị vật nuốt, chụp cản quang) | merged / đã gộp, PR #43 |
| 12 | Genital, hip radiograph, brain tumour, MRCP (torsion, hernia, ovarian cyst, haematocolpos) / Sinh dục, X quang khớp háng, u não, MRCP (xoắn, thoát vị, nang buồng trứng, ứ máu âm đạo) | merged / đã gộp, PR #44 |
| 13 | New conditions: scoliosis, bone age, early puberty, orbital cellulitis, deep neck infection, IgA vasculitis, cystic kidney disease, sinovenous thrombosis, benign enlarged subarachnoid spaces, cystic fibrosis, deep vein thrombosis / Bệnh mới: vẹo cột sống, tuổi xương, dậy thì sớm, viêm mô tế bào hốc mắt, nhiễm trùng cổ sâu, viêm mạch IgA, bệnh thận dạng nang, huyết khối xoang tĩnh mạch não, giãn lành tính khoang dưới nhện, xơ nang, huyết khối tĩnh mạch sâu | merged / đã gộp, PR #45 |
| 14 | More new conditions: spondylolysis, renovascular hypertension, breast lump, skeletal dysplasia, spleen, retinoblastoma, tarsal coalition, lymphatic malformation / Thêm bệnh mới: khuyết eo đốt sống, tăng huyết áp do mạch thận, khối vú, loạn sản xương, lách, u nguyên bào võng mạc, dính khối xương cổ chân, dị dạng bạch huyết | merged / đã gộp, PR #46 |
| 15 | More new conditions: brain malformations, vein of Galen malformation, pectus excavatum, vascular rings, kidney transplant, neurogenic bladder, pyomyositis, inner ear for hearing loss / Thêm bệnh mới: dị tật não, dị dạng tĩnh mạch Galen, lõm ngực, vòng mạch, thận ghép, bàng quang thần kinh, viêm cơ mủ, tai trong khi giảm thính lực | merged / đã gộp, PR #47 |
| 16 | More new conditions: tuberous sclerosis, multiple sclerosis and MOG antibody disease, leukodystrophies, childhood interstitial lung disease, pulmonary embolism, cardiomyopathy, adolescent knee injuries, oesophageal disorders / Thêm bệnh mới: xơ cứng củ, xơ cứng rải rác và bệnh kháng thể MOG, loạn dưỡng chất trắng, bệnh phổi kẽ trẻ em, thuyên tắc phổi, bệnh cơ tim, chấn thương gối thiếu niên, bệnh thực quản | PR #48 |
| 17 | More new conditions: apophysitis, haemolytic uraemic syndrome, gastric volvulus and bezoar, duplication cyst, appendicitis mimics, pituitary, urachal remnants, neonatal renal vein thrombosis, juvenile dermatomyositis, endocarditis / Thêm bệnh mới: viêm điểm cốt hóa, hội chứng tan máu tăng urê máu, xoắn dạ dày và dị vật bã, nang đôi ống tiêu hóa, bệnh giống viêm ruột thừa, tuyến yên, di tích niệu rốn, huyết khối tĩnh mạch thận sơ sinh, viêm da cơ thiếu niên, viêm nội tâm mạc | PR #49 |
| 18 | More new conditions: choanal atresia, disorders of sex development, parasitic infections, neonatal hypoglycaemia and kernicterus, chylothorax, TAPVR, pulmonary hypertension, hypoplastic left heart and Fontan, spinal cord tumours, laryngeal airway / Thêm bệnh mới: teo lỗ mũi sau, rối loạn phát triển giới tính, nhiễm ký sinh trùng, hạ đường huyết sơ sinh và vàng da nhân, tràn dưỡng chấp, bất thường hồi lưu tĩnh mạch phổi, tăng áp phổi, thiểu sản tim trái và Fontan, u tủy sống, thanh quản và hạ thanh môn | PR #50 |
| 19 | Last new conditions, to reach 200: congenital CMV, cerebral palsy, scrotal trauma, orbital fractures, cholesteatoma, midline nasal masses, lung nodules in solid tumours, PTLD, aortic root dilatation, coronary anomalies, phaeochromocytoma / Những bệnh mới cuối cùng, đủ 200: nhiễm CMV bẩm sinh, bại não, chấn thương bìu, gãy hốc mắt, cholesteatoma, khối đường giữa mũi, nốt phổi ở trẻ có u đặc, bệnh tăng sinh lympho sau ghép, giãn gốc động mạch chủ, bất thường động mạch vành, u tủy thượng thận | this PR / PR này |
