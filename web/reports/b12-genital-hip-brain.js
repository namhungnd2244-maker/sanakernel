// Report templates, batch 12: genital conditions, hip radiographs, brain tumours and MRCP, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 12,
"prepared": "2026-12-27",
"exams": [],
"labels": {},
"conditions": [
{
"id": "torsion",
"region": "genital",
"urgent": 3,
"name": [
"Testicular torsion",
"Xoắn tinh hoàn"
],
"also": "đau bìu cấp; whirlpool; dấu xoáy nước; hoại tử tinh hoàn",
"fig": "testicular torsion",
"variants": [
{
"id": "early",
"exam": "us-scrotum",
"name": [
"Early, testis still viable",
"Sớm, tinh hoàn còn khả năng sống"
],
"set": {
"testis": [
"The {side} testis is enlarged, {size} mm, horizontal lie, echotexture still homogeneous. The {opp} testis is normal.",
"Tinh hoàn {side} to, kích thước {size} mm, trục nằm ngang, nhu mô còn đồng nhất. Tinh hoàn {opp} bình thường."
],
"flow": [
"Colour Doppler: {no flow|markedly reduced flow} in the {side} testis, normal flow in the {opp} testis, same settings.",
"Doppler màu: tinh hoàn {side} {không có dòng chảy|giảm rõ dòng chảy}, tinh hoàn {opp} có dòng chảy bình thường, cùng thông số khảo sát."
],
"cord": [
"Whirlpool sign of the {side} spermatic cord at {level}.",
"Thừng tinh {side} có dấu xoáy nước tại {level}."
],
"epididymis": [
"The {side} epididymis is enlarged, without increased flow.",
"Mào tinh {side} to, không tăng tưới máu."
],
"fluid": [
"Small reactive hydrocele on the {side} side.",
"Ít dịch màng tinh hoàn {side}."
]
},
"drop": [],
"end": [
[
"{side} testicular torsion, parenchyma still homogeneous. Urgent surgical consultation advised.",
"Xoắn tinh hoàn {side}, nhu mô còn đồng nhất. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "necrotic",
"exam": "us-scrotum",
"name": [
"Late, with infarction",
"Muộn, tinh hoàn hoại tử"
],
"set": {
"testis": [
"The {side} testis measures {size} mm, heterogeneous echotexture with hypoechoic areas and blurred contour. The {opp} testis is normal.",
"Tinh hoàn {side} kích thước {size} mm, nhu mô không đồng nhất, có các vùng giảm âm, bờ kém rõ. Tinh hoàn {opp} bình thường."
],
"flow": [
"Colour Doppler: no flow in the {side} testis, increased flow in the surrounding scrotal wall. Normal flow in the {opp} testis.",
"Doppler màu: tinh hoàn {side} không có dòng chảy, tăng tưới máu da bìu xung quanh. Tinh hoàn {opp} có dòng chảy bình thường."
],
"cord": [
"The {side} spermatic cord is twisted, with a mass-like knot above the testis.",
"Thừng tinh {side} xoắn, tạo khối dạng nút phía trên tinh hoàn."
],
"fluid": [
"Thickened scrotal wall and echogenic fluid on the {side} side.",
"Da bìu {side} dày, màng tinh hoàn có dịch hồi âm."
],
"epididymis": [
"The {side} epididymis is enlarged and heterogeneous, without flow.",
"Mào tinh {side} to, không đồng nhất, không có dòng chảy."
]
},
"drop": [],
"end": [
[
"{side} testicular torsion with signs of infarction. Urgent surgical consultation advised.",
"Xoắn tinh hoàn {side}, có dấu hiệu nhồi máu, hoại tử. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "partial",
"exam": "us-scrotum",
"name": [
"Partial or intermittent, flow preserved",
"Không hoàn toàn hoặc từng đợt, còn dòng chảy"
],
"set": {
"testis": [
"The {side} testis measures {size} mm, {normal|slightly enlarged}, {oblique|horizontal} lie. The {opp} testis is normal.",
"Tinh hoàn {side} kích thước {size} mm, {không to|to nhẹ}, trục {chếch|nằm ngang}. Tinh hoàn {opp} bình thường."
],
"flow": [
"Colour Doppler: flow present in the {side} testis, {reduced|equal|increased} compared with the {opp} side, arterial RI {ri}.",
"Doppler màu: tinh hoàn {side} còn dòng chảy, {giảm|tương đương|tăng} so với bên {opp}, RI động mạch {ri}."
],
"cord": [
"The {side} spermatic cord is redundant, with an abrupt change of course and a partial whirlpool.",
"Thừng tinh {side} dài thừa, đổi hướng đột ngột, có dấu xoáy không hoàn toàn."
],
"epididymis": [
"The {side} epididymis {of normal size|slightly enlarged}, no increased flow.",
"Mào tinh {side} {không to|to nhẹ}, không tăng tưới máu."
]
},
"drop": [],
"end": [
[
"Signs of partial or intermittent torsion of the {side} testis. Preserved flow does not exclude torsion. Urgent surgical consultation advised.",
"Hình ảnh gợi ý xoắn không hoàn toàn hoặc xoắn từng đợt tinh hoàn {side}. Còn dòng chảy không loại trừ xoắn. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "neonatal",
"exam": "us-scrotum",
"name": [
"Perinatal, extravaginal",
"Chu sinh, ngoài bao tinh hoàn"
],
"set": {
"testis": [
"The {side} testis is {enlarged|small}, {size} mm, heterogeneous, with {hypoechoic areas|a calcified rim}. The {opp} testis is normal.",
"Tinh hoàn {side} {to|nhỏ}, kích thước {size} mm, không đồng nhất, có {các vùng giảm âm|viền vôi hóa}. Tinh hoàn {opp} bình thường."
],
"flow": [
"Colour Doppler: no flow in the {side} testis.",
"Doppler màu: tinh hoàn {side} không có dòng chảy."
],
"cord": [
"The {side} spermatic cord is thickened in the inguinal canal.",
"Thừng tinh {side} dày trong ống bẹn."
],
"fluid": [
"Fluid with septa around the {side} testis, thickened scrotal wall.",
"Dịch có vách quanh tinh hoàn {side}, da bìu dày."
],
"epididymis": [
"The {side} epididymis cannot be told apart from the testis.",
"Mào tinh {side} không phân biệt được với tinh hoàn."
]
},
"drop": [],
"end": [
[
"Perinatal torsion of the {side} testis, {probably recent|probably prenatal and old}. Surgical consultation advised, including the question of fixing the {opp} testis.",
"Xoắn tinh hoàn {side} chu sinh, {nhiều khả năng mới|nhiều khả năng từ trước sinh}. Đề nghị hội chẩn ngoại khoa, kể cả việc cố định tinh hoàn {opp}."
]
]
},
{
"id": "undescended",
"exam": "us-scrotum",
"name": [
"Torsion of an undescended testis",
"Xoắn tinh hoàn ẩn"
],
"set": {
"testis": [
"The {side} scrotum is empty. The {side} testis lies in the {inguinal canal|abdomen}, enlarged, {size} mm, heterogeneous.",
"Bìu {side} rỗng. Tinh hoàn {side} nằm trong {ống bẹn|ổ bụng}, to, kích thước {size} mm, không đồng nhất."
],
"flow": [
"Colour Doppler: no flow in the {side} testis.",
"Doppler màu: tinh hoàn {side} không có dòng chảy."
],
"canal": [
"Oedematous fat around the {side} testis, no bowel loop in the inguinal canal.",
"Mỡ quanh tinh hoàn {side} phù nề, không thấy quai ruột trong ống bẹn."
],
"cord": [
"The {side} spermatic cord is thickened and twisted next to the testis.",
"Thừng tinh {side} dày, xoắn cạnh tinh hoàn."
],
"epididymis": [
"The {opp} epididymis is normal.",
"Mào tinh {opp} bình thường."
]
},
"drop": [],
"end": [
[
"Torsion of the {side} undescended testis. Urgent surgical consultation advised.",
"Xoắn tinh hoàn ẩn {side}. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "whirlpool",
"exam": "us-scrotum",
"name": [
"Twisted cord with preserved flow",
"Thừng tinh xoắn, còn tưới máu"
],
"set": {
"cord": [
"{side} spermatic cord: spiral twist (whirlpool sign) above the testis, {pseudomass {size} mm at the external ring|no pseudomass}.",
"Thừng tinh {side}: xoắn vặn hình xoáy (dấu xoáy nước) phía trên tinh hoàn, {giả khối {size} mm ở lỗ bẹn ngoài|không có giả khối}."
],
"flow": [
"Intratesticular flow on the {side} {present but reduced compared with the {opp} side|present, similar to the {opp} side|increased}.",
"Tưới máu trong tinh hoàn {side} {còn nhưng giảm so với bên {opp}|còn, tương tự bên {opp}|tăng}."
]
},
"drop": [],
"end": [
[
"Whirlpool sign of the {side} spermatic cord: torsion even though flow is present. Urgent surgical exploration.",
"Dấu xoáy nước thừng tinh {side}: xoắn dù còn tưới máu. Phẫu thuật thăm dò khẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Sudden scrotal pain, nausea or vomiting, often in a teenager or a newborn. A small child may only report abdominal pain, so examine the scrotum of every boy with lower abdominal pain.",
"Đau bìu đột ngột, buồn nôn hoặc nôn, hay gặp ở tuổi dậy thì và sơ sinh. Trẻ nhỏ có thể chỉ kêu đau bụng, vì vậy cần khám bìu ở mọi bé trai đau bụng dưới."
]
},
{
"kind": "epi",
"text": [
"Perinatal torsion occurs in about 6 of 100,000 live births and is probably underdiagnosed.",
"Xoắn tinh hoàn chu sinh gặp ở khoảng 6 trên 100.000 trẻ sinh sống và có lẽ còn bị bỏ sót."
],
"ref": "33277134",
"quote": "PTT has an incidence of 6.1 per 100,000 live births."
},
{
"kind": "ddx",
"text": [
"Torsion of the appendix testis, epididymo-orchitis, incarcerated hernia, testicular tumour with bleeding, IgA vasculitis.",
"Xoắn phần phụ tinh hoàn, viêm mào tinh tinh hoàn, thoát vị bẹn nghẹt, u tinh hoàn chảy máu, viêm mạch IgA."
]
},
{
"kind": "trap",
"text": [
"Flow in the testis does not exclude torsion. Always follow the cord up to the inguinal ring and compare both sides with the same settings.",
"Còn dòng chảy trong tinh hoàn không loại trừ xoắn. Luôn theo dõi thừng tinh đến lỗ bẹn và so sánh hai bên với cùng thông số."
]
},
{
"kind": "next",
"text": [
"Surgical exploration without delay. Imaging must not hold it up when the clinical suspicion is high.",
"Phẫu thuật thăm dò ngay. Không để chẩn đoán hình ảnh làm chậm trễ khi lâm sàng nghi ngờ nhiều."
],
"ref": "27894425",
"quote": "When testicular torsion is suspected, prompt surgical exploration is warranted."
},
{
"kind": "cut",
"text": [
"The whirlpool sign had pooled sensitivity 0.73 and specificity 0.99.",
"Dấu xoáy nước có độ nhạy gộp 0,73 và độ đặc hiệu 0,99."
],
"ref": "29335899",
"quote": "Meta-analysis of the studies that provided sufficient data resulted in a pooled sensitivity and specificity of the WS of 0.73 (95% CI, 0.65-0.79) and 0.99 (95% CI, 0.92-0.99), respectively."
},
{
"kind": "trap",
"text": [
"Its role in neonates is limited.",
"Vai trò của dấu này ở trẻ sơ sinh hạn chế."
],
"ref": "29335899",
"quote": "However, its role in neonates is limited."
},
{
"kind": "next",
"text": [
"Image the spermatic cord from the external inguinal ring to the upper pole of the testis.",
"Cần khảo sát thừng tinh từ lỗ bẹn ngoài đến cực trên tinh hoàn."
],
"ref": "33530122",
"quote": "The investigation should always include imaging of the spermatic cord from the outer inguinal ring to the upper pole of the testis."
},
{
"kind": "cut",
"text": [
"Use a low pulse repetition frequency, a low wall filter and adequate gain.",
"Dùng tần số lặp xung thấp, bộ lọc thành thấp và độ khuếch đại phù hợp."
],
"ref": "33530122",
"quote": "The Doppler device settings should include a low pulse repetition frequency (< 4 cm/s), a low wall filter (< 100 Hz), and adequate gain."
},
{
"kind": "trap",
"text": [
"In intermittent torsion, 79% had a whirlpool sign or pseudomass.",
"Trong xoắn từng lúc, 79% có dấu xoáy nước hoặc giả khối."
],
"ref": "24059384",
"quote": "Of the total episodes of intermittent testicular torsion, 79% (15) had a whirlpool sign or pseudomass"
},
{
"kind": "epi",
"text": [
"Salvage was 84% within 24 hours of symptoms and 15.4% after 24 hours.",
"Tỉ lệ bảo tồn là 84% trong 24 giờ đầu và 15,4% sau 24 giờ."
],
"ref": "31357158",
"quote": "Comparing DoS, an 84% testicular salvage rate (DoS < 24 h) versus a 15.4% salvage rate (DoS > 24 h) was shown in patients presenting directly to our ED"
},
{
"kind": "next",
"text": [
"Low-risk TWIST patients do not need ultrasound to rule out torsion.",
"Trẻ nguy cơ thấp theo TWIST không cần siêu âm để loại trừ xoắn."
],
"ref": "26835833",
"quote": "Low risk patients do not require ultrasound to rule out torsion."
},
{
"kind": "cut",
"text": [
"Neonatal torsion is usually extravaginal.",
"Xoắn tinh hoàn sơ sinh thường là xoắn ngoài bao tinh mạc."
],
"ref": "34916342",
"quote": "TT can be extravaginal, intravaginal and mesorchial and NTT is usually extravaginal."
}
],
"see": []
},
{
"id": "hernia",
"region": "genital",
"urgent": 2,
"name": [
"Inguinal hernia, hydrocele, cord cyst",
"Thoát vị bẹn, tràn dịch màng tinh hoàn, nang thừng tinh"
],
"also": "thoát vị nghẹt; nang nước thừng tinh; ống phúc tinh mạc",
"fig": "inguinal hernia children",
"variants": [
{
"id": "hydrocele",
"exam": "us-scrotum",
"name": [
"Hydrocele",
"Tràn dịch màng tinh hoàn"
],
"set": {
"fluid": [
"Clear fluid around the {side} testis, {depth} mm deep, {no change with crying|increasing with crying}.",
"Dịch trong quanh tinh hoàn {side}, bề dày {depth} mm, {không thay đổi khi trẻ khóc|tăng khi trẻ khóc}."
]
},
"drop": [],
"end": [
[
"{side} hydrocele, {not communicating|communicating with the abdomen}.",
"Tràn dịch màng tinh hoàn {side}, {không thông|có thông} với ổ bụng."
]
]
},
{
"id": "cyst",
"exam": "us-scrotum",
"name": [
"Cyst of the cord",
"Nang thừng tinh"
],
"set": {
"canal": [
"Oval cyst {size} mm along the {side} spermatic cord, clear content, separate from the testis, no communication with the abdomen.",
"Nang hình bầu dục {size} mm dọc thừng tinh {side}, dịch trong, tách biệt với tinh hoàn, không thông với ổ bụng."
]
},
"drop": [],
"end": [
[
"Cyst of the {side} spermatic cord {size} mm.",
"Nang thừng tinh {side} {size} mm."
]
]
},
{
"id": "hernia",
"exam": "us-scrotum",
"name": [
"Reducible hernia",
"Thoát vị bẹn, đẩy lên được"
],
"set": {
"canal": [
"{Bowel loop|Omentum|Ovary} passing through the {side} inguinal canal, neck {d} mm, normal peristalsis and flow, reducible.",
"{Quai ruột|Mạc nối|Buồng trứng} chui qua ống bẹn {side}, cổ túi {d} mm, nhu động và tưới máu bình thường, đẩy lên được."
]
},
"drop": [],
"end": [
[
"{side} inguinal hernia, no sign of incarceration.",
"Thoát vị bẹn {side}, chưa thấy dấu hiệu nghẹt."
]
]
},
{
"id": "incarcerated",
"exam": "us-scrotum",
"name": [
"Incarcerated hernia",
"Thoát vị bẹn nghẹt"
],
"set": {
"canal": [
"Bowel loop fixed in the {side} inguinal canal, wall {thick} mm, no peristalsis, {reduced|absent} flow, fluid in the sac.",
"Quai ruột cố định trong ống bẹn {side}, thành dày {thick} mm, không có nhu động, tưới máu {giảm|mất}, có dịch trong túi thoát vị."
],
"flow": [
"Colour Doppler: flow in the {side} testis {preserved|reduced}.",
"Doppler màu: tưới máu tinh hoàn {side} {bảo tồn|giảm}."
]
},
"drop": [],
"end": [
[
"Incarcerated {side} inguinal hernia. Urgent surgical consultation advised.",
"Thoát vị bẹn {side} nghẹt. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id": "ovary",
"exam": "us-pelvis",
"name": [
"Girl: ovary in an inguinal hernia",
"Bé gái: buồng trứng trong túi thoát vị bẹn"
],
"set": {
"mass": [
"Ovary {size} mm with follicles in the {side} inguinal canal (canal of Nuck), {reducible|not reducible}, {normal flow|reduced flow and an enlarged oedematous ovary}.",
"Buồng trứng {size} mm có nang noãn trong ống bẹn {side} (ống Nuck), {đẩy lên được|không đẩy lên được}, {tưới máu bình thường|tưới máu giảm, buồng trứng to phù nề}."
]
},
"drop": [],
"end": [
[
"{Ovary in a {side} inguinal hernia, flow preserved; surgery soon|Incarcerated ovary in a {side} inguinal hernia with signs of ischaemia; urgent surgery}.",
"{Buồng trứng trong túi thoát vị bẹn {side}, còn tưới máu; phẫu thuật sớm|Buồng trứng kẹt trong túi thoát vị bẹn {side}, có dấu hiệu thiếu máu; phẫu thuật khẩn}."
]
]
},
{
"id": "contralateral",
"exam": "us-scrotum",
"name": [
"Contralateral patent processus vaginalis",
"Còn ống phúc tinh mạc bên đối diện"
],
"set": {
"cord": [
"Known {side} inguinal hernia. Spermatic cords normal, no whirlpool sign.",
"Đã biết thoát vị bẹn {side}. Thừng tinh bình thường, không có dấu xoáy nước."
],
"canal": [
"{opp} inguinal canal: patent processus vaginalis, {d} mm wide at the internal ring, {widening to over 20 mm long with straining|unchanged with straining}.",
"Ống bẹn {opp}: còn ống phúc tinh mạc, rộng {d} mm ở lỗ bẹn sâu, {dài trên 20 mm khi rặn|không thay đổi khi rặn}."
]
},
"drop": [],
"end": [
[
"Patent processus vaginalis on the {opp} side.",
"Còn ống phúc tinh mạc bên {opp}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Swelling of the groin or scrotum that grows when the child cries. A hard, painful swelling with vomiting suggests incarceration.",
"Khối vùng bẹn bìu to lên khi trẻ khóc. Khối cứng, đau kèm nôn gợi ý nghẹt."
]
},
{
"kind": "epi",
"text": [
"Hernia repair is one of the most common operations in children.",
"Mổ thoát vị bẹn là một trong những phẫu thuật thường gặp nhất ở trẻ em."
],
"ref": "31292721",
"quote": "Hernia repair is one of the most common operations performed in children."
},
{
"kind": "ddx",
"text": [
"Inguinal lymph node, undescended testis, lipoma of the cord, abscess.",
"Hạch bẹn, tinh hoàn ẩn, u mỡ thừng tinh, áp xe."
]
},
{
"kind": "trap",
"text": [
"In a girl, look for an ovary in the sac and check its flow.",
"Ở bé gái, hãy tìm buồng trứng trong túi thoát vị và kiểm tra tưới máu."
]
},
{
"kind": "next",
"text": [
"A hernia needs repair; an incarcerated one is an emergency. A simple hydrocele of an infant is usually watched first.",
"Thoát vị cần phẫu thuật; thoát vị nghẹt là cấp cứu. Tràn dịch đơn thuần ở trẻ nhỏ thường được theo dõi trước."
]
},
{
"kind": "epi",
"text": [
"Incarcerated hernias are common in girls and mostly contain an ovary.",
"Thoát vị nghẹt thường gặp ở bé gái và phần lớn chứa buồng trứng."
],
"ref": "35061516",
"quote": "Incarcerated hernias are common in girls and mostly contain an ovary."
},
{
"kind": "next",
"text": [
"Look for signs of ovarian ischaemia, which call for urgent surgery.",
"Cần tìm dấu hiệu thiếu máu buồng trứng, khi đó phải phẫu thuật khẩn."
],
"ref": "35061516",
"quote": "In such cases, it is crucial to screen for US signs suggestive of ovarian ischemic damage, thereby calling for urgent surgery."
},
{
"kind": "next",
"text": [
"Examine at rest and during straining.",
"Khảo sát lúc nghỉ và khi rặn."
],
"ref": "35061516",
"quote": "An optimal age-adjusted US technique-including examinations at rest and during straining-is essential to help assess the canal of Nuck, diagnose a hernia, and analyze its content."
},
{
"kind": "cut",
"text": [
"Ultrasound found a contralateral patent processus in 30%, confirmed at surgery in 95%.",
"Siêu âm phát hiện còn ống phúc tinh mạc bên đối diện ở 30%, 95% được xác nhận khi mổ."
],
"ref": "31004237",
"quote": "In 96 of the cases (30%), contralateral PPV were identified with ultrasound, and 95% of which were affirmed intraoperatively."
},
{
"kind": "cut",
"text": [
"Ultrasound was 85.7% sensitive and 90.8% specific for a contralateral patent processus.",
"Siêu âm có độ nhạy 85,7% và độ đặc hiệu 90,8% với còn ống phúc tinh mạc bên đối diện."
],
"ref": "38001365",
"quote": "Ultrasound was 85.7% sensitive in the detection of CPPV, 90.8% specific, and 90.1% accurate."
},
{
"kind": "epi",
"text": [
"About 75% of new non-communicating hydroceles resolve by themselves.",
"Khoảng 75% tràn dịch tinh mạc mới, không thông, tự khỏi."
],
"ref": "17083397",
"quote": "Approximately 75% of new onset, non-congenital, non-communicating hydroceles resolve spontaneously irrespective of size."
}
],
"see": []
},
{
"id": "ovarian-cyst",
"region": "genital",
"urgent": 1,
"name": [
"Ovarian cyst and mass",
"Nang và khối buồng trứng"
],
"also": "u nang buồng trứng; u quái; nang xuất huyết; teratoma",
"fig": "ovarian cyst children",
"variants": [
{
"id": "simple",
"exam": "us-pelvis",
"name": [
"Simple cyst",
"Nang đơn thuần"
],
"set": {
"mass": [
"Cyst {size} mm of the {side} ovary, thin wall, clear content, no septum, no solid part, no flow inside.",
"Nang {size} mm ở buồng trứng {side}, thành mỏng, dịch trong, không vách, không có phần đặc, bên trong không có dòng chảy."
],
"right": [
"{side} ovary: contains the lesion described below, {normal ovarian tissue seen around it|no normal ovarian tissue seen}, flow present in the ovary.",
"Buồng trứng {side}: chứa tổn thương mô tả bên dưới, {còn thấy|không thấy} mô buồng trứng lành xung quanh, buồng trứng có dòng chảy."
],
"left": [
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
]
},
"drop": [],
"end": [
[
"Simple cyst of the {side} ovary {size} mm. Follow-up ultrasound advised.",
"Nang đơn thuần buồng trứng {side} {size} mm. Đề nghị siêu âm theo dõi."
]
]
},
{
"id": "haemorrhagic",
"exam": "us-pelvis",
"name": [
"Haemorrhagic cyst",
"Nang xuất huyết"
],
"set": {
"mass": [
"Cyst {size} mm of the {side} ovary with a fine network of echoes and {a retracting clot|a fluid level}, no flow inside.",
"Nang {size} mm ở buồng trứng {side}, bên trong có hồi âm dạng lưới mảnh và {cục máu co|mức dịch}, không có dòng chảy bên trong."
],
"fluid": [
"{No free fluid|Echogenic free fluid} in the pelvis.",
"Tiểu khung {không có dịch tự do|có dịch tự do hồi âm}."
],
"right": [
"{side} ovary: contains the lesion described below, {normal ovarian tissue seen around it|no normal ovarian tissue seen}, flow present in the ovary.",
"Buồng trứng {side}: chứa tổn thương mô tả bên dưới, {còn thấy|không thấy} mô buồng trứng lành xung quanh, buồng trứng có dòng chảy."
],
"left": [
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
]
},
"drop": [],
"end": [
[
"Haemorrhagic cyst of the {side} ovary {size} mm. Follow-up ultrasound in 6 to 8 weeks advised.",
"Nang xuất huyết buồng trứng {side} {size} mm. Đề nghị siêu âm lại sau 6 đến 8 tuần."
]
]
},
{
"id": "teratoma",
"exam": "us-pelvis",
"name": [
"Mature teratoma",
"U quái trưởng thành"
],
"set": {
"mass": [
"Mass {size} mm of the {side} ovary with an echogenic nodule casting a shadow, {a fat-fluid level|fine echogenic lines}, no flow in the nodule.",
"Khối {size} mm ở buồng trứng {side}, có nốt tăng âm kèm bóng lưng, {mức mỡ dịch|các đường hồi âm mảnh}, nốt không có dòng chảy."
],
"right": [
"{side} ovary: contains the lesion described below, {normal ovarian tissue seen around it|no normal ovarian tissue seen}, flow present in the ovary.",
"Buồng trứng {side}: chứa tổn thương mô tả bên dưới, {còn thấy|không thấy} mô buồng trứng lành xung quanh, buồng trứng có dòng chảy."
],
"left": [
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
]
},
"drop": [],
"end": [
[
"Mass of the {side} ovary {size} mm, probably a mature teratoma. Paediatric surgical consultation advised.",
"Khối buồng trứng {side} {size} mm, nghĩ nhiều u quái trưởng thành. Đề nghị khám ngoại nhi."
]
]
},
{
"id": "suspicious",
"exam": "us-pelvis",
"name": [
"Suspicious mass",
"Khối nghi ác tính"
],
"set": {
"mass": [
"Mass {size} mm of the {side} ovary, {mainly solid|mixed}, irregular thick septa, flow in the solid part.",
"Khối {size} mm ở buồng trứng {side}, {chủ yếu đặc|hỗn hợp}, vách dày không đều, phần đặc có dòng chảy."
],
"fluid": [
"Free fluid {depth} mm. {No peritoneal nodule|Peritoneal nodules} seen.",
"Dịch tự do {depth} mm. {Không thấy|Có} nốt phúc mạc."
],
"right": [
"{side} ovary: contains the lesion described below, {normal ovarian tissue seen around it|no normal ovarian tissue seen}, flow present in the ovary.",
"Buồng trứng {side}: chứa tổn thương mô tả bên dưới, {còn thấy|không thấy} mô buồng trứng lành xung quanh, buồng trứng có dòng chảy."
],
"left": [
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
]
},
"drop": [],
"end": [
[
"Solid mass of the {side} ovary {size} mm, malignancy not excluded. MRI, tumour markers and referral to a specialised centre advised.",
"Khối đặc buồng trứng {side} {size} mm, chưa loại trừ ác tính. Đề nghị CHT, chất chỉ điểm u và chuyển trung tâm chuyên khoa."
]
]
},
{
"id": "neonatal",
"exam": "us-pelvis",
"name": [
"Neonatal ovarian cyst",
"Nang buồng trứng sơ sinh"
],
"set": {
"mass": [
"{Simple|Complex} cyst {size} mm in the {right|left} lower abdomen of a newborn{|, with a fluid level and retracting clot}; it is {smaller than|similar to|larger than} on the prenatal scan.",
"Nang {đơn thuần|phức tạp} {size} mm ở bụng dưới {phải|trái} trẻ sơ sinh{|, có mức dịch và cục máu co rút}; {nhỏ hơn|tương tự|lớn hơn} so với siêu âm trước sinh."
]
},
"drop": [],
"end": [
[
"{Simple neonatal ovarian cyst; follow-up ultrasound|Complex neonatal ovarian cyst, possibly after prenatal torsion; follow-up or surgery as the surgeons decide}.",
"{Nang buồng trứng sơ sinh đơn thuần; siêu âm theo dõi|Nang buồng trứng sơ sinh phức tạp, có thể đã xoắn trước sinh; theo dõi hoặc phẫu thuật theo quyết định của ngoại khoa}."
]
]
},
{
"id": "functional",
"exam": "us-pelvis",
"name": [
"Functional cyst in an adolescent",
"Nang cơ năng ở trẻ vị thành niên"
],
"set": {
"mass": [
"{side} ovary: thin-walled cyst {size} mm, clear content, no septum, no solid part (O-RADS 2); {little free fluid|no free fluid}.",
"Buồng trứng {side}: nang thành mỏng {size} mm, dịch trong, không vách, không có phần đặc (O-RADS 2); {ít dịch tự do|không có dịch tự do}."
]
},
"drop": [],
"end": [
[
"Probable functional cyst of the {side} ovary, O-RADS 2. Repeat ultrasound after 2 to 3 cycles if it persists.",
"Nghĩ nhiều nang cơ năng buồng trứng {side}, O-RADS 2. Siêu âm lại sau 2 đến 3 chu kỳ nếu còn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Often found by chance. Pain suggests bleeding, rupture or torsion.",
"Thường phát hiện tình cờ. Đau gợi ý chảy máu, vỡ hoặc xoắn."
]
},
{
"kind": "epi",
"text": [
"Mature teratoma is the most common ovarian neoplasm in children and adolescents.",
"U quái trưởng thành là u buồng trứng hay gặp nhất ở trẻ em và vị thành niên."
],
"ref": "37508611",
"quote": "Mature teratoma is the most common ovarian neoplasm in children and adolescents"
},
{
"kind": "ddx",
"text": [
"Paraovarian cyst, mesenteric or duplication cyst, abscess of the appendix, haematocolpos.",
"Nang cạnh buồng trứng, nang mạc treo, nang ruột đôi, áp xe ruột thừa, ứ máu âm đạo."
]
},
{
"kind": "trap",
"text": [
"A cyst with a small cyst inside its wall comes from the ovary. This helps in newborns.",
"Nang có nang con trong thành là nang từ buồng trứng. Dấu hiệu này hữu ích ở trẻ sơ sinh."
]
},
{
"kind": "next",
"text": [
"Most simple cysts are watched. A mass belongs in a specialised centre, to save the ovary.",
"Phần lớn nang đơn thuần chỉ cần theo dõi. Khối đặc nên chuyển trung tâm chuyên khoa để giữ được buồng trứng."
],
"ref": "37508611",
"quote": "Children and adolescents with an ovarian mass should be treated in specialized centers to avoid unnecessary oophorectomies"
},
{
"kind": "next",
"text": [
"Initial management of neonatal cysts is observation, whatever the size or appearance.",
"Nang buồng trứng sơ sinh ban đầu nên theo dõi, bất kể kích thước hay hình ảnh."
],
"ref": "24888849",
"quote": "Initial management should consist of observation, regardless of size or complex characteristics."
},
{
"kind": "epi",
"text": [
"48% of observed neonatal cysts regressed; torsion occurred in 4%.",
"48% nang sơ sinh được theo dõi tự nhỏ lại; xoắn gặp ở 4%."
],
"ref": "24888849",
"quote": "Overall, 12/25 (48%) observed had successful cyst regression"
},
{
"kind": "trap",
"text": [
"Symptomatic or growing neonatal cysts risk torsion and should be operated on.",
"Nang sơ sinh có triệu chứng hoặc lớn dần có nguy cơ xoắn và nên phẫu thuật."
],
"ref": "37109673",
"quote": "Symptomatic neonatal ovarian cysts, as well as those that grow in size during sonographic follow-up, are in danger of ovarian torsion and should be operated on."
},
{
"kind": "cut",
"text": [
"Ultrasound O-RADS had 100% sensitivity and negative predictive value in children.",
"O-RADS siêu âm có độ nhạy và giá trị dự báo âm 100% ở trẻ em."
],
"ref": "41697338",
"quote": "Diagnostic performance of US O-RADS demonstrated high sensitivity and NPV (100% for all three reviewers)."
},
{
"kind": "next",
"text": [
"O-RADS 2 reassures, with minimal risk of malignancy in children.",
"O-RADS 2 giúp yên tâm, nguy cơ ác tính rất thấp ở trẻ em."
],
"ref": "41697338",
"quote": "Nevertheless, an O-RADS 2 classification provides meaningful reassurance, reflecting minimal malignancy risk in children."
},
{
"kind": "cut",
"text": [
"Peritoneal thickening or nodules and lesion composition predicted malignancy on MRI.",
"Dày phúc mạc hoặc nốt phúc mạc và thành phần tổn thương dự báo ác tính trên cộng hưởng từ."
],
"ref": "39939426",
"quote": "The presence of peritoneal thickening or nodules (p < 0.001), lesion composition (p < 0.001), and absence of intralesional fat (p = 0.051) were individual predictors of malignancy"
},
{
"kind": "trap",
"text": [
"Solid parts, large size and a heterogeneous appearance raise the risk of malignancy.",
"Phần đặc, kích thước lớn và không đồng nhất làm tăng nguy cơ ác tính."
],
"ref": "37508611",
"quote": "The presence of solid components, large size and heterogenous appearance on transabdominal ultrasonography, magnetic resonance imaging and computed tomography indicate an increased risk of malignancy."
}
],
"see": []
},
{
"id": "hematocolpos",
"region": "genital",
"urgent": 2,
"name": [
"Haematocolpos, imperforate hymen",
"Ứ máu âm đạo do màng trinh không thủng"
],
"also": "ứ máu tử cung; bế kinh; đau bụng chu kỳ",
"fig": "hematocolpos imperforate hymen",
"variants": [
{
"id": "typical",
"exam": "us-pelvis",
"name": [
"Typical",
"Điển hình"
],
"set": {
"uterus": [
"Vagina distended by echogenic fluid, {size} mm, in the midline behind the bladder. Uterus above it, cavity {not dilated|dilated by blood}.",
"Âm đạo giãn chứa dịch hồi âm, kích thước {size} mm, nằm đường giữa sau bàng quang. Tử cung ở phía trên, buồng tử cung {không giãn|giãn ứ máu}."
],
"fluid": [
"Bladder pushed forward. Kidneys: {no hydronephrosis|hydronephrosis}.",
"Bàng quang bị đẩy ra trước. Hai thận: {không ứ nước|ứ nước}."
]
},
"drop": [],
"end": [
[
"{Haematocolpos|Haematometrocolpos}, in keeping with an imperforate hymen. Gynaecological consultation advised.",
"{Ứ máu âm đạo|Ứ máu tử cung âm đạo}, phù hợp màng trinh không thủng. Đề nghị khám phụ khoa."
]
]
},
{
"id": "ohvira",
"exam": "us-pelvis",
"name": [
"Obstructed hemivagina with renal agenesis (OHVIRA)",
"Tắc nửa âm đạo kèm bất sản thận (OHVIRA)"
],
"set": {
"uterus": [
"Two uterine horns (uterus didelphys). The {right|left} hemivagina is distended by echogenic fluid {size} mm; the other side drains.",
"Hai sừng tử cung (tử cung đôi). Nửa âm đạo {phải|trái} giãn chứa dịch hồi âm {size} mm; bên còn lại thông."
],
"mass": [
"{Right|Left} kidney not seen in the renal fossa or pelvis.",
"Không thấy thận {phải|trái} ở hố thận hay tiểu khung."
]
},
"drop": [],
"end": [
[
"Obstructed hemivagina with ipsilateral renal agenesis (OHVIRA, Herlyn-Werner-Wunderlich). MRI to plan surgery.",
"Tắc nửa âm đạo kèm bất sản thận cùng bên (OHVIRA, Herlyn-Werner-Wunderlich). Đề nghị cộng hưởng từ để lên kế hoạch mổ."
]
]
},
{
"id": "septum",
"exam": "us-pelvis",
"name": [
"Transverse septum or vaginal atresia",
"Vách ngang âm đạo hoặc teo âm đạo"
],
"set": {
"uterus": [
"Upper vagina distended by blood {size} mm, ending {d} mm above the perineum; {cervix seen|cervix not clearly seen}. Hymen {normal|not assessed}. Uterus {normal|also distended (haematometra)}.",
"Âm đạo đoạn trên giãn chứa máu {size} mm, kết thúc cách tầng sinh môn {d} mm; {thấy cổ tử cung|không thấy rõ cổ tử cung}. Màng trinh {bình thường|chưa đánh giá}. Tử cung {bình thường|cũng căng giãn (ứ máu tử cung)}."
]
},
"drop": [],
"end": [
[
"Haematocolpos above a transverse septum or distal vaginal atresia, not an imperforate hymen. MRI advised.",
"Ứ máu âm đạo phía trên vách ngang hoặc teo đoạn xa âm đạo, không phải màng trinh không thủng. Đề nghị cộng hưởng từ."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A girl in puberty without periods, with monthly abdominal pain or difficulty passing urine.",
"Bé gái tuổi dậy thì chưa có kinh, đau bụng theo chu kỳ hoặc bí tiểu."
],
"ref": "35713674",
"quote": "The presence of hematocolpos should be suspected in premenarchal patients complaining of low abdominal pain, abdominal swelling, and urinary retention."
},
{
"kind": "epi",
"text": [
"Imperforate hymen is the most common obstructive anomaly of the female genital tract.",
"Màng trinh không thủng là bất thường gây tắc hay gặp nhất của đường sinh dục nữ."
],
"ref": "19646660",
"quote": "is the most common obstructive congenital abnormality of the female genital tract"
},
{
"kind": "ddx",
"text": [
"Transverse vaginal septum, duplicated uterus with one blocked side, ovarian cyst.",
"Vách ngang âm đạo, tử cung đôi có một bên tắc, nang buồng trứng."
]
},
{
"kind": "trap",
"text": [
"Look at both kidneys: anomalies of the uterus and kidneys often go together.",
"Khảo sát cả hai thận: dị tật tử cung và thận hay đi cùng nhau."
]
},
{
"kind": "next",
"text": [
"Surgical opening of the hymen. Do not puncture the collection.",
"Phẫu thuật mở màng trinh. Không chọc hút khối ứ máu."
]
},
{
"kind": "next",
"text": [
"With a bulging hymen and haematocolpos on ultrasound, no further imaging is needed.",
"Khi màng trinh phồng và siêu âm thấy ứ máu âm đạo, không cần chụp thêm."
],
"ref": "31135763",
"quote": "If the physical examination reveals a bulging hymen and ultrasonography reveals hematocolpos, further imaging is not required."
},
{
"kind": "next",
"text": [
"MRI is advised when vaginal or cervical atresia, an obstructed horn or a septum is suspected.",
"Nên chụp cộng hưởng từ khi nghi teo âm đạo hoặc cổ tử cung, sừng tử cung bị tắc hoặc vách âm đạo."
],
"ref": "31135763",
"quote": "However, if the diagnosis is not certain or there is a concern for a distal vaginal atresia, cervical atresia, an obstructed uterine horn, or transverse or longitudinal vaginal septum, magnetic resonance imaging is recommended."
},
{
"kind": "ddx",
"text": [
"The four main causes are imperforate hymen, distal vaginal agenesis, transverse septum and OHVIRA.",
"Bốn nguyên nhân chính là màng trinh không thủng, teo đoạn xa âm đạo, vách ngang và OHVIRA."
],
"ref": "33840015",
"quote": "Congenital urogenital anomalies causing hemato/hydrocolpos are mainly of four types: imperforate hymen, distal vaginal agenesis, transverse vaginal septum, and obstructed hemivagina and ipsilateral renal anomaly"
},
{
"kind": "epi",
"text": [
"In OHVIRA, 28 of 32 patients had ipsilateral renal agenesis.",
"Trong OHVIRA, 28/32 bệnh nhân có bất sản thận cùng bên."
],
"ref": "31821975",
"quote": "Twenty-eight had ipsilateral renal agenesis, 3 patients had normal renal anatomy and one had unilateral multicystic dysplastic kidney."
},
{
"kind": "cut",
"text": [
"The distance from haematocolpos to perineum on MRI may relate to surgical outcome.",
"Khoảng cách từ khối máu tụ âm đạo đến tầng sinh môn trên cộng hưởng từ có thể liên quan kết quả phẫu thuật."
],
"ref": "31821975",
"quote": "Distance from hematocolpos to perineum in MRI may correlate with surgical outcome."
},
{
"kind": "trap",
"text": [
"Late diagnosis risks endometriosis, tubal adhesions and infertility.",
"Chẩn đoán muộn có nguy cơ lạc nội mạc tử cung, dính vòi trứng và vô sinh."
],
"ref": "33840015",
"quote": "If early correct diagnosis and treatment cannot be performed, late complications such as tubal adhesion, pelvic endometriosis, and infertility may develop."
}
],
"see": []
},
{
"id": "hip-xr",
"region": "msk",
"urgent": 2,
"name": [
"Hip disease on radiographs",
"Bệnh khớp háng trên X-quang"
],
"also": "Perthes; trượt chỏm xương đùi; SCFE; trật khớp háng",
"fig": "slipped capital femoral epiphysis perthes radiograph",
"variants": [
{
"id": "ddh",
"exam": "xr-hip",
"name": [
"Dysplasia or dislocation",
"Loạn sản hoặc trật khớp"
],
"set": {
"femoral": [
"{side} femoral head {small|not ossified}, {displaced upwards and outwards|displaced outwards|in normal position}, IHDI grade {…|I|II|III|IV}.",
"Chỏm xương đùi {side} {nhỏ|chưa cốt hóa}, {lệch lên trên ra ngoài|lệch ra ngoài|đúng vị trí}, IHDI độ {…|I|II|III|IV}."
],
"lines": [
"Shenton line broken on the {side} side. Acetabular index {ai}° right, {ai2}° left.",
"Đường Shenton mất liên tục bên {side}. Chỉ số ổ cối phải {ai}°, trái {ai2}°."
]
},
"drop": [],
"end": [
[
"{Dysplasia|Subluxation|Dislocation} of the {side} hip. Paediatric orthopaedic consultation advised.",
"{Loạn sản|Bán trật|Trật} khớp háng {side}. Đề nghị khám chỉnh hình nhi."
]
]
},
{
"id": "perthes",
"exam": "xr-hip",
"name": [
"Perthes disease",
"Bệnh Perthes"
],
"set": {
"femoral": [
"{side} femoral head {dense|fragmented|flattened|being rebuilt}, height of the lateral part {normal|over 50 %|under 50 %}.",
"Chỏm xương đùi {side} {đặc xương|phân mảnh|dẹt|đang tái tạo}, chiều cao trụ ngoài {bình thường|trên 50 %|dưới 50 %}."
]
},
"drop": [],
"end": [
[
"Perthes disease of the {side} hip, {early|fragmentation|healing} stage, lateral pillar group {A|B|C}.",
"Bệnh Perthes khớp háng {side}, giai đoạn {sớm|phân mảnh|tái tạo}, trụ ngoài nhóm {A|B|C}."
]
]
},
{
"id": "scfe",
"exam": "xr-hip",
"name": [
"Slipped capital femoral epiphysis",
"Trượt chỏm xương đùi"
],
"set": {
"physis": [
"{side} epiphysis slipped backwards and inwards, Klein line does not cross the femoral head, widened growth plate. Slip angle {ang}°.",
"Chỏm xương đùi {side} trượt ra sau và vào trong, đường Klein không cắt chỏm, sụn tiếp hợp rộng. Góc trượt {ang}°."
],
"femoral": [
"Femoral heads in the acetabulum on both sides.",
"Chỏm xương đùi hai bên nằm trong ổ cối."
]
},
"drop": [],
"end": [
[
"Slipped capital femoral epiphysis on the {side} side, {…|mild|moderate|severe}. No weight-bearing, urgent orthopaedic consultation.",
"Trượt chỏm xương đùi {side}, mức độ {…|nhẹ|trung bình|nặng}. Không cho chịu lực, hội chẩn chỉnh hình khẩn."
]
]
},
{
"id": "scfe-frog",
"exam": "xr-hip",
"name": [
"SCFE seen only on the frog-leg view",
"Trượt chỏm chỉ thấy trên phim tư thế ếch"
],
"set": {
"lines": [
"Frontal view: Klein line {crosses the {side} epiphysis but less than on the {opp} side (difference {d} mm)|looks normal}. Frog-leg lateral view: {side} epiphysis slipped posteriorly.",
"Phim thẳng: đường Klein {cắt chỏm {side} nhưng ít hơn bên {opp} (chênh {d} mm)|có vẻ bình thường}. Phim tư thế ếch: chỏm {side} trượt ra sau."
],
"physis": [
"{side} growth plate {widened and irregular|slightly widened}. The {opp} hip is {normal|also slipped}.",
"Sụn tiếp hợp {side} {rộng, không đều|rộng nhẹ}. Khớp háng {opp} {bình thường|cũng trượt}."
]
},
"drop": [],
"end": [
[
"Mild slipped capital femoral epiphysis on the {side} side, seen on the frog-leg view{|; the {opp} side is also slipped}.",
"Trượt chỏm xương đùi nhẹ bên {side}, thấy trên phim tư thế ếch{|; bên {opp} cũng trượt}."
]
]
},
{
"id": "ai-follow",
"exam": "xr-hip",
"name": [
"Acetabular index at follow-up",
"Chỉ số ổ cối khi theo dõi"
],
"set": {
"lines": [
"Acetabular index right {ang}°, left {ang2}° at {n} months ({normal for age|over 30°, dysplastic|asymmetric}). Femoral heads ossified and centred.",
"Chỉ số ổ cối phải {ang}°, trái {ang2}° lúc {n} tháng ({bình thường theo tuổi|trên 30°, loạn sản|không đối xứng}). Chỏm xương đùi đã cốt hóa, nằm đúng tâm."
]
},
"drop": [],
"end": [
[
"{Normal acetabular development|Residual acetabular dysplasia; orthopaedic review|Asymmetric acetabular index; follow-up radiograph}.",
"{Ổ cối phát triển bình thường|Còn loạn sản ổ cối; hội chẩn chỉnh hình|Chỉ số ổ cối không đối xứng; chụp lại theo dõi}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Perthes: limping boy of 4 to 8 years. Slipped epiphysis: overweight child of 8 to 15 years, sometimes with knee pain only.",
"Perthes: bé trai 4 đến 8 tuổi đi khập khiễng. Trượt chỏm: trẻ thừa cân 8 đến 15 tuổi, đôi khi chỉ đau gối."
]
},
{
"kind": "epi",
"text": [
"Slipped epiphysis is the most common hip disorder of adolescents, 10.8 per 100,000 children.",
"Trượt chỏm là bệnh khớp háng hay gặp nhất ở vị thành niên, 10,8 trên 100.000 trẻ."
],
"ref": "28671425",
"quote": "is the most common hip disorder in adolescents, occurring in 10.8 per 100,000 children"
},
{
"kind": "trap",
"text": [
"Add a frog-leg view: an early slip hides on the frontal film. Knee pain with a normal knee: look at the hip.",
"Chụp thêm tư thế ếch: trượt sớm khó thấy trên phim thẳng. Đau gối mà gối bình thường: hãy chụp khớp háng."
]
},
{
"kind": "ddx",
"text": [
"Transient synovitis, septic arthritis, osteomyelitis, sickle cell disease, epiphyseal dysplasia.",
"Viêm màng hoạt dịch thoáng qua, viêm khớp nhiễm khuẩn, viêm xương tủy, hồng cầu hình liềm, loạn sản đầu xương."
]
},
{
"kind": "next",
"text": [
"A slipped epiphysis: stop weight-bearing at once and refer for surgical fixation.",
"Trượt chỏm: ngừng chịu lực ngay và chuyển mổ cố định."
],
"ref": "41118186",
"quote": "patients should be immediately placed into non-weight-bearing status and urgently referred to an orthopedic surgeon for surgical fixation"
},
{
"kind": "cut",
"text": [
"The classic Klein line diagnosed only 39% of slips on the frontal view; the frog lateral found all.",
"Đường Klein kinh điển chỉ chẩn đoán 39% trượt chỏm trên phim thẳng; phim tư thế ếch phát hiện tất cả."
],
"ref": "23149177",
"quote": "Of the 23 hips studied with SCFE, only 9 (39%) were able to be diagnosed on the AP radiograph using the classic definition of the Klein line."
},
{
"kind": "next",
"text": [
"Take a frontal and a frog-leg lateral view whenever SCFE is suspected.",
"Chụp phim thẳng và phim tư thế ếch bất cứ khi nào nghi trượt chỏm."
],
"ref": "23149177",
"quote": "An AP and a frog lateral pelvic radiograph should be obtained in any child when an SCFE is suspected to accurately identify the disorder and to prevent delays in diagnosis."
},
{
"kind": "cut",
"text": [
"Measuring the epiphysis lateral to Klein's line, a 2 mm side difference raised sensitivity to 79%.",
"Đo phần chỏm ngoài đường Klein, chênh lệch 2 mm giữa hai bên làm tăng độ nhạy lên 79%."
],
"ref": "19568015",
"quote": "By modifying Klein's Line such that we measure the width of epiphysis lateral to Klein's Line, we improved sensitivity to 79% if a difference of 2 mm between hips indicated a slip."
},
{
"kind": "epi",
"text": [
"14% developed a symptomatic contralateral slip.",
"14% bị trượt chỏm bên đối diện có triệu chứng."
],
"ref": "35633749",
"quote": "1762 patients (14%) developed a subsequent symptomatic contralateral slip."
},
{
"kind": "cut",
"text": [
"The lateral pillar is graded during fragmentation by radiolucency of the lateral femoral head.",
"Phân nhóm cột bên được đánh giá ở giai đoạn phân mảnh, dựa vào vùng thấu quang ở phần ngoài chỏm."
],
"ref": "1552014",
"quote": "Hips were classified during the fragmentation stage of disease into three groups based on radiolucency in the lateral pillar of the femoral head."
},
{
"kind": "epi",
"text": [
"Group A had a uniformly good outcome.",
"Nhóm A có kết cục tốt đồng đều."
],
"ref": "1552014",
"quote": "Group A had a uniformly good outcome (100% Stulberg I and II results)"
},
{
"kind": "cut",
"text": [
"An acetabular index over 30 degrees or marked asymmetry suggested occult dysplasia.",
"Chỉ số ổ cối trên 30 độ hoặc không đối xứng rõ gợi ý loạn sản tiềm ẩn."
],
"ref": "17909336",
"quote": "An absolute acetabular index value of greater than 30 degrees or gross asymmetry in acetabular index values was used as an indication of occult acetabular dysplasia."
}
],
"see": []
},
{
"id": "brain-tumour",
"region": "neuro",
"urgent": 2,
"name": [
"Brain tumour",
"U não"
],
"also": "u nguyên bào tủy; u sao bào lông; u màng não thất; u thân não; DIPG",
"fig": "medulloblastoma MRI children",
"variants": [
{
"id": "posterior",
"exam": "mr-brain",
"name": [
"Posterior fossa",
"Hố sau"
],
"set": {
"fossa": [
"Mass {size} mm in the {vermis and fourth ventricle|{side} cerebellar hemisphere|pons}, {solid|cystic with an enhancing nodule|infiltrating}, T2 {hypointense|hyperintense}.",
"Khối {size} mm ở {thùy nhộng và não thất tư|bán cầu tiểu não {side}|cầu não}, {đặc|dạng nang có nốt ngấm thuốc|thâm nhiễm}, {giảm|tăng} tín hiệu trên T2."
],
"dwi": [
"Diffusion {restricted|not restricted}, ADC {adc}.",
"{Có|Không} hạn chế khuếch tán, ADC {adc}."
],
"ventricles": [
"{Hydrocephalus|No hydrocephalus}. Tonsils {normal|displaced downwards {d} mm}.",
"{Có|Không có} não úng thủy. Hạnh nhân tiểu não {bình thường|tụt {d} mm}."
],
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"deep": [
"Basal ganglia and thalami: normal signal. Brainstem {normal|displaced by the mass|infiltrated by the mass}.",
"Nhân nền và đồi thị: tín hiệu bình thường. Thân não {bình thường|bị khối đẩy|bị khối thâm nhiễm}."
]
},
"drop": [],
"end": [
[
"Posterior fossa mass {size} mm, {medulloblastoma|pilocytic astrocytoma|ependymoma|diffuse midline glioma} most likely. MRI of the whole spine and neurosurgical consultation advised.",
"Khối hố sau {size} mm, nghĩ nhiều {u nguyên bào tủy|u sao bào lông|u màng não thất|u thần kinh đệm lan tỏa đường giữa}. Đề nghị CHT toàn bộ cột sống và hội chẩn ngoại thần kinh."
]
]
},
{
"id": "supra",
"exam": "mr-brain",
"name": [
"Supratentorial or suprasellar",
"Trên lều hoặc trên yên"
],
"set": {
"cortex": [
"Mass {size} mm in the {side} {frontal|temporal|parietal} lobe{| or suprasellar region}, {solid|cystic|mixed}, {with|without} calcification, enhancement {none|nodular|irregular}, oedema {none|mild|marked}.",
"Khối {size} mm ở thùy {trán|thái dương|đỉnh} {side}{| hoặc vùng trên yên}, {đặc|nang|hỗn hợp}, {có|không có} vôi hóa, {không ngấm thuốc|ngấm thuốc dạng nốt|ngấm thuốc không đều}, {không phù|phù nhẹ|phù nhiều}."
],
"ventricles": [
"Ventricles {not dilated|dilated}, midline {not shifted|shifted by {d} mm}.",
"Não thất {không giãn|giãn}, đường giữa {không lệch|lệch {d} mm}."
],
"dwi": [
"Diffusion of the mass {not restricted|restricted}.",
"Khối {không|có} hạn chế khuếch tán."
],
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
]
},
"drop": [],
"end": [
[
"Mass {size} mm, {low-grade glioma|high-grade glioma|craniopharyngioma|germ cell tumour} to be considered. Neurosurgical consultation advised.",
"Khối {size} mm, cần nghĩ đến {u thần kinh đệm độ thấp|u thần kinh đệm độ cao|u sọ hầu|u tế bào mầm}. Đề nghị hội chẩn ngoại thần kinh."
]
]
},
{
"id": "dipg",
"exam": "mr-brain",
"name": [
"Diffuse midline glioma of the pons",
"U thần kinh đệm đường giữa lan tỏa ở cầu não"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"fossa": [
"Expansile T2 hyperintense mass {size} mm centred in the pons, occupying {over half|about half} of its cross-section, engulfing the basilar artery; {little or no|patchy} enhancement; fourth ventricle {compressed|patent}. Cerebellum normal in signal.",
"Khối tăng tín hiệu T2 dạng phồng {size} mm trung tâm ở cầu não, chiếm {hơn một nửa|khoảng một nửa} thiết diện, bao quanh động mạch thân nền; {ít hoặc không|ngấm thuốc rải rác} ngấm thuốc; não thất IV {bị chèn|thông}. Tiểu não tín hiệu bình thường."
],
"ventricles": [
"{Hydrocephalus|No hydrocephalus}.",
"{Có giãn não thất|Không giãn não thất}."
]
},
"drop": [],
"end": [
[
"Diffuse intrinsic pontine tumour, typical of diffuse midline glioma. Spine MRI for spread; neuro-oncology review.",
"U nội tại lan tỏa cầu não, điển hình u thần kinh đệm đường giữa lan tỏa. Cộng hưởng từ cột sống tìm lan tràn; hội chẩn ung bướu thần kinh."
]
]
},
{
"id": "cranio",
"exam": "mr-brain",
"name": [
"Craniopharyngioma",
"U sọ hầu"
],
"set": {
"deep": [
"{Mainly cystic|Mixed cystic and solid} suprasellar mass {size} mm with {calcification on CT|T1 bright cyst content}, {compressing the optic chiasm|separate from the chiasm}; pituitary stalk {not seen|displaced}. Basal ganglia and thalami normal.",
"Khối trên yên {chủ yếu dạng nang|hỗn hợp nang và đặc} {size} mm, {có vôi hóa trên CLVT|dịch nang tăng tín hiệu T1}, {chèn giao thoa thị giác|tách biệt giao thoa thị giác}; cuống tuyến yên {không thấy|bị đẩy lệch}. Nhân nền và đồi thị bình thường."
],
"ventricles": [
"{Hydrocephalus from third ventricle obstruction|No hydrocephalus}.",
"{Giãn não thất do tắc não thất ba|Không giãn não thất}."
]
},
"drop": [],
"end": [
[
"Suprasellar cystic and calcified mass, craniopharyngioma most likely. Endocrine and visual assessment; neurosurgical review.",
"Khối trên yên dạng nang có vôi hóa, nghĩ nhiều u sọ hầu. Đánh giá nội tiết và thị lực; hội chẩn phẫu thuật thần kinh."
]
]
},
{
"id": "spine-staging",
"exam": "mr-spine",
"name": [
"Spine MRI for leptomeningeal spread",
"Cộng hưởng từ cột sống tìm lan tràn màng não tủy"
],
"set": {
"technique": [
"Whole spine sagittal and axial T1 after contrast{, before surgery|, at least 2 weeks after surgery}.",
"T1 sau tiêm thuốc toàn bộ cột sống, mặt cắt dọc và ngang{, trước mổ|, ít nhất 2 tuần sau mổ}."
],
"cord": [
"{No leptomeningeal enhancement|Nodular leptomeningeal enhancement along the {cord|cauda equina}, largest {size} mm}.",
"{Không ngấm thuốc màng não tủy|Ngấm thuốc dạng nốt màng não tủy dọc {tủy sống|chùm đuôi ngựa}, lớn nhất {size} mm}."
]
},
"drop": [],
"end": [
[
"{No spinal leptomeningeal spread on MRI; CSF cytology still needed|Spinal leptomeningeal metastases (M3)}.",
"{Không thấy lan tràn màng não tủy trên cộng hưởng từ; vẫn cần xét nghiệm tế bào dịch não tủy|Di căn màng não tủy cột sống (M3)}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Morning vomiting, unsteady gait, squint, head tilt, change of behaviour.",
"Nôn buổi sáng, đi loạng choạng, lé, nghiêng đầu, thay đổi tính tình."
]
},
{
"kind": "epi",
"text": [
"Medulloblastoma is the most common malignant solid tumour of childhood in this review.",
"Theo bài tổng quan này, u nguyên bào tủy là u đặc ác tính hay gặp nhất ở trẻ em."
],
"ref": "30516696",
"quote": "Medulloblastoma is the most common malignant solid tumor in childhood"
},
{
"kind": "trap",
"text": [
"Take the spine before surgery: blood after the operation imitates spread.",
"Chụp cột sống trước mổ: máu sau mổ dễ nhầm với di căn."
]
},
{
"kind": "ddx",
"text": [
"Abscess, tuberculoma, demyelination.",
"Áp xe, u lao, bệnh mất myelin."
]
},
{
"kind": "next",
"text": [
"Low ADC suggests a cellular tumour such as medulloblastoma. Refer to a paediatric neuro-oncology centre.",
"ADC thấp gợi ý u giàu tế bào như u nguyên bào tủy. Chuyển trung tâm ung bướu thần kinh nhi."
]
},
{
"kind": "cut",
"text": [
"ADC above 1.4 for pilocytic astrocytoma and below 0.9 for medulloblastoma were 100% specific.",
"ADC trên 1,4 với u sao bào lông và dưới 0,9 với u nguyên bào tủy đặc hiệu 100%."
],
"ref": "16775298",
"quote": "Our cutoff values of >1.4 x 10(3) mm(2)/s for JPA and <0.9 x 10(3) mm(2)/s for medulloblastoma were 100% specific."
},
{
"kind": "cut",
"text": [
"ADC was highest in pilocytic astrocytoma, then ependymoma, then medulloblastoma.",
"ADC cao nhất ở u sao bào lông, sau đó u màng não thất, rồi u nguyên bào tủy."
],
"ref": "16775298",
"quote": "ADC values were significantly higher in pilocytic astrocytomas (1.65 +/- 0.27) (mean +/- SD) than in ependymomas (1.10 +/- 0.11) (P = .0003) and medulloblastomas (0.66 +/- 0.15) (P < .0001)."
},
{
"kind": "epi",
"text": [
"Diffuse midline gliomas sat in the pons in 42.4% and the thalamus in 27.3%.",
"U thần kinh đệm đường giữa nằm ở cầu não 42,4% và đồi thị 27,3%."
],
"ref": "28183840",
"quote": "Of the tumors, 27.3% (n = 9) were located in the thalamus; 42.4% (n = 14), in the pons; 15% (n = 5), within the vermis/fourth ventricle; and 6% (n = 2), in the spinal cord."
},
{
"kind": "trap",
"text": [
"About a third of DIPG patients had leptomeningeal spread.",
"Khoảng một phần ba bệnh nhân DIPG có lan tràn màng não."
],
"ref": "25047029",
"quote": "Approximately 1/3 of DIPG patients had leptomeningeal spread of their tumour."
},
{
"kind": "epi",
"text": [
"Craniopharyngiomas are mostly cystic.",
"U sọ hầu phần lớn dạng nang."
],
"ref": "31699993",
"quote": "are predominantly cystic in appearance"
},
{
"kind": "cut",
"text": [
"Craniopharyngioma is a heterogeneous sellar or suprasellar tumour with frequent calcification.",
"U sọ hầu là khối vùng yên hoặc trên yên không đồng nhất, hay có vôi hóa."
],
"ref": "17825241",
"quote": "Diagnosis is made on MRI and CT scan, demonstrating a sellar or suprasellar tumor, heterogeneous, with frequent calcifications."
},
{
"kind": "next",
"text": [
"Use both CSF cytology and spine MRI to detect leptomeningeal disease in medulloblastoma.",
"Dùng cả tế bào dịch não tủy và cộng hưởng từ cột sống để phát hiện di căn màng não trong u nguyên bào tủy."
],
"ref": "10506624",
"quote": "Thus, both CSF cytology and spinal MRI should routinely be used to diagnose LMD in patients with medulloblastoma or PNET."
}
],
"see": []
},
{
"id": "mrcp",
"region": "liver",
"urgent": 2,
"name": [
"Bile ducts and pancreas on MRCP",
"Đường mật và tụy trên CHT"
],
"also": "nang ống mật chủ; kênh chung mật tụy",
"fig": "choledochal cyst MRCP children",
"variants": [
{
"id": "choledochal",
"exam": "mr-abdomen",
"name": [
"Choledochal cyst",
"Nang ống mật chủ"
],
"set": {
"ducts": [
"Common bile duct dilated {size} mm, {cystic|fusiform}, intrahepatic ducts {normal|dilated}, {no stone|stones}. Common channel {len} mm.",
"Ống mật chủ giãn {size} mm, {dạng nang|hình thoi}, đường mật trong gan {bình thường|giãn}, {không có sỏi|có sỏi}. Kênh chung mật tụy dài {len} mm."
]
},
"drop": [],
"end": [
[
"Choledochal cyst, Todani type {I|II|III|IV|V}, common channel {len} mm. Paediatric surgical consultation advised.",
"Nang ống mật chủ, Todani loại {I|II|III|IV|V}, kênh chung dài {len} mm. Đề nghị khám ngoại nhi."
]
]
},
{
"id": "liver",
"exam": "mr-abdomen",
"name": [
"Liver mass, PRETEXT",
"Khối gan, PRETEXT"
],
"set": {
"liver": [
"Mass {size} mm in segment {seg}, {n} adjoining sections free. Portal vein {free|invaded}, hepatic veins {free|invaded}.",
"Khối {size} mm ở phân thùy {seg}, còn {n} phân khu liền kề không có u. Tĩnh mạch cửa {thông|bị xâm lấn}, tĩnh mạch gan {thông|bị xâm lấn}."
]
},
"drop": [],
"end": [
[
"Liver mass {size} mm, PRETEXT {…|I|II|III|IV}, {hepatoblastoma|haemangioma|focal nodular hyperplasia} most likely.",
"Khối gan {size} mm, PRETEXT {…|I|II|III|IV}, nghĩ nhiều {u nguyên bào gan|u máu|tăng sản nốt khu trú}."
]
]
},
{
"id": "pbm",
"exam": "mr-abdomen",
"name": [
"Pancreaticobiliary maljunction",
"Hợp lưu mật tụy bất thường"
],
"set": {
"ducts": [
"Bile duct and pancreatic duct join outside the duodenal wall, common channel {len} mm (over 5 mm); common bile duct {d} mm{, not dilated|, dilated}.",
"Ống mật chủ và ống tụy hợp lưu ngoài thành tá tràng, kênh chung dài {len} mm (trên 5 mm); ống mật chủ {d} mm{, không giãn|, giãn}."
]
},
"drop": [],
"end": [
[
"Pancreaticobiliary maljunction with a long common channel{|, with a dilated bile duct}. Surgical review.",
"Hợp lưu mật tụy bất thường, kênh chung dài{|, kèm giãn ống mật chủ}. Hội chẩn ngoại khoa."
]
]
},
{
"id": "psc",
"exam": "mr-abdomen",
"name": [
"Primary sclerosing cholangitis",
"Viêm xơ đường mật nguyên phát"
],
"set": {
"ducts": [
"Multifocal short strictures and dilatations of the {intrahepatic|intra- and extrahepatic} bile ducts (beading); {no dominant stricture|dominant stricture at {level}}.",
"Nhiều đoạn hẹp ngắn xen giãn đường mật {trong gan|trong và ngoài gan} (dạng chuỗi hạt); {không có hẹp ưu thế|có hẹp ưu thế tại {level}}."
],
"liver": [
"Liver {normal in shape|with an enlarged caudate lobe and irregular surface}.",
"Gan {hình dạng bình thường|thùy đuôi to, bờ không đều}."
]
},
"drop": [],
"end": [
[
"MRCP findings of sclerosing cholangitis{|, with a dominant stricture}. Correlate with inflammatory bowel disease.",
"Hình ảnh viêm xơ đường mật trên MRCP{|, có hẹp ưu thế}. Đối chiếu bệnh viêm ruột."
]
]
},
{
"id": "secretin",
"exam": "mr-abdomen",
"name": [
"Secretin MRCP for recurrent pancreatitis",
"MRCP có secretin trong viêm tụy tái phát"
],
"set": {
"technique": [
"MRCP before and after intravenous secretin.",
"MRCP trước và sau tiêm secretin tĩnh mạch."
],
"pancreas": [
"Main pancreatic duct {d} mm, {normal|irregular with dilated side branches}; {normal ductal anatomy|pancreas divisum}; duodenal filling after secretin {normal|reduced}.",
"Ống tụy chính {d} mm, {bình thường|không đều, giãn các nhánh bên}; {giải phẫu ống tụy bình thường|tụy chia đôi}; dịch đổ vào tá tràng sau secretin {bình thường|giảm}."
]
},
"drop": [],
"end": [
[
"{Normal pancreatic ducts|Changes of chronic pancreatitis}{|; pancreas divisum}.",
"{Ống tụy bình thường|Hình ảnh viêm tụy mạn}{|; tụy chia đôi}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Jaundice, recurrent pancreatitis or a mass seen on ultrasound.",
"Vàng da, viêm tụy tái phát hoặc khối thấy trên siêu âm."
]
},
{
"kind": "trap",
"text": [
"A long common channel explains pancreatitis: measure it and write it down.",
"Kênh chung dài giải thích viêm tụy: hãy đo và ghi vào kết quả."
]
},
{
"kind": "next",
"text": [
"Types I and IV are removed because of the cancer risk.",
"Loại I và IV cần cắt bỏ vì nguy cơ ung thư."
],
"ref": "28364277",
"quote": "Type I and IV are the most common and most likely to be associated with malignancy."
},
{
"kind": "ddx",
"text": [
"Choledochal cyst against biliary atresia with a hilar cyst, duodenal duplication or pseudocyst; sclerosing cholangitis against secondary causes such as Langerhans cell histiocytosis or immune deficiency.",
"Nang ống mật chủ phân biệt với teo đường mật có nang rốn gan, nang đôi tá tràng hoặc nang giả tụy; viêm xơ đường mật phân biệt với nguyên nhân thứ phát như bệnh mô bào Langerhans hoặc suy giảm miễn dịch."
]
},
{
"kind": "cut",
"text": [
"Pancreaticobiliary maljunction was defined as a common channel over 5 mm.",
"Hợp lưu mật tụy bất thường được định nghĩa khi kênh chung dài trên 5 mm."
],
"ref": "22892909",
"quote": "PBM was defined as common channel at >5 mm."
},
{
"kind": "next",
"text": [
"MRCP should be the first choice for diagnosing maljunction in children.",
"MRCP nên là lựa chọn đầu tiên để chẩn đoán hợp lưu bất thường ở trẻ em."
],
"ref": "22892909",
"quote": "MRCP is non-invasive, gives clear views of the pancreaticobiliary junction and should be the first choice for the diagnosis of PBM in children."
},
{
"kind": "epi",
"text": [
"An abnormal junction was seen in 18.1% of children having MRCP.",
"Hợp lưu bất thường gặp ở 18,1% trẻ chụp MRCP."
],
"ref": "40518590",
"quote": "APBJ was observed in 114/631 (18.1%) children, with PD in 47 (7.4%) cases and CC in 61 (9.7%) cases, with an average length of 9 mm (range, 3 to 22 mm)."
},
{
"kind": "cut",
"text": [
"MRCP was 84% sensitive for sclerosing cholangitis in children.",
"MRCP có độ nhạy 84% với viêm xơ đường mật ở trẻ em."
],
"ref": "18584166",
"quote": "Based on this overall diagnosis, MRCP was 84% sensitive and accurate to diagnose PSC in children."
},
{
"kind": "next",
"text": [
"MRCP is the radiological modality of choice for diagnosing PSC.",
"MRCP là phương tiện hình ảnh được chọn để chẩn đoán viêm xơ đường mật."
],
"ref": "39741383",
"quote": "MR cholangiopancreatography is the radiological modality of choice for establishing the diagnosis of PSC."
},
{
"kind": "cut",
"text": [
"Secretin improved duct visualisation.",
"Secretin giúp thấy ống tụy rõ hơn."
],
"ref": "17999059",
"quote": "Secretin improved duct visualization (P<0.001)."
}
],
"see": []
}
],
"refs": {
"29335899": {
"title": "The ultrasonographic \"whirlpool sign\" in testicular torsion: valuable tool or waste of valuable time? A systematic review and meta-analysis.",
"authors": "McDowall J, Adam A, Gerber L, et al.",
"journal": "Emerg Radiol",
"year": "2018",
"doi": "10.1007/s10140-018-1579-x"
},
"33530122": {
"title": "Differential Diagnosis of Acute Scrotum in Childhood and Adolescence with High-Resolution Duplex Sonography.",
"authors": "Deeg KH",
"journal": "Ultraschall Med",
"year": "2021",
"doi": "10.1055/a-1325-1834"
},
"24059384": {
"title": "Intermittent testicular torsion in the pediatric patient: sonographic indicators of a difficult diagnosis.",
"authors": "Munden MM, Williams JL, Zhang W, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2013",
"doi": "10.2214/AJR.12.9448"
},
"26835833": {
"title": "Diagnosing Testicular Torsion before Urological Consultation and Imaging: Validation of the TWIST Score.",
"authors": "Sheth KR, Keays M, Grimsby GM, et al.",
"journal": "J Urol",
"year": "2016",
"doi": "10.1016/j.juro.2016.01.101"
},
"31357158": {
"title": "Optimal Predictor of Gonadal Viability in Testicular Torsion: Time to Treat Versus Duration of Symptoms.",
"authors": "Morin OA, Carr MG, Holcombe JM, et al.",
"journal": "J Surg Res",
"year": "2019",
"doi": "10.1016/j.jss.2019.06.033"
},
"34916342": {
"title": "Neonatal testicular torsion.",
"authors": "Kylat RI, Ahmed MN",
"journal": "Afr J Paediatr Surg",
"year": "2022",
"doi": "10.4103/ajps.AJPS_153_20"
},
"35061516": {
"title": "Canal of Nuck Abnormalities in Pediatric Female Patients.",
"authors": "Saguintaah M, Eulliot J, Bertrand M, et al.",
"journal": "Radiographics",
"year": "2022",
"doi": "10.1148/rg.210145"
},
"31004237": {
"title": "Ultrasound detection and closure of contralateral patent processus vaginalis in pediatric patients with unilateral inguinal hernia and hydrocele: a longitudinal study to prove efficacy in avoiding contralateral hernia development.",
"authors": "Yip PKF",
"journal": "Hernia",
"year": "2019",
"doi": "10.1007/s10029-019-01951-7"
},
"38001365": {
"title": "Patent processus vaginalis: role of ultrasound in pediatric population with unilateral inguinal hernia and other predictors.",
"authors": "Abdelmotaal YS, Taher H, Kaddah S, et al.",
"journal": "Pediatr Surg Int",
"year": "2023",
"doi": "10.1007/s00383-023-05576-x"
},
"17083397": {
"title": "New onset of hydroceles in boys over 1 year of age.",
"authors": "Christensen T, Cartwright PC, Devries C, et al.",
"journal": "Int J Urol",
"year": "2006",
"doi": "10.1111/j.1442-2042.2006.01583.x"
},
"24888849": {
"title": "Management of neonatal ovarian cysts and its effect on ovarian preservation.",
"authors": "Papic JC, Billmire DF, Rescorla FJ, et al.",
"journal": "J Pediatr Surg",
"year": "2014",
"doi": "10.1016/j.jpedsurg.2014.01.040"
},
"37109673": {
"title": "Managing Fetal Ovarian Cysts: Clinical Experience with a Rare Disorder.",
"authors": "Melinte-Popescu AS, Popa RF, Harabor V, et al.",
"journal": "Medicina (Kaunas)",
"year": "2023",
"doi": "10.3390/medicina59040715"
},
"41697338": {
"title": "Assessment of ultrasound ovarian-adnexal reporting & data system (O-RADS) for pediatric patients.",
"authors": "Epstein K, Dillman J, Abu Ata N, et al.",
"journal": "Pediatr Radiol",
"year": "2026",
"doi": "10.1007/s00247-026-06546-w"
},
"39939426": {
"title": "MRI of pediatric ovarian masses: validation of the O-RADS framework.",
"authors": "Munari AM, Monti CB, Viglio C, et al.",
"journal": "Eur Radiol",
"year": "2025",
"doi": "10.1007/s00330-025-11444-0"
},
"37508611": {
"title": "Ovarian Masses in Children and Adolescents: A Review of the Literature with Emphasis on the Diagnostic Approach.",
"authors": "Birbas E, Kanavos T, Gkrozou F, et al.",
"journal": "Children (Basel)",
"year": "2023",
"doi": "10.3390/children10071114"
},
"31135763": {
"title": "Diagnosis and Management of Hymenal Variants: ACOG Committee Opinion, Number 780.",
"authors": "American College of Obstetricians and Gynecologists Committee on Adolescent Health Care",
"journal": "Obstet Gynecol",
"year": "2019",
"doi": "10.1097/AOG.0000000000003283"
},
"31821975": {
"title": "Diagnosis, management, and outcome of obstructed hemivagina and ipsilateral renal agenesis (OHVIRA syndrome): Is there a correlation between MRI findings and outcome?",
"authors": "Gungor Ugurlucan F, Dural O, Yasa C, et al.",
"journal": "Clin Imaging",
"year": "2020",
"doi": "10.1016/j.clinimag.2019.11.013"
},
"33840015": {
"title": "Congenital anomalies causing hemato/hydrocolpos: imaging findings, treatments, and outcomes.",
"authors": "Tanitame K, Tanitame N, Urayama S, et al.",
"journal": "Jpn J Radiol",
"year": "2021",
"doi": "10.1007/s11604-021-01115-7"
},
"1552014": {
"title": "The lateral pillar classification of Legg-Calvé-Perthes disease.",
"authors": "Herring JA, Neustadt JB, Williams JJ, et al.",
"journal": "J Pediatr Orthop",
"year": "1992",
"doi": "10.1097/01241398-199203000-00001"
},
"23149177": {
"title": "Klein line on the anteroposterior radiograph is not a sensitive diagnostic radiologic test for slipped capital femoral epiphysis.",
"authors": "Pinkowsky GJ, Hennrikus WL",
"journal": "J Pediatr",
"year": "2013",
"doi": "10.1016/j.jpeds.2012.10.007"
},
"19568015": {
"title": "A modification of Klein's Line to improve sensitivity of the anterior-posterior radiograph in slipped capital femoral epiphysis.",
"authors": "Green DW, Mogekwu N, Scher DM, et al.",
"journal": "J Pediatr Orthop",
"year": "2009",
"doi": "10.1097/BPO.0b013e3181aa20cd"
},
"35633749": {
"title": "Prophylactic fixation of the unaffected contralateral side in children with slipped capital femoral epiphysis seems favorable: A systematic review.",
"authors": "Vink SJC, van Stralen RA, Moerman S, et al.",
"journal": "World J Orthop",
"year": "2022",
"doi": "10.5312/wjo.v13.i5.515"
},
"17909336": {
"title": "What follow-up is required for children with a family history of developmental dysplasia of the hip?",
"authors": "Osarumwense D, Popple D, Kershaw IF, et al.",
"journal": "J Pediatr Orthop B",
"year": "2007",
"doi": "10.1097/BPB.0b013e3282f05944"
},
"16775298": {
"title": "Apparent diffusion coefficients for differentiation of cerebellar tumors in children.",
"authors": "Rumboldt Z, Camacho DL, Lake D, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "2006",
"doi": ""
},
"28183840": {
"title": "Imaging Characteristics of Pediatric Diffuse Midline Gliomas with Histone H3 K27M Mutation.",
"authors": "Aboian MS, Solomon DA, Felton E, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "2017",
"doi": "10.3174/ajnr.A5076"
},
"25047029": {
"title": "Histopathological spectrum of paediatric diffuse intrinsic pontine glioma: diagnostic and therapeutic implications.",
"authors": "Buczkowicz P, Bartels U, Bouffet E, et al.",
"journal": "Acta Neuropathol",
"year": "2014",
"doi": "10.1007/s00401-014-1319-6"
},
"31699993": {
"title": "Craniopharyngioma.",
"authors": "Müller HL, Merchant TE, Warmuth-Metz M, et al.",
"journal": "Nat Rev Dis Primers",
"year": "2019",
"doi": "10.1038/s41572-019-0125-9"
},
"17825241": {
"title": "[Craniopharyngiomas].",
"authors": "Van Effenterre R, Boch AL",
"journal": "Ann Endocrinol (Paris)",
"year": "2007",
"doi": "10.1016/j.ando.2007.08.001"
},
"10506624": {
"title": "Comparison of CSF cytology and spinal magnetic resonance imaging in the detection of leptomeningeal disease in pediatric medulloblastoma or primitive neuroectodermal tumor.",
"authors": "Fouladi M, Gajjar A, Boyett JM, et al.",
"journal": "J Clin Oncol",
"year": "1999",
"doi": "10.1200/JCO.1999.17.10.3234"
},
"17999059": {
"title": "MR cholangiopancreatography in children: feasibility, safety, and initial experience.",
"authors": "Delaney L, Applegate KE, Karmazyn B, et al.",
"journal": "Pediatr Radiol",
"year": "2008",
"doi": "10.1007/s00247-007-0644-5"
},
"40518590": {
"title": "Abnormal Pancreaticobiliary Junction in Children: Frequency on Magnetic Resonance Cholangiopancreatography and Associated Pancreaticobiliary Diseases.",
"authors": "Saeedi KA, Chavhan GB, Gonska T, et al.",
"journal": "Invest Radiol",
"year": "2026",
"doi": "10.1097/RLI.0000000000001217"
},
"22892909": {
"title": "Imaging findings in 75 pediatric patients with pancreaticobiliary maljunction: a retrospective case study.",
"authors": "Guo WL, Huang SG, Wang J, et al.",
"journal": "Pediatr Surg Int",
"year": "2012",
"doi": "10.1007/s00383-012-3159-6"
},
"18584166": {
"title": "Primary sclerosing cholangitis in children: utility of magnetic resonance cholangiopancreatography.",
"authors": "Chavhan GB, Roberts E, Moineddin R, et al.",
"journal": "Pediatr Radiol",
"year": "2008",
"doi": "10.1007/s00247-008-0918-6"
},
"39741383": {
"title": "Primary sclerosing cholangitis in children with inflammatory bowel disease: An ESPGHAN position paper from the Hepatology Committee and the IBD Porto group.",
"authors": "van Rheenen PF, Kolho KL, Russell RK, et al.",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2025",
"doi": "10.1002/jpn3.12378"
}
}
});
