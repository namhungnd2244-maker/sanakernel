// Report templates, batch 14: more conditions that had no template, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 14,
"prepared": "2026-12-27",
"exams": [
{
"id": "us-renal-doppler",
"mod": "us",
"name": [
"RENAL ARTERY DOPPLER ULTRASOUND",
"SIÊU ÂM DOPPLER ĐỘNG MẠCH THẬN"
],
"lines": [
[
"technique",
[
"Grey-scale and spectral Doppler of the aorta and both renal arteries, child calm.",
"Siêu âm thang xám và Doppler phổ động mạch chủ và hai động mạch thận, trẻ nằm yên."
]
],
[
"aorta",
[
"Abdominal aorta of normal calibre, peak systolic velocity {v} cm/s.",
"Động mạch chủ bụng khẩu kính bình thường, vận tốc đỉnh tâm thu {v} cm/s."
]
],
[
"right",
[
"Right renal artery: peak systolic velocity {v2} cm/s, renal-aortic ratio {ratio}; intrarenal waveforms with a sharp upstroke, resistive index {ri}.",
"Động mạch thận phải: vận tốc đỉnh tâm thu {v2} cm/s, tỉ lệ thận - chủ {ratio}; phổ trong thận dốc lên nhanh, chỉ số trở kháng {ri}."
]
],
[
"left",
[
"Left renal artery: peak systolic velocity {v3} cm/s; intrarenal waveforms normal.",
"Động mạch thận trái: vận tốc đỉnh tâm thu {v3} cm/s; phổ trong thận bình thường."
]
],
[
"kidneys",
[
"Kidneys of normal size and symmetric, right {len} mm, left {len2} mm.",
"Hai thận kích thước bình thường, cân xứng, phải {len} mm, trái {len2} mm."
]
]
],
"end": [
[
"No Doppler sign of renal artery stenosis. A normal study does not exclude it.",
"Không có dấu hiệu hẹp động mạch thận trên Doppler. Kết quả bình thường không loại trừ hẹp."
]
]
},
{
"id": "us-breast",
"mod": "us",
"name": [
"BREAST ULTRASOUND",
"SIÊU ÂM VÚ"
],
"lines": [
[
"technique",
[
"High-frequency linear probe ultrasound of the {right|left|both} breast(s).",
"Siêu âm đầu dò tuyến tính tần số cao vú {phải|trái|hai bên}."
]
],
[
"tissue",
[
"Breast tissue appropriate for age and pubertal stage.",
"Mô tuyến vú phù hợp tuổi và giai đoạn dậy thì."
]
],
[
"lesion",
[
"No focal lesion.",
"Không có tổn thương khu trú."
]
],
[
"nodes",
[
"Axillary nodes normal.",
"Hạch nách bình thường."
]
]
],
"end": [
[
"Normal breast ultrasound.",
"Siêu âm vú bình thường."
]
]
},
{
"id": "us-eye",
"mod": "us",
"name": [
"OCULAR ULTRASOUND",
"SIÊU ÂM NHÃN CẦU"
],
"lines": [
[
"technique",
[
"Transpalpebral ultrasound of both eyes with a high-frequency probe.",
"Siêu âm qua mi mắt hai nhãn cầu bằng đầu dò tần số cao."
]
],
[
"right",
[
"Right globe of normal size; vitreous clear; retina flat.",
"Nhãn cầu phải kích thước bình thường; dịch kính trong; võng mạc áp."
]
],
[
"left",
[
"Left globe of normal size; vitreous clear; retina flat.",
"Nhãn cầu trái kích thước bình thường; dịch kính trong; võng mạc áp."
]
],
[
"optic",
[
"Optic nerve sheaths of normal width.",
"Bao thần kinh thị bề rộng bình thường."
]
]
],
"end": [
[
"Normal ocular ultrasound.",
"Siêu âm nhãn cầu bình thường."
]
]
}
],
"labels": {},
"conditions": [
{
"id": "spondylolysis",
"region": "msk",
"urgent": 1,
"name": [
"Spondylolysis",
"Khuyết eo đốt sống"
],
"also": "khuyết eo đốt sống; gãy mệt eo đốt sống; trượt đốt sống; phù tủy cuống sống; đau lưng ở trẻ chơi thể thao",
"fig": "spondylolysis adolescents MRI pars",
"variants": [
{
"id": "stress",
"exam": "mr-spine",
"name": [
"Pars stress reaction (no fracture line)",
"Phản ứng gắng sức eo đốt sống (chưa có đường gãy)"
],
"set": {
"technique": [
"Sagittal and axial T1 and fluid-sensitive (STIR) sequences of the lumbar spine.",
"Chuỗi T1 và chuỗi nhạy dịch (STIR) mặt cắt dọc và ngang cột sống thắt lưng."
],
"vertebrae": [
"Bone marrow oedema in the {right|left|both} pars interarticularis of {level}{, extending into the pedicle|}, no fracture line.",
"Phù tủy xương ở eo đốt sống {phải|trái|hai bên} {level}{, lan vào cuống sống|}, chưa có đường gãy."
]
},
"drop": [],
"end": [
[
"Stress reaction of the pars at {level} (early spondylolysis). Early rest may allow healing.",
"Phản ứng gắng sức eo đốt sống {level} (khuyết eo giai đoạn sớm). Nghỉ ngơi sớm có thể giúp lành."
]
]
},
{
"id": "defect",
"exam": "mr-spine",
"name": [
"Pars defect",
"Khuyết eo đã hình thành"
],
"set": {
"technique": [
"Sagittal and axial T1 and STIR sequences of the lumbar spine.",
"Chuỗi T1 và STIR mặt cắt dọc và ngang cột sống thắt lưng."
],
"vertebrae": [
"{Bilateral|Unilateral} pars defect at {level}, {with surrounding oedema (active)|without oedema (chronic)}; {no slip|anterolisthesis of {pct}%}.",
"Khuyết eo {hai bên|một bên} {level}, {có phù xung quanh (đang hoạt động)|không phù (mạn tính)}; {không trượt|trượt ra trước {pct}%}."
]
},
"drop": [],
"end": [
[
"{Active|Chronic} spondylolysis at {level}{|, with spondylolisthesis}.",
"Khuyết eo {đang hoạt động|mạn tính} {level}{|, kèm trượt đốt sống}."
]
]
},
{
"id": "ct",
"exam": "xr-bone",
"name": [
"Radiograph or CT for healing",
"X quang hoặc CLVT đánh giá liền xương"
],
"set": {
"bone": [
"{level} pars: {defect with sclerotic margins|defect bridged by new bone|defect unchanged} compared with {date}.",
"Eo đốt sống {level}: {khuyết, bờ xơ đặc|khuyết đã được bắc cầu xương mới|khuyết không thay đổi} so với ngày {date}."
]
},
"drop": [],
"end": [
[
"{Non-united pars defect|Healed pars defect|Pars defect unchanged} at {level}.",
"{Khuyết eo chưa liền|Khuyết eo đã liền|Khuyết eo không thay đổi} {level}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An active adolescent, often in gymnastics, football or cricket, with low back pain worse on extension.",
"Trẻ vị thành niên năng động, thường chơi thể dục dụng cụ, bóng đá hoặc cricket, đau thắt lưng tăng khi ưỡn."
]
},
{
"kind": "next",
"text": [
"MRI should be the first test for adolescents with back pain and suspected pars stress reaction.",
"Cộng hưởng từ nên là xét nghiệm đầu tiên ở trẻ vị thành niên đau lưng nghi phản ứng gắng sức eo đốt sống."
],
"ref": "20440613",
"quote": "Magnetic resonance (MR) imaging should be used as the primary investigation for adolescents with back pain and suspected stress reactions of the lumbar pars interarticularis."
},
{
"kind": "cut",
"text": [
"Bone marrow oedema on fluid-sensitive images is an early sign of stress before a fracture line shows.",
"Phù tủy xương trên chuỗi nhạy dịch là dấu hiệu sớm của phản ứng gắng sức trước khi thấy đường gãy."
],
"ref": "20440613",
"quote": "the presence of bone marrow edema on fluid-sensitive images is an important early finding that may suggest stress response without a visible fracture line"
},
{
"kind": "cut",
"text": [
"MRI detected pars injuries with 92% sensitivity.",
"Cộng hưởng từ phát hiện tổn thương eo đốt sống với độ nhạy 92%."
],
"ref": "24978120",
"quote": "MRI is an effective method (92% sensitivity) for detecting pars injuries."
},
{
"kind": "trap",
"text": [
"Radiographs missed active spondylolysis in 48.5% of patients that MRI found.",
"X quang bỏ sót khuyết eo đang hoạt động ở 48,5% bệnh nhân mà cộng hưởng từ phát hiện."
],
"ref": "23136176",
"quote": "Ninety-seven (48.5%) patients showed evidence of active spondylolysis on MRI, findings that had been missed by plain radiography."
},
{
"kind": "trap",
"text": [
"CT is the most accurate for the bony defect but uses radiation.",
"CLVT chính xác nhất với khuyết xương nhưng dùng tia xạ."
],
"ref": "28259272",
"quote": "Computed tomography (CT) is considered the gold standard and most accurate modality for detecting the bony defect and assessment of osseous healing but exposes the pediatric patient to ionizing radiation."
},
{
"kind": "ddx",
"text": [
"Osteoid osteoma of the posterior elements, facet arthropathy, disc herniation, Scheuermann disease, sacroiliitis.",
"U xương dạng xương ở cung sau, bệnh khớp mấu, thoát vị đĩa đệm, bệnh Scheuermann, viêm khớp cùng chậu."
]
}
],
"see": []
},
{
"id": "renovascular",
"region": "urinary",
"urgent": 2,
"name": [
"Renovascular hypertension",
"Tăng huyết áp do mạch máu thận"
],
"also": "tăng huyết áp do hẹp động mạch thận; loạn sản xơ cơ; hội chứng hẹp động mạch chủ đoạn giữa; Doppler động mạch thận",
"fig": "renovascular hypertension children Doppler",
"variants": [
{
"id": "stenosis",
"exam": "us-renal-doppler",
"name": [
"Doppler signs of renal artery stenosis",
"Dấu hiệu Doppler hẹp động mạch thận"
],
"set": {
"right": [
"{Right|Left} renal artery: peak systolic velocity {v2} cm/s at the {origin|mid segment}, renal-aortic ratio {ratio}; intrarenal tardus parvus waveforms, acceleration time {d} ms.",
"Động mạch thận {phải|trái}: vận tốc đỉnh tâm thu {v2} cm/s tại {lỗ xuất phát|đoạn giữa}, tỉ lệ thận - chủ {ratio}; phổ trong thận dạng tardus parvus, thời gian tăng tốc {d} ms."
],
"kidneys": [
"{Right|Left} kidney {smaller by {len} mm|of normal size}.",
"Thận {phải|trái} {nhỏ hơn {len} mm|kích thước bình thường}."
]
},
"drop": [],
"end": [
[
"Doppler findings suggesting {right|left} renal artery stenosis. CT or MR angiography, and catheter angiography if suspicion stays high.",
"Hình ảnh Doppler gợi ý hẹp động mạch thận {phải|trái}. Đề nghị chụp mạch CLVT hoặc cộng hưởng từ, và chụp mạch số hóa xóa nền nếu vẫn nghi ngờ nhiều."
]
]
},
{
"id": "midaortic",
"exam": "us-renal-doppler",
"name": [
"Mid-aortic syndrome",
"Hội chứng hẹp động mạch chủ đoạn giữa"
],
"set": {
"aorta": [
"Abdominal aorta narrowed to {d} mm from {level} to {level2}, with turbulent flow and velocity {v} cm/s; dampened flow below.",
"Động mạch chủ bụng hẹp còn {d} mm từ {level} đến {level2}, dòng xoáy, vận tốc {v} cm/s; dòng chảy phía dưới giảm."
],
"right": [
"Both renal artery origins narrowed, intrarenal tardus parvus waveforms.",
"Lỗ xuất phát hai động mạch thận hẹp, phổ trong thận dạng tardus parvus."
]
},
"drop": [],
"end": [
[
"Narrowing of the abdominal aorta with renal artery involvement, in keeping with mid-aortic syndrome. CT or MR angiography to map the aorta and its branches.",
"Hẹp động mạch chủ bụng kèm tổn thương động mạch thận, phù hợp hội chứng hẹp động mạch chủ đoạn giữa. Chụp mạch CLVT hoặc cộng hưởng từ để đánh giá động mạch chủ và các nhánh."
]
]
},
{
"id": "normal",
"exam": "us-renal-doppler",
"name": [
"No Doppler sign of stenosis",
"Không có dấu hiệu hẹp trên Doppler"
],
"set": {
"right": [
"Both renal arteries: peak systolic velocity under 150 cm/s, renal-aortic ratio under 2; intrarenal waveforms normal.",
"Hai động mạch thận: vận tốc đỉnh tâm thu dưới 150 cm/s, tỉ lệ thận - chủ dưới 2; phổ trong thận bình thường."
]
},
"drop": [],
"end": [
[
"No Doppler sign of renal artery stenosis. Doppler can miss segmental or branch stenosis; angiography if renin is high or hypertension is severe.",
"Không có dấu hiệu hẹp động mạch thận trên Doppler. Doppler có thể bỏ sót hẹp nhánh phân thùy; chụp mạch nếu renin cao hoặc tăng huyết áp nặng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with high blood pressure, above all young, severe or resistant hypertension, or neurofibromatosis, Williams syndrome or a bruit.",
"Trẻ tăng huyết áp, nhất là trẻ nhỏ, tăng huyết áp nặng hoặc kháng trị, hoặc có u xơ thần kinh, hội chứng Williams hay tiếng thổi."
]
},
{
"kind": "epi",
"text": [
"Renovascular disease causes about 10% of secondary hypertension in children.",
"Bệnh mạch máu thận gây khoảng 10% tăng huyết áp thứ phát ở trẻ em."
],
"ref": "27747454",
"quote": "Renovascular disease (RVD) is found in about 10 % of secondary childhood hypertension."
},
{
"kind": "trap",
"text": [
"Ultrasound had a sensitivity of 63% and specificity of 95%.",
"Siêu âm có độ nhạy 63% và độ đặc hiệu 95%."
],
"ref": "27747454",
"quote": "US had a sensitivity of 63 % and specificity of 95 %."
},
{
"kind": "next",
"text": [
"Catheter angiography is advised when suspicion is high, even if non-invasive tests are normal.",
"Nên chụp mạch số hóa khi nghi ngờ nhiều, kể cả khi các xét nghiệm không xâm lấn bình thường."
],
"ref": "27747454",
"quote": "DSA remains the gold standard to diagnose renovascular hypertension and is recommended when clinical and laboratory criteria are highly suggestive of renovascular disease even with normal radiological investigations from non-invasive methods."
},
{
"kind": "cut",
"text": [
"Thresholds included a renal artery peak velocity over 150 cm/s and a renal-aortic ratio over 2.",
"Các ngưỡng gồm vận tốc đỉnh động mạch thận trên 150 cm/s và tỉ lệ thận - chủ trên 2."
],
"ref": "16731890",
"quote": "With threshold values of RIR greater than 5, PSV greater than 150 cm/s in the renal artery, renal-aortic ratio greater than 2"
},
{
"kind": "cut",
"text": [
"In children with high renin, Doppler was 84.2% sensitive and 93.6% specific.",
"Ở trẻ có renin cao, Doppler có độ nhạy 84,2% và độ đặc hiệu 93,6%."
],
"ref": "30779189",
"quote": "The sensitivity and specificity values for Doppler US in the high-renin group were 84.2% and 93.6%, respectively."
},
{
"kind": "trap",
"text": [
"False-negative ultrasound came from anatomic variants and segmental artery stenosis.",
"Siêu âm âm tính giả do biến thể giải phẫu và hẹp động mạch phân thùy."
],
"ref": "30779189",
"quote": "There were anatomic variations (n = 3) and segmental artery stenosis (n = 2) among the cases with false-negative US findings, which were confirmed by CTA."
},
{
"kind": "epi",
"text": [
"In mid-aortic syndrome, the renal arteries were involved in 91%.",
"Trong hội chứng hẹp động mạch chủ đoạn giữa, động mạch thận bị tổn thương ở 91%."
],
"ref": "18320235",
"quote": "Renal arteries were involved in 91% of patients, while the superior mesenteric artery and celiac artery were involved in 35%."
},
{
"kind": "ddx",
"text": [
"Renal parenchymal disease (scarring, glomerulonephritis), coarctation of the thoracic aorta, phaeochromocytoma, renal tumour compressing the artery.",
"Bệnh nhu mô thận (sẹo, viêm cầu thận), hẹp eo động mạch chủ ngực, u tủy thượng thận, u thận chèn động mạch."
]
}
],
"see": []
},
{
"id": "breast-mass",
"region": "chest",
"urgent": 1,
"name": [
"Breast lump in children and adolescents",
"Khối vú ở trẻ em và trẻ vị thành niên"
],
"also": "u xơ tuyến vú; vú to ở nam; nụ vú; áp xe vú; u diệp thể; khối vú trẻ vị thành niên",
"fig": "pediatric breast mass ultrasound fibroadenoma",
"variants": [
{
"id": "fibroadenoma",
"exam": "us-breast",
"name": [
"Fibroadenoma",
"U xơ tuyến vú"
],
"set": {
"lesion": [
"Oval, circumscribed, homogeneous hypoechoic mass {size} × {size2} mm, parallel to the skin, {little|moderate} internal flow, at {n} o'clock {d} cm from the nipple.",
"Khối giảm âm hình bầu dục, bờ rõ, đồng nhất {size} × {size2} mm, trục song song da, tưới máu bên trong {ít|vừa}, ở vị trí {n} giờ cách núm vú {d} cm."
]
},
"drop": [],
"end": [
[
"Mass with typical features of a fibroadenoma. Clinical and ultrasound follow-up; biopsy is not needed for a typical lesion.",
"Khối có đặc điểm điển hình u xơ tuyến vú. Theo dõi lâm sàng và siêu âm; không cần sinh thiết khi tổn thương điển hình."
]
]
},
{
"id": "gynaecomastia",
"exam": "us-breast",
"name": [
"Gynaecomastia in a boy",
"Vú to ở bé trai"
],
"set": {
"tissue": [
"Fan-shaped {nodular|dendritic|diffuse} glandular tissue {d} mm thick behind the {right|left|both} nipple(s); no discrete mass.",
"Mô tuyến hình quạt {dạng nốt|dạng nhánh cây|lan tỏa} dày {d} mm sau núm vú {phải|trái|hai bên}; không có khối riêng biệt."
]
},
"drop": [],
"end": [
[
"Gynaecomastia, no mass.",
"Vú to ở nam, không có khối."
]
]
},
{
"id": "bud",
"exam": "us-breast",
"name": [
"Breast bud mistaken for a lump",
"Nụ vú bị nhầm là khối"
],
"set": {
"lesion": [
"Hypoechoic retroareolar tissue {d} mm on the {right|left}, the normal breast bud of early puberty; no discrete mass.",
"Mô giảm âm sau quầng vú {d} mm bên {phải|trái}, là nụ vú bình thường ở đầu tuổi dậy thì; không có khối riêng biệt."
]
},
"drop": [],
"end": [
[
"Normal breast bud. Do not biopsy or excise.",
"Nụ vú bình thường. Không sinh thiết hoặc cắt bỏ."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A palpable lump, breast asymmetry or swelling in a girl or boy; redness and fever suggest an abscess.",
"Sờ thấy khối, vú không cân xứng hoặc sưng ở bé gái hay bé trai; đỏ và sốt gợi ý áp xe."
]
},
{
"kind": "epi",
"text": [
"Fibroadenoma is the most frequent breast tumour in adolescent girls.",
"U xơ tuyến vú là u vú thường gặp nhất ở thiếu nữ."
],
"ref": "11112814",
"quote": "Fibroadenoma is the most frequent breast tumor in adolescent girls, and it is usually solitary, homogeneous, and hypoechoic."
},
{
"kind": "ddx",
"text": [
"Obesity and pectoral muscle can mimic gynaecomastia; ultrasound helps, above all when it is asymmetric.",
"Béo phì và cơ ngực có thể giống vú to ở nam; siêu âm giúp chẩn đoán, nhất là khi không cân xứng."
],
"ref": "11112814",
"quote": "Gynecomastia in boys can be mimicked by general obesity and pectoral hypertrophy; US is helpful in the diagnosis, especially when gynecomastia is asymmetric."
},
{
"kind": "trap",
"text": [
"Biopsy is rarely needed and can damage the developing breast.",
"Hiếm khi cần sinh thiết và sinh thiết có thể làm tổn thương vú đang phát triển."
],
"ref": "26164440",
"quote": "Biopsy is rarely needed and can damage the developing breast; thus radiologists must be familiar with the imaging appearance of common entities so that biopsies are judiciously recommended."
},
{
"kind": "epi",
"text": [
"After puberty, most breast enlargement is fibroadenoma in girls and gynaecomastia in boys.",
"Sau dậy thì, phần lớn vú to là u xơ tuyến ở bé gái và vú to ở nam ở bé trai."
],
"ref": "19448124",
"quote": "After onset of puberty, most cases of breast enlargement arise from benign fibroadenoma in girls and gynecomastia in boys."
},
{
"kind": "next",
"text": [
"Routine excision or biopsy of masses that look typical of fibroadenoma is not recommended.",
"Không khuyến cáo cắt bỏ hay sinh thiết thường quy các khối có đặc điểm điển hình u xơ tuyến."
],
"ref": "30476459",
"quote": "The routine performance of surgical excision or biopsy of masses with ultrasound characteristics typical of fibroadenomas is not recommended."
},
{
"kind": "cut",
"text": [
"The most common primary breast malignancy is malignant phyllodes tumour.",
"Ung thư vú nguyên phát thường gặp nhất là u diệp thể ác tính."
],
"ref": "19448124",
"quote": "The most common primary breast malignancy is malignant phyllodes tumor."
}
],
"see": []
},
{
"id": "skeletal-dysplasia",
"region": "msk",
"urgent": 1,
"name": [
"Skeletal dysplasia and osteogenesis imperfecta",
"Loạn sản xương và bệnh tạo xương bất toàn"
],
"also": "loạn sản xương; bất sản sụn; achondroplasia; tạo xương bất toàn; xương Wormian; chụp xương toàn thân",
"fig": "skeletal dysplasia skeletal survey",
"variants": [
{
"id": "achondroplasia",
"exam": "xr-survey",
"name": [
"Achondroplasia",
"Bất sản sụn (achondroplasia)"
],
"set": {
"spine": [
"Interpedicular distance narrowing from L1 to L5, short pedicles, posterior scalloping of the vertebral bodies{, thoracolumbar kyphosis|, no kyphosis}.",
"Khoảng cách giữa hai cuống hẹp dần từ L1 đến L5, cuống ngắn, mặt sau thân đốt sống lõm{, gù ngực thắt lưng|, không gù}."
],
"shafts": [
"Short, broad long bones with flared metaphyses (rhizomelic shortening); trident hand configuration.",
"Xương dài ngắn và rộng, hành xương loe (ngắn đoạn gốc chi); bàn tay hình đinh ba."
],
"skull": [
"Large skull vault with a small skull base{|, foramen magnum looks narrow}.",
"Vòm sọ lớn, nền sọ nhỏ{|, lỗ chẩm có vẻ hẹp}."
]
},
"drop": [],
"end": [
[
"Radiographic features of achondroplasia{|; assess the foramen magnum with MRI}.",
"Hình ảnh X quang của bất sản sụn{|; đánh giá lỗ chẩm bằng cộng hưởng từ}."
]
]
},
{
"id": "oi",
"exam": "xr-survey",
"name": [
"Osteogenesis imperfecta",
"Bệnh tạo xương bất toàn"
],
"set": {
"density": [
"Generalised osteopenia with thin cortices.",
"Loãng xương lan tỏa, vỏ xương mỏng."
],
"shafts": [
"{n} fractures of different ages in the long bones, {bowing of the femora and tibiae|no bowing}.",
"{n} ổ gãy ở các xương dài với tuổi khác nhau, {cong xương đùi và xương chày|không cong xương}."
],
"skull": [
"{Ten or more Wormian bones|A few Wormian bones|No Wormian bones} in the lambdoid sutures.",
"{Từ mười xương Wormian trở lên|Vài xương Wormian|Không có xương Wormian} ở khớp lambda."
]
},
"drop": [],
"end": [
[
"Findings in keeping with osteogenesis imperfecta. Genetic confirmation; consider abuse only if the pattern does not fit.",
"Hình ảnh phù hợp bệnh tạo xương bất toàn. Xác nhận bằng xét nghiệm gen; chỉ nghĩ đến bạo hành nếu kiểu tổn thương không phù hợp."
]
]
},
{
"id": "survey",
"exam": "xr-survey",
"name": [
"Dysplasia survey, pattern not yet clear",
"Chụp xương toàn thân, chưa rõ kiểu loạn sản"
],
"set": {
"spine": [
"Vertebral bodies {flattened (platyspondyly)|normal height}.",
"Thân đốt sống {dẹt (platyspondyly)|chiều cao bình thường}."
],
"metaphyses": [
"Metaphyses {irregular and flared|normal}; epiphyses {small and irregular|normal}.",
"Hành xương {không đều, loe|bình thường}; đầu xương {nhỏ, không đều|bình thường}."
]
},
"drop": [],
"end": [
[
"Skeletal dysplasia with {spondylo-epiphyseal|metaphyseal} involvement; pattern to be matched with genetic testing.",
"Loạn sản xương tổn thương {cột sống và đầu xương|hành xương}; cần đối chiếu xét nghiệm gen."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Short stature with disproportion, abnormal limbs at birth, or repeated fractures with little trauma.",
"Thấp lùn không cân đối, chi bất thường lúc sinh, hoặc gãy xương nhiều lần với chấn thương nhẹ."
]
},
{
"kind": "next",
"text": [
"When a skeletal dysplasia is suspected, a skeletal survey should be performed.",
"Khi nghi loạn sản xương, cần chụp xương toàn thân."
],
"ref": "26138847",
"quote": "When an SD is suspected, a standard series of radiographs, collectively known as a skeletal survey, should be performed."
},
{
"kind": "cut",
"text": [
"Diagnosis depends on pattern recognition with a systematic review of the images.",
"Chẩn đoán dựa vào nhận diện kiểu hình bằng cách xem phim có hệ thống."
],
"ref": "26138847",
"quote": "The diagnosis of individual conditions is highly dependent on radiographic pattern recognition, which is achieved through a systematic review of the images"
},
{
"kind": "epi",
"text": [
"Achondroplasia is the most common non-lethal skeletal dysplasia.",
"Bất sản sụn là loạn sản xương không gây chết thường gặp nhất."
],
"ref": "17224659",
"quote": "The most common nonlethal skeletal dysplasia, achondroplasia presents a distinct clinical picture evident at birth."
},
{
"kind": "cut",
"text": [
"Features include short limbs, a large head with frontal bossing, trident hands and thoracolumbar kyphosis.",
"Đặc điểm gồm chi ngắn, đầu to trán dô, bàn tay đinh ba và gù ngực thắt lưng."
],
"ref": "17224659",
"quote": "Characteristic features include short limbs, a relatively large head with frontal bossing and midface hypoplasia, trident hands, muscular hypotonia, and thoracolumbar kyphosis."
},
{
"kind": "cut",
"text": [
"Ten or more Wormian bones were seen in 35% of OI type I and 96% of type III.",
"Từ mười xương Wormian trở lên gặp ở 35% bệnh tạo xương bất toàn típ I và 96% típ III."
],
"ref": "20583157",
"quote": "SNWB were observed in 35% of patients with OI type I, in 96% of patients with OI type III and 78% of patients with OI type IV."
},
{
"kind": "ddx",
"text": [
"Metaphyseal corner fractures and posteromedial rib fractures are highly specific for abuse.",
"Gãy góc hành xương và gãy sườn sau trong rất đặc hiệu cho bạo hành."
],
"ref": "20544318",
"quote": "Injuries that are highly specific for the diagnosis of abuse include metaphyseal corner fractures, posteromedial rib fractures, and sternal, scapular, and spinous process fractures."
}
],
"see": []
},
{
"id": "spleen",
"region": "gi",
"urgent": 1,
"name": [
"Splenomegaly and focal splenic lesions",
"Lách to và tổn thương khu trú ở lách"
],
"also": "lách to; nang lách; u máu lách; lách lang thang; xoắn lách; thâm nhiễm lách do lymphoma",
"fig": "pediatric splenic lesions ultrasound",
"variants": [
{
"id": "splenomegaly",
"exam": "us-abdomen",
"name": [
"Splenomegaly",
"Lách to"
],
"set": {
"spleen": [
"Spleen enlarged, length {len} mm (upper limit for age {len2} mm), homogeneous{|, with {n} hypoechoic nodules up to {size} mm}.",
"Lách to, dài {len} mm (giới hạn trên theo tuổi {len2} mm), đồng nhất{|, có {n} nốt giảm âm tới {size} mm}."
],
"liver": [
"Liver {normal|enlarged}. Portal vein flow {hepatopetal|abnormal}.",
"Gan {bình thường|to}. Dòng tĩnh mạch cửa {hướng gan|bất thường}."
]
},
"drop": [],
"end": [
[
"Splenomegaly{|, with focal nodules suggesting infiltration (lymphoma or leukaemia)}. Correlate with blood count.",
"Lách to{|, có nốt khu trú gợi ý thâm nhiễm (lymphoma hoặc bạch cầu cấp)}. Đối chiếu công thức máu."
]
]
},
{
"id": "cyst",
"exam": "us-abdomen",
"name": [
"Splenic cyst",
"Nang lách"
],
"set": {
"spleen": [
"{Simple anechoic|Septated} cyst {size} mm in the {upper pole|hilum|lower pole} of the spleen{|, with fine wall calcification}.",
"Nang {trong đơn thuần|có vách} {size} mm ở {cực trên|rốn lách|cực dưới} lách{|, có vôi hóa mảnh ở thành}."
]
},
"drop": [],
"end": [
[
"Splenic cyst {size} mm. Under 5 cm: ultrasound follow-up; larger or symptomatic cysts are treated surgically.",
"Nang lách {size} mm. Dưới 5 cm: siêu âm theo dõi; nang lớn hơn hoặc có triệu chứng được điều trị phẫu thuật."
]
]
},
{
"id": "wandering",
"exam": "us-abdomen",
"name": [
"Wandering spleen with torsion",
"Lách lang thang xoắn"
],
"set": {
"spleen": [
"Spleen not in the left upper quadrant; enlarged spleen {len} mm in the {mid|lower} abdomen, {heterogeneous|homogeneous}, {absent|reduced} hilar flow, whirlpool of the pedicle.",
"Không thấy lách ở hạ sườn trái; lách to {len} mm ở bụng {giữa|dưới}, {không đồng nhất|đồng nhất}, tưới máu rốn lách {mất|giảm}, cuống xoắn hình xoáy."
]
},
"drop": [],
"end": [
[
"Wandering spleen with torsion of its pedicle. Urgent surgical review.",
"Lách lang thang xoắn cuống. Hội chẩn ngoại khoa khẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A palpable spleen, low blood counts, fever or abdominal pain, or a lesion found by chance.",
"Sờ thấy lách, giảm các dòng tế bào máu, sốt hoặc đau bụng, hoặc tổn thương phát hiện tình cờ."
]
},
{
"kind": "cut",
"text": [
"Measure splenic length on a coronal view through the hilum during quiet breathing.",
"Đo chiều dài lách trên mặt cắt đứng ngang qua rốn lách khi trẻ thở đều."
],
"ref": "2048509",
"quote": "Splenic size was measured by obtaining a coronal view that included the hilum, while the patient was breathing quietly."
},
{
"kind": "cut",
"text": [
"Upper limits: 6.0 cm at 3 months, 7.0 cm at 12 months, 8.0 cm at 2 years and 9.0 cm at 4 years.",
"Giới hạn trên: 6,0 cm lúc 3 tháng, 7,0 cm lúc 12 tháng, 8,0 cm lúc 2 tuổi và 9,0 cm lúc 4 tuổi."
],
"ref": "2048509",
"quote": "splenic length no greater than 6.0 cm at 3 months, 6.5 cm at 6 months, and 7.0 cm at 12 months, 8.0 cm at 2 years, 9.0 at 4 years"
},
{
"kind": "epi",
"text": [
"Most paediatric splenic lesions are benign and incidental; cysts are commonest.",
"Phần lớn tổn thương lách ở trẻ là lành tính và tình cờ; nang thường gặp nhất."
],
"ref": "33661318",
"quote": "The majority of pediatric splenic lesions are benign and detected incidentally, and the most common benign lesions are cysts, followed by hemangiomas and lymphatic malformations."
},
{
"kind": "ddx",
"text": [
"Most splenic malignancies in children are secondary to leukaemia or lymphoma.",
"Phần lớn tổn thương ác tính ở lách trẻ em là thứ phát do bạch cầu cấp hoặc lymphoma."
],
"ref": "33661318",
"quote": "Most of the splenic malignancies in children are secondary to leukemia or lymphoma."
},
{
"kind": "next",
"text": [
"Cysts under 5 cm can be followed with ultrasound; symptomatic or growing cysts need surgery.",
"Nang dưới 5 cm có thể theo dõi bằng siêu âm; nang có triệu chứng hoặc lớn dần cần phẫu thuật."
],
"ref": "21195332",
"quote": "Smaller cysts (< 5 cm diameter) can be treated conservatively with regular ultrasound follow up, but if they become symptomatic or progress in size, surgical intervention is indicated."
},
{
"kind": "trap",
"text": [
"Splenomegaly in a wandering spleen usually comes from torsion and sequestration.",
"Lách to trong lách lang thang thường do xoắn cuống và ứ máu."
],
"ref": "1411897",
"quote": "Splenomegaly is usually a result of torsion of the pedicle and splenic sequestration."
},
{
"kind": "trap",
"text": [
"Accessory spleen is not a mass; a lobulated spleen can look like a lesion.",
"Lách phụ không phải là khối; lách có khía múi có thể giống tổn thương."
]
}
],
"see": []
},
{
"id": "retinoblastoma",
"region": "head",
"urgent": 2,
"name": [
"Retinoblastoma",
"U nguyên bào võng mạc"
],
"also": "u nguyên bào võng mạc; ánh đồng tử trắng; leukocoria; xâm lấn thần kinh thị; u nguyên bào võng mạc ba bên",
"fig": "retinoblastoma MRI",
"variants": [
{
"id": "us",
"exam": "us-eye",
"name": [
"Ocular ultrasound",
"Siêu âm nhãn cầu"
],
"set": {
"right": [
"{Right|Left} globe: echogenic intraocular mass {size} mm arising from the retina with {dense calcification and shadowing|little calcification}{|, vitreous seeding}.",
"Nhãn cầu {phải|trái}: khối tăng âm trong nhãn cầu {size} mm xuất phát từ võng mạc, {vôi hóa dày đặc kèm bóng lưng|ít vôi hóa}{|, có gieo rắc vào dịch kính}."
],
"left": [
"The other globe {normal|with a smaller lesion {size2} mm}.",
"Nhãn cầu còn lại {bình thường|có tổn thương nhỏ hơn {size2} mm}."
]
},
"drop": [],
"end": [
[
"Calcified intraocular mass, retinoblastoma most likely{|; bilateral}. MRI of the orbits and brain; avoid CT.",
"Khối trong nhãn cầu có vôi hóa, nghĩ nhiều u nguyên bào võng mạc{|; hai bên}. Đề nghị cộng hưởng từ hốc mắt và não; tránh CLVT."
]
]
},
{
"id": "mri",
"exam": "mr-brain",
"name": [
"MRI staging",
"Cộng hưởng từ đánh giá giai đoạn"
],
"set": {
"technique": [
"High-resolution orbital MRI with surface coils, T2, gradient-echo and post-contrast T1, plus brain.",
"Cộng hưởng từ hốc mắt độ phân giải cao với cuộn bề mặt, T2, gradient-echo và T1 sau tiêm thuốc, kèm não."
],
"cortex": [
"{Right|Left} intraocular tumour {size} mm with signal voids from calcification; {no optic nerve invasion|enhancement of the optic nerve beyond the lamina cribrosa}; {no choroidal invasion|focal choroidal enhancement}. Brain parenchyma otherwise normal.",
"U trong nhãn cầu {phải|trái} {size} mm có vùng mất tín hiệu do vôi hóa; {không xâm lấn thần kinh thị|thần kinh thị ngấm thuốc sau lá sàng}; {không xâm lấn hắc mạc|hắc mạc ngấm thuốc khu trú}. Phần còn lại của nhu mô não bình thường."
],
"deep": [
"Pineal gland {normal|enlarged, {size2} mm}. Basal ganglia and thalami normal.",
"Tuyến tùng {bình thường|to, {size2} mm}. Nhân nền và đồi thị bình thường."
]
},
"drop": [],
"end": [
[
"Retinoblastoma {without|with} MRI risk factors for spread{|; pineal mass suggesting trilateral disease}.",
"U nguyên bào võng mạc {không có|có} yếu tố nguy cơ lan tràn trên cộng hưởng từ{|; khối tuyến tùng gợi ý thể ba bên}."
]
]
},
{
"id": "pineal",
"exam": "mr-brain",
"name": [
"Pineal screening in hereditary disease",
"Tầm soát tuyến tùng ở thể di truyền"
],
"set": {
"deep": [
"Pineal gland {normal|cystic, {size} mm, thin wall|solid or thick-walled, {size} mm}. Basal ganglia and thalami normal.",
"Tuyến tùng {bình thường|dạng nang {size} mm, thành mỏng|đặc hoặc thành dày {size} mm}. Nhân nền và đồi thị bình thường."
]
},
"drop": [],
"end": [
[
"{No pineal lesion|Pineal cyst; follow-up, as trilateral tumours can look cystic|Pineal mass suspicious of trilateral retinoblastoma}.",
"{Không có tổn thương tuyến tùng|Nang tuyến tùng; cần theo dõi vì u ba bên có thể dạng nang|Khối tuyến tùng nghi u nguyên bào võng mạc ba bên}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A white pupillary reflex (leukocoria), new squint or red painful eye in a child under 5, or screening in a family with retinoblastoma.",
"Ánh đồng tử trắng, lác mới xuất hiện hoặc mắt đỏ đau ở trẻ dưới 5 tuổi, hoặc tầm soát trong gia đình có u nguyên bào võng mạc."
]
},
{
"kind": "cut",
"text": [
"Ultrasound detected calcification in 95.23% of eyes.",
"Siêu âm phát hiện vôi hóa ở 95,23% nhãn cầu."
],
"ref": "19617447",
"quote": "Ultrasonography detected calcifications in 20 of 21 eyes (95.23%)."
},
{
"kind": "trap",
"text": [
"CT radiation should be avoided, especially in hereditary retinoblastoma.",
"Nên tránh tia xạ của CLVT, nhất là ở u nguyên bào võng mạc thể di truyền."
],
"ref": "25523593",
"quote": "Although CT is considered superior in detecting calcification, its ionizing radiation, especially in patients with hereditary retinoblastoma, should be avoided."
},
{
"kind": "next",
"text": [
"Funduscopy, ultrasound and high-resolution MRI with gradient echo should be the standard approach.",
"Soi đáy mắt, siêu âm và cộng hưởng từ độ phân giải cao có chuỗi gradient-echo nên là cách tiếp cận chuẩn."
],
"ref": "25523593",
"quote": "The combination of funduscopy, sonography, and high-resolution MR imaging with gradient-echo sequences should become the standard diagnostic approach for retinoblastoma."
},
{
"kind": "next",
"text": [
"High-resolution MRI is recommended to assess metastatic risk factors.",
"Cộng hưởng từ độ phân giải cao được khuyến cáo để đánh giá yếu tố nguy cơ di căn."
],
"ref": "25964026",
"quote": "High-resolution magnetic resonance imaging (MRI) is recommended for the evaluation of metastatic risk factors in children with retinoblastoma according to recent guidelines."
},
{
"kind": "epi",
"text": [
"Of trilateral tumours, 78% were pineal and 22% suprasellar.",
"Trong u ba bên, 78% ở tuyến tùng và 22% ở trên yên."
],
"ref": "22802019",
"quote": "Of 18 intracranial tumors, 78 % were located in the pineal gland and 22 % suprasellar."
},
{
"kind": "trap",
"text": [
"Trilateral tumours are often cystic and can be mistaken for benign pineal cysts.",
"U ba bên thường dạng nang và có thể bị nhầm với nang tuyến tùng lành tính."
],
"ref": "22802019",
"quote": "TRb mainly develops in the pineal gland and frequently presents with a cystic appearance that could be misinterpreted as benign pineal cysts."
},
{
"kind": "ddx",
"text": [
"Coats disease (no calcification, subretinal exudate), persistent fetal vasculature (small eye), toxocara granuloma, retinopathy of prematurity.",
"Bệnh Coats (không vôi hóa, dịch tiết dưới võng mạc), tồn lưu hệ mạch bào thai (nhãn cầu nhỏ), u hạt do toxocara, bệnh võng mạc trẻ đẻ non."
]
}
],
"see": []
},
{
"id": "tarsal-coalition",
"region": "msk",
"urgent": 1,
"name": [
"Tarsal coalition",
"Dính khối xương cổ chân"
],
"also": "dính khối xương cổ chân; dính gót ghe; dính sên gót; dấu mũi thú ăn kiến; dấu chữ C; bàn chân bẹt cứng",
"fig": "tarsal coalition CT MRI",
"variants": [
{
"id": "cn",
"exam": "xr-bone",
"name": [
"Calcaneonavicular coalition",
"Dính xương gót - xương ghe"
],
"set": {
"bone": [
"Oblique foot view: elongated anterior process of the calcaneus reaching the navicular (anteater nose sign), {bony bridge|narrow irregular joint suggesting fibrous or cartilaginous union}.",
"Phim chếch bàn chân: mỏm trước xương gót dài chạm xương ghe (dấu mũi thú ăn kiến), {có cầu xương|khe khớp hẹp, không đều gợi ý dính sợi hoặc sụn}."
]
},
"drop": [],
"end": [
[
"Calcaneonavicular coalition, {osseous|non-osseous}. Half are bilateral: examine the other foot.",
"Dính xương gót - xương ghe, {dính xương|không phải dính xương}. Một nửa là hai bên: cần khám bàn chân còn lại."
]
]
},
{
"id": "tc",
"exam": "xr-bone",
"name": [
"Talocalcaneal coalition: secondary signs",
"Dính xương sên - xương gót: dấu hiệu gián tiếp"
],
"set": {
"bone": [
"Lateral ankle view: {C sign along the sustentaculum tali|talar beak|short talar neck}; middle subtalar facet not clearly seen.",
"Phim nghiêng cổ chân: {dấu chữ C dọc mỏm chân đế sên|mỏ xương sên|cổ xương sên ngắn}; diện khớp dưới sên giữa không thấy rõ."
]
},
"drop": [],
"end": [
[
"Signs suggesting talocalcaneal coalition. CT or MRI to confirm and show the extent.",
"Dấu hiệu gợi ý dính xương sên - xương gót. Đề nghị CLVT hoặc cộng hưởng từ để xác định và đánh giá mức độ."
]
]
},
{
"id": "mri",
"exam": "mr-msk",
"name": [
"MRI",
"Cộng hưởng từ"
],
"set": {
"technique": [
"T1, PD fat-saturated and STIR sequences of both hindfeet.",
"Chuỗi T1, PD xóa mỡ và STIR hai bàn chân sau."
],
"joint": [
"{Calcaneonavicular|Talocalcaneal (middle facet)} coalition, {osseous|fibrous|cartilaginous}, {right|left|bilateral}, covering about {pct}% of the facet.",
"Dính {xương gót - xương ghe|xương sên - xương gót (diện giữa)}, {dính xương|dính sợi|dính sụn}, {bên phải|bên trái|hai bên}, chiếm khoảng {pct}% diện khớp."
],
"marrow": [
"{Bone marrow oedema along the coalition margins|No marrow oedema}.",
"{Phù tủy xương dọc bờ chỗ dính|Không phù tủy xương}."
]
},
"drop": [],
"end": [
[
"{Calcaneonavicular|Talocalcaneal} coalition, {osseous|fibrous|cartilaginous}.",
"Dính {xương gót - xương ghe|xương sên - xương gót}, {dính xương|dính sợi|dính sụn}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An older child or adolescent with a painful, rigid flat foot or repeated ankle sprains.",
"Trẻ lớn hoặc trẻ vị thành niên có bàn chân bẹt cứng, đau hoặc bong gân cổ chân tái diễn."
]
},
{
"kind": "epi",
"text": [
"Half of all coalitions are bilateral.",
"Một nửa các trường hợp dính khối xương cổ chân là hai bên."
],
"ref": "11176240",
"quote": "Fifty percent of all coalitions are bilateral."
},
{
"kind": "cut",
"text": [
"Secondary signs are talar beaking, the anteater nose sign and the C sign.",
"Dấu hiệu gián tiếp là mỏ xương sên, dấu mũi thú ăn kiến và dấu chữ C."
],
"ref": "11176240",
"quote": "Secondary signs for the presence of a coalition are talar beaking, anteater nose sign, and C sign."
},
{
"kind": "cut",
"text": [
"Calcaneonavicular coalitions are readily seen on oblique radiographs.",
"Dính gót - ghe dễ thấy trên phim chếch."
],
"ref": "10715334",
"quote": "Calcaneonavicular coalitions are readily detected on oblique radiographs."
},
{
"kind": "trap",
"text": [
"Talocalcaneal coalition is harder to confirm on radiographs than other sites.",
"Dính sên - gót khó xác định trên X quang hơn các vị trí khác."
],
"ref": "10715334",
"quote": "Radiographic confirmation of talocalcaneal coalition is more difficult than for fusion at other locations, although several secondary radiographic signs may indirectly suggest the diagnosis."
},
{
"kind": "cut",
"text": [
"MRI had a cumulative sensitivity of 95.8% and specificity of 94.3%.",
"Cộng hưởng từ có độ nhạy tổng hợp 95,8% và độ đặc hiệu 94,3%."
],
"ref": "37855854",
"quote": "MRI exhibited a cumulative sensitivity and specificity of 95.8% and 94.3% with almost perfect inter-reader agreement"
},
{
"kind": "next",
"text": [
"When suspicion is high, CT remains a more cost-effective test.",
"Khi nghi ngờ nhiều, CLVT vẫn là xét nghiệm hiệu quả chi phí hơn."
],
"ref": "9716636",
"quote": "When clinical suspicion for coalition is high, CT remains a more cost-effective diagnostic modality."
},
{
"kind": "ddx",
"text": [
"Flexible flat foot (corrects on tiptoe), accessory navicular, juvenile idiopathic arthritis of the subtalar joint, osteoid osteoma.",
"Bàn chân bẹt mềm (hết khi kiễng chân), xương ghe phụ, viêm khớp tự phát thiếu niên ở khớp dưới sên, u xương dạng xương."
]
}
],
"see": []
},
{
"id": "lymphatic-malformation",
"region": "msk",
"urgent": 1,
"name": [
"Lymphatic malformation",
"Dị dạng bạch huyết"
],
"also": "dị dạng bạch huyết; u bạch huyết dạng nang; nang bạch huyết; dị dạng mạch máu dòng chậm; ISSVA",
"fig": "lymphatic malformation MRI ultrasound",
"variants": [
{
"id": "macrocystic",
"exam": "us-soft",
"name": [
"Macrocystic",
"Thể nang lớn"
],
"set": {
"mass": [
"Multiloculated cystic lesion {size} mm in the {neck|axilla|chest wall|limb}, thin septa, {anechoic|with fluid-fluid levels from bleeding} content, transspatial, compressible.",
"Tổn thương dạng nang nhiều thùy {size} mm ở {cổ|nách|thành ngực|chi}, vách mỏng, dịch {trong|có mức dịch - dịch do chảy máu}, lan qua nhiều khoang, ép được."
],
"flow": [
"Flow only in the septa; no flow in the cysts.",
"Chỉ có dòng chảy ở vách; không có dòng chảy trong nang."
]
},
"drop": [],
"end": [
[
"Macrocystic lymphatic malformation{| with internal bleeding}. MRI for extent; sclerotherapy can be considered.",
"Dị dạng bạch huyết thể nang lớn{|, có chảy máu trong nang}. Đề nghị cộng hưởng từ đánh giá lan rộng; có thể cân nhắc tiêm xơ."
]
]
},
{
"id": "microcystic",
"exam": "us-soft",
"name": [
"Microcystic",
"Thể nang nhỏ"
],
"set": {
"mass": [
"Ill-defined echogenic infiltrative lesion {size} mm in the {subcutaneous tissue|muscle} with tiny cysts, no solid enhancing mass.",
"Tổn thương tăng âm thâm nhiễm, bờ không rõ {size} mm ở {mô dưới da|cơ}, có các nang rất nhỏ, không có khối đặc."
],
"flow": [
"Little flow; no high-flow vessels.",
"Ít tưới máu; không có mạch dòng cao."
]
},
"drop": [],
"end": [
[
"Microcystic lymphatic malformation. MRI for extent.",
"Dị dạng bạch huyết thể nang nhỏ. Đề nghị cộng hưởng từ đánh giá lan rộng."
]
]
},
{
"id": "mri",
"exam": "mr-msk",
"name": [
"MRI",
"Cộng hưởng từ"
],
"set": {
"technique": [
"T1, fat-saturated T2 and post-contrast sequences.",
"Chuỗi T1, T2 xóa mỡ và chuỗi sau tiêm thuốc."
],
"soft": [
"T2 bright multicystic lesion {size} mm at {level} with {thin septal and wall enhancement only|enhancing solid venous parts and phleboliths}{|, fluid-fluid levels}.",
"Tổn thương nhiều nang tăng tín hiệu T2 {size} mm tại {level}, {chỉ ngấm thuốc ở vách và thành|có phần tĩnh mạch đặc ngấm thuốc và sỏi tĩnh mạch}{|, có mức dịch - dịch}."
]
},
"drop": [],
"end": [
[
"{Lymphatic malformation|Combined venous and lymphatic malformation} at {level}.",
"{Dị dạng bạch huyết|Dị dạng phối hợp tĩnh mạch - bạch huyết} tại {level}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A soft painless swelling present from birth or found in infancy, which may enlarge suddenly with infection or bleeding.",
"Khối mềm không đau có từ khi sinh hoặc phát hiện ở nhũ nhi, có thể to nhanh khi nhiễm trùng hoặc chảy máu."
]
},
{
"kind": "cut",
"text": [
"Vascular malformations are classed by dominant vessel: capillary, venous, lymphatic, arteriovenous or combined.",
"Dị dạng mạch máu được phân loại theo loại mạch chiếm ưu thế: mao mạch, tĩnh mạch, bạch huyết, động tĩnh mạch hoặc phối hợp."
],
"ref": "29874693",
"quote": "vascular malformations increase in size and are subdivided into capillary, venous, lymphatic, arterio-venous and combined malformations, depending on their dominant vasculature"
},
{
"kind": "epi",
"text": [
"Venous malformations are 70% of vascular anomalies and lymphatic malformations 12%.",
"Dị dạng tĩnh mạch chiếm 70% bất thường mạch máu và dị dạng bạch huyết 12%."
],
"ref": "29874693",
"quote": "venous malformations are the most common representative of vascular anomalies (70 %), followed by lymphatic malformations (12 %)"
},
{
"kind": "ddx",
"text": [
"Fluid-fluid levels are uncommon in venous malformations and common in lymphatic malformations.",
"Mức dịch - dịch ít gặp trong dị dạng tĩnh mạch và thường gặp trong dị dạng bạch huyết."
],
"ref": "30089411",
"quote": "Fluid-fluid levels (FFLs) are uncommon in VMs and common in lymphatic malformations (LMs)."
},
{
"kind": "cut",
"text": [
"Venous malformations typically show central enhancement on delayed images.",
"Dị dạng tĩnh mạch thường ngấm thuốc trung tâm ở thì muộn."
],
"ref": "30089411",
"quote": "VMs typically demonstrate central enhancement on delayed-contrast imaging."
},
{
"kind": "cut",
"text": [
"Lymphatic malformations showed peripheral enhancement of cyst walls.",
"Dị dạng bạch huyết ngấm thuốc viền thành nang."
],
"ref": "33003248",
"quote": "Lymphatic malformations showed peripheral contrast enhancement of cyst walls in the volume interpolated GRE."
},
{
"kind": "trap",
"text": [
"Unlike haemangiomas, these malformations grow with the child and never involute.",
"Khác với u máu, các dị dạng này lớn theo trẻ và không bao giờ tự thoái triển."
],
"ref": "18025517",
"quote": "Unlike hemangiomas, venous-lymphatic malformations grow with the patient and never involute spontaneously."
},
{
"kind": "next",
"text": [
"Report size, spaces involved, macrocystic or microcystic pattern and relation to airway, nerves and vessels, which guide sclerotherapy or surgery.",
"Ghi rõ kích thước, các khoang liên quan, kiểu nang lớn hay nang nhỏ và liên quan với đường thở, thần kinh, mạch máu, để định hướng tiêm xơ hay phẫu thuật."
]
}
],
"see": []
}
],
"refs": {
"20440613": {
"title": "Lumbar spondylolysis: a review.",
"authors": "Leone A, Cianfoni A, Cerase A, et al.",
"journal": "Skeletal Radiol",
"year": "2011",
"doi": "10.1007/s00256-010-0942-0"
},
"28259272": {
"title": "Current Evidence Regarding Diagnostic Imaging Methods for Pediatric Lumbar Spondylolysis: A Report From the Scoliosis Research Society Evidence-Based Medicine Committee.",
"authors": "Ledonio CG, Burton DC, Crawford CH, et al.",
"journal": "Spine Deform",
"year": "2017",
"doi": "10.1016/j.jspd.2016.10.006"
},
"24978120": {
"title": "Use of magnetic resonance imaging in the evaluation of spondylolysis.",
"authors": "Rush JK, Astur N, Scott S, et al.",
"journal": "J Pediatr Orthop",
"year": "2015",
"doi": "10.1097/BPO.0000000000000244"
},
"23136176": {
"title": "Diagnosis of radiographically occult lumbar spondylolysis in young athletes by magnetic resonance imaging.",
"authors": "Kobayashi A, Kobayashi T, Kato K, et al.",
"journal": "Am J Sports Med",
"year": "2013",
"doi": "10.1177/0363546512464946"
},
"27747454": {
"title": "Non-invasive imaging cannot replace formal angiography in the diagnosis of renovascular hypertension.",
"authors": "Trautmann A, Roebuck DJ, McLaren CA, et al.",
"journal": "Pediatr Nephrol",
"year": "2017",
"doi": "10.1007/s00467-016-3501-7"
},
"30779189": {
"title": "Diagnostic Role of Renal Doppler Ultrasound and Plasma Renin Activity as Screening Tools for Renovascular Hypertension in Children.",
"authors": "Lee S, Choi YH, Cho YJ, et al.",
"journal": "J Ultrasound Med",
"year": "2019",
"doi": "10.1002/jum.14966"
},
"18320235": {
"title": "Idiopathic mid-aortic syndrome in children.",
"authors": "Sethna CB, Kaplan BS, Cahill AM, et al.",
"journal": "Pediatr Nephrol",
"year": "2008",
"doi": "10.1007/s00467-008-0767-4"
},
"16731890": {
"title": "Evaluation of renal artery stenosis with velocity parameters of Doppler sonography.",
"authors": "Li JC, Wang L, Jiang YX, et al.",
"journal": "J Ultrasound Med",
"year": "2006",
"doi": "10.7863/jum.2006.25.6.735"
},
"11112814": {
"title": "Breast US in children and adolescents.",
"authors": "Garcia CJ, Espinoza A, Dinamarca V, et al.",
"journal": "Radiographics",
"year": "2000",
"doi": "10.1148/radiographics.20.6.g00nv171605"
},
"26164440": {
"title": "Ultrasound of pediatric breast masses: what to do with lumps and bumps.",
"authors": "Valeur NS, Rahbar H, Chapman T",
"journal": "Pediatr Radiol",
"year": "2015",
"doi": "10.1007/s00247-015-3402-0"
},
"19448124": {
"title": "From the archives of the AFIP: breast masses in children and adolescents: radiologic-pathologic correlation.",
"authors": "Chung EM, Cube R, Hall GJ, et al.",
"journal": "Radiographics",
"year": "2009",
"doi": "10.1148/rg.293095010"
},
"30476459": {
"title": "Management of Palpable Pediatric Breast Masses With Ultrasound Characteristics of Fibroadenoma: A More Conservative Approach.",
"authors": "Omar L, Gleason MK, Pfeifer CM, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2019",
"doi": "10.2214/AJR.17.19482"
},
"26138847": {
"title": "Skeletal Dysplasias: An Overview.",
"authors": "Offiah AC",
"journal": "Endocr Dev",
"year": "2015",
"doi": "10.1159/000381051"
},
"17224659": {
"title": "Advances in understanding etiology of achondroplasia and review of management.",
"authors": "Carter EM, Davis JG, Raggio CL",
"journal": "Curr Opin Pediatr",
"year": "2007",
"doi": "10.1097/MOP.0b013e328013e3d9"
},
"20583157": {
"title": "Wormian bones in osteogenesis imperfecta: Correlation to clinical findings and genotype.",
"authors": "Semler O, Cheung MS, Glorieux FH, et al.",
"journal": "Am J Med Genet A",
"year": "2010",
"doi": "10.1002/ajmg.a.33448"
},
"20544318": {
"title": "The radiographic approach to child abuse.",
"authors": "Dwek JR",
"journal": "Clin Orthop Relat Res",
"year": "2011",
"doi": "10.1007/s11999-010-1414-5"
},
"2048509": {
"title": "Normal splenic size in infants and children: sonographic measurements.",
"authors": "Rosenberg HK, Markowitz RI, Kolberg H, et al.",
"journal": "AJR Am J Roentgenol",
"year": "1991",
"doi": "10.2214/ajr.157.1.2048509"
},
"33661318": {
"title": "Imaging findings of benign and malignant pediatric splenic lesions.",
"authors": "Ozkale Yavuz O, Ozcan HN, Oguz B, et al.",
"journal": "Abdom Radiol (NY)",
"year": "2021",
"doi": "10.1007/s00261-021-03004-z"
},
"21195332": {
"title": "Nonparasitic splenic cysts in children: Current status.",
"authors": "Sinha CK, Agrawal M",
"journal": "Surgeon",
"year": "2011",
"doi": "10.1016/j.surge.2010.08.005"
},
"1411897": {
"title": "The wandering spleen.",
"authors": "Buehner M, Baker MS",
"journal": "Surg Gynecol Obstet",
"year": "1992",
"doi": ""
},
"19617447": {
"title": "Is CT still useful in the study protocol of retinoblastoma?",
"authors": "Galluzzi P, Hadjistilianou T, Cerase A, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "2009",
"doi": "10.3174/ajnr.A1716"
},
"25523593": {
"title": "Detection of calcifications in retinoblastoma using gradient-echo MR imaging sequences: comparative study between in vivo MR imaging and ex vivo high-resolution CT.",
"authors": "Rodjan F, de Graaf P, van der Valk P, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "2015",
"doi": "10.3174/ajnr.A4163"
},
"25964026": {
"title": "High-resolution MRI using orbit surface coils for the evaluation of metastatic risk factors in 143 children with retinoblastoma: Part 2: new vs. old imaging concept.",
"authors": "Sirin S, Schlamann M, Metz KA, et al.",
"journal": "Neuroradiology",
"year": "2015",
"doi": "10.1007/s00234-015-1538-0"
},
"22802019": {
"title": "Trilateral retinoblastoma: neuroimaging characteristics and value of routine brain screening on admission.",
"authors": "Rodjan F, de Graaf P, Brisse HJ, et al.",
"journal": "J Neurooncol",
"year": "2012",
"doi": "10.1007/s11060-012-0922-4"
},
"11176240": {
"title": "Tarsal coalition.",
"authors": "Bohne WH",
"journal": "Curr Opin Pediatr",
"year": "2001",
"doi": "10.1097/00008480-200102000-00005"
},
"10715334": {
"title": "Congenital tarsal coalition: multimodality evaluation with emphasis on CT and MR imaging.",
"authors": "Newman JS, Newberg AH",
"journal": "Radiographics",
"year": "2000",
"doi": "10.1148/radiographics.20.2.g00mc03321"
},
"9716636": {
"title": "Tarsal coalition: a blinded comparison of MRI and CT.",
"authors": "Emery KH, Bisset GS, Johnson ND, et al.",
"journal": "Pediatr Radiol",
"year": "1998",
"doi": "10.1007/s002470050430"
},
"37855854": {
"title": "How accurate is MRI for diagnosing tarsal coalitions? A retrospective diagnostic accuracy study.",
"authors": "Marth AA, Feuerriegel GC, Marcus RP, et al.",
"journal": "Eur Radiol",
"year": "2024",
"doi": "10.1007/s00330-023-10304-z"
},
"29874693": {
"title": "Vascular Anomalies (Part I): Classification and Diagnostics of Vascular Anomalies.",
"authors": "Sadick M, Muller-Wille R, Wildgruber M, et al.",
"journal": "Rofo",
"year": "2018",
"doi": "10.1055/a-0620-8925"
},
"30089411": {
"title": "Revisiting classic MRI findings of venous malformations: Changes in protocols may lead to potential misdiagnosis.",
"authors": "Alexander MD, Hughes N, Cooke DL, et al.",
"journal": "Neuroradiol J",
"year": "2018",
"doi": "10.1177/1971400918791787"
},
"33003248": {
"title": "3T MRI of Peripheral Vascular Malformations: Characteristics and Comparison of Two Fat-Saturated sequences: Short Tau Inversion Recovery Versus Three-Dimensional High-Resolution Volume Interpolated Gradient Recalled Echo.",
"authors": "Hohn F, Hammer S, Fellner C, et al.",
"journal": "Rofo",
"year": "2021",
"doi": "10.1055/a-1253-8422"
},
"18025517": {
"title": "From the archives of the AFIP: Pediatric orbit tumors and tumorlike lesions: nonosseous lesions of the extraocular orbit.",
"authors": "Chung EM, Smirniotopoulos JG, Specht CS, et al.",
"journal": "Radiographics",
"year": "2007",
"doi": "10.1148/rg.276075138"
}
}
});
