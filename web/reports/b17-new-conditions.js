// Report templates, batch 17: more conditions that had no template, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 17,
"prepared": "2026-12-27",
"exams": [],
"labels": {},
"conditions": [
{
"id": "apophysitis",
"region": "msk",
"urgent": 1,
"name": [
"Apophysitis and overuse injuries",
"Viêm điểm cốt hóa và chấn thương do quá tải"
],
"also": "bệnh Osgood-Schlatter; viêm lồi củ chày; bệnh Sever; viêm điểm cốt hóa xương gót; khuỷu tay Little League; vai Little League; chấn thương quá tải ở trẻ chơi thể thao",
"fig": "Osgood-Schlatter apophysitis adolescent imaging",
"variants": [
{
"id": "osgood",
"exam": "xr-bone",
"name": [
"Osgood-Schlatter disease",
"Bệnh Osgood-Schlatter"
],
"set": {
"bone": [
"{side} knee, lateral view: tibial tubercle {fragmented, with separate ossicles|prominent and irregular}; patellar tendon thickened with soft tissue swelling in front of the tubercle.",
"Gối {side}, phim nghiêng: lồi củ chày {phân mảnh, có các mảnh xương rời|nhô và không đều}; gân bánh chè dày, phù mô mềm trước lồi củ."
],
"soft": [
"Infrapatellar fat pad {indistinct at its lower edge|normal}.",
"Thể mỡ dưới bánh chè {mờ bờ dưới|bình thường}."
]
},
"drop": [],
"end": [
[
"Appearances of Osgood-Schlatter disease, a traction apophysitis of the tibial tubercle. Managed without surgery in most children.",
"Hình ảnh bệnh Osgood-Schlatter, viêm điểm cốt hóa do lực kéo ở lồi củ chày. Phần lớn trẻ điều trị không phẫu thuật."
]
]
},
{
"id": "sever",
"exam": "xr-bone",
"name": [
"Heel pain (Sever disease)",
"Đau gót (bệnh Sever)"
],
"set": {
"bone": [
"{side} calcaneus, lateral view: calcaneal apophysis {dense and fragmented, within the normal range for age|normal}; no fracture, no bone lesion.",
"Xương gót {side}, phim nghiêng: điểm cốt hóa xương gót {đặc và phân mảnh, trong giới hạn bình thường theo tuổi|bình thường}; không gãy xương, không có tổn thương xương."
]
},
"drop": [],
"end": [
[
"No bone lesion to explain the heel pain; the findings fit calcaneal apophysitis (Sever disease), which is a clinical diagnosis.",
"Không có tổn thương xương giải thích đau gót; hình ảnh phù hợp viêm điểm cốt hóa xương gót (bệnh Sever), là chẩn đoán lâm sàng."
]
]
},
{
"id": "elbow",
"exam": "mr-msk",
"name": [
"Little League elbow or shoulder",
"Khuỷu tay hoặc vai Little League"
],
"set": {
"physis": [
"{Widening and high signal of the medial epicondyle apophysis, with oedema in the adjacent bone|Widening and irregularity of the proximal humeral growth plate, with oedema on both sides}.",
"{Giãn rộng và tăng tín hiệu điểm cốt hóa mỏm trên lồi cầu trong, kèm phù xương kế cận|Giãn rộng và không đều sụn tăng trưởng đầu trên xương cánh tay, kèm phù hai bên}."
],
"soft": [
"Ulnar collateral ligament {intact|thickened with high signal}; no displaced fragment.",
"Dây chằng bên trụ {nguyên vẹn|dày, tăng tín hiệu}; không có mảnh xương di lệch."
]
},
"drop": [],
"end": [
[
"{Medial epicondyle apophysitis (Little League elbow)|Proximal humeral physeal stress injury (Little League shoulder)}. Rest from throwing.",
"{Viêm điểm cốt hóa mỏm trên lồi cầu trong (khuỷu tay Little League)|Tổn thương gắng sức sụn tăng trưởng đầu trên xương cánh tay (vai Little League)}. Nghỉ ném bóng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A sporty child or adolescent with pain at a tendon attachment that is worse with activity: below the knee, at the heel, at the inner elbow in throwers, or in the shoulder.",
"Trẻ em hoặc thiếu niên chơi thể thao đau tại chỗ bám gân, tăng khi vận động: dưới gối, ở gót, mặt trong khuỷu ở trẻ ném bóng, hoặc ở vai."
]
},
{
"kind": "epi",
"text": [
"Osgood-Schlatter disease is a common cause of anterior knee pain from traction apophysitis of the tibial tubercle.",
"Bệnh Osgood-Schlatter là nguyên nhân thường gặp gây đau trước gối do viêm điểm cốt hóa lồi củ chày vì lực kéo."
],
"ref": "31714260",
"quote": "Osgood-Schlatter disease (OSD) is one of the most common causes for anterior knee pain in children and adolescents resulting from a traction apophysitis of the tibial tubercle."
},
{
"kind": "next",
"text": [
"Conservative treatment works in over 90%.",
"Điều trị bảo tồn hiệu quả ở hơn 90%."
],
"ref": "31714260",
"quote": "Conservative management remains successful in over 90% of patients."
},
{
"kind": "trap",
"text": [
"About 5% of heel radiographs showed another lesion, so a lateral view is worth taking.",
"Khoảng 5% phim xương gót phát hiện tổn thương khác, nên chụp phim nghiêng là có ích."
],
"ref": "21654464",
"quote": "The rate of abnormal radiographic findings in the 96 patients was 5.1% (3.75% in the 133 feet)."
},
{
"kind": "trap",
"text": [
"Diagnosing Sever disease without a radiograph can miss a lesion needing more treatment.",
"Chẩn đoán bệnh Sever khi không chụp phim có thể bỏ sót tổn thương cần điều trị tích cực hơn."
],
"ref": "21654464",
"quote": "If a diagnosis of calcaneal apophysitis is made without obtaining radiographs, a lesion requiring more aggressive treatment could be missed."
},
{
"kind": "cut",
"text": [
"MRI showed more abnormalities than radiographs in Little League elbow.",
"Cộng hưởng từ phát hiện nhiều bất thường hơn X quang ở khuỷu tay Little League."
],
"ref": "20864859",
"quote": "MRI of Little League elbow demonstrated more abnormalities compared with radiographs."
},
{
"kind": "next",
"text": [
"The extra MRI findings did not change management.",
"Các phát hiện thêm trên cộng hưởng từ không làm thay đổi xử trí."
],
"ref": "20864859",
"quote": "The increased number of findings, however, does not change clinical management."
},
{
"kind": "epi",
"text": [
"Little League shoulder is a stress fracture of the proximal humerus and usually settles on its own.",
"Vai Little League là gãy mệt đầu trên xương cánh tay và thường tự khỏi."
],
"ref": "16570735",
"quote": "Little leaguer's shoulder, a stress fracture of the proximal humerus that presents as lateral shoulder pain, usually is self-limited."
},
{
"kind": "ddx",
"text": [
"Sinding-Larsen-Johansson syndrome, patellar tendinopathy, stress fracture, osteomyelitis, bone tumour, avulsion fracture of the apophysis.",
"Hội chứng Sinding-Larsen-Johansson, bệnh gân bánh chè, gãy mệt, viêm xương tủy, u xương, gãy bong điểm cốt hóa."
]
}
],
"see": []
},
{
"id": "hus",
"region": "urinary",
"urgent": 3,
"name": [
"Haemolytic uraemic syndrome",
"Hội chứng tan máu tăng urê máu"
],
"also": "hội chứng tan máu tăng urê máu; HUS; E. coli sinh độc tố Shiga; STEC; suy thận cấp; tổn thương thận cấp",
"fig": "hemolytic uremic syndrome ultrasound kidneys children",
"variants": [
{
"id": "kidneys",
"exam": "us-urinary",
"name": [
"Kidneys in the acute phase",
"Thận giai đoạn cấp"
],
"set": {
"right": [
"Right kidney: length {len} mm, enlarged, cortex markedly echogenic with {preserved|reduced} corticomedullary differentiation.",
"Thận phải: dài {len} mm, to, vỏ thận tăng âm rõ, phân biệt vỏ tủy {còn|giảm}."
],
"left": [
"Left kidney: length {len2} mm, with the same appearance.",
"Thận trái: dài {len2} mm, hình ảnh tương tự."
],
"other": [
"Intrarenal arteries: resistive index {ri}, {diastolic flow absent or reversed|diastolic flow reduced}. {A little|No} free fluid. Adrenal glands unremarkable.",
"Động mạch trong thận: chỉ số trở kháng {ri}, {mất hoặc đảo ngược dòng tâm trương|giảm dòng tâm trương}. {Có ít|Không có} dịch tự do. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"Enlarged echogenic kidneys with {absent or reversed|reduced} diastolic flow, in keeping with acute kidney injury of haemolytic uraemic syndrome.",
"Hai thận to, tăng âm, {mất hoặc đảo ngược|giảm} dòng tâm trương, phù hợp tổn thương thận cấp do hội chứng tan máu tăng urê máu."
]
]
},
{
"id": "recovery",
"exam": "us-urinary",
"name": [
"Recovery",
"Giai đoạn hồi phục"
],
"set": {
"right": [
"Right kidney: length {len} mm, echogenicity {near normal|still increased}.",
"Thận phải: dài {len} mm, độ hồi âm {gần bình thường|còn tăng}."
],
"other": [
"Diastolic flow returned; resistive index {ri}. Adrenal glands unremarkable.",
"Dòng tâm trương đã trở lại; chỉ số trở kháng {ri}. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"Kidneys recovering after haemolytic uraemic syndrome{|, echogenicity still increased}; diastolic flow has returned.",
"Thận đang hồi phục sau hội chứng tan máu tăng urê máu{|, độ hồi âm còn tăng}; dòng tâm trương đã trở lại."
]
]
},
{
"id": "brain",
"exam": "mr-brain",
"name": [
"Brain MRI with neurological signs",
"Cộng hưởng từ não khi có dấu hiệu thần kinh"
],
"set": {
"deep": [
"Symmetric high T2 signal in the {basal ganglia and thalami|basal ganglia}{, with restricted diffusion|}.",
"Tăng tín hiệu T2 đối xứng ở {nhân nền và đồi thị|nhân nền}{, kèm hạn chế khuếch tán|}."
],
"white": [
"{Patchy high T2 signal with restricted diffusion in the supratentorial white matter|White matter normal}.",
"{Tăng tín hiệu T2 rải rác kèm hạn chế khuếch tán ở chất trắng trên lều|Chất trắng bình thường}."
]
},
"drop": [],
"end": [
[
"Brain involvement of haemolytic uraemic syndrome in the {basal ganglia and thalami|basal ganglia}{, and white matter|}. These lesions often reverse.",
"Tổn thương não của hội chứng tan máu tăng urê máu ở {nhân nền và đồi thị|nhân nền}{, và chất trắng|}. Các tổn thương này thường hồi phục."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A young child with bloody diarrhoea followed by pallor, low platelets and falling urine output; seizures or drowsiness raise concern for brain involvement.",
"Trẻ nhỏ tiêu chảy ra máu, sau đó xanh xao, tiểu cầu giảm và tiểu ít; co giật hoặc li bì gợi ý tổn thương não."
]
},
{
"kind": "epi",
"text": [
"Haemolytic uraemic syndrome is the commonest cause of acute kidney injury in children.",
"Hội chứng tan máu tăng urê máu là nguyên nhân thường gặp nhất của tổn thương thận cấp ở trẻ em."
],
"ref": "39507498",
"quote": "Hemolytic uremic syndrome (HUS) is the most common cause of acute kidney injury in children."
},
{
"kind": "cut",
"text": [
"Resistive index and kidney size help assess the disease and the likely need for dialysis.",
"Chỉ số trở kháng và kích thước thận giúp đánh giá bệnh và khả năng cần lọc máu."
],
"ref": "39507498",
"quote": "The US parameters of RI and total kidney size are valuable for the assessment of HUS at disease onset and during therapy, and may be helpful in the assessment of whether dialysis is required in patients with STEC-HUS."
},
{
"kind": "cut",
"text": [
"Diastolic renal artery flow was reduced or reversed in the acute phase.",
"Dòng tâm trương động mạch thận giảm hoặc đảo ngược ở giai đoạn cấp."
],
"ref": "7667621",
"quote": "In addition, the diastolic current in the A. renalis was decreased or the blood flow was reversed."
},
{
"kind": "next",
"text": [
"Return of urine output matched normalisation of the Doppler indices.",
"Tiểu trở lại tương ứng với chỉ số Doppler trở về bình thường."
],
"ref": "7667621",
"quote": "A recovery of the kidney observed as beginning diuresis coincided with a return to normal parameters in the Doppler sonographic measurement."
},
{
"kind": "cut",
"text": [
"Diffusion changes affect the white matter and cortex as well as the basal ganglia and thalami.",
"Thay đổi khuếch tán gặp ở chất trắng và vỏ não cũng như nhân nền và đồi thị."
],
"ref": "21979865",
"quote": "In D+HUS with neurological symptoms, early DWI may reveal abnormal ADC not only in the basal ganglia/thalami, but also in the white matter/cortex."
},
{
"kind": "trap",
"text": [
"Early MRI findings did not predict the course or outcome.",
"Hình ảnh cộng hưởng từ sớm không dự báo diễn tiến hay kết cục."
],
"ref": "21979865",
"quote": "Findings on early MRI seem not to predict clinical course or outcome."
},
{
"kind": "epi",
"text": [
"In survivors, follow-up MRI at 6 months was normal.",
"Ở trẻ sống sót, cộng hưởng từ theo dõi sau 6 tháng bình thường."
],
"ref": "23659643",
"quote": "In all the surviving patients (5/7), follow-up MRI after 6 months was normal, indicating reversible lesions."
},
{
"kind": "ddx",
"text": [
"Acute tubular necrosis from dehydration, acute glomerulonephritis, renal vein thrombosis, thrombotic thrombocytopenic purpura, leukaemic infiltration of the kidneys.",
"Hoại tử ống thận cấp do mất nước, viêm cầu thận cấp, huyết khối tĩnh mạch thận, ban xuất huyết giảm tiểu cầu huyết khối, thâm nhiễm thận do bệnh bạch cầu."
]
}
],
"see": []
},
{
"id": "stomach",
"region": "gi",
"urgent": 2,
"name": [
"Gastric volvulus, bezoar and outlet obstruction",
"Xoắn dạ dày, dị vật bã thức ăn và tắc nghẽn đường ra dạ dày"
],
"also": "xoắn dạ dày; xoắn trục cơ quan; xoắn trục mạc treo; dị vật bã tóc; hội chứng Rapunzel; tắc nghẽn môn vị; nôn không mật",
"fig": "gastric volvulus children upper GI",
"variants": [
{
"id": "volvulus",
"exam": "fl-ugi",
"name": [
"Gastric volvulus",
"Xoắn dạ dày"
],
"set": {
"stomach": [
"Stomach {rotated along its long axis, the greater curve lying above the lesser curve (organo-axial)|rotated around its mesentery, the antrum lying above the fundus (mesenteroaxial)}; contrast {passes slowly into the duodenum|does not pass the point of twist}.",
"Dạ dày {xoay theo trục dọc, bờ cong lớn nằm trên bờ cong nhỏ (trục cơ quan)|xoay quanh mạc treo, hang vị nằm trên đáy vị (trục mạc treo)}; thuốc {xuống tá tràng chậm|không qua được chỗ xoắn}."
],
"junction": [
"{Diaphragmatic defect or eventration on the left|Diaphragm normal}.",
"{Khiếm khuyết hoặc nhão cơ hoành bên trái|Cơ hoành bình thường}."
]
},
"drop": [],
"end": [
[
"{Organo-axial|Mesenteroaxial} gastric volvulus{|, with obstruction}. Tell the surgeon; look for a diaphragm or spleen anomaly.",
"Xoắn dạ dày {theo trục cơ quan|theo trục mạc treo}{|, có tắc nghẽn}. Báo phẫu thuật viên; tìm bất thường cơ hoành hoặc lách."
]
]
},
{
"id": "bezoar",
"exam": "us-abdomen",
"name": [
"Trichobezoar",
"Dị vật bã tóc"
],
"set": {
"bowel": [
"Large intraluminal gastric mass with a bright curved surface and dense posterior shadowing, {limited to the stomach|extending through the pylorus into the duodenum and small bowel}.",
"Khối lớn trong lòng dạ dày, mặt trước cong tăng âm, bóng lưng đậm phía sau, {khu trú trong dạ dày|lan qua môn vị vào tá tràng và ruột non}."
]
},
"drop": [],
"end": [
[
"{Gastric bezoar, most likely a trichobezoar|Bezoar extending beyond the pylorus (Rapunzel syndrome)}. Surgery usually needed.",
"{Dị vật bã trong dạ dày, nhiều khả năng bã tóc|Dị vật bã lan qua môn vị (hội chứng Rapunzel)}. Thường cần phẫu thuật."
]
]
},
{
"id": "outlet",
"exam": "fl-ugi",
"name": [
"Gastric outlet obstruction (not pyloric stenosis)",
"Tắc nghẽn đường ra dạ dày (không phải hẹp môn vị phì đại)"
],
"set": {
"stomach": [
"Stomach distended; contrast passes the pylorus {slowly through a {thin web in the antrum|narrowed, scarred pylorus}|not at all}; pyloric muscle not thickened on ultrasound.",
"Dạ dày giãn; thuốc qua môn vị {chậm qua {màng ngăn mỏng ở hang vị|môn vị hẹp, xơ hóa}|hoàn toàn không qua}; siêu âm cơ môn vị không dày."
]
},
"drop": [],
"end": [
[
"Gastric outlet obstruction from {an antral web|a scarred pylorus}{|, complete}. Endoscopy.",
"Tắc nghẽn đường ra dạ dày do {màng ngăn hang vị|môn vị xơ hóa}{|, hoàn toàn}. Nội soi."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with repeated non-bilious vomiting, upper abdominal swelling or pain, or a hard upper abdominal mass, sometimes with hair pulling or eating.",
"Trẻ nôn không mật nhiều lần, chướng hoặc đau bụng trên, hoặc sờ thấy khối cứng thượng vị, đôi khi có thói quen nhổ hoặc ăn tóc."
]
},
{
"kind": "epi",
"text": [
"Gastric volvulus is an important cause of non-bilious vomiting that needs early recognition.",
"Xoắn dạ dày là nguyên nhân quan trọng gây nôn không mật, cần nhận biết sớm."
],
"ref": "18678603",
"quote": "Gastric volvulus is an important cause of nonbilious emesis that must be recognized early to ensure a good outcome."
},
{
"kind": "trap",
"text": [
"Acute volvulus often comes with deformities of nearby organs.",
"Xoắn dạ dày cấp thường đi kèm dị dạng các cơ quan lân cận."
],
"ref": "18678603",
"quote": "Acute gastric volvulus is often associated with deformities of adjacent organs."
},
{
"kind": "next",
"text": [
"The diagnosis is made on an upper gastrointestinal study.",
"Chẩn đoán xác định bằng chụp đường tiêu hóa trên."
],
"ref": "18678603",
"quote": "Definitive diagnosis is made with upper gastrointestinal studies, and definitive therapy requires repair of associated defects and anterior fixation of the stomach to the abdominal wall."
},
{
"kind": "cut",
"text": [
"Mesenteroaxial volvulus was linked to acute presentation and ischaemia.",
"Xoắn theo trục mạc treo liên quan với biểu hiện cấp và thiếu máu."
],
"ref": "30900131",
"quote": "Mesenteroaxial GV was associated with acute presentation (P = 0.004) and the latter with ischemia (P < 0.01)."
},
{
"kind": "ddx",
"text": [
"Gastric outlet obstruction covers more than hypertrophic pyloric stenosis.",
"Tắc nghẽn đường ra dạ dày gồm nhiều bệnh ngoài hẹp môn vị phì đại."
],
"ref": "22457062",
"quote": "Gastric outlet obstruction in children encompasses a spectrum of disorders that extends beyond hypertrophic pyloric stenosis."
},
{
"kind": "epi",
"text": [
"Trichobezoars in children are far commoner in girls.",
"Dị vật bã tóc ở trẻ em gặp nhiều hơn hẳn ở bé gái."
],
"ref": "41985473",
"quote": "Thirty-four publications comprising 41 paediatric cases of trichobezoars were identified (age range: 2-17 y; female-to-male ratio: approximately 7:1)."
},
{
"kind": "cut",
"text": [
"Rapunzel syndrome is a gastric bezoar extending past the pylorus.",
"Hội chứng Rapunzel là dị vật bã dạ dày lan qua môn vị."
],
"ref": "33231405",
"quote": "Rapunzel syndrome refers to a gastric bezoar with post-pyloric extension."
},
{
"kind": "ddx",
"text": [
"Hypertrophic pyloric stenosis, hiatus hernia, duodenal obstruction or malrotation, peptic ulcer, gastric duplication cyst, foreign body.",
"Hẹp môn vị phì đại, thoát vị khe thực quản, tắc tá tràng hoặc ruột xoay bất toàn, loét dạ dày, nang đôi dạ dày, dị vật."
]
}
],
"see": []
},
{
"id": "duplication-cyst",
"region": "gi",
"urgent": 1,
"name": [
"Enteric duplication cyst",
"Nang đôi ống tiêu hóa"
],
"also": "nang đôi ống tiêu hóa; nang đôi hồi tràng; dấu hiệu thành ruột; lồng ruột do nang đôi; xuất huyết tiêu hóa; nang ổ bụng thai",
"fig": "enteric duplication cyst ultrasound children",
"variants": [
{
"id": "typical",
"exam": "us-abdomen",
"name": [
"Typical duplication cyst",
"Nang đôi điển hình"
],
"set": {
"bowel": [
"Cyst {size} × {size2} mm in the {right lower quadrant next to the terminal ileum|upper abdomen next to the stomach or duodenum}, with a layered wall: inner echogenic mucosa and outer hypoechoic muscle (gut signature){, showing peristalsis|}.",
"Nang {size} × {size2} mm ở {hố chậu phải cạnh hồi tràng cuối|bụng trên cạnh dạ dày hoặc tá tràng}, thành nhiều lớp: lớp niêm mạc trong tăng âm và lớp cơ ngoài giảm âm (dấu hiệu thành ruột){, có nhu động|}."
]
},
"drop": [],
"end": [
[
"Enteric duplication cyst {of the ileum|of the stomach or duodenum}. Surgical review.",
"Nang đôi ống tiêu hóa {ở hồi tràng|ở dạ dày hoặc tá tràng}. Hội chẩn ngoại khoa."
]
]
},
{
"id": "intussusception",
"exam": "us-abdomen",
"name": [
"Duplication cyst as a lead point",
"Nang đôi làm điểm dẫn lồng ruột"
],
"set": {
"bowel": [
"Ileocolic intussusception {d} mm across, with a cyst {size} mm at its apex showing a layered wall.",
"Lồng ruột hồi - đại tràng đường kính {d} mm, đầu khối lồng có nang {size} mm thành nhiều lớp."
]
},
"drop": [],
"end": [
[
"Intussusception with a duplication cyst as the lead point. Surgery rather than enema reduction.",
"Lồng ruột có điểm dẫn là nang đôi. Phẫu thuật thay vì tháo lồng bằng hơi hoặc nước."
]
]
},
{
"id": "complicated",
"exam": "us-abdomen",
"name": [
"Complicated cyst",
"Nang có biến chứng"
],
"set": {
"bowel": [
"Cyst {size} mm with {internal echoes and a thick hyperaemic wall (infection or bleeding)|the wall layers lost}; {dilated bowel loops proximal to it|bowel not dilated}.",
"Nang {size} mm có {hồi âm bên trong và thành dày tăng tưới máu (nhiễm trùng hoặc chảy máu)|mất các lớp thành}; {quai ruột phía trên giãn|ruột không giãn}."
],
"fluid": [
"{A little|No} free fluid.",
"{Có ít|Không có} dịch tự do."
]
},
"drop": [],
"end": [
[
"Complicated abdominal cyst, likely a duplication cyst with {infection or bleeding|loss of wall layers}{, causing obstruction|}.",
"Nang ổ bụng có biến chứng, nhiều khả năng nang đôi kèm {nhiễm trùng hoặc chảy máu|mất các lớp thành}{, gây tắc ruột|}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A cyst seen on fetal ultrasound, or a young child with an abdominal mass, vomiting, intussusception or bleeding from the bowel.",
"Nang phát hiện trên siêu âm thai, hoặc trẻ nhỏ có khối ổ bụng, nôn, lồng ruột hoặc xuất huyết tiêu hóa."
]
},
{
"kind": "epi",
"text": [
"Diagnosis is often antenatal, and most cysts lie in the distal ileum.",
"Chẩn đoán thường trước sinh, và phần lớn nang nằm ở hồi tràng đoạn xa."
],
"ref": "30311079",
"quote": "More frequently, diagnosis is antenatal, with most EDCs occurring in the distal ileum."
},
{
"kind": "next",
"text": [
"Ultrasound is the method of choice for diagnosis.",
"Siêu âm là phương pháp chọn lựa để chẩn đoán."
],
"ref": "30311079",
"quote": "Ultrasonography is the method of choice for diagnosis of EDCs."
},
{
"kind": "trap",
"text": [
"Complicated cysts can look atypical.",
"Nang có biến chứng có thể có hình ảnh không điển hình."
],
"ref": "30311079",
"quote": "Complicated EDCs can show atypical imaging findings."
},
{
"kind": "cut",
"text": [
"Ultrasound shows a three-layered image of cyst, common wall and outer bowel wall.",
"Siêu âm cho hình ảnh ba lớp gồm nang, thành chung và thành ruột ngoài."
],
"ref": "15335117",
"quote": "Ultrasonography is helpful in diagnosing a duplication, as it will identify a three-layered image representing the duplication cyst, common wall, and outer bowel wall."
},
{
"kind": "cut",
"text": [
"Complications include volvulus, intussusception, bleeding, infection and perforation.",
"Biến chứng gồm xoắn ruột, lồng ruột, chảy máu, nhiễm trùng và thủng."
],
"ref": "27298642",
"quote": "It is usually asymptomatic and complications are rare but they may include obstruction by volvulus or intussusception, bleeding, infection, and perforation."
},
{
"kind": "trap",
"text": [
"Ultrasound missed the diagnosis in some children with bleeding; a pertechnetate scan helps.",
"Siêu âm bỏ sót chẩn đoán ở một số trẻ xuất huyết; xạ hình pertechnetate giúp ích."
],
"ref": "24715677",
"quote": "Ultrasonography and barium meal follow-through missed the diagnosis in six and three cases, respectively."
},
{
"kind": "next",
"text": [
"Consider a duplication cyst in any child with lower gastrointestinal bleeding.",
"Cần nghĩ đến nang đôi ở mọi trẻ xuất huyết tiêu hóa dưới."
],
"ref": "24715677",
"quote": "Enteric duplication cyst should always be considered in children presenting with occult or overt lower gastrointestinal hemorrhage, and Tc(99m) pertechnetate scan should be done prior to invasive tests like balloon enteroscopy."
},
{
"kind": "ddx",
"text": [
"Mesenteric or omental lymphatic malformation, ovarian cyst, choledochal cyst, Meckel diverticulum, pancreatic pseudocyst.",
"Dị dạng bạch huyết mạc treo hoặc mạc nối, nang buồng trứng, nang ống mật chủ, túi thừa Meckel, nang giả tụy."
]
}
],
"see": []
},
{
"id": "omental-infarction",
"region": "gi",
"urgent": 1,
"name": [
"Appendicitis mimics: omental infarction, epiploic appendagitis, mesenteric adenitis",
"Bệnh giống viêm ruột thừa: nhồi máu mạc nối, viêm túi thừa mạc nối, viêm hạch mạc treo"
],
"also": "nhồi máu mạc nối; viêm túi thừa mỡ đại tràng; viêm hạch mạc treo; đau hố chậu phải; giống viêm ruột thừa",
"fig": "omental infarction children ultrasound appendicitis mimic",
"variants": [
{
"id": "omental",
"exam": "us-abdomen",
"name": [
"Omental infarction",
"Nhồi máu mạc nối"
],
"set": {
"bowel": [
"Non-compressible echogenic mass of omental fat {size} × {size2} mm under the {right|left} abdominal wall at the point of tenderness, {without|with little} internal flow; appendix seen and normal. Bowel loops normal.",
"Khối mỡ mạc nối tăng âm, không đè xẹp, {size} × {size2} mm dưới thành bụng {phải|trái} tại điểm đau, {không có|có ít} tưới máu bên trong; ruột thừa thấy rõ, bình thường. Các quai ruột bình thường."
]
},
"drop": [],
"end": [
[
"Omental infarction; normal appendix. Usually managed without surgery.",
"Nhồi máu mạc nối; ruột thừa bình thường. Thường điều trị không phẫu thuật."
]
]
},
{
"id": "epiploic",
"exam": "ct-abdomen",
"name": [
"Epiploic appendagitis",
"Viêm túi thừa mỡ đại tràng"
],
"set": {
"bowel": [
"Oval fat-density lesion {d} mm with a thin enhancing rim and surrounding fat stranding next to the {descending|sigmoid|ascending} colon; appendix normal.",
"Tổn thương tỉ trọng mỡ hình bầu dục {d} mm, viền mỏng ngấm thuốc, thâm nhiễm mỡ xung quanh, cạnh đại tràng {xuống|sigma|lên}; ruột thừa bình thường."
]
},
"drop": [],
"end": [
[
"Epiploic appendagitis of the {descending|sigmoid|ascending} colon. Self-limiting.",
"Viêm túi thừa mỡ đại tràng {xuống|sigma|lên}. Bệnh tự giới hạn."
]
]
},
{
"id": "adenitis",
"exam": "us-abdomen",
"name": [
"Mesenteric lymphadenitis",
"Viêm hạch mạc treo"
],
"set": {
"nodes": [
"{n} enlarged mesenteric lymph nodes in the right lower quadrant, largest short axis {d} mm{, with mild ileal wall thickening|}.",
"{n} hạch mạc treo to ở hố chậu phải, đường kính trục ngắn lớn nhất {d} mm{, kèm dày nhẹ thành hồi tràng|}."
],
"appendix": [
"Appendix seen, compressible, diameter {d2} mm, no surrounding fat change.",
"Ruột thừa thấy rõ, đè xẹp được, đường kính {d2} mm, không thâm nhiễm mỡ xung quanh."
]
},
"drop": [],
"end": [
[
"Mesenteric lymphadenitis{, with mild ileitis|}; normal appendix.",
"Viêm hạch mạc treo{, kèm viêm nhẹ hồi tràng|}; ruột thừa bình thường."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with right or left lower abdominal pain and tenderness who is thought to have appendicitis, often with little fever; overweight children for omental infarction.",
"Trẻ đau và ấn đau bụng dưới phải hoặc trái, nghi viêm ruột thừa, thường ít sốt; trẻ thừa cân với nhồi máu mạc nối."
]
},
{
"kind": "epi",
"text": [
"Omental infarction accounted for 7% of children with suspected appendicitis.",
"Nhồi máu mạc nối chiếm 7% trẻ nghi viêm ruột thừa."
],
"ref": "33170567",
"quote": "Omental infarction is an underestimated cause of abdominal pain in children accounting for 7% of patients with suspected appendicitis."
},
{
"kind": "cut",
"text": [
"Ultrasound showed an echogenic mass in every child with omental infarction.",
"Siêu âm thấy khối tăng âm ở mọi trẻ nhồi máu mạc nối."
],
"ref": "33170567",
"quote": "Ultrasonography depicted an echogenic mass consistent with OI in all children."
},
{
"kind": "trap",
"text": [
"Ultrasound found 64% and CT 90% of omental infarctions.",
"Siêu âm phát hiện 64% và CLVT phát hiện 90% trường hợp nhồi máu mạc nối."
],
"ref": "19540514",
"quote": "The sensitivity of abdominal ultrasound (US) to detect omental infarction at our institution was 64%, and the sensitivity of abdominal computed tomography was 90%."
},
{
"kind": "next",
"text": [
"Recognising it early on ultrasound avoids needless surgery.",
"Nhận biết sớm trên siêu âm giúp tránh phẫu thuật không cần thiết."
],
"ref": "19540514",
"quote": "Early identification of omental infarction by abdominal US appears to prevent unjustified surgical procedures and reduce the length of hospital stay."
},
{
"kind": "cut",
"text": [
"Mesenteric adenitis means 3 or more nodes of 8 mm or more short axis with no other cause.",
"Viêm hạch mạc treo là có từ 3 hạch trở lên, trục ngắn từ 8 mm, không có nguyên nhân khác."
],
"ref": "28261620",
"quote": "Ultrasonography, the mainstay of diagnosis, discloses 3 or more mesenteric lymph nodes with a short-axis diameter of 8 mm or more without any identifiable underlying inflammatory process."
},
{
"kind": "trap",
"text": [
"Node size did not differ from appendicitis, so enlarged nodes alone are non-specific.",
"Kích thước hạch không khác biệt so với viêm ruột thừa, nên hạch to đơn thuần không đặc hiệu."
],
"ref": "27987102",
"quote": "Moreover, the absence of any difference with regard to the lymph nodes size might suggest that lymph nodes enlargement is a non-specific finding."
},
{
"kind": "next",
"text": [
"Imaging separates these conditions from appendicitis so most can be treated without surgery.",
"Chẩn đoán hình ảnh giúp phân biệt các bệnh này với viêm ruột thừa để phần lớn được điều trị không phẫu thuật."
],
"ref": "33562670",
"quote": "Radiological evaluation is necessary to establish a specific diagnosis and to differentiate appendicitis from these conditions as they can be often managed conservatively without surgical intervention."
},
{
"kind": "ddx",
"text": [
"Appendicitis (always look for the appendix), Meckel diverticulitis, terminal ileitis from Crohn disease or Yersinia, ovarian torsion, intussusception.",
"Viêm ruột thừa (luôn tìm ruột thừa), viêm túi thừa Meckel, viêm hồi tràng cuối do Crohn hoặc Yersinia, xoắn buồng trứng, lồng ruột."
]
}
],
"see": []
},
{
"id": "pituitary",
"region": "neuro",
"urgent": 1,
"name": [
"Pituitary and stalk in children",
"Tuyến yên và cuống tuyến yên ở trẻ em"
],
"also": "hội chứng gián đoạn cuống tuyến yên; thùy sau tuyến yên lạc chỗ; thiếu hormone tăng trưởng; dày cuống tuyến yên; đái tháo nhạt trung ương; u tuyến yên; nang khe Rathke",
"fig": "pituitary stalk interruption children MRI",
"variants": [
{
"id": "psis",
"exam": "mr-brain",
"name": [
"Pituitary stalk interruption",
"Gián đoạn cuống tuyến yên"
],
"set": {
"technique": [
"Thin sagittal and coronal T1 and T2 through the sella{, without contrast|, before and after contrast}.",
"Chuỗi T1 và T2 lát mỏng mặt cắt dọc và đứng ngang qua hố yên{, không tiêm thuốc|, trước và sau tiêm thuốc}."
],
"deep": [
"Basal ganglia and thalami normal. Anterior pituitary small, height {d} mm; stalk {thin|interrupted|not seen}; posterior pituitary bright spot ectopic at the {median eminence|proximal stalk}.",
"Nhân nền và đồi thị bình thường. Thùy trước tuyến yên nhỏ, chiều cao {d} mm; cuống {mảnh|gián đoạn|không thấy}; điểm sáng thùy sau tuyến yên lạc chỗ ở {lồi giữa|đoạn gần cuống}."
]
},
"drop": [],
"end": [
[
"Pituitary stalk interruption syndrome: small anterior pituitary, {thin|interrupted|absent} stalk and ectopic posterior pituitary. Test all pituitary hormones.",
"Hội chứng gián đoạn cuống tuyến yên: thùy trước nhỏ, cuống {mảnh|gián đoạn|không có} và thùy sau lạc chỗ. Xét nghiệm toàn bộ hormone tuyến yên."
]
]
},
{
"id": "stalk",
"exam": "mr-brain",
"name": [
"Thickened stalk with diabetes insipidus",
"Dày cuống tuyến yên kèm đái tháo nhạt"
],
"set": {
"technique": [
"Thin sagittal and coronal T1 and T2 through the sella, before and after contrast.",
"Chuỗi T1 và T2 lát mỏng mặt cắt dọc và đứng ngang qua hố yên, trước và sau tiêm thuốc."
],
"deep": [
"Basal ganglia and thalami normal. Pituitary stalk thickened to {d} mm, enhancing; posterior pituitary bright spot absent{; mass in the pineal region|; no pineal mass}.",
"Nhân nền và đồi thị bình thường. Cuống tuyến yên dày {d} mm, ngấm thuốc; mất điểm sáng thùy sau tuyến yên{; có khối vùng tuyến tùng|; không có khối tuyến tùng}."
]
},
"drop": [],
"end": [
[
"Thickened pituitary stalk with loss of the posterior bright spot{, with a pineal mass, suspicious for bifocal germinoma|}. Germinoma or Langerhans cell histiocytosis are the main causes; tumour markers and repeat MRI every 3 to 6 months.",
"Dày cuống tuyến yên, mất điểm sáng thùy sau{, kèm khối tuyến tùng, nghi u mầm hai ổ|}. Nguyên nhân chính là u mầm hoặc bệnh mô bào Langerhans; xét nghiệm chất chỉ điểm u và chụp lại cộng hưởng từ mỗi 3 đến 6 tháng."
]
]
},
{
"id": "adenoma",
"exam": "mr-brain",
"name": [
"Pituitary adenoma or Rathke cleft cyst",
"U tuyến yên hoặc nang khe Rathke"
],
"set": {
"technique": [
"Thin coronal T1 before and dynamic after contrast, sagittal T1 and T2 through the sella.",
"Chuỗi T1 lát mỏng mặt cắt đứng ngang trước tiêm và động học sau tiêm, T1 và T2 mặt cắt dọc qua hố yên."
],
"deep": [
"Basal ganglia and thalami normal. {Hypoenhancing lesion {size} mm in the {right|left} side of the anterior pituitary on dynamic images|Non-enhancing cyst {size} mm between the anterior and posterior lobes, bright on T1}; {optic chiasm free|optic chiasm elevated}.",
"Nhân nền và đồi thị bình thường. {Tổn thương ngấm thuốc kém {size} mm ở nửa {phải|trái} thùy trước trên ảnh động học|Nang không ngấm thuốc {size} mm giữa thùy trước và thùy sau, tăng tín hiệu T1}; {giao thoa thị không bị chèn|giao thoa thị bị đẩy lên}."
]
},
"drop": [],
"end": [
[
"{Pituitary microadenoma|Rathke cleft cyst}{|, compressing the chiasm}. Match with hormone results.",
"{Vi u tuyến yên|Nang khe Rathke}{|, chèn ép giao thoa thị}. Đối chiếu kết quả hormone."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with short stature and low growth hormone, early or late puberty, thirst and large urine volumes, headache or visual loss, or Cushing features.",
"Trẻ thấp, hormone tăng trưởng thấp, dậy thì sớm hoặc muộn, khát và tiểu nhiều, đau đầu hoặc giảm thị lực, hoặc có biểu hiện Cushing."
]
},
{
"kind": "cut",
"text": [
"Stalk interruption syndrome shows a thin, interrupted or absent stalk on MRI.",
"Hội chứng gián đoạn cuống tuyến yên có cuống mảnh, gián đoạn hoặc không thấy trên cộng hưởng từ."
],
"ref": "34238482",
"quote": "Pituitary stalk interruption syndrome (PSIS) is a distinct developmental defect of the pituitary gland identified by magnetic resonance imaging and characterized by a thin, interrupted, attenuated or absent pituitary stalk"
},
{
"kind": "epi",
"text": [
"Most children are referred later in childhood for poor growth.",
"Phần lớn trẻ được chuyển đến muộn ở tuổi thiếu nhi vì chậm lớn."
],
"ref": "34238482",
"quote": "Nevertheless, most patients are referred later in childhood for growth retardation."
},
{
"kind": "epi",
"text": [
"Germinoma caused most cases of stalk thickening in children.",
"U mầm là nguyên nhân của phần lớn trường hợp dày cuống tuyến yên ở trẻ em."
],
"ref": "35669693",
"quote": "The majority of the patients were diagnosed with germinoma (seventeen patients - 73.9%, one of them with teratoma and germinoma)."
},
{
"kind": "next",
"text": [
"Suspect germinoma in every child with a thick stalk, above all with diabetes insipidus.",
"Nghi ngờ u mầm ở mọi trẻ dày cuống tuyến yên, nhất là khi có đái tháo nhạt."
],
"ref": "35669693",
"quote": "Germinoma should be suspected in all children with PST, especially with CDI, even when neurological and ophthalmological symptoms are absent."
},
{
"kind": "next",
"text": [
"Repeat imaging every 3 to 6 months in the first years.",
"Chụp lại mỗi 3 đến 6 tháng trong những năm đầu."
],
"ref": "10971107",
"quote": "Although germinoma should always be considered during the first 3 years of follow-up in patients presenting isolated DI with PST by repeated investigations every 3-6 months"
},
{
"kind": "epi",
"text": [
"Pituitary adenoma is rare in children; ACTH- and prolactin-secreting tumours are commonest.",
"U tuyến yên hiếm gặp ở trẻ em; u tiết ACTH và prolactin thường gặp nhất."
],
"ref": "29404245",
"quote": "Adrenocorticotropic hormone (ACTH)-secreting tumors were most prevalent (43%), followed by prolactin (PRL)-secreting (37%), growth hormone (GH)-secreting (12%), and nonsecreting (7%)."
},
{
"kind": "cut",
"text": [
"Endocrine problems occurred in a quarter of children with Rathke cleft cysts.",
"Rối loạn nội tiết gặp ở một phần tư trẻ có nang khe Rathke."
],
"ref": "40388897",
"quote": "During follow-up, endocrine disorders were diagnosed in all patients with CP (13/13; 100%), in 5 out of 20 patients with RCC (25%), and in none of the patients with ES."
},
{
"kind": "ddx",
"text": [
"Normal pubertal enlargement of the pituitary, craniopharyngioma, hypothalamic hamartoma, lymphocytic hypophysitis, empty sella.",
"Tuyến yên to sinh lý tuổi dậy thì, u sọ hầu, hamartoma vùng dưới đồi, viêm tuyến yên lympho bào, hố yên rỗng."
]
}
],
"see": []
},
{
"id": "urachus",
"region": "urinary",
"urgent": 1,
"name": [
"Urachal remnants",
"Di tích ống niệu rốn"
],
"also": "ống niệu rốn; nang niệu rốn; xoang niệu rốn; túi thừa niệu rốn; còn ống niệu rốn; rốn chảy dịch; nhiễm trùng rốn",
"fig": "urachal remnant ultrasound children",
"variants": [
{
"id": "cyst",
"exam": "us-urinary",
"name": [
"Urachal cyst",
"Nang niệu rốn"
],
"set": {
"bladder": [
"Bladder normal. {Anechoic|Complex, thick-walled} cyst {size} × {size2} mm in the midline between the umbilicus and the bladder dome{|, with surrounding inflammation}.",
"Bàng quang bình thường. Nang {trống âm|hỗn hợp, thành dày} {size} × {size2} mm ở đường giữa, giữa rốn và đỉnh bàng quang{|, kèm viêm xung quanh}."
]
},
"drop": [],
"end": [
[
"{Urachal cyst|Infected urachal cyst}.",
"{Nang niệu rốn|Nang niệu rốn nhiễm trùng}."
]
]
},
{
"id": "patent",
"exam": "us-urinary",
"name": [
"Patent urachus or sinus",
"Còn ống niệu rốn hoặc xoang niệu rốn"
],
"set": {
"bladder": [
"{Tubular tract from the bladder dome to the umbilicus (patent urachus)|Blind-ending tract from the umbilicus (urachal sinus)|Outpouching of the bladder dome (urachal diverticulum)}, {len} mm long.",
"{Đường ống từ đỉnh bàng quang đến rốn (còn ống niệu rốn)|Đường xoang tận cùng kín từ rốn (xoang niệu rốn)|Túi lồi ở đỉnh bàng quang (túi thừa niệu rốn)}, dài {len} mm."
]
},
"drop": [],
"end": [
[
"{Patent urachus|Urachal sinus|Urachal diverticulum}.",
"{Còn ống niệu rốn|Xoang niệu rốn|Túi thừa niệu rốn}."
]
]
},
{
"id": "small",
"exam": "us-urinary",
"name": [
"Small remnant in an infant",
"Di tích nhỏ ở nhũ nhi"
],
"set": {
"bladder": [
"Bladder normal. Small hypoechoic cord {len} mm long at the bladder dome, no fluid content.",
"Bàng quang bình thường. Dải giảm âm nhỏ dài {len} mm ở đỉnh bàng quang, không chứa dịch."
]
},
"drop": [],
"end": [
[
"Small urachal remnant, likely physiological at this age. No treatment if there are no symptoms.",
"Di tích ống niệu rốn nhỏ, nhiều khả năng sinh lý ở tuổi này. Không cần điều trị nếu không có triệu chứng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant with a wet or leaking umbilicus, or a child with a tender lump or redness below the umbilicus, sometimes with urinary infection.",
"Nhũ nhi rốn ướt hoặc chảy dịch, hoặc trẻ có khối đau hay đỏ dưới rốn, đôi khi kèm nhiễm trùng tiểu."
]
},
{
"kind": "epi",
"text": [
"Urachal remnants were found in about 2 in every 1000 children.",
"Di tích ống niệu rốn gặp ở khoảng 2 trên 1000 trẻ."
],
"ref": "33492442",
"quote": "The prevalence of urachal remnants in our cohort was nearly 2 in every 1000 children."
},
{
"kind": "epi",
"text": [
"The types were cyst, diverticulum, sinus, patent urachus and non-specific atretic remnant.",
"Các thể gồm nang, túi thừa, xoang, còn ống niệu rốn và di tích teo không đặc hiệu."
],
"ref": "24094971",
"quote": "We identified 103 pediatric patients with either a urachal cyst (n = 38), urachal diverticulum (n = 13), urachal sinus (n = 11), patent urachus (n = 21), or a non-specific atretic urachal remnant (n = 20)."
},
{
"kind": "cut",
"text": [
"Most remnants that were watched resolved on their own.",
"Phần lớn di tích được theo dõi tự hết."
],
"ref": "24094971",
"quote": "In fifteen (78.9%) of these patients, the URs had resolved spontaneously."
},
{
"kind": "trap",
"text": [
"A small remnant, above all at birth, may be physiological.",
"Di tích nhỏ, nhất là lúc mới sinh, có thể là sinh lý."
],
"ref": "18721938",
"quote": "A small urachal remnant, especially at birth, may be viewed as physiological."
},
{
"kind": "next",
"text": [
"Remnants under 6 months often resolve; excise those that persist or cause symptoms after 6 months.",
"Di tích dưới 6 tháng tuổi thường tự hết; cắt bỏ khi còn tồn tại hoặc gây triệu chứng sau 6 tháng."
],
"ref": "18721938",
"quote": "However, if symptoms persist or the urachal remnant fails to resolve after 6 months of age, it should be excised to prevent recurrent infections."
},
{
"kind": "next",
"text": [
"A cystogram is not needed to evaluate urachal anomalies.",
"Không cần chụp bàng quang để đánh giá bất thường niệu rốn."
],
"ref": "30867097",
"quote": "VCUGs were eliminated as a diagnostic tool for evaluating urachal anomalies."
},
{
"kind": "cut",
"text": [
"Asymptomatic remnants need no follow-up.",
"Di tích không triệu chứng không cần theo dõi."
],
"ref": "12891493",
"quote": "The patients with asymptomatic urachal remnants do not require follow-up, and urachal remnants, especially those under 1 year of age, do not require surgical resection unless the patient has multiple episodes."
},
{
"kind": "ddx",
"text": [
"Omphalomesenteric duct remnant or Meckel diverticulum, umbilical granuloma, umbilical hernia, abscess of the abdominal wall, bladder diverticulum.",
"Di tích ống rốn - mạc treo hoặc túi thừa Meckel, u hạt rốn, thoát vị rốn, áp xe thành bụng, túi thừa bàng quang."
]
}
],
"see": []
},
{
"id": "neonatal-rvt",
"region": "urinary",
"urgent": 2,
"name": [
"Neonatal renal vein thrombosis",
"Huyết khối tĩnh mạch thận sơ sinh"
],
"also": "huyết khối tĩnh mạch thận sơ sinh; thận to tăng âm; xuất huyết thượng thận; catheter tĩnh mạch rốn; tiểu máu sơ sinh",
"fig": "neonatal renal vein thrombosis ultrasound Doppler",
"variants": [
{
"id": "acute",
"exam": "us-urinary",
"name": [
"Acute phase",
"Giai đoạn cấp"
],
"set": {
"right": [
"{Right|Left} kidney enlarged, length {len} mm, with {echogenic streaks along the interlobar vessels|heterogeneous echotexture and loss of corticomedullary differentiation}.",
"Thận {phải|trái} to, dài {len} mm, có {các vệt tăng âm dọc mạch gian thùy|cấu trúc không đồng nhất, mất phân biệt vỏ tủy}."
],
"left": [
"{Opposite kidney normal|Opposite kidney also affected}.",
"{Thận bên đối diện bình thường|Thận bên đối diện cũng bị tổn thương}."
],
"other": [
"Renal vein: {no flow, with thrombus extending into the inferior vena cava|no flow}; intrarenal resistive index {ri}, higher than the other side. {Adrenal haemorrhage on the same side|Adrenal glands normal}.",
"Tĩnh mạch thận: {mất dòng chảy, huyết khối lan vào tĩnh mạch chủ dưới|mất dòng chảy}; chỉ số trở kháng trong thận {ri}, cao hơn bên đối diện. {Xuất huyết thượng thận cùng bên|Thượng thận bình thường}."
]
},
"drop": [],
"end": [
[
"{Right|Left} renal vein thrombosis{, extending into the inferior vena cava|}{, with adrenal haemorrhage|}. Tell the neonatal team at once.",
"Huyết khối tĩnh mạch thận {phải|trái}{, lan vào tĩnh mạch chủ dưới|}{, kèm xuất huyết thượng thận|}. Báo ngay nhóm sơ sinh."
]
]
},
{
"id": "followup",
"exam": "us-urinary",
"name": [
"Follow-up",
"Theo dõi"
],
"set": {
"right": [
"{Right|Left} kidney length {len} mm, {smaller than on {date}, with a thin echogenic cortex|recovering, size and echogenicity improving}.",
"Thận {phải|trái} dài {len} mm, {nhỏ hơn lần khám ngày {date}, vỏ mỏng tăng âm|đang hồi phục, kích thước và độ hồi âm cải thiện}."
],
"other": [
"Renal vein {flow restored|still occluded}{; calcification along the vein|}. Adrenal glands unremarkable.",
"Tĩnh mạch thận {đã có dòng chảy trở lại|vẫn tắc}{; vôi hóa dọc tĩnh mạch|}. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"{Atrophy of the {right|left} kidney after renal vein thrombosis|Recovering kidney after renal vein thrombosis}. Long-term follow-up of blood pressure and kidney function.",
"{Teo thận {phải|trái} sau huyết khối tĩnh mạch thận|Thận đang hồi phục sau huyết khối tĩnh mạch thận}. Theo dõi lâu dài huyết áp và chức năng thận."
]
]
},
{
"id": "prenatal",
"exam": "us-urinary",
"name": [
"Found before birth or on day one",
"Phát hiện trước sinh hoặc ngày đầu"
],
"set": {
"right": [
"{Right|Left} kidney enlarged with echogenic streaks{ and calcified thrombus in the renal vein|}, suggesting thrombosis before birth.",
"Thận {phải|trái} to, có các vệt tăng âm{ và huyết khối vôi hóa trong tĩnh mạch thận|}, gợi ý huyết khối từ trước sinh."
]
},
"drop": [],
"end": [
[
"Renal vein thrombosis that probably started before birth. Doppler follow-up of the kidney.",
"Huyết khối tĩnh mạch thận nhiều khả năng bắt đầu trước sinh. Theo dõi thận bằng Doppler."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A newborn with a flank mass, blood in the urine or low platelets, often after dehydration, sepsis, asphyxia, a diabetic mother or an umbilical venous catheter.",
"Trẻ sơ sinh có khối vùng hông, tiểu máu hoặc tiểu cầu giảm, thường sau mất nước, nhiễm khuẩn, ngạt, mẹ đái tháo đường hoặc đặt catheter tĩnh mạch rốn."
]
},
{
"kind": "epi",
"text": [
"Risk factors include dehydration, sepsis, asphyxia, maternal diabetes, polycythaemia and umbilical venous catheters.",
"Yếu tố nguy cơ gồm mất nước, nhiễm khuẩn, ngạt, mẹ đái tháo đường, đa hồng cầu và catheter tĩnh mạch rốn."
],
"ref": "9536915",
"quote": "The predisposing factors include dehydration, sepsis, birth asphyxia, maternal diabetes, polycythaemia and the presence of an indwelling umbilical venous catheter."
},
{
"kind": "cut",
"text": [
"Early thrombus shows as bright interlobar streaks.",
"Huyết khối giai đoạn sớm là các vệt tăng âm gian thùy."
],
"ref": "9536915",
"quote": "Initially, the interlobular and interlobar thrombus appears as highly echogenic streaks."
},
{
"kind": "trap",
"text": [
"Look for adrenal haemorrhage, a recognised association.",
"Tìm xuất huyết thượng thận, là tổn thương đi kèm đã biết."
],
"ref": "9536915",
"quote": "Adrenal haemorrhage is a recognized association and may be identified ultrasonically."
},
{
"kind": "epi",
"text": [
"Almost 80% present in the first month, usually the first week.",
"Gần 80% biểu hiện trong tháng đầu, thường trong tuần đầu."
],
"ref": "18404284",
"quote": "Almost 80% of all RVT present within the first month and usually within the first week of life."
},
{
"kind": "cut",
"text": [
"Compare with the other kidney: higher resistive index and absent or flat venous flow.",
"So sánh với thận bên kia: chỉ số trở kháng cao hơn và dòng tĩnh mạch mất hoặc phẳng."
],
"ref": "18404284",
"quote": "Higher resistance index and absent, steady, or less pulsatile venous flow on the affected side compared with flow in the contralateral kidney are helpful Doppler signs."
},
{
"kind": "trap",
"text": [
"The classic triad of mass, haematuria and low platelets was present in under two-thirds.",
"Tam chứng kinh điển khối, tiểu máu và tiểu cầu giảm chỉ có ở dưới hai phần ba."
],
"ref": "19595392",
"quote": "At the time of diagnosis, the triad of a palpable mass, unequivocal hematuria, and thrombocytopenia was present in only 63.63% of patients."
},
{
"kind": "next",
"text": [
"No ultrasound sign predicts outcome, so long-term follow-up is needed.",
"Không có dấu hiệu siêu âm nào dự báo kết cục, nên cần theo dõi lâu dài."
],
"ref": "18404284",
"quote": "There are no characteristic grey-scale or Doppler ultrasound prognostic features to predict outcome of neonatal RVT and long-term follow up of those children is required."
},
{
"kind": "ddx",
"text": [
"Hydronephrosis, multicystic dysplastic kidney, mesoblastic nephroma, neuroblastoma or adrenal haemorrhage alone, infantile polycystic kidney disease.",
"Ứ nước thận, thận đa nang loạn sản, u trung bì thận bẩm sinh, u nguyên bào thần kinh hoặc xuất huyết thượng thận đơn thuần, bệnh thận đa nang thể nhũ nhi."
]
}
],
"see": []
},
{
"id": "dermatomyositis",
"region": "msk",
"urgent": 1,
"name": [
"Juvenile dermatomyositis",
"Viêm da cơ thiếu niên"
],
"also": "viêm da cơ thiếu niên; viêm cơ tự miễn; phù cơ trên cộng hưởng từ; vôi hóa mô mềm; cộng hưởng từ toàn thân",
"fig": "juvenile dermatomyositis MRI",
"variants": [
{
"id": "active",
"exam": "mr-msk",
"name": [
"Active myositis",
"Viêm cơ đang hoạt động"
],
"set": {
"technique": [
"Whole-body or thigh STIR and T1 sequences, no contrast.",
"Chuỗi STIR và T1 toàn thân hoặc vùng đùi, không tiêm thuốc."
],
"soft": [
"{Patchy|Diffuse} symmetric high STIR signal in the {thigh, hip and calf|thigh} muscles{, with fascial and subcutaneous oedema|}; no fatty atrophy.",
"Tăng tín hiệu STIR đối xứng {dạng mảng|lan tỏa} ở cơ {đùi, háng và cẳng chân|đùi}{, kèm phù cân và mô dưới da|}; không teo mỡ."
]
},
"drop": [],
"end": [
[
"Active inflammatory myositis, {patchy|diffuse}, consistent with juvenile dermatomyositis{, with fascial and skin involvement|}.",
"Viêm cơ đang hoạt động, {dạng mảng|lan tỏa}, phù hợp viêm da cơ thiếu niên{, kèm tổn thương cân và da|}."
]
]
},
{
"id": "remission",
"exam": "mr-msk",
"name": [
"Follow-up",
"Theo dõi"
],
"set": {
"technique": [
"Whole-body or thigh STIR and T1 sequences, no contrast.",
"Chuỗi STIR và T1 toàn thân hoặc vùng đùi, không tiêm thuốc."
],
"soft": [
"Muscle oedema {resolved|reduced but still present in the {level}} compared with {date}; {no|some} fatty replacement.",
"Phù cơ {đã hết|giảm nhưng còn ở {level}} so với ngày {date}; {không có|có ít} thay thế mỡ."
]
},
"drop": [],
"end": [
[
"{No active myositis|Less active myositis} compared with {date}.",
"{Không còn viêm cơ hoạt động|Viêm cơ hoạt động giảm} so với ngày {date}."
]
]
},
{
"id": "calcinosis",
"exam": "xr-bone",
"name": [
"Calcinosis",
"Vôi hóa mô mềm"
],
"set": {
"soft": [
"{Sheet-like calcification along the fascial planes|Nodular calcium deposits in the subcutaneous tissue|Calcium deposits near the joints} of the {side} {level}.",
"{Vôi hóa dạng tấm dọc các lớp cân|Các nốt vôi hóa trong mô dưới da|Vôi hóa quanh khớp} vùng {level} {side}."
]
},
"drop": [],
"end": [
[
"Soft tissue calcinosis of juvenile dermatomyositis, {sheet-like|nodular|periarticular}.",
"Vôi hóa mô mềm của viêm da cơ thiếu niên, {dạng tấm|dạng nốt|quanh khớp}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with weakness of the hips and shoulders, a violet rash on the eyelids or red patches over the knuckles, and raised muscle enzymes; later, hard lumps under the skin.",
"Trẻ yếu cơ vùng háng và vai, ban tím ở mi mắt hoặc mảng đỏ trên khớp ngón tay, men cơ tăng; về sau có cục cứng dưới da."
]
},
{
"kind": "cut",
"text": [
"Whole-body MRI found inflammation in the legs and forearms that examination missed.",
"Cộng hưởng từ toàn thân phát hiện viêm ở cẳng chân và cẳng tay mà khám lâm sàng bỏ sót."
],
"ref": "23636654",
"quote": "WB-MRI revealed distal legs (26/41 patients) and forearm (19/41 patients) muscle inflammation undetected during clinical examination"
},
{
"kind": "cut",
"text": [
"Abnormal signal was mostly in the thigh, calf and hip muscles.",
"Tín hiệu bất thường chủ yếu ở cơ đùi, cẳng chân và háng."
],
"ref": "35998441",
"quote": "WBMRI revealed abnormal signal intensity and diffusion restriction, predominantly in the thigh (n = 21, 70 % children), calf (n = 18, 60 % children), and hip (n = 16, 53.3 % children) muscles."
},
{
"kind": "next",
"text": [
"Contrast added nothing to whole-body MRI.",
"Tiêm thuốc không mang lại thêm lợi ích cho cộng hưởng từ toàn thân."
],
"ref": "35998441",
"quote": "The addition of contrast to the WBMRI protocol did not provide any additional advantage."
},
{
"kind": "trap",
"text": [
"Clinical criteria alone do not tell whether the disease is active.",
"Tiêu chuẩn lâm sàng đơn thuần không đủ đánh giá bệnh còn hoạt động hay không."
],
"ref": "34796407",
"quote": "Clinical criteria alone are not sufficient to assess disease activity status."
},
{
"kind": "epi",
"text": [
"Calcinosis affects up to 75% of children with dermatomyositis.",
"Vôi hóa gặp ở tới 75% trẻ viêm da cơ."
],
"ref": "39120537",
"quote": "It is prevalent in up to 75% of patients with juvenile dermatomyositis and up to 20% in adult dermatomyositis."
},
{
"kind": "trap",
"text": [
"Delayed treatment and longer disease raise the risk of calcinosis.",
"Điều trị muộn và bệnh kéo dài làm tăng nguy cơ vôi hóa."
],
"ref": "27007612",
"quote": "Delay in diagnosis and initiation of treatment, prolonged duration of disease, the presence of joint contractures and cardiac involvement were significantly associated with increased frequency of calcinosis."
},
{
"kind": "next",
"text": [
"Whole-body MRI helps estimate inflammatory burden and monitor treatment.",
"Cộng hưởng từ toàn thân giúp ước tính gánh nặng viêm và theo dõi điều trị."
],
"ref": "23636654",
"quote": "WB-MRI provides additional information to clinical evaluation and represents a promising tool to estimate total inflammatory burden, tailor treatment and monitor its efficacy."
},
{
"kind": "ddx",
"text": [
"Viral myositis, muscular dystrophy, overlap connective tissue disease, rhabdomyolysis, pyomyositis, denervation oedema.",
"Viêm cơ do virus, loạn dưỡng cơ, bệnh mô liên kết chồng lấp, tiêu cơ vân, viêm cơ mủ, phù cơ do mất thần kinh chi phối."
]
}
],
"see": []
},
{
"id": "endocarditis",
"region": "heart",
"urgent": 3,
"name": [
"Infective endocarditis",
"Viêm nội tâm mạc nhiễm khuẩn"
],
"also": "viêm nội tâm mạc nhiễm khuẩn; sùi van tim; bệnh tim bẩm sinh; catheter tĩnh mạch trung tâm; thuyên tắc nhiễm khuẩn; áp xe vòng van",
"fig": "pediatric infective endocarditis echocardiography",
"variants": [
{
"id": "vegetation",
"exam": "echo",
"name": [
"Vegetation",
"Sùi van tim"
],
"set": {
"valves": [
"Mobile echogenic mass {size} × {size2} mm on the {mitral|aortic|tricuspid|pulmonary} valve{, with {moderate|severe} regurgitation|}.",
"Khối tăng âm di động {size} × {size2} mm trên van {hai lá|động mạch chủ|ba lá|động mạch phổi}{, kèm hở van {vừa|nặng}|}."
],
"pericardium": [
"{No pericardial effusion|Small pericardial effusion}.",
"{Không tràn dịch màng ngoài tim|Tràn dịch màng ngoài tim lượng ít}."
]
},
"drop": [],
"end": [
[
"Vegetation on the {mitral|aortic|tricuspid|pulmonary} valve{, with regurgitation|}, in keeping with infective endocarditis.",
"Sùi trên van {hai lá|động mạch chủ|ba lá|động mạch phổi}{, kèm hở van|}, phù hợp viêm nội tâm mạc nhiễm khuẩn."
]
]
},
{
"id": "line",
"exam": "echo",
"name": [
"Catheter or shunt vegetation",
"Sùi trên catheter hoặc ống nối"
],
"set": {
"atrial": [
"Echogenic mass {size} mm on the {central line tip in the right atrium|surgical shunt or conduit|ventricular septal defect patch}.",
"Khối tăng âm {size} mm trên {đầu catheter trung tâm trong nhĩ phải|ống nối hoặc ống dẫn phẫu thuật|miếng vá thông liên thất}."
]
},
"drop": [],
"end": [
[
"Infected thrombus or vegetation on the {central line tip|shunt or conduit|patch}. Blood cultures, and look for septic emboli in the lungs.",
"Huyết khối nhiễm khuẩn hoặc sùi trên {đầu catheter trung tâm|ống nối hoặc ống dẫn|miếng vá}. Cấy máu, và tìm thuyên tắc nhiễm khuẩn ở phổi."
]
]
},
{
"id": "emboli",
"exam": "mr-brain",
"name": [
"Brain emboli",
"Thuyên tắc não"
],
"set": {
"dwi": [
"{Multiple small|A single} acute infarcts with restricted diffusion in the {territory of the middle cerebral artery|cerebral and cerebellar hemispheres}{, with microbleeds|}.",
"{Nhiều ổ nhồi máu nhỏ|Một ổ nhồi máu} cấp hạn chế khuếch tán ở {vùng động mạch não giữa|bán cầu đại não và tiểu não}{, kèm vi xuất huyết|}."
],
"vessels": [
"{No mycotic aneurysm seen|Focal outpouching of a distal branch, suspicious for a mycotic aneurysm}.",
"{Không thấy phình mạch nhiễm khuẩn|Túi phình khu trú ở nhánh xa, nghi phình mạch nhiễm khuẩn}."
]
},
"drop": [],
"end": [
[
"Embolic infarcts from endocarditis{|, with a possible mycotic aneurysm}. Relevant to timing of cardiac surgery.",
"Nhồi máu não do thuyên tắc từ viêm nội tâm mạc{|, có thể kèm phình mạch nhiễm khuẩn}. Có liên quan đến thời điểm phẫu thuật tim."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with fever and a new or changed murmur, often with congenital heart disease, a central line or prosthetic material; stroke or lung abscesses may be the first sign.",
"Trẻ sốt kèm tiếng thổi mới hoặc thay đổi, thường có bệnh tim bẩm sinh, catheter trung tâm hoặc vật liệu nhân tạo; đột quỵ hoặc áp xe phổi có thể là dấu hiệu đầu tiên."
]
},
{
"kind": "epi",
"text": [
"Congenital heart disease is now the leading risk factor for endocarditis in children.",
"Bệnh tim bẩm sinh hiện là yếu tố nguy cơ hàng đầu của viêm nội tâm mạc ở trẻ em."
],
"ref": "21773669",
"quote": "Congenital heart disease (CHD) has become the leading risk factor for pediatric infective endocarditis (IE) in developed countries after the decline of rheumatic heart disease."
},
{
"kind": "epi",
"text": [
"In children with normal hearts, sepsis and central lines were the main risk factors.",
"Ở trẻ có tim bình thường, nhiễm khuẩn huyết và catheter trung tâm là yếu tố nguy cơ chính."
],
"ref": "42955845",
"quote": "Underlying sepsis (37.8%), central venous catheters (CVC) (31.2%), prematurity (15.6%) and human immunodeficiency virus (13.3%) were found to be risk factors in the group with normal hearts."
},
{
"kind": "cut",
"text": [
"Transthoracic echo was 97% sensitive in children but 70% in adult-sized patients.",
"Siêu âm tim qua thành ngực có độ nhạy 97% ở trẻ em nhưng 70% ở bệnh nhân kích thước người lớn."
],
"ref": "21817953",
"quote": "TTE was 97% sensitive in pediatric-sized subjects but 70% in adult-sized subjects (P < 0.05)."
},
{
"kind": "next",
"text": [
"Keep transoesophageal echo for children with a poor transthoracic window.",
"Dành siêu âm qua thực quản cho trẻ có cửa sổ qua thành ngực kém."
],
"ref": "12798583",
"quote": "In pediatric cases, TTE has a high degree of sensitivity for the detection of supportive evidence of endocarditis, and TEE should be reserved for patients with a poor transthoracic window."
},
{
"kind": "trap",
"text": [
"Right-sided endocarditis is commoner with congenital heart disease, so look at the right heart and lungs.",
"Viêm nội tâm mạc bên phải gặp nhiều hơn ở bệnh tim bẩm sinh, nên cần xem tim phải và phổi."
],
"ref": "21773669",
"quote": "Right-sided IE is more frequently seen in patients with CHD."
},
{
"kind": "cut",
"text": [
"CT and MRI showed brain infarcts in four of the infants.",
"CLVT và cộng hưởng từ phát hiện nhồi máu não ở bốn trẻ nhũ nhi."
],
"ref": "30604277",
"quote": "CT and MRI demonstrated significant brain infarcts in four patients."
},
{
"kind": "trap",
"text": [
"Mortality was 23.5%.",
"Tỉ lệ tử vong là 23,5%."
],
"ref": "42955845",
"quote": "The overall mortality rate was 23.5%."
},
{
"kind": "ddx",
"text": [
"Non-infective thrombus on a line, Libman-Sacks or rheumatic valve lesions, myxomatous valve, cardiac tumour, Lambl excrescence.",
"Huyết khối không nhiễm khuẩn trên catheter, tổn thương van Libman-Sacks hoặc thấp tim, van thoái hóa nhầy, u tim, sợi Lambl."
]
}
],
"see": []
}
],
"refs": {
"31714260": {
"title": "Osgood-Schlatter disease: a 2020 update of a common knee condition in children.",
"authors": "Ladenhauf HN, Seitlinger G, Green DW",
"journal": "Curr Opin Pediatr",
"year": "2020",
"doi": "10.1097/MOP.0000000000000842"
},
"21654464": {
"title": "Is radiographic evaluation necessary in children with a clinical diagnosis of calcaneal apophysitis (sever disease)?",
"authors": "Rachel JN, Williams JB, Sawyer JR, et al.",
"journal": "J Pediatr Orthop",
"year": "2011",
"doi": "10.1097/BPO.0b013e318219905c"
},
"20864859": {
"title": "Clinical and magnetic resonance imaging findings associated with Little League elbow.",
"authors": "Wei AS, Khana S, Limpisvasti O, et al.",
"journal": "J Pediatr Orthop",
"year": "2010",
"doi": "10.1097/BPO.0b013e3181edba46"
},
"16570735": {
"title": "Childhood and adolescent sports-related overuse injuries.",
"authors": "Cassas KJ, Cassettari-Wayhs A",
"journal": "Am Fam Physician",
"year": "2006",
"doi": ""
},
"39507498": {
"title": "Ultrasound analysis of different forms of hemolytic uremic syndrome in children.",
"authors": "Rink L, Finkelberg I, Kreuzer M, et al.",
"journal": "Front Pediatr",
"year": "2024",
"doi": "10.3389/fped.2024.1433812"
},
"7667621": {
"title": "[Doppler ultrasound studies of long-term follow-up of children with hemolytic-uremic syndrome].",
"authors": "Lemmer A, Bergmann K, Walch R, Endert G",
"journal": "Ultraschall Med",
"year": "1995",
"doi": "10.1055/s-2007-1003169"
},
"21979865": {
"title": "Patterns in early diffusion-weighted MRI in children with haemolytic uraemic syndrome and CNS involvement.",
"authors": "Donnerstag F, Ding X, Pape L, et al.",
"journal": "Eur Radiol",
"year": "2012",
"doi": "10.1007/s00330-011-2286-0"
},
"23659643": {
"title": "Brain magnetic resonance imaging pattern and outcome in children with haemolytic-uraemic syndrome and neurological impairment treated with eculizumab.",
"authors": "Gitiaux C, Krug P, Grevent D, et al.",
"journal": "Dev Med Child Neurol",
"year": "2013",
"doi": "10.1111/dmcn.12161"
},
"18678603": {
"title": "Gastric volvulus in infants and children.",
"authors": "Cribbs RK, Gow KW, Wulkan ML",
"journal": "Pediatrics",
"year": "2008",
"doi": "10.1542/peds.2007-3111"
},
"30900131": {
"title": "Management and outcomes of gastric volvulus in children: a systematic review.",
"authors": "da Costa KM, Saxena AK",
"journal": "World J Pediatr",
"year": "2019",
"doi": "10.1007/s12519-019-00244-4"
},
"22457062": {
"title": "Usual and unusual causes of pediatric gastric outlet obstruction.",
"authors": "Otjen JP, Iyer RS, Phillips GS, Parisi MT",
"journal": "Pediatr Radiol",
"year": "2012",
"doi": "10.1007/s00247-012-2375-5"
},
"41985473": {
"title": "Do Paediatric Patients with a Trichobezoar Benefit from a Modified Laparoscopic Approach? A Systematic Review.",
"authors": "Blaum FA, Alsweed A, Eberl W, et al.",
"journal": "Klin Padiatr",
"year": "2026",
"doi": "10.1055/a-2833-9457"
},
"33231405": {
"title": "Trichobezoar.",
"authors": "Ohnesorge S, Skari H, Zochowski K, et al.",
"journal": "Tidsskr Nor Laegeforen",
"year": "2020",
"doi": "10.4045/tidsskr.20.0472"
},
"30311079": {
"title": "Enteric duplication cysts in children: varied presentations, varied imaging findings.",
"authors": "Sanguesa Nebot C, Llorens Salvador R, Carazo Palacios E, et al.",
"journal": "Insights Imaging",
"year": "2018",
"doi": "10.1007/s13244-018-0660-z"
},
"27298642": {
"title": "Ultrasound evaluation of the enteric duplication cyst: the gut signature.",
"authors": "Di Serafino M, Mercogliano C, Vallone G",
"journal": "J Ultrasound",
"year": "2016",
"doi": "10.1007/s40477-015-0188-8"
},
"15335117": {
"title": "Clinical spectrum of alimentary tract duplication in children.",
"authors": "Kuo HC, Lee HC, Shin CH, et al.",
"journal": "Acta Paediatr Taiwan",
"year": "2004",
"doi": ""
},
"24715677": {
"title": "Enteric duplication cysts in children: a target in algorithm for evaluation of lower gastrointestinal bleeding.",
"authors": "Pandey S, Srivastava A, Lal R, et al.",
"journal": "Indian J Gastroenterol",
"year": "2014",
"doi": "10.1007/s12664-014-0445-3"
},
"33170567": {
"title": "Omental Infarction: An Underrecognized Cause of Right-Sided Acute Abdominal Pain in Children.",
"authors": "Di Nardo G, Di Serafino M, Gaglione G, et al.",
"journal": "Pediatr Emerg Care",
"year": "2021",
"doi": "10.1097/PEC.0000000000002114"
},
"19540514": {
"title": "Omental infarction in children.",
"authors": "Rimon A, Daneman A, Gerstle JT, Ratnapalan S",
"journal": "J Pediatr",
"year": "2009",
"doi": "10.1016/j.jpeds.2009.03.039"
},
"28261620": {
"title": "Acute Nonspecific Mesenteric Lymphadenitis: More Than \"No Need for Surgery\".",
"authors": "Helbling R, Conficconi E, Wyttenbach M, et al.",
"journal": "Biomed Res Int",
"year": "2017",
"doi": "10.1155/2017/9784565"
},
"27987102": {
"title": "Characteristics of mesenteric lymphadenitis in comparison with those of acute appendicitis in children.",
"authors": "Gross I, Siedner-Weintraub Y, Stibbe S, et al.",
"journal": "Eur J Pediatr",
"year": "2017",
"doi": "10.1007/s00431-016-2822-7"
},
"33562670": {
"title": "Epiploic Appendagitis and Omental Infarction as Rare Causes of Acute Abdominal Pain in Children.",
"authors": "Bianchi F, Leganes Villanueva C, Brun Lozano N, et al.",
"journal": "Pediatr Rep",
"year": "2021",
"doi": "10.3390/pediatric13010010"
},
"34238482": {
"title": "Pituitary stalk interruption syndrome.",
"authors": "Voutetakis A",
"journal": "Handb Clin Neurol",
"year": "2021",
"doi": "10.1016/B978-0-12-820683-6.00002-6"
},
"35669693": {
"title": "Pituitary Stalk Thickening: Causes and Consequences. The Children's Memorial Health Institute Experience and Literature Review.",
"authors": "Moszczynska E, Kunecka K, Baszynska-Wilk M, et al.",
"journal": "Front Endocrinol (Lausanne)",
"year": "2022",
"doi": "10.3389/fendo.2022.868558"
},
"10971107": {
"title": "Thickened pituitary stalk on magnetic resonance imaging in children with central diabetes insipidus.",
"authors": "Czernichow P, Garel C, Leger J",
"journal": "Horm Res",
"year": "2000",
"doi": "10.1159/000023536"
},
"29404245": {
"title": "Pediatric Pituitary Adenoma: Case Series, Review of the Literature, and a Skull Base Treatment Paradigm.",
"authors": "Perry A, Graffeo CS, Marcellino C, et al.",
"journal": "J Neurol Surg B Skull Base",
"year": "2018",
"doi": "10.1055/s-0038-1625984"
},
"40388897": {
"title": "Craniopharyngioma, Rathke Cleft Cyst, and Empty Sella Natural History and Endocrine Outcome in Pediatric Age: A Single Tertiary Center Experience over the 2000-2024 Period.",
"authors": "Tuli G, Munarin J",
"journal": "Neuroendocrinology",
"year": "2025",
"doi": "10.1159/000546493"
},
"24094971": {
"title": "Current diagnosis and management of urachal remnants.",
"authors": "Naiditch JA, Radhakrishnan J, Chin AC",
"journal": "J Pediatr Surg",
"year": "2013",
"doi": "10.1016/j.jpedsurg.2013.02.069"
},
"18721938": {
"title": "Management of urachal remnants in early childhood.",
"authors": "Galati V, Donovan B, Ramji F, et al.",
"journal": "J Urol",
"year": "2008",
"doi": "10.1016/j.juro.2008.03.105"
},
"30867097": {
"title": "Conservative management of urachal anomalies.",
"authors": "Dethlefs CR, Abdessalam SF, Raynor SC, et al.",
"journal": "J Pediatr Surg",
"year": "2019",
"doi": "10.1016/j.jpedsurg.2019.01.039"
},
"33492442": {
"title": "Are urachal remnants really rare in children? An observational study.",
"authors": "Keceli AM, Donmez MI",
"journal": "Eur J Pediatr",
"year": "2021",
"doi": "10.1007/s00431-021-03962-y"
},
"12891493": {
"title": "Urachal anomalies: ultrasonography and management.",
"authors": "Ueno T, Hashimoto H, Yokoyama H, et al.",
"journal": "J Pediatr Surg",
"year": "2003",
"doi": "10.1016/s0022-3468(03)00268-9"
},
"9536915": {
"title": "The ultrasound appearances of neonatal renal vein thrombosis.",
"authors": "Hibbert J, Howlett DC, Greenwood KL, et al.",
"journal": "Br J Radiol",
"year": "1997",
"doi": "10.1259/bjr.70.839.9536915"
},
"18404284": {
"title": "Neonatal renal vein thrombosis: grey-scale and Doppler ultrasonic features.",
"authors": "Elsaify WM",
"journal": "Abdom Imaging",
"year": "2009",
"doi": "10.1007/s00261-008-9394-6"
},
"19595392": {
"title": "[Neonatal renal vein thrombosis: early diagnosis using Doppler ultrasonography and long-term sequelae].",
"authors": "Hilario Barrio A, Gallego Herrero C, Miralles Molina M, et al.",
"journal": "Radiologia",
"year": "2009",
"doi": "10.1016/j.rx.2009.02.008"
},
"23636654": {
"title": "Whole-body MRI in the assessment of disease activity in juvenile dermatomyositis.",
"authors": "Malattia C, Damasio MB, Madeo A, et al.",
"journal": "Ann Rheum Dis",
"year": "2014",
"doi": "10.1136/annrheumdis-2012-202915"
},
"35998441": {
"title": "Whole-body MR imaging in evaluation of children with juvenile dermatomyositis.",
"authors": "Sreelal TV, Bhatia A, Suri D, et al.",
"journal": "Eur J Radiol",
"year": "2022",
"doi": "10.1016/j.ejrad.2022.110475"
},
"39120537": {
"title": "Calcinosis in dermatomyositis.",
"authors": "Davuluri S, Chung L, Lood C",
"journal": "Curr Opin Rheumatol",
"year": "2024",
"doi": "10.1097/BOR.0000000000001036"
},
"27007612": {
"title": "Calcinosis in juvenile dermatomyositis: frequency, risk factors and outcome.",
"authors": "Saini I, Kalaivani M, Kabra SK",
"journal": "Rheumatol Int",
"year": "2016",
"doi": "10.1007/s00296-016-3467-6"
},
"34796407": {
"title": "Juvenile Dermatomyositis Magnetic Resonance Imaging Score (JIS) does not correlate with criteria for clinically inactive disease: a single-centre retrospective evaluation.",
"authors": "Gargh K, Al-Abadi E, Low S, et al.",
"journal": "Rheumatol Int",
"year": "2022",
"doi": "10.1007/s00296-021-05049-1"
},
"12798583": {
"title": "The relative roles of transthoracic compared with transesophageal echocardiography in children with suspected infective endocarditis.",
"authors": "Humpl T, McCrindle BW, Smallhorn JF",
"journal": "J Am Coll Cardiol",
"year": "2003",
"doi": "10.1016/s0735-1097(03)00419-4"
},
"21817953": {
"title": "Echocardiography in pediatric infective endocarditis.",
"authors": "Penk JS, Webb CL, Shulman ST, Anderson EJ",
"journal": "Pediatr Infect Dis J",
"year": "2011",
"doi": "10.1097/INF.0b013e31822d320b"
},
"42955845": {
"title": "Infective endocarditis in children: a 23-year experience at a Southern African tertiary institution.",
"authors": "Ooka M, Cilliers A",
"journal": "Cardiovasc J Afr",
"year": "2026",
"doi": "10.5830/CVJA-2026-024"
},
"21773669": {
"title": "Infective endocarditis in congenital heart disease.",
"authors": "Knirsch W, Nadal D",
"journal": "Eur J Pediatr",
"year": "2011",
"doi": "10.1007/s00431-011-1520-8"
},
"30604277": {
"title": "Urgent Surgical Treatment of Aortic Endocarditis in Infants and Children.",
"authors": "Amir G, Frenkel G, Rotstein A, et al.",
"journal": "Pediatr Cardiol",
"year": "2019",
"doi": "10.1007/s00246-018-2030-5"
}
}
});
