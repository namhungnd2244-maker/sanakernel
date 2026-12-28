// Report templates, batch 8: tumours and blood disorders, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 8,
"prepared": "2026-12-27",
"exams": [
{
"id": "us-tcd",
"mod": "us",
"name": [
"TRANSCRANIAL DOPPLER (STOP PROTOCOL)",
"SIÊU ÂM DOPPLER XUYÊN SỌ (QUY TRÌNH STOP)"
],
"lines": [
[
"technique",
[
"Non-imaging or imaging transcranial Doppler through the temporal windows, child awake and calm.",
"Doppler xuyên sọ qua cửa sổ thái dương, trẻ thức và nằm yên."
]
],
[
"right",
[
"Right: middle cerebral artery time-averaged mean of the maximum velocity {v} cm/s; distal internal carotid {v2} cm/s.",
"Bên phải: vận tốc trung bình theo thời gian của vận tốc tối đa động mạch não giữa {v} cm/s; đoạn xa động mạch cảnh trong {v2} cm/s."
]
],
[
"left",
[
"Left: middle cerebral artery {v3} cm/s; distal internal carotid {v4} cm/s.",
"Bên trái: động mạch não giữa {v3} cm/s; đoạn xa động mạch cảnh trong {v4} cm/s."
]
],
[
"other",
[
"Anterior and posterior cerebral arteries: no focal acceleration. No turbulence.",
"Động mạch não trước và não sau: không tăng tốc khu trú. Không có dòng xoáy."
]
]
],
"end": [
[
"Normal transcranial Doppler (highest velocity under 170 cm/s). Repeat in one year.",
"Doppler xuyên sọ bình thường (vận tốc cao nhất dưới 170 cm/s). Kiểm tra lại sau một năm."
]
]
},
{
"id": "mr-iron",
"mod": "mr",
"name": [
"MRI FOR IRON (T2*)",
"CỘNG HƯỞNG TỪ ĐÁNH GIÁ SẮT (T2*)"
],
"lines": [
[
"technique",
[
"Multi-echo gradient-echo T2* of the heart (mid-ventricular septum) and liver, without contrast.",
"Chuỗi xung gradient-echo nhiều thời gian dội T2* tim (vách liên thất giữa) và gan, không tiêm thuốc."
]
],
[
"heart",
[
"Myocardial T2* {t2} ms (normal over 20 ms).",
"T2* cơ tim {t2} ms (bình thường trên 20 ms)."
]
],
[
"liver",
[
"Liver iron concentration {lic} mg Fe/g dry weight.",
"Nồng độ sắt gan {lic} mg Fe/g trọng lượng khô."
]
],
[
"other",
[
"Spleen and pancreas: no marked signal loss. No paravertebral mass.",
"Lách và tụy: không mất tín hiệu rõ. Không có khối cạnh cột sống."
]
]
],
"end": [
[
"No significant cardiac or liver iron overload.",
"Không quá tải sắt đáng kể ở tim và gan."
]
]
}
],
"labels": {
"v": [
"Velocity, cm/s",
"Vận tốc, cm/s"
],
"t2": [
"T2*, ms",
"T2*, ms"
],
"lic": [
"Liver iron, mg/g",
"Sắt gan, mg/g"
]
},
"conditions": [
{
"id": "renal-tumour",
"region": "urinary",
"urgent": 3,
"name": [
"Renal and adrenal tumour",
"U thận và u thượng thận"
],
"also": "u Wilms; u nguyên bào thận; huyết khối tĩnh mạch chủ dưới; u Wilms hai bên; tổn thương mầm thận; u nguyên bào thần kinh; tầm soát hội chứng dễ mắc ung thư",
"fig": "Wilms tumour imaging",
"variants": [
{
"id": "wilms",
"exam": "us-urinary",
"name": [
"Renal mass, probably Wilms",
"Khối thận, nghĩ nhiều u Wilms"
],
"set": {
"right": [
"{side} kidney: solid mass {size} mm at the {upper pole|middle part|lower pole}, claw sign of the remaining parenchyma, {homogeneous|with necrotic areas}.",
"Thận {side}: khối đặc {size} mm ở {cực trên|phần giữa|cực dưới}, dấu càng cua của nhu mô còn lại, {đồng nhất|có vùng hoại tử}."
],
"left": [
"{opp} kidney: length {len2} mm, no lesion.",
"Thận {opp}: dài {len2} mm, không thấy tổn thương."
],
"other": [
"Renal vein and inferior vena cava {free|contain thrombus}. {No|Enlarged} para-aortic nodes.",
"Tĩnh mạch thận và tĩnh mạch chủ dưới {thông|có huyết khối}. {Không có|Có} hạch cạnh động mạch chủ to."
]
},
"drop": [],
"end": [
[
"Solid mass of the {side} kidney {size} mm, Wilms tumour to be considered first. MRI or CT and urgent referral to a paediatric oncology centre advised.",
"Khối đặc thận {side} {size} mm, trước hết nghĩ đến u Wilms. Đề nghị CHT hoặc CLVT và chuyển khẩn trung tâm ung bướu nhi."
]
]
},
{
"id": "neuroblastoma",
"exam": "us-urinary",
"name": [
"Adrenal mass, probably neuroblastoma",
"Khối thượng thận, nghĩ nhiều u nguyên bào thần kinh"
],
"set": {
"right": [
"{side} kidney: length {len} mm, displaced downwards by a mass, no claw sign.",
"Thận {side}: dài {len} mm, bị khối đẩy xuống dưới, không có dấu càng cua."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
],
"other": [
"Mass {size} mm in the {side} adrenal region, heterogeneous, {with calcification|without calcification}, {encasing the aorta and its branches|not encasing the vessels}.",
"Khối {size} mm vùng thượng thận {side}, không đồng nhất, {có|không có} vôi hóa, {bao quanh động mạch chủ và các nhánh|không bao quanh mạch máu}."
]
},
"drop": [],
"end": [
[
"Mass of the {side} adrenal region {size} mm, neuroblastoma to be considered first. Urine catecholamines, MRI and urgent referral to a paediatric oncology centre advised.",
"Khối vùng thượng thận {side} {size} mm, trước hết nghĩ đến u nguyên bào thần kinh. Đề nghị catecholamine niệu, CHT và chuyển khẩn trung tâm ung bướu nhi."
]
]
},
{
"id": "haemorrhage",
"exam": "us-urinary",
"name": [
"Neonatal adrenal haemorrhage",
"Xuất huyết thượng thận sơ sinh"
],
"set": {
"other": [
"{side} adrenal gland: avascular lesion {size} mm, {echogenic|mixed|cystic}, no flow.",
"Tuyến thượng thận {side}: tổn thương vô mạch {size} mm, {tăng âm|hỗn hợp|dạng nang}, không có dòng chảy."
]
},
"drop": [],
"end": [
[
"Probable haemorrhage of the {side} adrenal gland. Repeat ultrasound in {1|2|4} weeks to confirm that it shrinks.",
"Nghĩ nhiều xuất huyết tuyến thượng thận {side}. Siêu âm lại sau {1|2|4} tuần để xác nhận tổn thương nhỏ dần."
]
]
},
{
"id": "ct-staging",
"exam": "ct-abdomen",
"name": [
"CT staging of Wilms tumour",
"Cắt lớp vi tính đánh giá giai đoạn u Wilms"
],
"set": {
"technique": [
"Portal venous phase after intravenous contrast, chest included in the same acquisition, paediatric low-dose protocol.",
"Thì tĩnh mạch cửa sau tiêm thuốc, chụp ngực cùng lần, quy trình liều thấp trẻ em."
],
"kidneys": [
"{Right|Left} renal mass {size} mm arising from the kidney (claw sign); {other kidney normal|small lesion {size2} mm in the other kidney}. Adrenal glands normal.",
"Khối thận {phải|trái} {size} mm xuất phát từ thận (dấu càng cua); {thận bên kia bình thường|có tổn thương nhỏ {size2} mm ở thận bên kia}. Tuyến thượng thận bình thường."
],
"vessels": [
"{Renal vein and IVC patent|Tumour thrombus in the renal vein extending into the IVC to the {infrahepatic|intrahepatic|right atrial} level}. {No|Enlarged} para-aortic nodes.",
"{Tĩnh mạch thận và tĩnh mạch chủ dưới thông|Huyết khối u trong tĩnh mạch thận lan vào tĩnh mạch chủ dưới tới mức {dưới gan|trong gan|nhĩ phải}}. {Không có|Có} hạch cạnh động mạch chủ to."
],
"fluid": [
"{No free fluid|Free fluid beyond the pelvis, possible rupture}. No free air.",
"{Không có dịch tự do|Có dịch tự do ngoài tiểu khung, có thể vỡ u}. Không có khí tự do."
],
"bones": [
"Lung bases: {no nodule|nodules up to {size3} mm}.",
"Đáy phổi: {không có nốt|có nốt tới {size3} mm}."
]
},
"drop": [],
"end": [
[
"{Right|Left} renal tumour, probably Wilms{, unilateral|, with a lesion in the other kidney}; {no vascular thrombus|tumour thrombus in the IVC}.",
"U thận {phải|trái}, nghĩ nhiều u Wilms{, một bên|, có tổn thương ở thận bên kia}; {không có huyết khối mạch máu|có huyết khối u trong tĩnh mạch chủ dưới}."
]
]
},
{
"id": "surveillance",
"exam": "us-urinary",
"name": [
"Surveillance in a predisposition syndrome",
"Theo dõi ở trẻ có hội chứng dễ mắc u"
],
"set": {
"right": [
"Right kidney: length {len} mm, no focal lesion.",
"Thận phải: dài {len} mm, không có tổn thương khu trú."
],
"left": [
"Left kidney: length {len2} mm, {no focal lesion|small hypoechoic lesion {size} mm, unchanged since {date}}.",
"Thận trái: dài {len2} mm, {không có tổn thương khu trú|tổn thương giảm âm nhỏ {size} mm, không đổi so với ngày {date}}."
]
},
"drop": [],
"end": [
[
"{No renal mass on surveillance; next scan in 3 months|Small stable lesion, probably a nephrogenic rest; MRI and close follow-up}.",
"{Không thấy khối thận khi theo dõi; siêu âm lần tới sau 3 tháng|Tổn thương nhỏ ổn định, nghĩ tổn thương mầm thận; đề nghị CHT và theo dõi sát}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Abdominal mass found by the parents while bathing the child. Bone pain or bruised eyelids suggest spread neuroblastoma.",
"Cha mẹ sờ thấy khối bụng khi tắm cho trẻ. Đau xương hoặc bầm mi mắt gợi ý u nguyên bào thần kinh di căn."
]
},
{
"kind": "epi",
"text": [
"Wilms tumour is the most common childhood renal tumour, about 7% of childhood cancers.",
"U Wilms là u thận thường gặp nhất ở trẻ em, khoảng 7% ung thư trẻ em."
],
"ref": "31620845",
"quote": "Wilms tumor is the most common pediatric renal tumor, accounting for approximately 7% of all childhood cancers."
},
{
"kind": "epi",
"text": [
"Neuroblastoma is the most common solid cancer outside the brain in childhood.",
"U nguyên bào thần kinh là u ác tính đặc ngoài sọ hay gặp nhất ở trẻ em."
],
"ref": "36063183",
"quote": "Neuroblastoma is the most common extracranial solid malignancy of childhood."
},
{
"kind": "cut",
"text": [
"Tumour thrombus reaches the renal vein and IVC in 4 to 10%; Doppler ultrasound shows it reliably.",
"Huyết khối u lan vào tĩnh mạch thận và tĩnh mạch chủ dưới ở 4 đến 10%; Doppler phát hiện tin cậy."
],
"ref": "26835320",
"quote": "In addition to CT and MRI, Doppler USG is reliable in demonstrating the presence and extent of inferior vena cava tumor thrombus."
},
{
"kind": "trap",
"text": [
"CT agreed with surgery on thrombus in 86%; thrombus reaching the atrium or occluding the IVC carries a worse prognosis.",
"Cắt lớp vi tính phù hợp với phẫu thuật về huyết khối ở 86%; huyết khối tới nhĩ hoặc tắc tĩnh mạch chủ dưới tiên lượng xấu hơn."
],
"ref": "33087302",
"quote": "The overall concordance rate between computed tomography (CT) scan and surgical findings for the presence of thrombus was 86%"
},
{
"kind": "epi",
"text": [
"Bilateral tumours are 4 to 7% of Wilms tumours and present younger.",
"U Wilms hai bên chiếm 4 đến 7% và xuất hiện ở tuổi nhỏ hơn."
],
"ref": "28516188",
"quote": "Synchronous bilateral Wilms tumours (BWT) represent 4-7% of all Wilms tumours (WT) and present at a younger age than unilateral Wilms tumours."
},
{
"kind": "ddx",
"text": [
"Nephrogenic rests and Wilms tumour are often impossible to tell apart on imaging.",
"Tổn thương mầm thận và u Wilms thường không thể phân biệt trên hình ảnh."
],
"ref": "36545945",
"quote": "Optimal management requires distinguishing benign lesions such as nephrogenic rests from cancerous lesions such as Wilms tumor, but this is often difficult or impossible."
},
{
"kind": "next",
"text": [
"In syndromes with a raised Wilms risk, renal ultrasound every 3 months until the seventh birthday is recommended.",
"Ở hội chứng tăng nguy cơ u Wilms, khuyến cáo siêu âm thận mỗi 3 tháng đến sinh nhật thứ bảy."
],
"ref": "28674120",
"quote": "Specifically, for syndromes with increased risk for WT, we recommend renal ultrasounds every 3 months from birth (or the time of diagnosis) through the seventh birthday."
},
{
"kind": "trap",
"text": [
"Press gently: a Wilms tumour can rupture.",
"Ấn đầu dò nhẹ tay: u Wilms có thể vỡ."
]
},
{
"kind": "next",
"text": [
"No biopsy before the case is discussed in a paediatric oncology centre.",
"Không sinh thiết khi chưa hội chẩn với trung tâm ung bướu nhi."
]
}
],
"see": []
},
{
"id": "neuroblastoma",
"region": "tumour",
"urgent": 3,
"name": [
"Neuroblastoma: staging and image-defined risk factors",
"U nguyên bào thần kinh: giai đoạn và yếu tố nguy cơ trên hình ảnh"
],
"also": "u nguyên bào thần kinh; IDRF; INRG; giai đoạn MS; MIBG; u trung thất sau; hội chứng mắt nhảy múa",
"fig": "neuroblastoma image-defined risk factors MRI",
"variants": [
{
"id": "idrf",
"exam": "mr-abdomen",
"name": [
"Abdominal primary with IDRF",
"U nguyên phát ở bụng có IDRF"
],
"set": {
"technique": [
"T1, T2, DWI and post-contrast sequences of the abdomen and pelvis.",
"T1, T2, DWI và chuỗi sau tiêm thuốc vùng bụng chậu."
],
"spleen": [
"{Right|Left} adrenal mass {size} × {size2} mm, heterogeneous, restricted diffusion{, with calcification on CT|}. Spleen normal; {kidneys normal|kidney on that side displaced by the mass}.",
"Khối thượng thận {phải|trái} {size} × {size2} mm, không đồng nhất, hạn chế khuếch tán{, có vôi hóa trên CLVT|}. Lách bình thường; thận {bình thường|bị khối đẩy lệch}."
],
"fluid": [
"Image-defined risk factors: {encasement of the coeliac trunk and superior mesenteric artery|encasement of the renal pedicle|none}. {Spread into the spinal canal through {count} foramina|No intraspinal extension}. Retroperitoneal nodes {enlarged|not enlarged}. {No free fluid|Free fluid}.",
"Yếu tố nguy cơ trên hình ảnh: {bao quanh thân tạng và động mạch mạc treo tràng trên|bao quanh cuống thận|không có}. {Lan vào ống sống qua {count} lỗ liên hợp|Không lan vào ống sống}. Hạch sau phúc mạc {to|không to}. {Không có dịch tự do|Có dịch tự do}."
],
"liver": [
"{No liver lesion|Multiple liver nodules}.",
"{Gan không có tổn thương|Nhiều nốt ở gan}."
]
},
"drop": [],
"end": [
[
"{Right|Left} adrenal neuroblastoma with {image-defined risk factors (stage L2 if no metastases)|no image-defined risk factor (stage L1 if no metastases)}.",
"U nguyên bào thần kinh thượng thận {phải|trái} {có yếu tố nguy cơ trên hình ảnh (giai đoạn L2 nếu không di căn)|không có yếu tố nguy cơ trên hình ảnh (giai đoạn L1 nếu không di căn)}."
]
]
},
{
"id": "ms",
"exam": "us-abdomen",
"name": [
"Infant with stage MS",
"Nhũ nhi giai đoạn MS"
],
"set": {
"liver": [
"Liver enlarged, {diffusely heterogeneous|with many small hypoechoic nodules}.",
"Gan to, {không đồng nhất lan tỏa|có nhiều nốt giảm âm nhỏ}."
],
"kidneys": [
"Kidneys normal. {Right|Left} adrenal mass {size} mm.",
"Thận bình thường. Khối thượng thận {phải|trái} {size} mm."
]
},
"drop": [],
"end": [
[
"Small adrenal primary with diffuse liver involvement in an infant, in keeping with stage MS neuroblastoma.",
"Khối thượng thận nhỏ kèm thâm nhiễm gan lan tỏa ở nhũ nhi, phù hợp u nguyên bào thần kinh giai đoạn MS."
]
]
},
{
"id": "thoracic",
"exam": "xr-chest",
"name": [
"Posterior mediastinal mass on a chest radiograph",
"Khối trung thất sau trên X quang ngực"
],
"set": {
"heart": [
"Heart size normal, cardiothoracic ratio {ctr}. Posterior mediastinal mass {size} mm on the {right|left}, {with calcification|without calcification}.",
"Bóng tim không to, chỉ số tim ngực {ctr}. Khối trung thất sau {size} mm bên {phải|trái}, {có vôi hóa|không vôi hóa}."
],
"bones": [
"{Widened intercostal spaces and thinned posterior ribs next to the mass|Ribs and spine: no lesion seen}.",
"{Giãn khoang liên sườn và mỏng cung sau xương sườn cạnh khối|Xương sườn và cột sống: không thấy tổn thương}."
]
},
"drop": [],
"end": [
[
"Posterior mediastinal mass, a neurogenic tumour such as neuroblastoma to be considered. MRI of the chest and spine advised.",
"Khối trung thất sau, cần nghĩ đến u nguồn gốc thần kinh như u nguyên bào thần kinh. Đề nghị cộng hưởng từ ngực và cột sống."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child under 5 with an abdominal mass, bone pain, bruising around the eyes, fever and weight loss; dancing eyes (opsoclonus-myoclonus) can be the first sign.",
"Trẻ dưới 5 tuổi có khối bụng, đau xương, bầm quanh mắt, sốt và sụt cân; mắt nhảy múa (opsoclonus-myoclonus) có thể là dấu hiệu đầu tiên."
]
},
{
"kind": "cut",
"text": [
"Local tumours are staged L1 or L2 by the absence or presence of one or more of 20 image-defined risk factors.",
"U khu trú được xếp giai đoạn L1 hay L2 tùy không có hay có ít nhất một trong 20 yếu tố nguy cơ trên hình ảnh."
],
"ref": "19047290",
"quote": "In the INGRSS, locoregional tumors are staged L1 or L2 based on the absence or presence of one or more of 20 IDRFs, respectively."
},
{
"kind": "cut",
"text": [
"Stage MS: metastases confined to skin, liver and bone marrow in a child under 18 months.",
"Giai đoạn MS: di căn chỉ ở da, gan và tủy xương ở trẻ dưới 18 tháng."
],
"ref": "19047290",
"quote": "Metastatic tumors are defined as stage M, except for stage MS, in which metastases are confined to the skin, liver, and/or bone marrow in children younger than 18 months of age."
},
{
"kind": "next",
"text": [
"The INRG staging system has two local stages, set by the image-defined risk factors.",
"Hệ thống giai đoạn INRG có hai giai đoạn khu trú, quyết định bởi yếu tố nguy cơ trên hình ảnh."
],
"ref": "21586679",
"quote": "The new INRG Staging System includes two stages of localized disease, which are dependent on whether image-defined risk factors (IDRFs) are or are not present."
},
{
"kind": "trap",
"text": [
"IDRF-positive and IDRF-negative tumours had similar rates of complete resection in one series.",
"Trong một nghiên cứu, u có và không có yếu tố nguy cơ trên hình ảnh có tỉ lệ cắt bỏ hoàn toàn tương tự."
],
"ref": "30885556",
"quote": "IDRF negative and positive tumors did not have significantly different rates of gross total resection (p = 0.2)."
},
{
"kind": "epi",
"text": [
"MIBG is taken up by 90% of neuroblastomas, showing the primary and metastases.",
"MIBG bắt giữ ở 90% u nguyên bào thần kinh, cho thấy u nguyên phát và di căn."
],
"ref": "26761540",
"quote": "MIBG uptake is seen in 90% of neuroblastomas, identifying both the primary tumor and sites of metastatic disease."
},
{
"kind": "next",
"text": [
"A SIOPEN MIBG score over 3 after induction means a very poor outcome.",
"Điểm MIBG SIOPEN trên 3 sau điều trị tấn công tiên lượng rất xấu."
],
"ref": "28940046",
"quote": "In particular, patients with an absolute SIOPEN score > 3 after induction have very poor outcomes and should be considered for alternative therapeutic strategies."
},
{
"kind": "ddx",
"text": [
"Wilms tumour (claw sign, displaces rather than encases vessels), adrenal haemorrhage in a newborn (avascular, shrinks), ganglioneuroma, teratoma.",
"U Wilms (dấu càng cua, đẩy chứ không bao quanh mạch máu), xuất huyết thượng thận sơ sinh (vô mạch, nhỏ dần), u hạch thần kinh, u quái."
]
}
],
"see": []
},
{
"id": "adrenal-newborn",
"region": "urinary",
"urgent": 1,
"name": [
"Adrenal mass in a newborn",
"Khối thượng thận ở trẻ sơ sinh"
],
"also": "xuất huyết thượng thận sơ sinh; u nguyên bào thần kinh dạng nang; khối thượng thận trước sinh; phổi biệt lập ngoài thùy dưới cơ hoành",
"fig": "neonatal adrenal hemorrhage neuroblastoma ultrasound",
"variants": [
{
"id": "evolving",
"exam": "us-urinary",
"name": [
"Haemorrhage shrinking on follow-up",
"Xuất huyết nhỏ dần khi theo dõi"
],
"set": {
"other": [
"{Right|Left} adrenal lesion {size} mm, {now cystic and smaller than {size2} mm on {date}|now echogenic and partly calcified}; no flow on colour Doppler.",
"Tổn thương thượng thận {phải|trái} {size} mm, {nay dạng nang và nhỏ hơn so với {size2} mm ngày {date}|nay tăng âm và vôi hóa một phần}; không có dòng chảy trên Doppler màu."
]
},
"drop": [],
"end": [
[
"Adrenal haemorrhage resolving.",
"Xuất huyết thượng thận đang thoái triển."
]
]
},
{
"id": "cystic-nb",
"exam": "us-urinary",
"name": [
"Cystic lesion not shrinking",
"Tổn thương dạng nang không nhỏ đi"
],
"set": {
"other": [
"{Right|Left} adrenal cystic lesion {size} mm, {unchanged|larger} since {date}, {with a solid part and flow on colour Doppler|with tiny calcifications}.",
"Tổn thương dạng nang thượng thận {phải|trái} {size} mm, {không đổi|lớn hơn} so với ngày {date}, {có phần đặc và dòng chảy trên Doppler màu|có vôi hóa nhỏ}."
]
},
"drop": [],
"end": [
[
"Adrenal cystic lesion not behaving like haemorrhage; cystic neuroblastoma has to be considered. Urine catecholamines and MRI advised.",
"Tổn thương dạng nang thượng thận không diễn tiến như xuất huyết; cần nghĩ u nguyên bào thần kinh dạng nang. Đề nghị catecholamine niệu và cộng hưởng từ."
]
]
},
{
"id": "resolved",
"exam": "us-urinary",
"name": [
"Resolved",
"Đã hết"
],
"set": {
"other": [
"{Right|Left} adrenal gland now normal in shape{, small calcification|, no calcification}; no mass.",
"Tuyến thượng thận {phải|trái} nay hình dạng bình thường{, có vôi hóa nhỏ|, không vôi hóa}; không có khối."
]
},
"drop": [],
"end": [
[
"Adrenal lesion resolved, in keeping with previous haemorrhage. No further imaging needed.",
"Tổn thương thượng thận đã hết, phù hợp xuất huyết cũ. Không cần chụp thêm."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A suprarenal mass seen before birth or after a difficult delivery, with jaundice, anaemia or a scrotal haematoma.",
"Khối trên thận phát hiện trước sinh hoặc sau sinh khó, kèm vàng da, thiếu máu hoặc tụ máu bìu."
]
},
{
"kind": "next",
"text": [
"These babies can be followed with serial ultrasound before deciding on treatment.",
"Có thể theo dõi trẻ bằng siêu âm nhiều lần trước khi quyết định điều trị."
],
"ref": "31984817",
"quote": "These patients can be followed with serial postnatal ultrasounds to determine the diagnosis prior to deciding the appropriate treatment."
},
{
"kind": "epi",
"text": [
"Extralobar sequestrations below the diaphragm were resected; haemorrhages were watched.",
"Phổi biệt lập ngoài thùy dưới cơ hoành được cắt bỏ; xuất huyết được theo dõi."
],
"ref": "31984817",
"quote": "Our series demonstrates a high incidence of SEPS, which were all resected, and adrenal hemorrhage, which were observed with repeat imaging."
},
{
"kind": "cut",
"text": [
"Prenatal detection, calcification, flow on Doppler and evolution to a more complex mass favour neuroblastoma.",
"Phát hiện trước sinh, vôi hóa, có dòng chảy trên Doppler và tiến triển thành khối phức tạp hơn nghiêng về u nguyên bào thần kinh."
],
"ref": "21228940",
"quote": "Although the imaging findings of two groups of cystic lesions were similar, prenatal detection, the presence of calcification on initial images, vascularity on color Doppler US, and evolution to a more complex mass may all favor neuroblastomas."
},
{
"kind": "cut",
"text": [
"No flow and change over time suggest bleeding.",
"Không có dòng chảy và thay đổi theo thời gian gợi ý chảy máu."
],
"ref": "22802844",
"quote": "Color Doppler ultrasound findings, observation of the evolution of changes and a lack of vascular flow in adrenal glands, are suggestive of bleeding."
},
{
"kind": "trap",
"text": [
"Even a purely cystic adrenal mass can be a cystic neuroblastoma, so keep scanning.",
"Ngay cả khối thượng thận hoàn toàn dạng nang cũng có thể là u nguyên bào thần kinh dạng nang, nên cần tiếp tục theo dõi."
],
"ref": "24947197",
"quote": "We suggest that even purely cystic adrenal masses in the newborn should be closely followed up with sonography, as they may represent purely cystic neuroblastomas."
},
{
"kind": "ddx",
"text": [
"Extralobar pulmonary sequestration below the diaphragm (usually left, feeding artery from the aorta), upper-pole duplex kidney, renal cyst.",
"Phổi biệt lập ngoài thùy dưới cơ hoành (thường bên trái, động mạch nuôi từ động mạch chủ), thận đôi cực trên, nang thận."
]
}
],
"see": []
},
{
"id": "mediastinal-mass",
"region": "tumour",
"urgent": 3,
"name": [
"Mediastinal mass",
"Khối trung thất"
],
"also": "khối trung thất trước; lymphoma trung thất; tuyến ức bình thường; chèn ép khí quản; nguy cơ gây mê; ITMIG; u quái trung thất",
"fig": "anterior mediastinal mass children airway",
"variants": [
{
"id": "anterior",
"exam": "ct-chest",
"name": [
"Anterior (prevascular) mass",
"Khối trung thất trước (trước mạch máu)"
],
"set": {
"technique": [
"After contrast, paediatric low-dose protocol, child breathing quietly without sedation.",
"Sau tiêm thuốc, quy trình liều thấp trẻ em, trẻ thở bình thường không an thần."
],
"mediastinum": [
"Lobulated soft tissue mass {size} × {size2} mm in the prevascular mediastinum, {homogeneous|with low-density areas}, {without|with} calcification or fat; {encasing|displacing} the great vessels; SVC {patent|narrowed}.",
"Khối mô mềm đa thùy {size} × {size2} mm ở trung thất trước mạch máu, {đồng nhất|có vùng giảm tỷ trọng}, {không có|có} vôi hóa hoặc mỡ; {bao quanh|đẩy lệch} các mạch máu lớn; tĩnh mạch chủ trên {thông|hẹp}."
],
"airway": [
"Trachea compressed to about {pct}% of the expected cross-sectional area at the carina{; main bronchi also narrowed|; main bronchi patent}.",
"Khí quản bị ép còn khoảng {pct}% tiết diện dự kiến ngang carina{; phế quản gốc cũng hẹp|; phế quản gốc thông}."
],
"pleura": [
"{Pleural|Pericardial|No} effusion.",
"{Có tràn dịch màng phổi|Có tràn dịch màng ngoài tim|Không có tràn dịch}."
]
},
"drop": [],
"end": [
[
"Anterior mediastinal mass, lymphoma most likely, with tracheal compression to about {pct}%. Airway risk for sedation or anaesthesia: tell the anaesthetist; tissue from the least invasive site.",
"Khối trung thất trước, nghĩ nhiều lymphoma, chèn ép khí quản còn khoảng {pct}%. Nguy cơ đường thở khi an thần hoặc gây mê: báo bác sĩ gây mê; lấy mô ở vị trí ít xâm lấn nhất."
]
]
},
{
"id": "thymus",
"exam": "us-chest",
"name": [
"Normal thymus mimicking a mass",
"Tuyến ức bình thường giống khối"
],
"set": {
"pleura": [
"Anterior mediastinum: homogeneous tissue with fine echogenic dots and lines (starry sky), soft, moulding around the vessels without compressing them; same echotexture as the {liver|spleen}.",
"Trung thất trước: mô đồng nhất có các chấm và vạch tăng âm mảnh (bầu trời sao), mềm, ôm theo mạch máu mà không chèn ép; cấu trúc âm giống {gan|lách}."
]
},
"drop": [],
"end": [
[
"Normal thymus. No mediastinal mass.",
"Tuyến ức bình thường. Không có khối trung thất."
]
]
},
{
"id": "posterior",
"exam": "ct-chest",
"name": [
"Posterior (paravertebral) mass",
"Khối trung thất sau (cạnh cột sống)"
],
"set": {
"mediastinum": [
"Paravertebral mass {size} mm on the {right|left}, {with calcification|without calcification}, widening the intercostal spaces.",
"Khối cạnh cột sống {size} mm bên {phải|trái}, {có vôi hóa|không vôi hóa}, làm rộng khoang liên sườn."
],
"bones": [
"{Extension into the spinal canal through the foramina|No intraspinal extension seen}.",
"{Lan vào ống sống qua lỗ liên hợp|Chưa thấy lan vào ống sống}."
]
},
"drop": [],
"end": [
[
"Posterior mediastinal mass, probably neurogenic (neuroblastoma or ganglioneuroma){; MRI urgently for the spinal canal|; MRI to confirm the spinal canal is clear}.",
"Khối trung thất sau, nghĩ nguồn gốc thần kinh (u nguyên bào thần kinh hoặc u hạch thần kinh){; cộng hưởng từ khẩn đánh giá ống sống|; cộng hưởng từ xác nhận ống sống không bị xâm lấn}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Cough, wheeze, breathlessness when lying flat, swelling of the face (SVC syndrome), or a wide mediastinum on a chest radiograph.",
"Ho, khò khè, khó thở khi nằm, phù mặt (hội chứng tĩnh mạch chủ trên), hoặc trung thất rộng trên X quang ngực."
]
},
{
"kind": "trap",
"text": [
"Anterior mediastinal masses carry a risk of life-threatening airway collapse under anaesthesia.",
"Khối trung thất trước có nguy cơ xẹp đường thở đe dọa tính mạng khi gây mê."
],
"ref": "21751123",
"quote": "Children with anterior mediastinal masses are at risk for life-threatening airway compromise during anesthesia, and can present a diagnostic and management challenge for pediatric surgeons."
},
{
"kind": "epi",
"text": [
"Radiographic airway compression was seen in 62% of children.",
"Chèn ép đường thở trên hình ảnh gặp ở 62% trẻ."
],
"ref": "21751123",
"quote": "Radiographic evidence of airway compression was seen in 62% (16/26) of children."
},
{
"kind": "cut",
"text": [
"Complications were confined to children with tracheal area under 30% of normal, or under 70% with bronchial compression.",
"Biến chứng chỉ gặp ở trẻ có tiết diện khí quản dưới 30% bình thường, hoặc dưới 70% kèm chèn ép phế quản."
],
"ref": "18547295",
"quote": "Peri-operative respiratory complications were confined to patients with an isolated tracheal cross-sectional area less than 30% normal or less than 70% and associated with bronchial compression."
},
{
"kind": "trap",
"text": [
"No orthopnoea did not guarantee a safe anaesthetic.",
"Không khó thở khi nằm không bảo đảm gây mê an toàn."
],
"ref": "34482581",
"quote": "The absence of preprocedure orthopnea did not ensure that the anesthetic would be uncomplicated."
},
{
"kind": "next",
"text": [
"Mediastinal masses are sorted into prevascular, visceral and paravertebral compartments (ITMIG).",
"Khối trung thất được xếp vào khoang trước mạch máu, tạng và cạnh cột sống (ITMIG)."
],
"ref": "35674800",
"quote": "Mediastinal masses are categorized based on the International Thymic Malignancy Interest Group (ITMIG) classification into prevascular, visceral and paravertebral compartments."
},
{
"kind": "ddx",
"text": [
"On MRI, ADC separates lymphoma from a thymus that does not lose signal on chemical-shift imaging.",
"Trên cộng hưởng từ, ADC giúp phân biệt lymphoma với tuyến ức không giảm tín hiệu trên chuỗi xung dịch chuyển hóa học."
],
"ref": "29143106",
"quote": "ADC of diffusion-weighted MR is a noninvasive and accurate parameter for differentiating lymphoma from nonsuppressing thymus on chemical-shift MR in young subjects."
},
{
"kind": "trap",
"text": [
"Normal thymus does not lose signal on chemical-shift MRI before about age 10, so that test does not help in young children.",
"Tuyến ức bình thường không giảm tín hiệu trên chuỗi xung dịch chuyển hóa học trước khoảng 10 tuổi, nên xét nghiệm này không giúp ích ở trẻ nhỏ."
],
"ref": "16106374",
"quote": "No significant SIL was identified in any of the subjects aged 10 years or less."
}
],
"see": []
},
{
"id": "lymphoma",
"region": "tumour",
"urgent": 2,
"name": [
"Lymphoma",
"Lymphoma"
],
"also": "lymphoma Hodgkin; lymphoma không Hodgkin; lymphoma Burkitt; PET-CT; hạch trung thất; lồng ruột do u",
"fig": "pediatric lymphoma PET staging",
"variants": [
{
"id": "hodgkin",
"exam": "ct-chest",
"name": [
"Hodgkin lymphoma: chest",
"Lymphoma Hodgkin: ngực"
],
"set": {
"mediastinum": [
"Conglomerate nodes in the {anterior mediastinum|anterior mediastinum and both hila}, largest {size} mm, mediastinal mass ratio {ratio}; {right|left|both} supraclavicular nodes enlarged.",
"Hạch dính thành đám ở {trung thất trước|trung thất trước và hai rốn phổi}, lớn nhất {size} mm, tỉ lệ khối trung thất {ratio}; hạch trên đòn {phải|trái|hai bên} to."
],
"pleura": [
"{No pleural or pericardial effusion|Pleural effusion|Pericardial effusion}.",
"{Không tràn dịch màng phổi hay màng ngoài tim|Tràn dịch màng phổi|Tràn dịch màng ngoài tim}."
],
"lungs": [
"{No lung nodule|Lung nodules up to {size2} mm}.",
"{Không có nốt phổi|Nốt phổi tới {size2} mm}."
]
},
"drop": [],
"end": [
[
"Mediastinal lymphadenopathy in keeping with lymphoma{| with a large mediastinal mass}. FDG PET-CT for staging.",
"Hạch trung thất phù hợp lymphoma{|, khối trung thất lớn}. PET-CT FDG đánh giá giai đoạn."
]
]
},
{
"id": "burkitt",
"exam": "us-abdomen",
"name": [
"Burkitt lymphoma: abdomen",
"Lymphoma Burkitt: bụng"
],
"set": {
"bowel": [
"Circumferential hypoechoic wall thickening of the {terminal ileum|caecum|ileocaecal region} up to {size} mm with loss of layers{|, acting as the lead point of an intussusception}.",
"Dày thành giảm âm toàn chu vi {hồi tràng cuối|manh tràng|vùng hồi manh tràng} tới {size} mm, mất cấu trúc lớp{|, là điểm khởi phát của lồng ruột}."
],
"nodes": [
"Mesenteric {masses of matted nodes {size2} mm|nodes not enlarged}.",
"Mạc treo {có khối hạch dính {size2} mm|không có hạch to}."
],
"kidneys": [
"Kidneys {enlarged with hypoechoic nodules|normal}.",
"Thận {to, có nốt giảm âm|bình thường}."
],
"fluid": [
"{Ascites|No free fluid}.",
"{Có dịch ổ bụng|Không có dịch tự do}."
]
},
"drop": [],
"end": [
[
"Bowel wall mass with mesenteric involvement, suggesting Burkitt lymphoma. Urgent oncology referral; check uric acid and kidney function.",
"Khối thành ruột kèm tổn thương mạc treo, gợi ý lymphoma Burkitt. Chuyển ung bướu khẩn; kiểm tra acid uric và chức năng thận."
]
]
},
{
"id": "response",
"exam": "ct-chest",
"name": [
"Response after chemotherapy",
"Đáp ứng sau hóa trị"
],
"set": {
"mediastinum": [
"Residual mediastinal soft tissue {size} mm, {smaller than|similar to} on {date}.",
"Mô mềm trung thất còn lại {size} mm, {nhỏ hơn|tương tự} so với ngày {date}."
]
},
"drop": [],
"end": [
[
"{Partial|No} response on CT; metabolic response is judged on PET.",
"{Đáp ứng một phần|Không đáp ứng} trên cắt lớp vi tính; đáp ứng chuyển hóa được đánh giá trên PET."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Painless neck or supraclavicular nodes, fever, night sweats, weight loss; Burkitt lymphoma grows within days and may present as intussusception in a child over 3.",
"Hạch cổ hoặc trên đòn không đau, sốt, đổ mồ hôi đêm, sụt cân; lymphoma Burkitt lớn trong vài ngày và có thể biểu hiện lồng ruột ở trẻ trên 3 tuổi."
]
},
{
"kind": "next",
"text": [
"All paediatric lymphomas take up FDG, so staging needs PET-CT or PET-MRI.",
"Mọi lymphoma trẻ em đều bắt FDG, nên đánh giá giai đoạn cần PET-CT hoặc PET-MRI."
],
"ref": "31620854",
"quote": "Because all pediatric lymphomas are metabolically FDG-avid and identify all nodal, solid organ, cortical bone and bone marrow disease, staging evaluations require FDG PET as PET/CT or PET/MRI in both Hodgkin and non-Hodgkin lymphoma."
},
{
"kind": "cut",
"text": [
"In Hodgkin lymphoma, a large mediastinal mass, stage IV, symptoms and pleural or pericardial effusion are poor prognostic signs.",
"Trong lymphoma Hodgkin, khối trung thất lớn, giai đoạn IV, triệu chứng toàn thân và tràn dịch màng phổi hoặc màng ngoài tim là yếu tố tiên lượng xấu."
],
"ref": "31620854",
"quote": "Differences exist in that Hodgkin lymphoma has several independent poor prognostic factors seen by imaging such as large mediastinal adenopathy, Stage IV disease, systemic symptoms, pleural effusion and pericardial effusion."
},
{
"kind": "next",
"text": [
"PET may replace bone marrow biopsy in Hodgkin staging.",
"PET có thể thay thế sinh thiết tủy xương khi đánh giá giai đoạn Hodgkin."
],
"ref": "28417854",
"quote": "FDG-PET is also systematically used to assess initial disease involvement of pediatric Hodgkin's lymphoma and could replace bone marrow biopsy."
},
{
"kind": "next",
"text": [
"Early PET response helps decide when radiotherapy can be left out.",
"Đáp ứng PET sớm giúp quyết định khi nào có thể bỏ xạ trị."
],
"ref": "28417854",
"quote": "Large prospective trials have integrated early response FDG-PET scans to identify adequate responders to chemotherapy in whom radiotherapy may safely be omitted."
},
{
"kind": "epi",
"text": [
"Non-Hodgkin lymphoma makes up nearly half of cases and often involves sites outside the nodes.",
"Lymphoma không Hodgkin chiếm gần một nửa và hay tổn thương ngoài hạch."
],
"ref": "27265605",
"quote": "Non-Hodgkin lymphoma (NHL) accounts for nearly half of cases and commonly involves extranodal sites."
},
{
"kind": "cut",
"text": [
"Burkitt lymphoma shows many abdominal and pelvic findings in the bowel and solid organs.",
"Lymphoma Burkitt có nhiều hình ảnh ở bụng chậu, tại ruột và các tạng đặc."
],
"ref": "19380555",
"quote": "Numerous abdominal and pelvic imaging findings are seen in Burkitt lymphoma affecting the gastrointestinal tract and solid organs."
},
{
"kind": "ddx",
"text": [
"Reactive nodes, tuberculosis (necrotic nodes), Castleman disease, normal thymus; in the bowel, Crohn disease and lymphoid hyperplasia.",
"Hạch phản ứng, lao (hạch hoại tử), bệnh Castleman, tuyến ức bình thường; ở ruột, bệnh Crohn và tăng sản lympho."
]
}
],
"see": []
},
{
"id": "rhabdomyosarcoma",
"region": "tumour",
"urgent": 2,
"name": [
"Rhabdomyosarcoma",
"Sarcoma cơ vân"
],
"also": "sarcoma cơ vân; RMS; u bàng quang tiền liệt tuyến; sarcoma cơ vân cạnh màng não; sarcoma cơ vân cạnh tinh hoàn; u hốc mắt",
"fig": "rhabdomyosarcoma imaging children",
"variants": [
{
"id": "bladder",
"exam": "us-pelvis",
"name": [
"Bladder or prostate",
"Bàng quang hoặc tiền liệt tuyến"
],
"set": {
"fluid": [
"Polypoid solid mass {size} mm arising from the {bladder base|prostate}, like a bunch of grapes, with internal flow{; upper tracts dilated|; upper tracts not dilated}.",
"Khối đặc dạng polyp {size} mm xuất phát từ {đáy bàng quang|tiền liệt tuyến}, như chùm nho, có dòng chảy bên trong{; giãn đường tiết niệu trên|; không giãn đường tiết niệu trên}."
],
"mass": [
"{No pelvic node|Enlarged pelvic nodes}.",
"{Không có hạch chậu|Có hạch chậu to}."
]
},
"drop": [
"uterus",
"right",
"left"
],
"end": [
[
"Solid {bladder|prostate} mass, rhabdomyosarcoma to be considered first in a young child. Pelvic MRI and referral to the oncology centre.",
"Khối đặc {bàng quang|tiền liệt tuyến}, ở trẻ nhỏ trước hết nghĩ sarcoma cơ vân. Đề nghị cộng hưởng từ chậu và chuyển trung tâm ung bướu."
]
]
},
{
"id": "parameningeal",
"exam": "mr-brain",
"name": [
"Head and neck, parameningeal",
"Đầu cổ, cạnh màng não"
],
"set": {
"technique": [
"T1, T2, DWI and post-contrast fat-suppressed sequences of the face, skull base and brain.",
"T1, T2, DWI và chuỗi xóa mỡ sau tiêm thuốc vùng mặt, nền sọ và não."
],
"cortex": [
"Enhancing mass {size} mm in the {nasopharynx|middle ear|infratemporal fossa|orbit}, restricted diffusion; {bone erosion of the skull base with intracranial extension|no skull base erosion}. Brain parenchyma otherwise normal.",
"Khối ngấm thuốc {size} mm ở {vòm họng|tai giữa|hố dưới thái dương|hốc mắt}, hạn chế khuếch tán; {bào mòn nền sọ, lan vào nội sọ|không bào mòn nền sọ}. Phần còn lại của nhu mô não bình thường."
]
},
"drop": [],
"end": [
[
"Head and neck mass, {parameningeal with intracranial extension|orbital}, consistent with rhabdomyosarcoma. Biopsy and staging at the oncology centre.",
"Khối vùng đầu cổ, {cạnh màng não, lan vào nội sọ|hốc mắt}, phù hợp sarcoma cơ vân. Sinh thiết và đánh giá giai đoạn tại trung tâm ung bướu."
]
]
},
{
"id": "paratesticular",
"exam": "us-scrotum",
"name": [
"Paratesticular",
"Cạnh tinh hoàn"
],
"set": {
"epididymis": [
"Solid hypervascular mass {size} mm above the {right|left} testis, separate from it. Epididymis {separate from the mass and normal|not separable from the mass}.",
"Khối đặc tăng tưới máu {size} mm phía trên tinh hoàn {phải|trái}, tách biệt với tinh hoàn. Mào tinh hoàn {tách biệt khỏi khối và bình thường|không tách được khỏi khối}."
],
"testis": [
"Both testes normal.",
"Hai tinh hoàn bình thường."
]
},
"drop": [],
"end": [
[
"Paratesticular solid mass, rhabdomyosarcoma to be considered. Inguinal approach (not scrotal biopsy) and CT of the retroperitoneal nodes.",
"Khối đặc cạnh tinh hoàn, cần nghĩ sarcoma cơ vân. Phẫu thuật qua đường bẹn (không sinh thiết qua bìu) và cắt lớp vi tính hạch sau phúc mạc."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A growing lump anywhere; urinary retention or a grape-like mass at the vulva; nasal blockage, ear discharge or proptosis; a painless scrotal swelling.",
"Khối lớn dần ở bất kỳ đâu; bí tiểu hoặc khối như chùm nho ở âm hộ; nghẹt mũi, chảy dịch tai hoặc lồi mắt; sưng bìu không đau."
]
},
{
"kind": "epi",
"text": [
"It is the most common malignant tumour of the bladder in children under 10.",
"Đây là u ác tính thường gặp nhất của bàng quang ở trẻ dưới 10 tuổi."
],
"ref": "32148770",
"quote": "RMS is the most common malignant tumor of the urinary bladder in children younger than 10 years."
},
{
"kind": "next",
"text": [
"Pre-treatment imaging is by CT or, more often now, MRI of the pelvis.",
"Hình ảnh trước điều trị bằng cắt lớp vi tính hoặc, nay thường hơn, cộng hưởng từ chậu."
],
"ref": "32148770",
"quote": "Pre-treatment imaging should be carried out by computed tomography (CT) or at present is more likely with magnetic resonance imaging of the pelvis."
},
{
"kind": "next",
"text": [
"MRI is recommended at diagnosis and follow-up for the primary, neurovascular structures and regional nodes.",
"Cộng hưởng từ được khuyến cáo lúc chẩn đoán và theo dõi để đánh giá u nguyên phát, bó mạch thần kinh và hạch vùng."
],
"ref": "34137936",
"quote": "MRI is recommended, at diagnosis and follow-up, for the evaluation of the primary tumour and its relationship to surrounding tissues, including assessment of neurovascular structures and loco-regional lymphadenopathy."
},
{
"kind": "cut",
"text": [
"Early radiotherapy may improve local control when parameningeal tumours extend into the skull.",
"Xạ trị sớm có thể cải thiện kiểm soát tại chỗ khi u cạnh màng não lan vào nội sọ."
],
"ref": "24074925",
"quote": "Radiation therapy remains an essential treatment for patients with parameningeal rhabdomyosarcoma (PMRMS), and early radiation therapy may improve local control for patients with intracranial extension (ICE)."
},
{
"kind": "trap",
"text": [
"Paratesticular tumours relapse mainly in the retroperitoneal nodes, so stage them carefully.",
"U cạnh tinh hoàn tái phát chủ yếu ở hạch sau phúc mạc, nên cần đánh giá kỹ."
],
"ref": "32303361",
"quote": "In this location, the relapses are essentially in the retroperitoneal lymph nodes and are often fatal."
},
{
"kind": "ddx",
"text": [
"Bladder: haemangioma, inflammatory pseudotumour, blood clot. Orbit: cellulitis, metastatic neuroblastoma, LCH. Scrotum: epididymitis, hernia, testicular tumour.",
"Bàng quang: u máu, giả u viêm, cục máu đông. Hốc mắt: viêm mô tế bào, di căn u nguyên bào thần kinh, mô bào Langerhans. Bìu: viêm mào tinh, thoát vị, u tinh hoàn."
]
}
],
"see": []
},
{
"id": "germ-cell",
"region": "tumour",
"urgent": 2,
"name": [
"Germ cell tumours: ovarian and sacrococcygeal teratoma",
"U tế bào mầm: u quái buồng trứng và u quái cùng cụt"
],
"also": "u quái buồng trứng; u quái trưởng thành; nang bì buồng trứng; u quái cùng cụt; Altman; u tế bào mầm ác tính",
"fig": "ovarian teratoma children ultrasound",
"variants": [
{
"id": "ovarian",
"exam": "us-pelvis",
"name": [
"Mature ovarian teratoma",
"U quái trưởng thành buồng trứng"
],
"set": {
"right": [
"Right ovary: mass {size} mm with an echogenic nodule casting a shadow (dermoid plug), fat-fluid level and echogenic lines (hair){; rim of ovarian tissue around it|}.",
"Buồng trứng phải: khối {size} mm có nốt tăng âm kèm bóng lưng (nút bì), mức mỡ - dịch và các vạch tăng âm (tóc){; có viền mô buồng trứng xung quanh|}."
],
"mass": [
"{No solid vascular component|Solid vascular component {size2} mm}.",
"{Không có phần đặc tăng tưới máu|Có phần đặc tăng tưới máu {size2} mm}."
]
},
"drop": [],
"end": [
[
"{Mature cystic teratoma of the right ovary|Right ovarian teratoma with a solid vascular part: malignant germ cell tumour must be excluded (AFP, beta-hCG, MRI)}.",
"{U quái dạng nang trưởng thành buồng trứng phải|U quái buồng trứng phải có phần đặc tăng tưới máu: cần loại trừ u tế bào mầm ác tính (AFP, beta-hCG, cộng hưởng từ)}."
]
]
},
{
"id": "sacrococcygeal",
"exam": "us-soft",
"name": [
"Sacrococcygeal teratoma in a newborn",
"U quái cùng cụt ở trẻ sơ sinh"
],
"set": {
"mass": [
"{Mostly cystic|Mixed cystic and solid|Mostly solid} mass {size} mm arising from the coccyx, {mainly outside the pelvis (Altman I to II)|with a large presacral part (Altman III)|entirely presacral (Altman IV)}{, with calcification|, no calcification}.",
"Khối {chủ yếu dạng nang|hỗn hợp nang và đặc|chủ yếu đặc} {size} mm xuất phát từ xương cụt, {chủ yếu ngoài tiểu khung (Altman I đến II)|có phần lớn trước xương cùng (Altman III)|hoàn toàn trước xương cùng (Altman IV)}{, có vôi hóa|, không vôi hóa}."
],
"flow": [
"{Marked|Moderate|Little} internal flow.",
"Tưới máu bên trong {nhiều|vừa|ít}."
]
},
"drop": [],
"end": [
[
"Sacrococcygeal teratoma, Altman {I to II|III|IV}. MRI of the pelvis and spine; check the bladder and rectum after surgery.",
"U quái cùng cụt, Altman {I đến II|III|IV}. Đề nghị cộng hưởng từ chậu và cột sống; theo dõi bàng quang và trực tràng sau mổ."
]
]
},
{
"id": "torsion",
"exam": "us-pelvis",
"name": [
"Teratoma with torsion",
"U quái xoắn"
],
"set": {
"left": [
"Left ovary enlarged to {vol2} ml around a teratoma {size} mm, peripheral follicles, {no|reduced} flow; twisted pedicle {seen|not seen}.",
"Buồng trứng trái to {vol2} ml quanh u quái {size} mm, nang noãn ngoại vi, {không có tưới máu|giảm tưới máu}; {thấy|không thấy} cuống xoắn."
],
"fluid": [
"Free fluid in the pouch of Douglas.",
"Có dịch tự do ở túi cùng Douglas."
]
},
"drop": [],
"end": [
[
"Left ovarian torsion with a teratoma as the lead point. Urgent surgery.",
"Xoắn buồng trứng trái do u quái. Phẫu thuật khẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A girl with abdominal pain or a palpable lump; a newborn with a mass at the buttocks found before birth.",
"Bé gái đau bụng hoặc sờ thấy khối; trẻ sơ sinh có khối vùng mông phát hiện trước sinh."
]
},
{
"kind": "epi",
"text": [
"Mature cystic teratoma is the most common ovarian tumour in children.",
"U quái dạng nang trưởng thành là u buồng trứng thường gặp nhất ở trẻ em."
],
"ref": "31620847",
"quote": "The distribution of neoplasms in the pediatric population is different from in adults; benign mature cystic teratoma is the most common ovarian tumor in children."
},
{
"kind": "cut",
"text": [
"Complications: torsion in 16%, rupture 1 to 4%, malignant change 1 to 2%.",
"Biến chứng: xoắn 16%, vỡ 1 đến 4%, hóa ác 1 đến 2%."
],
"ref": "18635624",
"quote": "The complications include torsion (16% of ovarian teratomas), rupture (1%-4%), malignant transformation (1%-2%), infection (1%), and autoimmune hemolytic anemia (<1%)."
},
{
"kind": "trap",
"text": [
"Solid parts, large size and a heterogeneous look raise the risk of malignancy.",
"Phần đặc, kích thước lớn và không đồng nhất làm tăng nguy cơ ác tính."
],
"ref": "37508611",
"quote": "The presence of solid components, large size and heterogenous appearance on transabdominal ultrasonography, magnetic resonance imaging and computed tomography indicate an increased risk of malignancy."
},
{
"kind": "next",
"text": [
"Higher Altman type and prenatal signs of bowel or urinary blockage call for screening of bowel and bladder function.",
"Altman càng cao và dấu hiệu tắc ruột hoặc tiết niệu trước sinh cần tầm soát chức năng ruột và bàng quang."
],
"ref": "24439598",
"quote": "Higher Altman classification and prenatal imaging suggestive of intestinal or urologic obstruction should prompt focused prenatal counseling and postnatal screening for anorectal and urologic dysfunction."
},
{
"kind": "cut",
"text": [
"In the fetus, a tumour volume to fetal weight ratio over 0.12 predicted a poor outcome.",
"Ở thai nhi, tỉ lệ thể tích u/cân nặng thai trên 0,12 dự báo kết cục xấu."
],
"ref": "21683219",
"quote": "A TFR greater than 0.12 predicted poor outcome with 100% sensitivity and 83% specificity."
},
{
"kind": "ddx",
"text": [
"Haemorrhagic cyst (lacy pattern, no shadowing), endometrioma (rare in children), anterior meningocele (sacral defect), lymphatic malformation, rectal duplication cyst.",
"Nang xuất huyết (dạng lưới, không bóng lưng), lạc nội mạc (hiếm ở trẻ), thoát vị màng não trước xương cùng (khuyết xương cùng), dị dạng bạch huyết, nang đôi trực tràng."
]
}
],
"see": []
},
{
"id": "lch",
"region": "tumour",
"urgent": 2,
"name": [
"Langerhans cell histiocytosis",
"Bệnh mô bào Langerhans"
],
"also": "mô bào Langerhans; LCH; tổn thương sọ đục lỗ; đốt sống phẳng; u hạt ái toan; tổn thương bờ vát",
"fig": "Langerhans cell histiocytosis bone imaging",
"variants": [
{
"id": "skull",
"exam": "xr-bone",
"name": [
"Skull lesion",
"Tổn thương xương sọ"
],
"set": {
"density": [
"Punched-out lytic lesion {size} mm in the {parietal|frontal|temporal} bone without a sclerotic rim, with bevelled edges (double contour){ and a central bony sequestrum (button)|}.",
"Tổn thương tiêu xương như đục lỗ {size} mm ở xương {đỉnh|trán|thái dương}, không có viền xơ đặc, bờ vát (đường viền đôi){ và mảnh xương chết trung tâm (hình nút áo)|}."
],
"soft": [
"{Small soft tissue swelling over the lesion|No soft tissue mass}.",
"{Sưng mô mềm nhỏ trên tổn thương|Không có khối mô mềm}."
]
},
"drop": [],
"end": [
[
"Lytic skull lesion typical of Langerhans cell histiocytosis. Skeletal survey or whole-body MRI to look for other lesions.",
"Tổn thương tiêu xương sọ điển hình bệnh mô bào Langerhans. Đề nghị chụp xương toàn thân hoặc cộng hưởng từ toàn thân tìm tổn thương khác."
]
]
},
{
"id": "vertebra-plana",
"exam": "mr-spine",
"name": [
"Vertebra plana",
"Đốt sống phẳng"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR{, after contrast|}.",
"Các chuỗi xung T1, T2 đứng dọc và cắt ngang, STIR{, sau tiêm thuốc đối quang từ|}."
],
"vertebrae": [
"Collapse of the {level} vertebral body into a thin disc (vertebra plana), with marrow oedema and enhancement; posterior elements {spared|involved}.",
"Thân đốt sống {level} xẹp thành đĩa mỏng (đốt sống phẳng), phù tủy và ngấm thuốc; cung sau {không tổn thương|có tổn thương}."
],
"discs": [
"Adjacent discs preserved.",
"Đĩa đệm kế cận còn nguyên."
],
"canal": [
"{Small epidural soft tissue without cord compression|No epidural extension}.",
"{Ít mô mềm ngoài màng cứng, không chèn ép tủy|Không lan ngoài màng cứng}."
]
},
"drop": [],
"end": [
[
"Vertebra plana of {level}, Langerhans cell histiocytosis most likely.",
"Đốt sống phẳng {level}, nghĩ nhiều bệnh mô bào Langerhans."
]
]
},
{
"id": "long-bone",
"exam": "xr-bone",
"name": [
"Long bone lesion",
"Tổn thương xương dài"
],
"set": {
"density": [
"Lytic lesion {size} mm in the {diaphysis|metaphysis} of the {level}, with endosteal scalloping and {lamellated periosteal reaction|no periosteal reaction}.",
"Tổn thương tiêu xương {size} mm ở {thân xương|hành xương} {level}, bào mòn mặt trong vỏ xương, {phản ứng màng xương dạng lớp|không phản ứng màng xương}."
]
},
"drop": [],
"end": [
[
"Lytic bone lesion; Langerhans cell histiocytosis, osteomyelitis and Ewing sarcoma to be considered. Biopsy advised.",
"Tổn thương tiêu xương; cần nghĩ bệnh mô bào Langerhans, viêm xương tủy và sarcoma Ewing. Đề nghị sinh thiết."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child aged 1 to 15 with a painful lump on the skull, back pain, a limp, ear discharge or diabetes insipidus.",
"Trẻ 1 đến 15 tuổi có khối đau trên sọ, đau lưng, đi khập khiễng, chảy dịch tai hoặc đái tháo nhạt."
]
},
{
"kind": "cut",
"text": [
"Skull lesions sit in the diploe, are lytic, and may have bevelled, scalloped or geographic edges.",
"Tổn thương sọ nằm ở lớp xốp, tiêu xương, bờ có thể vát, hình vỏ sò hoặc dạng bản đồ."
],
"ref": "15289942",
"quote": "In the skull, the lesions develop in the diploic space, are lytic, and their edges may be beveled, scalloped or confluent (geographic)"
},
{
"kind": "cut",
"text": [
"Spinal involvement usually causes collapse into a vertebra plana.",
"Tổn thương cột sống thường gây xẹp thành đốt sống phẳng."
],
"ref": "15289942",
"quote": "Vertebral body involvement usually causes collapse, resulting in vertebra plana."
},
{
"kind": "epi",
"text": [
"A solitary lytic lesion of the skull vault is typical.",
"Tổn thương tiêu xương đơn độc ở vòm sọ là hình ảnh điển hình."
],
"ref": "23907805",
"quote": "A solitary lytic lesion of the cranial vault is a typical radiographic finding of LCH."
},
{
"kind": "epi",
"text": [
"Craniofacial bones were involved in about 80% of patients in one series.",
"Trong một nghiên cứu, xương sọ mặt bị tổn thương ở khoảng 80% bệnh nhân."
],
"ref": "32672151",
"quote": "Single or multiple bone lesions were found in the craniofacial bones in 152 patients (79.5%)"
},
{
"kind": "next",
"text": [
"The skeletal survey remains the reference, with cross-sectional imaging to characterise lesions.",
"Chụp xương toàn thân vẫn là tiêu chuẩn, chụp cắt lớp để mô tả thêm tổn thương."
],
"ref": "33215231",
"quote": "Currently, radiographic skeletal survey remains the gold standard with cross-sectional imaging only performed for further characterisation."
},
{
"kind": "next",
"text": [
"Whole-body MRI shows promising results.",
"Cộng hưởng từ toàn thân cho kết quả hứa hẹn."
],
"ref": "33215231",
"quote": "Recent studies using whole-body MRI have shown promising results, with radiographs and other modalities playing a more complementary role."
},
{
"kind": "epi",
"text": [
"In spinal LCH, half had vertebra plana and about a third visceral disease.",
"Trong LCH cột sống, một nửa có đốt sống phẳng và khoảng một phần ba có tổn thương tạng."
],
"ref": "20496040",
"quote": "Extraspinal LCH lesion was documented in 54.2% cases, visceral involvement in 31.1% and vertebra plana in 50% cases."
},
{
"kind": "trap",
"text": [
"Bone deformities can remodel without surgery.",
"Biến dạng xương có thể tự tái tạo mà không cần mổ."
],
"ref": "32672151",
"quote": "Partial or complete remodeling of bone deformities can be observed without surgical correction."
},
{
"kind": "ddx",
"text": [
"Skull: epidermoid (sclerotic rim), metastatic neuroblastoma, osteomyelitis, a normal venous lake. Spine: infection (disc involved), leukaemia, Ewing sarcoma.",
"Sọ: nang thượng bì (viền xơ đặc), di căn u nguyên bào thần kinh, viêm xương tủy, hồ tĩnh mạch bình thường. Cột sống: nhiễm trùng (có tổn thương đĩa đệm), bạch cầu cấp, sarcoma Ewing."
]
}
],
"see": []
},
{
"id": "leukaemia",
"region": "tumour",
"urgent": 2,
"name": [
"Leukaemia: imaging findings and complications",
"Bạch cầu cấp: hình ảnh và biến chứng"
],
"also": "bạch cầu cấp; thâm nhiễm thận; dải sáng hành xương; sarcoma tủy; chloroma; viêm ruột giảm bạch cầu; viêm manh tràng",
"fig": "leukemia imaging children typhlitis",
"variants": [
{
"id": "typhlitis",
"exam": "us-bowel",
"name": [
"Neutropenic enterocolitis (typhlitis)",
"Viêm ruột giảm bạch cầu (viêm manh tràng)"
],
"set": {
"colon": [
"Caecum and ascending colon wall thickened to {size} mm, hypoechoic with {preserved|lost} layers{|; pneumatosis seen as echogenic foci in the wall}.",
"Thành manh tràng và đại tràng lên dày {size} mm, giảm âm, {còn|mất} cấu trúc lớp{|; hơi trong thành thấy như ổ tăng âm}."
],
"ileum": [
"Terminal ileum wall {d} mm, {thickened|normal}.",
"Thành hồi tràng cuối {d} mm, {dày|bình thường}."
],
"mesentery": [
"Echogenic pericolic fat.",
"Mỡ quanh đại tràng tăng âm."
],
"fluid": [
"{Small amount of free fluid|No free fluid}. No free air.",
"{Ít dịch tự do|Không có dịch tự do}. Không có hơi tự do."
]
},
"drop": [],
"end": [
[
"Caecal wall thickening of {size} mm in a neutropenic child, in keeping with typhlitis{|; pneumatosis seen}. Surgical team aware; CT if perforation is suspected.",
"Dày thành manh tràng {size} mm ở trẻ giảm bạch cầu, phù hợp viêm manh tràng{|; có hơi trong thành}. Báo nhóm ngoại khoa; chụp cắt lớp vi tính nếu nghi thủng."
]
]
},
{
"id": "kidneys",
"exam": "us-urinary",
"name": [
"Renal enlargement at diagnosis",
"Thận to lúc chẩn đoán"
],
"set": {
"right": [
"Right kidney enlarged, length {len} mm, {diffusely echogenic with loss of corticomedullary differentiation|with hypoechoic nodules}.",
"Thận phải to, dài {len} mm, {tăng âm lan tỏa, mất phân biệt vỏ tủy|có nốt giảm âm}."
],
"left": [
"Left kidney enlarged, length {len2} mm, same appearance.",
"Thận trái to, dài {len2} mm, hình ảnh tương tự."
]
},
"drop": [],
"end": [
[
"Bilateral renal enlargement in keeping with leukaemic infiltration.",
"Thận to hai bên phù hợp thâm nhiễm bạch cầu."
]
]
},
{
"id": "bone",
"exam": "xr-bone",
"name": [
"Bone changes",
"Thay đổi ở xương"
],
"set": {
"physis": [
"Lucent transverse bands in the metaphyses of the {knees|wrists|knees and wrists}.",
"Dải thấu quang ngang ở hành xương {gối|cổ tay|gối và cổ tay}."
],
"density": [
"{Diffuse osteopenia|Patchy lytic areas} {with|without} periosteal reaction.",
"{Loãng xương lan tỏa|Các vùng tiêu xương rải rác} {có|không có} phản ứng màng xương."
]
},
"drop": [],
"end": [
[
"Metaphyseal lucent bands and osteopenia, which in this setting suggest leukaemia. Full blood count and smear advised.",
"Dải thấu quang hành xương và loãng xương, trong bối cảnh này gợi ý bạch cầu cấp. Đề nghị công thức máu và phết máu ngoại vi."
]
]
},
{
"id": "myeloid-sarcoma",
"exam": "mr-brain",
"name": [
"Myeloid sarcoma (chloroma)",
"Sarcoma tủy (chloroma)"
],
"set": {
"technique": [
"T1, T2, DWI and post-contrast sequences of the orbits and skull.",
"T1, T2, DWI và chuỗi sau tiêm thuốc hốc mắt và sọ."
],
"cortex": [
"Homogeneous enhancing soft tissue mass {size} mm {in the orbit|along the dura|in the skull bone}, markedly restricted diffusion. Brain parenchyma otherwise normal.",
"Khối mô mềm ngấm thuốc đồng nhất {size} mm {ở hốc mắt|dọc màng cứng|trong xương sọ}, hạn chế khuếch tán rõ. Phần còn lại của nhu mô não bình thường."
]
},
"drop": [],
"end": [
[
"Soft tissue mass suggesting myeloid sarcoma in a child with acute myeloid leukaemia.",
"Khối mô mềm gợi ý sarcoma tủy ở trẻ bạch cầu cấp dòng tủy."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Pallor, bruising, fever, bone pain or limp, and a big liver and spleen; during chemotherapy, fever with abdominal pain and neutropenia.",
"Xanh xao, bầm tím, sốt, đau xương hoặc đi khập khiễng, gan lách to; trong khi hóa trị, sốt kèm đau bụng và giảm bạch cầu."
]
},
{
"kind": "epi",
"text": [
"Leukaemia is the most common childhood cancer.",
"Bạch cầu cấp là ung thư thường gặp nhất ở trẻ em."
],
"ref": "21807173",
"quote": "Leukemia and lymphoma are the most common and third most common pediatric malignancies, respectively, and share cell lineages, but the clinical and imaging manifestations of these malignancies vary substantially."
},
{
"kind": "epi",
"text": [
"Many children with leukaemia have bone or joint symptoms at some point.",
"Nhiều trẻ bạch cầu cấp có triệu chứng xương khớp tại một thời điểm nào đó."
],
"ref": "31799868",
"quote": "Many pediatric patients with leukemia and lymphoma present with or experience musculoskeletal symptoms over the course of the disease."
},
{
"kind": "cut",
"text": [
"Typhlitis was defined as a bowel wall of 3 mm or more with matching symptoms.",
"Viêm manh tràng được định nghĩa khi thành ruột từ 3 mm trở lên kèm triệu chứng phù hợp."
],
"ref": "15952190",
"quote": "The authors reviewed the records of patients who had typhlitis (bowel wall thickness > or = 0.3 cm plus clinical findings)"
},
{
"kind": "next",
"text": [
"The duration of typhlitis matched the wall thickness on ultrasound.",
"Thời gian viêm manh tràng tương ứng với độ dày thành ruột trên siêu âm."
],
"ref": "15952190",
"quote": "Duration of typhlitis was associated with bowel wall thickness measured by ultrasonography (n = 68; P = 0.05) but not CT scan"
},
{
"kind": "epi",
"text": [
"The caecum and terminal ileum were the segments most often affected.",
"Manh tràng và hồi tràng cuối là các đoạn bị ảnh hưởng nhiều nhất."
],
"ref": "40493816",
"quote": "The most frequently affected bowel segments as seen on ultrasonograms were the cecum and terminal ileum (37.7%)."
},
{
"kind": "trap",
"text": [
"Renal changes at diagnosis are common, resolve with induction and do not worsen the outlook.",
"Thay đổi ở thận lúc chẩn đoán thường gặp, hết sau điều trị tấn công và không làm xấu tiên lượng."
],
"ref": "36304210",
"quote": "The renal ultrasound abnormalities are not uncommon in children with leukemia at admission, without a negative impact on leukemia prognosis and on long-term renal functions."
},
{
"kind": "cut",
"text": [
"Myeloid sarcoma goes with acute myeloid leukaemia, mostly in children under 15.",
"Sarcoma tủy đi kèm bạch cầu cấp dòng tủy, chủ yếu ở trẻ dưới 15 tuổi."
],
"ref": "37185013",
"quote": "Myeloid sarcoma (MS) is a rare extramedullary neoplasm that can present in association with acute myeloid leukemia, most commonly in children younger than 15 years."
},
{
"kind": "ddx",
"text": [
"Typhlitis against appendicitis, C. difficile colitis and graft-versus-host disease; metaphyseal bands against healing rickets and stress lines; renal enlargement against lymphoma and nephritis.",
"Viêm manh tràng phân biệt với viêm ruột thừa, viêm đại tràng do C. difficile và bệnh mảnh ghép chống chủ; dải hành xương với còi xương đang hồi phục và đường ngừng phát triển; thận to với lymphoma và viêm thận."
]
}
],
"see": []
},
{
"id": "sickle-cell",
"region": "blood",
"urgent": 2,
"name": [
"Sickle cell disease: transcranial Doppler and brain",
"Bệnh hồng cầu liềm: Doppler xuyên sọ và não"
],
"also": "bệnh hồng cầu liềm; Doppler xuyên sọ; STOP; nhồi máu não thầm lặng; truyền máu dự phòng đột quỵ",
"fig": "sickle cell transcranial Doppler",
"variants": [
{
"id": "normal",
"exam": "us-tcd",
"name": [
"Normal velocity",
"Vận tốc bình thường"
],
"set": {
"right": [
"Right: middle cerebral artery time-averaged mean of the maximum velocity {v} cm/s (under 170); distal internal carotid {v2} cm/s.",
"Bên phải: vận tốc trung bình theo thời gian của vận tốc tối đa động mạch não giữa {v} cm/s (dưới 170); đoạn xa động mạch cảnh trong {v2} cm/s."
]
},
"drop": [],
"end": [
[
"Normal transcranial Doppler (all velocities under 170 cm/s). Repeat in 1 year.",
"Doppler xuyên sọ bình thường (mọi vận tốc dưới 170 cm/s). Kiểm tra lại sau 1 năm."
]
]
},
{
"id": "conditional",
"exam": "us-tcd",
"name": [
"Conditional velocity",
"Vận tốc ngưỡng theo dõi"
],
"set": {
"right": [
"Right: middle cerebral artery time-averaged mean of the maximum velocity {v} cm/s (conditional, 170 to 199); distal internal carotid {v2} cm/s.",
"Bên phải: vận tốc trung bình theo thời gian của vận tốc tối đa động mạch não giữa {v} cm/s (ngưỡng theo dõi, 170 đến 199); đoạn xa động mạch cảnh trong {v2} cm/s."
]
},
"drop": [],
"end": [
[
"Conditional transcranial Doppler (highest velocity 170 to 199 cm/s). Repeat in 3 months.",
"Doppler xuyên sọ ở ngưỡng theo dõi (vận tốc cao nhất 170 đến 199 cm/s). Kiểm tra lại sau 3 tháng."
]
]
},
{
"id": "abnormal",
"exam": "us-tcd",
"name": [
"Abnormal velocity",
"Vận tốc bất thường"
],
"set": {
"right": [
"Right: middle cerebral artery time-averaged mean of the maximum velocity {v} cm/s (200 or more); distal internal carotid {v2} cm/s.",
"Bên phải: vận tốc trung bình theo thời gian của vận tốc tối đa động mạch não giữa {v} cm/s (từ 200 trở lên); đoạn xa động mạch cảnh trong {v2} cm/s."
]
},
"drop": [],
"end": [
[
"Abnormal transcranial Doppler (velocity 200 cm/s or more): high stroke risk. Confirm with a repeat study within 2 weeks and refer to haematology for regular transfusion.",
"Doppler xuyên sọ bất thường (vận tốc từ 200 cm/s): nguy cơ đột quỵ cao. Xác nhận bằng lần đo lại trong 2 tuần và chuyển huyết học để truyền máu định kỳ."
]
]
},
{
"id": "silent",
"exam": "mr-brain",
"name": [
"MRI: silent cerebral infarcts",
"Cộng hưởng từ: nhồi máu não thầm lặng"
],
"set": {
"white": [
"{Several|One} small T2 and FLAIR high-signal foci {size} mm in the deep white matter of the {frontal|parietal} lobes, without restricted diffusion.",
"{Vài|Một} ổ tăng tín hiệu T2 và FLAIR nhỏ {size} mm ở chất trắng sâu thùy {trán|đỉnh}, không hạn chế khuếch tán."
],
"vessels": [
"MR angiography: {no stenosis|narrowing of the distal internal carotid and proximal middle cerebral artery}.",
"Chụp mạch cộng hưởng từ: {không hẹp|hẹp đoạn xa động mạch cảnh trong và đoạn gần động mạch não giữa}."
]
},
"drop": [],
"end": [
[
"Silent cerebral infarcts{| with intracranial vasculopathy}. Haematology review.",
"Nhồi máu não thầm lặng{|, kèm bệnh lý mạch máu nội sọ}. Hội chẩn huyết học."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with sickle cell anaemia aged 2 to 16 having yearly screening; a new weakness, headache or seizure needs MRI urgently.",
"Trẻ thiếu máu hồng cầu liềm 2 đến 16 tuổi tầm soát hằng năm; yếu chi, đau đầu hoặc co giật mới xuất hiện cần chụp cộng hưởng từ khẩn."
]
},
{
"kind": "next",
"text": [
"Yearly transcranial Doppler from age 2 to 16 is strongly recommended in sickle cell anaemia.",
"Doppler xuyên sọ hằng năm từ 2 đến 16 tuổi được khuyến cáo mạnh ở thiếu máu hồng cầu liềm."
],
"ref": "25203083",
"quote": "Strong recommendations for preventive services include daily oral prophylactic penicillin up to the age of 5 years, annual transcranial Doppler examinations from the ages of 2 to 16 years in those with sickle cell anemia"
},
{
"kind": "cut",
"text": [
"Children entered STOP with two studies of 200 cm/s or more.",
"Trẻ được đưa vào nghiên cứu STOP khi có hai lần đo từ 200 cm/s trở lên."
],
"ref": "17998439",
"quote": "Children were selected for STOP if they had 2 TCD studies with velocities of 200 cm/s or greater."
},
{
"kind": "epi",
"text": [
"Without transfusion the stroke risk was 10% a year, and under 1% with regular transfusion.",
"Không truyền máu, nguy cơ đột quỵ là 10% mỗi năm, và dưới 1% khi truyền máu định kỳ."
],
"ref": "17998439",
"quote": "Children not undergoing transfusion had a stroke risk of 10% per year, which was reduced to less than 1% per year by regular blood transfusions."
},
{
"kind": "epi",
"text": [
"Screening and transfusion cut strokes up to 10-fold in children above 200 cm/s.",
"Tầm soát và truyền máu giảm đột quỵ tới 10 lần ở trẻ có vận tốc trên 200 cm/s."
],
"ref": "34575342",
"quote": "Transcranial Doppler screening and prophylactic chronic transfusion for at least an initial year has reduced the incidence of stroke by up to 10-fold in children with time averaged mean of the maximum velocity >200 cm/s."
},
{
"kind": "epi",
"text": [
"More than a third of children have silent cerebral infarcts, linked to learning problems.",
"Hơn một phần ba trẻ có nhồi máu não thầm lặng, liên quan suy giảm nhận thức."
],
"ref": "25944412",
"quote": "Routine magnetic resonance imaging shows that more than one-third of children have silent cerebral infarction, which is associated with cognitive impairments."
},
{
"kind": "trap",
"text": [
"Velocities fall with sedation, after transfusion and as haemoglobin rises; study the child awake and well, and note the haemoglobin.",
"Vận tốc giảm khi an thần, sau truyền máu và khi hemoglobin tăng; đo khi trẻ thức, khỏe, và ghi lại hemoglobin."
]
},
{
"kind": "ddx",
"text": [
"Moyamoya (ivy sign, collaterals), posterior reversible encephalopathy, venous sinus thrombosis, fat embolism.",
"Moyamoya (dấu cây thường xuân, tuần hoàn bàng hệ), bệnh não có hồi phục phía sau, huyết khối xoang tĩnh mạch, tắc mạch do mỡ."
]
}
],
"see": []
},
{
"id": "thalassaemia",
"region": "blood",
"urgent": 2,
"name": [
"Thalassaemia: iron overload and extramedullary haematopoiesis",
"Thalassemia: quá tải sắt và tạo máu ngoài tủy"
],
"also": "thalassemia; quá tải sắt; T2* tim; nồng độ sắt gan; tạo máu ngoài tủy; truyền máu mạn tính",
"fig": "thalassemia cardiac T2* MRI",
"variants": [
{
"id": "iron",
"exam": "mr-iron",
"name": [
"Iron overload",
"Quá tải sắt"
],
"set": {
"heart": [
"Myocardial T2* {t2} ms ({severe, under 10 ms|moderate, 10 to 20 ms|normal, over 20 ms}).",
"T2* cơ tim {t2} ms ({nặng, dưới 10 ms|vừa, 10 đến 20 ms|bình thường, trên 20 ms})."
],
"liver": [
"Liver iron concentration {lic} mg Fe/g dry weight ({severe|moderate|mild}).",
"Nồng độ sắt gan {lic} mg Fe/g trọng lượng khô ({nặng|vừa|nhẹ})."
],
"other": [
"{Pancreas shows signal loss|Pancreas normal}. Spleen {enlarged|removed|normal}.",
"{Tụy giảm tín hiệu|Tụy bình thường}. Lách {to|đã cắt|bình thường}."
]
},
"drop": [],
"end": [
[
"{Severe|Moderate|No} cardiac iron and {severe|moderate|mild} liver iron overload. Tell the haematology team; chelation needs review.",
"Quá tải sắt tim {nặng|vừa|không có} và quá tải sắt gan {nặng|vừa|nhẹ}. Báo nhóm huyết học; cần xem lại điều trị thải sắt."
]
]
},
{
"id": "emh",
"exam": "xr-chest",
"name": [
"Extramedullary haematopoiesis",
"Tạo máu ngoài tủy"
],
"set": {
"heart": [
"Heart size {enlarged|normal}, cardiothoracic ratio {ctr}. Lobulated paravertebral masses on {both sides|the right|the left} of the lower thoracic spine.",
"Bóng tim {to|không to}, chỉ số tim ngực {ctr}. Các khối cạnh cột sống đa thùy {hai bên|bên phải|bên trái} cột sống ngực dưới."
],
"bones": [
"Widened ribs with a coarse trabecular pattern.",
"Xương sườn rộng, bè xương thô."
]
},
"drop": [],
"end": [
[
"Paravertebral masses in a child with thalassaemia, in keeping with extramedullary haematopoiesis.",
"Khối cạnh cột sống ở trẻ thalassemia, phù hợp tạo máu ngoài tủy."
]
]
},
{
"id": "normal",
"exam": "mr-iron",
"name": [
"No significant iron",
"Không quá tải sắt đáng kể"
],
"set": {
"heart": [
"Myocardial T2* {t2} ms (over 20 ms).",
"T2* cơ tim {t2} ms (trên 20 ms)."
]
},
"drop": [],
"end": [
[
"No cardiac iron overload; liver iron {lic} mg Fe/g.",
"Không quá tải sắt tim; sắt gan {lic} mg Fe/g."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child on regular transfusions, usually from age 8 to 10 for heart scans, with yearly MRI to guide chelation.",
"Trẻ truyền máu định kỳ, thường bắt đầu chụp tim từ 8 đến 10 tuổi, chụp cộng hưởng từ hằng năm để điều chỉnh thải sắt."
]
},
{
"kind": "next",
"text": [
"Myocardial T2* and liver iron on MRI are standard care for chronically transfused patients.",
"T2* cơ tim và nồng độ sắt gan trên cộng hưởng từ là chuẩn chăm sóc cho bệnh nhân truyền máu mạn."
],
"ref": "28673501",
"quote": "Regular monitoring by Magnetic Resonance Imaging (MRI) using myocardial T2* (ms) and Liver Iron Content (LIC) (mg of iron/g dry weight) are now standards of care in chronically transfused patients."
},
{
"kind": "cut",
"text": [
"A cardiac T2* under 10 ms raised the risk of heart failure 160-fold.",
"T2* tim dưới 10 ms làm tăng 160 lần nguy cơ suy tim."
],
"ref": "19801505",
"quote": "The relative risk for heart failure with cardiac T2* values <10 ms (compared with >10 ms) was 160 (95% confidence interval, 39 to 653)."
},
{
"kind": "cut",
"text": [
"A cardiac T2* under 20 ms raised the risk of arrhythmia about 4.6-fold.",
"T2* tim dưới 20 ms làm tăng khoảng 4,6 lần nguy cơ rối loạn nhịp."
],
"ref": "19801505",
"quote": "The relative risk for arrhythmia with cardiac T2* values <20 ms (compared with >20 ms) was 4.6 (95% confidence interval, 2.66 to 7.95)."
},
{
"kind": "trap",
"text": [
"Direct cardiac T2* finds heart iron earlier than ferritin or liver iron.",
"Đo trực tiếp T2* tim phát hiện sắt ở tim sớm hơn ferritin hoặc sắt gan."
],
"ref": "19059052",
"quote": "Direct measurement of cardiac iron using T2* magnetic resonance imaging, rather than indirect methods such as measuring serum ferritin levels or liver iron concentration have contributed to earlier recognition of myocardial iron loading"
},
{
"kind": "epi",
"text": [
"In the chest, extramedullary haematopoiesis usually appears as fat-containing paravertebral masses.",
"Ở ngực, tạo máu ngoài tủy thường là các khối cạnh cột sống có chứa mỡ."
],
"ref": "27377325",
"quote": "In the thorax, EMH most commonly presents as paravertebral fat-containing masses, and typically does not present a diagnostic dilemma"
},
{
"kind": "trap",
"text": [
"Plan any biopsy carefully, as these masses bleed easily.",
"Cần lên kế hoạch sinh thiết cẩn thận vì các khối này dễ chảy máu."
],
"ref": "27377325",
"quote": "Careful biopsy planning is necessary when EMH is a diagnostic consideration, given the propensity for haemorrhage."
},
{
"kind": "ddx",
"text": [
"Extramedullary haematopoiesis also involves liver, spleen and nodes; consider it before calling a paravertebral mass a tumour.",
"Tạo máu ngoài tủy còn ở gan, lách và hạch; cần nghĩ đến trước khi gọi khối cạnh cột sống là u."
],
"ref": "24929265",
"quote": "Sites commonly involved by EMH include the liver, spleen, lymph nodes, and most commonly, paravertebral regions, although other sites can sometimes be involved."
}
],
"see": []
},
{
"id": "haemophilia",
"region": "blood",
"urgent": 1,
"name": [
"Haemophilic arthropathy",
"Bệnh khớp do hemophilia"
],
"also": "hemophilia; chảy máu khớp; bệnh khớp hemophilia; HEAD-US; hemosiderin; viêm màng hoạt dịch",
"fig": "haemophilic arthropathy ultrasound MRI",
"variants": [
{
"id": "head-us",
"exam": "us-synovial",
"name": [
"HEAD-US scan",
"Siêu âm HEAD-US"
],
"set": {
"joint": [
"{side} {level}: {no effusion|effusion {thick} mm}.",
"{level} {side}: {không tràn dịch|tràn dịch {thick} mm}."
],
"synovium": [
"Synovial hypertrophy {absent|mild|moderate to severe}.",
"{Không phì đại màng hoạt dịch|Phì đại màng hoạt dịch nhẹ|Phì đại màng hoạt dịch vừa đến nặng}."
],
"cartilage": [
"Cartilage {intact|with focal loss under 25%|with loss over 25%}; subchondral bone {regular|irregular}.",
"Sụn {nguyên vẹn|mất khu trú dưới 25%|mất trên 25%}; xương dưới sụn {đều|không đều}."
]
},
"drop": [],
"end": [
[
"HEAD-US of the {side} {level}: {no synovitis or osteochondral damage|synovitis and osteochondral damage}.",
"HEAD-US {level} {side}: {không viêm màng hoạt dịch hay tổn thương xương sụn|có viêm màng hoạt dịch và tổn thương xương sụn}."
]
]
},
{
"id": "bleed",
"exam": "us-synovial",
"name": [
"Acute joint bleed",
"Chảy máu khớp cấp"
],
"set": {
"joint": [
"{side} {level}: echogenic effusion {thick} mm, {homogeneous|with clot}.",
"{level} {side}: tràn dịch có hồi âm {thick} mm, {đồng nhất|có cục máu đông}."
],
"synovium": [
"Synovium {thickened|not thickened}.",
"Màng hoạt dịch {dày|không dày}."
]
},
"drop": [],
"end": [
[
"Effusion with echogenic content, in keeping with haemarthrosis of the {side} {level}.",
"Tràn dịch có hồi âm, phù hợp chảy máu khớp {level} {side}."
]
]
},
{
"id": "mri",
"exam": "mr-msk",
"name": [
"MRI of the joint",
"Cộng hưởng từ khớp"
],
"set": {
"technique": [
"T1, fluid-sensitive and gradient-echo sequences of the {side} {level}.",
"T1, chuỗi xung nhạy dịch và gradient-echo vùng {level} {side}."
],
"joint": [
"Synovial thickening with haemosiderin (blooming on gradient echo); {cartilage loss|cartilage preserved}.",
"Màng hoạt dịch dày có hemosiderin (mất tín hiệu lan rộng trên gradient-echo); {mất sụn|sụn còn nguyên}."
],
"marrow": [
"{Subchondral cysts and erosions|No subchondral cyst}.",
"{Nang dưới sụn và bào mòn|Không có nang dưới sụn}."
],
"physis": [
"Epiphyses {enlarged|normal}.",
"Đầu xương {to|bình thường}."
]
},
"drop": [],
"end": [
[
"Haemophilic arthropathy of the {side} {level}{, with cartilage loss and subchondral cysts|, cartilage preserved}.",
"Bệnh khớp hemophilia {level} {side}{, mất sụn và nang dưới sụn|, sụn còn nguyên}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A boy with haemophilia and a painful swollen joint (knee, elbow, ankle), or routine joint review.",
"Bé trai hemophilia có khớp sưng đau (gối, khuỷu, cổ chân), hoặc kiểm tra khớp định kỳ."
]
},
{
"kind": "next",
"text": [
"Standard HEAD-US protocols exist for the elbow, knee and ankle.",
"Đã có quy trình HEAD-US chuẩn cho khuỷu, gối và cổ chân."
],
"ref": "23571706",
"quote": "three comprehensive and evidence-based US scanning procedures to image the elbow, knee and ankle were established"
},
{
"kind": "cut",
"text": [
"Each protocol checks the synovial recesses and one osteochondral surface.",
"Mỗi quy trình kiểm tra các ngách hoạt dịch và một mặt xương sụn."
],
"ref": "23571706",
"quote": "Each procedure included systematic evaluation of synovial recesses and selection of a single osteochondral surface for damage analysis."
},
{
"kind": "epi",
"text": [
"The clinical joint score found only about half of the synovitis that ultrasound showed.",
"Thang điểm khám khớp chỉ phát hiện khoảng một nửa số viêm màng hoạt dịch mà siêu âm thấy."
],
"ref": "32815914",
"quote": "However, HJHS 2.1 revealed only 54% of the cases with synovitis and 75% of the cases with osteochondral damage."
},
{
"kind": "next",
"text": [
"Ultrasound adds early joint change; the clinical score adds function.",
"Siêu âm bổ sung thay đổi khớp sớm; thang điểm lâm sàng bổ sung chức năng."
],
"ref": "32815914",
"quote": "HEAD-US presented the added value of detecting early joint changes (synovitis and osteochondral damage), while HJHS 2.1 showed the added value of detecting relevant physical and functional changes."
},
{
"kind": "cut",
"text": [
"On the MRI scale, cysts or erosions score 7 to 8 and cartilage loss 9 to 10.",
"Trên thang điểm cộng hưởng từ, nang hoặc bào mòn được 7 đến 8 điểm và mất sụn 9 đến 10 điểm."
],
"ref": "15810912",
"quote": "The progressive score can be 7 or 8 if there are subchondral cysts and/or surface erosions, and it is 9 or 10 if there is loss of cartilage."
},
{
"kind": "trap",
"text": [
"An effusion in the knee or ankle is not specific to haemophilia.",
"Tràn dịch khớp gối hoặc cổ chân không đặc hiệu cho hemophilia."
],
"ref": "24373059",
"quote": "These data suggest that joint effusion in knees and ankles is not haemophilia specific."
},
{
"kind": "ddx",
"text": [
"Juvenile idiopathic arthritis (no haemosiderin), pigmented villonodular synovitis, venous malformation of the joint, septic arthritis.",
"Viêm khớp tự phát thiếu niên (không có hemosiderin), viêm màng hoạt dịch nhung mao sắc tố, dị dạng tĩnh mạch khớp, viêm khớp nhiễm khuẩn."
]
}
],
"see": []
}
],
"refs": {
"31620845": {
"title": "Imaging of Wilms tumor: an update.",
"authors": "Servaes SE, Hoffer FA, Smith EA, et al.",
"journal": "Pediatr Radiol",
"year": "2019",
"doi": "10.1007/s00247-019-04423-3"
},
"28674120": {
"title": "Surveillance Recommendations for Children with Overgrowth Syndromes and Predisposition to Wilms Tumors and Hepatoblastoma.",
"authors": "Kalish JM, Doros L, Helman LJ, et al.",
"journal": "Clin Cancer Res",
"year": "2017",
"doi": "10.1158/1078-0432.CCR-17-0710"
},
"36545945": {
"title": "The varied spectrum of nephroblastomatosis, nephrogenic rests, and Wilms tumors: Review of current definitions and challenges of the field.",
"authors": "Fialkowski E, Sudour-Bonnange H, Vujanic GM, et al.",
"journal": "Pediatr Blood Cancer",
"year": "2023",
"doi": "10.1002/pbc.30162"
},
"19047290": {
"title": "The International Neuroblastoma Risk Group (INRG) staging system: an INRG Task Force report.",
"authors": "Monclair T, Brodeur GM, Ambros PF, et al.",
"journal": "J Clin Oncol",
"year": "2009",
"doi": "10.1200/JCO.2008.16.6876"
},
"21586679": {
"title": "Guidelines for imaging and staging of neuroblastic tumors: consensus report from the International Neuroblastoma Risk Group Project.",
"authors": "Brisse HJ, McCarville MB, Granata C, et al.",
"journal": "Radiology",
"year": "2011",
"doi": "10.1148/radiol.11101352"
},
"30885556": {
"title": "Association between image-defined risk factors and neuroblastoma outcomes.",
"authors": "Phelps HM, Ndolo JM, Van Arendonk KJ, et al.",
"journal": "J Pediatr Surg",
"year": "2019",
"doi": "10.1016/j.jpedsurg.2019.02.040"
},
"26761540": {
"title": "MIBG in Neuroblastoma Diagnostic Imaging and Therapy.",
"authors": "Sharp SE, Trout AT, Weiss BD, et al.",
"journal": "Radiographics",
"year": "2016",
"doi": "10.1148/rg.2016150099"
},
"28940046": {
"title": "Validation of the mIBG skeletal SIOPEN scoring method in two independent high-risk neuroblastoma populations: the SIOPEN/HR-NBL1 and COG-A3973 trials.",
"authors": "Ladenstein R, Lambert B, Potschger U, et al.",
"journal": "Eur J Nucl Med Mol Imaging",
"year": "2018",
"doi": "10.1007/s00259-017-3829-7"
},
"31984817": {
"title": "Imaging modalities and management of prenatally diagnosed suprarenal masses: an updated literature review and the experience at a high volume Fetal Treatment Center.",
"authors": "Schwab ME, Braun HJ, Padilla BE.",
"journal": "J Matern Fetal Neonatal Med",
"year": "2022",
"doi": "10.1080/14767058.2020.1716719"
},
"21751123": {
"title": "Management of anterior mediastinal masses in children.",
"authors": "Garey CL, Laituri CA, Valusek PA, et al.",
"journal": "Eur J Pediatr Surg",
"year": "2011",
"doi": "10.1055/s-0031-1279745"
},
"21228940": {
"title": "Comparison of clinico-radiological features between congenital cystic neuroblastoma and neonatal adrenal hemorrhagic pseudocyst.",
"authors": "Eo H, Kim JH, Jang KM, et al.",
"journal": "Korean J Radiol",
"year": "2011",
"doi": "10.3348/kjr.2011.12.1.52"
},
"22802844": {
"title": "Assessment of diagnostic methods in adrenal gland hemorrhage in neonates on the basis of own material from the years 2007-2011.",
"authors": "Postek G, Streich H, Narebski K.",
"journal": "Pol J Radiol",
"year": "2011",
"doi": ""
},
"24947197": {
"title": "Purely cystic adrenal lesion in a newborn evolving into a solid neuroblastoma.",
"authors": "Gali S, Anat I.",
"journal": "J Clin Ultrasound",
"year": "2015",
"doi": "10.1002/jcu.22193"
},
"18547295": {
"title": "The anaesthetic management of children with anterior mediastinal masses.",
"authors": "Hack HA, Wright NB, Wynn RF.",
"journal": "Anaesthesia",
"year": "2008",
"doi": "10.1111/j.1365-2044.2008.05515.x"
},
"34482581": {
"title": "Risk factors for anesthetic-related complications in pediatric patients with a newly diagnosed mediastinal mass.",
"authors": "Campbell N, Tsai A, Reading B, et al.",
"journal": "Paediatr Anaesth",
"year": "2021",
"doi": "10.1111/pan.14281"
},
"35674800": {
"title": "Pediatric mediastinal masses.",
"authors": "Sreedher G, Tadros SS, Janitz E.",
"journal": "Pediatr Radiol",
"year": "2022",
"doi": "10.1007/s00247-022-05409-4"
},
"29143106": {
"title": "Nonsuppressing normal thymus on chemical-shift MR imaging and anterior mediastinal lymphoma: differentiation with diffusion-weighted MR imaging by using the apparent diffusion coefficient.",
"authors": "Priola AM, Priola SM, Gned D, et al.",
"journal": "Eur Radiol",
"year": "2018",
"doi": "10.1007/s00330-017-5142-z"
},
"16106374": {
"title": "Evaluation of normal fatty replacement of the thymus with chemical-shift MR imaging for identification of the normal thymus.",
"authors": "Inaoka T, Takahashi K, Iwata K, et al.",
"journal": "J Magn Reson Imaging",
"year": "2005",
"doi": "10.1002/jmri.20407"
},
"31620854": {
"title": "Imaging for diagnosis, staging and response assessment of Hodgkin lymphoma and non-Hodgkin lymphoma.",
"authors": "McCarten KM, Nadel HR, Shulkin BL, et al.",
"journal": "Pediatr Radiol",
"year": "2019",
"doi": "10.1007/s00247-019-04529-8"
},
"28417854": {
"title": "Current Role of FDG-PET in Pediatric Hodgkin's Lymphoma.",
"authors": "Kluge R, Kurch L, Georgi T, et al.",
"journal": "Semin Nucl Med",
"year": "2017",
"doi": "10.1053/j.semnuclmed.2017.01.001"
},
"19380555": {
"title": "Childhood Burkitt lymphoma: abdominal and pelvic imaging findings.",
"authors": "Biko DM, Anupindi SA, Hernandez A, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2009",
"doi": "10.2214/AJR.08.1476"
},
"27265605": {
"title": "Pediatric Extranodal Lymphoma.",
"authors": "Chung EM, Pavio M.",
"journal": "Radiol Clin North Am",
"year": "2016",
"doi": "10.1016/j.rcl.2016.03.004"
},
"32148770": {
"title": "Recent advances in pediatric bladder malignancies.",
"authors": "Lopes RI, Mello MF, Lorenzo AJ.",
"journal": "F1000Res",
"year": "2020",
"doi": "10.12688/f1000research.19396.1"
},
"24074925": {
"title": "The effect of radiation timing on patients with high-risk features of parameningeal rhabdomyosarcoma: an analysis of IRS-IV and D9803.",
"authors": "Spalding AC, Hawkins DS, Donaldson SS, et al.",
"journal": "Int J Radiat Oncol Biol Phys",
"year": "2013",
"doi": "10.1016/j.ijrobp.2013.07.003"
},
"32303361": {
"title": "[Retroperitoneal lymph node assessment in pediatric paratesticular rhabdomyosarcoma].",
"authors": "Guerin F, Martelli H.",
"journal": "Bull Cancer",
"year": "2020",
"doi": "10.1016/j.bulcan.2020.03.007"
},
"34137936": {
"title": "European guideline for imaging in paediatric and adolescent rhabdomyosarcoma - joint statement by the European Paediatric Soft Tissue Sarcoma Study Group, the Cooperative Weichteilsarkom Studiengruppe and the Oncology Task Force of the European Society of Paediatric Radiology.",
"authors": "van Ewijk R, Schoot RA, Sparber-Sauer M, et al.",
"journal": "Pediatr Radiol",
"year": "2021",
"doi": "10.1007/s00247-021-05081-0"
},
"18635624": {
"title": "Imaging findings of complications and unusual manifestations of ovarian teratomas.",
"authors": "Park SB, Kim JK, Kim KR, et al.",
"journal": "Radiographics",
"year": "2008",
"doi": "10.1148/rg.284075069"
},
"24439598": {
"title": "Urologic and anorectal complications of sacrococcygeal teratomas: prenatal and postnatal predictors.",
"authors": "Partridge EA, Canning D, Long C, et al.",
"journal": "J Pediatr Surg",
"year": "2014",
"doi": "10.1016/j.jpedsurg.2013.09.042"
},
"21683219": {
"title": "Tumor volume to fetal weight ratio as an early prognostic classification for fetal sacrococcygeal teratoma.",
"authors": "Rodriguez MA, Cass DL, Lazar DA, et al.",
"journal": "J Pediatr Surg",
"year": "2011",
"doi": "10.1016/j.jpedsurg.2011.03.051"
},
"15289942": {
"title": "Langerhans' cell histiocytosis: pathology, imaging and treatment of skeletal involvement.",
"authors": "Azouz EM, Saigal G, Rodriguez MM, et al.",
"journal": "Pediatr Radiol",
"year": "2005",
"doi": "10.1007/s00247-004-1262-0"
},
"33215231": {
"title": "Skeletal staging in Langerhans cell histiocytosis: a multimodality imaging review.",
"authors": "Rajakulasingam R, Siddiqui M, Michelagnoli M, et al.",
"journal": "Skeletal Radiol",
"year": "2021",
"doi": "10.1007/s00256-020-03670-y"
},
"31620847": {
"title": "Ovarian neoplasms of childhood.",
"authors": "Lala SV, Strubel N.",
"journal": "Pediatr Radiol",
"year": "2019",
"doi": "10.1007/s00247-019-04456-8"
},
"37508611": {
"title": "Ovarian Masses in Children and Adolescents: A Review of the Literature with Emphasis on the Diagnostic Approach.",
"authors": "Birbas E, Kanavos T, Gkrozou F, et al.",
"journal": "Children (Basel)",
"year": "2023",
"doi": "10.3390/children10071114"
},
"15952190": {
"title": "Typhlitis in childhood cancer.",
"authors": "McCarville MB, Adelman CS, Li C, et al.",
"journal": "Cancer",
"year": "2005",
"doi": "10.1002/cncr.21134"
},
"40493816": {
"title": "Critical Complication in Childhood Leukemia: Neutropenic Enterocolitis, Risk Factors, and Outcomes.",
"authors": "Koca Yozgat A, Kilcik RD, Cetin S, et al.",
"journal": "J Pediatr Hematol Oncol",
"year": "2025",
"doi": "10.1097/MPH.0000000000003064"
},
"25203083": {
"title": "Management of sickle cell disease: summary of the 2014 evidence-based report by expert panel members.",
"authors": "Yawn BP, Buchanan GR, Afenyi-Annan AN, et al.",
"journal": "JAMA",
"year": "2014",
"doi": "10.1001/jama.2014.10517"
},
"17998439": {
"title": "Big strokes in small persons.",
"authors": "Adams RJ.",
"journal": "Arch Neurol",
"year": "2007",
"doi": "10.1001/archneur.64.11.1567"
},
"34575342": {
"title": "Epidemiology of Stroke in Sickle Cell Disease.",
"authors": "Kirkham FJ, Lagunju IA.",
"journal": "J Clin Med",
"year": "2021",
"doi": "10.3390/jcm10184232"
},
"25944412": {
"title": "How I manage cerebral vasculopathy in children with sickle cell disease.",
"authors": "Brousse V, Kossorotoff M, de Montalembert M.",
"journal": "Br J Haematol",
"year": "2015",
"doi": "10.1111/bjh.13477"
},
"21807173": {
"title": "Leukemia and lymphoma.",
"authors": "Guillerman RP, Voss SD, Parker BR.",
"journal": "Radiol Clin North Am",
"year": "2011",
"doi": "10.1016/j.rcl.2011.05.004"
},
"31799868": {
"title": "Imaging Musculoskeletal Manifestations of Pediatric Hematologic Malignancies.",
"authors": "Tannenbaum MF, Noda S, Cohen S, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2020",
"doi": "10.2214/AJR.19.21833"
},
"28673501": {
"title": "Management of iron overload in hemoglobinopathies.",
"authors": "Allali S, de Montalembert M, Brousse V, et al.",
"journal": "Transfus Clin Biol",
"year": "2017",
"doi": "10.1016/j.tracli.2017.06.008"
},
"19059052": {
"title": "Cardiac iron across different transfusion-dependent diseases.",
"authors": "Wood JC.",
"journal": "Blood Rev",
"year": "2008",
"doi": "10.1016/S0268-960X(08)70004-3"
},
"19801505": {
"title": "Cardiac T2* magnetic resonance for prediction of cardiac complications in thalassemia major.",
"authors": "Kirk P, Roughton M, Porter JB, et al.",
"journal": "Circulation",
"year": "2009",
"doi": "10.1161/CIRCULATIONAHA.109.874487"
},
"27377325": {
"title": "Extramedullary haematopoiesis: radiological imaging features.",
"authors": "Roberts AS, Shetty AS, Mellnick VM, et al.",
"journal": "Clin Radiol",
"year": "2016",
"doi": "10.1016/j.crad.2016.05.014"
},
"24929265": {
"title": "Extramedullary hemopoiesis.",
"authors": "Orphanidou-Vlachou E, Tziakouri-Shiakalli C, Georgiades CS.",
"journal": "Semin Ultrasound CT MR",
"year": "2014",
"doi": "10.1053/j.sult.2013.12.001"
},
"23571706": {
"title": "Development and definition of a simplified scanning procedure and scoring method for Haemophilia Early Arthropathy Detection with Ultrasound (HEAD-US).",
"authors": "Martinoli C, Della Casa Alberighi O, Di Minno G, et al.",
"journal": "Thromb Haemost",
"year": "2013",
"doi": "10.1160/TH12-11-0874"
},
"32815914": {
"title": "HJHS 2.1 and HEAD-US assessment in the hemophilic joints: How do their findings compare?",
"authors": "De la Corte-Rodriguez H, Rodriguez-Merchan EC, Alvarez-Roman MT, et al.",
"journal": "Blood Coagul Fibrinolysis",
"year": "2020",
"doi": "10.1097/MBC.0000000000000934"
},
"15810912": {
"title": "Compatible scales for progressive and additive MRI assessments of haemophilic arthropathy.",
"authors": "Lundin B, Babyn P, Doria AS, et al.",
"journal": "Haemophilia",
"year": "2005",
"doi": "10.1111/j.1365-2516.2005.01049.x"
},
"24373059": {
"title": "Is joint effusion on MRI specific for haemophilia?",
"authors": "Foppen W, van der Schaaf IC, Witkamp TD, et al.",
"journal": "Haemophilia",
"year": "2014",
"doi": "10.1111/hae.12338"
},
"36304210": {
"title": "Renal Ultrasonographic Abnormalities at Initial Presentation of Children Diagnosed with Acute Lymphoblastic Leukemia and Long-Term Renal Functions and Prognosis in Survivors.",
"authors": "Genc DB, Akinci N, Yildirmak ZY, et al.",
"journal": "Sisli Etfal Hastan Tip Bul",
"year": "2022",
"doi": "10.14744/SEMB.2022.89646"
},
"37185013": {
"title": "Myeloid Sarcoma: A Primer for Radiologists.",
"authors": "Chiu AM, Yoon JG, Tirumani SH, et al.",
"journal": "J Comput Assist Tomogr",
"year": "2023",
"doi": "10.1097/RCT.0000000000001440"
},
"33087302": {
"title": "Intravascular extension of Wilms tumor: Characteristics of tumor thrombus and their impact on outcomes.",
"authors": "Qureshi SS, Bhagat M, Smriti V, et al.",
"journal": "J Pediatr Urol",
"year": "2021",
"doi": "10.1016/j.jpurol.2020.10.003"
},
"26835320": {
"title": "Wilms tumor with intravascular tumor thrombus.",
"authors": "Emir S.",
"journal": "Transl Pediatr",
"year": "2014",
"doi": "10.3978/j.issn.2224-4336.2014.01.03"
},
"28516188": {
"title": "Management of bilateral Wilms tumours.",
"authors": "Millar AJW, Cox S, Davidson A.",
"journal": "Pediatr Surg Int",
"year": "2017",
"doi": "10.1007/s00383-017-4091-6"
},
"23907805": {
"title": "Skeletal involvement in Langerhans cell histiocytosis.",
"authors": "Khung S, Budzik JF, Amzallag-Bellenger E, et al.",
"journal": "Insights Imaging",
"year": "2013",
"doi": "10.1007/s13244-013-0271-7"
},
"32672151": {
"title": "Skeletal involvement in children with Langerhans cell histiocytosis: healing, complications, and functional outcome.",
"authors": "Abdelaal AHK, Sedky M, Gohar S, et al.",
"journal": "SICOT J",
"year": "2020",
"doi": "10.1051/sicotj/2020024"
},
"20496040": {
"title": "Langerhans cell histiocytosis with multiple spinal involvement.",
"authors": "Jiang L, Liu XG, Zhong WQ, et al.",
"journal": "Eur Spine J",
"year": "2011",
"doi": "10.1007/s00586-010-1390-1"
}
}
});
