// Report templates, batch 11: digestive conditions that were still thin, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 11,
"prepared": "2026-12-27",
"exams": [],
"labels": {},
"conditions": [
{
"id": "appendicitis",
"region": "gi",
"urgent": 3,
"name": [
"Acute appendicitis",
"Viêm ruột thừa cấp"
],
"also": "đau hố chậu phải; ruột thừa mủ; ruột thừa hoại tử; viêm phúc mạc; áp xe ruột thừa",
"fig": "appendicitis",
"variants": [
{
"id": "simple",
"exam": "us-abdomen",
"name": [
"Uncomplicated",
"Chưa biến chứng"
],
"set": {
"appendix": [
"Appendix {in the right iliac fossa|retrocaecal|pelvic}, not compressible, outer diameter {d} mm, layers preserved, increased wall flow, {no appendicolith|appendicolith {d2} mm}.",
"Ruột thừa ở {hố chậu phải|sau manh tràng|tiểu khung}, đè không xẹp, đường kính ngoài {d} mm, còn cấu trúc lớp, tăng tưới máu thành, {không có sỏi phân|có sỏi phân {d2} mm}."
],
"nodes": [
"Echogenic fat around the appendix. A few reactive mesenteric nodes.",
"Mỡ quanh ruột thừa tăng âm. Vài hạch mạc treo phản ứng."
]
},
"drop": [],
"end": [
[
"Acute appendicitis, no sign of perforation. Surgical consultation advised.",
"Viêm ruột thừa cấp, chưa thấy dấu hiệu thủng. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "suppurative",
"exam": "us-abdomen",
"name": [
"Suppurative",
"Ruột thừa mủ"
],
"set": {
"appendix": [
"Appendix {in the right iliac fossa|retrocaecal|pelvic}, not compressible, outer diameter {d} mm, lumen distended by echogenic fluid, wall {thick} mm with increased flow, layers {preserved|partly blurred}.",
"Ruột thừa ở {hố chậu phải|sau manh tràng|tiểu khung}, đè không xẹp, đường kính ngoài {d} mm, lòng căng chứa dịch hồi âm, thành dày {thick} mm, tăng tưới máu, cấu trúc lớp {còn rõ|mất một phần}."
],
"nodes": [
"Marked echogenic fat around the appendix, reactive mesenteric nodes.",
"Mỡ quanh ruột thừa tăng âm rõ, hạch mạc treo phản ứng."
],
"fluid": [
"Small amount of clear fluid next to the appendix.",
"Ít dịch trong cạnh ruột thừa."
]
},
"drop": [],
"end": [
[
"Acute appendicitis, probably suppurative, no sign of perforation. Urgent surgical consultation advised.",
"Viêm ruột thừa cấp, nghĩ nhiều ruột thừa mủ, chưa thấy dấu hiệu thủng. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "gangrenous",
"exam": "us-abdomen",
"name": [
"Gangrenous",
"Ruột thừa hoại tử"
],
"set": {
"appendix": [
"Appendix not compressible, outer diameter {d} mm, submucosal layer lost over a segment, no flow in that part of the wall, {no appendicolith|appendicolith {d2} mm}.",
"Ruột thừa đè không xẹp, đường kính ngoài {d} mm, mất lớp dưới niêm mạc một đoạn, đoạn thành này không còn tưới máu, {không có sỏi phân|có sỏi phân {d2} mm}."
],
"nodes": [
"Thick echogenic fat around the appendix. Mesenteric lymph nodes {not enlarged|enlarged, reactive}.",
"Mỡ quanh ruột thừa thâm nhiễm dày, tăng âm. Hạch mạc treo {không to|to, phản ứng}."
],
"fluid": [
"Fluid next to the appendix, {depth} mm.",
"Dịch cạnh ruột thừa, bề dày {depth} mm."
]
},
"drop": [],
"end": [
[
"Acute appendicitis with signs of gangrene, impending perforation. Urgent surgical consultation advised.",
"Viêm ruột thừa cấp có dấu hiệu hoại tử, dọa thủng. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "local",
"exam": "us-abdomen",
"name": [
"Perforated, localised peritonitis",
"Thủng, viêm phúc mạc khu trú"
],
"set": {
"appendix": [
"Appendix with an interrupted wall at {level}, outer diameter {d} mm, {no appendicolith|appendicolith {d2} mm, outside the lumen}.",
"Ruột thừa mất liên tục thành tại {level}, đường kính ngoài {d} mm, {không thấy sỏi phân|sỏi phân {d2} mm nằm ngoài lòng}."
],
"nodes": [
"Thick echogenic fat in the right iliac fossa, reactive mesenteric nodes.",
"Mỡ hố chậu phải thâm nhiễm dày, hạch mạc treo phản ứng."
],
"fluid": [
"Echogenic fluid in the right iliac fossa and pelvis, {depth} mm, no walled collection.",
"Dịch hồi âm ở hố chậu phải và tiểu khung, bề dày {depth} mm, chưa tạo ổ khu trú."
],
"bowel": [
"Loops next to the appendix with thickened walls and weak peristalsis. No obstruction, no intussusception.",
"Các quai ruột cạnh ruột thừa dày thành, giảm nhu động. Không tắc ruột, không lồng ruột."
]
},
"drop": [],
"end": [
[
"Perforated appendicitis with localised peritonitis. Urgent surgical consultation advised.",
"Viêm ruột thừa thủng, viêm phúc mạc khu trú. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "general",
"exam": "us-abdomen",
"name": [
"Generalised peritonitis",
"Viêm phúc mạc toàn thể"
],
"set": {
"bowel": [
"Dilated, fluid-filled loops with weak peristalsis, thickened walls.",
"Các quai ruột giãn, ứ dịch, nhu động yếu, thành dày."
],
"appendix": [
"Appendix {poorly seen|with an interrupted wall}, outer diameter {d} mm.",
"Ruột thừa {khó quan sát|mất liên tục thành}, đường kính ngoài {d} mm."
],
"nodes": [
"Diffusely echogenic mesentery and omentum.",
"Mạc treo và mạc nối tăng âm lan tỏa."
],
"fluid": [
"Echogenic fluid in several recesses: {right iliac fossa, pelvis and subhepatic space|the whole abdomen}, with septa.",
"Dịch hồi âm ở nhiều khoang: {hố chậu phải, tiểu khung và dưới gan|khắp ổ bụng}, có vách."
]
},
"drop": [],
"end": [
[
"Generalised peritonitis, probably from a perforated appendix. Urgent surgical consultation advised.",
"Viêm phúc mạc toàn thể, nghĩ nhiều do viêm ruột thừa thủng. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "abscess",
"exam": "us-abdomen",
"name": [
"Appendiceal abscess",
"Áp xe ruột thừa"
],
"set": {
"appendix": [
"Appendix {not clearly seen|partly seen, {d} mm}, {no appendicolith|appendicolith {d2} mm in the collection}.",
"Ruột thừa {không quan sát rõ|quan sát được một phần, {d} mm}, {không thấy sỏi phân|sỏi phân {d2} mm trong ổ tụ dịch}."
],
"fluid": [
"Walled collection {size} mm (about {vol} ml) at {level}, thick wall with increased flow, echogenic content{|, gas bubbles}. {Safe access|No safe access} for drainage.",
"Ổ tụ dịch có vỏ {size} mm (khoảng {vol} ml) tại {level}, thành dày tăng tưới máu, dịch hồi âm{|, có bóng khí}. {Có|Không có} đường vào an toàn để dẫn lưu."
],
"bowel": [
"Loops next to the collection with thickened walls. No obstruction.",
"Các quai ruột cạnh ổ tụ dịch dày thành. Không tắc ruột."
],
"nodes": [
"Echogenic fat around the collection, reactive mesenteric nodes.",
"Mỡ quanh ổ tụ dịch tăng âm, hạch mạc treo phản ứng."
]
},
"drop": [],
"end": [
[
"Appendiceal abscess {size} mm. Surgical and interventional radiology consultation advised.",
"Áp xe ruột thừa {size} mm. Đề nghị hội chẩn ngoại khoa và điện quang can thiệp."
]
]
},
{
"id": "mass",
"exam": "us-abdomen",
"name": [
"Appendiceal mass (phlegmon)",
"Đám quánh ruột thừa"
],
"set": {
"appendix": [
"Appendix in the centre of a conglomerate, {d} mm.",
"Ruột thừa nằm giữa một đám quánh, đường kính {d} mm."
],
"nodes": [
"Conglomerate {size} mm of thickened bowel loops, omentum and echogenic fat in the right iliac fossa, no liquid part. Mesenteric lymph nodes {not enlarged|enlarged, reactive}.",
"Khối kết tụ {size} mm gồm các quai ruột dày thành, mạc nối và mỡ tăng âm ở hố chậu phải, chưa có phần hóa dịch. Hạch mạc treo {không to|to, phản ứng}."
],
"bowel": [
"Bowel loops around the mass with thickened walls. No obstruction.",
"Các quai ruột quanh đám quánh dày thành. Không tắc ruột."
]
},
"drop": [],
"end": [
[
"Appendiceal mass {size} mm, no abscess yet. Surgical consultation and follow-up ultrasound advised.",
"Đám quánh ruột thừa {size} mm, chưa hóa áp xe. Đề nghị hội chẩn ngoại khoa và siêu âm theo dõi."
]
]
},
{
"id": "notseen",
"exam": "us-abdomen",
"name": [
"Appendix not seen, no indirect sign",
"Không thấy ruột thừa, không có dấu hiệu gián tiếp"
],
"set": {
"appendix": [
"Appendix not seen. No echogenic fat, no collection and no thickened loop in the right iliac fossa.",
"Không quan sát được ruột thừa. Hố chậu phải không có thâm nhiễm mỡ, không có ổ tụ dịch, không có quai ruột dày thành."
]
},
"drop": [],
"end": [
[
"Appendix not seen, no indirect sign of appendicitis. Clinical review, and repeat ultrasound if pain persists.",
"Không quan sát được ruột thừa, không có dấu hiệu gián tiếp của viêm ruột thừa. Đề nghị theo dõi lâm sàng, siêu âm lại nếu còn đau."
]
]
},
{
"id": "indirect",
"exam": "us-abdomen",
"name": [
"Appendix not seen, indirect signs",
"Không thấy ruột thừa, có dấu hiệu gián tiếp"
],
"set": {
"appendix": [
"Appendix not seen.",
"Không quan sát được ruột thừa."
],
"nodes": [
"Echogenic fat in the right iliac fossa, mesenteric nodes up to {d} mm.",
"Mỡ hố chậu phải tăng âm, hạch mạc treo lớn nhất {d} mm."
],
"fluid": [
"Free fluid in the {right iliac fossa|pelvis}, {depth} mm.",
"Dịch tự do ở {hố chậu phải|tiểu khung}, bề dày {depth} mm."
]
},
"drop": [],
"end": [
[
"Appendix not seen, but indirect signs suggest appendicitis. Surgical consultation; CT or MRI if the diagnosis stays open.",
"Không quan sát được ruột thừa nhưng có dấu hiệu gián tiếp gợi ý viêm ruột thừa. Đề nghị hội chẩn ngoại khoa; CLVT hoặc CHT nếu chưa rõ chẩn đoán."
]
]
},
{
"id": "ct-simple",
"exam": "ct-abdomen",
"name": [
"CT: uncomplicated",
"CLVT: chưa biến chứng"
],
"set": {
"bowel": [
"Appendix {d} mm in diameter, thickened enhancing wall, stranding of the surrounding fat, {no appendicolith|appendicolith {d2} mm}. No obstruction.",
"Ruột thừa đường kính {d} mm, thành dày, ngấm thuốc, thâm nhiễm mỡ xung quanh, {không có sỏi phân|có sỏi phân {d2} mm}. Không tắc ruột."
]
},
"drop": [],
"end": [
[
"Acute appendicitis, no perforation or collection. Surgical consultation advised.",
"Viêm ruột thừa cấp, chưa thủng, không có ổ tụ dịch. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "ct-abscess",
"exam": "ct-abdomen",
"name": [
"CT: perforated with abscess",
"CLVT: thủng, có áp xe"
],
"set": {
"bowel": [
"Appendix {d} mm with a defect of the wall, {no appendicolith|appendicolith {d2} mm outside the lumen}. Neighbouring loops thickened.",
"Ruột thừa {d} mm, mất liên tục thành, {không có sỏi phân|sỏi phân {d2} mm ngoài lòng}. Các quai ruột lân cận dày thành."
],
"fluid": [
"Rim-enhancing collection {size} mm at {level}, {without|with} gas. {No free air|Small free air bubbles}.",
"Ổ tụ dịch ngấm thuốc viền {size} mm tại {level}, {không có|có} khí. {Không có khí tự do|Có vài bóng khí tự do}."
]
},
"drop": [],
"end": [
[
"Perforated appendicitis with an abscess {size} mm. Urgent surgical and interventional radiology consultation advised.",
"Viêm ruột thừa thủng có áp xe {size} mm. Đề nghị hội chẩn ngoại khoa và điện quang can thiệp khẩn."
]
]
},
{
"id": "normal",
"exam": "us-abdomen",
"name": [
"Normal appendix seen",
"Thấy ruột thừa bình thường"
],
"set": {
"appendix": [
"Appendix seen {in the right iliac fossa|retrocaecal|pelvic} along its whole length, compressible, outer diameter {d} mm (6 mm or less), no wall flow, surrounding fat normal.",
"Thấy toàn bộ ruột thừa ở {hố chậu phải|sau manh tràng|tiểu khung}, đè xẹp, đường kính ngoài {d} mm (từ 6 mm trở xuống), thành không tăng tưới máu, mỡ xung quanh bình thường."
]
},
"drop": [],
"end": [
[
"Normal appendix. No sign of appendicitis.",
"Ruột thừa bình thường. Không có dấu hiệu viêm ruột thừa."
]
]
},
{
"id": "equivocal",
"exam": "us-abdomen",
"name": [
"Equivocal appendix (6 to 8 mm)",
"Ruột thừa nghi ngờ (6 đến 8 mm)"
],
"set": {
"appendix": [
"Appendix {partly compressible|not compressible}, outer diameter {d} mm, {no|mild} wall flow, {surrounding fat normal|slightly echogenic surrounding fat}; no appendicolith.",
"Ruột thừa {đè xẹp một phần|đè không xẹp}, đường kính ngoài {d} mm, {không tăng|tăng nhẹ} tưới máu thành, {mỡ xung quanh bình thường|mỡ xung quanh tăng âm nhẹ}; không có sỏi phân."
]
},
"drop": [],
"end": [
[
"Equivocal appendix of {d} mm without clear signs of inflammation. Clinical review; repeat ultrasound in 6 to 12 hours or MRI if pain persists.",
"Ruột thừa {d} mm chưa rõ dấu hiệu viêm. Đánh giá lại lâm sàng; siêu âm lại sau 6 đến 12 giờ hoặc cộng hưởng từ nếu còn đau."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Pain moving to the right lower abdomen, fever, vomiting. Under 5 years the picture is vague and perforation is frequent.",
"Đau chuyển xuống hố chậu phải, sốt, nôn. Dưới 5 tuổi bệnh cảnh không rõ và hay thủng."
]
},
{
"kind": "epi",
"text": [
"The most common surgical emergency in children.",
"Cấp cứu ngoại khoa thường gặp nhất ở trẻ em."
],
"ref": "28214369",
"quote": "Acute appendicitis (AA) is the most common surgical emergency in children."
},
{
"kind": "cut",
"text": [
"Diameter over 6 mm with a non-compressible appendix and echogenic fat. Diameter alone is not enough: a normal appendix filled with stool or gas can be larger.",
"Đường kính trên 6 mm, đè không xẹp và mỡ quanh tăng âm. Chỉ dựa vào đường kính là chưa đủ: ruột thừa bình thường chứa phân hoặc hơi có thể lớn hơn."
]
},
{
"kind": "ddx",
"text": [
"Mesenteric adenitis, ileocolitis, ovarian torsion, intussusception, Meckel diverticulitis, pneumonia of the lower lobe.",
"Viêm hạch mạc treo, viêm hồi manh tràng, xoắn buồng trứng, lồng ruột, viêm túi thừa Meckel, viêm phổi thùy dưới."
]
},
{
"kind": "trap",
"text": [
"Inflammation may involve only the tip. Follow the appendix to its blind end.",
"Có thể chỉ viêm đầu ruột thừa. Hãy theo dõi ruột thừa đến đầu tận."
]
},
{
"kind": "next",
"text": [
"Surgery is the usual treatment. For a mass or an abscess, starting without surgery had fewer complications in a meta-analysis, at the price of a longer stay.",
"Phẫu thuật là điều trị thông thường. Với đám quánh hoặc áp xe, một phân tích gộp cho thấy bắt đầu bằng điều trị không mổ ít biến chứng hơn, đổi lại nằm viện lâu hơn."
],
"ref": "32710216",
"quote": "NOT was associated with a lower overall complication rate … NOT led to increased length of stay"
},
{
"kind": "cut",
"text": [
"Revised ultrasound criteria classified 96.6% of cases correctly.",
"Tiêu chuẩn siêu âm hiệu chỉnh phân loại đúng 96,6% trường hợp."
],
"ref": "21409546",
"quote": "These values resulted in correctly classifying 96.6% of cases, with 1 (0.5%) false-negative and 6 (2.9%) false-positive studies."
},
{
"kind": "cut",
"text": [
"Appendicitis rose from 0.5% in score 1 to 100% in score 5b on the ultrasound score.",
"Tỉ lệ viêm ruột thừa tăng từ 0,5% ở điểm 1 lên 100% ở điểm 5b theo thang điểm siêu âm."
],
"ref": "26280638",
"quote": "Appendicitis frequency by Appy-Score stratum post-implementation was: 1 = 0.5%, 2 = 0%, 3 = 9.5%, 4 = 44%, 5a = 92.3%, and 5b = 100%."
},
{
"kind": "next",
"text": [
"With the ultrasound score, CT after ultrasound fell by 31%.",
"Với thang điểm siêu âm, chụp CLVT sau siêu âm giảm 31%."
],
"ref": "26280638",
"quote": "CT imaging after US decreased by 31% between pre- and post-implementation, 8.6% (106/1235) vs. 6.0% (41/686); P = 0.048)."
},
{
"kind": "cut",
"text": [
"For complicated appendicitis, a diameter over 6 mm was most sensitive (98%) and suspected perforation most specific (94%).",
"Với viêm ruột thừa biến chứng, đường kính trên 6 mm nhạy nhất (98%) và nghi thủng đặc hiệu nhất (94%)."
],
"ref": "31112397",
"quote": "For complicated appendicitis, an appendiceal diameter of more than 6 mm had the highest sensitivity (98%), while a sonographically suspected perforation showed the highest specificity (94%)."
},
{
"kind": "next",
"text": [
"When MRI showed no appendicitis, it gave another diagnosis in 37.2%.",
"Khi cộng hưởng từ không thấy viêm ruột thừa, nó đưa ra chẩn đoán khác ở 37,2%."
],
"ref": "30747595",
"quote": "Among patients with negative findings for appendicitis at MRI, an alternate diagnosis was provided in 113 of 304 patients (37.2%; 95% CI: 31.7%, 42.9%)."
},
{
"kind": "trap",
"text": [
"A negative point-of-care ultrasound is not enough to rule out appendicitis.",
"Siêu âm tại giường âm tính không đủ để loại trừ viêm ruột thừa."
],
"ref": "28214369",
"quote": "In ED patients suspected of AA, a positive ED-POCUS is diagnostic and obviates the need for CT or MRI while negative ED-POCUS is not enough to rule out AA."
}
],
"see": []
},
{
"id": "intussusception",
"region": "gi",
"urgent": 3,
"name": [
"Intussusception",
"Lồng ruột"
],
"also": "target sign; pseudokidney; đau bụng từng cơn; phân nhầy máu",
"fig": "intussusception",
"variants": [
{
"id": "ileocolic",
"exam": "us-abdomen",
"name": [
"Ileocolic, no sign of ischaemia",
"Hồi đại tràng, chưa có dấu hiệu thiếu máu"
],
"set": {
"bowel": [
"Target sign in the {right upper quadrant|right iliac fossa|epigastrium|left abdomen}, diameter {d} mm, containing fat and nodes. Flow present in the wall. No trapped fluid.",
"Hình bia ở {hạ sườn phải|hố chậu phải|thượng vị|bụng trái}, đường kính {d} mm, bên trong có mỡ và hạch. Thành ruột còn tưới máu. Không có dịch kẹt trong khối lồng."
],
"nodes": [
"No pathological lead point seen.",
"Không thấy điểm dẫn đầu bệnh lý."
],
"fluid": [
"{No free fluid|Small amount of clear free fluid}. No dilated small bowel.",
"{Không có dịch tự do|Ít dịch tự do trong}. Ruột non không giãn."
]
},
"drop": [],
"end": [
[
"Ileocolic intussusception, no sign of ischaemia. Suitable for enema reduction after surgical review.",
"Lồng ruột hồi đại tràng, chưa có dấu hiệu thiếu máu ruột. Có thể tháo lồng bằng hơi hoặc nước sau khi ngoại khoa khám."
]
]
},
{
"id": "complicated",
"exam": "us-abdomen",
"name": [
"Signs of ischaemia or obstruction",
"Có dấu hiệu thiếu máu hoặc tắc ruột"
],
"set": {
"bowel": [
"Target sign at {level}, diameter {d} mm, wall {thick} mm, {reduced|absent} flow, fluid trapped inside. Dilated small-bowel loops up to {d2} mm.",
"Hình bia tại {level}, đường kính {d} mm, thành dày {thick} mm, tưới máu {giảm|mất}, có dịch kẹt trong khối lồng. Quai ruột non giãn tới {d2} mm."
],
"fluid": [
"Free fluid {depth} mm, {clear|echogenic}. {No free air|Suspected free air}.",
"Dịch tự do {depth} mm, {trong|hồi âm}. {Không có khí tự do|Nghi có khí tự do}."
]
},
"drop": [],
"end": [
[
"Intussusception with signs of {bowel ischaemia|bowel obstruction}. Urgent surgical consultation before any attempt at reduction.",
"Lồng ruột có dấu hiệu {thiếu máu ruột|tắc ruột}. Đề nghị hội chẩn ngoại khoa cấp cứu trước khi tháo lồng."
]
]
},
{
"id": "leadpoint",
"exam": "us-abdomen",
"name": [
"With a lead point",
"Có điểm dẫn đầu"
],
"set": {
"bowel": [
"Target sign at {level}, diameter {d} mm. Inside it a {cyst|mass|polyp|blind-ending loop} {size} mm.",
"Hình bia tại {level}, đường kính {d} mm. Bên trong có {nang|khối|polyp|quai ruột bịt đầu} {size} mm."
]
},
"drop": [],
"end": [
[
"Intussusception with a pathological lead point, probably {a duplication cyst|a lymphoma|a polyp|a Meckel diverticulum}. Surgical consultation advised.",
"Lồng ruột có điểm dẫn đầu bệnh lý, nghĩ nhiều {nang ruột đôi|u lympho|polyp|túi thừa Meckel}. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "smallbowel",
"exam": "us-abdomen",
"name": [
"Transient small-bowel intussusception",
"Lồng ruột non thoáng qua"
],
"set": {
"bowel": [
"Small target {d} mm at {level}, length {len} mm, little fat, no nodes inside, normal wall and flow, disappearing during the examination.",
"Hình bia nhỏ {d} mm tại {level}, chiều dài {len} mm, ít mỡ, không có hạch bên trong, thành và tưới máu bình thường, tự hết trong lúc khảo sát."
]
},
"drop": [],
"end": [
[
"Transient small-bowel intussusception. Repeat ultrasound if symptoms persist.",
"Lồng ruột non thoáng qua. Siêu âm lại nếu còn triệu chứng."
]
]
},
{
"id": "after",
"exam": "us-abdomen",
"name": [
"After reduction",
"Sau tháo lồng"
],
"set": {
"bowel": [
"No target sign left. Swollen ileocaecal valve {d} mm. Fluid and gas pass into the ileum.",
"Không còn hình bia. Van hồi manh tràng phù nề {d} mm. Dịch và hơi qua được hồi tràng."
]
},
"drop": [],
"end": [
[
"No residual intussusception. Observe for early recurrence.",
"Không còn lồng ruột. Theo dõi tái phát sớm."
]
]
},
{
"id": "recurrence",
"exam": "us-abdomen",
"name": [
"Recurrence after reduction",
"Tái phát sau tháo lồng"
],
"set": {
"bowel": [
"Target sign again in the {right upper quadrant|right iliac fossa}, diameter {d} mm, {hours|days} after a successful reduction on {date}; {flow present, no trapped fluid|reduced flow}. {No|A} lead point seen.",
"Hình bia xuất hiện lại ở {hạ sườn phải|hố chậu phải}, đường kính {d} mm, {vài giờ|vài ngày} sau tháo lồng thành công ngày {date}; {có tưới máu, không có dịch kẹt|tưới máu giảm}. {Không thấy|Có} điểm khởi phát."
]
},
"drop": [],
"end": [
[
"Recurrent ileocolic intussusception{|, with a possible lead point}. Repeat enema reduction is usually possible; surgical review.",
"Lồng ruột hồi đại tràng tái phát{|, nghi có điểm khởi phát}. Thường có thể tháo lồng lại bằng thụt; hội chẩn ngoại khoa."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Crying in attacks, vomiting, later blood and mucus in the stool.",
"Khóc cơn, nôn, về sau đi tiêu phân nhầy máu."
]
},
{
"kind": "epi",
"text": [
"Mostly between 3 months and 5 years. A lead point is found in 10 to 25%.",
"Chủ yếu từ 3 tháng đến 5 tuổi. Có điểm dẫn đầu ở 10 đến 25%."
],
"ref": "39987626",
"quote": "Most cases are idiopathic, with 10-25 % associated with a pathologic mass or lead point. The most common age group affected includes those between 3 months to 5 years."
},
{
"kind": "cut",
"text": [
"Ileocolic: usually over 25 mm wide with fat and nodes inside. Small-bowel: usually under 20 mm and short.",
"Hồi đại tràng: thường rộng trên 25 mm, có mỡ và hạch bên trong. Ruột non: thường dưới 20 mm và ngắn."
]
},
{
"kind": "ddx",
"text": [
"Colitis, haematoma of the bowel wall, stool, volvulus.",
"Viêm đại tràng, tụ máu thành ruột, phân trong đại tràng, xoắn ruột."
]
},
{
"kind": "trap",
"text": [
"Search the whole abdomen: the head of the intussusception can reach the left side or the rectum.",
"Khảo sát toàn bộ ổ bụng: đầu khối lồng có thể đến bụng trái hoặc trực tràng."
]
},
{
"kind": "next",
"text": [
"Enema reduction under imaging guidance in a stable child. Surgery for peritonitis, free air, shock or failed reduction.",
"Tháo lồng dưới hướng dẫn hình ảnh khi trẻ ổn định. Phẫu thuật khi viêm phúc mạc, có khí tự do, sốc hoặc tháo không được."
],
"ref": "37665367",
"quote": "It may be adopted as the first-line nonsurgical treatment of pediatric intussusception."
},
{
"kind": "next",
"text": [
"Ultrasound is the preferred test, with high accuracy and no radiation.",
"Siêu âm là phương tiện được ưu tiên, chính xác cao và không có tia xạ."
],
"ref": "33084362",
"quote": "High diagnostic accuracy and lack of ionizing radiation make ultrasound (US) the preferred imaging modality for diagnosing intussusception."
},
{
"kind": "cut",
"text": [
"Mean diameter was 2.63 cm for ileocolic against 1.42 cm for small-bowel intussusception.",
"Đường kính trung bình 2,63 cm ở lồng hồi đại tràng so với 1,42 cm ở lồng ruột non."
],
"ref": "23801771",
"quote": "Mean lesion diameter was 2.63 cm (range, 1.3-4.0 cm) for ileocolic versus 1.42 cm (range, 0.8-3.0 cm) for small-bowel intussusception (P < .0001)."
},
{
"kind": "cut",
"text": [
"A fat core to wall thickness ratio over 1.0 meant ileocolic in all cases.",
"Tỉ lệ lõi mỡ trên bề dày thành trên 1,0 gặp ở mọi lồng hồi đại tràng."
],
"ref": "23801771",
"quote": "The ratio of inner fat core diameter to outer wall thickness was greater than 1.0 in all ileocolic intussusceptions and was less than 1.0 in all small-bowel intussusceptions (P < .0001)."
},
{
"kind": "ddx",
"text": [
"Transient small-bowel intussusception is small, short, moves normally and has no lead point.",
"Lồng ruột non thoáng qua nhỏ, ngắn, còn nhu động và không có điểm khởi phát."
],
"ref": "15467415",
"quote": "Typical US findings of the transient small bowel intussusception included 1) small size without wall swelling, 2) short segment, 3) preserved wall motion, and 4) absence of the lead point."
},
{
"kind": "trap",
"text": [
"Trapped fluid predicted failure, with only 25% success.",
"Dịch kẹt dự báo thất bại, tỉ lệ thành công chỉ 25%."
],
"ref": "10460334",
"quote": "The presence of trapped fluid predicted an unfavourable outcome, with a significantly lower success rate (25 %)."
},
{
"kind": "epi",
"text": [
"Point-of-care ultrasound was as accurate as radiology ultrasound.",
"Siêu âm tại giường chính xác tương đương siêu âm do bác sĩ điện quang thực hiện."
],
"ref": "31182360",
"quote": "Current evidence suggested POCUS has a high diagnostic accuracy for intussusception not significantly different from that of RADUS."
}
],
"see": []
},
{
"id": "pyloric",
"region": "gi",
"urgent": 2,
"name": [
"Hypertrophic pyloric stenosis",
"Hẹp phì đại môn vị"
],
"also": "nôn vọt; u cơ môn vị; olive",
"fig": "hypertrophic pyloric stenosis",
"variants": [
{
"id": "typical",
"exam": "us-abdomen",
"name": [
"Typical",
"Điển hình"
],
"set": {
"bowel": [
"Pylorus: muscle {thick} mm, channel length {len} mm, does not open during the examination. Stomach full of fluid with strong peristalsis.",
"Môn vị: lớp cơ dày {thick} mm, ống môn vị dài {len} mm, không mở trong lúc khảo sát. Dạ dày ứ dịch, tăng nhu động."
]
},
"drop": [
"appendix"
],
"end": [
[
"Hypertrophic pyloric stenosis. Correct fluids and electrolytes, paediatric surgical consultation advised.",
"Hẹp phì đại môn vị. Đề nghị bù dịch, điện giải và hội chẩn ngoại nhi."
]
]
},
{
"id": "borderline",
"exam": "us-abdomen",
"name": [
"Borderline",
"Giới hạn"
],
"set": {
"bowel": [
"Pylorus: muscle {thick} mm, channel length {len} mm, opens {from time to time|late}. Fluid passes into the duodenum.",
"Môn vị: lớp cơ dày {thick} mm, ống môn vị dài {len} mm, mở {từng lúc|muộn}. Dịch qua được tá tràng."
]
},
"drop": [
"appendix"
],
"end": [
[
"Borderline measurements, pylorospasm or early stenosis. Repeat ultrasound in 24 to 48 hours if vomiting continues.",
"Số đo giới hạn, co thắt môn vị hoặc hẹp giai đoạn sớm. Siêu âm lại sau 24 đến 48 giờ nếu còn nôn."
]
]
},
{
"id": "normal",
"exam": "us-abdomen",
"name": [
"Excluded",
"Loại trừ"
],
"set": {
"bowel": [
"Pylorus: muscle {thick} mm, opens normally, fluid passes into the duodenum. Superior mesenteric vessels in normal position.",
"Môn vị: lớp cơ {thick} mm, mở bình thường, dịch qua tá tràng tốt. Mạch mạc treo tràng trên ở vị trí bình thường."
]
},
"drop": [
"appendix"
],
"end": [
[
"No pyloric stenosis.",
"Không có hẹp phì đại môn vị."
]
]
},
{
"id": "newborn",
"exam": "us-abdomen",
"name": [
"Young newborn under 3 weeks",
"Trẻ sơ sinh dưới 3 tuần"
],
"set": {
"bowel": [
"Infant aged {n} days. Pylorus: muscle {thick} mm, channel length {len} mm, does not open during {time2} minutes of watching; gastric peristalsis {strong and retrograde|normal}.",
"Trẻ {n} ngày tuổi. Môn vị: lớp cơ dày {thick} mm, ống môn vị dài {len} mm, không mở trong {time2} phút quan sát; nhu động dạ dày {mạnh, ngược chiều|bình thường}."
]
},
"drop": [],
"end": [
[
"{Pylorus that stays closed with measurements near the threshold: early pyloric stenosis likely in a young newborn|Measurements below the threshold; repeat in 2 to 3 days if vomiting continues}.",
"{Môn vị đóng liên tục, số đo gần ngưỡng: nghĩ nhiều hẹp môn vị sớm ở trẻ sơ sinh nhỏ|Số đo dưới ngưỡng; siêu âm lại sau 2 đến 3 ngày nếu còn nôn}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Forceful, non-bilious vomiting after feeds at 2 to 8 weeks of age, the baby stays hungry.",
"Nôn vọt không mật sau bú ở trẻ 2 đến 8 tuần tuổi, trẻ vẫn đói."
]
},
{
"kind": "epi",
"text": [
"In one series 85% were boys, operated at 5.6 weeks on average.",
"Trong một loạt ca, 85% là bé trai, tuổi phẫu thuật trung bình 5,6 tuần."
],
"ref": "1934223",
"quote": "Eighty-five per cent of the infants were male … Surgical correction was undertaken at an average age of 5.6 wk"
},
{
"kind": "cut",
"text": [
"Muscle 3 mm or more and channel 15 mm or more, measured in a true long axis.",
"Lớp cơ từ 3 mm và ống môn vị từ 15 mm trở lên, đo trên trục dọc đúng."
]
},
{
"kind": "ddx",
"text": [
"Reflux, pylorospasm, malrotation (bilious vomiting), duodenal web.",
"Trào ngược, co thắt môn vị, ruột xoay bất toàn (nôn mật), màng ngăn tá tràng."
]
},
{
"kind": "trap",
"text": [
"An oblique plane through the antrum imitates a thick muscle. An overfilled stomach hides the pylorus.",
"Mặt cắt chếch qua hang vị tạo hình dày cơ giả. Dạ dày quá căng che khuất môn vị."
]
},
{
"kind": "next",
"text": [
"Rehydration comes first, then pyloromyotomy.",
"Bù dịch trước, sau đó mới mở cơ môn vị."
],
"ref": "1934223",
"quote": "it is essential to realize that pyloric stenosis is a medical and not a surgical emergency"
},
{
"kind": "cut",
"text": [
"Limits were 3 mm muscle thickness and 15 mm pyloric length; muscle thickness was most accurate.",
"Ngưỡng là bề dày cơ 3 mm và chiều dài môn vị 15 mm; bề dày cơ chính xác nhất."
],
"ref": "9634457",
"quote": "Pathological limits were 3 mm for muscle thickness (accuracy 100 %), 15 mm for pyloric length (accuracy 94 %), 11 mm for pyloric diameter (accuracy 92 %) and 12 ml for pyloric volume (accuracy 96 %)."
},
{
"kind": "cut",
"text": [
"All infants with stenosis had a permanently closed pylorus and exaggerated retrograde peristalsis.",
"Mọi trẻ hẹp môn vị đều có môn vị đóng liên tục và nhu động ngược chiều tăng mạnh."
],
"ref": "9634457",
"quote": "All infants with proven IHPS presented with a permanently closed pylorus and exaggerated, retrograde gastric peristalsis."
},
{
"kind": "trap",
"text": [
"Only a muscle under 2 mm should be called clearly normal.",
"Chỉ lớp cơ dưới 2 mm mới được coi là chắc chắn bình thường."
],
"ref": "1994426",
"quote": "Two of the six patients in group 3 eventually were diagnosed as having pyloric stenosis; thus, the authors believe that only those patients with antropyloric muscle less than 2 mm thick should be considered unequivocably normal."
},
{
"kind": "ddx",
"text": [
"In pylorospasm, the measurements vary during the study.",
"Trong co thắt môn vị, số đo thay đổi trong lúc khảo sát."
],
"ref": "9805307",
"quote": "Image or measurement variability is an important clue for diagnosing pylorospasm."
},
{
"kind": "trap",
"text": [
"In newborns under 21 days, measurements often fall in the normal or borderline range.",
"Ở trẻ dưới 21 ngày, số đo thường nằm trong vùng bình thường hoặc ranh giới."
],
"ref": "18558172",
"quote": "Importantly, the mean ultrasound measurement for young newborns with HPS typically fell within the currently defined \"normal\" or \"borderline\" range."
},
{
"kind": "epi",
"text": [
"Point-of-care ultrasound was 96.6% sensitive and 94.0% specific.",
"Siêu âm tại giường có độ nhạy 96,6% và độ đặc hiệu 94,0%."
],
"ref": "34550920",
"quote": "Overall, 41 patients (24.0%) were diagnosed with HPS, and POCUS showed a sensitivity of 96.6% and specificity of 94.0%."
}
],
"see": []
},
{
"id": "adenitis",
"region": "gi",
"urgent": 1,
"name": [
"Mesenteric adenitis and enterocolitis",
"Viêm hạch mạc treo, viêm ruột"
],
"also": "hạch mạc treo; viêm hồi tràng; tiêu chảy; Crohn",
"fig": "mesenteric lymphadenitis children",
"variants": [
{
"id": "adenitis",
"exam": "us-abdomen",
"name": [
"Mesenteric adenitis",
"Viêm hạch mạc treo"
],
"set": {
"nodes": [
"Several mesenteric nodes in the right iliac fossa, short axis up to {d} mm, oval, hilum preserved, increased flow.",
"Nhiều hạch mạc treo ở hố chậu phải, trục ngắn lớn nhất {d} mm, hình bầu dục, còn rốn hạch, tăng tưới máu."
]
},
"drop": [],
"end": [
[
"Mesenteric adenitis, normal appendix.",
"Viêm hạch mạc treo, ruột thừa bình thường."
]
]
},
{
"id": "ileocolitis",
"exam": "us-abdomen",
"name": [
"Ileocolitis",
"Viêm hồi manh tràng"
],
"set": {
"bowel": [
"Terminal ileum {and caecum|only} thickened, wall {thick} mm over {len} mm, layers {preserved|lost}, increased flow, {reduced|normal} peristalsis.",
"Hồi tràng tận {và manh tràng|đơn thuần} dày thành {thick} mm trên đoạn dài {len} mm, cấu trúc lớp {còn rõ|mất}, tăng tưới máu, nhu động {giảm|bình thường}."
],
"nodes": [
"Reactive mesenteric nodes up to {d} mm, {normal|echogenic} surrounding fat.",
"Hạch mạc treo phản ứng tới {d} mm, mỡ xung quanh {bình thường|tăng âm}."
]
},
"drop": [],
"end": [
[
"Ileocolitis, {probably infectious|chronic inflammatory bowel disease not excluded}. Stool tests, and review if it lasts.",
"Viêm hồi manh tràng, {nghĩ nhiều do nhiễm trùng|chưa loại trừ bệnh ruột viêm mạn}. Đề nghị xét nghiệm phân, khám lại nếu kéo dài."
]
]
},
{
"id": "normal-nodes",
"exam": "us-abdomen",
"name": [
"Normal mesenteric nodes",
"Hạch mạc treo bình thường"
],
"set": {
"nodes": [
"A few oval mesenteric nodes, short axis up to {d} mm (under 8 mm), hilum preserved, no cluster.",
"Vài hạch mạc treo hình bầu dục, trục ngắn lớn nhất {d} mm (dưới 8 mm), còn rốn hạch, không thành cụm."
],
"appendix": [
"Appendix {seen and normal, {d2} mm|not seen, no secondary signs}.",
"Ruột thừa {thấy, bình thường, {d2} mm|không thấy, không có dấu hiệu gián tiếp}."
]
},
"drop": [],
"end": [
[
"Mesenteric nodes within normal limits. No sign of appendicitis.",
"Hạch mạc treo trong giới hạn bình thường. Không có dấu hiệu viêm ruột thừa."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Pain in the right lower abdomen, often after a respiratory or intestinal infection.",
"Đau hố chậu phải, thường sau nhiễm trùng hô hấp hoặc tiêu hóa."
]
},
{
"kind": "cut",
"text": [
"Short axis of 8 mm or more in several nodes is often used. Nodes below this size are frequent in healthy children.",
"Thường dùng ngưỡng trục ngắn từ 8 mm ở nhiều hạch. Hạch nhỏ hơn hay gặp ở trẻ khỏe mạnh."
]
},
{
"kind": "ddx",
"text": [
"Appendicitis, lymphoma, tuberculosis, Crohn disease.",
"Viêm ruột thừa, u lympho, lao, bệnh Crohn."
]
},
{
"kind": "trap",
"text": [
"Make this diagnosis only after a normal appendix was seen.",
"Chỉ kết luận chẩn đoán này khi đã thấy ruột thừa bình thường."
]
},
{
"kind": "epi",
"text": [
"There is no agreed definition: number and size of nodes differ between studies.",
"Chưa có định nghĩa thống nhất: số lượng và kích thước hạch khác nhau giữa các nghiên cứu."
],
"ref": "41869511",
"quote": "Definitions of mesenteric adenitis were heterogeneous in terms of the number of lymph nodes visible and lymph node size."
},
{
"kind": "next",
"text": [
"Pain relief and observation. Repeat ultrasound when pain or fever persists.",
"Giảm đau và theo dõi. Siêu âm lại khi còn đau hoặc sốt."
]
},
{
"kind": "cut",
"text": [
"A short axis of 8 mm may better define the upper limit of normal in children.",
"Trục ngắn 8 mm có thể là giới hạn trên bình thường phù hợp hơn ở trẻ em."
],
"ref": "15883829",
"quote": "A short-axis diameter of 8 mm might better define the upper limit of normal mesenteric lymph node size in children."
},
{
"kind": "epi",
"text": [
"Enlarged mesenteric nodes were found in 54% of children, most in the right lower quadrant.",
"Hạch mạc treo to gặp ở 54% trẻ, phần lớn ở hố chậu phải."
],
"ref": "15883829",
"quote": "Enlarged MLN were found in 33 (54%) of the 61 children; the largest enlarged MLN was most frequently in the right lower quadrant (RLQ) (29 of 33, 88%)."
},
{
"kind": "cut",
"text": [
"Primary lymphadenitis was defined by a cluster of three or more nodes over 8 to 10 mm short axis.",
"Viêm hạch mạc treo nguyên phát được định nghĩa khi có cụm từ ba hạch trở lên, trục ngắn trên 8 đến 10 mm."
],
"ref": "32040486",
"quote": "the short-axis diameter greater than 8-10 mm as the diagnostic criterion for primary mesenteric lymphadenitis based on the presence of a cluster of three or more mesenteric lymph nodes"
},
{
"kind": "trap",
"text": [
"Node size did not differ from appendicitis, so enlarged nodes are not specific.",
"Kích thước hạch không khác với viêm ruột thừa, nên hạch to không đặc hiệu."
],
"ref": "27987102",
"quote": "Moreover, the absence of any difference with regard to the lymph nodes size might suggest that lymph nodes enlargement is a non-specific finding."
},
{
"kind": "trap",
"text": [
"Clinical examination alone cannot separate lymphadenitis from appendicitis.",
"Chỉ khám lâm sàng không thể phân biệt viêm hạch mạc treo với viêm ruột thừa."
],
"ref": "21157689",
"quote": "It is not possible to accurately distinguish acute mesenteric lymphadenitis from acute appendicitis in children using clinical evaluation alone."
},
{
"kind": "cut",
"text": [
"Enlarged nodes with a thickened terminal ileum point to adenitis with terminal ileitis.",
"Hạch to kèm dày thành hồi tràng tận gợi ý viêm hạch mạc treo kèm viêm hồi tràng tận."
],
"ref": "3538138",
"quote": "whose US findings consist of enlarged mesenteric lymph nodes and mural thickening of the terminal ileum, the diagnosis is probably mesenteric adenitis and acute terminal ileitis."
},
{
"kind": "next",
"text": [
"Appendectomy should be avoided in this condition.",
"Nên tránh cắt ruột thừa trong tình trạng này."
],
"ref": "3538138",
"quote": "Appendectomy should be avoided in this condition."
}
],
"see": []
},
{
"id": "obstruction",
"region": "gi",
"urgent": 3,
"name": [
"Bowel obstruction and perforation",
"Tắc ruột, thủng tạng rỗng"
],
"also": "mức nước hơi; double bubble; teo tá tràng; Hirschsprung; hơi tự do",
"fig": "bowel obstruction newborn radiograph",
"variants": [
{
"id": "small",
"exam": "xr-abdomen",
"name": [
"Obstruction",
"Tắc ruột"
],
"set": {
"gas": [
"Dilated {small-bowel|large-bowel} loops up to {d} mm, {several|few} air-fluid levels, {no|little} gas in the rectum.",
"Quai {ruột non|đại tràng} giãn tới {d} mm, {nhiều|ít} mức nước hơi, trực tràng {không có|có ít} hơi."
]
},
"drop": [
"stool"
],
"end": [
[
"{Small-bowel|Large-bowel} obstruction, no free air. Ultrasound and surgical consultation advised.",
"Tắc {ruột non|đại tràng}, không có khí tự do. Đề nghị siêu âm và hội chẩn ngoại khoa."
]
]
},
{
"id": "duodenal",
"exam": "xr-abdomen",
"name": [
"Duodenal obstruction in a newborn",
"Tắc tá tràng sơ sinh"
],
"set": {
"gas": [
"Double-bubble sign, {no gas|little gas} beyond the duodenum.",
"Dấu bóng đôi, {không có hơi|có ít hơi} phía sau tá tràng."
]
},
"drop": [
"stool"
],
"end": [
[
"Duodenal obstruction: {atresia most likely|volvulus must be excluded at once}. Surgical consultation advised.",
"Tắc tá tràng: {nghĩ nhiều teo tá tràng|phải loại trừ xoắn ruột ngay}. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "perforation",
"exam": "xr-abdomen",
"name": [
"Pneumoperitoneum",
"Tràn khí phúc mạc"
],
"set": {
"free": [
"Free air under the diaphragm{| and on both sides of the bowel wall}.",
"Có liềm hơi dưới hoành{| và hơi hai bên thành ruột}."
],
"gas": [
"Bowel loops {of normal calibre|dilated up to {d} mm}.",
"Quai ruột {khẩu kính bình thường|giãn tới {d} mm}."
]
},
"drop": [
"stool"
],
"end": [
[
"Pneumoperitoneum, perforation of a hollow organ. The team was informed at {time}.",
"Tràn khí phúc mạc, thủng tạng rỗng. Đã báo bác sĩ điều trị lúc {time}."
]
]
},
{
"id": "constipation",
"exam": "xr-abdomen",
"name": [
"Faecal loading",
"Ứ phân"
],
"set": {
"stool": [
"Large amount of stool in {the whole colon|the rectum and sigmoid colon}, rectum {d} mm wide.",
"Nhiều phân ở {toàn bộ đại tràng|trực tràng và đại tràng chậu hông}, trực tràng rộng {d} mm."
]
},
"drop": [],
"end": [
[
"Faecal loading. No obstruction.",
"Ứ phân đại tràng. Không tắc ruột."
]
]
},
{
"id": "us",
"exam": "us-abdomen",
"name": [
"Ultrasound: small-bowel obstruction",
"Siêu âm: tắc ruột non"
],
"set": {
"bowel": [
"Dilated fluid-filled small-bowel loops up to {d} mm with {to-and-fro|increased} peristalsis{; no akinetic loop|; a cluster of akinetic loops with thickened walls}; transition near {level}.",
"Quai ruột non giãn ứ dịch tới {d} mm, nhu động {qua lại|tăng}{; không có quai mất nhu động|; có cụm quai ruột mất nhu động, thành dày}; điểm chuyển tiếp gần {level}."
],
"fluid": [
"{No free fluid|Free fluid between the loops}.",
"{Không có dịch tự do|Có dịch tự do giữa các quai ruột}."
]
},
"drop": [],
"end": [
[
"Small-bowel obstruction{| with akinetic loops and free fluid, suspicious of strangulation}. Surgical consultation.",
"Tắc ruột non{|, có quai ruột mất nhu động và dịch tự do, nghi thắt nghẹt}. Hội chẩn ngoại khoa."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Green vomiting, distension, no stool or gas. Age gives the list: atresia and volvulus in the newborn, intussusception and hernia in the infant, adhesions and appendicitis later.",
"Nôn xanh, chướng bụng, bí trung đại tiện. Tuổi quyết định nhóm nguyên nhân: teo ruột và xoắn ruột ở sơ sinh, lồng ruột và thoát vị ở trẻ nhỏ, dính ruột và viêm ruột thừa ở trẻ lớn."
]
},
{
"kind": "trap",
"text": [
"In a newborn, small and large bowel cannot be told apart on the plain film.",
"Ở trẻ sơ sinh không phân biệt được ruột non với đại tràng trên phim không chuẩn bị."
]
},
{
"kind": "next",
"text": [
"Bilious vomiting: exclude volvulus within hours, not days.",
"Nôn mật: phải loại trừ xoắn ruột trong vài giờ, không để sang ngày."
],
"ref": "35107311",
"quote": "Midgut volvulus in association with malrotation is a pediatric surgical emergency."
},
{
"kind": "cut",
"text": [
"On supine radiographs alone, sensitivity for obstruction was 66%.",
"Chỉ với phim nằm ngửa, độ nhạy chẩn đoán tắc ruột là 66%."
],
"ref": "12136345",
"quote": "When observers evaluated supine radiographs alone, their sensitivity was 66%, specificity 72% and accuracy 70%."
},
{
"kind": "next",
"text": [
"A second view adds little and should be kept for cases that stay uncertain.",
"Phim thứ hai ít giá trị thêm, chỉ nên dùng khi còn nghi ngờ."
],
"ref": "12136345",
"quote": "The value of the routine second radiograph in the accuracy of diagnosis of bowel obstruction is limited, and its use should be restricted to selected cases in which diagnostic uncertainty persists."
},
{
"kind": "epi",
"text": [
"Adhesive obstruction needing surgery occurred in 12.6% after infant laparotomy, mostly in the first 2 years.",
"Tắc ruột do dính cần mổ gặp ở 12,6% sau mở bụng lúc nhũ nhi, phần lớn trong 2 năm đầu."
],
"ref": "26667204",
"quote": "There were 113 patients (12.6 per cent) with adhesive small bowel obstruction who underwent relaparotomy, 79 (69.9 per cent) occurring during the first 2 years after the initial laparotomy."
},
{
"kind": "epi",
"text": [
"Ultrasound was 92.4% sensitive and 96.6% specific for small-bowel obstruction.",
"Siêu âm có độ nhạy 92,4% và độ đặc hiệu 96,6% với tắc ruột non."
],
"ref": "28797559",
"quote": "Overall, ultrasound was found to be 92.4% sensitive (95% CI 89.0% to 94.7%) and 96.6% specific (95% CI 88.4% to 99.1%)"
},
{
"kind": "cut",
"text": [
"A strangulated loop is akinetic and distended, while the loop above it moves to and fro.",
"Quai ruột thắt nghẹt giãn và mất nhu động, trong khi quai phía trên có nhu động qua lại."
],
"ref": "3292888",
"quote": "Ultrasonography delineated the strangulated intestinal tract as an akinetic distended intestinal tract and the intestinal tract on the oral side of the strangulated part as a movable distended tract with peristalsis and to-and-fro movement of the intestinal content."
},
{
"kind": "trap",
"text": [
"In 69 children with obstruction, 27 had strangulation.",
"Trong 69 trẻ tắc ruột, 27 trẻ có thắt nghẹt."
],
"ref": "28318600",
"quote": "Of the 69 patients with SBO, 27 patients had intestinal strangulation"
},
{
"kind": "ddx",
"text": [
"Paralytic ileus (gas throughout, including the colon), gastroenteritis with fluid levels, constipation, intussusception, incarcerated hernia, appendicitis with ileus.",
"Liệt ruột (hơi khắp ruột, kể cả đại tràng), viêm dạ dày ruột có mức nước hơi, táo bón, lồng ruột, thoát vị nghẹt, viêm ruột thừa gây liệt ruột."
]
}
],
"see": []
},
{
"id": "swallowed",
"region": "gi",
"urgent": 3,
"name": [
"Swallowed foreign body: coin, battery, magnet",
"Dị vật nuốt: đồng xu, pin cúc áo, nam châm"
],
"also": "pin nút; button battery; nam châm",
"fig": "button battery ingestion children",
"variants": [
{
"id": "battery",
"exam": "xr-abdomen",
"name": [
"Button battery",
"Pin cúc áo"
],
"set": {
"calcification": [
"Round radiopaque body {d} mm with a double rim, at the level of {the upper oesophagus|the lower oesophagus|the stomach|the bowel}.",
"Vật cản quang tròn {d} mm có viền đôi, ngang mức {thực quản trên|thực quản dưới|dạ dày|ruột}."
]
},
"drop": [],
"end": [
[
"Button battery in {the oesophagus: removal at once|the stomach|the bowel}. The team was informed at {time}.",
"Pin cúc áo trong {thực quản: cần lấy ra ngay|dạ dày|ruột}. Đã báo bác sĩ điều trị lúc {time}."
]
]
},
{
"id": "coin",
"exam": "xr-abdomen",
"name": [
"Coin or other object",
"Đồng xu hoặc vật khác"
],
"set": {
"calcification": [
"Radiopaque object {d} mm, {coin|sharp object|other}, at the level of {the upper oesophagus|the lower oesophagus|the stomach|the bowel}, single rim.",
"Vật cản quang {d} mm, {đồng xu|vật nhọn|vật khác}, ngang mức {thực quản trên|thực quản dưới|dạ dày|ruột}, viền đơn."
]
},
"drop": [],
"end": [
[
"{Coin|Sharp object|Foreign body} in the {oesophagus|stomach|bowel}.",
"{Đồng xu|Vật nhọn|Dị vật} trong {thực quản|dạ dày|ruột}."
]
]
},
{
"id": "magnets",
"exam": "xr-abdomen",
"name": [
"Magnets",
"Nam châm"
],
"set": {
"calcification": [
"{One magnet|{n} magnets, attached to each other}, at {level}. No free air.",
"{Một nam châm|{n} nam châm, dính vào nhau}, tại {level}. Không có khí tự do."
]
},
"drop": [],
"end": [
[
"{Single magnet|Several magnets: risk of bowel perforation between them}. Urgent gastroenterology and surgical consultation advised.",
"{Một nam châm|Nhiều nam châm: nguy cơ thủng ruột do kẹp giữa hai nam châm}. Đề nghị hội chẩn tiêu hóa và ngoại khoa khẩn."
]
]
},
{
"id": "battery-passed",
"exam": "xr-abdomen",
"name": [
"Button battery beyond the oesophagus",
"Pin cúc áo đã qua thực quản"
],
"set": {
"calcification": [
"Button battery {d} mm with a double rim in {the stomach|the small bowel|the colon}, {n} hours after a {witnessed|suspected} ingestion; {first radiograph|unchanged position since {date}|moved since {date}}.",
"Pin cúc áo {d} mm có viền đôi ở {dạ dày|ruột non|đại tràng}, {n} giờ sau khi {thấy nuốt|nghi nuốt}; {phim đầu tiên|không đổi vị trí so với ngày {date}|đã di chuyển so với ngày {date}}."
]
},
"drop": [],
"end": [
[
"Button battery beyond the oesophagus. If the ingestion was delayed or not seen, endoscopy for oesophageal injury should be considered; repeat radiograph to confirm passage.",
"Pin cúc áo đã qua thực quản. Nếu phát hiện muộn hoặc không thấy lúc nuốt, cần cân nhắc nội soi đánh giá tổn thương thực quản; chụp lại để xác nhận pin đã ra ngoài."
]
]
},
{
"id": "magnets-follow",
"exam": "xr-abdomen",
"name": [
"Magnets on serial radiographs",
"Nam châm trên phim chụp lại"
],
"set": {
"calcification": [
"{n} magnets {still attached together at {level}, unchanged since {date}|moving down, now in the {colon|rectum}|no longer seen}.",
"{n} nam châm {vẫn dính nhau tại {level}, không đổi so với ngày {date}|đang di chuyển xuống, nay ở {đại tràng|trực tràng}|không còn thấy}."
],
"free": [
"No free air.",
"Không có khí tự do."
]
},
"drop": [],
"end": [
[
"{Magnets not progressing: discuss removal|Magnets progressing; continue follow-up|Magnets passed}.",
"{Nam châm không di chuyển: bàn lấy ra|Nam châm đang di chuyển; tiếp tục theo dõi|Nam châm đã ra ngoài}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Drooling, refusal to eat, or a parent who saw it. The film must run from the mouth to the anus.",
"Chảy nước bọt, bỏ ăn, hoặc người nhà nhìn thấy trẻ nuốt. Phim phải lấy từ miệng đến hậu môn."
]
},
{
"kind": "trap",
"text": [
"A battery has a double rim and a step on the lateral view; a coin does not.",
"Pin có viền đôi và bậc thang trên phim nghiêng; đồng xu thì không."
]
},
{
"kind": "next",
"text": [
"A battery stuck in the oesophagus should be out within 2 hours.",
"Pin kẹt ở thực quản cần được lấy ra trong vòng 2 giờ."
],
"ref": "33555169",
"quote": "in case of esophageal impaction, the BB should be removed instantly (preferably <2 hours)"
},
{
"kind": "next",
"text": [
"In delayed diagnosis, endoscopy and CT should be considered even if the battery has passed the oesophagus.",
"Khi chẩn đoán muộn, cần cân nhắc nội soi và CLVT dù pin đã qua thực quản."
],
"ref": "33555169",
"quote": "In delayed diagnosis, even if the battery has passed the esophagus, endoscopy to screen for esophageal damage and a CT scan to rule out vascular injury should be considered even in asymptomatic children."
},
{
"kind": "epi",
"text": [
"Severe burns with sequelae happened within 2 to 2.5 hours.",
"Bỏng nặng để lại di chứng xảy ra chỉ trong 2 đến 2,5 giờ."
],
"ref": "20498173",
"quote": "Severe burns with sequelae occurred in just 2 to 2.5 hours."
},
{
"kind": "trap",
"text": [
"At least 27% of major and 54% of fatal cases were misdiagnosed.",
"Ít nhất 27% ca nặng và 54% ca tử vong bị chẩn đoán sai."
],
"ref": "20498173",
"quote": "At least 27% of major outcome and 54% of fatal cases were misdiagnosed, usually because of nonspecific presentations."
},
{
"kind": "cut",
"text": [
"All button batteries showed a double rim; all coins showed homogeneous density.",
"Mọi pin cúc áo có viền đôi; mọi đồng xu có độ cản quang đồng nhất."
],
"ref": "32032915",
"quote": "In the retrospective analysis all five cases of BB ingestion showed a double rim sign, all fifteen cases of coin ingestion a homogeneous X-ray weakening."
},
{
"kind": "ddx",
"text": [
"A pot magnet can mimic the double rim sign.",
"Nam châm dạng nồi có thể giống dấu viền đôi."
],
"ref": "32032915",
"quote": "However the double rim sign can be simulated by for example a pot magnet."
},
{
"kind": "trap",
"text": [
"Several magnets can attract across bowel walls and cause perforation and fistula.",
"Nhiều nam châm có thể hút nhau qua thành ruột và gây thủng, rò."
],
"ref": "26295734",
"quote": "multiple ingested magnets can become attracted to each other across bowel walls and cause bowel perforation and fistula formation"
},
{
"kind": "next",
"text": [
"Children without symptoms can be watched for 2 to 3 days with serial radiographs.",
"Trẻ không triệu chứng có thể theo dõi 2 đến 3 ngày bằng chụp phim nhiều lần."
],
"ref": "31937446",
"quote": "Asymptomatic children can be observed over at least 2-3 days with serial simple radiographs while awaiting magnet migration."
}
],
"see": []
},
{
"id": "contrast-studies",
"region": "gi",
"urgent": 2,
"name": [
"Contrast studies: reflux, malrotation, Hirschsprung",
"Chụp cản quang: trào ngược, ruột xoay, Hirschsprung"
],
"also": "VCUG; UGI; thụt cản quang; trào ngược bàng quang niệu quản",
"fig": "voiding cystourethrography vesicoureteral reflux",
"variants": [
{
"id": "vcug",
"exam": "fluoro",
"name": [
"Voiding cystourethrography",
"Bàng quang niệu đạo lúc tiểu"
],
"set": {
"finding": [
"Bladder {smooth|trabeculated}, volume {vol} ml. Reflux: right {none|grade I|grade II|grade III|grade IV|grade V}, left {none|grade I|grade II|grade III|grade IV|grade V}, {while filling|while voiding}.",
"Bàng quang bờ {đều|không đều}, dung tích {vol} ml. Trào ngược: phải {không|độ I|độ II|độ III|độ IV|độ V}, trái {không|độ I|độ II|độ III|độ IV|độ V}, thì {làm đầy|đi tiểu}."
],
"passage": [
"Urethra {normal|with a dilated posterior part}. Residual volume {vol2} ml.",
"Niệu đạo {bình thường|giãn đoạn sau}. Nước tiểu tồn dư {vol2} ml."
],
"technique": [
"Water-soluble contrast given by bladder catheter, last-image-hold and pulsed fluoroscopy. Fluoroscopy time {time} s.",
"Thuốc cản quang tan trong nước đưa qua ống thông bàng quang, dùng chế độ xung và lưu hình cuối. Thời gian chiếu {time} giây."
]
},
"drop": [],
"end": [
[
"{No vesicoureteral reflux|Vesicoureteral reflux, right {none|I|II|III|IV|V}, left {none|I|II|III|IV|V}}.",
"{Không có trào ngược bàng quang niệu quản|Trào ngược bàng quang niệu quản, phải {không|độ I|độ II|độ III|độ IV|độ V}, trái {không|độ I|độ II|độ III|độ IV|độ V}}."
]
]
},
{
"id": "ugi",
"exam": "fluoro",
"name": [
"Upper gastrointestinal series",
"Dạ dày tá tràng cản quang"
],
"set": {
"finding": [
"Duodenojejunal junction {to the left of the spine at the level of the pylorus|low|to the right of the spine}. Duodenum {normal|corkscrew-shaped|ending abruptly}.",
"Góc tá hỗng tràng {bên trái cột sống ngang mức môn vị|thấp|bên phải cột sống}. Tá tràng {bình thường|hình xoắn ốc|dừng đột ngột}."
],
"technique": [
"Water-soluble contrast given by {mouth|gastric tube}, last-image-hold and pulsed fluoroscopy. Fluoroscopy time {time} s.",
"Thuốc cản quang tan trong nước đưa qua {đường uống|ống thông dạ dày}, dùng chế độ xung và lưu hình cuối. Thời gian chiếu {time} giây."
]
},
"drop": [
"passage"
],
"end": [
[
"{Normal position of the duodenojejunal junction|Malrotation without volvulus|Malrotation with midgut volvulus: immediate surgical consultation}.",
"{Góc tá hỗng tràng ở vị trí bình thường|Ruột xoay bất toàn, chưa xoắn|Ruột xoay bất toàn có xoắn trung tràng: hội chẩn ngoại khoa cấp cứu}."
]
]
},
{
"id": "enema",
"exam": "fluoro",
"name": [
"Contrast enema, Hirschsprung",
"Thụt cản quang, Hirschsprung"
],
"set": {
"finding": [
"Rectum {d} mm, sigmoid colon {d2} mm, rectosigmoid ratio {ratio}. Transition zone {at {level}|not seen}.",
"Trực tràng {d} mm, đại tràng chậu hông {d2} mm, tỷ lệ trực tràng trên chậu hông {ratio}. Vùng chuyển tiếp {tại {level}|không thấy}."
],
"passage": [
"Contrast {still present|cleared} after 24 hours.",
"Sau 24 giờ thuốc {còn ứ đọng|đã thoát hết}."
],
"technique": [
"Water-soluble contrast given by rectum, last-image-hold and pulsed fluoroscopy. Fluoroscopy time {time} s.",
"Thuốc cản quang tan trong nước đưa qua trực tràng, dùng chế độ xung và lưu hình cuối. Thời gian chiếu {time} giây."
]
},
"drop": [],
"end": [
[
"{Hirschsprung disease suspected, transition zone at {level}. Rectal biopsy advised|No sign of Hirschsprung disease on this study}.",
"{Nghi bệnh Hirschsprung, vùng chuyển tiếp tại {level}. Đề nghị sinh thiết trực tràng|Chưa thấy dấu hiệu bệnh Hirschsprung trên phim này}."
]
]
},
{
"id": "atresia",
"exam": "fluoro",
"name": [
"Oesophageal atresia",
"Teo thực quản"
],
"set": {
"finding": [
"Gastric tube coiled in the upper pouch at {level}. Gas {present|absent} in the stomach.",
"Ống thông dạ dày cuộn ở túi cùng trên ngang {level}. Dạ dày {có|không có} hơi."
],
"technique": [
"Frontal view of the chest and abdomen with a gastric tube, {no contrast given|small amount of water-soluble contrast, then aspirated}.",
"Phim thẳng ngực bụng có đặt ống thông dạ dày, {không bơm thuốc cản quang|bơm ít thuốc cản quang tan trong nước rồi hút ra}."
]
},
"drop": [
"passage"
],
"end": [
[
"Oesophageal atresia {with|without} a distal tracheo-oesophageal fistula. Look for heart, spine, anorectal, kidney and limb anomalies.",
"Teo thực quản {có|không có} rò khí quản thực quản đầu dưới. Cần tìm dị tật tim, cột sống, hậu môn trực tràng, thận và chi."
]
]
},
{
"id": "meconium",
"exam": "fluoro",
"name": [
"Contrast enema in a newborn with distal obstruction",
"Chụp đại tràng cản quang ở sơ sinh tắc ruột thấp"
],
"set": {
"technique": [
"Water-soluble contrast enema through a soft rectal catheter.",
"Thụt thuốc cản quang tan trong nước qua ống thông trực tràng mềm."
],
"finding": [
"Small unused colon (microcolon){ with meconium pellets in the terminal ileum, contrast reaching dilated ileum|; contrast does not reach the dilated small bowel}.",
"Đại tràng nhỏ chưa sử dụng (vi đại tràng){, có viên phân su ở hồi tràng tận, thuốc lên tới hồi tràng giãn|; thuốc không lên tới ruột non giãn}."
],
"passage": [
"{Meconium passed after the enema|No meconium passed}.",
"{Có ra phân su sau thụt|Không ra phân su}."
]
},
"drop": [],
"end": [
[
"{Microcolon with meconium pellets, in keeping with meconium ileus; therapeutic enema done, test for cystic fibrosis|Microcolon without reflux into dilated ileum, suspicious of ileal atresia; surgical consultation}.",
"{Vi đại tràng có viên phân su, phù hợp tắc ruột phân su; đã thụt điều trị, đề nghị xét nghiệm xơ nang|Vi đại tràng, thuốc không lên hồi tràng giãn, nghi teo hồi tràng; hội chẩn ngoại khoa}."
]
]
},
{
"id": "ugi-equivocal",
"exam": "fluoro",
"name": [
"Equivocal upper GI series",
"Chụp dạ dày tá tràng không rõ ràng"
],
"set": {
"finding": [
"Duodenojejunal junction {slightly low|over the left pedicle} on the frontal view; on the lateral view the duodenum {is retroperitoneal|is not clearly retroperitoneal}. {Stomach overdistended|Feeding tube in place|Large spleen or kidney displaces the bowel}.",
"Góc tá hỗng tràng {hơi thấp|ngang cuống sống trái} trên phim thẳng; trên phim nghiêng tá tràng {nằm sau phúc mạc|không rõ nằm sau phúc mạc}. {Dạ dày căng quá mức|Có ống thông dạ dày|Lách hoặc thận to đẩy ruột}."
],
"passage": [
"Contrast {fills the proximal jejunum on the left|passes slowly}.",
"Thuốc {lấp đầy hỗng tràng đoạn đầu bên trái|qua chậm}."
]
},
"drop": [],
"end": [
[
"Equivocal position of the duodenojejunal junction. Repeat with careful technique, or a follow-through to the caecum, or ultrasound of the mesenteric vessels.",
"Vị trí góc tá hỗng tràng không rõ ràng. Đề nghị chụp lại với kỹ thuật cẩn thận, chụp đến manh tràng, hoặc siêu âm mạch mạc treo."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Use pulsed fluoroscopy, collimation and stored images; keep the time short.",
"Dùng chế độ xung, khu trú chùm tia và lưu hình; giữ thời gian chiếu ngắn."
]
},
{
"kind": "epi",
"text": [
"Vesicoureteral reflux is one of the most common urological abnormalities of children.",
"Trào ngược bàng quang niệu quản là một trong những bất thường tiết niệu hay gặp nhất ở trẻ em."
],
"ref": "39389958",
"quote": "Primary vesicoureteral reflux (VUR) is one of the most common urological abnormalities in infants and children."
},
{
"kind": "trap",
"text": [
"A short newborn study can miss malrotation: the first pass of contrast through the duodenum is the one that counts.",
"Khảo sát vội ở trẻ sơ sinh có thể bỏ sót ruột xoay: lần thuốc đầu tiên qua tá tràng là quan trọng nhất."
]
},
{
"kind": "next",
"text": [
"High-grade reflux with febrile infection is treated medically first; surgery is kept for breakthrough infections or lasting symptoms.",
"Trào ngược độ cao có nhiễm trùng sốt được điều trị nội khoa trước; phẫu thuật khi nhiễm trùng tái phát hoặc còn triệu chứng."
],
"ref": "38182493",
"quote": "Recommendations for children with febrile UTI and high-grade VUR include initial medical treatment"
},
{
"kind": "cut",
"text": [
"Malrotation is defined by an abnormal position of the duodenojejunal junction.",
"Ruột xoay bất toàn được định nghĩa bởi vị trí bất thường của góc tá hỗng tràng."
],
"ref": "16973777",
"quote": "Intestinal malrotation, which is defined by a congenital abnormal position of the duodenojejunal junction, may lead to midgut volvulus, a potentially life-threatening complication."
},
{
"kind": "trap",
"text": [
"About 15% of upper GI studies are equivocal and lead to false results.",
"Khoảng 15% phim dạ dày tá tràng không rõ ràng và dẫn đến kết quả sai."
],
"ref": "16973777",
"quote": "Although the diagnosis of malrotation is often straightforward, the imaging features in approximately 15% of upper GI tract examinations are equivocal and lead to a false-positive or false-negative interpretation."
},
{
"kind": "epi",
"text": [
"The upper GI series was 96% sensitive for malrotation.",
"Chụp dạ dày tá tràng có độ nhạy 96% với ruột xoay bất toàn."
],
"ref": "18265969",
"quote": "Of 163 patients with surgically verified malrotation, 156 had a positive UGI examination, a sensitivity of 96%."
},
{
"kind": "cut",
"text": [
"The normal junction lies left of the left pedicles, at the level of the bulb, and posterior on the lateral view.",
"Góc tá hỗng tràng bình thường nằm bên trái cuống sống trái, ngang hành tá tràng và ở phía sau trên phim nghiêng."
],
"ref": "29500650",
"quote": "Upper GI series remain the gold standard with the normal position of the duodenojejunal junction lateral to the left-sided pedicles of the vertebral body, at the level of the duodenal bulb on frontal views and posterior (retroperitoneal) on lateral views."
},
{
"kind": "ddx",
"text": [
"Mimics include poor technique, gastric overdistension, splenomegaly, retroperitoneal tumours, tubes and scoliosis.",
"Các hình ảnh giả gồm kỹ thuật kém, dạ dày căng quá mức, lách to, u sau phúc mạc, ống thông và vẹo cột sống."
],
"ref": "29500650",
"quote": "Such conditions include improper technique, gastric over distension, splenomegaly, renal or retroperitoneal tumors, liver transplant, small bowel obstruction, the presence of properly or malpositioned enteric tubes, and scoliosis."
},
{
"kind": "cut",
"text": [
"The transition zone was the most sensitive enema sign of Hirschsprung disease.",
"Vùng chuyển tiếp là dấu hiệu nhạy nhất trên phim đại tràng cản quang trong bệnh Hirschsprung."
],
"ref": "27759777",
"quote": "The most sensitive finding was transitional zone."
},
{
"kind": "next",
"text": [
"Meconium ileus may be relieved by enema; ileal atresia needs surgery.",
"Tắc ruột phân su có thể giải quyết bằng thụt; teo hồi tràng cần phẫu thuật."
],
"ref": "9315154",
"quote": "Meconium ileus obstruction may be relieved medically by contrast enema; ileal atresia requires prompt surgical intervention."
}
],
"see": []
}
],
"refs": {
"21409546": {
"title": "Revised ultrasound criteria for appendicitis in children improve diagnostic accuracy.",
"authors": "Goldin AB, Khanna P, Thapa M, et al.",
"journal": "Pediatr Radiol",
"year": "2011",
"doi": "10.1007/s00247-011-2018-2"
},
"26280638": {
"title": "Development and validation of an ultrasound scoring system for children with suspected acute appendicitis.",
"authors": "Fallon SC, Orth RC, Guillerman RP, et al.",
"journal": "Pediatr Radiol",
"year": "2015",
"doi": "10.1007/s00247-015-3443-4"
},
"31112397": {
"title": "Sonographic differentiation of complicated from uncomplicated appendicitis.",
"authors": "Rawolle T, Reismann M, Minderjahn MI, et al.",
"journal": "Br J Radiol",
"year": "2019",
"doi": "10.1259/bjr.20190102"
},
"30747595": {
"title": "First-Line Diagnostic Evaluation with MRI of Children Suspected of Having Acute Appendicitis.",
"authors": "Mushtaq R, Desoky SM, Morello F, et al.",
"journal": "Radiology",
"year": "2019",
"doi": "10.1148/radiol.2019181959"
},
"28214369": {
"title": "Diagnostic Accuracy of History, Physical Examination, Laboratory Tests, and Point-of-care Ultrasound for Pediatric Acute Appendicitis in the Emergency Department: A Systematic Review and Meta-analysis.",
"authors": "Benabbas R, Hanna M, Shah J, et al.",
"journal": "Acad Emerg Med",
"year": "2017",
"doi": "10.1111/acem.13181"
},
"33084362": {
"title": "Practical Imaging Strategies for Intussusception in Children.",
"authors": "Plut D, Phillips GS, Johnston PR, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2020",
"doi": "10.2214/AJR.19.22445"
},
"23801771": {
"title": "Ileocolic versus small-bowel intussusception in children: can US enable reliable differentiation?",
"authors": "Lioubashevsky N, Hiller N, Rozovsky K, et al.",
"journal": "Radiology",
"year": "2013",
"doi": "10.1148/radiol.13122639"
},
"15467415": {
"title": "US features of transient small bowel intussusception in pediatric patients.",
"authors": "Kim JH",
"journal": "Korean J Radiol",
"year": "2004",
"doi": "10.3348/kjr.2004.5.3.178"
},
"31182360": {
"title": "Accuracy of point-of-care ultrasound and radiology-performed ultrasound for intussusception: A systematic review and meta-analysis.",
"authors": "Tsou PY, Wang YH, Ma YK, et al.",
"journal": "Am J Emerg Med",
"year": "2019",
"doi": "10.1016/j.ajem.2019.06.006"
},
"10460334": {
"title": "Ultrasound features of intussusception predicting outcome of air enema.",
"authors": "Britton I, Wilkinson AG",
"journal": "Pediatr Radiol",
"year": "1999",
"doi": "10.1007/s002470050679"
},
"9634457": {
"title": "Pyloric muscle in asymptomatic infants: sonographic evaluation and discrimination from idiopathic hypertrophic pyloric stenosis.",
"authors": "Rohrschneider WK, Mittnacht H, Darge K, et al.",
"journal": "Pediatr Radiol",
"year": "1998",
"doi": "10.1007/s002470050377"
},
"1994426": {
"title": "Antropyloric muscle thickness at US in infants: what is normal?",
"authors": "O'Keeffe FN, Stansberry SD, Swischuk LE, et al.",
"journal": "Radiology",
"year": "1991",
"doi": "10.1148/radiology.178.3.1994426"
},
"9805307": {
"title": "Ultrasonography of pylorospasm: findings may simulate hypertrophic pyloric stenosis.",
"authors": "Cohen HL, Zinn HL, Haller JO, et al.",
"journal": "J Ultrasound Med",
"year": "1998",
"doi": "10.7863/jum.1998.17.11.705"
},
"18558172": {
"title": "Hypertrophic pyloric stenosis in newborns younger than 21 days: remodeling the path of surgical intervention.",
"authors": "Leaphart CL, Borland K, Kane TD, et al.",
"journal": "J Pediatr Surg",
"year": "2008",
"doi": "10.1016/j.jpedsurg.2008.02.022"
},
"34550920": {
"title": "Feasibility of Point-of-Care Ultrasound for Diagnosing Hypertrophic Pyloric Stenosis in the Emergency Department.",
"authors": "Park JS, Byun YH, Choi SJ, et al.",
"journal": "Pediatr Emerg Care",
"year": "2021",
"doi": "10.1097/PEC.0000000000002532"
},
"15883829": {
"title": "Mesenteric lymph nodes in children: what is normal?",
"authors": "Karmazyn B, Werner EA, Rejaie B, et al.",
"journal": "Pediatr Radiol",
"year": "2005",
"doi": "10.1007/s00247-005-1462-2"
},
"32040486": {
"title": "Reference intervals of mesenteric lymph node size according to lymphocyte counts in asymptomatic children.",
"authors": "Cai B, Yi H, Zhang W",
"journal": "PLoS One",
"year": "2020",
"doi": "10.1371/journal.pone.0228734"
},
"27987102": {
"title": "Characteristics of mesenteric lymphadenitis in comparison with those of acute appendicitis in children.",
"authors": "Gross I, Siedner-Weintraub Y, Stibbe S, et al.",
"journal": "Eur J Pediatr",
"year": "2017",
"doi": "10.1007/s00431-016-2822-7"
},
"21157689": {
"title": "Clinical differentiation between acute appendicitis and acute mesenteric lymphadenitis in children.",
"authors": "Toorenvliet B, Vellekoop A, Bakker R, et al.",
"journal": "Eur J Pediatr Surg",
"year": "2011",
"doi": "10.1055/s-0030-1267979"
},
"3538138": {
"title": "Mesenteric adenitis and acute terminal ileitis: US evaluation using graded compression.",
"authors": "Puylaert JB",
"journal": "Radiology",
"year": "1986",
"doi": "10.1148/radiology.161.3.3538138"
},
"12136345": {
"title": "The abdominal radiographic series in children with suspected bowel obstruction--should the second view be abandoned?",
"authors": "Hughes UM, Thomas KE, Shuckett B, et al.",
"journal": "Pediatr Radiol",
"year": "2002",
"doi": "10.1007/s00247-002-0725-4"
},
"26667204": {
"title": "Adhesive small bowel obstruction after laparotomy during infancy.",
"authors": "Fredriksson F, Christofferson RH, Lilja HE",
"journal": "Br J Surg",
"year": "2016",
"doi": "10.1002/bjs.10072"
},
"28318600": {
"title": "Strangulated small bowel obstruction in children.",
"authors": "Chang YJ, Yan DC, Lai JY, et al.",
"journal": "J Pediatr Surg",
"year": "2017",
"doi": "10.1016/j.jpedsurg.2017.03.002"
},
"28797559": {
"title": "Utilization of ultrasound for the evaluation of small bowel obstruction: A systematic review and meta-analysis.",
"authors": "Gottlieb M, Peksa GD, Pandurangadu AV, et al.",
"journal": "Am J Emerg Med",
"year": "2018",
"doi": "10.1016/j.ajem.2017.07.085"
},
"3292888": {
"title": "[Diagnosis and timing of operation for strangulation ileus--especially concerning the usefulness of ultrasonography].",
"authors": "Ogata M, Hashimoto T, Tokuka A, et al.",
"journal": "Nihon Geka Gakkai Zasshi",
"year": "1988",
"doi": ""
},
"33555169": {
"title": "Diagnosis, Management, and Prevention of Button Battery Ingestion in Childhood: A European Society for Paediatric Gastroenterology Hepatology and Nutrition Position Paper.",
"authors": "Mubarak A, Benninga MA, Broekaert I, et al.",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2021",
"doi": "10.1097/MPG.0000000000003048"
},
"20498173": {
"title": "Emerging battery-ingestion hazard: clinical implications.",
"authors": "Litovitz T, Whitaker N, Clark L, et al.",
"journal": "Pediatrics",
"year": "2010",
"doi": "10.1542/peds.2009-3037"
},
"26295734": {
"title": "Review of Ingested and Aspirated Foreign Bodies in Children and Their Clinical Significance for Radiologists.",
"authors": "Pugmire BS, Lim R, Avery LL",
"journal": "Radiographics",
"year": "2015",
"doi": "10.1148/rg.2015140287"
},
"32032915": {
"title": "Systematic analysis of button batteries', euro coins', and disk magnets' radiographic characteristics and the implications for the differential diagnosis of round radiopaque foreign bodies in the esophagus.",
"authors": "Meyer TJ, Grunz JP, Taeger J, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2020",
"doi": "10.1016/j.ijporl.2020.109917"
},
"31937446": {
"title": "Ingestion of multiple magnets in children.",
"authors": "Han Y, Youn JK, Oh C, et al.",
"journal": "J Pediatr Surg",
"year": "2020",
"doi": "10.1016/j.jpedsurg.2019.11.021"
},
"16973777": {
"title": "Intestinal malrotation in children: a problem-solving approach to the upper gastrointestinal series.",
"authors": "Applegate KE, Anderson JM, Klatte EC",
"journal": "Radiographics",
"year": "2006",
"doi": "10.1148/rg.265055167"
},
"18265969": {
"title": "Diagnostic performance of the upper gastrointestinal series in the evaluation of children with clinically suspected malrotation.",
"authors": "Sizemore AW, Rabbani KZ, Ladd A, et al.",
"journal": "Pediatr Radiol",
"year": "2008",
"doi": "10.1007/s00247-008-0762-8"
},
"29500650": {
"title": "Mimics of malrotation on pediatric upper gastrointestinal series: a pictorial review.",
"authors": "Smitthimedhin A, Suarez A, Webb RL, et al.",
"journal": "Abdom Radiol (NY)",
"year": "2018",
"doi": "10.1007/s00261-018-1537-9"
},
"27759777": {
"title": "DIAGNOSTIC ACCURACY OF BARIUM ENEMA FINDINGS IN HIRSCHSPRUNG'S DISEASE.",
"authors": "Peyvasteh M, Askarpour S, Ostadian N, et al.",
"journal": "Arq Bras Cir Dig",
"year": "2016",
"doi": "10.1590/0102-6720201600030007"
},
"9315154": {
"title": "Neonatal ultrasonography to distinguish between meconium ileus and ileal atresia.",
"authors": "Neal MR, Seibert JJ, Vanderzalm T, et al.",
"journal": "J Ultrasound Med",
"year": "1997",
"doi": "10.7863/jum.1997.16.4.263"
}
}
});
