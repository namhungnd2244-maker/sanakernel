// Report templates, batch 5: spine, head and neck, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 5,
"prepared": "2026-12-27",
"exams": [
{
"id": "xr-neck",
"mod": "xr",
"name": [
"LATERAL SOFT-TISSUE NECK RADIOGRAPH",
"X QUANG MÔ MỀM CỔ NGHIÊNG"
],
"lines": [
[
"technique",
[
"Lateral view of the neck, in inspiration, neck extended.",
"Phim cổ nghiêng, hít vào, cổ ngửa."
]
],
[
"epiglottis",
[
"Epiglottis thin, aryepiglottic folds not thickened.",
"Nắp thanh môn mảnh, nếp phễu - nắp thanh môn không dày."
]
],
[
"subglottis",
[
"Subglottic airway and trachea of normal calibre.",
"Hạ thanh môn và khí quản khẩu kính bình thường."
]
],
[
"prevertebral",
[
"Prevertebral soft tissue {size} mm at C2, within normal limits for age.",
"Mô mềm trước cột sống {size} mm ngang C2, trong giới hạn bình thường theo tuổi."
]
],
[
"adenoids",
[
"Adenoids and palatine tonsils not enlarged for age.",
"VA và amidan khẩu cái không to so với tuổi."
]
],
[
"foreign",
[
"No radiopaque foreign body.",
"Không có dị vật cản quang."
]
]
],
"end": [
[
"No abnormality seen on the lateral neck radiograph.",
"Chưa phát hiện bất thường trên phim mô mềm cổ nghiêng."
]
]
},
{
"id": "xr-cspine",
"mod": "xr",
"name": [
"CERVICAL SPINE RADIOGRAPHS",
"X QUANG CỘT SỐNG CỔ"
],
"lines": [
[
"technique",
[
"Lateral{| and frontal} views{|, with open-mouth view of the odontoid}.",
"Phim nghiêng{| và thẳng}{|, kèm phim há miệng chụp mỏm nha}."
]
],
[
"alignment",
[
"Anterior, posterior and spinolaminar lines continuous.",
"Các đường trước, sau thân đốt và đường gai - cung sau liên tục."
]
],
[
"vertebrae",
[
"Vertebral bodies: normal height for age; no fracture.",
"Thân đốt sống chiều cao bình thường theo tuổi; không vỡ xương."
]
],
[
"odontoid",
[
"Atlantodental interval {size} mm; odontoid intact.",
"Khoảng đội - mỏm nha {size} mm; mỏm nha nguyên vẹn."
]
],
[
"prevertebral",
[
"Prevertebral soft tissue not widened.",
"Mô mềm trước cột sống không dày."
]
]
],
"end": [
[
"No fracture or malalignment seen on cervical spine radiographs.",
"Không thấy vỡ xương hay lệch trục trên phim cột sống cổ."
]
]
}
],
"conditions": [
{
"id": "dysraphism",
"region": "neuro",
"urgent": 2,
"name": [
"Closed spinal dysraphism and low-lying cord",
"Tật nứt đốt sống kín và tủy bám thấp"
],
"also": "tật nứt đốt sống kín; tủy bám thấp; tủy chẻ đôi; u mỡ tủy; xoang bì; lúm đồng tiền cùng cụt; dày dây tận cùng; siêu âm cột sống sơ sinh; thoát vị tủy màng tủy; Chiari II",
"fig": "tethered cord neonatal spine ultrasound",
"variants": [
{
"id": "tethered",
"exam": "us-spine",
"name": [
"Low conus or lipoma",
"Chóp tủy thấp hoặc u mỡ"
],
"set": {
"conus": [
"Conus medullaris ends low, at the level of {level}, and lies against the {dorsal|ventral} wall of the canal.",
"Chóp tủy kết thúc thấp, ngang mức {level}, nằm sát thành {sau|trước} ống sống."
],
"cord": [
"Nerve roots and the cord {move little with breathing and crying|move normally}.",
"Rễ thần kinh và tủy sống {ít di động khi thở và khóc|di động bình thường}."
],
"filum": [
"Filum terminale thickened, {size} mm{, echogenic, suggesting a fatty filum|, not echogenic}.",
"Dây tận cùng dày {size} mm{, tăng âm, gợi ý dây tận cùng nhiễm mỡ|, không tăng âm}."
],
"canal": [
"{Echogenic mass {size2} mm attached to the conus, continuous with the subcutaneous fat|No intraspinal mass}.",
"{Khối tăng âm {size2} mm bám vào chóp tủy, liên tục với mỡ dưới da|Không có khối trong ống sống}."
]
},
"drop": [],
"end": [
[
"Low-lying conus at {level} with a thickened filum{ and an intraspinal lipoma|, without a lipoma}, in keeping with a tethered cord. MRI of the spine and neurosurgical review advised.",
"Chóp tủy bám thấp ngang {level}, dây tận cùng dày{, kèm u mỡ trong ống sống|, không có u mỡ}, phù hợp hội chứng tủy bám thấp. Đề nghị chụp cộng hưởng từ cột sống và hội chẩn phẫu thuật thần kinh."
]
]
},
{
"id": "dimple",
"exam": "us-spine",
"name": [
"Simple sacral dimple, normal ultrasound",
"Lúm đồng tiền cùng cụt đơn thuần, siêu âm bình thường"
],
"set": {
"conus": [
"Conus medullaris ends at the level of {level}, normal.",
"Chóp tủy kết thúc ngang mức {level}, bình thường."
],
"skin": [
"Skin dimple {size} mm above the anus, within the natal cleft, blind-ending; no tract to the canal.",
"Lúm da cách hậu môn {size} mm, nằm trong khe mông, có đáy; không có đường hầm vào ống sống."
]
},
"drop": [],
"end": [
[
"Simple sacral dimple with a normal spinal ultrasound. No further imaging needed.",
"Lúm đồng tiền cùng cụt đơn thuần, siêu âm cột sống bình thường. Không cần chụp thêm."
]
]
},
{
"id": "sinus",
"exam": "us-spine",
"name": [
"Dorsal dermal sinus",
"Xoang bì lưng"
],
"set": {
"skin": [
"Hypoechoic tract from a skin opening {size} mm above the natal cleft running {cranially|straight} through the subcutaneous fat {to the dura|and into the canal}.",
"Đường hầm giảm âm từ lỗ da cách khe mông {size} mm, đi {hướng lên trên|thẳng} qua mỡ dưới da {tới màng cứng|và vào trong ống sống}."
],
"canal": [
"{No intraspinal mass|Small cystic mass {size2} mm in the canal, possible dermoid}.",
"{Không có khối trong ống sống|Khối dạng nang nhỏ {size2} mm trong ống sống, có thể nang bì}."
]
},
"drop": [],
"end": [
[
"Dorsal dermal sinus{ reaching the dura| entering the spinal canal}. MRI and neurosurgical review advised, because of the risk of meningitis.",
"Xoang bì lưng{ tới màng cứng| đi vào ống sống}. Đề nghị chụp cộng hưởng từ và hội chẩn phẫu thuật thần kinh vì nguy cơ viêm màng não."
]
]
},
{
"id": "variant",
"exam": "us-spine",
"name": [
"Normal variant: filar cyst or terminal ventricle",
"Biến thể bình thường: nang dây tận cùng hoặc não thất cuối"
],
"set": {
"conus": [
"Conus medullaris ends at the level of {level}, normal.",
"Chóp tủy kết thúc ngang mức {level}, bình thường."
],
"canal": [
"{Small fusiform cyst {size} mm in the filum just below the conus|Mild dilatation of the central canal at the conus, {size} mm}. No mass.",
"{Nang hình thoi nhỏ {size} mm trong dây tận cùng ngay dưới chóp tủy|Ống trung tâm giãn nhẹ ở chóp tủy, {size} mm}. Không có khối."
]
},
"drop": [],
"end": [
[
"{Filar cyst|Terminal ventricle}, a normal variant. No follow-up needed if the conus level and cord movement are normal.",
"{Nang dây tận cùng|Não thất cuối}, biến thể bình thường. Không cần theo dõi nếu mức chóp tủy và di động tủy bình thường."
]
]
},
{
"id": "mmc",
"exam": "mr-spine",
"name": [
"Repaired myelomeningocele with Chiari II",
"Thoát vị tủy màng tủy đã mổ kèm Chiari II"
],
"set": {
"vertebrae": [
"Open posterior elements from {level} downwards.",
"Hở cung sau từ {level} trở xuống."
],
"cord": [
"Cord low and tethered at the repair site; {syrinx {size} mm from {level2}|no syrinx}.",
"Tủy bám thấp tại vị trí mổ; {rỗng tủy {size} mm từ {level2}|không rỗng tủy}."
],
"canal": [
"{No mass at the repair site|Dermoid or arachnoid cyst at the repair site}.",
"{Không có khối tại vị trí mổ|Nang bì hoặc nang màng nhện tại vị trí mổ}."
]
},
"drop": [],
"end": [
[
"Repaired lumbosacral myelomeningocele with a tethered cord{ and a syrinx|, no syrinx}. Compare with the brain MRI for hindbrain herniation and hydrocephalus.",
"Thoát vị tủy màng tủy vùng thắt lưng - cùng đã mổ, tủy bám thấp{, kèm rỗng tủy|, không rỗng tủy}. Đối chiếu cộng hưởng từ sọ não để đánh giá thoát vị não sau và não úng thủy."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A newborn with a skin marker over the lower back: a dimple, hair tuft, haemangioma, skin tag, a deviated natal cleft or a lump; ultrasound works until the posterior arches ossify, about 3 to 6 months.",
"Trẻ sơ sinh có dấu hiệu da vùng thắt lưng - cùng: lúm da, chùm lông, u máu, mẩu da thừa, lệch khe mông hoặc khối; siêu âm làm được cho đến khi cung sau cốt hóa, khoảng 3 đến 6 tháng."
]
},
{
"kind": "next",
"text": [
"Ultrasound is the first test for a newborn suspected of a spinal anomaly.",
"Siêu âm là xét nghiệm đầu tiên ở trẻ sơ sinh nghi dị tật cột sống."
],
"ref": "31270899",
"quote": "US should be considered as a first-line imaging for neonates suspected of spinal anomalies."
},
{
"kind": "epi",
"text": [
"In healthy infants with an isolated simple dimple, the risk of a significant malformation is very low.",
"Ở trẻ khỏe có lúm đồng tiền cùng cụt đơn thuần, nguy cơ dị tật đáng kể rất thấp."
],
"ref": "24996813",
"quote": "The risk of significant spinal malformations in asymptomatic, healthy infants with an isolated simple sacral dimple is exceedingly low."
},
{
"kind": "epi",
"text": [
"In another series only 1% of simple dimples had dysraphism, both tethered cords.",
"Trong một nghiên cứu khác chỉ 1% lúm đơn thuần có tật nứt đốt sống, đều là tủy bám thấp."
],
"ref": "41339293",
"quote": "Only two (1.0%) were diagnosed with dysraphism; both were found to have tethered cords."
},
{
"kind": "cut",
"text": [
"A dermal sinus carries a higher risk of cord lesions than a simple dimple.",
"Xoang bì có nguy cơ tổn thương tủy cao hơn lúm đơn thuần."
],
"ref": "29075839",
"quote": "When considering skin markers, dermal sinus correlated with higher risk of spinal cord lesions, on the other hand the presence of simple sacral dimple alone denoted a very low risk of occult spinal dysraphism."
},
{
"kind": "cut",
"text": [
"Simple dimple: under 5 mm, within 25 mm of the anus, in the midline, no other marker. A conus at or above L2 to L3 is normal; a filum over 2 mm is thick.",
"Lúm đơn thuần: dưới 5 mm, cách hậu môn dưới 25 mm, ở đường giữa, không kèm dấu hiệu da khác. Chóp tủy ngang hoặc trên L2 - L3 là bình thường; dây tận cùng trên 2 mm là dày."
]
},
{
"kind": "trap",
"text": [
"Closed dysraphism does not cause the brain signs of Chiari II, which come from leaking spinal fluid.",
"Tật nứt đốt sống kín không gây dấu hiệu sọ não của Chiari II, vốn do rò dịch tủy."
],
"ref": "28593553",
"quote": "In cases of closed SB and SB occulta, the cranial and posterior fossa features will not be present as they are not associated with leaking of spinal fluid and resultant hindbrain herniation"
},
{
"kind": "epi",
"text": [
"After fetal repair, hindbrain herniation resolved in most babies.",
"Sau phẫu thuật bào thai, thoát vị não sau hết ở phần lớn trẻ."
],
"ref": "28279990",
"quote": "Of those who underwent prenatal repair (26 grade 3, 6 grade 2), 81.3% (26/32) had resolved cerebellar ectopia postnatally."
},
{
"kind": "ddx",
"text": [
"Coccygeal pit (blind, low in the cleft), pilonidal sinus, filar cyst and terminal ventricle (normal variants), sacrococcygeal teratoma.",
"Hố xương cụt (có đáy, thấp trong khe mông), xoang lông, nang dây tận cùng và não thất cuối (biến thể bình thường), u quái cùng cụt."
]
}
],
"see": []
},
{
"id": "spine-mr",
"region": "neuro",
"urgent": 3,
"name": [
"Spine MRI: tethered cord, infection, compression",
"Cộng hưởng từ cột sống: tủy bám thấp, nhiễm trùng, chèn ép"
],
"also": "cộng hưởng từ cột sống; tủy bám thấp; u mỡ tủy; viêm đĩa đệm đốt sống; áp xe ngoài màng cứng; chèn ép tủy; u ngoài màng cứng",
"fig": "spondylodiscitis tethered cord MRI children",
"variants": [
{
"id": "tethered",
"exam": "mr-spine",
"name": [
"Tethered cord",
"Tủy bám thấp"
],
"set": {
"cord": [
"Conus low, at {level}, {stretched against the dorsal wall|in a normal position in the canal}. {Small syrinx {size} mm in the distal cord|No syrinx}.",
"Chóp tủy thấp ngang {level}, {bị kéo sát thành sau ống sống|ở vị trí bình thường trong ống sống}. {Rỗng tủy nhỏ {size} mm ở đoạn tủy dưới|Không rỗng tủy}."
],
"canal": [
"Filum terminale {thick, {size2} mm, with fat signal|thick, {size2} mm, without fat}. {No lipoma|Lipoma attached to the conus}.",
"Dây tận cùng {dày {size2} mm, có tín hiệu mỡ|dày {size2} mm, không có mỡ}. {Không có u mỡ|U mỡ bám vào chóp tủy}."
]
},
"drop": [],
"end": [
[
"Tethered cord with a low conus at {level} and a {fatty|thick} filum terminale.",
"Tủy bám thấp, chóp tủy ngang {level}, dây tận cùng {nhiễm mỡ|dày}."
]
]
},
{
"id": "lipoma",
"exam": "mr-spine",
"name": [
"Lipomyelomeningocele or lipomyelocele",
"U mỡ tủy màng tủy hoặc u mỡ tủy"
],
"set": {
"vertebrae": [
"Bony defect of the posterior elements at {level}.",
"Khuyết cung sau ngang {level}."
],
"cord": [
"Low cord ending in a lipoma at {level2}; the cord-lipoma junction lies {within|outside} the canal.",
"Tủy thấp kết thúc vào khối mỡ ngang {level2}; mặt tiếp giáp tủy - mỡ nằm {trong|ngoài} ống sống."
],
"canal": [
"Fat continuous from the subcutaneous tissue through the dural defect to the cord.",
"Mỡ liên tục từ mô dưới da qua chỗ khuyết màng cứng tới tủy."
],
"soft": [
"Subcutaneous fatty mass {size} mm over the lower back.",
"Khối mỡ dưới da {size} mm vùng thắt lưng."
]
},
"drop": [],
"end": [
[
"Spinal lipoma with a dural defect, {lipomyelocele|lipomyelomeningocele}, with a tethered cord.",
"U mỡ tủy có khuyết màng cứng, {thể u mỡ tủy|thể u mỡ tủy màng tủy}, kèm tủy bám thấp."
]
]
},
{
"id": "discitis",
"exam": "mr-spine",
"name": [
"Spondylodiscitis",
"Viêm đĩa đệm - đốt sống"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR, after contrast.",
"T1, T2 đứng dọc và ngang, STIR, sau tiêm thuốc."
],
"discs": [
"{level} disc narrowed with high T2 signal and enhancement.",
"Đĩa đệm {level} hẹp, tăng tín hiệu T2 và ngấm thuốc."
],
"vertebrae": [
"Marrow oedema and enhancement of the adjacent endplates{, with endplate erosion|, endplates intact}.",
"Phù tủy xương và ngấm thuốc ở mâm sụn kế cận{, có bào mòn mâm sụn|, mâm sụn còn nguyên}."
],
"canal": [
"{No epidural collection|Epidural enhancement with a collection {size} mm{,| without} compressing the cord}.",
"{Không có ổ tụ dịch ngoài màng cứng|Ngấm thuốc ngoài màng cứng kèm ổ tụ dịch {size} mm{,| không} chèn ép tủy}."
],
"soft": [
"{Mild paravertebral oedema|Paravertebral abscess {size2} mm}.",
"{Phù nhẹ cạnh cột sống|Áp xe cạnh cột sống {size2} mm}."
]
},
"drop": [],
"end": [
[
"Spondylodiscitis at {level}{, without epidural abscess|, with an epidural abscess}.",
"Viêm đĩa đệm - đốt sống ngang {level}{, không có áp xe ngoài màng cứng|, có áp xe ngoài màng cứng}."
]
]
},
{
"id": "compression",
"exam": "mr-spine",
"name": [
"Cord compression",
"Chèn ép tủy"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR, after contrast.",
"T1, T2 đứng dọc và ngang, STIR, sau tiêm thuốc."
],
"canal": [
"{Epidural|Paravertebral} mass {size} mm at {level}, entering the canal through the foramina, displacing and compressing the cord.",
"Khối {ngoài màng cứng|cạnh cột sống} {size} mm ngang {level}, lan vào ống sống qua lỗ liên hợp, đẩy lệch và chèn ép tủy."
],
"cord": [
"Cord {with high T2 signal at the compressed level|of normal signal}.",
"Tủy {tăng tín hiệu T2 tại vị trí bị chèn ép|tín hiệu bình thường}."
]
},
"drop": [],
"end": [
[
"Spinal cord compression at {level} by an {epidural|paravertebral} mass. Urgent oncology and neurosurgical review.",
"Chèn ép tủy ngang {level} do khối {ngoài màng cứng|cạnh cột sống}. Đề nghị hội chẩn ung bướu và phẫu thuật thần kinh khẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Back pain with fever or a limp, refusal to walk or sit, new weakness, bladder or bowel trouble, or a skin marker over the spine.",
"Đau lưng kèm sốt hoặc đi khập khiễng, không chịu đi hay ngồi, yếu chi mới xuất hiện, rối loạn tiểu tiện hoặc đại tiện, hoặc có dấu hiệu da trên cột sống."
]
},
{
"kind": "next",
"text": [
"MRI without and with contrast of the affected segment is the first test for suspected spine infection.",
"Cộng hưởng từ không và có tiêm thuốc đoạn cột sống liên quan là xét nghiệm đầu tiên khi nghi nhiễm trùng cột sống."
],
"ref": "34794603",
"quote": "With respect to the imaging evaluation of suspected spine infection, MRI without and with contrast of the affected spine segment is the initial diagnostic test of choice."
},
{
"kind": "epi",
"text": [
"Spondylodiscitis makes up 2 to 4% of childhood bone and joint infections, with vague signs.",
"Viêm đĩa đệm - đốt sống chiếm 2 đến 4% nhiễm trùng xương khớp ở trẻ, triệu chứng không đặc hiệu."
],
"ref": "27221307",
"quote": "The condition has an incidence of 2 to 4 % of all infectious skeletal diseases in children."
},
{
"kind": "cut",
"text": [
"Spinal lipomas divide into those without and those with a dural defect.",
"U mỡ tủy chia thành loại không và có khuyết màng cứng."
],
"ref": "19240974",
"quote": "The proposed classification divides congenital spinal lipomatous malformations into two broad groups: 1. Lipomas without dural defect and, 2. Lipomas with dural defect."
},
{
"kind": "ddx",
"text": [
"Discitis against tuberculous spondylitis (several levels, disc relatively spared, large cold abscess) and tumour (disc spared); compression from neuroblastoma, lymphoma, Ewing sarcoma or haematoma.",
"Viêm đĩa đệm phân biệt với lao cột sống (nhiều tầng, đĩa đệm tương đối còn, áp xe lạnh lớn) và u (không tổn thương đĩa đệm); chèn ép do u nguyên bào thần kinh, lymphoma, sarcoma Ewing hoặc máu tụ."
]
},
{
"kind": "trap",
"text": [
"In young children with discitis, radiographs are normal for the first 2 to 3 weeks; a normal radiograph does not exclude it.",
"Ở trẻ nhỏ viêm đĩa đệm, X quang bình thường trong 2 đến 3 tuần đầu; X quang bình thường không loại trừ bệnh."
]
},
{
"kind": "next",
"text": [
"Cord compression is an emergency: report the level, the length and whether the cord signal has changed, and call the team.",
"Chèn ép tủy là cấp cứu: ghi rõ tầng, chiều dài và tín hiệu tủy có thay đổi không, rồi báo ngay nhóm điều trị."
]
}
],
"see": [
"36000507"
]
},
{
"id": "myelitis",
"region": "neuro",
"urgent": 3,
"name": [
"Acute myelitis",
"Viêm tủy cấp"
],
"also": "viêm tủy cắt ngang; viêm tủy cấp; viêm tủy mềm cấp; MOG; viêm tủy dọc kéo dài; NMO; AFM; liệt mềm cấp",
"fig": "acute transverse myelitis children MRI",
"variants": [
{
"id": "atm",
"exam": "mr-spine",
"name": [
"Acute transverse myelitis",
"Viêm tủy cắt ngang cấp"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR, after contrast; brain MRI in the same session.",
"T1, T2 đứng dọc và ngang, STIR, sau tiêm thuốc; chụp cộng hưởng từ sọ não cùng lúc."
],
"cord": [
"Central T2 high signal in the cord from {level} to {level2}, over {count} vertebral segments, with {mild swelling|no swelling}, {patchy enhancement|no enhancement}.",
"Tăng tín hiệu T2 vùng trung tâm tủy từ {level} đến {level2}, dài {count} đốt sống, {phù nhẹ|không phù}, {ngấm thuốc rải rác|không ngấm thuốc}."
]
},
"drop": [],
"end": [
[
"Longitudinally extensive transverse myelitis from {level} to {level2}. Brain MRI and AQP4 and MOG antibody testing advised.",
"Viêm tủy cắt ngang dọc kéo dài từ {level} đến {level2}. Đề nghị chụp cộng hưởng từ sọ não và xét nghiệm kháng thể AQP4, MOG."
]
]
},
{
"id": "mog",
"exam": "mr-spine",
"name": [
"Myelitis with grey matter pattern (MOG antibody disease)",
"Viêm tủy kiểu chất xám (bệnh kháng thể MOG)"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR{, after contrast|}.",
"Các chuỗi xung T1, T2 đứng dọc và cắt ngang, STIR{, sau tiêm thuốc đối quang từ|}."
],
"cord": [
"T2 high signal confined to the grey matter (H shape on axial images, a line on sagittal images), from {level} to {level2}{, involving the conus|, sparing the conus}, without enhancement.",
"Tăng tín hiệu T2 chỉ ở chất xám (hình chữ H trên lát ngang, dạng đường trên lát dọc), từ {level} đến {level2}{, có tổn thương chóp tủy|, không tổn thương chóp tủy}, không ngấm thuốc."
]
},
"drop": [],
"end": [
[
"Myelitis with a grey matter pattern; MOG antibody disease is favoured. MOG antibody testing advised.",
"Viêm tủy kiểu tổn thương chất xám; nghĩ nhiều bệnh kháng thể MOG. Đề nghị xét nghiệm kháng thể MOG."
]
]
},
{
"id": "afm",
"exam": "mr-spine",
"name": [
"Acute flaccid myelitis",
"Viêm tủy mềm cấp"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR{, after contrast|}.",
"Các chuỗi xung T1, T2 đứng dọc và cắt ngang, STIR{, sau tiêm thuốc đối quang từ|}."
],
"cord": [
"T2 high signal of the anterior horns of the grey matter from {level} to {level2}, {both sides|right side|left side}; {enhancement of the ventral nerve roots|no root enhancement}.",
"Tăng tín hiệu T2 sừng trước chất xám từ {level} đến {level2}, {hai bên|bên phải|bên trái}; {rễ thần kinh trước ngấm thuốc|rễ không ngấm thuốc}."
]
},
"drop": [],
"end": [
[
"Anterior horn involvement in keeping with acute flaccid myelitis in a child with acute flaccid weakness. Respiratory sample testing for enterovirus advised.",
"Tổn thương sừng trước phù hợp viêm tủy mềm cấp ở trẻ yếu liệt mềm cấp. Đề nghị xét nghiệm enterovirus từ bệnh phẩm đường hô hấp."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with weakness, numbness, back pain or urinary retention developing over hours to days.",
"Trẻ yếu chi, tê bì, đau lưng hoặc bí tiểu xuất hiện trong vài giờ đến vài ngày."
]
},
{
"kind": "next",
"text": [
"In acute myelopathy, contrast MRI of the whole neuraxis is the key study.",
"Trong bệnh lý tủy cấp, cộng hưởng từ có tiêm thuốc toàn bộ trục thần kinh là khảo sát then chốt."
],
"ref": "25636706",
"quote": "When children present with acute myelopathy manifested by sensory, motor, or bowel and bladder symptoms, MRI of the neuraxis with contrast agent is the most important imaging study to obtain."
},
{
"kind": "cut",
"text": [
"Childhood myelitis lesions are usually central, with T2 high signal in the grey and nearby white matter.",
"Tổn thương viêm tủy ở trẻ thường ở trung tâm, tăng tín hiệu T2 ở chất xám và chất trắng lân cận."
],
"ref": "27572861",
"quote": "MRI lesions are often centrally located with high T2 signal intensity involving gray and neighboring white matter."
},
{
"kind": "next",
"text": [
"Silent brain lesions in over a third predict multiple sclerosis or NMO, so scan the brain too.",
"Tổn thương não không triệu chứng ở hơn một phần ba gợi ý xơ cứng rải rác hoặc NMO, nên chụp cả sọ não."
],
"ref": "27572861",
"quote": "Asymptomatic lesions on brain MRI are seen in more than one-third and predict MS or NMO."
},
{
"kind": "ddx",
"text": [
"Grey matter-only signal (H sign) and no enhancement favour MOG antibody myelitis.",
"Tổn thương chỉ ở chất xám (dấu H) và không ngấm thuốc gợi ý viêm tủy do kháng thể MOG."
],
"ref": "30575890",
"quote": "Magnetic resonance imaging features favoring MOG-IgG over AQP4-IgG or MS myelitis were T2-signal abnormality confined to gray matter (sagittal line and axial H sign) and lack of enhancement."
},
{
"kind": "cut",
"text": [
"Acute flaccid myelitis targets the anterior horn cells.",
"Viêm tủy mềm cấp tổn thương tế bào sừng trước."
],
"ref": "32143233",
"quote": "The primary site of injury in AFM is the anterior horn cells of the spinal cord, resulting in a motor neuronopathy."
},
{
"kind": "trap",
"text": [
"Exclude compression first: a mass, an abscess or a haematoma needs surgery, not steroids. Spinal cord infarct also restricts diffusion and starts within minutes.",
"Loại trừ chèn ép trước: khối u, áp xe hoặc máu tụ cần mổ chứ không dùng corticoid. Nhồi máu tủy cũng hạn chế khuếch tán và khởi phát trong vài phút."
]
}
],
"see": []
},
{
"id": "spine-trauma",
"region": "trauma",
"urgent": 3,
"name": [
"Spine injury in children",
"Chấn thương cột sống ở trẻ em"
],
"also": "chấn thương cột sống cổ; SCIWORA; tổn thương tủy không bất thường X quang; giả trượt C2 - C3; vỡ đốt sống; PECARN cột sống cổ",
"fig": "pediatric cervical spine injury imaging",
"variants": [
{
"id": "normal",
"exam": "xr-cspine",
"name": [
"Normal radiographs with normal variants",
"X quang bình thường kèm biến thể bình thường"
],
"set": {
"alignment": [
"{Pseudosubluxation of C2 on C3, {size2} mm, with the posterior cervical line intact|Lines continuous}.",
"{Giả trượt C2 trên C3, {size2} mm, đường cổ sau còn nguyên|Các đường liên tục}."
],
"vertebrae": [
"{Mild anterior wedging of the upper cervical bodies, normal for age|Vertebral bodies normal}. Unfused ossification centres in their expected places.",
"{Thân đốt cổ trên hơi hình chêm ra trước, bình thường theo tuổi|Thân đốt sống bình thường}. Các trung tâm cốt hóa chưa hợp nhất ở vị trí bình thường."
]
},
"drop": [],
"end": [
[
"No fracture or malalignment; {pseudosubluxation of C2 on C3, a normal finding in children|normal appearances for age}.",
"Không vỡ xương hay lệch trục; {giả trượt C2 trên C3, hình ảnh bình thường ở trẻ em|hình ảnh bình thường theo tuổi}."
]
]
},
{
"id": "fracture",
"exam": "xr-cspine",
"name": [
"Fracture or ligament injury on radiographs",
"Vỡ xương hoặc tổn thương dây chằng trên X quang"
],
"set": {
"vertebrae": [
"{Compression fracture of {level}, {size} mm loss of height|Fracture through the base of the odontoid (synchondrosis)|No visible fracture}.",
"{Vỡ lún {level}, giảm chiều cao {size} mm|Vỡ qua nền mỏm nha (sụn tiếp hợp)|Không thấy đường vỡ}."
],
"alignment": [
"{Widening of the interspinous distance at {level2}|Lines continuous}.",
"{Giãn khoảng liên gai ngang {level2}|Các đường liên tục}."
],
"prevertebral": [
"Prevertebral soft tissue {widened, {size2} mm at C2|not widened}.",
"Mô mềm trước cột sống {dày, {size2} mm ngang C2|không dày}."
]
},
"drop": [],
"end": [
[
"{Cervical spine fracture at {level}|Odontoid synchondrosis fracture|Signs of ligament injury}. CT of the injured level and MRI for the cord and ligaments advised; keep the neck immobilised.",
"{Vỡ cột sống cổ ngang {level}|Vỡ sụn tiếp hợp mỏm nha|Dấu hiệu tổn thương dây chằng}. Đề nghị chụp cắt lớp vi tính tầng tổn thương và cộng hưởng từ đánh giá tủy, dây chằng; giữ bất động cổ."
]
]
},
{
"id": "sciwora",
"exam": "mr-spine",
"name": [
"Cord injury with normal radiographs",
"Tổn thương tủy với X quang bình thường"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR and susceptibility-weighted sequences.",
"T1, T2 đứng dọc và ngang, STIR và chuỗi xung nhạy từ."
],
"cord": [
"{Cord oedema from {level} to {level2}{, with haemorrhage on susceptibility imaging|, no haemorrhage}|Normal cord signal}.",
"{Phù tủy từ {level} đến {level2}{, có xuất huyết trên chuỗi xung nhạy từ|, không xuất huyết}|Tín hiệu tủy bình thường}."
],
"soft": [
"{STIR high signal in the interspinous ligaments at {level}|Ligaments normal}.",
"{Tăng tín hiệu STIR ở dây chằng liên gai ngang {level}|Dây chằng bình thường}."
]
},
"drop": [],
"end": [
[
"{Spinal cord injury from {level} to {level2} without bony injury|No cord or ligament injury on MRI}.",
"{Tổn thương tủy từ {level} đến {level2} không kèm tổn thương xương|Không tổn thương tủy hay dây chằng trên cộng hưởng từ}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Road traffic accidents, falls from height, diving and sports; under 8 years the upper cervical spine is most often injured because the head is large and the ligaments lax.",
"Tai nạn giao thông, ngã cao, lặn và thể thao; dưới 8 tuổi tổn thương hay gặp ở cột sống cổ cao vì đầu to và dây chằng lỏng."
]
},
{
"kind": "cut",
"text": [
"Neck injuries in children are uncommon, and imaging every child exposes many to radiation for nothing.",
"Chấn thương cột sống cổ ở trẻ ít gặp, chụp mọi trẻ khiến nhiều em nhiễm xạ không cần thiết."
],
"ref": "38843852",
"quote": "Cervical spine injuries in children are uncommon but potentially devastating; however, indiscriminate neck imaging after trauma unnecessarily exposes children to ionising radiation."
},
{
"kind": "trap",
"text": [
"Decision rules are less proven in children under 8.",
"Các quy tắc quyết định chưa được chứng minh rõ ở trẻ dưới 8 tuổi."
],
"ref": "38517085",
"quote": "There is insufficient evidence to determine the diagnostic test accuracy of CDRs to detect CSIs in children following blunt trauma, particularly for children under eight years of age."
},
{
"kind": "trap",
"text": [
"Ossification centres, pseudosubluxation and physiological wedging are normal and can be mistaken for injury.",
"Trung tâm cốt hóa, giả trượt và đốt sống hình chêm sinh lý là bình thường, dễ nhầm với tổn thương."
],
"ref": "36846073",
"quote": "Normal radiological features like ossification centers, pseudosubluxation and physiological vertebral wedging should be carefully noted as they could be misinterpreted as injuries."
},
{
"kind": "next",
"text": [
"MRI shows cord and soft tissue injury that radiographs and CT miss.",
"Cộng hưởng từ phát hiện tổn thương tủy và mô mềm mà X quang và cắt lớp vi tính bỏ sót."
],
"ref": "36846073",
"quote": "While CT scans help in better understanding of the fracture pattern, Magnetic Resonance Imaging in children is beneficial especially in detecting SCIWORA and other soft tissue injuries."
},
{
"kind": "epi",
"text": [
"Cord injury without radiographic abnormality is reported in 3 to 32% of children with spinal cord injury.",
"Tổn thương tủy không bất thường X quang gặp ở 3 đến 32% trẻ tổn thương tủy."
],
"ref": "18353536",
"quote": "The incidence of SCIWORA among children was found to be between 3.3% and 32.0%."
},
{
"kind": "ddx",
"text": [
"Atlantoaxial rotatory fixation, os odontoideum, an unfused synchondrosis, Down syndrome with a wide atlantodental interval.",
"Bán trật xoay đội - trục, xương mỏm nha rời, sụn tiếp hợp chưa hợp nhất, hội chứng Down có khoảng đội - mỏm nha rộng."
]
}
],
"see": []
},
{
"id": "torticollis",
"region": "neck",
"urgent": 1,
"name": [
"Torticollis: fibromatosis colli and rotatory subluxation",
"Vẹo cổ: u xơ cơ ức đòn chũm và bán trật xoay đội - trục"
],
"also": "vẹo cổ; u xơ cơ ức đòn chũm; vẹo cổ bẩm sinh do cơ; bán trật xoay đội - trục; hội chứng Grisel; fibromatosis colli",
"fig": "fibromatosis colli",
"variants": [
{
"id": "typical",
"exam": "us-neck",
"name": [
"Fibromatosis colli",
"U xơ cơ ức đòn chũm"
],
"set": {
"muscle": [
"Fusiform enlargement of the {lower|middle} third of the {right|left} sternocleidomastoid, {size} mm thick against {size2} mm on the other side, {heterogeneous|hyperechoic}, moving with the muscle, no separate mass.",
"Phình hình thoi 1/3 {dưới|giữa} cơ ức đòn chũm {phải|trái}, dày {size} mm so với {size2} mm bên đối diện, {không đồng nhất|tăng âm}, di động theo cơ, không có khối tách biệt."
]
},
"drop": [],
"end": [
[
"Fibromatosis colli of the {right|left} sternocleidomastoid. Physiotherapy; no biopsy needed.",
"U xơ cơ ức đòn chũm {phải|trái}. Điều trị vật lý trị liệu; không cần sinh thiết."
]
]
},
{
"id": "followup",
"exam": "us-neck",
"name": [
"Follow-up after physiotherapy",
"Theo dõi sau vật lý trị liệu"
],
"set": {
"muscle": [
"{Right|Left} sternocleidomastoid {now {size} mm thick, smaller than on {date}|back to normal thickness and echotexture}.",
"Cơ ức đòn chũm {phải|trái} {hiện dày {size} mm, nhỏ hơn so với ngày {date}|đã trở về độ dày và cấu trúc âm bình thường}."
]
},
"drop": [],
"end": [
[
"Fibromatosis colli {regressing|resolved}.",
"U xơ cơ ức đòn chũm {đang thoái triển|đã hết}."
]
]
},
{
"id": "aars",
"exam": "ct-neck",
"name": [
"Atlantoaxial rotatory subluxation (Grisel syndrome)",
"Bán trật xoay đội - trục (hội chứng Grisel)"
],
"set": {
"technique": [
"Low-dose CT of the upper cervical spine, head in the position the child holds it{, repeated with the head turned to each side|, single position}.",
"Cắt lớp vi tính liều thấp cột sống cổ cao, đầu ở tư thế trẻ giữ{, chụp lại khi xoay đầu sang hai bên|, một tư thế}."
],
"spaces": [
"C1 rotated on C2 to the {right|left}, {without|with} anterior displacement of C1 (atlantodental interval {size2} mm). {Retropharyngeal inflammation or abscess|No retropharyngeal collection}.",
"C1 xoay trên C2 sang {phải|trái}, {không|có} di lệch C1 ra trước (khoảng đội - mỏm nha {size2} mm). {Viêm hoặc áp xe sau họng|Không có ổ tụ dịch sau họng}."
]
},
"drop": [
"sinuses",
"mastoid",
"nodes"
],
"end": [
[
"Atlantoaxial rotatory subluxation{, with retropharyngeal inflammation (Grisel syndrome)| without a neck infection}.",
"Bán trật xoay đội - trục{, kèm viêm vùng sau họng (hội chứng Grisel)|, không có nhiễm trùng vùng cổ}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Fibromatosis colli: a baby 2 to 8 weeks old, often after a difficult or breech delivery, with a firm neck lump and the head tilted to the same side. Rotatory subluxation: an older child with a 'cock robin' head after a throat infection, surgery or minor injury.",
"U xơ cơ ức đòn chũm: trẻ 2 đến 8 tuần tuổi, thường sau sinh khó hoặc ngôi mông, có khối cứng ở cổ, đầu nghiêng cùng bên. Bán trật xoay: trẻ lớn hơn, đầu nghiêng và xoay sau viêm họng, phẫu thuật hoặc chấn thương nhẹ."
]
},
{
"kind": "epi",
"text": [
"Congenital muscular torticollis is the third most common paediatric orthopaedic diagnosis.",
"Vẹo cổ bẩm sinh do cơ là chẩn đoán chỉnh hình nhi thường gặp thứ ba."
],
"ref": "16470158",
"quote": "which is the third most common pediatric orthopaedic diagnosis in childhood"
},
{
"kind": "next",
"text": [
"Ultrasound confirmed the diagnosis in every case, and the mass regressed in about 4 months on average.",
"Siêu âm xác định chẩn đoán ở mọi trường hợp, và khối thoái triển trung bình sau khoảng 4 tháng."
],
"ref": "36530812",
"quote": "The average time of complete regression of the mass was 3.8 months."
},
{
"kind": "cut",
"text": [
"A larger thickness difference between the two muscles went with a need for more than physiotherapy.",
"Chênh lệch độ dày giữa hai cơ càng lớn càng liên quan nhu cầu điều trị ngoài vật lý trị liệu."
],
"ref": "22506145",
"quote": "The difference in the SCM thickness between the affected and normal sides was significantly greater in group 2 than that in group 1 (p=0.026)."
},
{
"kind": "next",
"text": [
"CT is the most useful test to diagnose and classify rotatory subluxation.",
"Cắt lớp vi tính là xét nghiệm hữu ích nhất để chẩn đoán và phân loại bán trật xoay."
],
"ref": "33064218",
"quote": "Atlantoaxial rotatory subluxation/fixation (AARS/F) is a rare cause of torticollis in children and CT is the most useful imaging tool for diagnosis and classification of AARS/F."
},
{
"kind": "epi",
"text": [
"A head and neck infection alongside it (Grisel syndrome) went with a slower recovery.",
"Nhiễm trùng vùng đầu cổ đi kèm (hội chứng Grisel) liên quan hồi phục chậm hơn."
],
"ref": "33064218",
"quote": "The presence of a concomitant infection or inflammation in the head and neck region (Grisel's syndrome) was significantly associated with a late recovery (p < .001)."
},
{
"kind": "next",
"text": [
"MRI allows a quick, safe diagnosis of Grisel syndrome, and 3D CT classifies the instability better.",
"Cộng hưởng từ giúp chẩn đoán nhanh, an toàn hội chứng Grisel, còn cắt lớp vi tính 3D phân loại mất vững tốt hơn."
],
"ref": "30610334",
"quote": "Cervical magnetic resonance imaging (MRI) allows prompt and safe diagnosis, and a three-dimensional computed tomography (CT) scan provides better classification of the instability."
},
{
"kind": "ddx",
"text": [
"Lymph node or abscess (separate from the muscle), lymphatic malformation, neuroblastoma, posterior fossa tumour or eye problem causing a head tilt.",
"Hạch hoặc áp xe (tách khỏi cơ), dị dạng bạch huyết, u nguyên bào thần kinh, u hố sau hoặc bệnh mắt gây nghiêng đầu."
]
},
{
"kind": "trap",
"text": [
"Muscle spasm alone can rotate C1 on C2; a single CT in the held position cannot tell spasm from fixation.",
"Co cứng cơ đơn thuần cũng làm C1 xoay trên C2; một lần chụp ở tư thế trẻ giữ không phân biệt được co cứng với kẹt khớp."
]
}
],
"see": []
},
{
"id": "neck-cyst",
"region": "neck",
"urgent": 1,
"name": [
"Congenital neck cyst and malformation",
"Nang và dị dạng bẩm sinh vùng cổ"
],
"also": "nang ống giáp lưỡi; nang khe mang; dị dạng bạch huyết; nang bạch huyết; nang bì; nang dạng bì; tiêm xơ",
"fig": "thyroglossal duct cyst branchial cleft",
"variants": [
{
"id": "thyroglossal",
"exam": "us-neck",
"name": [
"Thyroglossal duct cyst",
"Nang ống giáp lưỡi"
],
"set": {
"mass": [
"Midline {anechoic|echogenic, with debris} cyst {size} mm {at|just below} the hyoid bone, {embedded in the strap muscles|between the strap muscles}, moving up when the tongue is protruded. {No solid part|Solid nodule {size2} mm in the wall}.",
"Nang {trống âm|có hồi âm, chứa cặn} {size} mm ở đường giữa, {ngang|ngay dưới} xương móng, {nằm trong các cơ dưới móng|giữa các cơ dưới móng}, di chuyển lên khi thè lưỡi. {Không có phần đặc|Có nốt đặc {size2} mm ở thành}."
],
"thyroid": [
"Thyroid gland in its normal place, normal size and echotexture.",
"Tuyến giáp ở vị trí bình thường, kích thước và cấu trúc âm bình thường."
]
},
"drop": [],
"end": [
[
"Thyroglossal duct cyst{.|, with a solid wall nodule that needs further evaluation.} Normal thyroid gland in the neck.",
"Nang ống giáp lưỡi{.|, có nốt đặc ở thành cần đánh giá thêm.} Tuyến giáp bình thường ở vị trí cổ."
]
]
},
{
"id": "infected",
"exam": "us-neck",
"name": [
"Infected thyroglossal duct cyst",
"Nang ống giáp lưỡi nhiễm trùng"
],
"set": {
"mass": [
"Midline cyst {size} mm at the hyoid with a thick wall, internal debris and surrounding soft tissue oedema; increased flow in the wall.",
"Nang {size} mm ở đường giữa ngang xương móng, thành dày, có cặn bên trong, phù mô mềm xung quanh; tăng tưới máu thành nang."
],
"nodes": [
"Reactive submental nodes.",
"Hạch dưới cằm phản ứng."
]
},
"drop": [],
"end": [
[
"Infected thyroglossal duct cyst. Surgery once the infection has settled.",
"Nang ống giáp lưỡi nhiễm trùng. Phẫu thuật khi đã hết nhiễm trùng."
]
]
},
{
"id": "branchial",
"exam": "us-neck",
"name": [
"Branchial cleft cyst",
"Nang khe mang"
],
"set": {
"mass": [
"{Anechoic|Pseudo-solid, finely echogenic} cyst {size} mm at the {anterior border of the {right|left} sternocleidomastoid, behind the submandibular gland|angle of the {right|left} mandible, by the parotid}, with a thin wall{, displacing the carotid vessels|, not displacing the vessels}.",
"Nang {trống âm|giả đặc, hồi âm mịn} {size} mm ở {bờ trước cơ ức đòn chũm {phải|trái}, sau tuyến dưới hàm|góc hàm {phải|trái}, cạnh tuyến mang tai}, thành mỏng{, đẩy lệch bó mạch cảnh|, không đẩy lệch mạch máu}."
]
},
"drop": [],
"end": [
[
"{Second|First} branchial cleft cyst, {right|left}.",
"Nang khe mang {thứ hai|thứ nhất} bên {phải|trái}."
]
]
},
{
"id": "lymphatic",
"exam": "us-neck",
"name": [
"Lymphatic malformation",
"Dị dạng bạch huyết"
],
"set": {
"mass": [
"{Macrocystic|Microcystic|Mixed} multiloculated mass {size} mm in the {right|left} {posterior triangle|submandibular region|neck and extending into the mediastinum}, with thin septa and no flow in the cysts{, some cysts with fluid levels from bleeding|, no fluid levels}.",
"Khối nhiều thùy {nang lớn|nang nhỏ|hỗn hợp} {size} mm ở {tam giác cổ sau|vùng dưới hàm|vùng cổ và lan xuống trung thất} {phải|trái}, vách mỏng, không có dòng chảy trong nang{, vài nang có mức dịch do chảy máu|, không có mức dịch}."
],
"vessels": [
"Carotid artery and jugular vein {surrounded but patent|displaced, patent}.",
"Động mạch cảnh và tĩnh mạch cảnh {bị bao quanh nhưng còn thông|bị đẩy lệch, còn thông}."
]
},
"drop": [],
"end": [
[
"{Macrocystic|Microcystic|Mixed} lymphatic malformation of the {right|left} neck. MRI to show the full extent before sclerotherapy or surgery.",
"Dị dạng bạch huyết {nang lớn|nang nhỏ|hỗn hợp} vùng cổ {phải|trái}. Đề nghị cộng hưởng từ đánh giá toàn bộ lan rộng trước tiêm xơ hoặc phẫu thuật."
]
]
},
{
"id": "dermoid",
"exam": "us-neck",
"name": [
"Dermoid cyst",
"Nang bì"
],
"set": {
"mass": [
"Midline {submental|suprasternal} cyst {size} mm with uniform fine echoes {and echogenic fat globules|without fat globules} that does not move with the tongue; no flow.",
"Nang {size} mm ở đường giữa {dưới cằm|trên xương ức}, hồi âm mịn đồng nhất {kèm các hạt mỡ tăng âm|không có hạt mỡ}, không di chuyển khi thè lưỡi; không có dòng chảy."
]
},
"drop": [],
"end": [
[
"Dermoid cyst, {submental|suprasternal}.",
"Nang bì vùng {dưới cằm|trên xương ức}."
]
]
},
{
"id": "post-sclerotherapy",
"exam": "us-neck",
"name": [
"Lymphatic malformation after sclerotherapy",
"Dị dạng bạch huyết sau tiêm xơ"
],
"set": {
"mass": [
"Residual lymphatic malformation {size} mm, {smaller than|similar to} on {date}; {residual macrocysts|only microcystic and fibrous tissue remain}.",
"Dị dạng bạch huyết còn lại {size} mm, {nhỏ hơn|tương tự} so với ngày {date}; {còn nang lớn|chỉ còn phần nang nhỏ và mô xơ}."
]
},
"drop": [],
"end": [
[
"Lymphatic malformation {smaller|unchanged} after sclerotherapy, {with macrocysts that can be treated again|with no macrocyst left to treat}.",
"Dị dạng bạch huyết {nhỏ hơn|không đổi} sau tiêm xơ, {còn nang lớn có thể tiêm tiếp|không còn nang lớn để tiêm}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A painless lump in the neck that may swell during a cold; sudden enlargement suggests infection or bleeding.",
"Khối không đau ở cổ, có thể to lên khi bị cảm; to nhanh đột ngột gợi ý nhiễm trùng hoặc chảy máu."
]
},
{
"kind": "epi",
"text": [
"Thyroglossal duct cysts, branchial anomalies and dermoid cysts are the most common neck masses in young children.",
"Nang ống giáp lưỡi, bất thường khe mang và nang bì là các khối cổ thường gặp nhất ở trẻ nhỏ."
],
"ref": "30396417",
"quote": "The most common neck masses in young children are thyroglossal duct cysts, branchial cleft anomalies, and dermoid cysts."
},
{
"kind": "epi",
"text": [
"Branchial anomalies are the second most common congenital head and neck lesion in children.",
"Bất thường khe mang là tổn thương bẩm sinh vùng đầu cổ thường gặp thứ hai ở trẻ."
],
"ref": "30251021",
"quote": "Branchial cleft anomalies are the second most common head and neck congenital lesions in children."
},
{
"kind": "next",
"text": [
"Ultrasound before thyroglossal cyst surgery is recommended, mainly to confirm a normal thyroid in the neck.",
"Siêu âm trước mổ nang ống giáp lưỡi được khuyến cáo, chủ yếu để xác nhận tuyến giáp bình thường ở cổ."
],
"ref": "37390846",
"quote": "A National survey of TGDC practice among otolaryngologists in 2012 recommended preoperative investigation with ultrasound, with or without blood tests."
},
{
"kind": "cut",
"text": [
"Sclerotherapy cures macrocystic lesions more often than microcystic or mixed ones.",
"Tiêm xơ chữa khỏi nang lớn nhiều hơn nang nhỏ hoặc hỗn hợp."
],
"ref": "31734224",
"quote": "Macrocystic lesions had a cure rate of 53.1% compared with cure rates of 35.1% for microcystic lesions and 31.1% for mixed lesions."
},
{
"kind": "next",
"text": [
"Sclerotherapy often avoids surgery for lymphatic malformations.",
"Tiêm xơ thường giúp tránh phẫu thuật cho dị dạng bạch huyết."
],
"ref": "27993327",
"quote": "play an important role in the treatment of these lesions, often obviating the need for surgical intervention"
},
{
"kind": "epi",
"text": [
"Doxycycline sclerotherapy succeeded in about 84% of children with head and neck lymphatic malformations.",
"Tiêm xơ bằng doxycycline thành công ở khoảng 84% trẻ có dị dạng bạch huyết vùng đầu cổ."
],
"ref": "26421368",
"quote": "Overall success with DS treatment in children with lymphatic malformation of the head and neck was 84.2%."
},
{
"kind": "trap",
"text": [
"An ectopic thyroid can look like a thyroglossal cyst; always confirm the thyroid is in the neck before surgery.",
"Tuyến giáp lạc chỗ có thể trông giống nang ống giáp lưỡi; luôn xác nhận tuyến giáp ở cổ trước mổ."
]
},
{
"kind": "ddx",
"text": [
"Necrotic or suppurative lymph node, venous malformation (compressible, phleboliths), haemangioma (solid, rich flow), teratoma, thymic cyst.",
"Hạch hoại tử hoặc hóa mủ, dị dạng tĩnh mạch (đè xẹp được, có sỏi tĩnh mạch), u máu (đặc, tăng tưới máu), u quái, nang tuyến ức."
]
}
],
"see": []
},
{
"id": "neck-nodes",
"region": "neck",
"urgent": 2,
"name": [
"Cervical lymph nodes",
"Hạch cổ"
],
"also": "hạch cổ; viêm hạch cổ; viêm hạch hóa mủ; áp xe hạch; lao hạch; hạch do vi khuẩn lao không điển hình; lymphoma; Kawasaki",
"fig": "cervical lymphadenitis children ultrasound",
"variants": [
{
"id": "reactive",
"exam": "us-neck",
"name": [
"Reactive nodes",
"Hạch phản ứng"
],
"set": {
"nodes": [
"Several oval nodes in {both|the right|the left} {upper jugular|submandibular|posterior} chains, largest {size} × {size2} mm, short-to-long axis ratio under 0.5, preserved fatty hilum and hilar flow.",
"Nhiều hạch hình bầu dục ở chuỗi {cảnh trên|dưới hàm|cổ sau} {hai bên|bên phải|bên trái}, hạch lớn nhất {size} × {size2} mm, tỉ lệ trục ngắn/trục dài dưới 0,5, còn rốn mỡ và mạch máu rốn hạch."
]
},
"drop": [],
"end": [
[
"Reactive cervical lymph nodes.",
"Hạch cổ phản ứng."
]
]
},
{
"id": "abscess",
"exam": "us-neck",
"name": [
"Suppurative lymphadenitis and abscess",
"Viêm hạch hóa mủ và áp xe"
],
"set": {
"nodes": [
"Enlarged {right|left} {submandibular|upper jugular} node {size} mm, {with a central hypoechoic area without flow, still solid around it (early suppuration)|replaced by a fluid collection {size2} mm with debris and a thick wall (abscess)}, surrounding fat echogenic and oedematous.",
"Hạch {dưới hàm|cảnh trên} {phải|trái} to {size} mm, {có vùng giảm âm trung tâm không có dòng chảy, xung quanh còn đặc (hóa mủ sớm)|bị thay bằng ổ dịch {size2} mm có cặn, thành dày (áp xe)}, mỡ xung quanh tăng âm, phù nề."
],
"vessels": [
"Jugular vein {patent and compressible|compressed but patent}.",
"Tĩnh mạch cảnh {thông, đè xẹp được|bị chèn ép nhưng còn thông}."
]
},
"drop": [],
"end": [
[
"{Suppurative lymphadenitis without a drainable collection|Lymph node abscess, {size2} mm}, {right|left}.",
"{Viêm hạch hóa mủ chưa có ổ dịch dẫn lưu được|Áp xe hạch {size2} mm}, bên {phải|trái}."
]
]
},
{
"id": "ntm",
"exam": "us-neck",
"name": [
"Nontuberculous mycobacterial lymphadenitis",
"Viêm hạch do vi khuẩn lao không điển hình"
],
"set": {
"nodes": [
"Matted {submandibular|preauricular|parotid} nodes on the {right|left}, {size} mm, with intranodal necrosis{ and spread to the skin, which is thin and violaceous|, skin intact}; {little|no} surrounding inflammation. {Intranodal calcifications|No calcification}.",
"Đám hạch dính {dưới hàm|trước tai|mang tai} {phải|trái}, {size} mm, hoại tử trong hạch{, lan ra da, da mỏng và tím|, da còn nguyên}; viêm xung quanh {ít|không có}. {Có vôi hóa trong hạch|Không vôi hóa}."
]
},
"drop": [],
"end": [
[
"Findings suggesting nontuberculous mycobacterial lymphadenitis, {right|left}. Correlate with a tuberculin test and culture.",
"Hình ảnh gợi ý viêm hạch do vi khuẩn lao không điển hình, bên {phải|trái}. Đối chiếu test tuberculin và nuôi cấy."
]
]
},
{
"id": "tb",
"exam": "us-neck",
"name": [
"Tuberculous lymphadenitis",
"Lao hạch cổ"
],
"set": {
"nodes": [
"Multiple matted nodes in the {right|left|both} {posterior triangle|lower jugular chain}, largest {size} mm, with central necrosis{, a cold abscess {size2} mm reaching the skin|, no abscess}.",
"Nhiều hạch dính thành đám ở {tam giác cổ sau|chuỗi cảnh dưới} {phải|trái|hai bên}, hạch lớn nhất {size} mm, hoại tử trung tâm{, kèm áp xe lạnh {size2} mm sát da|, không có áp xe}."
]
},
"drop": [],
"end": [
[
"Necrotic matted nodes suggesting tuberculous lymphadenitis. Chest radiograph, tuberculin or interferon test and fine-needle aspiration advised.",
"Hạch dính thành đám, hoại tử, gợi ý lao hạch. Đề nghị chụp X quang ngực, test tuberculin hoặc interferon và chọc hút kim nhỏ."
]
]
},
{
"id": "suspicious",
"exam": "us-neck",
"name": [
"Suspicious nodes",
"Hạch nghi ngờ"
],
"set": {
"nodes": [
"{Round|Confluent} nodes in the {supraclavicular|posterior triangle|lower jugular} region, largest {size} mm, short-to-long axis ratio over 0.5, no fatty hilum, {peripheral and chaotic flow|necrosis}.",
"Hạch {hình tròn|dính thành đám} vùng {trên đòn|tam giác cổ sau|chuỗi cảnh dưới}, hạch lớn nhất {size} mm, tỉ lệ trục ngắn/trục dài trên 0,5, mất rốn mỡ, {mạch máu ngoại vi và hỗn loạn|có hoại tử}."
]
},
"drop": [],
"end": [
[
"Suspicious cervical lymph nodes. Biopsy and chest radiograph advised to look for lymphoma.",
"Hạch cổ nghi ngờ. Đề nghị sinh thiết và chụp X quang ngực để tìm lymphoma."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Neck nodes are very common in children; worry when nodes are supraclavicular, hard, matted, growing after antibiotics, or come with weight loss, night sweats or a big liver and spleen.",
"Hạch cổ rất thường gặp ở trẻ; cần lo khi hạch trên đòn, cứng, dính, to lên sau kháng sinh, hoặc kèm sụt cân, đổ mồ hôi đêm, gan lách to."
]
},
{
"kind": "epi",
"text": [
"Cervical lymphadenopathy affects up to 90% of children aged 4 to 8.",
"Hạch cổ gặp ở tới 90% trẻ 4 đến 8 tuổi."
],
"ref": "30171054",
"quote": "Cervical lymphadenopathy affects as many as 90% of children aged 4 to 8 years."
},
{
"kind": "trap",
"text": [
"Ultrasound found pus with 65% sensitivity and 88% specificity in one series.",
"Trong một nghiên cứu, siêu âm phát hiện mủ với độ nhạy 65% và độ đặc hiệu 88%."
],
"ref": "16402978",
"quote": "The sensitivity of ultrasound in the detection of an abscess was 65% and the specificity 88%."
},
{
"kind": "next",
"text": [
"Node size and site alone do not decide drainage in a stable child.",
"Kích thước và vị trí hạch đơn thuần không quyết định dẫn lưu ở trẻ ổn định."
],
"ref": "27553593",
"quote": "The size and location of suppurated lymph nodes are not absolute determinants for surgical drainage in the stable pediatric ASCL patients."
},
{
"kind": "cut",
"text": [
"Nontuberculous mycobacterial nodes showed necrosis, matting and soft tissue oedema in 92%.",
"Hạch do vi khuẩn lao không điển hình có hoại tử, dính và phù mô mềm ở 92%."
],
"ref": "16906393",
"quote": "In 133 of the patients (92%) liquefaction with intranodal cystic necrosis, nodal matting and adjacent soft-tissue oedema were present."
},
{
"kind": "cut",
"text": [
"Several calcifications inside a node point to late-stage mycobacterial infection.",
"Nhiều nốt vôi hóa trong hạch gợi ý nhiễm vi khuẩn lao giai đoạn muộn."
],
"ref": "16906393",
"quote": "Multiple intranodal calcifications are rather characteristic of end-stage mycobacterial infection."
},
{
"kind": "epi",
"text": [
"Lymph nodes are the most common site of tuberculosis outside the lung, and necrotic nodes raise the likelihood.",
"Hạch là vị trí lao ngoài phổi thường gặp nhất, và hạch hoại tử làm tăng khả năng chẩn đoán."
],
"ref": "31697616",
"quote": "The presence of necrotic lymph nodes and other organ-specific imaging features increases the diagnostic probability of extrapulmonary TB."
},
{
"kind": "ddx",
"text": [
"Kawasaki disease (cluster of non-suppurative nodes with fever), cat-scratch disease, lymphoma, metastatic neuroblastoma or nasopharyngeal carcinoma, branchial cyst.",
"Bệnh Kawasaki (chùm hạch không hóa mủ kèm sốt), bệnh mèo cào, lymphoma, di căn u nguyên bào thần kinh hoặc ung thư vòm họng, nang khe mang."
]
}
],
"see": []
},
{
"id": "croup",
"region": "airway",
"urgent": 3,
"name": [
"Upper airway: croup, epiglottitis, retropharyngeal abscess",
"Đường thở trên: viêm thanh khí quản, viêm nắp thanh môn, áp xe thành sau họng"
],
"also": "viêm thanh khí quản; croup; dấu tháp chuông; viêm nắp thanh môn; dấu ngón tay cái; áp xe thành sau họng; áp xe khoang sâu vùng cổ; viêm khí quản do vi khuẩn",
"fig": "croup steeple sign epiglottitis",
"variants": [
{
"id": "croup",
"exam": "xr-chest",
"name": [
"Croup",
"Viêm thanh khí quản"
],
"set": {
"airway": [
"Symmetrical narrowing of the subglottic trachea over {size} mm (steeple sign); {hypopharynx distended|hypopharynx normal}.",
"Hẹp đối xứng khí quản dưới thanh môn trên đoạn {size} mm (dấu tháp chuông); {hạ họng giãn|hạ họng bình thường}."
]
},
"drop": [],
"end": [
[
"Subglottic narrowing in keeping with croup in this clinical setting. Radiographs are not needed for typical croup.",
"Hẹp hạ thanh môn phù hợp viêm thanh khí quản trong bối cảnh lâm sàng này. Viêm thanh khí quản điển hình không cần chụp X quang."
]
]
},
{
"id": "retro",
"exam": "xr-chest",
"name": [
"Prevertebral swelling",
"Dày mô mềm trước cột sống"
],
"set": {
"airway": [
"Prevertebral soft tissue widened, {size} mm at C2{, with gas or a fluid level|, no gas}, pushing the airway forward.",
"Mô mềm trước cột sống dày {size} mm ngang C2{, có khí hoặc mức dịch|, không có khí}, đẩy đường thở ra trước."
]
},
"drop": [],
"end": [
[
"Prevertebral soft tissue swelling suggesting a retropharyngeal infection. Contrast CT of the neck if the child is stable.",
"Dày mô mềm trước cột sống gợi ý nhiễm trùng khoang sau họng. Chụp cắt lớp vi tính cổ có tiêm thuốc nếu trẻ ổn định."
]
]
},
{
"id": "ctabscess",
"exam": "ct-neck",
"name": [
"CT: deep neck abscess",
"Cắt lớp vi tính: áp xe khoang sâu vùng cổ"
],
"set": {
"spaces": [
"{Rim-enhancing collection {size} × {size2} mm|Low-density area without a defined enhancing rim (phlegmon or early abscess), {size} mm} in the {retropharyngeal|parapharyngeal|retropharyngeal and parapharyngeal} space, {right|left|midline}{, extending into the mediastinum|, not reaching the mediastinum}.",
"{Ổ tụ dịch viền ngấm thuốc {size} × {size2} mm|Vùng giảm tỷ trọng chưa có viền ngấm thuốc rõ (viêm tấy hoặc áp xe sớm), {size} mm} ở khoang {sau họng|cạnh họng|sau họng và cạnh họng} {phải|trái|đường giữa}{, lan xuống trung thất|, chưa lan xuống trung thất}."
],
"airway": [
"Airway {narrowed to {size} mm at the oropharynx|patent}.",
"Đường thở {hẹp còn {size} mm ở họng miệng|thông}."
],
"vessels": [
"Internal jugular vein {patent|with thrombus}; carotid artery {normal calibre|narrowed}.",
"Tĩnh mạch cảnh trong {thông|có huyết khối}; động mạch cảnh {khẩu kính bình thường|hẹp}."
]
},
"drop": [],
"end": [
[
"{Retropharyngeal abscess, {size} mm|Retropharyngeal phlegmon without a definite abscess}{, with airway narrowing|, airway patent}. ENT review.",
"{Áp xe thành sau họng {size} mm|Viêm tấy khoang sau họng chưa rõ áp xe}{, kèm hẹp đường thở|, đường thở thông}. Đề nghị hội chẩn tai mũi họng."
]
]
},
{
"id": "epiglottitis",
"exam": "xr-neck",
"name": [
"Epiglottitis",
"Viêm nắp thanh môn"
],
"set": {
"technique": [
"Single lateral view taken with the child sitting up, with the airway team present.",
"Một phim nghiêng, trẻ ngồi, có nhóm kiểm soát đường thở đi kèm."
],
"epiglottis": [
"Epiglottis swollen and rounded (thumb sign); aryepiglottic folds thickened.",
"Nắp thanh môn phù, tròn (dấu ngón tay cái); nếp phễu - nắp thanh môn dày."
]
},
"drop": [
"adenoids",
"foreign"
],
"end": [
[
"Signs of epiglottitis. Airway emergency: keep the child sitting and do not lay them down for further imaging.",
"Dấu hiệu viêm nắp thanh môn. Cấp cứu đường thở: giữ trẻ ngồi, không đặt nằm để chụp thêm."
]
]
},
{
"id": "normal-neck",
"exam": "xr-neck",
"name": [
"Lateral neck in stridor, normal",
"Phim cổ nghiêng khi thở rít, bình thường"
],
"set": {
"technique": [
"Lateral view of the neck, in inspiration, neck extended, for stridor.",
"Phim cổ nghiêng, hít vào, cổ ngửa, chụp vì thở rít."
]
},
"drop": [],
"end": [
[
"Normal lateral neck radiograph; no radiopaque foreign body, no prevertebral swelling.",
"Phim cổ nghiêng bình thường; không dị vật cản quang, không dày mô mềm trước cột sống."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Croup: 6 months to 3 years, barking cough after a cold. Epiglottitis: drooling, high fever, a toxic child sitting forward, rare since Hib vaccination. Retropharyngeal abscess: under 5, fever, neck stiffness, refusal to eat.",
"Viêm thanh khí quản: 6 tháng đến 3 tuổi, ho ông ổng sau cảm lạnh. Viêm nắp thanh môn: chảy nước dãi, sốt cao, trẻ nhiễm độc ngồi chồm ra trước, hiếm từ khi tiêm vắc xin Hib. Áp xe thành sau họng: dưới 5 tuổi, sốt, cứng cổ, bỏ ăn."
]
},
{
"kind": "trap",
"text": [
"Croup is a clinical diagnosis, and imaging rarely helps.",
"Viêm thanh khí quản là chẩn đoán lâm sàng, chụp hình hiếm khi có ích."
],
"ref": "28292873",
"quote": "Croup is a clinical diagnosis, and the available evidence suggests that, except in rare cases, ancillary testing, such as radiologic imaging, is not helpful."
},
{
"kind": "next",
"text": [
"For a child in severe distress, one lateral view may be all that is needed.",
"Với trẻ suy hô hấp nặng, một phim nghiêng có thể là đủ."
],
"ref": "26495798",
"quote": "for the child who is in severe distress, a single lateral radiographic view may be all that is necessary."
},
{
"kind": "cut",
"text": [
"The thumb sign was seen in about two thirds of patients with epiglottitis.",
"Dấu ngón tay cái gặp ở khoảng hai phần ba bệnh nhân viêm nắp thanh môn."
],
"ref": "23120655",
"quote": "The classical \"thumb sign\" on lateral neck radiograph was seen in 32 patients (68%)."
},
{
"kind": "epi",
"text": [
"Deep neck infections peak at ages 2 to 5, when retropharyngeal nodes are prominent.",
"Nhiễm trùng khoang sâu vùng cổ nhiều nhất ở 2 đến 5 tuổi, khi hạch sau họng còn lớn."
],
"ref": "42275833",
"quote": "DNSIs peak at ages 2-5 years because of prominent retropharyngeal lymph nodes."
},
{
"kind": "cut",
"text": [
"Drainage is usually indicated for an abscess over 2 to 2.5 cm, airway compromise or failure of medical treatment.",
"Thường chỉ định dẫn lưu khi áp xe trên 2 - 2,5 cm, tắc nghẽn đường thở hoặc điều trị nội khoa thất bại."
],
"ref": "42275833",
"quote": "Surgical drainage is indicated for abscesses >2-2.5 cm, airway compromise, or failure of medical therapy."
},
{
"kind": "trap",
"text": [
"CT confirmed pus at surgery in only about 70%: a low-density area without a clear rim may be phlegmon.",
"Cắt lớp vi tính chỉ xác định đúng mủ khi mổ ở khoảng 70%: vùng giảm tỷ trọng không có viền rõ có thể chỉ là viêm tấy."
],
"ref": "19586761",
"quote": "The accuracy of the CT scan, confirmed by surgical finding of a purulent material, was 71.4% in correctly identifying an abscess."
},
{
"kind": "next",
"text": [
"Contrast CT is recommended for a suspected retropharyngeal or deep neck abscess.",
"Cắt lớp vi tính có tiêm thuốc được khuyến cáo khi nghi áp xe thành sau họng hoặc khoang sâu vùng cổ."
],
"ref": "24695506",
"quote": "Computed tomography with intravenous contrast media is recommended for evaluating a malignancy or a suspected retropharyngeal or deep neck abscess."
},
{
"kind": "trap",
"text": [
"In lateral neck infections, a retropharyngeal infection alongside was found only on CT, never on ultrasound.",
"Trong nhiễm trùng vùng cổ bên, nhiễm trùng khoang sau họng đi kèm chỉ phát hiện được trên cắt lớp vi tính, không thấy trên siêu âm."
],
"ref": "29728170",
"quote": "Retropharyngeal infection was encountered in 13 patients (10%); this was only discovered in patients who had a computed tomography performed."
},
{
"kind": "next",
"text": [
"MRI predicted drainable pus as well as CT, without radiation.",
"Cộng hưởng từ dự đoán mủ dẫn lưu được tương đương cắt lớp vi tính mà không có tia xạ."
],
"ref": "34605585",
"quote": "MRI and CT scans showed similar accuracy in predicting successful pus drainage during surgery; therefore, it could be a valid alternative in the diagnosis of RPA in children."
},
{
"kind": "trap",
"text": [
"Prevertebral soft tissue looks falsely thick if the neck is flexed or the film is taken in expiration; repeat in extension and inspiration.",
"Mô mềm trước cột sống dày giả khi cổ gập hoặc chụp lúc thở ra; chụp lại khi cổ ngửa và hít vào."
]
},
{
"kind": "ddx",
"text": [
"Bacterial tracheitis (irregular membranes in the trachea), inhaled or swallowed foreign body, subglottic haemangioma (asymmetric narrowing), vascular ring.",
"Viêm khí quản do vi khuẩn (màng giả không đều trong khí quản), dị vật đường thở hoặc thực quản, u máu hạ thanh môn (hẹp không đối xứng), vòng mạch máu."
]
}
],
"see": []
},
{
"id": "thyroid",
"region": "neck",
"urgent": 1,
"name": [
"Thyroid: nodule, thyroiditis, congenital hypothyroidism",
"Tuyến giáp: nhân, viêm, suy giáp bẩm sinh"
],
"also": "nhân tuyến giáp; TI-RADS; viêm tuyến giáp Hashimoto; suy giáp bẩm sinh; tuyến giáp lạc chỗ; bất sản tuyến giáp; ung thư tuyến giáp thể nhú",
"fig": "thyroid nodule children ultrasound",
"variants": [
{
"id": "nodule",
"exam": "us-neck",
"name": [
"Nodule",
"Nhân giáp"
],
"set": {
"thyroid": [
"{Solid hypoechoic|Mixed cystic and solid|Spongiform} nodule {size} mm in the {right|left} lobe, {wider than tall|taller than wide}, {smooth|irregular} margins, {no echogenic foci|punctate echogenic foci}. ACR TI-RADS {grade}. Rest of the gland homogeneous.",
"Nhân {đặc giảm âm|hỗn hợp nang và đặc|dạng bọt biển} {size} mm thùy {phải|trái}, {chiều rộng lớn hơn chiều cao|chiều cao lớn hơn chiều rộng}, bờ {đều|không đều}, {không có vi vôi hóa|có các chấm tăng âm}. ACR TI-RADS {grade}. Phần còn lại của tuyến đồng nhất."
],
"nodes": [
"{No suspicious lymph node|Suspicious node with microcalcifications at level {level}}.",
"{Không có hạch nghi ngờ|Hạch nghi ngờ có vi vôi hóa ở nhóm {level}}."
]
},
"drop": [],
"end": [
[
"{Right|Left} thyroid nodule {size} mm, TI-RADS {grade}. In children a lower size threshold for fine-needle aspiration is reasonable; correlate with risk factors.",
"Nhân giáp thùy {phải|trái} {size} mm, TI-RADS {grade}. Ở trẻ em có thể dùng ngưỡng kích thước thấp hơn để chọc hút kim nhỏ; đối chiếu yếu tố nguy cơ."
]
]
},
{
"id": "thyroiditis",
"exam": "us-neck",
"name": [
"Thyroiditis",
"Viêm tuyến giáp"
],
"set": {
"thyroid": [
"Thyroid {enlarged|normal in size|small}, diffusely heterogeneous and hypoechoic with fine echogenic septa{ and pseudo-nodules|, no pseudo-nodules}; vascularity {increased|normal|reduced}.",
"Tuyến giáp {to|kích thước bình thường|nhỏ}, giảm âm không đồng nhất lan tỏa, có các vách xơ tăng âm mảnh{ kèm giả nhân|, không có giả nhân}; tưới máu {tăng|bình thường|giảm}."
],
"nodes": [
"Small reactive nodes in the central neck (level VI).",
"Vài hạch phản ứng nhỏ vùng cổ trung tâm (nhóm VI)."
]
},
"drop": [],
"end": [
[
"Chronic lymphocytic thyroiditis (Hashimoto). Correlate with thyroid antibodies.",
"Viêm tuyến giáp lympho bào mạn tính (Hashimoto). Đối chiếu kháng thể kháng giáp."
]
]
},
{
"id": "ectopic",
"exam": "us-neck",
"name": [
"Congenital hypothyroidism: no thyroid in the neck",
"Suy giáp bẩm sinh: không có tuyến giáp ở cổ"
],
"set": {
"thyroid": [
"No thyroid tissue in the thyroid bed{; a {size} mm vascular nodule at the base of the tongue on colour Doppler, possibly ectopic thyroid|; no tissue seen along the thyroglossal tract}.",
"Không có mô giáp ở hố giáp{; có nốt tăng tưới máu {size} mm ở đáy lưỡi trên Doppler màu, có thể là tuyến giáp lạc chỗ|; không thấy mô dọc đường đi ống giáp lưỡi}."
]
},
"drop": [],
"end": [
[
"Empty thyroid bed{, with a possible ectopic thyroid at the tongue base|, no ectopic tissue seen}. Thyroid scintigraphy confirms ectopia or agenesis.",
"Hố giáp trống{, có thể có tuyến giáp lạc chỗ ở đáy lưỡi|, không thấy mô lạc chỗ}. Xạ hình tuyến giáp giúp xác định lạc chỗ hay bất sản."
]
]
},
{
"id": "hypoplasia",
"exam": "us-neck",
"name": [
"Congenital hypothyroidism: gland in place",
"Suy giáp bẩm sinh: tuyến ở đúng vị trí"
],
"set": {
"thyroid": [
"Thyroid in its normal place, {small, volume {vol} ml (hypoplasia)|enlarged and hypervascular (dyshormonogenesis)|normal in size}.",
"Tuyến giáp ở vị trí bình thường, {nhỏ, thể tích {vol} ml (thiểu sản)|to, tăng tưới máu (rối loạn tổng hợp hormon)|kích thước bình thường}."
]
},
"drop": [],
"end": [
[
"Thyroid in place, {hypoplastic|enlarged, suggesting dyshormonogenesis|normal in size}.",
"Tuyến giáp đúng vị trí, {thiểu sản|to, gợi ý rối loạn tổng hợp hormon|kích thước bình thường}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A neck lump found by the family or doctor, a past history of radiation or a family history of thyroid cancer; newborn screening with a high TSH.",
"Khối ở cổ do gia đình hoặc bác sĩ phát hiện, tiền sử xạ trị hoặc gia đình có ung thư tuyến giáp; sàng lọc sơ sinh có TSH cao."
]
},
{
"kind": "epi",
"text": [
"Thyroid nodules in children are 2 to 5 times more likely to be cancer than in adults.",
"Nhân giáp ở trẻ em có khả năng ác tính cao gấp 2 đến 5 lần người lớn."
],
"ref": "28983667",
"quote": "None, however, has been validated in children, in whom the likelihood of malignancy is 2-5 times higher than adults."
},
{
"kind": "trap",
"text": [
"Adult TI-RADS may underestimate the risk in children.",
"TI-RADS người lớn có thể đánh giá thấp nguy cơ ở trẻ em."
],
"ref": "32980089",
"quote": "Thyroid nodules are less common in children than they are in adults, but more likely to be malignant; TI-RADS criteria may underestimate the risk of malignancy in children"
},
{
"kind": "cut",
"text": [
"A 0.5 cm biopsy threshold improved performance in children for category 4 nodules with risk factors and category 5 nodules.",
"Ngưỡng sinh thiết 0,5 cm cải thiện hiệu quả ở trẻ với nhân nhóm 4 có yếu tố nguy cơ và nhân nhóm 5."
],
"ref": "40525973",
"quote": "Applying a 0.5-cm biopsy cutoff in pediatric patients improved diagnostic performance for both category 4 nodules with risk factors and category 5 nodules."
},
{
"kind": "next",
"text": [
"Paediatric-specific recommendations are needed.",
"Cần có khuyến cáo riêng cho trẻ em."
],
"ref": "36228315",
"quote": "emphasize the need for specific recommendations for the pediatric population"
},
{
"kind": "epi",
"text": [
"Permanent congenital hypothyroidism is most often caused by an abnormally formed gland.",
"Suy giáp bẩm sinh vĩnh viễn thường do tuyến giáp phát triển bất thường."
],
"ref": "32980089",
"quote": "Permanent congenital hypothyroidism is most often caused by thyroid dysgenesis."
},
{
"kind": "epi",
"text": [
"In one series of thyroid dysgenesis, agenesis was the most common form, then ectopia, then hypoplasia.",
"Trong một nghiên cứu về loạn sản tuyến giáp, bất sản gặp nhiều nhất, sau đó là lạc chỗ rồi thiểu sản."
],
"ref": "25538886",
"quote": "Thyroid agenesis, ectopia and hypoplasia were diagnosed in 74 (78.7%), 14 (14.8%) and 6 (6.4%) patients respectively."
},
{
"kind": "cut",
"text": [
"Colour Doppler found ectopic thyroid that greyscale missed, but scintigraphy stays the reference.",
"Doppler màu phát hiện tuyến giáp lạc chỗ mà siêu âm thang xám bỏ sót, nhưng xạ hình vẫn là tiêu chuẩn tham chiếu."
],
"ref": "19674358",
"quote": "In the ectopia group, GSU failed to detect ectopic tissues in all cases, whereas CDU was successful in determining the presence of ectopic thyroid in 20 cases."
},
{
"kind": "ddx",
"text": [
"Thyroglossal duct cyst, parathyroid adenoma, nodal metastasis, the normal thymus extending into the neck (looks like a hypoechoic mass with echogenic dots).",
"Nang ống giáp lưỡi, u tuyến cận giáp, hạch di căn, tuyến ức bình thường lên vùng cổ (khối giảm âm có chấm tăng âm)."
]
}
],
"see": []
},
{
"id": "sinus-mastoid",
"region": "head",
"urgent": 2,
"name": [
"Complications of sinusitis and otitis",
"Biến chứng của viêm xoang và viêm tai"
],
"also": "viêm mô tế bào hốc mắt; viêm mô tế bào trước vách; áp xe dưới màng xương hốc mắt; viêm xương chũm; huyết khối xoang sigma; Chandler",
"fig": "orbital cellulitis subperiosteal abscess CT",
"variants": [
{
"id": "preseptal",
"exam": "ct-neck",
"name": [
"Preseptal cellulitis",
"Viêm mô tế bào trước vách"
],
"set": {
"sinuses": [
"Swelling of the {right|left} eyelids and periorbital soft tissue in front of the orbital septum; orbital fat, muscles and globe normal. {Ethmoid and maxillary sinusitis|Sinuses clear}.",
"Phù mi mắt và mô mềm quanh hốc mắt {phải|trái} phía trước vách hốc mắt; mỡ hốc mắt, cơ vận nhãn và nhãn cầu bình thường. {Viêm xoang sàng và hàm|Xoang thông thoáng}."
]
},
"drop": [],
"end": [
[
"Preseptal cellulitis, {right|left}, without orbital involvement.",
"Viêm mô tế bào trước vách, bên {phải|trái}, chưa lan vào hốc mắt."
]
]
},
{
"id": "orbital",
"exam": "ct-neck",
"name": [
"Orbital complication",
"Biến chứng hốc mắt"
],
"set": {
"sinuses": [
"{Right|Left} ethmoid sinusitis. {Rim-enhancing collection {size} × {size2} mm along the medial orbital wall (subperiosteal abscess), volume about {vol} ml, {near|away from} the orbital apex|Stranding of the orbital fat without a collection (orbital cellulitis)}; {proptosis|no proptosis}, medial rectus displaced.",
"Viêm xoang sàng {phải|trái}. {Ổ tụ dịch viền ngấm thuốc {size} × {size2} mm dọc thành trong hốc mắt (áp xe dưới màng xương), thể tích khoảng {vol} ml, {gần|xa} đỉnh hốc mắt|Thâm nhiễm mỡ hốc mắt, chưa có ổ tụ dịch (viêm mô tế bào hốc mắt)}; {lồi mắt|không lồi mắt}, cơ thẳng trong bị đẩy lệch."
],
"vessels": [
"Superior ophthalmic vein and cavernous sinus {patent|with thrombus}.",
"Tĩnh mạch mắt trên và xoang hang {thông|có huyết khối}."
]
},
"drop": [],
"end": [
[
"{Subperiosteal abscess of the {right|left} orbit, about {vol} ml|Orbital cellulitis, {right|left}, without abscess}, from ethmoid sinusitis. Ophthalmology and ENT review.",
"{Áp xe dưới màng xương hốc mắt {phải|trái}, khoảng {vol} ml|Viêm mô tế bào hốc mắt {phải|trái}, chưa có áp xe}, do viêm xoang sàng. Đề nghị hội chẩn mắt và tai mũi họng."
]
]
},
{
"id": "mastoid",
"exam": "ct-neck",
"name": [
"Mastoiditis",
"Viêm xương chũm"
],
"set": {
"mastoid": [
"{Right|Left} middle ear and mastoid opacified{, bony septa and cortex intact|, with erosion of the cortex and a subperiosteal abscess {size} mm behind the ear}.",
"Tai giữa và xương chũm {phải|trái} mờ{, vách xương và vỏ xương còn nguyên|, bào mòn vỏ xương và áp xe dưới màng xương {size} mm sau tai}."
],
"vessels": [
"Sigmoid sinus {patent|with a filling defect, suggesting thrombosis}. {No epidural collection|Epidural collection {size2} mm next to the sigmoid sinus}.",
"Xoang sigma {thông|có khuyết thuốc, gợi ý huyết khối}. {Không có ổ tụ dịch ngoài màng cứng|Ổ tụ dịch ngoài màng cứng {size2} mm cạnh xoang sigma}."
]
},
"drop": [],
"end": [
[
"Acute mastoiditis, {right|left}{, without| with} complications.",
"Viêm xương chũm cấp {phải|trái}{, chưa có| có} biến chứng."
]
]
},
{
"id": "sigmoid",
"exam": "ct-neck",
"name": [
"Sigmoid sinus thrombosis",
"Huyết khối xoang sigma"
],
"set": {
"mastoid": [
"{Right|Left} mastoid opacified{, with a subperiosteal abscess|, no subperiosteal abscess}.",
"Xương chũm {phải|trái} mờ{, kèm áp xe dưới màng xương|, không có áp xe dưới màng xương}."
],
"vessels": [
"Filling defect in the {right|left} sigmoid sinus {extending into the transverse sinus|and internal jugular vein|limited to the sigmoid}, with an enhancing wall (empty delta). {Epidural collection {size} mm|No epidural collection}.",
"Khuyết thuốc trong xoang sigma {phải|trái} {lan tới xoang ngang|và tĩnh mạch cảnh trong|chỉ giới hạn ở xoang sigma}, thành ngấm thuốc (dấu tam giác rỗng). {Ổ tụ dịch ngoài màng cứng {size} mm|Không có ổ tụ dịch ngoài màng cứng}."
]
},
"drop": [],
"end": [
[
"Otogenic sigmoid sinus thrombosis, {right|left}{, with an epidural abscess|, no epidural abscess}. MR venography to show its extent.",
"Huyết khối xoang sigma do tai, bên {phải|trái}{, kèm áp xe ngoài màng cứng|, không có áp xe ngoài màng cứng}. Đề nghị chụp tĩnh mạch cộng hưởng từ đánh giá lan rộng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A red, swollen eye after a cold, with pain on eye movement, reduced vision or proptosis; or a red, tender bulge behind the ear pushing it forward after otitis.",
"Mắt đỏ, sưng sau cảm lạnh, đau khi liếc, giảm thị lực hoặc lồi mắt; hoặc vùng sau tai sưng đỏ, đau, đẩy vành tai ra trước sau viêm tai giữa."
]
},
{
"kind": "cut",
"text": [
"Double vision, eye movement limits and proptosis were seen only in orbital cellulitis.",
"Nhìn đôi, hạn chế vận nhãn và lồi mắt chỉ gặp trong viêm mô tế bào hốc mắt."
],
"ref": "34636796",
"quote": "Diplopia, ophthalmoplegia and proptosis were only present in orbital cellulitis (P < 0.001)."
},
{
"kind": "epi",
"text": [
"CT showed abscesses in about 70% of orbital cellulitis, mostly medial subperiosteal.",
"Cắt lớp vi tính thấy áp xe ở khoảng 70% viêm mô tế bào hốc mắt, chủ yếu dưới màng xương thành trong."
],
"ref": "34636796",
"quote": "Abscesses were revealed in 70.6% of cases, especially medial subperiosteal abscesses (58.8%)."
},
{
"kind": "cut",
"text": [
"Every child with an abscess over 500 mm³ (0.5 ml) or over 5% of the orbital volume had surgery.",
"Mọi trẻ có áp xe trên 500 mm³ (0,5 ml) hoặc trên 5% thể tích hốc mắt đều được mổ."
],
"ref": "25529362",
"quote": "All patients with an abscess volume >500mm(3) or >5% of orbital volume were operated on whereas only 30% or 39% of patients, respectively, in case of smaller volumes (P<0.05)."
},
{
"kind": "cut",
"text": [
"An abscess closer to the orbital apex more often needed surgery.",
"Áp xe càng gần đỉnh hốc mắt càng hay phải mổ."
],
"ref": "33813099",
"quote": "Patients that required surgery had an abscess closer to the orbital apex with the majority, 25 (61.0%), being the most proximal to the apex, p = .004."
},
{
"kind": "epi",
"text": [
"Mastoiditis is the most common complication of acute otitis media.",
"Viêm xương chũm là biến chứng thường gặp nhất của viêm tai giữa cấp."
],
"ref": "32073562",
"quote": "Acute mastoiditis is the most common complication of acute otitis media."
},
{
"kind": "epi",
"text": [
"Sigmoid sinus thrombosis and epidural abscess are among its complications.",
"Huyết khối xoang sigma và áp xe ngoài màng cứng là các biến chứng của bệnh."
],
"ref": "32463007",
"quote": "Complications included sigmoid sinus thrombosis (3 out of 49) and extradural abscess (2 out of 51), amongst others; no fatalities occurred."
},
{
"kind": "next",
"text": [
"Most sigmoid sinus thromboses recanalised on follow-up imaging.",
"Phần lớn huyết khối xoang sigma tái thông trên hình ảnh theo dõi."
],
"ref": "24735608",
"quote": "Follow-up imaging, performed in 15 children, revealed partial or full recanalization in 87%."
},
{
"kind": "next",
"text": [
"Preseptal and early postseptal cellulitis can usually be treated without surgery.",
"Viêm mô tế bào trước vách và sau vách giai đoạn sớm thường điều trị không cần mổ."
],
"ref": "29859573",
"quote": "Pre-septal and post-septal cellulitis can generally be managed non-surgically"
},
{
"kind": "ddx",
"text": [
"Orbital: allergic or insect-bite eyelid swelling, dacryocystitis, orbital tumour (rhabdomyosarcoma, neuroblastoma metastasis). Ear: otitis externa, postauricular lymph node, cholesteatoma.",
"Hốc mắt: phù mi do dị ứng hoặc côn trùng đốt, viêm túi lệ, u hốc mắt (sarcoma cơ vân, di căn u nguyên bào thần kinh). Tai: viêm tai ngoài, hạch sau tai, cholesteatoma."
]
},
{
"kind": "trap",
"text": [
"Fluid in the mastoid cells is common in any otitis; mastoiditis needs bone erosion or clinical signs. Arachnoid granulations can mimic a sinus filling defect.",
"Dịch trong tế bào chũm thường gặp trong mọi viêm tai; viêm xương chũm cần có bào mòn xương hoặc dấu hiệu lâm sàng. Hạt màng nhện có thể giống khuyết thuốc trong xoang."
]
}
],
"see": []
},
{
"id": "salivary",
"region": "neck",
"urgent": 1,
"name": [
"Salivary glands: parotitis and stones",
"Tuyến nước bọt: viêm tuyến mang tai và sỏi"
],
"also": "viêm tuyến mang tai; viêm tuyến mang tai tái phát ở trẻ em; quai bị; sỏi tuyến nước bọt; viêm tuyến dưới hàm; áp xe tuyến mang tai",
"fig": "juvenile recurrent parotitis ultrasound",
"variants": [
{
"id": "jrp",
"exam": "us-neck",
"name": [
"Juvenile recurrent parotitis",
"Viêm tuyến mang tai tái phát ở trẻ em"
],
"set": {
"salivary": [
"{Right parotid gland|Left parotid gland|Both parotid glands} {enlarged|normal in size}, heterogeneous, with many small round hypoechoic areas 2 to 4 mm across the gland (sialectasis); {increased|normal} flow. Submandibular glands normal.",
"Tuyến mang tai {phải|trái|hai bên} {to|kích thước bình thường}, không đồng nhất, nhiều ổ giảm âm tròn nhỏ 2 đến 4 mm rải rác khắp tuyến (giãn ống tuyến); tưới máu {tăng|bình thường}. Tuyến dưới hàm bình thường."
],
"nodes": [
"Small reactive intraparotid nodes.",
"Vài hạch nhỏ phản ứng trong tuyến mang tai."
]
},
"drop": [],
"end": [
[
"Appearances typical of juvenile recurrent parotitis, {right|left|both sides}.",
"Hình ảnh điển hình viêm tuyến mang tai tái phát ở trẻ em, {bên phải|bên trái|hai bên}."
]
]
},
{
"id": "acute",
"exam": "us-neck",
"name": [
"Acute parotitis",
"Viêm tuyến mang tai cấp"
],
"set": {
"salivary": [
"{Right parotid gland|Left parotid gland|Both parotid glands} enlarged, hypoechoic and hypervascular{; collection {size} mm in the gland (abscess)|; no collection}.",
"Tuyến mang tai {phải|trái|hai bên} to, giảm âm, tăng tưới máu{; ổ tụ dịch {size} mm trong tuyến (áp xe)|; không có ổ tụ dịch}."
]
},
"drop": [],
"end": [
[
"Acute parotitis, {right|left|both sides}{, with an intraglandular abscess|, no abscess}. {Correlate with vaccination history|Bilateral swelling in an unvaccinated child suggests mumps}.",
"Viêm tuyến mang tai cấp, {bên phải|bên trái|hai bên}{, có áp xe trong tuyến|, không có áp xe}. {Đối chiếu tiền sử tiêm phòng|Sưng hai bên ở trẻ chưa tiêm phòng gợi ý quai bị}."
]
]
},
{
"id": "stone",
"exam": "us-neck",
"name": [
"Submandibular stone",
"Sỏi tuyến dưới hàm"
],
"set": {
"salivary": [
"Echogenic stone {size} mm with acoustic shadow in the {right|left} {submandibular duct|submandibular gland hilum}; duct dilated to {size2} mm; gland {enlarged and hypoechoic|normal}. Parotids normal.",
"Sỏi tăng âm {size} mm có bóng lưng ở {ống tuyến dưới hàm|rốn tuyến dưới hàm} {phải|trái}; ống tuyến giãn {size2} mm; tuyến {to, giảm âm|bình thường}. Tuyến mang tai bình thường."
]
},
"drop": [],
"end": [
[
"{Right|Left} submandibular stone, {size} mm, with duct dilatation.",
"Sỏi tuyến dưới hàm {phải|trái}, {size} mm, kèm giãn ống tuyến."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Painful swelling in front of the ear or under the jaw, worse with eating; recurrent episodes from early childhood suggest juvenile recurrent parotitis.",
"Sưng đau trước tai hoặc dưới hàm, tăng khi ăn; các đợt tái phát từ nhỏ gợi ý viêm tuyến mang tai tái phát ở trẻ em."
]
},
{
"kind": "epi",
"text": [
"Viral parotitis and juvenile recurrent parotitis are the two most common causes in children.",
"Viêm tuyến mang tai do virus và viêm tuyến mang tai tái phát là hai nguyên nhân thường gặp nhất ở trẻ."
],
"ref": "25128215",
"quote": "Viral parotitis and juvenile recurrent parotitis are the two most common causes."
},
{
"kind": "epi",
"text": [
"Salivary gland inflammation makes up to 10% of salivary disease in children.",
"Viêm tuyến nước bọt chiếm tới 10% bệnh lý tuyến nước bọt ở trẻ em."
],
"ref": "25128215",
"quote": "Sialadenitis in the pediatric population accounts for up to 10% of all salivary gland disease."
},
{
"kind": "cut",
"text": [
"Juvenile recurrent parotitis has typical ultrasound and MRI findings; work-up mainly excludes other diseases.",
"Viêm tuyến mang tai tái phát có hình ảnh siêu âm và cộng hưởng từ điển hình; thăm dò chủ yếu để loại trừ bệnh khác."
],
"ref": "33421670",
"quote": "Investigation typically focuses on the exclusion of other diseases and immunodeficiencies, however there are noted typical radiological findings on both ultrasound and magnetic resonance imaging."
},
{
"kind": "epi",
"text": [
"Episodes can occur up to 30 times a year.",
"Các đợt có thể xảy ra tới 30 lần mỗi năm."
],
"ref": "33421670",
"quote": "Acute episodes of JRP can occur up to 30 times per year and have a significant impact on the quality of life of an affected child."
},
{
"kind": "epi",
"text": [
"More than 80% of salivary stones are in the submandibular glands.",
"Hơn 80% sỏi tuyến nước bọt nằm ở tuyến dưới hàm."
],
"ref": "38905553",
"quote": "The submandibular glands are responsible for more than 80% of salivary stones."
},
{
"kind": "next",
"text": [
"Ultrasound is enough for most salivary swellings; a stone that does not show on ultrasound or a mass needs MRI.",
"Siêu âm đủ cho phần lớn trường hợp sưng tuyến nước bọt; sỏi không thấy trên siêu âm hoặc có khối cần chụp cộng hưởng từ."
]
},
{
"kind": "ddx",
"text": [
"Mumps (in unvaccinated children), lymphadenitis of the intraparotid nodes, first branchial cleft cyst, haemangioma or vascular malformation of the parotid, Sjögren syndrome, HIV-related cysts.",
"Quai bị (ở trẻ chưa tiêm phòng), viêm hạch trong tuyến mang tai, nang khe mang thứ nhất, u máu hoặc dị dạng mạch máu tuyến mang tai, hội chứng Sjögren, nang liên quan HIV."
]
}
],
"see": []
}
],
"refs": {
"24996813": {
"title": "The simple sacral dimple: diagnostic yield of ultrasound in neonates.",
"authors": "Kucera JN, Coley I, et al.",
"journal": "Pediatr Radiol",
"year": "2015",
"doi": "10.1007/s00247-014-3110-1"
},
"41339293": {
"title": "Evaluating the Diagnostic Utility of Spinal Ultrasound in Neonates With a Simple Sacral Dimple: An Eight-Year Retrospective Study.",
"authors": "Tattersall N, Stam L, et al.",
"journal": "J Med Radiat Sci",
"year": "2026",
"doi": "10.1002/jmrs.70046"
},
"29075839": {
"title": "Occult spinal dysraphisms in newborns with skin markers: role of ultrasonography and magnetic resonance imaging.",
"authors": "Ausili E, Maresca G, et al.",
"journal": "Childs Nerv Syst",
"year": "2018",
"doi": "10.1007/s00381-017-3638-0"
},
"28279990": {
"title": "Hindbrain Herniation in Chiari II Malformation on Fetal and Postnatal MRI.",
"authors": "Nagaraj UD, Bierbrauer KS, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "2017",
"doi": "10.3174/ajnr.A5116"
},
"19240974": {
"title": "Congenital spinal lipomatous malformations: part I--Classification.",
"authors": "Muthukumar N",
"journal": "Acta Neurochir (Wien)",
"year": "2009",
"doi": "10.1007/s00701-009-0208-6"
},
"28593553": {
"title": "Prenatal diagnosis of spina bifida: from intracranial translucency to intrauterine surgery.",
"authors": "Sepulveda W, Wong AE, et al.",
"journal": "Childs Nerv Syst",
"year": "2017",
"doi": "10.1007/s00381-017-3445-7"
},
"34794603": {
"title": "ACR Appropriateness Criteria Suspected Spine Infection.",
"authors": "Expert Panel on Neurological Imaging, Ortiz AO, et al.",
"journal": "J Am Coll Radiol",
"year": "2021",
"doi": "10.1016/j.jacr.2021.09.001"
},
"27221307": {
"title": "[Spondylodiscitis in children and adolescents].",
"authors": "Volker A, Schubert S, et al.",
"journal": "Orthopade",
"year": "2016",
"doi": "10.1007/s00132-016-3273-6"
},
"30575890": {
"title": "Clinical, Radiologic, and Prognostic Features of Myelitis Associated With Myelin Oligodendrocyte Glycoprotein Autoantibody.",
"authors": "Dubey D, Pittock SJ, et al.",
"journal": "JAMA Neurol",
"year": "2019",
"doi": "10.1001/jamaneurol.2018.4053"
},
"27572861": {
"title": "Pediatric transverse myelitis.",
"authors": "Absoud M, Greenberg BM, et al.",
"journal": "Neurology",
"year": "2016",
"doi": "10.1212/WNL.0000000000002820"
},
"32143233": {
"title": "Acute Flaccid Myelitis: A Clinical Review.",
"authors": "Murphy OC, Pardo CA",
"journal": "Semin Neurol",
"year": "2020",
"doi": "10.1055/s-0040-1705123"
},
"25636706": {
"title": "Longitudinally extensive myelopathy in children.",
"authors": "Sorte DE, Poretti A, et al.",
"journal": "Pediatr Radiol",
"year": "2015",
"doi": "10.1007/s00247-014-3225-4"
},
"38843852": {
"title": "PECARN prediction rule for cervical spine imaging of children presenting to the emergency department with blunt trauma: a multicentre prospective observational study.",
"authors": "Leonard JC, Harding M, et al.",
"journal": "Lancet Child Adolesc Health",
"year": "2024",
"doi": "10.1016/S2352-4642(24)00104-4"
},
"38517085": {
"title": "Triage tools for detecting cervical spine injury in paediatric trauma patients.",
"authors": "Tavender E, Eapen N, et al.",
"journal": "Cochrane Database Syst Rev",
"year": "2024",
"doi": "10.1002/14651858.CD011686.pub3"
},
"18353536": {
"title": "SCIWORA in MRI era.",
"authors": "Yucesoy K, Yuksel KZ",
"journal": "Clin Neurol Neurosurg",
"year": "2008",
"doi": "10.1016/j.clineuro.2008.02.004"
},
"36846073": {
"title": "Pediatric spinal injuries- current concepts.",
"authors": "Kalanjiyam GP, Kanna RM, et al.",
"journal": "J Clin Orthop Trauma",
"year": "2023",
"doi": "10.1016/j.jcot.2023.102122"
},
"36530812": {
"title": "Fibromatosis Colli: About 26 Cases.",
"authors": "Sabounji SM, Gueye D, et al.",
"journal": "J Indian Assoc Pediatr Surg",
"year": "2022",
"doi": "10.4103/jiaps.jiaps_174_21"
},
"22506145": {
"title": "The thickness of the sternocleidomastoid muscle as a prognostic factor for congenital muscular torticollis.",
"authors": "Han JD, Kim SH, et al.",
"journal": "Ann Rehabil Med",
"year": "2011",
"doi": "10.5535/arm.2011.35.3.361"
},
"33064218": {
"title": "Atlantoaxial rotatory subluxation/fixation and Grisel's syndrome in children: clinical and radiological prognostic factors.",
"authors": "Spinnato P, Zarantonello P, et al.",
"journal": "Eur J Pediatr",
"year": "2021",
"doi": "10.1007/s00431-020-03836-9"
},
"30610334": {
"title": "Grisel's Syndrome: Non-traumatic Atlantoaxial Rotatory Subluxation-Report of Five Cases and Review of the Literature.",
"authors": "Iaccarino C, Francesca O, et al.",
"journal": "Acta Neurochir Suppl",
"year": "2019",
"doi": "10.1007/978-3-319-62515-7_40"
},
"30396417": {
"title": "Congenital Neck Masses.",
"authors": "Quintanilla-Dieck L, Penn EB",
"journal": "Clin Perinatol",
"year": "2018",
"doi": "10.1016/j.clp.2018.07.012"
},
"37390846": {
"title": "Preoperative investigations in thyroglossal duct cyst surgery: a 9-year experience and proposed practice guide.",
"authors": "Mettias B, Cole S, et al.",
"journal": "Ann R Coll Surg Engl",
"year": "2023",
"doi": "10.1308/rcsann.2022.0060"
},
"31734224": {
"title": "Sclerotherapy for lymphatic malformations of head and neck: Systematic review and meta-analysis.",
"authors": "De Maria L, De Sanctis P, et al.",
"journal": "J Vasc Surg Venous Lymphat Disord",
"year": "2020",
"doi": "10.1016/j.jvsv.2019.09.007"
},
"26421368": {
"title": "Doxycycline sclerotherapy in children with head and neck lymphatic malformations.",
"authors": "Cheng J",
"journal": "J Pediatr Surg",
"year": "2015",
"doi": "10.1016/j.jpedsurg.2015.08.051"
},
"16402978": {
"title": "Is ultrasound useful for evaluating paediatric inflammatory neck masses?",
"authors": "Douglas SA, Jennings S, et al.",
"journal": "Clin Otolaryngol",
"year": "2005",
"doi": "10.1111/j.1749-4486.2005.01083.x"
},
"16906393": {
"title": "The sonographic characteristics of nontuberculous mycobacterial cervicofacial lymphadenitis in children.",
"authors": "Lindeboom JA, Smets AM, et al.",
"journal": "Pediatr Radiol",
"year": "2006",
"doi": "10.1007/s00247-006-0271-6"
},
"27553593": {
"title": "Suggested Protocol for Managing Acute Suppurative Cervical Lymphadenitis in Children to Reduce Unnecessary Surgical Interventions.",
"authors": "Kwon M, Seo JH, et al.",
"journal": "Ann Otol Rhinol Laryngol",
"year": "2016",
"doi": "10.1177/0003489416665194"
},
"31697616": {
"title": "Extrapulmonary Tuberculosis: Pathophysiology and Imaging Findings.",
"authors": "Rodriguez-Takeuchi SY, Renjifo ME, et al.",
"journal": "Radiographics",
"year": "2019",
"doi": "10.1148/rg.2019190109"
},
"34605585": {
"title": "Magnetic resonance imaging accuracy before surgery in children with retropharyngeal abscesses.",
"authors": "Conte M, Vinci F, et al.",
"journal": "J Paediatr Child Health",
"year": "2022",
"doi": "10.1111/jpc.15761"
},
"19586761": {
"title": "[Retro- and parapharyngeal infections: standardization of their management].",
"authors": "Federici S, Silva C, et al.",
"journal": "Arch Pediatr",
"year": "2009",
"doi": "10.1016/j.arcped.2009.05.013"
},
"24695506": {
"title": "Evaluation and management of neck masses in children.",
"authors": "Meier JD, Grimmer JF",
"journal": "Am Fam Physician",
"year": "2014",
"doi": ""
},
"29728170": {
"title": "Pediatric lateral neck infections - Computed tomography vs ultrasound on initial evaluation.",
"authors": "Quinn NA, Olson JA, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2018",
"doi": "10.1016/j.ijporl.2018.04.001"
},
"26495798": {
"title": "Imaging Acute Airway Obstruction in Infants and Children.",
"authors": "Darras KE, Roston AT, et al.",
"journal": "Radiographics",
"year": "2015",
"doi": "10.1148/rg.2015150096"
},
"28292873": {
"title": "Variation in Inpatient Croup Management and Outcomes.",
"authors": "Tyler A, McLeod L, et al.",
"journal": "Pediatrics",
"year": "2017",
"doi": "10.1542/peds.2016-3582"
},
"23120655": {
"title": "Acute epiglottitis: a retrospective review of 47 patients in Kuwait.",
"authors": "Qazi IM, Jafar AM, et al.",
"journal": "Indian J Otolaryngol Head Neck Surg",
"year": "2009",
"doi": "10.1007/s12070-009-0087-4"
},
"28983667": {
"title": "Utility of adult-based ultrasound malignancy risk stratifications in pediatric thyroid nodules.",
"authors": "Martinez-Rios C, Daneman A, et al.",
"journal": "Pediatr Radiol",
"year": "2018",
"doi": "10.1007/s00247-017-3974-y"
},
"40525973": {
"title": "Pediatric Thyroid Nodules: K-TIRADS/ACR TI-RADS Pediatric-Specific Biopsy Cutoff Incorporating Clinical Risk Factors.",
"authors": "Lee DH, Cho YJ, et al.",
"journal": "Radiology",
"year": "2025",
"doi": "10.1148/radiol.241015"
},
"32980089": {
"title": "Pearls and Pitfalls in Pediatric Thyroid Imaging.",
"authors": "Silva CT, Navarro OM",
"journal": "Semin Ultrasound CT MR",
"year": "2020",
"doi": "10.1053/j.sult.2020.05.007"
},
"25538886": {
"title": "Agenesis and not ectopia is common in North Indian children with thyroid dysgenesis.",
"authors": "Dayal D, Sindhuja L, et al.",
"journal": "Indian J Endocrinol Metab",
"year": "2014",
"doi": "10.4103/2230-8210.145080"
},
"19674358": {
"title": "Diagnostic spectrum of congenital hypothyroidism in Turkish children.",
"authors": "Tamam M, Adalet I, et al.",
"journal": "Pediatr Int",
"year": "2009",
"doi": "10.1111/j.1442-200X.2008.02790.x"
},
"34636796": {
"title": "Preseptal Versus Orbital Cellulitis in Children: An Observational Study.",
"authors": "Miranda-Barrios J, Bravo-Queipo-de-Llano B, et al.",
"journal": "Pediatr Infect Dis J",
"year": "2021",
"doi": "10.1097/INF.0000000000003226"
},
"25529362": {
"title": "Subperiosteal orbital abscess: volumetric criteria for surgical drainage.",
"authors": "Tabarino F, Elmaleh-Berges M, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2015",
"doi": "10.1016/j.ijporl.2014.11.021"
},
"33813099": {
"title": "Pediatric subperiosteal orbital abscess characterization and prediction of size, location, and management.",
"authors": "McCoy JL, Dixit R, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2021",
"doi": "10.1016/j.ijporl.2021.110693"
},
"32463007": {
"title": "Acute mastoiditis in children: contemporary opportunities and challenges.",
"authors": "Mather M, Powell S, et al.",
"journal": "J Laryngol Otol",
"year": "2020",
"doi": "10.1017/S0022215120000833"
},
"24735608": {
"title": "Pediatric otogenic sigmoid sinus thrombosis: 12-Year experience.",
"authors": "Ulanovski D, Yacobovich J, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2014",
"doi": "10.1016/j.ijporl.2014.03.016"
},
"33421670": {
"title": "Juvenile recurrent parotitis: Review and proposed management algorithm.",
"authors": "Wood J, Toll EC, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2021",
"doi": "10.1016/j.ijporl.2021.110617"
},
"25128215": {
"title": "Pediatric sialadenitis.",
"authors": "Francis CL, Larsen CG",
"journal": "Otolaryngol Clin North Am",
"year": "2014",
"doi": "10.1016/j.otc.2014.06.009"
},
"38905553": {
"title": "Salivary Gland Disorders: Rapid Evidence Review.",
"authors": "Kim MJ, Milliren A, et al.",
"journal": "Am Fam Physician",
"year": "2024",
"doi": ""
}
}
});
