// Report templates, batch 1: the digestive tract, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 1,
"prepared": "2026-12-27",
"exams": [
{
"id": "fl-ugi",
"mod": "fl",
"name": [
"UPPER GASTROINTESTINAL CONTRAST STUDY",
"CHỤP THỰC QUẢN - DẠ DÀY - TÁ TRÀNG CẢN QUANG"
],
"lines": [
[
"technique",
[
"Water-soluble contrast {by mouth|through a nasogastric tube}, frontal and lateral views, pulsed fluoroscopy with last-image hold. Fluoroscopy time {time} seconds.",
"Thuốc cản quang tan trong nước {đường uống|qua ống thông dạ dày}, chụp tư thế thẳng và nghiêng, chiếu tia ngắt quãng, lưu hình cuối. Thời gian chiếu {time} giây."
]
],
[
"oesophagus",
[
"Oesophagus: normal calibre and course, smooth mucosa, no stricture, no fistula, normal peristalsis.",
"Thực quản: khẩu kính và đường đi bình thường, niêm mạc đều, không hẹp, không rò, nhu động bình thường."
]
],
[
"junction",
[
"Gastro-oesophageal junction below the diaphragm. No reflux seen during the study.",
"Tâm vị nằm dưới cơ hoành. Không thấy trào ngược trong thời gian khảo sát."
]
],
[
"stomach",
[
"Stomach: normal shape and position, contrast passes through a normal pylorus without delay.",
"Dạ dày: hình dạng và vị trí bình thường, thuốc qua môn vị bình thường, không chậm thoát."
]
],
[
"duodenum",
[
"Duodenum: normal C-loop, bulb and descending part of normal calibre.",
"Tá tràng: khung tá tràng hình chữ C bình thường, hành tá tràng và đoạn D2 khẩu kính bình thường."
]
],
[
"djj",
[
"Duodenojejunal junction to the left of the left vertebral pedicle and at the height of the duodenal bulb on the frontal view, posterior on the lateral view.",
"Góc tá hỗng tràng nằm bên trái cuống sống trái, ngang mức hành tá tràng trên phim thẳng, nằm phía sau trên phim nghiêng."
]
],
[
"jejunum",
[
"Proximal jejunal loops in the left upper quadrant, normal calibre and transit.",
"Các quai hỗng tràng đầu ở hạ sườn trái, khẩu kính và lưu thông bình thường."
]
]
],
"end": [
[
"Normal upper gastrointestinal contrast study, with a normal position of the duodenojejunal junction.",
"Chụp thực quản - dạ dày - tá tràng cản quang chưa phát hiện bất thường, góc tá hỗng tràng ở vị trí bình thường."
]
]
},
{
"id": "fl-enema",
"mod": "fl",
"name": [
"CONTRAST ENEMA",
"CHỤP ĐẠI TRÀNG CẢN QUANG"
],
"lines": [
[
"technique",
[
"Water-soluble contrast through a soft rectal catheter, balloon not inflated, low hydrostatic pressure, lateral view of the rectum first. Fluoroscopy time {time} seconds.",
"Thuốc cản quang tan trong nước bơm qua ống thông mềm vào trực tràng, không bơm bóng, áp lực thấp, chụp nghiêng trực tràng trước. Thời gian chiếu {time} giây."
]
],
[
"rectum",
[
"Rectum: normal calibre, wider than the sigmoid colon.",
"Trực tràng: khẩu kính bình thường, rộng hơn đại tràng sigma."
]
],
[
"colon",
[
"Sigmoid, descending, transverse and ascending colon: normal calibre and length, smooth mucosa, no filling defect, no stricture.",
"Đại tràng sigma, xuống, ngang và lên: khẩu kính và chiều dài bình thường, niêm mạc đều, không có hình khuyết, không hẹp."
]
],
[
"caecum",
[
"Caecum in the right iliac fossa. Contrast refluxes into a terminal ileum of normal calibre.",
"Manh tràng ở hố chậu phải. Thuốc trào ngược lên hồi tràng cuối, khẩu kính bình thường."
]
],
[
"evacuation",
[
"Contrast evacuated well on the post-evacuation film.",
"Thải thuốc tốt trên phim sau đi cầu."
]
]
],
"end": [
[
"Normal contrast enema.",
"Chụp đại tràng cản quang chưa phát hiện bất thường."
]
]
},
{
"id": "us-bowel",
"mod": "us",
"name": [
"BOWEL ULTRASOUND",
"SIÊU ÂM RUỘT"
],
"lines": [
[
"technique",
[
"High-frequency linear and curved probes, graded compression, colour Doppler at a low velocity scale.",
"Đầu dò thẳng tần số cao và đầu dò cong, ép tăng dần, Doppler màu thang vận tốc thấp."
]
],
[
"small",
[
"Small bowel: walls not thickened, layers preserved, normal peristalsis, no dilated loop.",
"Ruột non: thành không dày, còn phân lớp, nhu động bình thường, không có quai giãn."
]
],
[
"ileum",
[
"Terminal ileum: wall {d} mm, layers preserved, no hyperaemia.",
"Hồi tràng cuối: bề dày thành {d} mm, còn phân lớp, không tăng tưới máu."
]
],
[
"colon",
[
"Colon: walls not thickened, haustra preserved, normal content of stool and gas.",
"Đại tràng: thành không dày, còn nếp ngấn, chứa phân và hơi bình thường."
]
],
[
"mesentery",
[
"Mesenteric fat not echogenic. No enlarged lymph node, no collection.",
"Mỡ mạc treo không tăng âm. Không có hạch to, không có ổ tụ dịch."
]
],
[
"liver",
[
"Liver: no gas in the portal veins.",
"Gan: không có hơi trong tĩnh mạch cửa."
]
],
[
"fluid",
[
"No free fluid, no free air.",
"Không có dịch tự do, không có khí tự do."
]
]
],
"end": [
[
"No abnormality of the bowel on ultrasound.",
"Chưa phát hiện bất thường ruột trên siêu âm."
]
]
},
{
"id": "mr-enterography",
"mod": "mr",
"name": [
"MR ENTEROGRAPHY",
"CỘNG HƯỞNG TỪ RUỘT NON"
],
"lines": [
[
"technique",
[
"Oral distension with {vol} ml over 45 minutes, antispasmodic, T2, fat-suppressed T2, DWI, cine and post-contrast T1 sequences.",
"Uống {vol} ml dung dịch làm căng ruột trong 45 phút, thuốc chống co thắt, các chuỗi xung T2, T2 xóa mỡ, DWI, cine và T1 sau tiêm thuốc đối quang từ."
]
],
[
"small",
[
"Small bowel well distended. No wall thickening, abnormal enhancement, restricted diffusion or stricture.",
"Ruột non căng tốt. Thành không dày, không ngấm thuốc bất thường, không hạn chế khuếch tán, không hẹp."
]
],
[
"ileum",
[
"Terminal ileum and ileocaecal valve: normal.",
"Hồi tràng cuối và van hồi manh tràng: bình thường."
]
],
[
"colon",
[
"Colon: no wall thickening or abnormal enhancement.",
"Đại tràng: thành không dày, không ngấm thuốc bất thường."
]
],
[
"mesentery",
[
"Mesentery: no comb sign, no fibrofatty proliferation, no enlarged node, no abscess.",
"Mạc treo: không có dấu răng lược, không tăng sinh mỡ xơ, không hạch to, không áp xe."
]
],
[
"perianal",
[
"Perianal region on the included images: no fistula, no abscess.",
"Vùng quanh hậu môn trên các lát cắt khảo sát: không thấy đường rò, không có áp xe."
]
],
[
"other",
[
"Liver, bile ducts, pancreas, spleen and kidneys: normal on the included images.",
"Gan, đường mật, tụy, lách và thận: bình thường trên các lát cắt khảo sát."
]
]
],
"end": [
[
"No sign of inflammatory bowel disease on MR enterography.",
"Chưa thấy dấu hiệu bệnh viêm ruột trên cộng hưởng từ ruột non."
]
]
},
{
"id": "us-perineum",
"mod": "us",
"name": [
"PERINEAL ULTRASOUND",
"SIÊU ÂM TẦNG SINH MÔN"
],
"lines": [
[
"technique",
[
"High-frequency linear probe on the perineum at the expected anal dimple, sagittal and transverse planes, at rest and while the baby cries or strains.",
"Đầu dò thẳng tần số cao đặt tại vị trí hố hậu môn dự kiến, cắt dọc và cắt ngang, lúc nằm yên và lúc trẻ khóc hoặc rặn."
]
],
[
"pouch",
[
"The rectum ends within the sphincter complex, normal anal canal.",
"Trực tràng kết thúc trong phức hợp cơ thắt, ống hậu môn bình thường."
]
],
[
"distance",
[
"Distance from the end of the rectum to the perineal skin: {d} mm.",
"Khoảng cách từ đầu dưới trực tràng đến da tầng sinh môn: {d} mm."
]
],
[
"fistula",
[
"No fistula to the urinary tract, vagina or perineum seen.",
"Không thấy đường rò vào đường tiết niệu, âm đạo hoặc tầng sinh môn."
]
],
[
"sphincter",
[
"Sphincter complex seen, of normal thickness.",
"Phức hợp cơ thắt quan sát được, bề dày bình thường."
]
]
],
"end": [
[
"Normal perineal ultrasound.",
"Siêu âm tầng sinh môn chưa phát hiện bất thường."
]
]
}
],
"labels": {
"rsi": [
"Rectosigmoid index",
"Chỉ số trực tràng/sigma"
],
"gb": [
"Gallbladder wall, mm",
"Thành túi mật, mm"
],
"rect": [
"Rectal diameter, mm",
"Đường kính trực tràng, mm"
],
"stage": [
"Stage",
"Giai đoạn"
],
"count": [
"Number",
"Số lượng"
],
"dist": [
"Distance, mm",
"Khoảng cách, mm"
]
},
"conditions": [
{
"id": "hirschsprung",
"region": "gi",
"urgent": 2,
"name": [
"Hirschsprung disease",
"Bệnh Hirschsprung (phình đại tràng bẩm sinh)"
],
"also": "phình đại tràng bẩm sinh; vô hạch; vùng chuyển tiếp; chậm phân su; táo bón sơ sinh; viêm ruột Hirschsprung; aganglionosis; transition zone",
"fig": "Hirschsprung disease contrast enema",
"variants": [
{
"id": "rectosigmoid",
"exam": "fl-enema",
"name": [
"Classic rectosigmoid disease",
"Thể kinh điển vùng trực tràng - sigma"
],
"set": {
"rectum": [
"Rectum narrow, smaller than the sigmoid colon: rectosigmoid index {rsi}. {Irregular, saw-tooth contractions of the rectal wall|Smooth rectal wall}.",
"Trực tràng hẹp, nhỏ hơn đại tràng sigma: chỉ số trực tràng/sigma {rsi}. {Thành trực tràng co thắt không đều dạng răng cưa|Thành trực tràng trơn láng}."
],
"colon": [
"Cone-shaped transition zone at {level}. Above it the colon is dilated, up to {d} mm, with {smooth|cobblestone} mucosa.",
"Vùng chuyển tiếp hình phễu tại {level}. Phía trên đại tràng giãn, đường kính tới {d} mm, niêm mạc {đều|dạng đá lát}."
],
"evacuation": [
"Contrast still retained in the colon on the {24-hour|post-evacuation} film.",
"Thuốc còn đọng trong đại tràng trên phim {sau 24 giờ|sau đi cầu}."
]
},
"drop": [
"caecum"
],
"end": [
[
"Contrast enema appearance of Hirschsprung disease with a transition zone at {level}. The radiological transition zone may not match the histological one. Rectal biopsy and paediatric surgical consultation advised.",
"Hình ảnh phù hợp bệnh Hirschsprung, vùng chuyển tiếp tại {level}. Vùng chuyển tiếp trên phim có thể không trùng với vùng chuyển tiếp mô học. Đề nghị sinh thiết trực tràng và hội chẩn ngoại nhi."
]
]
},
{
"id": "long",
"exam": "fl-enema",
"name": [
"Long segment or total colonic disease suspected",
"Nghi thể dài hoặc vô hạch toàn bộ đại tràng"
],
"set": {
"rectum": [
"Rectum and colon of small or normal calibre, without a clear change of calibre.",
"Trực tràng và đại tràng khẩu kính nhỏ hoặc bình thường, không thấy thay đổi khẩu kính rõ."
],
"colon": [
"Colon {short, with rounded flexures, question-mark shaped|of normal length but small calibre}.",
"Khung đại tràng {ngắn, các góc tròn, dạng dấu hỏi|chiều dài bình thường nhưng khẩu kính nhỏ}."
],
"caecum": [
"Contrast reaches dilated distal ileal loops, up to {d} mm.",
"Thuốc lên tới các quai hồi tràng cuối giãn, đường kính tới {d} mm."
],
"evacuation": [
"Poor evacuation, contrast retained {in the colon|in the ileum} after 24 hours.",
"Thải thuốc kém, thuốc còn đọng {trong đại tràng|trong hồi tràng} sau 24 giờ."
]
},
"drop": [],
"end": [
[
"No transition zone. The appearance does not exclude total colonic aganglionosis. Rectal biopsy and paediatric surgical consultation advised.",
"Không thấy vùng chuyển tiếp. Hình ảnh không loại trừ vô hạch toàn bộ đại tràng. Đề nghị sinh thiết trực tràng và hội chẩn ngoại nhi."
]
]
},
{
"id": "enterocolitis",
"exam": "xr-abdomen",
"name": [
"Hirschsprung-associated enterocolitis",
"Viêm ruột trên nền bệnh Hirschsprung"
],
"set": {
"gas": [
"Dilated small bowel and colon with air-fluid levels, {gas cut off abruptly at the rectosigmoid|no gas in the rectum}.",
"Ruột non và đại tràng giãn, nhiều mức nước hơi, {hơi dừng đột ngột ở vùng trực tràng - sigma|không có hơi trong trực tràng}."
],
"wall": [
"Colonic wall {thickened and irregular, with thumbprinting|without intramural gas}.",
"Thành đại tràng {dày, bờ không đều, có dấu ấn ngón tay|không có hơi trong thành}."
],
"free": [
"{No free air|Free air under the diaphragm}.",
"{Không có khí tự do|Có khí tự do dưới hoành}."
],
"stool": [
"Little stool in the colon.",
"Ít phân trong đại tràng."
]
},
"drop": [],
"end": [
[
"Appearance consistent with Hirschsprung-associated enterocolitis, {no free air|with pneumoperitoneum}. A contrast enema is avoided in the acute phase. Urgent surgical consultation advised.",
"Hình ảnh phù hợp viêm ruột trên nền bệnh Hirschsprung, {chưa thấy khí tự do|có tràn khí phúc mạc}. Tránh chụp đại tràng cản quang trong giai đoạn cấp. Đề nghị hội chẩn ngoại khoa khẩn."
]
]
},
{
"id": "negative",
"exam": "fl-enema",
"name": [
"No sign of Hirschsprung disease",
"Không có dấu hiệu Hirschsprung"
],
"set": {
"rectum": [
"Rectum wider than the sigmoid colon, rectosigmoid index {rsi}. No change of calibre, no abnormal contractions.",
"Trực tràng rộng hơn đại tràng sigma, chỉ số trực tràng/sigma {rsi}. Không thấy thay đổi khẩu kính, không co thắt bất thường."
],
"colon": [
"Colon {of normal calibre|redundant, of normal calibre, with much stool}.",
"Đại tràng {khẩu kính bình thường|dài, khẩu kính bình thường, nhiều phân}."
]
},
"drop": [],
"end": [
[
"No sign of Hirschsprung disease on contrast enema. A normal enema does not exclude short-segment disease: rectal biopsy if symptoms persist.",
"Chưa thấy dấu hiệu bệnh Hirschsprung trên phim chụp đại tràng cản quang. Phim bình thường không loại trừ thể đoạn ngắn: sinh thiết trực tràng nếu triệu chứng kéo dài."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A term baby who has not passed meconium in the first 48 hours, with abdominal distension and bilious vomiting; later, lifelong constipation that does not respond to treatment.",
"Trẻ đủ tháng chậm đi phân su quá 48 giờ, chướng bụng, nôn dịch mật; trẻ lớn táo bón kéo dài, điều trị nội không đáp ứng."
]
},
{
"kind": "epi",
"text": [
"Most children have short-segment disease; about 1 in 12 has a long segment and about 1 in 15 total colonic disease.",
"Phần lớn là thể đoạn ngắn; khoảng 1/12 trẻ là thể dài và khoảng 1/15 vô hạch toàn bộ đại tràng."
],
"ref": "32483885",
"quote": "Short-segment disease was present in 81.7%, long-segment disease in 8.5%, total colonic aganglionosis in 6.5% and unknown in 3.3%."
},
{
"kind": "cut",
"text": [
"A transition zone is the most useful sign, with a sensitivity of 86% and a specificity of about 90%.",
"Vùng chuyển tiếp là dấu hiệu giá trị nhất, độ nhạy 86%, độ đặc hiệu khoảng 90%."
],
"ref": "32052081",
"quote": "a transition zone showed 86% sensitivity (CI 73.3-94.2) and 90.5% specificity (CI 77.4-97.3)"
},
{
"kind": "cut",
"text": [
"Rectosigmoid index: the widest rectum divided by the widest sigmoid colon. Below 1 is abnormal.",
"Chỉ số trực tràng/sigma: đường kính lớn nhất của trực tràng chia cho đường kính lớn nhất của đại tràng sigma. Dưới 1 là bất thường."
],
"ref": "27759777",
"quote": "rectosigmoid index (maximum with of the rectum divided by maximum with of the sigmoid; abnormal if <1)"
},
{
"kind": "trap",
"text": [
"Do not inflate a balloon and do not give a washout or rectal examination just before the study: both can hide the transition zone. When no change of calibre is seen, think of total colonic disease.",
"Không bơm bóng, không thụt tháo hoặc thăm trực tràng ngay trước khi chụp vì có thể làm mất vùng chuyển tiếp. Khi không thấy thay đổi khẩu kính, nghĩ đến vô hạch toàn bộ đại tràng."
],
"ref": "36180266",
"quote": "If no caliber change is seen with contrast enema, TCA should be considered."
},
{
"kind": "ddx",
"text": [
"Meconium plug and small left colon, meconium ileus, ileal atresia, functional constipation, hypothyroidism, anorectal malformation with an anterior anus.",
"Nút phân su và hội chứng đại tràng trái nhỏ, tắc ruột phân su, teo hồi tràng, táo bón chức năng, suy giáp, dị tật hậu môn trực tràng lỗ hậu môn lệch trước."
]
},
{
"kind": "next",
"text": [
"The diagnosis rests on a rectal biopsy. Report the level of the transition zone to guide the surgeon, and say clearly when the enema is normal or equivocal.",
"Chẩn đoán xác định bằng sinh thiết trực tràng. Ghi rõ vị trí vùng chuyển tiếp để định hướng phẫu thuật, và ghi rõ khi phim bình thường hoặc không kết luận được."
]
}
],
"see": []
},
{
"id": "malrotation",
"region": "gi",
"urgent": 3,
"name": [
"Malrotation and midgut volvulus",
"Ruột xoay bất toàn, xoắn trung tràng"
],
"also": "nôn mật; xoắn trung tràng; whirlpool mạc treo; dấu xoáy nước; góc tá hỗng tràng; D3; Ladd; malrotation; volvulus",
"fig": "midgut volvulus malrotation",
"variants": [
{
"id": "volvulus",
"exam": "us-abdomen",
"name": [
"Volvulus on ultrasound",
"Xoắn trung tràng trên siêu âm"
],
"set": {
"bowel": [
"Whirlpool sign: the mesentery and the superior mesenteric vein wrap {clockwise|anticlockwise} around the artery, over {count} turns. Proximal duodenum dilated with fluid, tapering at the twist. Distal loops {normal|thickened with reduced flow}.",
"Dấu xoáy nước: mạc treo và tĩnh mạch mạc treo tràng trên xoắn {theo chiều kim đồng hồ|ngược chiều kim đồng hồ} quanh động mạch, khoảng {count} vòng. Tá tràng đoạn đầu giãn chứa dịch, thuôn nhỏ tại chỗ xoắn. Các quai ruột phía dưới {bình thường|dày thành, giảm tưới máu}."
],
"nodes": [
"Superior mesenteric vein {to the left of|in front of} the artery. Third part of the duodenum not seen between the aorta and the superior mesenteric artery.",
"Tĩnh mạch mạc treo tràng trên nằm {bên trái|phía trước} động mạch. Không thấy đoạn D3 tá tràng đi giữa động mạch chủ và động mạch mạc treo tràng trên."
],
"fluid": [
"{No free fluid|Free fluid, {depth} mm deep}.",
"{Không có dịch tự do|Dịch tự do, bề dày {depth} mm}."
]
},
"drop": [
"appendix"
],
"end": [
[
"Midgut volvulus on malrotation. Immediate surgical consultation.",
"Xoắn trung tràng trên nền ruột xoay bất toàn. Đề nghị hội chẩn ngoại khoa cấp cứu ngay."
]
]
},
{
"id": "noVolvulus",
"exam": "us-abdomen",
"name": [
"Malrotation without volvulus on ultrasound",
"Ruột xoay bất toàn, chưa xoắn, trên siêu âm"
],
"set": {
"bowel": [
"The third part of the duodenum is not seen crossing between the aorta and the superior mesenteric artery. No whirlpool sign. Duodenum not dilated.",
"Không thấy đoạn D3 tá tràng đi ngang giữa động mạch chủ và động mạch mạc treo tràng trên. Không có dấu xoáy nước. Tá tràng không giãn."
],
"nodes": [
"Superior mesenteric vein {to the left of|in front of} the artery.",
"Tĩnh mạch mạc treo tràng trên nằm {bên trái|phía trước} động mạch."
]
},
"drop": [
"appendix"
],
"end": [
[
"Signs of malrotation, without volvulus at the time of the examination. Upper gastrointestinal contrast study and surgical consultation advised.",
"Dấu hiệu ruột xoay bất toàn, chưa thấy xoắn tại thời điểm khảo sát. Đề nghị chụp dạ dày - tá tràng cản quang và hội chẩn ngoại khoa."
]
]
},
{
"id": "normal-d3",
"exam": "us-abdomen",
"name": [
"Normal rotation shown on ultrasound",
"Siêu âm thấy xoay ruột bình thường"
],
"set": {
"bowel": [
"The third part of the duodenum crosses from right to left between the aorta and the superior mesenteric artery, retroperitoneal. No whirlpool sign. Duodenum not dilated.",
"Đoạn D3 tá tràng đi ngang từ phải sang trái giữa động mạch chủ và động mạch mạc treo tràng trên, nằm sau phúc mạc. Không có dấu xoáy nước. Tá tràng không giãn."
],
"nodes": [
"Superior mesenteric vein to the right of the artery.",
"Tĩnh mạch mạc treo tràng trên nằm bên phải động mạch."
]
},
"drop": [],
"end": [
[
"Normal position of the third part of the duodenum, no sign of malrotation or volvulus at the time of the examination.",
"Đoạn D3 tá tràng ở vị trí bình thường, chưa thấy dấu hiệu ruột xoay bất toàn hay xoắn ruột tại thời điểm khảo sát."
]
]
},
{
"id": "ugi-volvulus",
"exam": "fl-ugi",
"name": [
"Volvulus on upper GI study",
"Xoắn trung tràng trên phim cản quang"
],
"set": {
"duodenum": [
"Duodenum dilated. Contrast {stops in a beak at the second or third part|continues in a corkscrew course}.",
"Tá tràng giãn. Thuốc {dừng lại hình mỏ chim ở đoạn D2 - D3|tiếp tục đi theo đường xoắn vặn hình mở nút chai}."
],
"djj": [
"The duodenojejunal junction is not in its normal place: {to the right of the spine|over the spine|low, below the duodenal bulb}.",
"Góc tá hỗng tràng không ở vị trí bình thường: {bên phải cột sống|trên cột sống|thấp, dưới mức hành tá tràng}."
],
"jejunum": [
"Proximal jejunum spirals down {in the right abdomen|in the midline}.",
"Hỗng tràng đoạn đầu xoắn đi xuống {ở nửa bụng phải|ở đường giữa}."
],
"stomach": [
"Stomach {of normal size|distended}, contrast passes the pylorus.",
"Dạ dày {kích thước bình thường|giãn}, thuốc qua được môn vị."
]
},
"drop": [],
"end": [
[
"Midgut volvulus on malrotation. Immediate surgical consultation.",
"Xoắn trung tràng trên nền ruột xoay bất toàn. Đề nghị hội chẩn ngoại khoa cấp cứu ngay."
]
]
},
{
"id": "ugi-malrotation",
"exam": "fl-ugi",
"name": [
"Malrotation without volvulus on upper GI study",
"Ruột xoay bất toàn chưa xoắn trên phim cản quang"
],
"set": {
"djj": [
"Duodenojejunal junction {to the right of the left pedicle|below the duodenal bulb|anterior on the lateral view}.",
"Góc tá hỗng tràng {nằm bên phải cuống sống trái|thấp hơn hành tá tràng|nằm phía trước trên phim nghiêng}."
],
"jejunum": [
"Proximal jejunal loops in the right abdomen. No obstruction, no corkscrew course.",
"Các quai hỗng tràng đầu nằm ở nửa bụng phải. Không tắc, không có hình xoắn vặn."
],
"duodenum": [
"The duodenum does not form a normal C-loop: it {runs down to the right of the spine|turns back at the height of the bulb}. Not dilated.",
"Tá tràng không tạo khung chữ C bình thường: {đi xuống bên phải cột sống|quặt lại ngang mức hành tá tràng}. Không giãn."
]
},
"drop": [],
"end": [
[
"Malrotation without volvulus. Surgical consultation advised because volvulus can occur at any time.",
"Ruột xoay bất toàn chưa có xoắn. Đề nghị hội chẩn ngoại khoa vì xoắn ruột có thể xảy ra bất cứ lúc nào."
]
]
},
{
"id": "ugi-equivocal",
"exam": "fl-ugi",
"name": [
"Equivocal position of the duodenojejunal junction",
"Vị trí góc tá hỗng tràng không rõ ràng"
],
"set": {
"djj": [
"Duodenojejunal junction {at the left pedicle|slightly low} on the frontal view, {displaced by distended bowel|with a redundant duodenum}, posterior on the lateral view.",
"Góc tá hỗng tràng {ngang cuống sống trái|hơi thấp} trên phim thẳng, {bị quai ruột giãn đẩy lệch|tá tràng dài, uốn khúc}, nằm phía sau trên phim nghiêng."
],
"jejunum": [
"Proximal jejunum in the left upper quadrant.",
"Hỗng tràng đoạn đầu ở hạ sườn trái."
],
"duodenum": [
"Duodenal C-loop {redundant|of normal shape}, not dilated.",
"Khung tá tràng {dài, uốn khúc|hình dạng bình thường}, không giãn."
]
},
"drop": [],
"end": [
[
"Position of the duodenojejunal junction not conclusive. Advise ultrasound of the third part of the duodenum, a repeat focused study or a contrast enema for the position of the caecum, according to the clinical picture.",
"Vị trí góc tá hỗng tràng chưa kết luận được. Đề nghị siêu âm khảo sát đoạn D3 tá tràng, chụp lại có trọng tâm hoặc chụp đại tràng xác định vị trí manh tràng, tùy bệnh cảnh lâm sàng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Bilious vomiting in a newborn is volvulus until shown otherwise. Older children present with intermittent pain, vomiting or failure to thrive.",
"Trẻ sơ sinh nôn dịch mật phải coi là xoắn ruột cho đến khi loại trừ. Trẻ lớn có thể đau bụng từng cơn, nôn hoặc chậm tăng cân."
]
},
{
"kind": "epi",
"text": [
"Volvulus with malrotation is a paediatric surgical emergency.",
"Xoắn ruột trên nền ruột xoay bất toàn là cấp cứu ngoại nhi."
],
"ref": "35107311",
"quote": "Midgut volvulus in association with malrotation is a pediatric surgical emergency."
},
{
"kind": "cut",
"text": [
"On ultrasound the best signs are a retroperitoneal third part of the duodenum, which excludes malrotation, and the whirlpool sign for volvulus, both about 98 to 99% accurate.",
"Trên siêu âm, dấu hiệu tốt nhất là đoạn D3 tá tràng nằm sau phúc mạc (loại trừ ruột xoay bất toàn) và dấu xoáy nước (xoắn ruột), độ chính xác khoảng 98 đến 99%."
],
"ref": "40499019",
"quote": "The most accurate sonographic signs were the intraperitoneal position of the third portion of the duodenum for malrotation (accuracy = 98%) and the whirlpool sign for volvulus (accuracy = 99%)."
},
{
"kind": "cut",
"text": [
"About 15% of upper GI studies are equivocal for malrotation, which leads to false positive and false negative reports.",
"Khoảng 15% phim chụp dạ dày - tá tràng cản quang không rõ ràng về ruột xoay bất toàn, dẫn đến dương tính giả hoặc âm tính giả."
],
"ref": "16973777",
"quote": "the imaging features in approximately 15% of upper GI tract examinations are equivocal and lead to a false-positive or false-negative interpretation."
},
{
"kind": "trap",
"text": [
"A normal duodenojejunal junction or a retromesenteric third part of the duodenum does not exclude volvulus of a normally fixed small bowel.",
"Góc tá hỗng tràng bình thường hoặc D3 nằm sau mạch mạc treo không loại trừ xoắn ruột non trên nền ruột cố định bình thường."
],
"ref": "26209961",
"quote": "neither an upper gastrointestinal series demonstrating a normal position of the duodenojejunal junction nor the sonographic demonstration of a retromesenteric third portion of the duodenum excludes the diagnosis."
},
{
"kind": "trap",
"text": [
"In about 1 in 5 bedside studies of small preterm babies the junction cannot be placed with confidence; repeat the study rather than guess.",
"Khoảng 1/5 phim chụp tại giường ở trẻ non tháng nhẹ cân không xác định chắc vị trí góc tá hỗng tràng; nên chụp lại thay vì đoán."
],
"ref": "24805204",
"quote": "In six cases (22%), the position of the DJJ could not be accurately determined."
},
{
"kind": "ddx",
"text": [
"Duodenal atresia, stenosis or web, annular pancreas, jejunal atresia, pyloric stenosis (non-bilious vomiting), sepsis with ileus.",
"Teo, hẹp hoặc màng ngăn tá tràng, tụy nhẫn, teo hỗng tràng, hẹp môn vị (nôn không mật), nhiễm trùng huyết liệt ruột."
]
},
{
"kind": "next",
"text": [
"Suspected volvulus goes to surgery without delay. When ultrasound shows a normal retroperitoneal third part of the duodenum, an upper GI study is kept for unclear cases.",
"Nghi xoắn ruột: phẫu thuật ngay. Khi siêu âm thấy D3 nằm sau phúc mạc bình thường, chỉ chụp cản quang khi chưa rõ."
],
"ref": "22684229",
"quote": "UGI may be reserved for situations where US does not demonstrate a normal position of the D3."
}
],
"see": []
},
{
"id": "nec",
"region": "gi",
"urgent": 3,
"name": [
"Necrotising enterocolitis",
"Viêm ruột hoại tử sơ sinh"
],
"also": "NEC; hơi thành ruột; hơi tĩnh mạch cửa; Bell; thủng ruột; hẹp ruột sau viêm ruột hoại tử; pneumatosis",
"fig": "necrotizing enterocolitis",
"variants": [
{
"id": "suspected",
"exam": "xr-abdomen",
"name": [
"Suspected, non-specific film",
"Nghi ngờ, phim không đặc hiệu"
],
"set": {
"gas": [
"Mildly dilated loops, {diffuse|in the right lower quadrant}, with a {normal|disorganised} gas pattern.",
"Các quai ruột giãn nhẹ, {lan tỏa|ở hạ vị phải}, phân bố hơi {bình thường|kém đều}."
],
"wall": [
"No definite intramural gas. No portal venous gas.",
"Chưa thấy rõ hơi trong thành ruột. Không có hơi tĩnh mạch cửa."
]
},
"drop": [
"stool"
],
"end": [
[
"Non-specific bowel gas pattern, no definite sign of necrotising enterocolitis. Clinical follow-up, with a repeat film or bowel ultrasound if signs persist.",
"Phân bố hơi ruột không đặc hiệu, chưa thấy dấu hiệu chắc chắn của viêm ruột hoại tử. Theo dõi lâm sàng, chụp lại hoặc siêu âm ruột nếu triệu chứng còn."
]
]
},
{
"id": "xr",
"exam": "xr-abdomen",
"name": [
"Intramural gas on the radiograph",
"Hơi thành ruột trên X-quang"
],
"set": {
"gas": [
"{Generalised|Localised} dilatation of loops, {changing|fixed} on repeated films.",
"Quai ruột giãn {lan tỏa|khu trú}, {thay đổi|cố định} trên các phim liên tiếp."
],
"wall": [
"Intramural gas, {bubbly|linear}, at {level}. {Portal venous gas|No portal venous gas}.",
"Hơi trong thành ruột dạng {bọt|đường}, tại {level}. {Có|Không có} hơi tĩnh mạch cửa."
],
"free": [
"No free air on {the supine film|the cross-table lateral film}.",
"Không có khí tự do trên {phim nằm ngửa|phim nghiêng tia ngang}."
]
},
"drop": [
"stool"
],
"end": [
[
"Necrotising enterocolitis with intramural gas, no pneumoperitoneum. Repeat film in {6|8|12} hours or bowel ultrasound.",
"Viêm ruột hoại tử có hơi thành ruột, chưa có tràn khí phúc mạc. Đề nghị chụp lại sau {6|8|12} giờ hoặc siêu âm ruột."
]
]
},
{
"id": "perforation",
"exam": "xr-abdomen",
"name": [
"Perforation",
"Thủng ruột"
],
"set": {
"gas": [
"Dilated loops, {a fixed loop unchanged on repeated films|a gasless abdomen}.",
"Quai ruột giãn, {có quai cố định không đổi trên các phim|bụng mờ ít hơi}."
],
"free": [
"Free air: {large lucency over the abdomen, football sign|Rigler sign, gas on both sides of the bowel wall|gas under the anterior wall on the cross-table lateral film}.",
"Khí tự do: {vùng sáng lớn giữa bụng, dấu quả bóng|dấu Rigler, thấy cả hai mặt thành ruột|hơi dưới thành bụng trước trên phim nghiêng tia ngang}."
],
"wall": [
"{Intramural gas at {level}|No visible intramural gas}.",
"{Hơi thành ruột tại {level}|Không còn thấy hơi thành ruột}."
]
},
"drop": [
"stool"
],
"end": [
[
"Pneumoperitoneum from bowel perforation in necrotising enterocolitis. Urgent surgical consultation.",
"Tràn khí phúc mạc do thủng ruột trong viêm ruột hoại tử. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "us",
"exam": "us-bowel",
"name": [
"Ultrasound, bowel still viable",
"Siêu âm, ruột còn sống"
],
"set": {
"small": [
"Loops at {level}: wall thickened to {thick} mm, echogenic, {dot-like intramural gas|no intramural gas}, increased flow on colour Doppler, peristalsis {reduced|preserved}.",
"Các quai ruột tại {level}: thành dày {thick} mm, tăng âm, {có chấm hơi trong thành|không có hơi trong thành}, tăng tưới máu trên Doppler màu, nhu động {giảm|còn}."
],
"liver": [
"{Moving gas bubbles in the portal veins|No portal venous gas}.",
"{Có bóng hơi di chuyển trong tĩnh mạch cửa|Không có hơi tĩnh mạch cửa}."
],
"fluid": [
"{No free fluid|A little anechoic free fluid}. No focal collection. No free air.",
"{Không có dịch tự do|Ít dịch tự do trong}. Không có ổ tụ dịch. Không có khí tự do."
]
},
"drop": [
"ileum",
"colon"
],
"end": [
[
"Ultrasound signs of necrotising enterocolitis with bowel wall still perfused, no sign of perforation. Repeat ultrasound and clinical follow-up.",
"Hình ảnh viêm ruột hoại tử, thành ruột còn tưới máu, chưa thấy dấu hiệu thủng. Đề nghị siêu âm lại và theo dõi lâm sàng."
]
]
},
{
"id": "us-severe",
"exam": "us-bowel",
"name": [
"Ultrasound, signs of necrosis",
"Siêu âm, dấu hiệu hoại tử"
],
"set": {
"small": [
"Loops at {level}: wall thinned to {thick} mm, no flow on colour Doppler, no peristalsis, {with|without} intramural gas.",
"Các quai ruột tại {level}: thành mỏng còn {thick} mm, mất tưới máu trên Doppler màu, mất nhu động, {có|không có} hơi trong thành."
],
"liver": [
"{Portal venous gas|No portal venous gas}.",
"{Có hơi tĩnh mạch cửa|Không có hơi tĩnh mạch cửa}."
],
"fluid": [
"Free fluid with echoes and debris, {depth} mm deep{, with a focal collection near the loops|, without a focal collection}. {Free air between the liver and the abdominal wall|No free air}.",
"Dịch tự do có hồi âm, cặn lắng, bề dày {depth} mm{, có ổ tụ dịch khu trú cạnh quai ruột|, chưa có ổ tụ dịch khu trú}. {Có khí tự do giữa gan và thành bụng|Không có khí tự do}."
],
"mesentery": [
"Echogenic fat around the affected loops.",
"Mỡ quanh các quai ruột tổn thương tăng âm."
]
},
"drop": [
"ileum",
"colon"
],
"end": [
[
"Ultrasound signs of bowel necrosis in necrotising enterocolitis. Urgent surgical consultation.",
"Hình ảnh hoại tử ruột trong viêm ruột hoại tử. Đề nghị hội chẩn ngoại khoa khẩn."
]
]
},
{
"id": "stricture",
"exam": "fl-enema",
"name": [
"Stricture weeks later",
"Hẹp ruột sau viêm ruột hoại tử"
],
"set": {
"colon": [
"Narrowing {count} cm long at {level}, {smooth|irregular}, with {mild|marked} dilatation above it.",
"Đoạn hẹp dài {count} cm tại {level}, bờ {đều|không đều}, phía trên giãn {nhẹ|rõ}."
],
"caecum": [
"Contrast {reaches|does not reach} the terminal ileum.",
"Thuốc {lên được|không lên được} hồi tràng cuối."
]
},
"drop": [],
"end": [
[
"Post-inflammatory stricture at {level} after necrotising enterocolitis. Surgical consultation advised.",
"Hẹp ruột tại {level} sau viêm ruột hoại tử. Đề nghị hội chẩn ngoại khoa."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A preterm baby, often in the second or third week, with a distended abdomen, bloody stool, gastric residuals and unstable temperature.",
"Trẻ non tháng, thường ở tuần thứ hai hoặc ba, chướng bụng, đi tiêu máu, dịch dạ dày tồn lưu, thân nhiệt không ổn định."
]
},
{
"kind": "cut",
"text": [
"On ultrasound, focal fluid collections, complex ascites and absent peristalsis predict surgery or death. Portal venous gas and intramural gas alone do not.",
"Trên siêu âm, ổ tụ dịch khu trú, dịch ổ bụng có hồi âm và mất nhu động tiên đoán phẫu thuật hoặc tử vong; hơi tĩnh mạch cửa và hơi thành ruột đơn thuần thì không."
],
"ref": "29260286",
"quote": "focal fluid collections (OR 17.9, 3.1-103.3), complex ascites (OR 11.3, 4.2-30.0), absent peristalsis (OR 10.7, 1.7-69.0)"
},
{
"kind": "trap",
"text": [
"A normal radiograph does not exclude bowel disease. Fluid with echoes favours necrotising enterocolitis, clear fluid argues against it.",
"Phim X-quang bình thường không loại trừ tổn thương ruột. Dịch có hồi âm nghiêng về viêm ruột hoại tử, dịch trong thì không."
],
"ref": "24026851",
"quote": "Increased intestinal echogenicity or free fluid with echoes on sonography correlated with a diagnosis of necrotizing enterocolitis, whereas anechoic free fluid correlated with absence of necrotizing enterocolitis."
},
{
"kind": "trap",
"text": [
"Stool mixed with gas imitates intramural gas. Compare with earlier films and look for linear gas along the wall.",
"Phân lẫn hơi có thể giống hơi thành ruột. Hãy so với phim trước và tìm hơi dạng đường dọc thành ruột."
]
},
{
"kind": "ddx",
"text": [
"Sepsis with ileus, spontaneous intestinal perforation (often without intramural gas, in the first week), volvulus, Hirschsprung enterocolitis, cow's milk protein enterocolitis.",
"Nhiễm trùng huyết liệt ruột, thủng ruột tự phát (thường không có hơi thành ruột, tuần đầu), xoắn ruột, viêm ruột Hirschsprung, viêm ruột do dị ứng đạm sữa bò."
]
},
{
"kind": "next",
"text": [
"Bowel rest, antibiotics and repeated imaging. An ultrasound without high-risk signs was not followed by a poor outcome; perforation or necrosis goes to surgery.",
"Nhịn ăn, kháng sinh và chụp lại nhiều lần. Siêu âm không có dấu hiệu nguy cơ cao thì ít diễn tiến xấu; thủng hoặc hoại tử ruột cần phẫu thuật."
],
"ref": "38573352",
"quote": "Ultrasounds without high-risk findings were not associated with poor clinical outcomes."
}
],
"see": [
"29369246"
]
},
{
"id": "bowel-atresia",
"region": "gi",
"urgent": 3,
"name": [
"Duodenal and small bowel atresia, meconium ileus and meconium plug",
"Teo tá tràng, teo ruột non, tắc ruột phân su và nút phân su"
],
"also": "bóng đôi; double bubble; teo tá tràng; tụy nhẫn; màng ngăn tá tràng; teo hỗng tràng; teo hồi tràng; vi đại tràng; microcolon; tắc ruột phân su; nút phân su; đại tràng trái nhỏ",
"fig": "duodenal atresia double bubble microcolon",
"variants": [
{
"id": "duodenal",
"exam": "xr-abdomen",
"name": [
"Duodenal atresia",
"Teo tá tràng"
],
"set": {
"gas": [
"Two large gas bubbles in the stomach and the duodenal bulb, double bubble. {No gas beyond the duodenum|A little gas further down the bowel}.",
"Hai bóng hơi lớn ở dạ dày và hành tá tràng, dấu bóng đôi. {Không có hơi ở ruột phía dưới|Có ít hơi ở các quai ruột phía dưới}."
],
"stool": [
"Colon not seen.",
"Không thấy khung đại tràng."
]
},
"drop": [],
"end": [
[
"Double bubble sign: high duodenal obstruction, {probably duodenal atresia|with distal gas, stenosis, web or malrotation to be excluded}. Paediatric surgical consultation advised.",
"Dấu bóng đôi: tắc tá tràng cao, {nghĩ nhiều teo tá tràng|còn hơi phía dưới, cần loại trừ hẹp, màng ngăn tá tràng hoặc ruột xoay bất toàn}. Đề nghị hội chẩn ngoại nhi."
]
]
},
{
"id": "duodenal-partial",
"exam": "fl-ugi",
"name": [
"Duodenal stenosis, web or annular pancreas",
"Hẹp, màng ngăn tá tràng hoặc tụy nhẫn"
],
"set": {
"stomach": [
"Stomach dilated, emptying slowly.",
"Dạ dày giãn, thoát thuốc chậm."
],
"duodenum": [
"Bulb and descending duodenum dilated to {d} mm, with {an annular narrowing at the second part|a thin web bulging distally, windsock|a smooth narrowing}. Contrast passes in a thin stream.",
"Hành tá tràng và đoạn D2 giãn, đường kính {d} mm, có {chỗ hẹp vòng ở đoạn D2|màng ngăn mỏng phồng về phía dưới, dạng túi gió|chỗ hẹp bờ đều}. Thuốc qua được thành dòng nhỏ."
],
"djj": [
"Duodenojejunal junction {in its normal place|not clearly shown because of slow passage}.",
"Góc tá hỗng tràng {ở vị trí bình thường|chưa xác định rõ do thuốc qua chậm}."
],
"jejunum": [
"A small amount of contrast reaches the jejunum.",
"Một ít thuốc xuống tới hỗng tràng."
]
},
"drop": [],
"end": [
[
"Incomplete duodenal obstruction at the second part, {suggesting annular pancreas|suggesting a duodenal web|cause not determined}. Paediatric surgical consultation advised; malrotation must be excluded.",
"Tắc tá tràng không hoàn toàn ở đoạn D2, {gợi ý tụy nhẫn|gợi ý màng ngăn tá tràng|chưa xác định nguyên nhân}. Đề nghị hội chẩn ngoại nhi; cần loại trừ ruột xoay bất toàn."
]
]
},
{
"id": "jejunal",
"exam": "xr-abdomen",
"name": [
"Jejunal or proximal ileal atresia",
"Teo hỗng tràng hoặc hồi tràng đoạn đầu"
],
"set": {
"gas": [
"Stomach, duodenum and {a few|several} dilated proximal loops, {triple bubble|with air-fluid levels}. No gas in the lower abdomen.",
"Dạ dày, tá tràng và {vài|nhiều} quai ruột non đầu giãn, {dấu ba bóng|có mức nước hơi}. Không có hơi ở bụng dưới."
],
"calcification": [
"{No calcification|Scattered peritoneal calcifications, meconium peritonitis}.",
"{Không thấy vôi hóa|Có các nốt vôi hóa rải rác trong phúc mạc, viêm phúc mạc phân su}."
],
"stool": [
"Colon not seen.",
"Không thấy khung đại tràng."
]
},
"drop": [],
"end": [
[
"Proximal small bowel obstruction, suggesting jejunal atresia. Paediatric surgical consultation advised.",
"Tắc ruột non đoạn cao, gợi ý teo hỗng tràng. Đề nghị hội chẩn ngoại nhi."
]
]
},
{
"id": "ileal",
"exam": "fl-enema",
"name": [
"Distal ileal atresia with microcolon",
"Teo hồi tràng đoạn cuối, vi đại tràng"
],
"set": {
"rectum": [
"Rectum small.",
"Trực tràng nhỏ."
],
"colon": [
"The whole colon is very small, microcolon, of normal length and position.",
"Toàn bộ khung đại tràng rất nhỏ (vi đại tràng), chiều dài và vị trí bình thường."
],
"caecum": [
"Caecum in the right iliac fossa. Contrast {enters a short collapsed terminal ileum and stops|does not enter the ileum}. The dilated loops are not reached.",
"Manh tràng ở hố chậu phải. Thuốc {vào một đoạn ngắn hồi tràng cuối xẹp rồi dừng lại|không vào được hồi tràng}. Không tới được các quai ruột giãn."
],
"evacuation": [
"No meconium evacuated.",
"Không thải được phân su."
]
},
"drop": [],
"end": [
[
"Unused microcolon with obstruction of the distal ileum, suggesting ileal atresia. Paediatric surgical consultation advised.",
"Vi đại tràng do không sử dụng, tắc hồi tràng đoạn cuối, gợi ý teo hồi tràng. Đề nghị hội chẩn ngoại nhi."
]
]
},
{
"id": "meconium-ileus",
"exam": "fl-enema",
"name": [
"Meconium ileus, therapeutic enema",
"Tắc ruột phân su, thụt tháo điều trị"
],
"set": {
"colon": [
"Microcolon of normal position.",
"Vi đại tràng, vị trí bình thường."
],
"caecum": [
"Contrast refluxes into the terminal ileum, which is filled with {multiple meconium pellets|thick meconium}; dilated loops above are {reached|not reached}.",
"Thuốc trào lên hồi tràng cuối, lòng chứa {nhiều viên phân su|phân su đặc}; các quai giãn phía trên {đã được làm đầy thuốc|chưa tới được}."
],
"evacuation": [
"{Meconium passed after the enema|Little meconium passed}, no leak of contrast.",
"{Thải được phân su sau thụt|Thải được ít phân su}, không có thuốc rò ra ngoài."
],
"rectum": [
"Rectum small.",
"Trực tràng nhỏ."
]
},
"drop": [],
"end": [
[
"Meconium ileus. Therapeutic enema {with good evacuation|with partial result; a repeat enema may be considered after 12 to 24 hours if the baby is stable}. Sweat test or genetic test for cystic fibrosis advised.",
"Tắc ruột phân su. Thụt tháo điều trị {thải phân su tốt|đáp ứng một phần; có thể thụt lại sau 12 đến 24 giờ nếu trẻ ổn định}. Đề nghị làm xét nghiệm mồ hôi hoặc xét nghiệm gen xơ nang."
]
]
},
{
"id": "meconium-plug",
"exam": "fl-enema",
"name": [
"Meconium plug and small left colon",
"Nút phân su, hội chứng đại tràng trái nhỏ"
],
"set": {
"rectum": [
"Rectum of normal calibre.",
"Trực tràng khẩu kính bình thường."
],
"colon": [
"Descending and sigmoid colon {small, with an abrupt change at the splenic flexure|of normal calibre}, filled with long filling defects of meconium.",
"Đại tràng xuống và sigma {nhỏ, thay đổi khẩu kính đột ngột ở góc lách|khẩu kính bình thường}, lòng có các hình khuyết dài do phân su."
],
"evacuation": [
"Meconium plugs passed during and after the study.",
"Thải được các nút phân su trong và sau khi chụp."
]
},
"drop": [
"caecum"
],
"end": [
[
"Meconium plug syndrome{ with small left colon| alone}, treated by the enema. Clinical follow-up; rectal biopsy if bowel function does not become normal.",
"Hội chứng nút phân su{ kèm đại tràng trái nhỏ| đơn thuần}, đã thụt tháo. Theo dõi lâm sàng; sinh thiết trực tràng nếu trẻ không đi tiêu bình thường."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Vomiting in the first day, bilious unless the obstruction is above the papilla; a distended abdomen and no meconium point to a distal obstruction. Ask about the prenatal scan and trisomy 21.",
"Nôn trong ngày đầu, nôn mật trừ khi tắc trên bóng Vater; bụng chướng và không có phân su gợi ý tắc thấp. Hỏi kết quả siêu âm tiền sản và trisomy 21."
]
},
{
"kind": "ddx",
"text": [
"A double bubble has several causes: malrotation was the most frequent cause of congenital duodenal obstruction in one large series, before annular pancreas, web and atresia.",
"Dấu bóng đôi có nhiều nguyên nhân: trong một loạt ca lớn, ruột xoay bất toàn là nguyên nhân thường gặp nhất của tắc tá tràng bẩm sinh, sau đó là tụy nhẫn, màng ngăn và teo tá tràng."
],
"ref": "25124975",
"quote": "Malrotation was diagnosed in 174 patients, annular pancreas in 66, duodenal web in 55, duodenal atresia or stenosis in 9, preduodenal portal vein in 2, and congenital band compression in 1."
},
{
"kind": "cut",
"text": [
"Plain films showed a double bubble or air-fluid levels in only about two thirds of congenital duodenal obstructions.",
"X-quang chỉ thấy dấu bóng đôi hoặc mức nước hơi ở khoảng hai phần ba trường hợp tắc tá tràng bẩm sinh."
],
"ref": "25124975",
"quote": "X-rays of the upper abdomen demonstrated the presence of a typical double-bubble sign or air-fluid levels in 68.64% of patients"
},
{
"kind": "trap",
"text": [
"A baby with a microcolon is fragile: in preterm babies, all perforations during the enema happened in those with a microcolon. Use low pressure and dilute contrast.",
"Vi đại tràng dễ thủng: ở trẻ non tháng, mọi ca thủng khi thụt đều xảy ra ở trẻ có vi đại tràng. Dùng áp lực thấp và thuốc pha loãng."
],
"ref": "40108011",
"quote": "There were three events (3/128, 2.3%) of bowel perforation during enema, all had microcolon (p = 0.02)"
},
{
"kind": "next",
"text": [
"The enema treats most meconium plugs, and Hirschsprung disease was found in only a few of them.",
"Thụt tháo điều trị được hầu hết nút phân su, và chỉ một số ít trẻ sau đó được chẩn đoán Hirschsprung."
],
"ref": "22459290",
"quote": "Of those patients requiring treatment, contrast barium enema was used, with 97% success."
},
{
"kind": "next",
"text": [
"In simple meconium ileus about a third of babies were decompressed by enemas, more often when the enema was repeated.",
"Trong tắc ruột phân su không biến chứng, khoảng một phần ba trẻ được giải áp bằng thụt tháo, thường khi thụt nhiều lần."
],
"ref": "33789802",
"quote": "Infants with simple MI achieving successful enema decompression were more likely to have had repeat enemas than those who proceeded to laparotomy."
}
],
"see": []
},
{
"id": "anorectal",
"region": "gi",
"urgent": 2,
"name": [
"Anorectal malformation",
"Dị tật hậu môn - trực tràng"
],
"also": "không hậu môn; hậu môn nắp; rò trực tràng niệu đạo; rò tiền đình; VACTERL; chụp đầu dưới đại tràng; distal colostogram; imperforate anus; invertogram",
"fig": "anorectal malformation distal colostogram",
"variants": [
{
"id": "perineal-us",
"exam": "us-perineum",
"name": [
"Perineal ultrasound in the newborn",
"Siêu âm tầng sinh môn ở trẻ sơ sinh"
],
"set": {
"pouch": [
"No anal canal. The rectal pouch, filled with meconium, ends {above|within|below} the expected sphincter complex.",
"Không thấy ống hậu môn. Túi cùng trực tràng chứa phân su kết thúc {trên|ngang|dưới} vị trí dự kiến của phức hợp cơ thắt."
],
"distance": [
"Distance from the end of the pouch to the perineal skin: {d} mm, measured {at rest|while straining}.",
"Khoảng cách từ túi cùng trực tràng đến da tầng sinh môn: {d} mm, đo {lúc nằm yên|lúc rặn}."
],
"fistula": [
"{No fistula seen|A fistulous track towards the {urethra|bladder neck|vestibule|perineum}}.",
"{Không thấy đường rò|Có đường rò hướng về {niệu đạo|cổ bàng quang|tiền đình|tầng sinh môn}}."
],
"sphincter": [
"Sphincter complex {seen|poorly seen}.",
"Phức hợp cơ thắt {quan sát được|quan sát kém}."
]
},
"drop": [],
"end": [
[
"Anorectal malformation without visible anus, rectal pouch {d} mm from the skin. Paediatric surgical consultation advised; the level is confirmed by the distal colostogram or at surgery.",
"Dị tật hậu môn - trực tràng không có lỗ hậu môn, túi cùng trực tràng cách da {d} mm. Đề nghị hội chẩn ngoại nhi; mức tổn thương được xác định bằng chụp đầu dưới đại tràng hoặc khi phẫu thuật."
]
]
},
{
"id": "cross-table",
"exam": "xr-abdomen",
"name": [
"Prone cross-table lateral radiograph",
"Phim nghiêng tia ngang tư thế nằm sấp"
],
"set": {
"gas": [
"Film taken at {time} hours of age. Gas in the bowel down to the rectal pouch, no dilated loops.",
"Phim chụp lúc {time} giờ tuổi. Hơi xuống tới túi cùng trực tràng, quai ruột không giãn."
],
"calcification": [
"Marker on the anal dimple. Distance from the gas in the pouch to the marker: {d} mm. {No gas in the bladder|Gas in the bladder}. No abnormal calcification.",
"Đặt vật đánh dấu tại hố hậu môn. Khoảng cách từ hơi túi cùng trực tràng đến vật đánh dấu: {d} mm. {Không có|Có} hơi trong bàng quang. Không có vôi hóa bất thường."
],
"bones": [
"Sacrum: {normal|hypoplastic, {count} sacral vertebrae seen|hemisacrum}.",
"Xương cùng: {bình thường|thiểu sản, thấy {count} đốt cùng|thiếu nửa xương cùng}."
]
},
"drop": [
"stool"
],
"end": [
[
"Rectal pouch {d} mm from the skin marker{; no sign of a urinary fistula|; gas in the bladder suggests a fistula to the urinary tract}. The plain film can mislead: correlate with perineal ultrasound.",
"Túi cùng trực tràng cách vật đánh dấu {d} mm{; chưa thấy dấu hiệu rò tiết niệu|; hơi trong bàng quang gợi ý rò vào đường tiết niệu}. Phim thường có thể sai lệch: đối chiếu siêu âm tầng sinh môn."
]
]
},
{
"id": "colostogram",
"exam": "fl-enema",
"name": [
"Distal colostogram before definitive repair",
"Chụp đầu dưới đại tràng trước phẫu thuật tạo hình"
],
"set": {
"technique": [
"Water-soluble contrast injected by hand through the distal stoma, with a catheter and a balloon pulled against the stoma, lateral views. Fluoroscopy time {time} seconds.",
"Bơm thuốc cản quang tan trong nước bằng tay qua miệng hậu môn nhân tạo đầu dưới, ống thông có bóng kéo sát miệng nối, chụp nghiêng. Thời gian chiếu {time} giây."
],
"rectum": [
"The distal rectum ends {above|at|below} the pubococcygeal line, {d} mm from the perineal marker.",
"Đầu dưới trực tràng kết thúc {trên|ngang|dưới} đường mu - cụt, cách vật đánh dấu tầng sinh môn {d} mm."
],
"colon": [
"{A fistula fills from the rectum to the {bulbar urethra|prostatic urethra|bladder neck|vestibule}|No fistula filled at adequate distension}.",
"{Thuốc vào đường rò từ trực tràng tới {niệu đạo hành|niệu đạo tiền liệt|cổ bàng quang|tiền đình}|Không thấy đường rò dù trực tràng đã căng đủ}."
],
"caecum": [
"Distal colon of normal calibre between the stoma and the rectum.",
"Đại tràng đoạn dưới từ miệng nối đến trực tràng khẩu kính bình thường."
],
"evacuation": [
"Contrast {seen|not seen} in the bladder at the end.",
"Cuối thì {có|không có} thuốc trong bàng quang."
]
},
"drop": [],
"end": [
[
"Distal rectum {d} mm from the perineum, {with a rectourinary fistula|with a rectovestibular fistula|without a fistula shown}. For planning of the repair.",
"Đầu dưới trực tràng cách tầng sinh môn {d} mm, {có rò trực tràng - tiết niệu|có rò trực tràng - tiền đình|chưa thấy đường rò}. Phục vụ lập kế hoạch phẫu thuật."
]
]
},
{
"id": "spine",
"exam": "us-spine",
"name": [
"Spinal screening in anorectal malformation",
"Siêu âm tầm soát tủy sống trong dị tật hậu môn"
],
"set": {
"conus": [
"Conus medullaris {at the level of L{level}, low|at L1 to L2, normal}.",
"Chóp tủy {ngang L{level}, thấp|ngang L1 - L2, bình thường}."
],
"filum": [
"Filum terminale {thickened to {thick} mm|of normal thickness}, {with|without} a fatty component.",
"Dây tận cùng {dày {thick} mm|bề dày bình thường}, {có|không có} thành phần mỡ."
],
"cord": [
"Cord pulsation {reduced|normal}.",
"Dao động của tủy theo nhịp tim {giảm|bình thường}."
]
},
"drop": [],
"end": [
[
"{Signs of a tethered cord|No sign of a tethered cord} in a baby with anorectal malformation. {MRI of the spine and neurosurgical consultation advised|Clinical follow-up}.",
"{Dấu hiệu tủy bám thấp|Chưa thấy dấu hiệu tủy bám thấp} ở trẻ dị tật hậu môn - trực tràng. {Đề nghị chụp cộng hưởng từ cột sống và hội chẩn phẫu thuật thần kinh|Theo dõi lâm sàng}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"No anus or an abnormal opening found at the first examination of the newborn. Meconium in the urine or at the vestibule shows the fistula.",
"Không thấy lỗ hậu môn hoặc lỗ bất thường khi khám sơ sinh. Phân su trong nước tiểu hoặc ở tiền đình cho biết có đường rò."
]
},
{
"kind": "epi",
"text": [
"Associated anomalies are frequent: tethered cord in about 1 in 5, sacral dysplasia in about 1 in 6, hydronephrosis in about 1 in 4.",
"Dị tật kèm theo thường gặp: tủy bám thấp khoảng 1/5, loạn sản xương cùng khoảng 1/6, ứ nước thận khoảng 1/4."
],
"ref": "29602552",
"quote": "The most commonly identified anomalies by screening category were: spinal: tethered cord (20.6%); vertebral: sacral dysplasia/hemisacrum (17.8%); cardiac: patent foramen ovale (58.0%); renal: hydronephrosis (22.7%); limb: absent radius (7.9%)."
},
{
"kind": "cut",
"text": [
"For the distance of the pouch to the skin, the invertogram is the least reliable; perineal ultrasound and the colostogram do much better.",
"Để đo khoảng cách túi cùng đến da, phim lộn ngược kém tin cậy nhất; siêu âm tầng sinh môn và chụp đầu dưới đại tràng chính xác hơn nhiều."
],
"ref": "26857524",
"quote": "The retrieved sensitivities of perineal ultrasound and colostography for the diagnosis of rectal pouch distance from skin in imperforate anus were 86% and 100%, respectively."
},
{
"kind": "trap",
"text": [
"Inject the distal colostogram by hand and stop when the end of the rectum becomes convex: high pressure can perforate the rectum, and too little pressure hides the fistula.",
"Bơm thuốc đầu dưới bằng tay và dừng khi đầu dưới trực tràng căng phồng: áp lực cao có thể làm thủng trực tràng, áp lực quá thấp làm bỏ sót đường rò."
],
"ref": "32550125",
"quote": "Injection of contrast should be stopped once the distal end of the colon has a convex shape."
},
{
"kind": "ddx",
"text": [
"Cloacal malformation in a girl with a single perineal opening, anterior ectopic anus, Hirschsprung disease, caudal regression.",
"Dị tật ổ nhớp ở bé gái chỉ có một lỗ ở tầng sinh môn, lỗ hậu môn lạc chỗ ra trước, bệnh Hirschsprung, hội chứng thoái triển đuôi."
]
},
{
"kind": "next",
"text": [
"Screen every child for VACTERL anomalies: spine, kidneys, heart, limbs. MRI colostography is an alternative and shows the sacrum better.",
"Tầm soát dị tật VACTERL ở mọi trẻ: cột sống, thận, tim, chi. Cộng hưởng từ đầu dưới đại tràng là lựa chọn khác và đánh giá xương cùng tốt hơn."
],
"ref": "23932626",
"quote": "MRI was more accurate for the detection of sacral anomalies."
}
],
"see": []
},
{
"id": "oesophageal-atresia",
"region": "gi",
"urgent": 3,
"name": [
"Oesophageal atresia and tracheo-oesophageal fistula",
"Teo thực quản, rò khí - thực quản"
],
"also": "teo thực quản; rò khí thực quản; Replogle; ống thông cuộn; rò chữ H; hẹp miệng nối; xì miệng nối; VACTERL; esophageal atresia; TEF",
"fig": "esophageal atresia tracheoesophageal fistula radiograph",
"variants": [
{
"id": "typec",
"exam": "xr-chest",
"name": [
"Atresia with a distal fistula",
"Teo thực quản có rò đầu dưới"
],
"set": {
"devices": [
"Nasogastric tube coiled in a blind upper pouch, its tip at the level of T{level}.",
"Ống thông dạ dày cuộn lại trong túi cùng thực quản trên, đầu ống ngang mức T{level}."
],
"airway": [
"Upper pouch distended with air, pushing the trachea forward.",
"Túi cùng trên chứa hơi, đẩy khí quản ra trước."
],
"diaphragm": [
"Gas in the stomach and bowel below the diaphragm.",
"Có hơi trong dạ dày và ruột dưới cơ hoành."
],
"lungs": [
"{Clear lungs|Patchy opacities in the {right upper lobe|both lungs}, aspiration}.",
"{Hai phổi sáng|Các đám mờ ở {thùy trên phổi phải|hai phổi}, viêm phổi hít}."
],
"heart": [
"Heart size normal. Aortic arch {on the left|probably on the right}.",
"Bóng tim không to. Quai động mạch chủ {bên trái|có thể bên phải}."
],
"bones": [
"Vertebrae: {normal|segmentation anomaly at {level2}}. Ribs normal.",
"Đốt sống: {bình thường|bất thường phân đốt tại {level2}}. Xương sườn bình thường."
],
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
]
},
"drop": [],
"end": [
[
"Oesophageal atresia with a distal tracheo-oesophageal fistula, upper pouch ending at T{level}. Paediatric surgical consultation; echocardiography for the side of the arch and the heart.",
"Teo thực quản có rò khí - thực quản đầu dưới, túi cùng trên ngang T{level}. Đề nghị hội chẩn ngoại nhi; siêu âm tim xác định bên quai động mạch chủ và dị tật tim."
]
]
},
{
"id": "pure",
"exam": "xr-chest",
"name": [
"Atresia without a distal fistula, gasless abdomen",
"Teo thực quản không rò đầu dưới, bụng không hơi"
],
"set": {
"devices": [
"Nasogastric tube stops in the upper pouch at T{level}.",
"Ống thông dạ dày dừng trong túi cùng trên ngang T{level}."
],
"diaphragm": [
"No gas in the stomach or bowel: gasless abdomen. Diaphragm normal in position.",
"Không có hơi trong dạ dày và ruột: bụng không hơi. Cơ hoành vị trí bình thường."
],
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
]
},
"drop": [],
"end": [
[
"Oesophageal atresia without a distal fistula (pure atresia or a proximal fistula only), probably a long gap. Paediatric surgical consultation advised.",
"Teo thực quản không có rò đầu dưới (teo đơn thuần hoặc chỉ rò đầu trên), nhiều khả năng khoảng cách hai đầu xa. Đề nghị hội chẩn ngoại nhi."
]
]
},
{
"id": "htype",
"exam": "fl-ugi",
"name": [
"H-type fistula, prone pull-back study",
"Rò chữ H, chụp thực quản nằm sấp rút ống dần"
],
"set": {
"technique": [
"Contrast injected through a nasogastric tube pulled back slowly from the stomach, child prone, lateral views, pulsed fluoroscopy. Fluoroscopy time {time} seconds.",
"Bơm thuốc qua ống thông dạ dày rút dần từ dạ dày lên, trẻ nằm sấp, chụp nghiêng, chiếu tia ngắt quãng. Thời gian chiếu {time} giây."
],
"oesophagus": [
"Oesophagus continuous. {A short oblique track runs upwards from the oesophagus to the trachea at T{level}|No fistula seen at adequate distension}.",
"Thực quản liên tục. {Có đường rò ngắn chạy chếch lên từ thực quản vào khí quản ngang T{level}|Không thấy đường rò dù thực quản căng đủ}."
]
},
"drop": [],
"end": [
[
"{H-type tracheo-oesophageal fistula at T{level}|No fistula shown; a single study does not exclude an H-type fistula}. {Paediatric surgical consultation advised|Repeat study or bronchoscopy if suspicion remains}.",
"{Rò khí - thực quản chữ H ngang T{level}|Chưa thấy đường rò; một lần chụp không loại trừ rò chữ H}. {Đề nghị hội chẩn ngoại nhi|Chụp lại hoặc nội soi phế quản nếu còn nghi ngờ}."
]
]
},
{
"id": "leak",
"exam": "fl-ugi",
"name": [
"Anastomotic leak after repair",
"Xì miệng nối sau phẫu thuật"
],
"set": {
"technique": [
"Water-soluble contrast {by mouth|through the transanastomotic tube pulled back above the anastomosis}, frontal and lateral views. Fluoroscopy time {time} seconds.",
"Thuốc cản quang tan trong nước {đường uống|qua ống thông qua miệng nối, rút lên trên miệng nối}, chụp thẳng và nghiêng. Thời gian chiếu {time} giây."
],
"oesophagus": [
"Contrast leaks at the anastomosis at T{level}, {into a small contained collection|along the chest drain|into the pleural space}. Calibre of the anastomosis {d} mm.",
"Thuốc rò ra tại miệng nối ngang T{level}, {vào ổ đọng nhỏ khu trú|theo dẫn lưu màng phổi|vào khoang màng phổi}. Khẩu kính miệng nối {d} mm."
]
},
"drop": [],
"end": [
[
"Anastomotic leak after oesophageal atresia repair, {contained|not contained}. Surgical team informed.",
"Xì miệng nối sau phẫu thuật teo thực quản, {khu trú|không khu trú}. Đã báo nhóm phẫu thuật."
]
]
},
{
"id": "stricture",
"exam": "fl-ugi",
"name": [
"Anastomotic stricture",
"Hẹp miệng nối"
],
"set": {
"oesophagus": [
"Narrowing at the anastomosis at T{level}, {d} mm, compared with {d2} mm above it. Upper oesophagus dilated, slow passage. {No leak|No recurrent fistula}.",
"Hẹp tại miệng nối ngang T{level}, khẩu kính {d} mm so với {d2} mm phía trên. Thực quản đoạn trên giãn, thuốc qua chậm. {Không rò|Không có rò tái phát}."
],
"junction": [
"{Gastro-oesophageal reflux up to {level2}|No reflux during the study}.",
"{Trào ngược dạ dày - thực quản lên tới {level2}|Không thấy trào ngược trong thời gian khảo sát}."
]
},
"drop": [],
"end": [
[
"Anastomotic stricture of the oesophagus, narrowest {d} mm. Consultation for dilatation advised.",
"Hẹp miệng nối thực quản, chỗ hẹp nhất {d} mm. Đề nghị hội chẩn nong thực quản."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Frothy saliva, choking at the first feed, or a tube that cannot be passed into the stomach. Prenatal polyhydramnios and a small stomach bubble.",
"Trẻ chảy nhiều nước bọt có bọt, sặc ngay cữ bú đầu hoặc không đặt được ống thông vào dạ dày. Tiền sản đa ối, dạ dày nhỏ."
]
},
{
"kind": "epi",
"text": [
"Oesophageal atresia affects about 1 in 2,600 newborns; after repair, stricture occurs in about a quarter and a leak in about a fifth.",
"Teo thực quản gặp ở khoảng 1/2.600 trẻ sơ sinh; sau phẫu thuật, hẹp miệng nối gặp ở khoảng 1/4 và xì miệng nối ở khoảng 1/5."
],
"ref": "33051081",
"quote": "Esophageal atresia (EA) is a life-threatening congenital condition, affecting one in 2600 newborns."
},
{
"kind": "cut",
"text": [
"Across decades of reports, the leak rate stayed at 11 to 16% while the stricture rate rose to 25 to 38%.",
"Qua nhiều thập niên, tỉ lệ xì miệng nối ổn định 11 đến 16%, còn tỉ lệ hẹp tăng lên 25 đến 38%."
],
"ref": "30112748",
"quote": "Leakage rate remained stable between 11 and 16%."
},
{
"kind": "trap",
"text": [
"An H-type fistula is rare and easily missed: one study confirmed it in only about half of children, and some needed three.",
"Rò chữ H hiếm và dễ bỏ sót: một lần chụp chỉ xác định được ở khoảng một nửa số trẻ, có trẻ cần chụp tới ba lần."
],
"ref": "26852298",
"quote": "In 11 (47.8 %), a single study confirmed the diagnosis, 8 (34.8 %) required two studies while 4 (17.4 %) required three studies."
},
{
"kind": "cut",
"text": [
"Oesophagography found the H-type fistula in about 86%; bronchoscopy is the reference.",
"Chụp thực quản phát hiện rò chữ H khoảng 86%; nội soi phế quản là tiêu chuẩn tham chiếu."
],
"ref": "40306483",
"quote": "Bronchoscopy had the highest diagnostic accuracy (100 %), whereas esophagography had a diagnostic rate of 86.4 %."
},
{
"kind": "ddx",
"text": [
"A tube curled in the pharynx or a perforation of the pharynx from the tube, laryngotracheo-oesophageal cleft, congenital oesophageal stenosis.",
"Ống thông cuộn ở hầu hoặc thủng hầu do đặt ống, khe hở thanh - khí - thực quản, hẹp thực quản bẩm sinh."
]
},
{
"kind": "next",
"text": [
"Do not inject contrast into the upper pouch in the newborn: air in the pouch is enough and contrast risks aspiration. Screen for VACTERL and the side of the aortic arch before surgery.",
"Không bơm thuốc cản quang vào túi cùng trên ở trẻ sơ sinh: hơi trong túi cùng là đủ, thuốc dễ gây hít sặc. Tầm soát VACTERL và bên quai động mạch chủ trước mổ."
]
}
],
"see": []
},
{
"id": "cdh",
"region": "chest",
"urgent": 3,
"name": [
"Congenital diaphragmatic hernia and its mimics",
"Thoát vị hoành bẩm sinh và các tổn thương giống thoát vị"
],
"also": "thoát vị hoành; Bochdalek; Morgagni; nhão cơ hoành; liệt cơ hoành; ruột trong lồng ngực; CDH; eventration",
"fig": "congenital diaphragmatic hernia radiograph",
"variants": [
{
"id": "left",
"exam": "xr-chest",
"name": [
"Left Bochdalek hernia in the newborn",
"Thoát vị hoành trái (Bochdalek) ở trẻ sơ sinh"
],
"set": {
"lungs": [
"Multiple gas-filled loops in the left hemithorax, {with|without} the stomach. Left lung compressed, little aerated lung at the apex. Right lung {aerated|partly collapsed}.",
"Nhiều quai ruột chứa hơi trong nửa ngực trái, {có|không có} dạ dày. Phổi trái bị ép, chỉ còn ít nhu mô thông khí ở đỉnh. Phổi phải {thông khí tốt|xẹp một phần}."
],
"heart": [
"Heart and mediastinum shifted to the right.",
"Tim và trung thất bị đẩy sang phải."
],
"diaphragm": [
"Left hemidiaphragm not seen. Few gas-filled loops in the abdomen.",
"Không thấy vòm hoành trái. Ổ bụng ít quai ruột chứa hơi."
],
"devices": [
"Nasogastric tube tip {in the left hemithorax|below the diaphragm}. {Endotracheal tube tip at {level}|No endotracheal tube}.",
"Đầu ống thông dạ dày {trong nửa ngực trái|dưới cơ hoành}. {Đầu nội khí quản ngang {level}|Không có ống nội khí quản}."
],
"airway": [
"Trachea shifted to the right.",
"Khí quản bị đẩy lệch sang phải."
],
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
]
},
"drop": [
"pleura"
],
"end": [
[
"Left congenital diaphragmatic hernia with bowel{ and stomach| without the stomach} in the chest and mediastinal shift to the right. Neonatal and paediatric surgical consultation.",
"Thoát vị hoành trái bẩm sinh, ruột{ và dạ dày| không kèm dạ dày} lên lồng ngực, trung thất bị đẩy sang phải. Đề nghị hội chẩn sơ sinh và ngoại nhi."
]
]
},
{
"id": "right",
"exam": "xr-chest",
"name": [
"Right-sided hernia",
"Thoát vị hoành phải"
],
"set": {
"lungs": [
"Opacity in the lower right hemithorax {with|without} gas-filled loops above it. Right lung compressed.",
"Đám mờ ở nửa dưới ngực phải {có|không có} quai ruột chứa hơi phía trên. Phổi phải bị ép."
],
"heart": [
"Heart size normal. Mediastinum shifted to the left.",
"Kích thước tim bình thường. Trung thất bị đẩy sang trái."
],
"diaphragm": [
"Right hemidiaphragm not seen. Liver shadow {in the chest|not seen in the right upper abdomen}.",
"Không thấy vòm hoành phải. Bóng gan {lên ngực|không thấy ở hạ sườn phải}."
],
"airway": [
"Trachea shifted to the left.",
"Khí quản bị đẩy lệch sang trái."
],
"devices": [
"Nasogastric tube tip below the diaphragm. {Endotracheal tube tip at {level}|No endotracheal tube}.",
"Đầu ống thông dạ dày dưới cơ hoành. {Đầu nội khí quản ngang {level}|Không có ống nội khí quản}."
],
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
]
},
"drop": [
"pleura"
],
"end": [
[
"Right congenital diaphragmatic hernia, probably containing the liver. Ultrasound can confirm the content. Neonatal and paediatric surgical consultation.",
"Thoát vị hoành phải bẩm sinh, nhiều khả năng có gan. Siêu âm giúp xác định thành phần thoát vị. Đề nghị hội chẩn sơ sinh và ngoại nhi."
]
]
},
{
"id": "morgagni",
"exam": "xr-chest",
"name": [
"Morgagni hernia in a child",
"Thoát vị Morgagni ở trẻ lớn"
],
"set": {
"heart": [
"Rounded mass at the {right|left} cardiophrenic angle, {containing gas-filled bowel|of soft tissue density}, anterior on the lateral view. Heart size normal.",
"Khối tròn ở góc tâm hoành {phải|trái}, {chứa quai ruột có hơi|đậm độ mô mềm}, nằm phía trước trên phim nghiêng. Bóng tim không to."
],
"diaphragm": [
"The rest of both hemidiaphragms is normal.",
"Phần còn lại của hai vòm hoành bình thường."
]
},
"drop": [],
"end": [
[
"Anterior cardiophrenic mass, suggesting a Morgagni hernia. CT or ultrasound to confirm and surgical consultation advised.",
"Khối góc tâm hoành phía trước, gợi ý thoát vị Morgagni. Đề nghị chụp cắt lớp vi tính hoặc siêu âm xác định và hội chẩn ngoại khoa."
]
]
},
{
"id": "postop",
"exam": "xr-chest",
"name": [
"After repair",
"Sau phẫu thuật"
],
"set": {
"lungs": [
"{Left|Right} lung {partly re-expanded, with an air space in the {left|right} lower chest|fully re-expanded}. {No gas-filled loop above the diaphragm|Gas-filled loop above the repaired diaphragm, recurrence to be excluded}.",
"Phổi {trái|phải} {nở một phần, còn khoang khí ở đáy ngực {trái|phải}|nở hoàn toàn}. {Không thấy quai ruột trên cơ hoành|Có quai ruột chứa hơi trên cơ hoành đã vá, cần loại trừ tái phát}."
],
"pleura": [
"{No pleural effusion|Pleural effusion on the operated side}.",
"{Không tràn dịch màng phổi|Tràn dịch màng phổi bên phẫu thuật}."
],
"heart": [
"Heart size normal. Mediastinum {back in the midline|still slightly shifted}.",
"Kích thước tim bình thường. Trung thất {đã về giữa|còn lệch nhẹ}."
],
"diaphragm": [
"Repaired hemidiaphragm {in a normal position|elevated}.",
"Vòm hoành đã vá {ở vị trí bình thường|nằm cao}."
],
"devices": [
"{Chest drain on the operated side|No drain}. {Endotracheal tube tip at {level}|No endotracheal tube}.",
"{Dẫn lưu màng phổi bên phẫu thuật|Không có dẫn lưu}. {Đầu nội khí quản ngang {level}|Không có ống nội khí quản}."
],
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
]
},
"drop": [],
"end": [
[
"After repair of a diaphragmatic hernia: {expected post-operative appearance|possible recurrence, ultrasound or contrast study advised}.",
"Sau mổ thoát vị hoành: {hình ảnh sau mổ phù hợp|nghi tái phát, đề nghị siêu âm hoặc chụp cản quang}."
]
]
},
{
"id": "eventration",
"exam": "us-chest",
"name": [
"Eventration or paralysis, the mimic",
"Nhão hoặc liệt cơ hoành, tổn thương giống thoát vị"
],
"set": {
"diaphragm": [
"{Right|Left} hemidiaphragm continuous but thin and elevated, {with reduced|with paradoxical|with no} motion on breathing, compared with the other side.",
"Vòm hoành {phải|trái} liên tục nhưng mỏng, nằm cao, {giảm vận động|vận động nghịch thường|mất vận động} khi thở, so với bên đối diện."
],
"lung": [
"Lung base above it compressed, no consolidation.",
"Đáy phổi phía trên bị ép, không đông đặc."
]
},
"drop": [],
"end": [
[
"Elevated {right|left} hemidiaphragm, continuous, with abnormal motion: eventration or paralysis rather than a hernia.",
"Vòm hoành {phải|trái} nằm cao, liên tục, vận động bất thường: nghĩ nhão hoặc liệt cơ hoành hơn là thoát vị."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Respiratory distress at birth with a scaphoid abdomen and heart sounds heard on the right, often known from the prenatal scan. Morgagni hernia is often found by chance in an older child.",
"Suy hô hấp ngay sau sinh, bụng lõm lòng thuyền, tim đập lệch phải, thường đã biết từ siêu âm tiền sản. Thoát vị Morgagni hay được phát hiện tình cờ ở trẻ lớn."
]
},
{
"kind": "epi",
"text": [
"Most hernias are on the left; right-sided ones make up about one in six.",
"Phần lớn thoát vị ở bên trái; bên phải chiếm khoảng 1/6."
],
"ref": "27342009",
"quote": "A total of 330 CDH patients were treated more than the 12-year study period, with 274 (83%) left-sided and 56 (17%) right-sided cases identified."
},
{
"kind": "cut",
"text": [
"Before birth, survival is better with a left-sided defect, the liver below the diaphragm and a larger lung volume on MRI.",
"Trước sinh, tiên lượng sống tốt hơn khi thoát vị bên trái, gan không lên ngực và thể tích phổi lớn trên cộng hưởng từ."
],
"ref": "21915885",
"quote": "Survival was associated with left-sided defects (OR 2.52; p = 0.01), \"liver down\" (OR 0.18; p < 0.00001), a higher TFLV (MD 9.63; p < 0.00001)"
},
{
"kind": "cut",
"text": [
"Liver herniation and a stomach behind the heart predict death about equally well.",
"Gan lên ngực và dạ dày nằm sau tim có giá trị tiên lượng tử vong tương đương nhau."
],
"ref": "36102982",
"quote": "The predictive values for mortality were similar between the presence of liver herniation and retrocardiac fetal stomach position."
},
{
"kind": "trap",
"text": [
"On the first film the bowel may not yet contain gas and the hernia looks like a solid mass or an effusion. Note the position of the gastric tube; ultrasound shows the content.",
"Trên phim đầu tiên ruột có thể chưa có hơi, khối thoát vị giống khối đặc hoặc tràn dịch. Ghi nhận vị trí ống thông dạ dày; siêu âm giúp xác định thành phần."
]
},
{
"kind": "ddx",
"text": [
"Congenital pulmonary airway malformation, eventration or paralysis of the diaphragm, pleural effusion, oesophageal duplication cyst.",
"Dị dạng đường thở phổi bẩm sinh, nhão hoặc liệt cơ hoành, tràn dịch màng phổi, nang đôi thực quản."
]
},
{
"kind": "epi",
"text": [
"Morgagni hernias are often found by chance and are common in children with Down syndrome.",
"Thoát vị Morgagni thường được phát hiện tình cờ và hay gặp ở trẻ mắc hội chứng Down."
],
"ref": "32551107",
"quote": "Associated Down's Syndrome was detected in 3 (38%) cases."
},
{
"kind": "next",
"text": [
"A newborn with a hernia is intubated, decompressed with a gastric tube and stabilised before surgery; avoid bag and mask ventilation. Report the tube positions on every film.",
"Trẻ sơ sinh thoát vị hoành cần đặt nội khí quản, đặt ống thông dạ dày giải áp và ổn định trước mổ; tránh bóp bóng qua mặt nạ. Ghi vị trí các ống trên mỗi phim."
]
}
],
"see": []
},
{
"id": "abdominal-wall",
"region": "gi",
"urgent": 2,
"name": [
"Gastroschisis, omphalocele and umbilical hernia",
"Hở thành bụng, thoát vị cuống rốn và thoát vị rốn"
],
"also": "hở thành bụng; thoát vị cuống rốn; thoát vị rốn; gastroschisis; omphalocele; exomphalos; thoát vị dây rốn",
"fig": "gastroschisis omphalocele",
"variants": [
{
"id": "omphalocele",
"exam": "us-abdomen",
"name": [
"Omphalocele, screening after birth",
"Thoát vị cuống rốn, tầm soát sau sinh"
],
"set": {
"liver": [
"A sac at the umbilicus, defect {d} mm wide, containing {bowel only|bowel and part of the liver}. Hepatic veins and portal vein {normal|stretched towards the sac}.",
"Túi thoát vị tại rốn, lỗ khuyết rộng {d} mm, chứa {ruột đơn thuần|ruột và một phần gan}. Tĩnh mạch gan và tĩnh mạch cửa {bình thường|bị kéo dài về phía túi}."
],
"kidneys": [
"Kidneys: {normal|{anomaly}}.",
"Hai thận: {bình thường|{anomaly}}."
],
"bowel": [
"Bowel in the sac {of normal calibre, with peristalsis|dilated, thick-walled}.",
"Ruột trong túi {khẩu kính bình thường, còn nhu động|giãn, thành dày}."
]
},
"drop": [
"appendix"
],
"end": [
[
"Omphalocele with a {d} mm defect containing {bowel|bowel and liver}. Screening for associated anomalies (echocardiography, kidneys, chromosomes) advised.",
"Thoát vị cuống rốn, lỗ khuyết {d} mm, chứa {ruột|ruột và gan}. Đề nghị tầm soát dị tật kèm theo (siêu âm tim, thận, nhiễm sắc thể)."
]
]
},
{
"id": "gastroschisis-contrast",
"exam": "fl-ugi",
"name": [
"Gastroschisis after closure, feeds not tolerated",
"Hở thành bụng sau khi đóng, không dung nạp sữa"
],
"set": {
"duodenum": [
"Duodenum {of normal calibre|dilated}.",
"Tá tràng {khẩu kính bình thường|giãn}."
],
"djj": [
"Duodenojejunal junction {in an abnormal position, as expected in gastroschisis|in the midline}.",
"Góc tá hỗng tràng {ở vị trí bất thường, phù hợp với hở thành bụng|ở đường giữa}."
],
"jejunum": [
"Proximal small bowel dilated to {d} mm, slow transit, {no narrowing seen to the colon|narrowing at {level}, suggesting atresia or stricture}.",
"Ruột non đoạn đầu giãn {d} mm, lưu thông chậm, {không thấy chỗ hẹp tới đại tràng|có đoạn hẹp tại {level}, gợi ý teo hoặc hẹp ruột}."
]
},
"drop": [],
"end": [
[
"Gastroschisis after closure: {dilated, slowly moving bowel without mechanical obstruction|obstruction at {level}, suggesting atresia or stricture}. Surgical consultation advised.",
"Hở thành bụng sau khi đóng: {ruột giãn, lưu thông chậm, chưa thấy tắc cơ học|tắc tại {level}, gợi ý teo hoặc hẹp ruột}. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "umbilical",
"exam": "us-abdomen",
"name": [
"Umbilical hernia in a child",
"Thoát vị rốn ở trẻ lớn"
],
"set": {
"bowel": [
"Umbilical defect {d} mm wide, containing {omental fat|a bowel loop}, {reducible with gentle pressure|not reducible}. Bowel wall {normal with peristalsis|thickened, with free fluid in the sac}.",
"Lỗ thoát vị rốn rộng {d} mm, chứa {mạc nối|quai ruột}, {đẩy lên được khi ép nhẹ|không đẩy lên được}. Thành ruột {bình thường, còn nhu động|dày, có dịch trong túi}."
]
},
"drop": [
"appendix"
],
"end": [
[
"Umbilical hernia, defect {d} mm, {reducible|not reducible, incarceration to be excluded}.",
"Thoát vị rốn, lỗ khuyết {d} mm, {đẩy lên được|không đẩy lên được, cần loại trừ nghẹt}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Usually known from the prenatal scan. Gastroschisis is bowel without a sac, beside the cord; omphalocele has a sac and other anomalies are common.",
"Thường đã biết từ siêu âm tiền sản. Hở thành bụng là ruột ra ngoài không có túi, cạnh dây rốn; thoát vị cuống rốn có túi và hay kèm dị tật khác."
]
},
{
"kind": "ddx",
"text": [
"Gastroschisis has no sac and lies to the right of the umbilicus; an omphalocele has a sac at the umbilicus.",
"Hở thành bụng không có túi và nằm bên phải rốn; thoát vị cuống rốn có túi ngay tại rốn."
],
"ref": "32482700",
"quote": "gastroschisis has no sac and the defect is to the right of the umbilicus, whereas an omphalocele typically has a sac and the defect is at the umbilicus"
},
{
"kind": "epi",
"text": [
"Omphalocele comes with chromosomal or genetic anomalies far more often than gastroschisis, and not all are found before birth.",
"Thoát vị cuống rốn kèm bất thường nhiễm sắc thể hoặc di truyền thường hơn nhiều so với hở thành bụng, và không phải đều phát hiện được trước sinh."
],
"ref": "24342556",
"quote": "With omphalocele, the main difficulty is the exclusion of associated conditions, not all diagnosed prenatally."
},
{
"kind": "epi",
"text": [
"About 1 in 11 babies with gastroschisis also has intestinal atresia, which brings more necrotising enterocolitis and feeding problems.",
"Khoảng 1/11 trẻ hở thành bụng có teo ruột kèm theo, làm tăng viêm ruột hoại tử và khó khăn nuôi ăn."
],
"ref": "34155327",
"quote": "183 (8.8%) with co-existing intestinal atresia"
},
{
"kind": "trap",
"text": [
"After gastroschisis the bowel is often slow and dilated without obstruction; the position of the duodenojejunal junction is abnormal by definition and is not a reason to call volvulus.",
"Sau hở thành bụng, ruột thường giãn và lưu thông chậm mà không tắc; góc tá hỗng tràng luôn ở vị trí bất thường và không phải là lý do để kết luận xoắn ruột."
]
},
{
"kind": "next",
"text": [
"Bowel necrosis, atresia and a vanishing gastroschisis carry the worst outcomes; report them clearly to the surgeon.",
"Hoại tử ruột, teo ruột và hở thành bụng tự đóng có tiên lượng xấu nhất; cần ghi rõ cho phẫu thuật viên."
],
"ref": "29628208",
"quote": "The most severe outcomes occur in patients with bowel necrosis at birth, intestinal atresias, or vanishing gastroschisis."
}
],
"see": []
},
{
"id": "ibd",
"region": "gi",
"urgent": 2,
"name": [
"Inflammatory bowel disease",
"Bệnh viêm ruột mạn (IBD)"
],
"also": "Crohn; viêm loét đại tràng; viêm đoạn cuối hồi tràng; dấu răng lược; rò quanh hậu môn; IBD; ulcerative colitis; MR enterography",
"fig": "Crohn disease children ultrasound MR enterography",
"variants": [
{
"id": "crohn-us",
"exam": "us-bowel",
"name": [
"Active Crohn disease of the terminal ileum",
"Crohn hoạt động ở hồi tràng cuối"
],
"set": {
"ileum": [
"Terminal ileum: wall thickened to {d} mm over {len} mm, {layers preserved|layers lost}, marked hyperaemia on colour Doppler, reduced compressibility.",
"Hồi tràng cuối: thành dày {d} mm trên đoạn dài {len} mm, {còn phân lớp|mất phân lớp}, tăng tưới máu rõ trên Doppler màu, kém đè xẹp."
],
"mesentery": [
"Echogenic, inflamed mesenteric fat around the ileum. Lymph nodes up to {size} mm. {No collection|A collection of {vol} ml}.",
"Mỡ mạc treo quanh hồi tràng tăng âm, viêm. Hạch mạc treo kích thước tới {size} mm. {Không có ổ tụ dịch|Có ổ tụ dịch thể tích {vol} ml}."
],
"colon": [
"Colon: {walls not thickened|wall of the {ascending colon|caecum} thickened to {d2} mm}.",
"Đại tràng: {thành không dày|thành {đại tràng lên|manh tràng} dày {d2} mm}."
]
},
"drop": [],
"end": [
[
"Active inflammation of the terminal ileum over {len} mm, consistent with Crohn disease in the right clinical setting. Endoscopy and MR enterography advised.",
"Viêm hoạt động hồi tràng cuối trên đoạn dài {len} mm, phù hợp bệnh Crohn nếu bệnh cảnh lâm sàng tương ứng. Đề nghị nội soi và chụp cộng hưởng từ ruột non."
]
]
},
{
"id": "crohn-stricture",
"exam": "us-bowel",
"name": [
"Crohn stricture",
"Hẹp ruột do Crohn"
],
"set": {
"ileum": [
"Terminal ileum: thick wall {d} mm, narrow lumen over {len} mm, {little|marked} hyperaemia.",
"Hồi tràng cuối: thành dày {d} mm, lòng hẹp trên đoạn dài {len} mm, tưới máu {ít|tăng rõ}."
],
"small": [
"Small bowel above the narrowing dilated to {d2} mm, with to-and-fro peristalsis.",
"Ruột non phía trên chỗ hẹp giãn {d2} mm, nhu động qua lại."
]
},
"drop": [],
"end": [
[
"Terminal ileal stricture with dilatation above it, {probably mainly inflammatory|probably mainly fibrotic}. MR enterography and gastroenterology consultation advised.",
"Hẹp hồi tràng cuối, ruột phía trên giãn, {nghĩ nhiều do viêm|nghĩ nhiều do xơ}. Đề nghị chụp cộng hưởng từ ruột non và hội chẩn tiêu hóa nhi."
]
]
},
{
"id": "crohn-mre",
"exam": "mr-enterography",
"name": [
"Active Crohn disease on MR enterography",
"Crohn hoạt động trên cộng hưởng từ ruột non"
],
"set": {
"ileum": [
"Terminal ileum: wall {d} mm over {len} mm, T2 hyperintense with mural oedema, layered enhancement, restricted diffusion.",
"Hồi tràng cuối: thành dày {d} mm trên đoạn dài {len} mm, tăng tín hiệu T2 do phù thành, ngấm thuốc phân lớp, hạn chế khuếch tán."
],
"small": [
"{No other small bowel segment involved|Skip lesions in the {jejunum|ileum}, total length {len2} mm}.",
"{Không có đoạn ruột non khác tổn thương|Tổn thương nhảy cóc ở {hỗng tràng|hồi tràng}, tổng chiều dài {len2} mm}."
],
"mesentery": [
"Comb sign, {mild|marked} fibrofatty proliferation, reactive nodes up to {size} mm. No abscess.",
"Dấu răng lược, tăng sinh mỡ xơ {nhẹ|rõ}, hạch phản ứng tới {size} mm. Không có áp xe."
]
},
"drop": [],
"end": [
[
"Active Crohn disease of the terminal ileum over {len} mm, without penetrating complication.",
"Bệnh Crohn hoạt động hồi tràng cuối trên đoạn dài {len} mm, chưa có biến chứng thủng rò."
]
]
},
{
"id": "crohn-penetrating",
"exam": "mr-enterography",
"name": [
"Penetrating Crohn disease, fistula or abscess",
"Crohn có biến chứng rò hoặc áp xe"
],
"set": {
"ileum": [
"Terminal ileum thick-walled and inflamed over {len} mm.",
"Hồi tràng cuối dày thành, viêm trên đoạn dài {len} mm."
],
"mesentery": [
"{An enteroenteric fistula|A fistula to the {bladder|abdominal wall}} and an abscess of {size} mm in the {right iliac fossa|pelvis}, with a rim of enhancement.",
"{Đường rò ruột - ruột|Đường rò vào {bàng quang|thành bụng}} và ổ áp xe kích thước {size} mm ở {hố chậu phải|tiểu khung}, viền ngấm thuốc."
],
"perianal": [
"{No perianal fistula|Perianal fistula, {intersphincteric|transsphincteric}, {with|without} an abscess}.",
"{Không có rò quanh hậu môn|Rò quanh hậu môn {liên cơ thắt|xuyên cơ thắt}, {có|không có} áp xe}."
]
},
"drop": [],
"end": [
[
"Penetrating Crohn disease with a fistula and an abscess of {size} mm. Gastroenterology and surgical consultation; drainage may be considered.",
"Bệnh Crohn thể thủng rò, có đường rò và ổ áp xe {size} mm. Đề nghị hội chẩn tiêu hóa và ngoại khoa; cân nhắc dẫn lưu."
]
]
},
{
"id": "uc-us",
"exam": "us-bowel",
"name": [
"Colitis, ulcerative colitis pattern",
"Viêm đại tràng, kiểu viêm loét đại tràng"
],
"set": {
"colon": [
"Continuous wall thickening of the {rectosigmoid|left colon|whole colon}, up to {d} mm, loss of haustra, hyperaemia, layers {preserved|lost}.",
"Thành {trực tràng - sigma|đại tràng trái|toàn bộ đại tràng} dày liên tục, tới {d} mm, mất nếp ngấn, tăng tưới máu, {còn|mất} phân lớp."
],
"ileum": [
"Terminal ileum: wall {d2} mm, not inflamed.",
"Hồi tràng cuối: thành {d2} mm, không viêm."
]
},
"drop": [],
"end": [
[
"Continuous colitis from the rectum to the {sigmoid|splenic flexure|caecum}, consistent with ulcerative colitis in the right setting. Endoscopy advised.",
"Viêm đại tràng liên tục từ trực tràng đến {đại tràng sigma|góc lách|manh tràng}, phù hợp viêm loét đại tràng nếu bệnh cảnh tương ứng. Đề nghị nội soi."
]
]
},
{
"id": "quiet",
"exam": "us-bowel",
"name": [
"Follow-up, no active inflammation",
"Theo dõi, không có viêm hoạt động"
],
"set": {
"ileum": [
"Terminal ileum: wall {d} mm, layers preserved, no hyperaemia, mesenteric fat not inflamed.",
"Hồi tràng cuối: thành {d} mm, còn phân lớp, không tăng tưới máu, mỡ mạc treo không viêm."
]
},
"drop": [],
"end": [
[
"No ultrasound sign of active inflammation of the terminal ileum or colon. Compare with the previous study of {time}.",
"Chưa thấy dấu hiệu viêm hoạt động ở hồi tràng cuối và đại tràng trên siêu âm. So sánh với lần khảo sát {time}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Abdominal pain, diarrhoea with blood, weight loss, poor growth, perianal disease or anaemia, often in a teenager.",
"Đau bụng, tiêu chảy có máu, sụt cân, chậm lớn, tổn thương quanh hậu môn hoặc thiếu máu, thường ở tuổi thiếu niên."
]
},
{
"kind": "cut",
"text": [
"In healthy children the bowel wall is at most about 2 mm, thinner than the 3 mm used in adults.",
"Ở trẻ khỏe mạnh, thành ruột dày tối đa khoảng 2 mm, mỏng hơn ngưỡng 3 mm dùng ở người lớn."
],
"ref": "31838567",
"quote": "The reported upper limit of bowel wall thickness in healthy children is 1.9 mm in the small bowel and the colon, and mean thickness increases slightly with age in jejunum and colon."
},
{
"kind": "trap",
"text": [
"The adult 3 mm cut-off missed about a third of inflammation in children; lower cut-offs fit girls and small children.",
"Ngưỡng 3 mm của người lớn bỏ sót khoảng một phần ba trường hợp viêm ở trẻ; nên dùng ngưỡng thấp hơn ở bé gái và trẻ nhỏ."
],
"ref": "41358849",
"quote": "The adult cutoff (0.30 cm) missed 32% of inflammation in children."
},
{
"kind": "cut",
"text": [
"Report four signs of activity: wall thickness, stratification, hyperaemia and inflamed mesenteric fat.",
"Mô tả bốn dấu hiệu hoạt động: bề dày thành, phân lớp thành, tăng tưới máu và mỡ mạc treo viêm."
],
"ref": "33098642",
"quote": "[1] bowel wall thickness [BWT]; [2] bowel wall stratification; [3] hyperaemia of the wall [colour Doppler imaging]; and [4] inflammatory mesenteric fat."
},
{
"kind": "cut",
"text": [
"In ulcerative colitis of children, a colonic wall of 2.5 mm or more points to moderate to severe inflammation and 3.5 mm or more to severe inflammation.",
"Trong viêm loét đại tràng ở trẻ, thành đại tràng từ 2,5 mm gợi ý viêm vừa đến nặng, từ 3,5 mm gợi ý viêm nặng."
],
"ref": "39193928",
"quote": "≥2.5 mm for moderate/severe endoscopic inflammation (sensitivity 66%; specificity 94%) and ≥3.5 mm for severe endoscopic inflammation (sensitivity 92%; specificity 86%)"
},
{
"kind": "ddx",
"text": [
"Infectious ileocolitis (Yersinia, Salmonella, Campylobacter), intestinal tuberculosis, which is common in Vietnam and also involves the ileocaecal region, lymphoma, Behçet disease, chronic granulomatous disease.",
"Viêm hồi đại tràng nhiễm khuẩn (Yersinia, Salmonella, Campylobacter), lao ruột (thường gặp ở Việt Nam, cũng tổn thương vùng hồi manh tràng), lymphoma, bệnh Behçet, bệnh u hạt mạn tính."
]
},
{
"kind": "next",
"text": [
"Endoscopy with biopsy confirms the diagnosis. MR enterography maps the whole small bowel and shows fistulas; pelvic MRI is the test for perianal disease.",
"Nội soi sinh thiết xác định chẩn đoán. Cộng hưởng từ ruột non đánh giá toàn bộ ruột non và phát hiện rò; cộng hưởng từ tiểu khung để đánh giá tổn thương quanh hậu môn."
]
}
],
"see": []
},
{
"id": "meckel",
"region": "gi",
"urgent": 2,
"name": [
"Meckel diverticulum",
"Túi thừa Meckel"
],
"also": "túi thừa Meckel; xuất huyết tiêu hóa dưới; lồng ruột có điểm dẫn; dây rốn - mạc treo; diverticulitis; xạ hình Meckel",
"fig": "Meckel diverticulum ultrasound",
"variants": [
{
"id": "diverticulitis",
"exam": "us-bowel",
"name": [
"Meckel diverticulitis",
"Viêm túi thừa Meckel"
],
"set": {
"small": [
"Blind-ending tubular structure {d} mm wide arising from the ileum about {len} cm from the ileocaecal valve, with a thick layered wall (gut signature), {no flow|increased flow} in the wall.",
"Cấu trúc hình ống tận cùng là túi, rộng {d} mm, xuất phát từ hồi tràng cách van hồi manh tràng khoảng {len} cm, thành dày còn phân lớp kiểu thành ruột, {không có|tăng} tưới máu thành."
],
"mesentery": [
"Inflamed echogenic fat around it. The appendix is seen separately and is normal.",
"Mỡ xung quanh tăng âm, viêm. Ruột thừa quan sát riêng biệt, bình thường."
],
"fluid": [
"{No free fluid|A little free fluid}. {No collection|A collection of {vol} ml}.",
"{Không có dịch tự do|Ít dịch tự do}. {Không có ổ tụ dịch|Có ổ tụ dịch thể tích {vol} ml}."
]
},
"drop": [],
"end": [
[
"Inflamed blind-ending loop of the distal ileum, separate from a normal appendix, suggesting Meckel diverticulitis. Surgical consultation advised.",
"Quai ruột tận cùng là túi ở hồi tràng đoạn cuối, viêm, tách biệt với ruột thừa bình thường, gợi ý viêm túi thừa Meckel. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "leadpoint",
"exam": "us-abdomen",
"name": [
"Small bowel intussusception with an inverted Meckel",
"Lồng ruột non có điểm dẫn là túi thừa Meckel"
],
"set": {
"bowel": [
"Ileoileal intussusception {size} mm in diameter, {len} mm long, in the {right lower quadrant|mid abdomen}, with an elongated echogenic lead point of fat and bowel wall at its tip. Flow in the wall {preserved|reduced}.",
"Lồng hồi - hồi tràng đường kính {size} mm, dài {len} mm, ở {hạ vị phải|giữa bụng}, đầu khối lồng có điểm dẫn dạng mỡ và thành ruột tăng âm, hình thuôn dài. Tưới máu thành {còn|giảm}."
]
},
"drop": [
"appendix"
],
"end": [
[
"Small bowel intussusception with a lead point, probably an inverted Meckel diverticulum. It will not reduce reliably by enema; surgical consultation advised.",
"Lồng ruột non có điểm dẫn, nghĩ nhiều túi thừa Meckel lộn vào lòng ruột. Không tháo lồng được bằng hơi hay nước một cách tin cậy; đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "obstruction",
"exam": "ct-abdomen",
"name": [
"Obstruction from a band or volvulus",
"Tắc ruột do dây chằng hoặc xoắn quanh túi thừa"
],
"set": {
"bowel": [
"Dilated small bowel loops up to {d} mm with a transition point in the {right lower quadrant|mid abdomen}; {a fibrous band runs to the umbilicus|loops twist around a blind-ending pouch}. Appendix normal.",
"Các quai ruột non giãn tới {d} mm, điểm chuyển tiếp ở {hạ vị phải|giữa bụng}; {có dây xơ chạy về phía rốn|các quai xoắn quanh một túi tận cùng}. Ruột thừa bình thường."
],
"fluid": [
"{Normal enhancement of the loops|Reduced enhancement of the trapped loops}, {no free fluid|free fluid}. No free air.",
"{Các quai ngấm thuốc bình thường|Quai bị kẹt giảm ngấm thuốc}, {không có dịch tự do|có dịch tự do}. Không có khí tự do."
]
},
"drop": [],
"end": [
[
"Small bowel obstruction with a transition point near a Meckel diverticulum or its band, {without|with} signs of ischaemia. Urgent surgical consultation.",
"Tắc ruột non, điểm chuyển tiếp gần túi thừa Meckel hoặc dây chằng của nó, {chưa có|có} dấu hiệu thiếu máu ruột. Đề nghị hội chẩn ngoại khoa khẩn."
]
]
},
{
"id": "bleeding-negative",
"exam": "us-bowel",
"name": [
"Painless rectal bleeding, ultrasound negative",
"Đi cầu ra máu không đau, siêu âm âm tính"
],
"set": {
"small": [
"Small bowel: no thick-walled blind-ending loop, no intussusception.",
"Ruột non: không thấy quai ruột tận cùng là túi thành dày, không có lồng ruột."
]
},
"drop": [],
"end": [
[
"No source of bleeding seen on ultrasound. Ultrasound does not exclude a Meckel diverticulum: Meckel scintigraphy advised.",
"Chưa thấy nguồn chảy máu trên siêu âm. Siêu âm không loại trừ túi thừa Meckel: đề nghị xạ hình Meckel."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Painless bright or dark red rectal bleeding in a young child, small bowel intussusception or obstruction, or pain that imitates appendicitis.",
"Trẻ nhỏ đi cầu ra máu đỏ tươi hoặc đỏ sẫm không đau, lồng ruột non, tắc ruột, hoặc đau bụng giống viêm ruột thừa."
]
},
{
"kind": "epi",
"text": [
"Complications occur in about 4 to 9% of people with a Meckel diverticulum; children mostly present with bleeding.",
"Biến chứng gặp ở khoảng 4 đến 9% người có túi thừa Meckel; trẻ em chủ yếu biểu hiện xuất huyết."
],
"ref": "42955836",
"quote": "Children more commonly present with gastrointestinal bleeding, while diverticulitis is more common in adults."
},
{
"kind": "next",
"text": [
"Meckel diverticulum explains more than half of unexplained lower bleeding in children; the pertechnetate scan is the test.",
"Túi thừa Meckel là nguyên nhân của hơn một nửa trường hợp xuất huyết tiêu hóa dưới chưa rõ nguyên nhân ở trẻ; xạ hình pertechnetat là xét nghiệm chẩn đoán."
],
"ref": "36323958",
"quote": "accounts for more than 50% of unexplained lower gastrointestinal bleeding in the pediatric population"
},
{
"kind": "trap",
"text": [
"A negative scan does not exclude it: the scan is specific but only moderately sensitive.",
"Xạ hình âm tính không loại trừ: xét nghiệm đặc hiệu cao nhưng độ nhạy chỉ trung bình."
],
"ref": "37277097",
"quote": "Tc-99m scan has high specificity, but moderate sensitivity, which is always influenced by some factors."
},
{
"kind": "ddx",
"text": [
"Appendicitis, duplication cyst of the ileum, juvenile polyp, infectious colitis, small bowel intussusception from other lead points.",
"Viêm ruột thừa, nang đôi hồi tràng, polyp thiếu niên, viêm đại tràng nhiễm khuẩn, lồng ruột non do điểm dẫn khác."
]
}
],
"see": []
},
{
"id": "gastroenteritis",
"region": "gi",
"urgent": 1,
"name": [
"Gastroenteritis, infectious colitis and typhlitis",
"Viêm dạ dày ruột, viêm đại tràng nhiễm khuẩn và viêm manh tràng"
],
"also": "viêm dạ dày ruột; tiêu chảy cấp; viêm hồi đại tràng; viêm đại tràng nhiễm khuẩn; viêm manh tràng giảm bạch cầu; typhlitis; neutropenic enterocolitis; rotavirus",
"fig": "enterocolitis children ultrasound",
"variants": [
{
"id": "viral",
"exam": "us-bowel",
"name": [
"Viral gastroenteritis",
"Viêm dạ dày ruột do virus"
],
"set": {
"small": [
"Many small bowel loops filled with fluid, not dilated, with increased to-and-fro peristalsis. Walls not thickened, layers preserved.",
"Nhiều quai ruột non chứa dịch, không giãn, nhu động tăng, qua lại. Thành không dày, còn phân lớp."
],
"mesentery": [
"Small mesenteric lymph nodes, the largest {size} mm in short axis. No intussusception. The appendix {is seen and normal|is not seen, with no indirect sign of appendicitis}.",
"Vài hạch mạc treo nhỏ, hạch lớn nhất trục ngắn {size} mm. Không có lồng ruột. Ruột thừa {quan sát được, bình thường|không quan sát được, không có dấu hiệu gián tiếp của viêm ruột thừa}."
]
},
"drop": [],
"end": [
[
"Fluid-filled small bowel with increased peristalsis, consistent with gastroenteritis. No intussusception, no sign of appendicitis.",
"Ruột non chứa nhiều dịch, tăng nhu động, phù hợp viêm dạ dày ruột. Không có lồng ruột, chưa thấy dấu hiệu viêm ruột thừa."
]
]
},
{
"id": "bacterial",
"exam": "us-bowel",
"name": [
"Bacterial ileocolitis",
"Viêm hồi đại tràng do vi khuẩn"
],
"set": {
"ileum": [
"Terminal ileum: wall thickened to {d} mm, layers preserved, hyperaemic.",
"Hồi tràng cuối: thành dày {d} mm, còn phân lớp, tăng tưới máu."
],
"colon": [
"Wall thickening of the {ascending colon|whole colon} up to {d2} mm, layers preserved, hyperaemic, little content.",
"Thành {đại tràng lên|toàn bộ đại tràng} dày tới {d2} mm, còn phân lớp, tăng tưới máu, lòng ít phân."
],
"mesentery": [
"Echogenic mesenteric fat and enlarged nodes in the right lower quadrant, up to {size} mm.",
"Mỡ mạc treo tăng âm, hạch to ở hạ vị phải, tới {size} mm."
],
"fluid": [
"{No free fluid|A little free fluid}. No free air.",
"{Không có dịch tự do|Ít dịch tự do}. Không có khí tự do."
]
},
"drop": [],
"end": [
[
"Ileocolitis with preserved wall layers, consistent with infectious enterocolitis. Stool culture; follow-up ultrasound if symptoms last beyond two weeks, to exclude inflammatory bowel disease or tuberculosis.",
"Viêm hồi đại tràng, thành còn phân lớp, phù hợp viêm ruột nhiễm khuẩn. Đề nghị cấy phân; siêu âm lại nếu triệu chứng kéo dài trên hai tuần để loại trừ bệnh viêm ruột mạn hoặc lao ruột."
]
]
},
{
"id": "typhlitis",
"exam": "us-bowel",
"name": [
"Neutropenic enterocolitis (typhlitis)",
"Viêm ruột giảm bạch cầu (viêm manh tràng)"
],
"set": {
"colon": [
"Caecal wall thickened to {d} mm{, extending to the ascending colon|, limited to the caecum}, {layers preserved|layers lost}, {hyperaemic|with little flow}. {No intramural gas|Intramural gas}.",
"Thành manh tràng dày {d} mm{, lan đến đại tràng lên|, khu trú ở manh tràng}, {còn phân lớp|mất phân lớp}, {tăng tưới máu|ít tưới máu}. {Không có|Có} hơi trong thành."
],
"ileum": [
"Terminal ileum: wall {d2} mm.",
"Hồi tràng cuối: thành {d2} mm."
],
"mesentery": [
"Inflamed pericaecal fat. {No collection|A pericaecal collection}.",
"Mỡ quanh manh tràng viêm. {Không có ổ tụ dịch|Có ổ tụ dịch quanh manh tràng}."
],
"fluid": [
"{No free air|Free air}.",
"{Không có khí tự do|Có khí tự do}."
]
},
"drop": [],
"end": [
[
"Caecal wall thickening of {d} mm in a child receiving chemotherapy, consistent with neutropenic enterocolitis{, without| with} signs of perforation. Oncology and surgical consultation.",
"Thành manh tràng dày {d} mm ở trẻ đang hóa trị, phù hợp viêm ruột giảm bạch cầu{, chưa có| có} dấu hiệu thủng. Đề nghị hội chẩn ung bướu và ngoại khoa."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Vomiting and diarrhoea, often with fever. Imaging is needed only when the picture does not fit: severe pain, a surgical abdomen, blood, or a child receiving chemotherapy.",
"Nôn và tiêu chảy, thường có sốt. Chỉ cần chẩn đoán hình ảnh khi bệnh cảnh không điển hình: đau nhiều, bụng ngoại khoa, có máu, hoặc trẻ đang hóa trị."
]
},
{
"kind": "epi",
"text": [
"In bacterial enterocolitis the most frequent pattern on ultrasound is thickening of the ileum and the whole colon, whatever the germ.",
"Trong viêm ruột do vi khuẩn, hình ảnh siêu âm thường gặp nhất là dày thành hồi tràng và toàn bộ đại tràng, bất kể tác nhân."
],
"ref": "28730135",
"quote": "Wall thickening of both the ileum and the entire colon was the most common lesion site regardless of pathogen."
},
{
"kind": "cut",
"text": [
"Typhlitis: caecal wall over 3 mm in a neutropenic child; walls in one series averaged 4.6 mm.",
"Viêm manh tràng: thành manh tràng trên 3 mm ở trẻ giảm bạch cầu; trong một nghiên cứu trung bình 4,6 mm."
],
"ref": "40493816",
"quote": "confirmatory imaging showing cecum wall thickness >3 mm on ultrasonography"
},
{
"kind": "trap",
"text": [
"Typhlitis does not always come with fever and neutropenia: in one series 12% of children were not neutropenic.",
"Viêm manh tràng không phải lúc nào cũng có sốt và giảm bạch cầu: trong một nghiên cứu 12% trẻ không giảm bạch cầu."
],
"ref": "15952190",
"quote": "Twelve percent of the patients were not neutropenic."
},
{
"kind": "cut",
"text": [
"Primary mesenteric adenitis needs three or more nodes of 8 mm or more in short axis and no other cause; small nodes alone are normal in children.",
"Viêm hạch mạc treo nguyên phát khi có từ ba hạch trở lên, trục ngắn từ 8 mm, và không có nguyên nhân khác; vài hạch nhỏ là bình thường ở trẻ."
],
"ref": "28261620",
"quote": "Ultrasonography, the mainstay of diagnosis, discloses 3 or more mesenteric lymph nodes with a short-axis diameter of 8 mm or more without any identifiable underlying inflammatory process."
},
{
"kind": "ddx",
"text": [
"Intussusception, appendicitis, inflammatory bowel disease, intestinal tuberculosis, IgA vasculitis with bowel wall haematoma, haemolytic uraemic syndrome.",
"Lồng ruột, viêm ruột thừa, bệnh viêm ruột mạn, lao ruột, viêm mạch IgA có tụ máu thành ruột, hội chứng tan máu urê huyết cao."
]
},
{
"kind": "next",
"text": [
"Report clearly that intussusception and appendicitis were looked for. Typhlitis with perforation, bleeding or a collection needs surgical review.",
"Ghi rõ đã khảo sát lồng ruột và ruột thừa. Viêm manh tràng có thủng, chảy máu hoặc ổ tụ dịch cần hội chẩn ngoại khoa."
]
}
],
"see": []
},
{
"id": "constipation",
"region": "gi",
"urgent": 1,
"name": [
"Functional constipation and faecal impaction",
"Táo bón chức năng và ứ phân"
],
"also": "táo bón; ứ phân; u phân; đường kính trực tràng; megarectum; faecal loading; fecaloma",
"fig": "constipation rectal diameter ultrasound",
"variants": [
{
"id": "us-rectal",
"exam": "us-bowel",
"name": [
"Rectal diameter on ultrasound",
"Đo đường kính trực tràng trên siêu âm"
],
"set": {
"colon": [
"Behind a {full|partly filled} bladder, the rectum measures {rect} mm in transverse diameter, filled with {echogenic stool with acoustic shadowing|soft stool}, indenting the bladder wall. Colon filled with stool.",
"Sau bàng quang {đầy|đầy một phần}, trực tràng có đường kính ngang {rect} mm, chứa {phân tăng âm có bóng lưng|phân mềm}, ấn lõm thành sau bàng quang. Khung đại tràng nhiều phân."
]
},
"drop": [],
"end": [
[
"Rectum {rect} mm wide with loaded stool, {above|below} the cut-off for age. To be read with the clinical findings; it does not diagnose or exclude functional constipation on its own.",
"Trực tràng rộng {rect} mm, ứ nhiều phân, {trên|dưới} ngưỡng theo tuổi. Cần đối chiếu lâm sàng; tự nó không chẩn đoán hay loại trừ táo bón chức năng."
]
]
},
{
"id": "xr-loading",
"exam": "xr-abdomen",
"name": [
"Faecal loading on a radiograph",
"Ứ phân trên X-quang"
],
"set": {
"stool": [
"{Moderate|Large} amount of stool in the {rectum and left colon|whole colon}, rectum distended.",
"Lượng phân {vừa|nhiều} trong {trực tràng và đại tràng trái|toàn bộ đại tràng}, trực tràng căng giãn."
],
"gas": [
"Gas in the small bowel and colon, no dilated small bowel loops, no air-fluid levels.",
"Có hơi trong ruột non và đại tràng, không có quai ruột non giãn, không có mức nước hơi."
]
},
"drop": [],
"end": [
[
"Faecal loading of the colon without obstruction. A radiograph is not a test for functional constipation, which is a clinical diagnosis.",
"Ứ phân đại tràng, không có dấu hiệu tắc ruột. X-quang không phải là xét nghiệm chẩn đoán táo bón chức năng, vốn là chẩn đoán lâm sàng."
]
]
},
{
"id": "impaction",
"exam": "xr-abdomen",
"name": [
"Large rectal impaction",
"U phân lớn ở trực tràng"
],
"set": {
"stool": [
"Large mottled faecal mass filling the rectum, {size} mm across, extending into the sigmoid colon.",
"Khối phân lớn lốm đốm lấp đầy trực tràng, đường kính {size} mm, lan lên đại tràng sigma."
],
"gas": [
"{Gas in a colon of normal calibre|Colon dilated proximal to the mass, without air-fluid levels}.",
"{Có hơi trong đại tràng khẩu kính bình thường|Đại tràng phía trên khối phân giãn, không có mức nước hơi}."
],
"bones": [
"Lumbosacral spine and sacrum: {normal|abnormal, {anomaly}}.",
"Cột sống thắt lưng - cùng và xương cùng: {bình thường|bất thường, {anomaly}}."
]
},
"drop": [],
"end": [
[
"Large rectal faecal impaction. Disimpaction advised; if the rectum stays dilated after treatment, further investigation.",
"U phân lớn trực tràng. Đề nghị làm sạch phân; nếu trực tràng vẫn giãn sau điều trị, cần khảo sát thêm."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Infrequent, hard or painful stools, withholding, soiling. Red flags: delayed meconium after 48 hours, onset in the first month, ribbon stools, a sacral dimple, abnormal neurology, failure to thrive.",
"Đi cầu thưa, phân cứng hoặc đau, nín nhịn, són phân. Dấu hiệu báo động: chậm phân su quá 48 giờ, khởi phát tháng đầu, phân dẹt, lõm cùng cụt, bất thường thần kinh, chậm lớn."
]
},
{
"kind": "trap",
"text": [
"Faecal loading on a radiograph does not reliably separate children with and without constipation; do not order films to make the diagnosis.",
"Hình ảnh ứ phân trên X-quang không phân biệt tin cậy trẻ có và không có táo bón; không chỉ định chụp để chẩn đoán."
],
"ref": "22341242",
"quote": "We found insufficient evidence for a diagnostic association between clinical symptoms of constipation and fecal loading on abdominal radiographs, CTT, and rectal diameter on ultrasound scanning in children."
},
{
"kind": "cut",
"text": [
"Suggested cut-offs for the transverse rectal diameter: over 3 cm above 4 years of age, over 2.5 cm below.",
"Ngưỡng đề xuất cho đường kính ngang trực tràng: trên 3 cm ở trẻ trên 4 tuổi, trên 2,5 cm ở trẻ nhỏ hơn."
],
"ref": "36718568",
"quote": "a separate cut-off point for diagnosis of constipation was suggested being >3 cm for the former and >2.5 cm for the latter"
},
{
"kind": "cut",
"text": [
"On average the rectum of constipated children is about 12 mm wider; acoustic shadowing and echogenic contents support the finding.",
"Trung bình trực tràng của trẻ táo bón rộng hơn khoảng 12 mm; bóng lưng và phân tăng âm là dấu hiệu hỗ trợ."
],
"ref": "38745540",
"quote": "Other features of constipation on US included posterior acoustic shadowing and echogenicity of luminal contents."
},
{
"kind": "ddx",
"text": [
"Hirschsprung disease, anorectal malformation with an anterior anus, spinal dysraphism or tethered cord, hypothyroidism, coeliac disease, lead poisoning.",
"Bệnh Hirschsprung, dị tật hậu môn lệch trước, dị tật tủy sống hoặc tủy bám thấp, suy giáp, bệnh celiac, ngộ độc chì."
]
},
{
"kind": "next",
"text": [
"A rectum that stays dilated despite treatment calls for further tests such as anorectal manometry.",
"Trực tràng vẫn giãn dù đã điều trị cần khảo sát thêm, như đo áp lực hậu môn trực tràng."
],
"ref": "41578626",
"quote": "Persistence of rectal dilatation may suggest underlying defecatory dyssynergia and guide further evaluation."
}
],
"see": []
},
{
"id": "reflux",
"region": "gi",
"urgent": 1,
"name": [
"Gastro-oesophageal reflux, hiatal hernia and fundoplication",
"Trào ngược dạ dày - thực quản, thoát vị hoành qua khe thực quản và sau mổ Nissen"
],
"also": "trào ngược dạ dày thực quản; GERD; thoát vị khe thực quản; hiatal hernia; Nissen; fundoplication; nôn trớ",
"fig": "hiatal hernia children upper gastrointestinal",
"variants": [
{
"id": "reflux",
"exam": "fl-ugi",
"name": [
"Reflux seen during the study",
"Thấy trào ngược trong khi chụp"
],
"set": {
"junction": [
"Gastro-oesophageal junction below the diaphragm. {Spontaneous|Provoked} reflux up to the {distal oesophagus|level of the carina|cervical oesophagus}, {once|several times}.",
"Tâm vị nằm dưới cơ hoành. Trào ngược {tự nhiên|khi nghiệm pháp} lên tới {thực quản đoạn xa|ngang chỗ chia khí quản|thực quản cổ}, {một lần|nhiều lần}."
]
},
"drop": [],
"end": [
[
"Normal anatomy, normal position of the duodenojejunal junction. Reflux seen during the study; an upper GI study neither confirms nor excludes reflux disease.",
"Giải phẫu bình thường, góc tá hỗng tràng ở vị trí bình thường. Có trào ngược trong khi chụp; phim cản quang không khẳng định cũng không loại trừ bệnh trào ngược."
]
]
},
{
"id": "hiatal",
"exam": "fl-ugi",
"name": [
"Sliding hiatal hernia",
"Thoát vị trượt qua khe thực quản"
],
"set": {
"junction": [
"Gastro-oesophageal junction {d} mm above the diaphragm, with a gastric pouch and gastric folds above the hiatus{, with free reflux|, without reflux seen}.",
"Tâm vị nằm trên cơ hoành {d} mm, có túi dạ dày và nếp niêm mạc dạ dày phía trên lỗ hoành{, kèm trào ngược tự do|, chưa thấy trào ngược}."
]
},
"drop": [],
"end": [
[
"Sliding hiatal hernia, {d} mm above the diaphragm.",
"Thoát vị trượt qua khe thực quản, cao {d} mm trên cơ hoành."
]
]
},
{
"id": "fundoplication",
"exam": "fl-ugi",
"name": [
"After fundoplication",
"Sau mổ tạo van chống trào ngược"
],
"set": {
"junction": [
"Fundoplication wrap below the diaphragm, {intact, contrast passes through it|loose, with reflux through it|herniated above the diaphragm|tight, with slow passage and a dilated oesophagus above it}.",
"Van chống trào ngược nằm dưới cơ hoành, {còn nguyên, thuốc qua van tốt|lỏng, thuốc trào ngược qua van|bị thoát vị lên trên cơ hoành|chặt, thuốc qua chậm, thực quản phía trên giãn}."
],
"stomach": [
"Stomach emptying {normal|slow}.",
"Dạ dày thoát thuốc {bình thường|chậm}."
]
},
"drop": [],
"end": [
[
"After fundoplication: {intact wrap below the diaphragm|loose wrap with recurrent reflux|herniated wrap|tight wrap with obstruction}.",
"Sau mổ tạo van chống trào ngược: {van còn nguyên, dưới cơ hoành|van lỏng, trào ngược tái phát|van bị thoát vị lên ngực|van chặt gây cản trở}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Regurgitation is normal in infants. Reflux disease means troublesome symptoms or complications: poor weight gain, oesophagitis, aspiration.",
"Trớ sữa là bình thường ở trẻ nhũ nhi. Bệnh trào ngược là khi triệu chứng gây phiền toái hoặc có biến chứng: chậm tăng cân, viêm thực quản, hít sặc."
]
},
{
"kind": "trap",
"text": [
"An upper GI study is poor at finding reflux, with a sensitivity of about 43% against pH-impedance; its value is anatomy.",
"Chụp cản quang dạ dày kém trong phát hiện trào ngược, độ nhạy khoảng 43% so với đo pH - trở kháng; giá trị của nó là đánh giá giải phẫu."
],
"ref": "22864731",
"quote": "Using the pH/impedance tests as the reference for GOR, UGI had a sensitivity of 42.8% and a negative predictive value of 24%."
},
{
"kind": "next",
"text": [
"Routine upper GI studies should be avoided in well children with uncomplicated reflux; keep them for questions of anatomy such as malrotation, stricture or hiatal hernia.",
"Tránh chụp cản quang thường quy ở trẻ khỏe có trào ngược không biến chứng; chỉ chụp khi cần trả lời câu hỏi giải phẫu như ruột xoay bất toàn, hẹp hoặc thoát vị khe thực quản."
],
"ref": "30357445",
"quote": "Routine upper GI series should be avoided in clinically well children with symptoms only of uncomplicated GER and no significant GI history."
},
{
"kind": "cut",
"text": [
"Ultrasound can measure the abdominal oesophagus and the gastro-oesophageal angle, but its criteria are not standardised.",
"Siêu âm có thể đo đoạn thực quản bụng và góc tâm vị, nhưng tiêu chuẩn chưa được chuẩn hóa."
],
"ref": "22402830",
"quote": "There is a need for standardization of the procedure and for defining diagnostic criteria."
},
{
"kind": "ddx",
"text": [
"Hypertrophic pyloric stenosis, malrotation, cow's milk protein allergy, eosinophilic oesophagitis, raised intracranial pressure, urinary tract infection.",
"Hẹp phì đại môn vị, ruột xoay bất toàn, dị ứng đạm sữa bò, viêm thực quản tăng bạch cầu ái toan, tăng áp lực nội sọ, nhiễm khuẩn tiết niệu."
]
}
],
"see": []
},
{
"id": "dengue",
"region": "liver",
"urgent": 2,
"name": [
"Dengue: plasma leakage on ultrasound",
"Sốt xuất huyết Dengue: thoát huyết tương trên siêu âm"
],
"also": "sốt xuất huyết; dengue; thoát huyết tương; dày thành túi mật; dịch ổ bụng; tràn dịch màng phổi; sốc dengue; dengue shock",
"fig": "dengue gallbladder wall thickening ultrasound",
"variants": [
{
"id": "early",
"exam": "us-abdomen",
"name": [
"Early sign: gallbladder wall only",
"Dấu hiệu sớm: chỉ dày thành túi mật"
],
"set": {
"biliary": [
"Gallbladder wall thickened to {gb} mm, {layered, oedematous|reticular, honeycomb}. No stone. Bile ducts not dilated.",
"Thành túi mật dày {gb} mm, {phân lớp, phù nề|dạng lưới, tổ ong}. Không sỏi. Đường mật không giãn."
],
"liver": [
"Liver: {normal in size|enlarged, {len} mm on the midclavicular line}, homogeneous.",
"Gan: {không to|to, chiều cao đường giữa đòn {len} mm}, nhu mô đồng nhất."
],
"fluid": [
"No free fluid in the abdomen. No pleural effusion seen at the lung bases.",
"Ổ bụng không có dịch tự do. Đáy phổi hai bên không thấy tràn dịch."
]
},
"drop": [
"appendix"
],
"end": [
[
"Gallbladder wall thickening of {gb} mm without ascites, which in a child with dengue may be an early sign of plasma leakage. Close clinical monitoring advised.",
"Dày thành túi mật {gb} mm, chưa có dịch ổ bụng; ở trẻ sốt xuất huyết có thể là dấu hiệu sớm của thoát huyết tương. Đề nghị theo dõi sát lâm sàng."
]
]
},
{
"id": "leakage",
"exam": "us-abdomen",
"name": [
"Plasma leakage",
"Thoát huyết tương"
],
"set": {
"biliary": [
"Gallbladder wall thickened to {gb} mm, {layered, oedematous|reticular, honeycomb}. No stone.",
"Thành túi mật dày {gb} mm, {phân lớp, phù nề|dạng lưới, tổ ong}. Không sỏi."
],
"liver": [
"Liver: {normal in size|enlarged, {len} mm on the midclavicular line}, homogeneous.",
"Gan: {không to|to, chiều cao đường giữa đòn {len} mm}, nhu mô đồng nhất."
],
"fluid": [
"Free fluid {in Morison pouch and the pelvis|between loops and in all quadrants}, {small|moderate|large} amount, deepest pocket {depth} mm. {No pleural effusion|Pleural effusion at the {right|left|both} lung bases}.",
"Dịch tự do {ở khoang Morison và túi cùng Douglas|giữa các quai ruột và khắp ổ bụng}, lượng {ít|vừa|nhiều}, khoang sâu nhất {depth} mm. {Không tràn dịch màng phổi|Tràn dịch màng phổi đáy {phải|trái|hai bên}}."
]
},
"drop": [
"appendix"
],
"end": [
[
"Signs of plasma leakage: gallbladder wall thickening, {small|moderate|large} ascites{, no pleural effusion| and pleural effusion}. To be read with the haematocrit and the clinical phase of dengue.",
"Dấu hiệu thoát huyết tương: dày thành túi mật, dịch ổ bụng lượng {ít|vừa|nhiều}{, chưa có tràn dịch màng phổi| kèm tràn dịch màng phổi}. Cần đối chiếu dung tích hồng cầu và giai đoạn bệnh."
]
]
},
{
"id": "chest",
"exam": "us-chest",
"name": [
"Pleural effusion in dengue",
"Tràn dịch màng phổi trong sốt xuất huyết"
],
"set": {
"pleura": [
"Anechoic pleural effusion {on the right|on the left|on both sides}, depth {depth} mm, without septa.",
"Tràn dịch màng phổi {bên phải|bên trái|hai bên}, dịch trong, bề dày {depth} mm, không có vách."
],
"lung": [
"{A lines, no consolidation|B lines at the bases, compressed lung above the effusion}.",
"{Đường A, không đông đặc|Đường B ở đáy phổi, nhu mô phổi bị ép phía trên dịch}."
],
"pericardium": [
"{No pericardial effusion|Small pericardial effusion}.",
"{Không có tràn dịch màng ngoài tim|Tràn dịch màng ngoài tim lượng ít}."
]
},
"drop": [],
"end": [
[
"Pleural effusion {on the right|on the left|on both sides}, {depth} mm, in keeping with plasma leakage.",
"Tràn dịch màng phổi {bên phải|bên trái|hai bên}, bề dày {depth} mm, phù hợp thoát huyết tương."
]
]
},
{
"id": "negative",
"exam": "us-abdomen",
"name": [
"No sign of leakage yet",
"Chưa có dấu hiệu thoát huyết tương"
],
"set": {
"biliary": [
"Gallbladder wall {gb} mm, not thickened. No stone.",
"Thành túi mật {gb} mm, không dày. Không sỏi."
],
"fluid": [
"No free fluid in the abdomen. No pleural effusion seen at the lung bases.",
"Ổ bụng không có dịch tự do. Đáy phổi hai bên không thấy tràn dịch."
]
},
"drop": [
"appendix"
],
"end": [
[
"No ultrasound sign of plasma leakage at the time of the examination. Leakage can appear later, around the time the fever falls; repeat the ultrasound if the clinical picture changes.",
"Chưa thấy dấu hiệu thoát huyết tương trên siêu âm tại thời điểm khảo sát. Thoát huyết tương có thể xuất hiện muộn hơn, quanh thời điểm hết sốt; siêu âm lại nếu lâm sàng thay đổi."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Fever for 2 to 7 days with headache, rash and low platelets. Leakage is most likely in the critical phase, around the fall of the fever.",
"Sốt 2 đến 7 ngày, đau đầu, phát ban, tiểu cầu giảm. Thoát huyết tương dễ xảy ra nhất ở giai đoạn nguy hiểm, quanh thời điểm hết sốt."
]
},
{
"kind": "epi",
"text": [
"In children with severe dengue, gallbladder wall thickening, ascites and pleural effusion were found in most cases.",
"Ở trẻ sốt xuất huyết nặng, dày thành túi mật, dịch ổ bụng và tràn dịch màng phổi gặp ở phần lớn trường hợp."
],
"ref": "20012951",
"quote": "Of the 37 children, 33 (89.2%) presented GBWT, 29 (78.4%) ascites and 26 (70.3%) pleural effusion."
},
{
"kind": "cut",
"text": [
"A gallbladder wall over 3 mm early in the illness marked children more likely to return or be admitted after discharge.",
"Thành túi mật trên 3 mm ở giai đoạn sớm gặp nhiều hơn ở trẻ phải tái khám ngoài kế hoạch hoặc nhập viện sau khi về."
],
"ref": "35079724",
"quote": "patients with gallbladder wall thickening (> 3·0 mm) who were discharged had a significantly more likely need for unplanned visit or hospitalization than those with normal gallbladder wall"
},
{
"kind": "trap",
"text": [
"The thick, reticular gallbladder wall of dengue is leakage, not acalculous cholecystitis; it does not need surgery.",
"Thành túi mật dày dạng lưới trong sốt xuất huyết là do thoát huyết tương, không phải viêm túi mật không sỏi; không cần phẫu thuật."
],
"ref": "20012951",
"quote": "should not be considered an acalculous cholecystitis"
},
{
"kind": "next",
"text": [
"A honeycomb gallbladder wall and an enlarged liver were linked with severe dengue: tell the treating team the same day.",
"Thành túi mật dạng tổ ong và gan to liên quan đến sốt xuất huyết nặng: báo nhóm điều trị trong ngày."
],
"ref": "26846603",
"quote": "On multivariate analysis, gall bladder thickening and hepatomegaly were significantly associated with severe dengue infection."
},
{
"kind": "ddx",
"text": [
"Acute hepatitis, a contracted gallbladder after a meal, acalculous cholecystitis, nephrotic syndrome, heart failure, other viral infections with capillary leak.",
"Viêm gan cấp, túi mật co sau ăn, viêm túi mật không sỏi, hội chứng thận hư, suy tim, nhiễm virus khác gây thoát mạch."
]
}
],
"see": []
}
],
"refs": {
"31838567": {
"title": "Bowel ultrasound measurements in healthy children - systematic review and meta-analysis.",
"authors": "van Wassenaer EA, de Voogd FAE, van Rijn RR, et al.",
"journal": "Pediatr Radiol",
"year": "2020",
"doi": "10.1007/s00247-019-04567-2"
},
"41358849": {
"title": "Bowel Wall Thickness Cutoff Value for Assessing Inflammatory Bowel Disease Activity Using Intestinal Ultrasonography in Children.",
"authors": "Räisänen L, Lang R, Couper M, et al.",
"journal": "Inflamm Bowel Dis",
"year": "2026",
"doi": "10.1093/ibd/izaf298"
},
"39193928": {
"title": "Four intestinal ultrasound scores and bowel wall thickness alone correlated well with pediatric ulcerative colitis disease activity.",
"authors": "Hudson AS, Isaac DM, Ma H, et al.",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2024",
"doi": "10.1002/jpn3.12358"
},
"33098642": {
"title": "Expert Consensus on Optimal Acquisition and Development of the International Bowel Ultrasound Segmental Activity Score [IBUS-SAS]: A Reliability and Inter-rater Variability Study on Intestinal Ultrasonography in Crohn's Disease.",
"authors": "Novak KL, Nylund K, Maaser C, et al.",
"journal": "J Crohns Colitis",
"year": "2021",
"doi": "10.1093/ecco-jcc/jjaa216"
},
"42955836": {
"title": "Imaging and Complications of Meckel Diverticulum.",
"authors": "Panda A, Farah A, Itani M, et al.",
"journal": "Radiographics",
"year": "2026",
"doi": "10.1148/rg.250185"
},
"36323958": {
"title": "Meckel diverticulum scintigraphy: technique, findings and diagnostic pitfalls.",
"authors": "Aboughalia HA, Cheeney SHE, Elojeimy S, et al.",
"journal": "Pediatr Radiol",
"year": "2023",
"doi": "10.1007/s00247-022-05527-z"
},
"37277097": {
"title": "Tc-99m scan for pediatric bleeding Meckel diverticulum:a systematic review and meta-analysis.",
"authors": "Yan P, Jiang S.",
"journal": "J Pediatr (Rio J)",
"year": "2023",
"doi": "10.1016/j.jped.2023.03.009"
},
"28730135": {
"title": "Clinical Characteristics and Ultrasonographic Findings of Acute Bacterial Enterocolitis in Children.",
"authors": "Chun P, Lim TJ, Hwang EH, et al.",
"journal": "Pediatr Gastroenterol Hepatol Nutr",
"year": "2017",
"doi": "10.5223/pghn.2017.20.2.107"
},
"40493816": {
"title": "Critical Complication in Childhood Leukemia: Neutropenic Enterocolitis, Risk Factors, and Outcomes.",
"authors": "Koca Yozgat A, Kilçik RD, Çetin S, et al.",
"journal": "J Pediatr Hematol Oncol",
"year": "2025",
"doi": "10.1097/MPH.0000000000003064"
},
"15952190": {
"title": "Typhlitis in childhood cancer.",
"authors": "McCarville MB, Adelman CS, Li C, et al.",
"journal": "Cancer",
"year": "2005",
"doi": "10.1002/cncr.21134"
},
"28261620": {
"title": "Acute Nonspecific Mesenteric Lymphadenitis: More Than \"No Need for Surgery\".",
"authors": "Helbling R, Conficconi E, Wyttenbach M, et al.",
"journal": "Biomed Res Int",
"year": "2017",
"doi": "10.1155/2017/9784565"
},
"22341242": {
"title": "Value of abdominal radiography, colonic transit time, and rectal ultrasound scanning in the diagnosis of idiopathic constipation in children: a systematic review.",
"authors": "Berger MY, Tabbers MM, Kurver MJ, et al.",
"journal": "J Pediatr",
"year": "2012",
"doi": "10.1016/j.jpeds.2011.12.045"
},
"36718568": {
"title": "The role of rectal ultrasound in children with functional constipation.",
"authors": "Hamdy AM, Sakr HM, Boules IS, et al.",
"journal": "J Paediatr Child Health",
"year": "2023",
"doi": "10.1111/jpc.16344"
},
"38745540": {
"title": "Meta-analysis: Intestinal ultrasound to evaluate colonic contents and constipation.",
"authors": "Mathias RM, Chu MKW, Edwards S, et al.",
"journal": "Aliment Pharmacol Ther",
"year": "2024",
"doi": "10.1111/apt.18029"
},
"41578626": {
"title": "Transverse Rectal Diameter: Predictor of Severity in Children With Chronic Functional Constipation.",
"authors": "Proli F, Margiotta G, Stella G, et al.",
"journal": "Neurogastroenterol Motil",
"year": "2026",
"doi": "10.1111/nmo.70253"
},
"22864731": {
"title": "Comparison of upper gastrointestinal contrast studies and pH/impedance tests for the diagnosis of childhood gastro-oesophageal reflux.",
"authors": "Macharia EW.",
"journal": "Pediatr Radiol",
"year": "2012",
"doi": "10.1007/s00247-012-2405-3"
},
"30357445": {
"title": "Identification of clinical parameters to increase the diagnostic yield of the non-emergent upper gastrointestinal series in pediatric outpatients.",
"authors": "Goldman-Yassen AE, Gross J, Novak I, et al.",
"journal": "Pediatr Radiol",
"year": "2019",
"doi": "10.1007/s00247-018-4286-6"
},
"22402830": {
"title": "US in the diagnosis of gastroesophageal reflux in children.",
"authors": "Savino A, Cecamore C, Matronola MF, et al.",
"journal": "Pediatr Radiol",
"year": "2012",
"doi": "10.1007/s00247-012-2344-z"
},
"34155327": {
"title": "Gastroschisis with intestinal atresia leads to longer hospitalization and poor feeding outcomes.",
"authors": "Riddle S, Haberman B, Miquel-Verges F, et al.",
"journal": "J Perinatol",
"year": "2022",
"doi": "10.1038/s41372-021-01131-5"
},
"29628208": {
"title": "Complex gastroschisis: Clinical spectrum and neonatal outcomes at a referral center.",
"authors": "Laje P, Fraga MV, Peranteau WH, et al.",
"journal": "J Pediatr Surg",
"year": "2018",
"doi": "10.1016/j.jpedsurg.2018.03.011"
},
"24342556": {
"title": "Fetal abdominal wall defects.",
"authors": "Prefumo F, Izzi C.",
"journal": "Best Pract Res Clin Obstet Gynaecol",
"year": "2014",
"doi": "10.1016/j.bpobgyn.2013.10.003"
},
"32482700": {
"title": "Abdominal Wall Defects.",
"authors": "Slater BJ, Pimpalwar A.",
"journal": "Neoreviews",
"year": "2020",
"doi": "10.1542/neo.21-6-e383"
},
"20012951": {
"title": "Transient reticular gallbladder wall thickening in severe dengue fever: a reliable sign of plasma leakage.",
"authors": "Oliveira GA, Machado RC, Horvat JV, et al.",
"journal": "Pediatr Radiol",
"year": "2010",
"doi": "10.1007/s00247-009-1489-x"
},
"35079724": {
"title": "Dengue Management in Triage using Ultrasound in children from Cambodia: a prospective cohort study.",
"authors": "Gleeson T, Pagnarith Y, Habsreng E, et al.",
"journal": "Lancet Reg Health West Pac",
"year": "2022",
"doi": "10.1016/j.lanwpc.2021.100371"
},
"26846603": {
"title": "Is Ultrasound a Useful Tool to Predict Severe Dengue Infection?",
"authors": "Pothapregada S, Kullu P, Kamalakannan B, et al.",
"journal": "Indian J Pediatr",
"year": "2016",
"doi": "10.1007/s12098-015-2013-y"
},
"32052081": {
"title": "Accuracy of colonic mucosal patterns at contrast enema for diagnosis of Hirschsprung disease.",
"authors": "Vlok SSC, Moore SW, Schubert PT, et al.",
"journal": "Pediatr Radiol",
"year": "2020",
"doi": "10.1007/s00247-020-04631-2"
},
"36180266": {
"title": "Determining the Correct Resection Level in Patients with Hirschsprung Disease Using Contrast Enema and Full Thickness Biopsies: Can the Diagnostic Accuracy be Improved by Examining Submucosal Nerve Fiber Thickness?",
"authors": "Beltman L, Shirinskiy I, Donner N, et al.",
"journal": "J Pediatr Surg",
"year": "2023",
"doi": "10.1016/j.jpedsurg.2022.08.019"
},
"32483885": {
"title": "Contemporary management of Hirschsprung disease in New Zealand.",
"authors": "Taghavi K, Goddard L, Evans SM, et al.",
"journal": "ANZ J Surg",
"year": "2020",
"doi": "10.1111/ans.15923"
},
"27759777": {
"title": "DIAGNOSTIC ACCURACY OF BARIUM ENEMA FINDINGS IN HIRSCHSPRUNG'S DISEASE.",
"authors": "Peyvasteh M, Askarpour S, Ostadian N, et al.",
"journal": "Arq Bras Cir Dig",
"year": "2016",
"doi": "10.1590/0102-6720201600030007"
},
"40499019": {
"title": "Diagnostic Performance of Ultrasound for Diagnosing Midgut Malrotation and Volvulus in Children: A Multiinstitutional Retrospective Review.",
"authors": "Nguyen HN, El-Ali AM, Van Tassel D, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2025",
"doi": "10.2214/AJR.25.32660"
},
"22684229": {
"title": "Sonographic assessment of the retroperitoneal position of the third portion of the duodenum: an indicator of normal intestinal rotation.",
"authors": "Menten R, Reding R, Godding V, et al.",
"journal": "Pediatr Radiol",
"year": "2012",
"doi": "10.1007/s00247-012-2403-5"
},
"26209961": {
"title": "Volvulus of the entire small bowel with normal bowel fixation simulating malrotation and midgut volvulus.",
"authors": "Shah MR, Levin TL, Blumer SL, et al.",
"journal": "Pediatr Radiol",
"year": "2015",
"doi": "10.1007/s00247-015-3430-9"
},
"24805204": {
"title": "Bedside upper gastrointestinal series in critically ill low birth weight infants.",
"authors": "Nayak GK, Levin TL, Kurian J, et al.",
"journal": "Pediatr Radiol",
"year": "2014",
"doi": "10.1007/s00247-014-2993-1"
},
"16973777": {
"title": "Intestinal malrotation in children: a problem-solving approach to the upper gastrointestinal series.",
"authors": "Applegate KE, Anderson JM, Klatte EC.",
"journal": "Radiographics",
"year": "2006",
"doi": "10.1148/rg.265055167"
},
"29260286": {
"title": "Bowel ultrasound for predicting surgical management of necrotizing enterocolitis: a systematic review and meta-analysis.",
"authors": "Cuna AC, Reddy N, Robinson AL, et al.",
"journal": "Pediatr Radiol",
"year": "2018",
"doi": ""
},
"38573352": {
"title": "The role of an abbreviated ultrasound in the evaluation of necrotizing enterocolitis.",
"authors": "May LA, Costa J, Hossain J, et al.",
"journal": "Pediatr Radiol",
"year": "2024",
"doi": "10.1007/s00247-024-05912-w"
},
"24026851": {
"title": "A prospective comparison of intestinal sonography and abdominal radiographs in a neonatal intensive care unit.",
"authors": "Silva CT, Daneman A, Navarro OM, et al.",
"journal": "Pediatr Radiol",
"year": "2013",
"doi": "10.1007/s00247-013-2777-z"
},
"29602552": {
"title": "Screening practices and associated anomalies in infants with anorectal malformations: Results from the Midwest Pediatric Surgery Consortium.",
"authors": "Minneci PC, Kabre RS, Mak GZ, et al.",
"journal": "J Pediatr Surg",
"year": "2018",
"doi": "10.1016/j.jpedsurg.2018.02.079"
},
"26857524": {
"title": "Comparative Effectiveness of Imaging Modalities for the Diagnosis of Intestinal Obstruction in Neonates and Infants:: A Critically Appraised Topic.",
"authors": "Carroll AG, Kavanagh RG, Ni Leidhin C, et al.",
"journal": "Acad Radiol",
"year": "2016",
"doi": "10.1016/j.acra.2015.12.014"
},
"32550125": {
"title": "Rectal Perforation following High-Pressure Distal Colostogram.",
"authors": "Brisighelli G, Lorentz L, Pillay T, et al.",
"journal": "European J Pediatr Surg Rep",
"year": "2020",
"doi": "10.1055/s-0040-1709140"
},
"23932626": {
"title": "The diagnostic value of MRI fistulogram and MRI distal colostogram in patients with anorectal malformations.",
"authors": "Kavalcova L, Skaba R, Kyncl M, et al.",
"journal": "J Pediatr Surg",
"year": "2013",
"doi": "10.1016/j.jpedsurg.2013.06.006"
},
"25124975": {
"title": "Congenital duodenal obstruction in neonates: a decade's experience from one center.",
"authors": "Chen QJ, Gao ZG, Tou JF, et al.",
"journal": "World J Pediatr",
"year": "2014",
"doi": "10.1007/s12519-014-0499-4"
},
"33789802": {
"title": "Early management of meconium ileus in infants with cystic fibrosis: A prospective population cohort study.",
"authors": "Long AM, Jones IH, Knight M, et al.",
"journal": "J Pediatr Surg",
"year": "2021",
"doi": "10.1016/j.jpedsurg.2021.02.047"
},
"22459290": {
"title": "\"Pulling the plug\"--management of meconium plug syndrome in neonates.",
"authors": "Cuenca AG, Ali AS, Kays DW, et al.",
"journal": "J Surg Res",
"year": "2012",
"doi": "10.1016/j.jss.2012.01.029"
},
"40108011": {
"title": "Bedside ultrasound-guided contrast enema for preterm infants with suspected meconium plug syndrome: a 10-year single-center experience.",
"authors": "Yoo WS, Yoon H, Ho IG, et al.",
"journal": "Eur Radiol",
"year": "2025",
"doi": "10.1007/s00330-025-11511-6"
},
"26852298": {
"title": "Congenital H-type tracheoesophageal fistula: a national multicenter study.",
"authors": "Al-Salem AH, Mohaidly MA, Al-Buainain HM, et al.",
"journal": "Pediatr Surg Int",
"year": "2016",
"doi": "10.1007/s00383-016-3873-6"
},
"40306483": {
"title": "Comparison of Diagnostic Methods, Surgical Approaches and Outcome for Congenital H-Type Tracheoesophageal Fistula: A Systematic Review.",
"authors": "Anadolulu Aİ, Gerçel G, Gördü B, et al.",
"journal": "J Pediatr Surg",
"year": "2025",
"doi": "10.1016/j.jpedsurg.2025.162343"
},
"33051081": {
"title": "Esophageal morbidity in patients following repair of esophageal atresia: A systematic review.",
"authors": "Comella A, Tan Tanny SP, Hutson JM, et al.",
"journal": "J Pediatr Surg",
"year": "2021",
"doi": "10.1016/j.jpedsurg.2020.09.010"
},
"30112748": {
"title": "State of Play: Eight Decades of Surgery for Esophageal Atresia.",
"authors": "Zimmer J, Eaton S, Murchison LE, et al.",
"journal": "Eur J Pediatr Surg",
"year": "2019",
"doi": "10.1055/s-0038-1668150"
},
"27342009": {
"title": "Right- versus left-sided congenital diaphragmatic hernia: a comparative outcomes analysis.",
"authors": "Partridge EA, Peranteau WH, Herkert L, et al.",
"journal": "J Pediatr Surg",
"year": "2016",
"doi": "10.1016/j.jpedsurg.2016.02.049"
},
"21915885": {
"title": "The correlation between lung volume and liver herniation measurements by fetal MRI in isolated congenital diaphragmatic hernia: a systematic review and meta-analysis of observational studies.",
"authors": "Mayer S, Klaritsch P, Petersen S, et al.",
"journal": "Prenat Diagn",
"year": "2011",
"doi": "10.1002/pd.2839"
},
"36102982": {
"title": "Prenatal predictors of mortality in fetuses with congenital diaphragmatic hernia: a systematic review and meta-analysis.",
"authors": "Masahata K, Yamoto M, Umeda S, et al.",
"journal": "Pediatr Surg Int",
"year": "2022",
"doi": "10.1007/s00383-022-05232-w"
},
"32551107": {
"title": "Laparoscopic repair of Morgagni hernia in children.",
"authors": "Anadolulu Aİ, Gerçel G, Kocaman OH.",
"journal": "Ann Med Surg (Lond)",
"year": "2020",
"doi": "10.1016/j.amsu.2020.05.012"
}
}
});
