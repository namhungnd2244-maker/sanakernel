// Report templates, batch 4: brain and skull, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 4,
"prepared": "2026-12-27",
"exams": [
{
"id": "us-skull",
"mod": "us",
"name": [
"CRANIAL SUTURE ULTRASOUND",
"SIÊU ÂM KHỚP SỌ"
],
"lines": [
[
"technique",
[
"High-frequency linear probe across each suture, perpendicular to it.",
"Đầu dò thẳng tần số cao đặt vuông góc với từng khớp sọ."
]
],
[
"sagittal",
[
"Sagittal suture: open, a hypoechoic gap between the bone edges along its length.",
"Khớp dọc giữa: còn mở, có khe giảm âm giữa hai bờ xương suốt chiều dài."
]
],
[
"coronal",
[
"Coronal sutures: open on both sides.",
"Khớp vành: còn mở hai bên."
]
],
[
"lambdoid",
[
"Lambdoid sutures: open on both sides.",
"Khớp lam đa: còn mở hai bên."
]
],
[
"metopic",
[
"Metopic suture: {open|physiologically closing, without a ridge}.",
"Khớp trán: {còn mở|đang đóng sinh lý, không có gờ}."
]
],
[
"fontanelle",
[
"Anterior fontanelle open, {size} mm.",
"Thóp trước còn mở, kích thước {size} mm."
]
]
],
"end": [
[
"All sutures open on ultrasound.",
"Các khớp sọ còn mở trên siêu âm."
]
]
}
],
"labels": {
"vi": [
"Ventricular index, mm",
"Chỉ số não thất, mm"
],
"ahw": [
"Anterior horn width, mm",
"Bề rộng sừng trán, mm"
],
"td": [
"Thalamo-occipital distance, mm",
"Khoảng đồi thị - chẩm, mm"
],
"ratio": [
"Ratio",
"Tỉ số"
]
},
"conditions": [
{
"id": "ivh",
"region": "neuro",
"urgent": 3,
"name": [
"Germinal matrix and intraventricular haemorrhage of prematurity",
"Xuất huyết mầm và xuất huyết não thất ở trẻ sinh non"
],
"also": "xuất huyết não thất; xuất huyết mầm; giãn não thất sau xuất huyết; nhồi máu xuất huyết quanh não thất; IVH; PVHI; siêu âm qua thóp",
"fig": "intraventricular hemorrhage preterm ultrasound",
"variants": [
{
"id": "g1",
"exam": "us-brain",
"name": [
"Germinal matrix haemorrhage (grade I)",
"Xuất huyết mầm (độ I)"
],
"set": {
"germinal": [
"Echogenic focus {size} mm in the {right|left|both} caudothalamic groove, not extending into the ventricle.",
"Ổ tăng âm {size} mm ở rãnh đuôi - đồi thị {phải|trái|hai bên}, chưa tràn vào não thất."
]
},
"drop": [],
"end": [
[
"Germinal matrix haemorrhage, {right|left|both sides}, grade I (Papile). Repeat cranial ultrasound as per the unit's screening schedule.",
"Xuất huyết vùng mầm {bên phải|bên trái|hai bên}, độ I theo Papile. Siêu âm qua thóp lại theo lịch tầm soát của khoa."
]
]
},
{
"id": "g2",
"exam": "us-brain",
"name": [
"Intraventricular haemorrhage without dilatation (grade II)",
"Xuất huyết não thất không giãn (độ II)"
],
"set": {
"germinal": [
"Germinal matrix haemorrhage in the {right|left|both} caudothalamic groove.",
"Xuất huyết vùng mầm ở rãnh đuôi - đồi thị {phải|trái|hai bên}."
],
"ventricles": [
"Blood in the {right|left|both} lateral ventricle, filling less than half of it, without dilatation. Ventricular index {vi} mm.",
"Máu trong não thất bên {phải|trái|hai bên}, chiếm dưới một nửa lòng não thất, không giãn. Chỉ số não thất {vi} mm."
]
},
"drop": [],
"end": [
[
"Intraventricular haemorrhage, grade II (Papile), without ventricular dilatation. Follow-up ultrasound to look for dilatation.",
"Xuất huyết não thất độ II theo Papile, não thất không giãn. Siêu âm theo dõi để phát hiện giãn não thất."
]
]
},
{
"id": "g3",
"exam": "us-brain",
"name": [
"Intraventricular haemorrhage with dilatation (grade III)",
"Xuất huyết não thất có giãn (độ III)"
],
"set": {
"germinal": [
"Germinal matrix haemorrhage in the {right|left|both} caudothalamic groove.",
"Xuất huyết vùng mầm ở rãnh đuôi - đồi thị {phải|trái|hai bên}."
],
"ventricles": [
"Clot filling more than half of the {right|left|both} lateral ventricle, which is dilated: ventricular index {vi} mm, anterior horn width {ahw} mm.",
"Cục máu đông chiếm trên một nửa não thất bên {phải|trái|hai bên}, não thất giãn: chỉ số não thất {vi} mm, bề rộng sừng trán {ahw} mm."
]
},
"drop": [],
"end": [
[
"Intraventricular haemorrhage, grade III (Papile), with ventricular dilatation. Ultrasound once or twice a week to follow ventricular size.",
"Xuất huyết não thất độ III theo Papile, giãn não thất. Siêu âm một đến hai lần mỗi tuần để theo dõi kích thước não thất."
]
]
},
{
"id": "g4",
"exam": "us-brain",
"name": [
"Periventricular haemorrhagic infarction",
"Nhồi máu xuất huyết quanh não thất"
],
"set": {
"germinal": [
"Germinal matrix and intraventricular haemorrhage on the {right|left}.",
"Xuất huyết vùng mầm và não thất bên {phải|trái}."
],
"ventricles": [
"Lateral ventricles {not dilated|dilated, ventricular index {vi} mm}.",
"Não thất bên {không giãn|giãn, chỉ số não thất {vi} mm}."
],
"white": [
"Fan-shaped echogenic area {size} mm in the {right|left} periventricular white matter next to the haemorrhage, {frontal|parietal|frontoparietal}.",
"Vùng tăng âm hình quạt {size} mm ở chất trắng quanh não thất {phải|trái}, cạnh vùng xuất huyết, {vùng trán|vùng đỉnh|vùng trán - đỉnh}."
]
},
"drop": [],
"end": [
[
"Intraventricular haemorrhage with periventricular haemorrhagic infarction on the {right|left}. High risk of a later porencephalic cyst and unilateral motor impairment.",
"Xuất huyết não thất kèm nhồi máu xuất huyết quanh não thất bên {phải|trái}. Nguy cơ cao hình thành nang não và di chứng vận động một bên."
]
]
},
{
"id": "phh",
"exam": "us-brain",
"name": [
"Post-haemorrhagic ventricular dilatation",
"Giãn não thất sau xuất huyết"
],
"set": {
"ventricles": [
"Progressive dilatation of the lateral ventricles: ventricular index right {vi} mm, left {vi2} mm; anterior horn width {ahw} mm; thalamo-occipital distance {td} mm. Third ventricle {dilated|not dilated}, fourth ventricle {dilated|not dilated}. Ventricular walls {smooth|irregular, echogenic}.",
"Não thất bên giãn tăng dần: chỉ số não thất phải {vi} mm, trái {vi2} mm; bề rộng sừng trán {ahw} mm; khoảng đồi thị - chẩm {td} mm. Não thất ba {giãn|không giãn}, não thất bốn {giãn|không giãn}. Thành não thất {nhẵn|không đều, tăng âm}."
],
"doppler": [
"Anterior cerebral artery resistive index {ri}, {rising with fontanelle compression|unchanged with compression}.",
"Chỉ số kháng động mạch não trước {ri}, {tăng khi ép thóp|không đổi khi ép thóp}."
]
},
"drop": [],
"end": [
[
"Post-haemorrhagic ventricular dilatation, ventricular index {vi} mm and anterior horn width {ahw} mm, {above|below} the early intervention threshold. Neurosurgical consultation advised.",
"Giãn não thất sau xuất huyết, chỉ số não thất {vi} mm, bề rộng sừng trán {ahw} mm, {vượt|chưa vượt} ngưỡng can thiệp sớm. Đề nghị hội chẩn phẫu thuật thần kinh."
]
]
},
{
"id": "cerebellar",
"exam": "us-brain",
"name": [
"Cerebellar haemorrhage (mastoid view)",
"Xuất huyết tiểu não (cửa sổ xương chũm)"
],
"set": {
"fossa": [
"Through the mastoid fontanelle: echogenic focus {size} mm in the {right|left} cerebellar hemisphere. Fourth ventricle {normal|compressed}.",
"Qua thóp chũm: ổ tăng âm {size} mm ở bán cầu tiểu não {phải|trái}. Não thất bốn {bình thường|bị chèn ép}."
]
},
"drop": [],
"end": [
[
"Cerebellar haemorrhage, {right|left}, {size} mm. MRI at term-equivalent age advised.",
"Xuất huyết tiểu não {phải|trái}, {size} mm. Đề nghị chụp cộng hưởng từ ở tuổi tương đương đủ tháng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A baby born very preterm or with very low birth weight, mostly in the first 3 days of life; often silent, sometimes a drop in haemoglobin, a tense fontanelle or seizures.",
"Trẻ sinh rất non hoặc rất nhẹ cân, thường trong 3 ngày đầu; hay không có triệu chứng, đôi khi tụt hemoglobin, thóp phồng hoặc co giật."
]
},
{
"kind": "epi",
"text": [
"About one in five very low birth weight babies has an intraventricular haemorrhage; the haemorrhagic infarction drives the prognosis.",
"Khoảng 1/5 trẻ rất nhẹ cân bị xuất huyết não thất; nhồi máu xuất huyết quanh não thất quyết định tiên lượng."
],
"ref": "33061747",
"quote": "The main determinant of prognosis is periventricular hemorrhagic infarction and its severity."
},
{
"kind": "next",
"text": [
"Screening usually includes two scans, the first between day 3 and day 14.",
"Tầm soát thường gồm hai lần siêu âm, lần đầu từ ngày 3 đến ngày 14."
],
"ref": "26008871",
"quote": "There are typically two screening examinations, with the initial cranial sonography performed between 3 days and 14 days after birth"
},
{
"kind": "cut",
"text": [
"Intervention thresholds: low, ventricular index above the 97th centile and anterior horn width over 6 mm; high, index above the 97th centile plus 4 mm and anterior horn over 10 mm. Earlier intervention went with fewer deaths or severe disability.",
"Ngưỡng can thiệp: thấp khi chỉ số não thất trên bách phân vị 97 và sừng trán trên 6 mm; cao khi chỉ số não thất trên bách phân vị 97 cộng 4 mm và sừng trán trên 10 mm. Can thiệp sớm hơn đi kèm ít tử vong hoặc tàn tật nặng hơn."
],
"ref": "32800815",
"quote": "a low threshold (ventricular index of >p97 and anterior horn width of >6 mm) or high threshold (ventricular index of >p97 + 4 mm and anterior horn width of >10 mm)"
},
{
"kind": "trap",
"text": [
"Centres grade haemorrhage and measure ventricles in different ways: name the grading system and the measurements in the report.",
"Các trung tâm phân độ xuất huyết và đo não thất theo nhiều cách: ghi rõ hệ thống phân độ và cách đo trong phiếu."
],
"ref": "35879446",
"quote": "Results revealed a range of ways to report germinal matrix hemorrhage and measure ventricular indices to assess ventricular dilatation."
},
{
"kind": "ddx",
"text": [
"Choroid plexus (normal, echogenic, tapers behind the caudothalamic groove), germinolytic or subependymal cysts, periventricular leukomalacia, venous infarction from sinus thrombosis.",
"Đám rối mạch mạc (bình thường, tăng âm, thuôn nhỏ phía sau rãnh đuôi - đồi thị), nang dưới màng não thất, nhuyễn hóa chất trắng quanh não thất, nhồi máu tĩnh mạch do huyết khối xoang."
]
},
{
"kind": "next",
"text": [
"Report the grade, side and ventricular measurements on every scan, and compare with the previous one.",
"Ghi độ, bên và số đo não thất trên mỗi lần siêu âm, và so sánh với lần trước."
]
}
],
"see": [
"32218535"
]
},
{
"id": "pvl",
"region": "neuro",
"urgent": 2,
"name": [
"White matter injury of prematurity (periventricular leukomalacia)",
"Tổn thương chất trắng ở trẻ sinh non (nhuyễn hóa chất trắng quanh não thất)"
],
"also": "nhuyễn hóa chất trắng quanh não thất; PVL; tổn thương chất trắng; bại não; nang quanh não thất",
"fig": "periventricular leukomalacia",
"variants": [
{
"id": "echogenic",
"exam": "us-brain",
"name": [
"Persistent periventricular echogenicity",
"Tăng âm quanh não thất kéo dài"
],
"set": {
"white": [
"Periventricular white matter {more echogenic than the choroid plexus|as echogenic as the choroid plexus}, {frontal|parietal|frontal and parietal}, {symmetrical|asymmetrical}, present for {time}. No cyst.",
"Chất trắng quanh não thất {tăng âm hơn đám rối mạch mạc|tăng âm bằng đám rối mạch mạc}, vùng {trán|đỉnh|trán và đỉnh}, {đối xứng|không đối xứng}, kéo dài {time}. Không có nang."
]
},
"drop": [],
"end": [
[
"Persistent periventricular echogenicity without cysts. Ultrasound follow-up and MRI at term-equivalent age advised.",
"Tăng âm quanh não thất kéo dài, chưa có nang. Đề nghị siêu âm theo dõi và chụp cộng hưởng từ ở tuổi tương đương đủ tháng."
]
]
},
{
"id": "cystic",
"exam": "us-brain",
"name": [
"Cystic periventricular leukomalacia",
"Nhuyễn hóa chất trắng dạng nang"
],
"set": {
"white": [
"Multiple small cysts, up to {size} mm, in the periventricular white matter, {frontal|parietal|parieto-occipital|extensive}, {both sides|right side|left side}.",
"Nhiều nang nhỏ tới {size} mm ở chất trắng quanh não thất, vùng {trán|đỉnh|đỉnh - chẩm|lan rộng}, {hai bên|bên phải|bên trái}."
],
"ventricles": [
"Lateral ventricles {not dilated|mildly dilated with irregular walls}.",
"Não thất bên {không giãn|giãn nhẹ, thành không đều}."
]
},
"drop": [],
"end": [
[
"Cystic periventricular leukomalacia, {frontal|parietal|parieto-occipital|extensive}. High risk of cerebral palsy; neurodevelopmental follow-up advised.",
"Nhuyễn hóa chất trắng quanh não thất dạng nang, vùng {trán|đỉnh|đỉnh - chẩm|lan rộng}. Nguy cơ cao bại não; đề nghị theo dõi phát triển thần kinh."
]
]
},
{
"id": "mri-term",
"exam": "mr-brain",
"name": [
"MRI at term-equivalent age",
"Cộng hưởng từ ở tuổi tương đương đủ tháng"
],
"set": {
"white": [
"{Punctate T1 hyperintense lesions in the periventricular white matter, {count} in number|Diffuse excessive high signal in the white matter on T2|Loss of white matter volume with irregular ventricular walls}.",
"{Các tổn thương dạng chấm tăng tín hiệu T1 ở chất trắng quanh não thất, số lượng {count}|Tăng tín hiệu lan tỏa chất trắng trên T2|Giảm thể tích chất trắng, thành não thất không đều}."
],
"deep": [
"Posterior limb of the internal capsule: {myelinated normally|myelination reduced}. Basal ganglia and thalami normal.",
"Cánh tay sau bao trong: {myelin hóa bình thường|giảm myelin hóa}. Nhân nền và đồi thị bình thường."
],
"fossa": [
"Cerebellum {normal|with small haemorrhages on susceptibility imaging}.",
"Tiểu não {bình thường|có ổ xuất huyết nhỏ trên chuỗi xung nhạy từ}."
]
},
"drop": [],
"end": [
[
"White matter injury of prematurity on MRI at term-equivalent age, {mild|moderate|severe}.",
"Tổn thương chất trắng của trẻ sinh non trên cộng hưởng từ ở tuổi tương đương đủ tháng, mức độ {nhẹ|vừa|nặng}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A preterm baby, often after infection, hypotension or chorioamnionitis; usually no symptoms at the time.",
"Trẻ sinh non, thường sau nhiễm khuẩn, tụt huyết áp hoặc viêm màng ối; thường không có triệu chứng lúc đó."
]
},
{
"kind": "epi",
"text": [
"White matter injury is the most common cause of later cerebral palsy in preterm children.",
"Tổn thương chất trắng là nguyên nhân thường gặp nhất của bại não ở trẻ sinh non."
],
"ref": "28534077",
"quote": "the most common cause of chronic neurological morbidity from cerebral palsy"
},
{
"kind": "epi",
"text": [
"Cystic periventricular leukomalacia has become less frequent, and it remains an independent risk factor for cerebral palsy.",
"Nhuyễn hóa chất trắng dạng nang ngày càng ít gặp, nhưng vẫn là yếu tố nguy cơ độc lập của bại não."
],
"ref": "21367430",
"quote": "Independent risk factors for CP were c-PVL and severe intraventricular hemorrhage"
},
{
"kind": "trap",
"text": [
"Ultrasound shows cystic disease reliably but misses the diffuse, non-cystic injury that is now the most common form.",
"Siêu âm phát hiện tin cậy thể nang nhưng bỏ sót tổn thương lan tỏa không nang, nay là thể thường gặp nhất."
],
"ref": "32218534",
"quote": "magnetic resonance imaging is superior to CUS in detecting the diffuse and more subtle forms of WMI that prevail in very premature infants surviving nowadays"
},
{
"kind": "next",
"text": [
"MRI finds punctate and diffuse white matter lesions, small haemorrhages and cerebellar injury that ultrasound misses.",
"Cộng hưởng từ phát hiện tổn thương chất trắng dạng chấm và lan tỏa, xuất huyết nhỏ và tổn thương tiểu não mà siêu âm bỏ sót."
],
"ref": "24524447",
"quote": "MRI, which is more sensitive, is especially useful in the identification of small intraventricular hemorrhage; cerebellar hemorrhage; punctate lesion in the white matter and cerebellum; and diffuse, noncystic white matter injury."
},
{
"kind": "trap",
"text": [
"The normal peritrigonal halo of the preterm brain is less echogenic than the choroid plexus; use the same settings and both coronal and sagittal views.",
"Vùng tăng âm sinh lý quanh tam giác não thất ở trẻ non tháng có hồi âm thấp hơn đám rối mạch mạc; dùng cùng thông số và cả mặt cắt đứng ngang lẫn dọc."
]
},
{
"kind": "ddx",
"text": [
"Haemorrhagic infarction (one-sided, fan-shaped, next to a haemorrhage), germinolytic cysts, metabolic disease, congenital infection.",
"Nhồi máu xuất huyết (một bên, hình quạt, cạnh xuất huyết), nang dưới màng não thất, bệnh chuyển hóa, nhiễm trùng bẩm sinh."
]
}
],
"see": []
},
{
"id": "hie",
"region": "neuro",
"urgent": 3,
"name": [
"Hypoxic-ischaemic encephalopathy of the term newborn",
"Bệnh não thiếu oxy - thiếu máu cục bộ ở trẻ đủ tháng"
],
"also": "bệnh não thiếu oxy thiếu máu cục bộ; ngạt chu sinh; hạ thân nhiệt điều trị; tổn thương nhân nền đồi thị; vùng giáp ranh; HIE; nhồi máu não chu sinh",
"fig": "hypoxic ischemic encephalopathy MRI neonate",
"variants": [
{
"id": "central",
"exam": "mr-brain",
"name": [
"Basal ganglia and thalamus pattern",
"Kiểu tổn thương nhân nền - đồi thị"
],
"set": {
"deep": [
"Abnormal signal of the {posterior putamen and ventrolateral thalami|basal ganglia, thalami and brainstem}, {high on T1|loss of normal T1 signal in the posterior limb of the internal capsule}.",
"Bất thường tín hiệu {phần sau nhân bèo và đồi thị bụng bên|nhân nền, đồi thị và thân não}, {tăng tín hiệu T1|mất tín hiệu T1 bình thường của cánh tay sau bao trong}."
],
"dwi": [
"Restricted diffusion in the {thalami|basal ganglia and thalami|perirolandic cortex as well}. MR spectroscopy: {lactate peak with low NAA in the deep grey matter|no lactate}. Scan on day {time} of life.",
"Hạn chế khuếch tán ở {đồi thị|nhân nền và đồi thị|cả vỏ não quanh rãnh Rolando}. Phổ cộng hưởng từ: {có đỉnh lactat, NAA giảm ở chất xám sâu|không có lactat}. Chụp ngày {time} sau sinh."
],
"cortex": [
"Cortex {normal|with abnormal signal around the central sulcus}.",
"Vỏ não {bình thường|bất thường tín hiệu quanh rãnh trung tâm}."
]
},
"drop": [],
"end": [
[
"Hypoxic-ischaemic injury of the basal ganglia and thalami{ without|, with} involvement of the posterior limb of the internal capsule. High risk of motor disability.",
"Tổn thương thiếu oxy - thiếu máu cục bộ nhân nền và đồi thị{, không có|, có} tổn thương cánh tay sau bao trong. Nguy cơ cao di chứng vận động."
]
]
},
{
"id": "watershed",
"exam": "mr-brain",
"name": [
"Watershed pattern",
"Kiểu tổn thương vùng giáp ranh"
],
"set": {
"cortex": [
"Abnormal signal and swelling of the cortex and white matter in the {anterior|posterior|anterior and posterior} watershed zones, {both sides|right side|left side}.",
"Bất thường tín hiệu và phù vỏ não, chất trắng ở vùng giáp ranh {trước|sau|trước và sau}, {hai bên|bên phải|bên trái}."
],
"dwi": [
"Restricted diffusion in the watershed cortex and white matter. Scan on day {time} of life.",
"Hạn chế khuếch tán ở vỏ não và chất trắng vùng giáp ranh. Chụp ngày {time} sau sinh."
],
"deep": [
"Basal ganglia, thalami and posterior limb of the internal capsule: normal signal.",
"Nhân nền, đồi thị và cánh tay sau bao trong: tín hiệu bình thường."
]
},
"drop": [],
"end": [
[
"Watershed pattern of hypoxic-ischaemic injury, sparing the deep grey matter.",
"Tổn thương thiếu oxy - thiếu máu cục bộ kiểu vùng giáp ranh, không tổn thương chất xám sâu."
]
]
},
{
"id": "stroke",
"exam": "mr-brain",
"name": [
"Perinatal arterial stroke",
"Nhồi máu não động mạch chu sinh"
],
"set": {
"cortex": [
"Wedge-shaped area of the {left|right} middle cerebral artery territory, {main branch|cortical branch|lenticulostriate branches}.",
"Vùng hình chêm thuộc chi phối động mạch não giữa {trái|phải}, {nhánh chính|nhánh vỏ|các nhánh đậu vân}."
],
"dwi": [
"Restricted diffusion in that territory{, extending along the corticospinal tract to the brainstem| without tract involvement}.",
"Hạn chế khuếch tán ở vùng đó{, lan theo bó vỏ - gai xuống thân não|, chưa thấy tổn thương bó dẫn truyền}."
],
"vessels": [
"Middle cerebral artery {flow void preserved|signal reduced}.",
"Động mạch não giữa {còn trống tín hiệu dòng chảy|giảm tín hiệu}."
]
},
"drop": [],
"end": [
[
"Acute perinatal arterial ischaemic stroke in the {left|right} middle cerebral artery territory.",
"Nhồi máu não động mạch chu sinh cấp vùng chi phối động mạch não giữa {trái|phải}."
]
]
},
{
"id": "us",
"exam": "us-brain",
"name": [
"Cranial ultrasound in the first days",
"Siêu âm qua thóp những ngày đầu"
],
"set": {
"parenchyma": [
"{Diffusely increased echogenicity with slit-like ventricles and poor grey-white differentiation|Increased echogenicity of the thalami and basal ganglia|No definite abnormality}.",
"{Nhu mô tăng âm lan tỏa, não thất hẹp như khe, mất phân biệt chất xám - trắng|Đồi thị và nhân nền tăng âm|Chưa thấy bất thường rõ}."
],
"ventricles": [
"Ventricles {slit-like|normal in size}.",
"Não thất {hẹp như khe|kích thước bình thường}."
],
"doppler": [
"Anterior cerebral artery resistive index {ri}.",
"Chỉ số kháng động mạch não trước {ri}."
]
},
"drop": [],
"end": [
[
"Ultrasound {signs suggesting brain oedema|signs of deep grey matter injury|without definite abnormality}. Ultrasound does not exclude hypoxic-ischaemic injury: MRI between day 4 and day 6 advised.",
"Siêu âm {gợi ý phù não|gợi ý tổn thương chất xám sâu|chưa thấy bất thường rõ}. Siêu âm không loại trừ tổn thương thiếu oxy - thiếu máu cục bộ: đề nghị chụp cộng hưởng từ từ ngày 4 đến ngày 6."
]
]
},
{
"id": "normal",
"exam": "mr-brain",
"name": [
"Normal MRI after cooling",
"Cộng hưởng từ bình thường sau hạ thân nhiệt"
],
"set": {
"dwi": [
"No restricted diffusion on day {time} of life, no blood products.",
"Không hạn chế khuếch tán ở ngày {time} sau sinh, không có sản phẩm máu."
],
"deep": [
"Basal ganglia, thalami and posterior limb of the internal capsule: normal signal for age.",
"Nhân nền, đồi thị và cánh tay sau bao trong: tín hiệu bình thường theo tuổi."
]
},
"drop": [],
"end": [
[
"No sign of hypoxic-ischaemic brain injury on MRI on day {time}. Diffusion may look normal again after the first week, so the timing matters.",
"Chưa thấy tổn thương não do thiếu oxy - thiếu máu cục bộ trên cộng hưởng từ ngày {time}. Khuếch tán có thể trở về bình thường giả sau tuần đầu nên thời điểm chụp rất quan trọng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A term baby after a sentinel event or a difficult birth, with low Apgar scores, acidosis and encephalopathy, often treated with cooling for 72 hours.",
"Trẻ đủ tháng sau biến cố chu sinh hoặc sinh khó, Apgar thấp, toan máu và bệnh não, thường được hạ thân nhiệt 72 giờ."
]
},
{
"kind": "cut",
"text": [
"Deep grey matter lactate to NAA ratio on spectroscopy predicts outcome with high specificity; MRI later than the first week is more sensitive but less specific.",
"Tỉ số lactat/NAA ở chất xám sâu trên phổ cộng hưởng từ tiên lượng kết cục với độ đặc hiệu cao; chụp sau tuần đầu nhạy hơn nhưng kém đặc hiệu."
],
"ref": "20083516",
"quote": "Proton MR spectroscopy deep gray matter lactate/N-acetyl aspartate (Lac/NAA) peak-area ratio (days 1-30) had 82% overall pooled sensitivity (95% CI: 74%-89%) and 95% specificity (95% CI: 88%-99%)."
},
{
"kind": "trap",
"text": [
"By the second week diffusion and lactate lose their value (pseudonormalisation); NAA stays reliable.",
"Đến tuần thứ hai, khuếch tán và lactat mất giá trị tiên lượng (bình thường hóa giả); NAA vẫn còn tin cậy."
],
"ref": "34391766",
"quote": "only tNAA retained high prognostic value in the second week of life."
},
{
"kind": "epi",
"text": [
"Isolated basal ganglia and thalamus injury led to death or cerebral palsy in most babies; isolated watershed injury had a milder course.",
"Tổn thương nhân nền - đồi thị đơn thuần dẫn đến tử vong hoặc bại não ở phần lớn trẻ; tổn thương vùng giáp ranh đơn thuần diễn tiến nhẹ hơn."
],
"ref": "25754207",
"quote": "Ten of 13(77%) infants with isolated BGT injury died or developed cerebral palsy."
},
{
"kind": "ddx",
"text": [
"Metabolic disease (hypoglycaemia affects the occipital lobes, kernicterus the globus pallidus), infection, perinatal stroke, venous sinus thrombosis, inherited disorders.",
"Bệnh chuyển hóa (hạ đường huyết tổn thương thùy chẩm, vàng da nhân tổn thương nhân cầu nhạt), nhiễm trùng, nhồi máu não chu sinh, huyết khối xoang tĩnh mạch, bệnh di truyền."
]
},
{
"kind": "next",
"text": [
"Cooling reduces death and major disability; MRI between day 4 and day 6, after rewarming, guides counselling.",
"Hạ thân nhiệt làm giảm tử vong và tàn tật nặng; cộng hưởng từ từ ngày 4 đến ngày 6, sau khi làm ấm lại, giúp tư vấn tiên lượng."
],
"ref": "22312166",
"quote": "Therapeutic hypothermia resulted in a reduction in the risk of death or major neurodevelopmental disability"
}
],
"see": []
},
{
"id": "head-trauma",
"region": "neuro",
"urgent": 3,
"name": [
"Accidental head injury",
"Chấn thương đầu do tai nạn"
],
"also": "chấn thương sọ não; máu tụ ngoài màng cứng; máu tụ dưới màng cứng; dập não; vỡ xương sọ; PECARN; chấn thương đầu nhẹ",
"fig": "epidural hematoma children CT",
"variants": [
{
"id": "epidural",
"exam": "ct-brain",
"name": [
"Epidural haematoma",
"Máu tụ ngoài màng cứng"
],
"set": {
"bleed": [
"Biconvex hyperdense collection {size} mm thick over the {right|left} {temporal|parietal|frontal|occipital} region, not crossing the sutures{, with hypodense swirls suggesting active bleeding|, homogeneous}.",
"Khối máu tụ hình thấu kính hai mặt lồi, tăng tỷ trọng, dày {size} mm vùng {thái dương|đỉnh|trán|chẩm} {phải|trái}, không vượt qua khớp sọ{, có vùng giảm tỷ trọng xoáy gợi ý đang chảy máu|, đồng nhất}."
],
"ventricles": [
"Midline shift {size2} mm to the {left|right}. Basal cisterns {open|effaced}.",
"Đường giữa lệch {size2} mm sang {trái|phải}. Bể đáy {còn thấy|bị xóa}."
],
"bone": [
"{Linear fracture of the {right|left} {temporal|parietal} bone under the haematoma|No fracture seen}.",
"{Vỡ xương dạng đường thẳng xương {thái dương|đỉnh} {phải|trái} ngay dưới khối máu tụ|Không thấy vỡ xương}."
]
},
"drop": [],
"end": [
[
"Acute epidural haematoma, {right|left} {temporal|parietal|frontal|occipital}, {size} mm thick, with midline shift of {size2} mm. Urgent neurosurgical review.",
"Máu tụ ngoài màng cứng cấp vùng {thái dương|đỉnh|trán|chẩm} {phải|trái}, dày {size} mm, đường giữa lệch {size2} mm. Đề nghị hội chẩn phẫu thuật thần kinh khẩn."
]
]
},
{
"id": "subdural",
"exam": "ct-brain",
"name": [
"Subdural haematoma",
"Máu tụ dưới màng cứng"
],
"set": {
"bleed": [
"Crescent-shaped {hyperdense|mixed-density|hypodense} collection {size} mm thick along the {right|left} cerebral convexity{, extending along the falx|, not along the falx}.",
"Khối máu tụ hình liềm {tăng tỷ trọng|tỷ trọng hỗn hợp|giảm tỷ trọng} dày {size} mm dọc vòm bán cầu {phải|trái}{, lan dọc liềm não|, không lan dọc liềm não}."
],
"ventricles": [
"Midline shift {size2} mm. Ipsilateral lateral ventricle compressed.",
"Đường giữa lệch {size2} mm. Não thất bên cùng bên bị chèn ép."
]
},
"drop": [],
"end": [
[
"{Acute|Mixed-age|Chronic} subdural haematoma, {right|left} convexity, {size} mm thick. Correlate with the mechanism: an injury that does not explain the finding in an infant needs evaluation for abuse.",
"Máu tụ dưới màng cứng {cấp|nhiều tuổi khác nhau|mạn} vòm bán cầu {phải|trái}, dày {size} mm. Đối chiếu cơ chế chấn thương: ở nhũ nhi, nếu cơ chế không giải thích được tổn thương cần đánh giá khả năng bạo hành."
]
]
},
{
"id": "contusion",
"exam": "ct-brain",
"name": [
"Contusion and traumatic subarachnoid haemorrhage",
"Dập não và xuất huyết dưới nhện do chấn thương"
],
"set": {
"parenchyma": [
"Hyperdense foci with surrounding oedema in the {right|left|both} {frontal|temporal} lobe, largest {size} mm.",
"Các ổ tăng tỷ trọng kèm phù quanh ổ ở thùy {trán|thái dương} {phải|trái|hai bên}, ổ lớn nhất {size} mm."
],
"bleed": [
"{Thin subarachnoid blood in the sulci of the {right|left} convexity|No extra-axial collection}.",
"{Ít máu dưới nhện trong các rãnh vỏ não vòm {phải|trái}|Không có máu tụ ngoài trục}."
]
},
"drop": [],
"end": [
[
"Haemorrhagic contusion of the {right|left|both} {frontal|temporal} lobe, largest {size} mm. Repeat CT if the clinical state worsens.",
"Dập não xuất huyết thùy {trán|thái dương} {phải|trái|hai bên}, ổ lớn nhất {size} mm. Chụp lại cắt lớp vi tính nếu lâm sàng xấu đi."
]
]
},
{
"id": "fracture",
"exam": "ct-brain",
"name": [
"Skull fracture",
"Vỡ xương sọ"
],
"set": {
"bone": [
"{Linear|Depressed, depth {size} mm,|Diastatic} fracture of the {right|left} {parietal|frontal|temporal|occipital} bone, with an overlying scalp haematoma. {Does not|Does} cross a venous sinus. {No pneumocephalus|Small foci of intracranial air}.",
"Vỡ xương {dạng đường thẳng|lún, sâu {size} mm,|giãn khớp} xương {đỉnh|trán|thái dương|chẩm} {phải|trái}, kèm máu tụ dưới da đầu. {Không|Có} băng qua xoang tĩnh mạch. {Không có khí nội sọ|Có vài bóng khí nội sọ}."
]
},
"drop": [],
"end": [
[
"{Linear|Depressed|Diastatic} fracture of the {right|left} {parietal|frontal|temporal|occipital} bone without intracranial haemorrhage.",
"Vỡ xương {dạng đường thẳng|lún|giãn khớp} xương {đỉnh|trán|thái dương|chẩm} {phải|trái}, không có xuất huyết nội sọ."
]
]
},
{
"id": "minor-normal",
"exam": "ct-brain",
"name": [
"Minor head injury, normal CT",
"Chấn thương đầu nhẹ, cắt lớp vi tính bình thường"
],
"set": {
"technique": [
"Without contrast, paediatric low-dose protocol, done {time} after the injury.",
"Không tiêm thuốc cản quang, quy trình liều thấp trẻ em, chụp {time} sau chấn thương."
],
"bone": [
"{Scalp haematoma over the {right|left} {parietal|frontal|occipital} region|Scalp soft tissue normal}. No skull fracture.",
"{Máu tụ dưới da đầu vùng {đỉnh|trán|chẩm} {phải|trái}|Mô mềm da đầu bình thường}. Không vỡ xương sọ."
]
},
"drop": [],
"end": [
[
"No intracranial injury and no skull fracture on CT.",
"Không có tổn thương nội sọ và không vỡ xương sọ trên cắt lớp vi tính."
]
]
},
{
"id": "us-skull",
"exam": "us-skull",
"name": [
"Point-of-care ultrasound of a scalp swelling (under 2 years)",
"Siêu âm tại giường vùng sưng da đầu (dưới 2 tuổi)"
],
"set": {
"technique": [
"High-frequency linear probe over the scalp haematoma and the bone around it, in two planes.",
"Đầu dò thẳng tần số cao trên khối máu tụ da đầu và xương xung quanh, hai mặt phẳng."
],
"sagittal": [
"{Break in the cortex of the {right|left} parietal bone, {size} mm gap, under the haematoma|Cortex of the underlying bone smooth and continuous}. Sagittal suture open.",
"{Gián đoạn vỏ xương đỉnh {phải|trái}, khe hở {size} mm, ngay dưới khối máu tụ|Vỏ xương bên dưới liên tục, bờ đều}. Khớp dọc giữa còn mở."
],
"fontanelle": [
"Scalp haematoma {size2} mm thick, {subgaleal|cephalhaematoma limited by the sutures}. Anterior fontanelle soft, not bulging.",
"Máu tụ da đầu dày {size2} mm, {dưới cân Galea|bướu huyết thanh giới hạn bởi khớp sọ}. Thóp trước mềm, không phồng."
]
},
"drop": [
"coronal",
"lambdoid",
"metopic"
],
"end": [
[
"{Ultrasound shows a skull fracture under the scalp haematoma|No skull fracture seen under the scalp haematoma}. Ultrasound does not show intracranial injury: the decision on CT follows the clinical rule.",
"{Siêu âm thấy vỡ xương sọ dưới khối máu tụ da đầu|Không thấy vỡ xương sọ dưới khối máu tụ da đầu}. Siêu âm không đánh giá được tổn thương nội sọ: quyết định chụp cắt lớp vi tính theo quy tắc lâm sàng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Falls, road traffic accidents and sports; the decision to scan rests on a validated clinical rule.",
"Ngã, tai nạn giao thông, thể thao; quyết định chụp dựa trên quy tắc lâm sàng đã được kiểm chứng."
]
},
{
"kind": "epi",
"text": [
"Head injury is most common in the first year of life and carries high morbidity.",
"Chấn thương đầu gặp nhiều nhất trong năm đầu đời và có tỉ lệ bệnh tật cao."
],
"ref": "40335171",
"quote": "most prevalent in the first year of life and is associated with high morbidity and mortality"
},
{
"kind": "cut",
"text": [
"On validation the PECARN rule for children under 2 missed no clinically important brain injury.",
"Khi kiểm chứng, quy tắc PECARN cho trẻ dưới 2 tuổi không bỏ sót tổn thương não quan trọng nào."
],
"ref": "38609287",
"quote": "The traumatic brain injury rule for children younger than 2 years had a sensitivity of 100·0% (93·1-100·0; 42 of 42) for clinically important traumatic brain injuries"
},
{
"kind": "epi",
"text": [
"A linear skull fracture about doubles the odds of an intracranial bleed, but those bleeds were small and none needed surgery.",
"Vỡ xương sọ dạng đường thẳng làm tăng khoảng gấp đôi nguy cơ xuất huyết nội sọ, nhưng các ổ xuất huyết đều nhỏ và không cần phẫu thuật."
],
"ref": "20217069",
"quote": "All the intracranial hemorrhages were small (3.8 +/- 2.3 mm) and none of them required any neurosurgical intervention."
},
{
"kind": "cut",
"text": [
"Bedside ultrasound in children under 2 found skull fractures with about 91% sensitivity and 85% specificity.",
"Siêu âm tại giường ở trẻ dưới 2 tuổi phát hiện vỡ xương sọ với độ nhạy khoảng 91% và độ đặc hiệu 85%."
],
"ref": "29499992",
"quote": "POCUS had a sensitivity of 80 of 88 (90.9%; 95% CI 82.9-96.0) and a specificity of 23 of 27 (85.2%; 95% CI 66.3-95.8) for identifying skull fractures."
},
{
"kind": "trap",
"text": [
"Scan beyond the haematoma: a fracture can lie next to it rather than under it.",
"Quét cả vùng quanh khối máu tụ: đường vỡ có thể nằm cạnh chứ không ngay dưới khối máu tụ."
],
"ref": "23690519",
"quote": "The only false-negative ultrasound scan was due to a skull fracture not directly under a scalp hematoma, but rather adjacent to it."
},
{
"kind": "trap",
"text": [
"Sutures, accessory sutures and vascular grooves mimic fractures; compare both sides and use the 3D bone reconstruction.",
"Khớp sọ, khớp phụ và rãnh mạch máu dễ nhầm với đường vỡ; so sánh hai bên và dùng tái tạo xương 3D."
]
},
{
"kind": "ddx",
"text": [
"Abusive head trauma (an injury the history does not explain, subdurals of different ages), a bleeding disorder, a ruptured vascular malformation.",
"Chấn thương đầu do bạo hành (bệnh sử không giải thích được, máu tụ dưới màng cứng nhiều tuổi), rối loạn đông máu, vỡ dị dạng mạch máu."
]
},
{
"kind": "next",
"text": [
"A depressed fracture, a fracture across a venous sinus or air inside the skull: say so plainly and suggest CT venography when a sinus is involved.",
"Vỡ lún, đường vỡ băng qua xoang tĩnh mạch hoặc có khí nội sọ: ghi rõ và đề nghị chụp cắt lớp tĩnh mạch khi liên quan xoang."
]
}
],
"see": []
},
{
"id": "abusive-head-trauma",
"region": "neuro",
"urgent": 3,
"name": [
"Abusive head trauma",
"Chấn thương đầu do bạo hành"
],
"also": "chấn thương đầu do bạo hành; hội chứng em bé bị lắc; máu tụ dưới màng cứng nhiều tuổi; rách tĩnh mạch cầu nối; xuất huyết võng mạc; AHT; shaken baby",
"fig": "abusive head trauma imaging",
"variants": [
{
"id": "ct",
"exam": "ct-brain",
"name": [
"First CT",
"Cắt lớp vi tính ban đầu"
],
"set": {
"bleed": [
"Subdural collections over {both convexities|the {right|left} convexity} and along the {falx|tentorium|falx and tentorium}, of {mixed density|differing densities}, {size} mm thick at most.",
"Tụ dịch dưới màng cứng {hai bên vòm sọ|vòm sọ {phải|trái}} và dọc {liềm não|lều tiểu não|liềm não và lều tiểu não}, {tỷ trọng hỗn hợp|tỷ trọng khác nhau}, dày tối đa {size} mm."
],
"parenchyma": [
"{Loss of grey-white differentiation in the {right|left|both} hemisphere|Grey-white differentiation preserved}.",
"{Mất phân biệt chất xám - trắng bán cầu {phải|trái|hai bên}|Phân biệt chất xám - trắng còn}."
],
"bone": [
"{Fracture of the {right|left} parietal bone|No skull fracture}.",
"{Vỡ xương đỉnh {phải|trái}|Không vỡ xương sọ}."
]
},
"drop": [],
"end": [
[
"Subdural haemorrhage {of differing densities |}{over both hemispheres|on one side} without an explanation from the history. The findings raise concern for abusive head trauma: MRI of the brain and spine, a skeletal survey and an eye examination are advised.",
"Xuất huyết dưới màng cứng {tỷ trọng khác nhau |}{hai bán cầu|một bên} không được bệnh sử giải thích. Hình ảnh gợi ý chấn thương đầu do bạo hành: đề nghị chụp cộng hưởng từ sọ não và cột sống, chụp xương toàn thân và khám đáy mắt."
]
]
},
{
"id": "mri",
"exam": "mr-brain",
"name": [
"MRI with susceptibility and spine",
"Cộng hưởng từ có chuỗi xung nhạy từ và cột sống"
],
"set": {
"dwi": [
"{Restricted diffusion in the {right|left|both} hemisphere|No restricted diffusion}. Susceptibility imaging: {blood along the bridging veins near the vertex|no blood along the bridging veins}.",
"{Hạn chế khuếch tán bán cầu {phải|trái|hai bên}|Không hạn chế khuếch tán}. Chuỗi xung nhạy từ: {có máu dọc các tĩnh mạch cầu nối gần đỉnh sọ|không có máu dọc tĩnh mạch cầu nối}."
],
"cortex": [
"Subdural collections of {differing signal|similar signal} over the convexities, {size} mm thick.",
"Tụ dịch dưới màng cứng vòm sọ {tín hiệu khác nhau|tín hiệu tương tự}, dày {size} mm."
],
"fossa": [
"Cerebellum normal. Cervical spine: {fluid or blood in the posterior ligaments or spinal subdural space|no ligament injury, no spinal subdural blood}.",
"Tiểu não bình thường. Cột sống cổ: {có dịch hoặc máu ở dây chằng phía sau hoặc khoang dưới màng cứng tủy|không tổn thương dây chằng, không có máu dưới màng cứng tủy}."
]
},
"drop": [],
"end": [
[
"Subdural haemorrhage {with bridging vein injury |}and {hypoxic-ischaemic injury|no parenchymal injury}. Findings support the concern for abusive head trauma; report to the child protection team.",
"Xuất huyết dưới màng cứng {kèm tổn thương tĩnh mạch cầu nối |}và {tổn thương thiếu oxy - thiếu máu cục bộ|không tổn thương nhu mô}. Hình ảnh ủng hộ nghi ngờ bạo hành; báo cho nhóm bảo vệ trẻ em."
]
]
},
{
"id": "bess",
"exam": "us-brain",
"name": [
"Enlarged subarachnoid spaces in macrocephaly (mimic)",
"Giãn khoang dưới nhện ở trẻ đầu to (hình ảnh dễ nhầm)"
],
"set": {
"extra": [
"Subarachnoid spaces widened over the frontal convexities, {size} mm (sinocortical width), with vessels crossing them (cortical vein sign). {No subdural collection|Thin subdural collection {size2} mm}.",
"Khoang dưới nhện giãn ở vòm trán, {size} mm (khoảng xoang - vỏ não), có mạch máu băng qua (dấu tĩnh mạch vỏ). {Không có tụ dịch dưới màng cứng|Có tụ dịch dưới màng cứng mỏng {size2} mm}."
],
"ventricles": [
"Lateral ventricles {normal|mildly prominent}.",
"Não thất bên {bình thường|hơi rộng}."
]
},
"drop": [],
"end": [
[
"Benign enlargement of the subarachnoid spaces{.| with a small subdural collection: correlate with the history; if the history or other findings raise concern, MRI and a child protection assessment are advised.}",
"Giãn lành tính khoang dưới nhện{.| kèm tụ dịch dưới màng cứng nhỏ: đối chiếu bệnh sử; nếu bệnh sử hoặc dấu hiệu khác gây nghi ngờ, đề nghị chụp cộng hưởng từ và đánh giá bảo vệ trẻ em.}"
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant or toddler with vomiting, irritability, seizures, apnoea or a falling level of consciousness and a history that does not explain the injury.",
"Nhũ nhi hoặc trẻ nhỏ nôn, quấy khóc, co giật, ngưng thở hoặc lơ mơ, bệnh sử không giải thích được tổn thương."
]
},
{
"kind": "epi",
"text": [
"Abusive head trauma is the leading cause of fatal head injury under 2 years.",
"Chấn thương đầu do bạo hành là nguyên nhân hàng đầu gây tử vong do chấn thương đầu ở trẻ dưới 2 tuổi."
],
"ref": "29796797",
"quote": "Abusive head trauma (AHT) is the leading cause of fatal head injuries in children younger than 2 years."
},
{
"kind": "trap",
"text": [
"Venous thrombosis, hypoxia, lumbar puncture and choking are not accepted explanations for this pattern of injuries.",
"Huyết khối tĩnh mạch, thiếu oxy, chọc dò tủy sống và sặc không phải là lời giải thích được chấp nhận cho kiểu tổn thương này."
],
"ref": "29796797",
"quote": "There is no reliable medical evidence that the following processes are causative in the constellation of injuries of AHT: cerebral sinovenous thrombosis, hypoxic-ischemic injury, lumbar puncture or dysphagic choking/vomiting."
},
{
"kind": "cut",
"text": [
"Bridging vein tears, with clot at the vein's end, are a key sign on susceptibility imaging.",
"Rách tĩnh mạch cầu nối, có cục máu đông ở đầu tĩnh mạch, là dấu hiệu quan trọng trên chuỗi xung nhạy từ."
],
"ref": "33884464",
"quote": "Essentially, in AHT there is a traumatic injury to the bridging vein with either partial or complete tear."
},
{
"kind": "next",
"text": [
"Subdural hygromas suggest a past injury once other causes are excluded; MRI after CT is needed to tell them apart.",
"Tụ dịch dưới màng cứng gợi ý tổn thương cũ khi đã loại trừ nguyên nhân khác; cần cộng hưởng từ sau cắt lớp vi tính để phân biệt."
],
"ref": "24948499",
"quote": "To differentiate subdural hygromas from other pathologies, additional MR imaging of the infant's head is indispensable after initial CT scan."
},
{
"kind": "ddx",
"text": [
"Benign enlargement of the subarachnoid spaces; only infrequently does a subdural collection appear on it.",
"Giãn lành tính khoang dưới nhện; hiếm khi có tụ dịch dưới màng cứng đi kèm."
],
"ref": "33999235",
"quote": "Infrequently, presumed \"spontaneous\" subdural hemorrhages or subdural collections might complicate these enlarged subarachnoid spaces."
},
{
"kind": "trap",
"text": [
"Do not date a subdural from its density alone: blood of one age can look mixed, and the report should describe rather than time it.",
"Không định tuổi máu tụ dưới màng cứng chỉ dựa vào tỷ trọng: máu cùng tuổi có thể trông hỗn hợp, phiếu nên mô tả thay vì ước thời điểm."
]
},
{
"kind": "ddx",
"text": [
"Accidental injury with a matching history, birth-related subdurals in the first weeks, glutaric aciduria type 1, bleeding disorders, Menkes disease.",
"Chấn thương tai nạn có bệnh sử phù hợp, máu tụ dưới màng cứng do sinh trong vài tuần đầu, acid glutaric niệu típ 1, rối loạn đông máu, bệnh Menkes."
]
}
],
"see": []
},
{
"id": "hydrocephalus",
"region": "neuro",
"urgent": 2,
"name": [
"Hydrocephalus and shunt check",
"Não úng thủy và kiểm tra van dẫn lưu"
],
"also": "não úng thủy; giãn não thất; tắc cống não; van dẫn lưu não thất - ổ bụng; VP shunt; rối loạn chức năng van; tràn dịch não",
"fig": "hydrocephalus children imaging",
"variants": [
{
"id": "obstructive",
"exam": "ct-brain",
"name": [
"Obstructive hydrocephalus",
"Não úng thủy tắc nghẽn"
],
"set": {
"ventricles": [
"Lateral and third ventricles dilated, Evans index {ratio}{, fourth ventricle normal (aqueduct level)| with a dilated fourth ventricle (outlet level)}. Periventricular hypodensity {present|absent}. Temporal horns rounded.",
"Não thất bên và não thất ba giãn, chỉ số Evans {ratio}{, não thất bốn bình thường (mức cống não)|, não thất bốn giãn (mức lỗ thoát)}. {Có|Không} giảm tỷ trọng quanh não thất. Sừng thái dương tròn."
],
"fossa": [
"{No posterior fossa mass|Mass in the posterior fossa compressing the fourth ventricle, {size} mm}.",
"{Không có khối hố sau|Khối hố sau chèn ép não thất bốn, {size} mm}."
]
},
"drop": [],
"end": [
[
"Obstructive hydrocephalus at the level of the {aqueduct|fourth ventricle outlets}{, with transependymal oedema|, without transependymal oedema}. MRI to find the cause.",
"Não úng thủy tắc nghẽn ở mức {cống não|lỗ thoát não thất bốn}{, có phù xuyên màng não thất|, không có phù xuyên màng não thất}. Đề nghị chụp cộng hưởng từ tìm nguyên nhân."
]
]
},
{
"id": "shunt",
"exam": "ct-brain",
"name": [
"Shunt malfunction",
"Rối loạn chức năng van dẫn lưu"
],
"set": {
"ventricles": [
"Ventricles {larger than on the study of {date}|unchanged in size compared with {date}}. Catheter tip in the {right|left} {frontal horn|lateral ventricle|brain tissue outside the ventricle}.",
"Não thất {lớn hơn so với phim ngày {date}|không đổi kích thước so với phim ngày {date}}. Đầu ống thông ở {sừng trán|não thất bên|nhu mô ngoài não thất} {phải|trái}."
],
"bone": [
"Burr hole on the {right|left}. Shunt tubing {continuous on the scout|with a break at the {neck|chest}}.",
"Lỗ khoan sọ bên {phải|trái}. Ống dẫn lưu {liên tục trên phim định vị|bị đứt ở {cổ|ngực}}."
]
},
"drop": [],
"end": [
[
"{Ventricles larger than before, in keeping with shunt malfunction|Ventricles unchanged; imaging does not exclude shunt malfunction}. Neurosurgical review advised.",
"{Não thất lớn hơn trước, phù hợp rối loạn chức năng van|Não thất không đổi; hình ảnh không loại trừ rối loạn chức năng van}. Đề nghị hội chẩn phẫu thuật thần kinh."
]
]
},
{
"id": "rapid-mri",
"exam": "mr-brain",
"name": [
"Rapid MRI shunt check",
"Cộng hưởng từ nhanh kiểm tra van"
],
"set": {
"technique": [
"Fast T2-weighted sequences in three planes, without sedation; programmable valve to be checked and reset after the scan.",
"Chuỗi xung T2 nhanh ba mặt phẳng, không an thần; van lập trình được cần kiểm tra và chỉnh lại sau chụp."
],
"ventricles": [
"Ventricles {larger than|unchanged compared with|smaller than} on {date}. Frontal and occipital horn ratio {ratio}. Catheter tip in the {right|left} lateral ventricle.",
"Não thất {lớn hơn|không đổi|nhỏ hơn} so với ngày {date}. Tỉ số sừng trán - sừng chẩm {ratio}. Đầu ống thông ở não thất bên {phải|trái}."
]
},
"drop": [
"cortex",
"white",
"deep",
"dwi",
"hippocampus",
"vessels"
],
"end": [
[
"Rapid MRI: ventricles {larger, in keeping with shunt malfunction|unchanged|smaller, consider overdrainage}. Remind the team to check the valve setting.",
"Cộng hưởng từ nhanh: não thất {lớn hơn, phù hợp rối loạn chức năng van|không đổi|nhỏ hơn, cân nhắc dẫn lưu quá mức}. Nhắc nhóm điều trị kiểm tra cài đặt van."
]
]
},
{
"id": "communicating",
"exam": "mr-brain",
"name": [
"Communicating hydrocephalus after infection or haemorrhage",
"Não úng thủy thông thương sau nhiễm trùng hoặc xuất huyết"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"ventricles": [
"All four ventricles dilated, Evans index {ratio}, aqueduct open with flow void. {Ventricular walls enhance and septations are present|Ventricular walls smooth}.",
"Cả bốn não thất giãn, chỉ số Evans {ratio}, cống não thông, còn trống tín hiệu dòng chảy. {Thành não thất ngấm thuốc và có vách ngăn|Thành não thất nhẵn}."
],
"cortex": [
"Sulci {effaced|normal}. {Leptomeningeal enhancement|No abnormal meningeal enhancement}.",
"Rãnh vỏ não {bị xóa|bình thường}. {Màng mềm ngấm thuốc|Màng não không ngấm thuốc bất thường}."
]
},
"drop": [],
"end": [
[
"Communicating hydrocephalus{, with signs of ventriculitis| without signs of active infection}.",
"Não úng thủy thông thương{, có dấu hiệu viêm não thất|, không có dấu hiệu nhiễm trùng đang hoạt động}."
]
]
},
{
"id": "us-infant",
"exam": "us-brain",
"name": [
"Ultrasound in an infant with a large head",
"Siêu âm ở nhũ nhi đầu to"
],
"set": {
"ventricles": [
"Lateral ventricles dilated, ventricular index {vi} mm, anterior horn width {ahw} mm; third ventricle {size} mm; fourth ventricle {normal|dilated}.",
"Não thất bên giãn, chỉ số não thất {vi} mm, bề rộng sừng trán {ahw} mm; não thất ba {size} mm; não thất bốn {bình thường|giãn}."
],
"doppler": [
"Anterior cerebral artery resistive index {ri}, {rising above 0.8 with fontanelle compression|stable with compression}.",
"Chỉ số kháng động mạch não trước {ri}, {tăng trên 0,8 khi ép thóp|ổn định khi ép thóp}."
]
},
"drop": [],
"end": [
[
"Hydrocephalus on ultrasound{, with Doppler signs of raised pressure|, Doppler not suggesting raised pressure}. MRI to find the cause.",
"Não úng thủy trên siêu âm{, Doppler gợi ý tăng áp lực|, Doppler không gợi ý tăng áp lực}. Đề nghị chụp cộng hưởng từ tìm nguyên nhân."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Large or fast-growing head, tense fontanelle, vomiting, headache, setting-sun eyes; in a child with a shunt, the same signs suggest malfunction.",
"Đầu to hoặc tăng nhanh, thóp phồng, nôn, đau đầu, mắt hướng xuống; ở trẻ có van dẫn lưu, các dấu hiệu này gợi ý rối loạn chức năng van."
]
},
{
"kind": "epi",
"text": [
"Most acquired hydrocephalus follows haemorrhage, infection or a brain tumour.",
"Phần lớn não úng thủy mắc phải xảy ra sau xuất huyết, nhiễm trùng hoặc u não."
],
"ref": "39085190",
"quote": "The most common acquired forms of hydrocephalus include posthemorrhagic hydrocephalus, postinfectious hydrocephalus, and brain tumor."
},
{
"kind": "next",
"text": [
"Rapid MRI was as accurate as CT for shunt malfunction without the radiation.",
"Cộng hưởng từ nhanh chính xác tương đương cắt lớp vi tính trong chẩn đoán rối loạn chức năng van mà không có tia xạ."
],
"ref": "24918222",
"quote": "Rapid cranial MRI was not inferior to CT for diagnosing ventricular shunt malfunction and offers the advantage of sparing a child ionizing radiation exposure."
},
{
"kind": "trap",
"text": [
"Imaging misses many malfunctions: rapid MRI and CT had similar, modest sensitivity.",
"Hình ảnh bỏ sót nhiều trường hợp rối loạn chức năng van: cộng hưởng từ nhanh và cắt lớp vi tính có độ nhạy tương tự và không cao."
],
"ref": "25634816",
"quote": "For QB-MRI, sensitivity was 58.5% (95% CI 51.1%-65.6%) and specificity was 93.3% (90.8%-95.3%)."
},
{
"kind": "trap",
"text": [
"Chasing small changes in ventricle size lowers specificity; the neurosurgeon's examination decides.",
"Bám theo thay đổi nhỏ của kích thước não thất làm giảm độ đặc hiệu; thăm khám của phẫu thuật viên thần kinh là yếu tố quyết định."
],
"ref": "31955215",
"quote": "While imaging continues to play a prominent role in the identification of shunt malfunction, neurosurgical clinical evaluation remains crucial to the final diagnosis."
},
{
"kind": "ddx",
"text": [
"Brain atrophy (sulci widened with the ventricles), benign enlargement of the subarachnoid spaces, slit ventricle syndrome with a working shunt.",
"Teo não (rãnh vỏ não giãn cùng não thất), giãn lành tính khoang dưới nhện, hội chứng não thất hình khe dù van còn hoạt động."
]
},
{
"kind": "next",
"text": [
"Always compare with the last study and name its date; a shunt series checks the tubing.",
"Luôn so sánh với lần chụp trước và ghi ngày; chụp X quang toàn bộ đường ống để kiểm tra ống dẫn lưu."
]
}
],
"see": []
},
{
"id": "brain-infection",
"region": "neuro",
"urgent": 3,
"name": [
"Brain infection and inflammation",
"Nhiễm trùng và viêm não"
],
"also": "viêm màng não; viêm não; áp xe não; viêm não Nhật Bản; ADEM; mủ dưới màng cứng; viêm não tủy rải rác cấp",
"fig": "brain abscess encephalitis MRI children",
"variants": [
{
"id": "abscess",
"exam": "mr-brain",
"name": [
"Brain abscess",
"Áp xe não"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"cortex": [
"Ring-enhancing lesion {size} mm in the {right|left} {frontal|temporal|parietal|cerebellar} region, with a smooth thin wall and surrounding oedema.",
"Tổn thương ngấm thuốc dạng viền {size} mm vùng {trán|thái dương|đỉnh|tiểu não} {phải|trái}, thành mỏng đều, phù xung quanh."
],
"dwi": [
"Marked restricted diffusion in the centre of the lesion.",
"Hạn chế khuếch tán rõ ở trung tâm tổn thương."
],
"ventricles": [
"Midline shift {size2} mm. {No ventricular rupture|Ventricular debris suggesting rupture into the ventricle}.",
"Đường giữa lệch {size2} mm. {Chưa vỡ vào não thất|Có cặn trong não thất gợi ý vỡ vào não thất}."
]
},
"drop": [],
"end": [
[
"Brain abscess, {right|left} {frontal|temporal|parietal|cerebellar}, {size} mm. Look for a source in the sinuses, ears, teeth or heart.",
"Áp xe não vùng {trán|thái dương|đỉnh|tiểu não} {phải|trái}, {size} mm. Tìm ổ nguyên phát ở xoang, tai, răng hoặc tim."
]
]
},
{
"id": "encephalitis",
"exam": "mr-brain",
"name": [
"Herpes encephalitis",
"Viêm não do Herpes"
],
"set": {
"cortex": [
"T2 and FLAIR high signal with swelling of the {right|left|both} medial temporal lobe and insula{, with haemorrhage on susceptibility imaging|, without haemorrhage}.",
"Tăng tín hiệu T2 và FLAIR kèm phù thùy thái dương trong và thùy đảo {phải|trái|hai bên}{, có xuất huyết trên chuỗi xung nhạy từ|, không xuất huyết}."
],
"dwi": [
"Restricted diffusion in the affected cortex.",
"Hạn chế khuếch tán ở vỏ não tổn thương."
],
"hippocampus": [
"{Right|Left|Both} hippocampus swollen with high signal.",
"Hồi hải mã {phải|trái|hai bên} phù, tăng tín hiệu."
]
},
"drop": [],
"end": [
[
"Findings typical of herpes simplex encephalitis, {right|left|both} temporal lobe. Start or continue acyclovir; confirm with CSF PCR.",
"Hình ảnh điển hình viêm não do Herpes simplex, thùy thái dương {phải|trái|hai bên}. Bắt đầu hoặc tiếp tục acyclovir; xác định bằng PCR dịch não tủy."
]
]
},
{
"id": "japanese",
"exam": "mr-brain",
"name": [
"Japanese encephalitis",
"Viêm não Nhật Bản"
],
"set": {
"deep": [
"T2 and FLAIR high signal in {both thalami|both thalami and basal ganglia|thalami, substantia nigra and brainstem}{, with haemorrhage in the thalami|, without haemorrhage}.",
"Tăng tín hiệu T2 và FLAIR ở {hai đồi thị|hai đồi thị và nhân nền|đồi thị, liềm đen và thân não}{, có xuất huyết đồi thị|, không xuất huyết}."
],
"dwi": [
"Restricted diffusion in the thalami.",
"Hạn chế khuếch tán ở đồi thị."
]
},
"drop": [],
"end": [
[
"Bilateral thalamic involvement in keeping with Japanese encephalitis in this setting. Confirm with CSF IgM antibody testing.",
"Tổn thương hai đồi thị phù hợp viêm não Nhật Bản trong bối cảnh này. Xác định bằng xét nghiệm kháng thể IgM dịch não tủy."
]
]
},
{
"id": "adem",
"exam": "mr-brain",
"name": [
"Acute disseminated encephalomyelitis",
"Viêm não tủy rải rác cấp"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"white": [
"Multiple large, poorly marginated T2 and FLAIR lesions in the {subcortical and deep white matter|white matter and cerebellar peduncles}, {both sides, asymmetrical|both sides, symmetrical}.",
"Nhiều tổn thương lớn, bờ không rõ, tăng tín hiệu T2 và FLAIR ở {chất trắng dưới vỏ và sâu|chất trắng và cuống tiểu não}, {hai bên, không đối xứng|hai bên, đối xứng}."
],
"deep": [
"{Thalami involved|Thalami spared}. Brainstem {involved|spared}.",
"Đồi thị {bị tổn thương|không tổn thương}. Thân não {bị tổn thương|không tổn thương}."
],
"dwi": [
"{Patchy|No} restricted diffusion. {Some lesions enhance|No enhancement}.",
"{Hạn chế khuếch tán rải rác|Không hạn chế khuếch tán}. {Vài tổn thương ngấm thuốc|Không ngấm thuốc}."
]
},
"drop": [],
"end": [
[
"Findings in keeping with acute disseminated encephalomyelitis. Spinal MRI and MOG and AQP4 antibody testing advised.",
"Hình ảnh phù hợp viêm não tủy rải rác cấp. Đề nghị chụp cộng hưởng từ tủy sống và xét nghiệm kháng thể MOG, AQP4."
]
]
},
{
"id": "meningitis",
"exam": "mr-brain",
"name": [
"Bacterial meningitis and complications",
"Viêm màng não mủ và biến chứng"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences, before and after contrast.",
"T1, T2, FLAIR, DWI/ADC và chuỗi xung nhạy từ, trước và sau tiêm thuốc."
],
"cortex": [
"{Leptomeningeal enhancement over the convexities and basal cisterns|No abnormal meningeal enhancement}. {Subdural effusion over the {right|left|both} frontal convexity, {size} mm|No subdural collection}.",
"{Màng mềm ngấm thuốc ở vòm sọ và bể đáy|Màng não không ngấm thuốc bất thường}. {Tràn dịch dưới màng cứng vòm trán {phải|trái|hai bên}, {size} mm|Không tụ dịch dưới màng cứng}."
],
"ventricles": [
"Ventricles {dilated, Evans index {ratio}|not dilated}. {No ventriculitis|Debris in the occipital horns with ependymal enhancement}.",
"Não thất {giãn, chỉ số Evans {ratio}|không giãn}. {Không viêm não thất|Cặn ở sừng chẩm, màng não thất ngấm thuốc}."
],
"dwi": [
"{No infarct|Restricted diffusion in the {right|left} {frontal|parietal} cortex (infarct)}.",
"{Không nhồi máu|Hạn chế khuếch tán vỏ não {trán|đỉnh} {phải|trái} (nhồi máu)}."
]
},
"drop": [],
"end": [
[
"Meningitis{, with complications: {subdural effusion|hydrocephalus|ventriculitis|infarction}| without complications on MRI}.",
"Viêm màng não{, có biến chứng: {tràn dịch dưới màng cứng|não úng thủy|viêm não thất|nhồi máu}|, chưa thấy biến chứng trên cộng hưởng từ}."
]
]
},
{
"id": "empyema",
"exam": "mr-brain",
"name": [
"Subdural empyema",
"Mủ dưới màng cứng"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences, before and after contrast.",
"T1, T2, FLAIR, DWI/ADC và chuỗi xung nhạy từ, trước và sau tiêm thuốc."
],
"cortex": [
"Crescent-shaped {subdural|epidural} collection {size} mm over the {right|left} {frontal|frontoparietal} convexity{ and along the falx|, not along the falx}, with an enhancing rim. {Frontal|Ethmoid|Frontal and ethmoid} sinusitis.",
"Ổ tụ dịch hình liềm {dưới màng cứng|ngoài màng cứng} {size} mm vòm {trán|trán - đỉnh} {phải|trái}{ và dọc liềm não|, không dọc liềm não}, viền ngấm thuốc. Viêm xoang {trán|sàng|trán và sàng}."
],
"dwi": [
"Marked restricted diffusion within the collection.",
"Hạn chế khuếch tán rõ trong ổ tụ dịch."
]
},
"drop": [],
"end": [
[
"{Subdural empyema|Epidural abscess}, {right|left} {frontal|frontoparietal}, from sinusitis. Urgent neurosurgical review.",
"{Mủ dưới màng cứng|Áp xe ngoài màng cứng} vùng {trán|trán - đỉnh} {phải|trái}, nguồn gốc từ viêm xoang. Đề nghị hội chẩn phẫu thuật thần kinh khẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Fever with headache, vomiting, seizures, altered consciousness or new focal signs; in Vietnam, Japanese encephalitis matters in the rainy season in children who are not vaccinated.",
"Sốt kèm đau đầu, nôn, co giật, rối loạn ý thức hoặc dấu thần kinh khu trú mới; ở Việt Nam, viêm não Nhật Bản cần nghĩ đến vào mùa mưa ở trẻ chưa tiêm phòng."
]
},
{
"kind": "next",
"text": [
"MRI is the imaging of choice for brain abscess.",
"Cộng hưởng từ là phương tiện hình ảnh được chọn cho áp xe não."
],
"ref": "37648062",
"quote": "Magnetic resonance imaging is recommended for diagnosis of brain abscess"
},
{
"kind": "epi",
"text": [
"In 1,610 children with bacterial meningitis, the main imaging complications were subdural collections, hydrocephalus and abscess.",
"Ở 1.610 trẻ viêm màng não mủ, biến chứng hình ảnh chính là tụ dịch dưới màng cứng, não úng thủy và áp xe."
],
"ref": "36207852",
"quote": "Among 1 610 children with ABM, main intracranial imaging complications were subdural effusion and (or) empyema in 349 cases (21.7%), hydrocephalus in 233 cases (14.5%), brain abscess in 178 cases (11.1%)"
},
{
"kind": "cut",
"text": [
"Japanese encephalitis targets the thalamus, striatum, brainstem and spinal cord.",
"Viêm não Nhật Bản tổn thương chủ yếu đồi thị, thể vân, thân não và tủy sống."
],
"ref": "20132860",
"quote": "JE mainly affects thalamus, corpus striatum, brainstem and spinal cord as revealed by MRI and on autopsy studies."
},
{
"kind": "trap",
"text": [
"Subdural empyema is often missed on the first scan; a child with sinusitis and a seizure or a focal deficit needs contrast MRI.",
"Mủ dưới màng cứng hay bị bỏ sót ở lần chụp đầu; trẻ viêm xoang kèm co giật hoặc dấu thần kinh khu trú cần chụp cộng hưởng từ có tiêm thuốc."
],
"ref": "31553545",
"quote": "Among the 14 cases with SE, initial imaging studies in 6 were not interpreted as showing SE."
},
{
"kind": "ddx",
"text": [
"Abscess against a necrotic tumour (tumour has a thick irregular wall and less central restriction); Japanese encephalitis against deep venous thrombosis, Leigh disease and hypoxic injury; ADEM against multiple sclerosis and MOG disease.",
"Áp xe phân biệt với u hoại tử (u có thành dày không đều, hạn chế khuếch tán trung tâm ít hơn); viêm não Nhật Bản phân biệt với huyết khối tĩnh mạch sâu, bệnh Leigh và tổn thương thiếu oxy; ADEM phân biệt với xơ cứng rải rác và bệnh MOG."
]
},
{
"kind": "next",
"text": [
"A normal CT does not exclude encephalitis; MRI with diffusion is the test.",
"Cắt lớp vi tính bình thường không loại trừ viêm não; cộng hưởng từ có khuếch tán mới là xét nghiệm cần làm."
]
}
],
"see": []
},
{
"id": "epilepsy",
"region": "neuro",
"urgent": 1,
"name": [
"Seizures and epilepsy",
"Co giật và động kinh"
],
"also": "động kinh; co giật; loạn sản vỏ não khu trú; xơ hóa hồi hải mã; xơ cứng củ; co giật do sốt; co giật lần đầu; FCD; HARNESS",
"fig": "focal cortical dysplasia hippocampal sclerosis MRI",
"variants": [
{
"id": "fcd",
"exam": "mr-brain",
"name": [
"Focal cortical dysplasia",
"Loạn sản vỏ não khu trú"
],
"set": {
"technique": [
"Epilepsy protocol: 3D T1, 3D FLAIR, coronal T2 perpendicular to the hippocampi, DWI/ADC and susceptibility-weighted sequences, without contrast.",
"Quy trình động kinh: T1 3D, FLAIR 3D, T2 đứng ngang vuông góc hồi hải mã, DWI/ADC và chuỗi xung nhạy từ, không tiêm thuốc."
],
"cortex": [
"In the {right|left} {frontal|temporal|parietal|occipital} lobe, the cortex is {thickened|blurred at the grey-white junction} over {size} mm, with T2 and FLAIR high signal in the white matter below it{, tapering towards the ventricle (transmantle sign)| without a transmantle sign}.",
"Ở thùy {trán|thái dương|đỉnh|chẩm} {phải|trái}, vỏ não {dày|mờ ranh giới chất xám - trắng} trên đoạn {size} mm, tăng tín hiệu T2 và FLAIR ở chất trắng bên dưới{, thuôn dần về phía não thất (dấu xuyên lớp)|, không có dấu xuyên lớp}."
]
},
"drop": [],
"end": [
[
"Focal cortical dysplasia, {right|left} {frontal|temporal|parietal|occipital} lobe{, probably type IIb|, type not determined}. Correlate with EEG; discuss at the epilepsy surgery meeting.",
"Loạn sản vỏ não khu trú thùy {trán|thái dương|đỉnh|chẩm} {phải|trái}{, nghĩ nhiều típ IIb|, chưa xác định típ}. Đối chiếu điện não đồ; trình hội đồng phẫu thuật động kinh."
]
]
},
{
"id": "mts",
"exam": "mr-brain",
"name": [
"Hippocampal sclerosis",
"Xơ hóa hồi hải mã"
],
"set": {
"technique": [
"Epilepsy protocol: 3D T1, 3D FLAIR, coronal T2 perpendicular to the hippocampi, DWI/ADC and susceptibility-weighted sequences, without contrast.",
"Quy trình động kinh: T1 3D, FLAIR 3D, T2 đứng ngang vuông góc hồi hải mã, DWI/ADC và chuỗi xung nhạy từ, không tiêm thuốc."
],
"hippocampus": [
"{Right|Left} hippocampus smaller, with high T2 and FLAIR signal and loss of its internal structure. {Ipsilateral fornix and mammillary body smaller|Fornix and mammillary bodies symmetrical}.",
"Hồi hải mã {phải|trái} nhỏ hơn, tăng tín hiệu T2 và FLAIR, mất cấu trúc bên trong. {Vòm não và thể vú cùng bên nhỏ hơn|Vòm não và thể vú cân xứng}."
]
},
"drop": [],
"end": [
[
"{Right|Left} hippocampal sclerosis.",
"Xơ hóa hồi hải mã {phải|trái}."
]
]
},
{
"id": "tsc",
"exam": "mr-brain",
"name": [
"Tuberous sclerosis complex",
"Phức hợp xơ cứng củ"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"cortex": [
"Multiple cortical and subcortical tubers, {count} in number, largest in the {right|left} {frontal|parietal|temporal} lobe; radial white matter bands.",
"Nhiều củ vỏ não và dưới vỏ, số lượng {count}, củ lớn nhất ở thùy {trán|đỉnh|thái dương} {phải|trái}; các dải chất trắng hình nan hoa."
],
"ventricles": [
"Subependymal nodules along the lateral ventricles. {Nodule {size} mm near the foramen of Monro, enhancing and larger than on {date}|No growing nodule at the foramen of Monro}.",
"Các nốt dưới màng não thất dọc não thất bên. {Nốt {size} mm gần lỗ Monro, ngấm thuốc và lớn hơn so với ngày {date}|Không có nốt tăng kích thước ở lỗ Monro}."
]
},
"drop": [],
"end": [
[
"Tuberous sclerosis complex{, with a growing nodule at the foramen of Monro suggesting subependymal giant cell astrocytoma| without a growing nodule at the foramen of Monro}.",
"Phức hợp xơ cứng củ{, có nốt tăng kích thước ở lỗ Monro gợi ý u tế bào hình sao khổng lồ dưới màng não thất|, chưa thấy nốt tăng kích thước ở lỗ Monro}."
]
]
},
{
"id": "first-seizure",
"exam": "ct-brain",
"name": [
"First unprovoked seizure in the emergency room, normal CT",
"Co giật không có yếu tố khởi phát lần đầu tại cấp cứu, cắt lớp vi tính bình thường"
],
"set": {
"technique": [
"Without contrast, paediatric low-dose protocol, {time} after the seizure.",
"Không tiêm thuốc cản quang, quy trình liều thấp trẻ em, chụp {time} sau cơn co giật."
]
},
"drop": [],
"end": [
[
"No acute intracranial abnormality on CT. CT does not show small cortical lesions: elective epilepsy-protocol MRI if the seizure was focal or recurs.",
"Không có bất thường nội sọ cấp trên cắt lớp vi tính. Cắt lớp vi tính không phát hiện được tổn thương vỏ não nhỏ: đề nghị chụp cộng hưởng từ theo quy trình động kinh có kế hoạch nếu cơn khu trú hoặc tái phát."
]
]
},
{
"id": "prolonged",
"exam": "mr-brain",
"name": [
"After prolonged febrile seizure",
"Sau co giật do sốt kéo dài"
],
"set": {
"hippocampus": [
"{Right|Left|Both} hippocampus swollen with high T2 signal and restricted diffusion.",
"Hồi hải mã {phải|trái|hai bên} phù, tăng tín hiệu T2 và hạn chế khuếch tán."
],
"dwi": [
"{Restricted diffusion in the {right|left} hippocampus and adjacent cortex only|No other restricted diffusion}.",
"{Hạn chế khuếch tán chỉ ở hồi hải mã {phải|trái} và vỏ não lân cận|Không hạn chế khuếch tán ở vị trí khác}."
]
},
"drop": [],
"end": [
[
"Acute hippocampal oedema after a prolonged febrile seizure, {right|left|both sides}. A follow-up MRI in 6 to 12 months can show whether sclerosis develops.",
"Phù hồi hải mã cấp sau co giật do sốt kéo dài, {bên phải|bên trái|hai bên}. Cộng hưởng từ theo dõi sau 6 đến 12 tháng giúp xem có tiến triển thành xơ hóa không."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Seizures that are focal, start before age 2, resist medication or come with developmental delay need MRI; a simple febrile seizure does not.",
"Co giật khu trú, khởi phát trước 2 tuổi, kháng thuốc hoặc kèm chậm phát triển cần chụp cộng hưởng từ; co giật do sốt đơn thuần thì không."
]
},
{
"kind": "cut",
"text": [
"Routine tests, including emergency imaging, are discouraged after a simple febrile seizure.",
"Không khuyến cáo xét nghiệm thường quy, kể cả chụp hình cấp cứu, sau co giật do sốt đơn thuần."
],
"ref": "25944308",
"quote": "Routine diagnostic testing for simple febrile seizures is being discouraged, and clear evidence-based guidelines regarding complex febrile seizures are lacking."
},
{
"kind": "epi",
"text": [
"Emergency neuroimaging adds little in febrile seizures.",
"Chụp hình thần kinh cấp cứu ít có giá trị trong co giật do sốt."
],
"ref": "25944308",
"quote": "New evidence has been added in support of limited assessment and intervention: evidence on low utility of lumbar puncture, emergent neuroimaging, and follow-up electroencephalography"
},
{
"kind": "epi",
"text": [
"After a first afebrile seizure, CT was abnormal in about 4% of those scanned.",
"Sau cơn co giật không sốt lần đầu, cắt lớp vi tính bất thường ở khoảng 4% trẻ được chụp."
],
"ref": "34749253",
"quote": "Among the eligible 611 children, 14 children had a CT abnormality (4.2% of patients who underwent CT) and 26 had a CT or MRI abnormality (7.1% of patients who underwent CT or MRI)."
},
{
"kind": "cut",
"text": [
"Children without a cluster, a seizure over 5 minutes or a neurological disorder may not need CT in the emergency room.",
"Trẻ không có cơn chùm, cơn kéo dài trên 5 phút hoặc bệnh thần kinh nền có thể không cần chụp cắt lớp vi tính tại cấp cứu."
],
"ref": "34749253",
"quote": "Children without seizure cluster, seizure prolonged for more than 5 min, and neurological disorder may not require CT in the emergency room."
},
{
"kind": "trap",
"text": [
"Focal dysplasia can be invisible before myelination is complete; repeat the MRI after age 2 to 3 if the first is normal and seizures continue.",
"Loạn sản vỏ não có thể không thấy được trước khi myelin hóa hoàn tất; chụp lại sau 2 đến 3 tuổi nếu lần đầu bình thường và vẫn co giật."
]
},
{
"kind": "ddx",
"text": [
"Low-grade tumour (DNET, ganglioglioma), old infarct or scar, polymicrogyria, Sturge-Weber, Rasmussen encephalitis, and signal change right after a seizure.",
"U độ thấp (DNET, u hạch thần kinh đệm), nhồi máu cũ hoặc sẹo, đa hồi nhỏ, Sturge-Weber, viêm não Rasmussen, và thay đổi tín hiệu ngay sau cơn co giật."
]
},
{
"kind": "next",
"text": [
"Use a dedicated epilepsy protocol and name the side and lobe that the EEG points to in the request.",
"Dùng quy trình động kinh chuyên biệt và ghi bên, thùy mà điện não đồ gợi ý trong phiếu chỉ định."
]
}
],
"see": [
"31135062"
]
},
{
"id": "stroke",
"region": "neuro",
"urgent": 3,
"name": [
"Arterial ischaemic stroke in childhood",
"Nhồi máu não động mạch ở trẻ em"
],
"also": "đột quỵ trẻ em; nhồi máu não; bệnh động mạch não khu trú; moyamoya; dấu cây thường xuân; tắc động mạch não giữa; FCA",
"fig": "pediatric arterial ischemic stroke MRI",
"variants": [
{
"id": "ais",
"exam": "mr-brain",
"name": [
"Acute arterial ischaemic stroke",
"Nhồi máu não động mạch cấp"
],
"set": {
"dwi": [
"Restricted diffusion in the {right|left} {middle cerebral|anterior cerebral|posterior cerebral} artery territory, {cortical and subcortical|subcortical}, about {size} mm. {No haemorrhagic transformation|Small haemorrhagic transformation}.",
"Hạn chế khuếch tán vùng chi phối động mạch {não giữa|não trước|não sau} {phải|trái}, {vỏ và dưới vỏ|dưới vỏ}, khoảng {size} mm. {Không chuyển dạng xuất huyết|Chuyển dạng xuất huyết nhỏ}."
],
"cortex": [
"{FLAIR high signal matching the diffusion change|No FLAIR change yet, in keeping with onset within the last hours}.",
"{Tăng tín hiệu FLAIR tương ứng vùng hạn chế khuếch tán|Chưa thay đổi tín hiệu FLAIR, phù hợp khởi phát trong vài giờ gần đây}."
],
"vessels": [
"MR angiography: {occlusion of the {right|left} {M1|M2} segment|irregular narrowing of the {right|left} distal internal carotid and M1|no arterial abnormality}.",
"Chụp mạch cộng hưởng từ: {tắc đoạn {M1|M2} {phải|trái}|hẹp không đều đoạn xa động mạch cảnh trong và M1 {phải|trái}|không thấy bất thường động mạch}."
]
},
"drop": [],
"end": [
[
"Acute arterial ischaemic stroke in the {right|left} {middle cerebral|anterior cerebral|posterior cerebral} artery territory. Stroke team to be called now.",
"Nhồi máu não động mạch cấp vùng chi phối động mạch {não giữa|não trước|não sau} {phải|trái}. Báo nhóm đột quỵ ngay."
]
]
},
{
"id": "posterior",
"exam": "mr-brain",
"name": [
"Posterior circulation stroke",
"Nhồi máu tuần hoàn sau"
],
"set": {
"dwi": [
"Restricted diffusion in the {right|left|both} {cerebellar hemisphere|thalamus|cerebellum and thalamus}.",
"Hạn chế khuếch tán ở {bán cầu tiểu não|đồi thị|tiểu não và đồi thị} {phải|trái|hai bên}."
],
"vessels": [
"{Irregularity of the {right|left} vertebral artery at C1 to C2|Basilar artery narrowing|Vertebral and basilar arteries normal}.",
"{Động mạch đốt sống {phải|trái} không đều ở đoạn C1 - C2|Hẹp động mạch thân nền|Động mạch đốt sống và thân nền bình thường}."
],
"deep": [
"Basal ganglia and brainstem: normal signal.",
"Nhân nền và thân não: tín hiệu bình thường."
],
"fossa": [
"Fourth ventricle {open|compressed by cerebellar swelling}.",
"Não thất bốn {còn thông|bị chèn ép do phù tiểu não}."
]
},
"drop": [],
"end": [
[
"Posterior circulation infarct{, with vertebral artery irregularity suggesting dissection|, vessels without a visible cause}. Neck vessel imaging advised.",
"Nhồi máu tuần hoàn sau{, động mạch đốt sống không đều gợi ý bóc tách|, chưa thấy nguyên nhân trên mạch máu}. Đề nghị chụp mạch máu vùng cổ."
]
]
},
{
"id": "moyamoya",
"exam": "mr-brain",
"name": [
"Moyamoya arteriopathy",
"Bệnh lý động mạch moyamoya"
],
"set": {
"vessels": [
"Narrowing of the distal internal carotid arteries and proximal anterior and middle cerebral arteries, {both sides|right side|left side}, with prominent collaterals in the basal ganglia.",
"Hẹp đoạn xa động mạch cảnh trong và đoạn gần động mạch não trước, não giữa, {hai bên|bên phải|bên trái}, kèm tuần hoàn bàng hệ nổi bật ở nhân nền."
],
"cortex": [
"{FLAIR high signal along the sulci (ivy sign) in the {right|left|both} hemisphere|No ivy sign}. {Old watershed infarcts|No infarct}.",
"{Tăng tín hiệu FLAIR dọc rãnh vỏ não (dấu cây thường xuân) bán cầu {phải|trái|hai bên}|Không có dấu cây thường xuân}. {Có nhồi máu cũ vùng giáp ranh|Không có nhồi máu}."
]
},
"drop": [],
"end": [
[
"Moyamoya arteriopathy, {both sides|right side|left side}{, with ivy sign suggesting slow cortical flow|, no ivy sign}. Perfusion study and neurosurgical review advised.",
"Bệnh lý động mạch moyamoya {hai bên|bên phải|bên trái}{, có dấu cây thường xuân gợi ý dòng chảy vỏ não chậm|, không có dấu cây thường xuân}. Đề nghị khảo sát tưới máu và hội chẩn phẫu thuật thần kinh."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Sudden weakness of one side, speech loss, facial droop or a first focal seizure; in children, migraine, Todd's paresis and infection mimic it, so MRI comes first where available.",
"Yếu nửa người đột ngột, mất lời nói, méo miệng hoặc cơn co giật khu trú đầu tiên; ở trẻ em, migraine, liệt Todd và nhiễm trùng dễ nhầm, nên ưu tiên cộng hưởng từ nếu có."
]
},
{
"kind": "epi",
"text": [
"Childhood stroke affects 3 to 25 per 100,000 children a year in developed countries.",
"Đột quỵ trẻ em gặp 3 đến 25 trên 100.000 trẻ mỗi năm ở các nước phát triển."
],
"ref": "30686119",
"quote": "Annualized pediatric stroke incidence rates, including both neonatal and later childhood stroke and both ischemic and hemorrhagic stroke, range from 3 to 25 per 100 000 children in developed countries."
},
{
"kind": "epi",
"text": [
"Newborns carry the highest risk.",
"Trẻ sơ sinh có nguy cơ cao nhất."
],
"ref": "30686119",
"quote": "Newborns have the highest risk ratio: 1 in 4000 live births."
},
{
"kind": "cut",
"text": [
"Posterior circulation infarcts sit mostly in the cerebellum and thalamus.",
"Nhồi máu tuần hoàn sau chủ yếu ở tiểu não và đồi thị."
],
"ref": "31345132",
"quote": "Most infarcts were located in the cerebellum (46.5%) and thalamus (39.5%)."
},
{
"kind": "ddx",
"text": [
"Focal cerebral arteriopathy is the commonest cause of posterior stroke; also dissection, heart disease, sickle cell disease, moyamoya and infection.",
"Bệnh động mạch não khu trú là nguyên nhân thường gặp nhất của nhồi máu tuần hoàn sau; ngoài ra bóc tách, bệnh tim, thiếu máu hồng cầu liềm, moyamoya và nhiễm trùng."
],
"ref": "31345132",
"quote": "Unilateral focal cerebral arteriopathy was the most common cause (11 children, 25.6%)."
},
{
"kind": "cut",
"text": [
"The ivy sign on FLAIR reflects slow cortical flow in moyamoya.",
"Dấu cây thường xuân trên FLAIR phản ánh dòng chảy vỏ não chậm trong moyamoya."
],
"ref": "34972077",
"quote": "Ivy sign is a radiographic finding on FLAIR MRI sequences and is associated with slow cortical blood flow in moyamoya."
},
{
"kind": "trap",
"text": [
"A normal CT in the first hours does not exclude stroke; diffusion MRI does the work.",
"Cắt lớp vi tính bình thường trong những giờ đầu không loại trừ nhồi máu; cộng hưởng từ khuếch tán mới quyết định."
]
},
{
"kind": "next",
"text": [
"Include MR angiography of the head and neck in the same session; report the territory, the vessel and the time of onset.",
"Chụp mạch cộng hưởng từ đầu - cổ cùng lúc; ghi rõ vùng chi phối, mạch máu và thời điểm khởi phát."
]
}
],
"see": []
},
{
"id": "craniosynostosis",
"region": "neuro",
"urgent": 2,
"name": [
"Craniosynostosis and abnormal head shape",
"Dính khớp sọ sớm và đầu méo"
],
"also": "dính khớp sọ sớm; đầu méo tư thế; đầu dài; đầu tam giác; khớp dọc giữa; khớp trán; siêu âm khớp sọ; craniosynostosis",
"fig": "craniosynostosis ultrasound",
"variants": [
{
"id": "positional",
"exam": "us-skull",
"name": [
"Positional plagiocephaly, sutures open",
"Đầu méo do tư thế, khớp sọ còn mở"
],
"set": {
"lambdoid": [
"Lambdoid sutures open on both sides. Flattening of the {right|left} occiput.",
"Khớp lam đa còn mở hai bên. Vùng chẩm {phải|trái} phẳng."
]
},
"drop": [],
"end": [
[
"All sutures open. The head shape fits positional plagiocephaly.",
"Các khớp sọ còn mở. Hình dạng đầu phù hợp đầu méo do tư thế."
]
]
},
{
"id": "fused",
"exam": "us-skull",
"name": [
"Fused suture on ultrasound",
"Khớp dính trên siêu âm"
],
"set": {
"sagittal": [
"Sagittal suture: {no gap between the bone edges, with a bony ridge, along {size} mm|open}.",
"Khớp dọc giữa: {không còn khe giữa hai bờ xương, có gờ xương, trên đoạn {size} mm|còn mở}."
],
"metopic": [
"Metopic suture: {physiologically closing, without a ridge|closed with a prominent ridge}.",
"Khớp trán: {đang đóng sinh lý, không có gờ|đã đóng, có gờ rõ}."
]
},
"drop": [],
"end": [
[
"{Sagittal|Metopic|{Right|Left} coronal|{Right|Left} lambdoid} suture appears fused. Low-dose CT with 3D reconstruction for surgical planning.",
"Khớp {dọc giữa|trán|vành {phải|trái}|lam đa {phải|trái}} có hình ảnh dính. Đề nghị chụp cắt lớp vi tính liều thấp tái tạo 3D để lập kế hoạch phẫu thuật."
]
]
},
{
"id": "ct-3d",
"exam": "ct-brain",
"name": [
"Low-dose CT with 3D reconstruction",
"Cắt lớp vi tính liều thấp tái tạo 3D"
],
"set": {
"technique": [
"Without contrast, ultra-low-dose craniosynostosis protocol with 3D surface reconstruction.",
"Không tiêm thuốc, quy trình liều siêu thấp cho dính khớp sọ, tái tạo bề mặt 3D."
],
"bone": [
"{Sagittal|Metopic|{Right|Left} coronal|{Right|Left} lambdoid} suture fused {along its whole length|over its {anterior|posterior} part}; the other sutures open. {Copper-beaten pattern of the inner table|Inner table smooth}. Jugular foramina {symmetrical|narrow}.",
"Khớp {dọc giữa|trán|vành {phải|trái}|lam đa {phải|trái}} dính {toàn bộ chiều dài|ở phần {trước|sau}}; các khớp khác còn mở. {Bản trong có dấu ấn ngón tay|Bản trong nhẵn}. Lỗ tĩnh mạch cảnh {cân xứng|hẹp}."
],
"ventricles": [
"Ventricles {normal in size|dilated}. Cerebellar tonsils {at the foramen magnum|below the foramen magnum}.",
"Não thất {kích thước bình thường|giãn}. Hạnh nhân tiểu não {ngang lỗ chẩm|thấp dưới lỗ chẩm}."
]
},
"drop": [],
"end": [
[
"{Sagittal|Metopic|{Right|Left} coronal|{Right|Left} lambdoid} synostosis{, with signs of raised pressure|, without signs of raised pressure}. Refer to the craniofacial team.",
"Dính khớp {dọc giữa|trán|vành {phải|trái}|lam đa {phải|trái}}{, có dấu hiệu tăng áp lực nội sọ|, chưa có dấu hiệu tăng áp lực nội sọ}. Chuyển nhóm phẫu thuật sọ mặt."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant with an abnormal head shape; flattening at the back after sleeping on one side is far more common than a fused suture.",
"Nhũ nhi có hình dạng đầu bất thường; phẳng chẩm do nằm một bên gặp nhiều hơn hẳn dính khớp sọ."
]
},
{
"kind": "next",
"text": [
"Suture ultrasound can be the first test and spares many infants radiographs.",
"Siêu âm khớp sọ có thể là xét nghiệm đầu tiên và giúp nhiều trẻ khỏi phải chụp X quang."
],
"ref": "26772661",
"quote": "CUS could be safely used as a first-line imaging tool in the investigation of craniosynostosis, reducing the need for radiographs in young children."
},
{
"kind": "trap",
"text": [
"The metopic suture closes normally in infancy and may need more imaging.",
"Khớp trán đóng sinh lý trong năm đầu nên có thể cần thêm hình ảnh khác."
],
"ref": "26772661",
"quote": "Additional assessment may be required for accurate assessment of the metopic suture."
},
{
"kind": "cut",
"text": [
"In one series, ultrasound ruled out craniosynostosis with a negative predictive value of 100%.",
"Trong một nghiên cứu, siêu âm loại trừ dính khớp sọ với giá trị dự báo âm 100%."
],
"ref": "28213626",
"quote": "Cranial US is a reliable screening tool to rule out craniosynostosis in patients with abnormal head shape."
},
{
"kind": "next",
"text": [
"An ultra-low-dose CT protocol cut organ dose in a newborn phantom by up to 83%.",
"Quy trình cắt lớp vi tính liều siêu thấp giảm liều cơ quan trên mô hình sơ sinh tới 83%."
],
"ref": "25939873",
"quote": "Mean organ dose with the newborn phantom was decreased up to 83% compared to the routine protocol when using ultra-low-dose scanning settings."
},
{
"kind": "trap",
"text": [
"Report signs that matter for raised pressure: narrow jugular foramina, venous occlusion, hydrocephalus and Chiari 1.",
"Ghi các dấu hiệu liên quan tăng áp lực: hẹp lỗ tĩnh mạch cảnh, tắc tĩnh mạch, não úng thủy và Chiari 1."
],
"ref": "26346154",
"quote": "Evidence for intracranial hypertension may be seen both pre- and postoperatively, associated with jugular foraminal stenosis, sinovenous occlusion, hydrocephalus and Chiari 1 malformations."
},
{
"kind": "ddx",
"text": [
"Positional plagiocephaly (parallelogram head, ear pushed forward on the flat side), a normal metopic ridge, microcephaly with secondary closure.",
"Đầu méo do tư thế (đầu hình bình hành, tai cùng bên phẳng bị đẩy ra trước), gờ khớp trán sinh lý, tật đầu nhỏ với đóng khớp thứ phát."
]
}
],
"see": []
},
{
"id": "nf1",
"region": "neuro",
"urgent": 1,
"name": [
"Neurofibromatosis type 1",
"U xơ thần kinh típ 1"
],
"also": "u xơ thần kinh típ 1; NF1; vùng tăng tín hiệu khu trú; FASI; u thần kinh đệm đường thị giác; u xơ thần kinh đám rối; vết cà phê sữa",
"fig": "neurofibromatosis type 1 MRI brain",
"variants": [
{
"id": "fasi",
"exam": "mr-brain",
"name": [
"Focal areas of high signal",
"Các vùng tăng tín hiệu khu trú"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"deep": [
"Multiple T2 and FLAIR high-signal foci without mass effect or enhancement in the {globus pallidus|globus pallidus and thalami|brainstem and cerebellar peduncles}, largest {size} mm, {fewer than|similar to|more than} on {date}.",
"Nhiều ổ tăng tín hiệu T2 và FLAIR, không hiệu ứng khối, không ngấm thuốc ở {nhân cầu nhạt|nhân cầu nhạt và đồi thị|thân não và cuống tiểu não}, ổ lớn nhất {size} mm, {ít hơn|tương tự|nhiều hơn} so với ngày {date}."
],
"fossa": [
"{Similar foci in the cerebellar white matter and dentate nuclei|Cerebellum normal}.",
"{Ổ tương tự ở chất trắng tiểu não và nhân răng|Tiểu não bình thường}."
]
},
"drop": [],
"end": [
[
"Focal areas of high signal typical of neurofibromatosis type 1, without features of a tumour.",
"Các vùng tăng tín hiệu khu trú điển hình của u xơ thần kinh típ 1, không có đặc điểm khối u."
]
]
},
{
"id": "opg",
"exam": "mr-brain",
"name": [
"Optic pathway glioma",
"U thần kinh đệm đường thị giác"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and thin coronal and axial fat-suppressed sequences of the orbits, before and after contrast.",
"T1, T2, FLAIR, DWI/ADC và các lát mỏng đứng ngang, ngang có xóa mỡ qua hốc mắt, trước và sau tiêm thuốc."
],
"deep": [
"{Fusiform enlargement of the {right|left|both} optic nerve|Enlargement of the optic chiasm}, {size} mm, {enhancing|without enhancement}{, not reaching the optic tracts|, extending to the optic tracts}. Basal ganglia, thalami and brainstem: no mass.",
"{Thần kinh thị {phải|trái|hai bên} to dạng thoi|Giao thoa thị giác to}, {size} mm, {có ngấm thuốc|không ngấm thuốc}{, chưa lan tới dải thị|, lan tới dải thị}. Nhân nền, đồi thị và thân não: không có khối."
]
},
"drop": [],
"end": [
[
"Optic pathway glioma, {right|left|both sides}, involving the {optic nerve|optic nerves and chiasm}. Ophthalmology review and MRI follow-up.",
"U thần kinh đệm đường thị giác {bên phải|bên trái|hai bên}, liên quan {thần kinh thị|thần kinh thị và giao thoa thị giác}. Đề nghị khám mắt và theo dõi cộng hưởng từ."
]
]
},
{
"id": "atypical",
"exam": "mr-brain",
"name": [
"Lesion that does not behave like a high-signal focus",
"Tổn thương không diễn tiến như ổ tăng tín hiệu điển hình"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"deep": [
"Lesion {size} mm in the {brainstem|thalamus|cerebellar peduncle} with mass effect, {enhancement|restricted diffusion|growth since {date}}.",
"Tổn thương {size} mm ở {thân não|đồi thị|cuống tiểu não} có hiệu ứng khối, {ngấm thuốc|hạn chế khuếch tán|tăng kích thước so với ngày {date}}."
]
},
"drop": [],
"end": [
[
"Lesion atypical for a focal area of high signal; a glioma has to be considered. Short-interval MRI follow-up or neuro-oncology review.",
"Tổn thương không điển hình cho vùng tăng tín hiệu khu trú, cần nghĩ đến u thần kinh đệm. Đề nghị cộng hưởng từ theo dõi sát hoặc hội chẩn ung bướu thần kinh."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with café-au-lait spots, axillary freckling, neurofibromas or a parent with NF1; MRI for visual symptoms, early puberty or new neurological signs.",
"Trẻ có vết cà phê sữa, tàn nhang nách, u xơ thần kinh hoặc cha mẹ bị NF1; chụp cộng hưởng từ khi có triệu chứng thị giác, dậy thì sớm hoặc dấu thần kinh mới."
]
},
{
"kind": "epi",
"text": [
"Focal areas of high signal were found in every child, mainly in the cerebellum, brainstem and capsular-lenticular region.",
"Các vùng tăng tín hiệu khu trú gặp ở mọi trẻ, chủ yếu ở tiểu não, thân não và vùng bao trong - nhân bèo."
],
"ref": "32816766",
"quote": "Focal areas of high signal intensity were found in 100% of patients, preferentially in the infratentorial white matter (35% cerebellum, 30% brain stem) and in the capsular lenticular region (22%)."
},
{
"kind": "cut",
"text": [
"They peak around age 7 and fade by age 17; a lesion that behaves otherwise is not a typical focus.",
"Chúng nhiều nhất khoảng 7 tuổi và mờ dần đến 17 tuổi; tổn thương diễn tiến khác đi không phải ổ điển hình."
],
"ref": "32816766",
"quote": "They appeared from the age of 1 year; increased in number, size, and surface area to a peak at the age of 7; and then spontaneously regressed by 17 years of age, similarly in girls and boys."
},
{
"kind": "epi",
"text": [
"Optic pathway glioma develops in 15 to 20% of children with NF1.",
"U thần kinh đệm đường thị giác gặp ở 15 đến 20% trẻ NF1."
],
"ref": "34809690",
"quote": "Low-grade optic pathway glioma (OPG) develops in 15-20% of children with neurofibromatosis type 1 (NF1)."
},
{
"kind": "next",
"text": [
"Regular MRI of plexiform neurofibromas helps estimate growth and complications.",
"Cộng hưởng từ định kỳ u xơ thần kinh đám rối giúp ước lượng tốc độ phát triển và biến chứng."
],
"ref": "21621223",
"quote": "Early detection and regular MRI monitoring help to estimate growth and possible upcoming complications, and are thus beneficial for optimizing treatment and management."
},
{
"kind": "ddx",
"text": [
"Glioma (mass effect, enhancement, growth), demyelination, metabolic disease; optic nerve tortuosity without enlargement is common in NF1.",
"U thần kinh đệm (hiệu ứng khối, ngấm thuốc, tăng kích thước), mất myelin, bệnh chuyển hóa; thần kinh thị ngoằn ngoèo nhưng không to thường gặp trong NF1."
]
},
{
"kind": "trap",
"text": [
"Do not call a typical focus a tumour; compare with earlier scans and look for mass effect and enhancement.",
"Không gọi ổ tăng tín hiệu điển hình là khối u; so sánh với phim cũ và tìm hiệu ứng khối, ngấm thuốc."
]
}
],
"see": []
},
{
"id": "headache",
"region": "neuro",
"urgent": 1,
"name": [
"Headache",
"Đau đầu"
],
"also": "đau đầu; migraine; đau đầu tái diễn; dấu hiệu cảnh báo; huyết khối xoang tĩnh mạch; nang tuyến tùng; nang màng nhện; Chiari",
"fig": "pediatric headache neuroimaging",
"variants": [
{
"id": "normal",
"exam": "mr-brain",
"name": [
"Recurrent headache, normal MRI",
"Đau đầu tái diễn, cộng hưởng từ bình thường"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences, without contrast.",
"T1, T2, FLAIR, DWI/ADC và chuỗi xung nhạy từ, không tiêm thuốc."
]
},
"drop": [],
"end": [
[
"No structural cause for the headache on MRI.",
"Không thấy nguyên nhân cấu trúc gây đau đầu trên cộng hưởng từ."
]
]
},
{
"id": "incidental",
"exam": "mr-brain",
"name": [
"Incidental finding unrelated to the headache",
"Phát hiện tình cờ không liên quan đau đầu"
],
"set": {
"ventricles": [
"{Pineal cyst {size} mm with a thin smooth wall, aqueduct open|Arachnoid cyst {size} mm in the {right|left} middle cranial fossa, without mass effect|Mucosal thickening of the maxillary sinuses}. Ventricles not dilated.",
"{Nang tuyến tùng {size} mm, thành mỏng đều, cống não thông|Nang màng nhện {size} mm hố sọ giữa {phải|trái}, không hiệu ứng khối|Dày niêm mạc xoang hàm}. Não thất không giãn."
],
"fossa": [
"Cerebellar tonsils {at the foramen magnum|{size2} mm below the foramen magnum, rounded}.",
"Hạnh nhân tiểu não {ngang lỗ chẩm|thấp {size2} mm dưới lỗ chẩm, bờ tròn}."
]
},
"drop": [],
"end": [
[
"{Small pineal cyst|Arachnoid cyst|Sinus mucosal thickening} found by chance, not a likely cause of the headache. No follow-up needed unless symptoms change.",
"{Nang tuyến tùng nhỏ|Nang màng nhện|Dày niêm mạc xoang} phát hiện tình cờ, ít có khả năng gây đau đầu. Không cần theo dõi trừ khi triệu chứng thay đổi."
]
]
},
{
"id": "cvst",
"exam": "mr-brain",
"name": [
"Cerebral venous sinus thrombosis",
"Huyết khối xoang tĩnh mạch não"
],
"set": {
"vessels": [
"No flow in the {superior sagittal|{right|left} transverse and sigmoid|straight} sinus{, extending to the internal jugular vein|, not reaching the jugular vein}, with clot on susceptibility imaging and a filling defect on MR venography.",
"Mất dòng chảy xoang {dọc trên|ngang và sigma {phải|trái}|thẳng}{, lan xuống tĩnh mạch cảnh trong|, chưa lan xuống tĩnh mạch cảnh}, có cục huyết khối trên chuỗi xung nhạy từ và khuyết thuốc trên chụp tĩnh mạch cộng hưởng từ."
],
"cortex": [
"{Venous infarct with haemorrhage in the {right|left} {temporal|parietal} lobe|No venous infarct}.",
"{Nhồi máu tĩnh mạch có xuất huyết thùy {thái dương|đỉnh} {phải|trái}|Không nhồi máu tĩnh mạch}."
],
"dwi": [
"{Restricted diffusion in the affected area|No restricted diffusion}.",
"{Hạn chế khuếch tán ở vùng tổn thương|Không hạn chế khuếch tán}."
]
},
"drop": [],
"end": [
[
"Cerebral venous sinus thrombosis of the {superior sagittal|{right|left} transverse and sigmoid|straight} sinus{, with venous infarction| without venous infarction}. Look for mastoiditis, dehydration or a clotting disorder.",
"Huyết khối xoang tĩnh mạch {dọc trên|ngang và sigma {phải|trái}|thẳng}{, có nhồi máu tĩnh mạch|, không có nhồi máu tĩnh mạch}. Tìm viêm xương chũm, mất nước hoặc rối loạn đông máu."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Warning signs that call for imaging: an abnormal neurological examination, waking from sleep or morning vomiting, a recent change in pattern, age under 3, a headache that keeps getting worse.",
"Dấu hiệu cảnh báo cần chụp: khám thần kinh bất thường, đau làm thức giấc hoặc nôn buổi sáng, thay đổi kiểu đau gần đây, tuổi dưới 3, đau tăng dần liên tục."
]
},
{
"kind": "epi",
"text": [
"Recurrent headache with a normal examination rarely shows an actionable finding.",
"Đau đầu tái diễn với khám thần kinh bình thường hiếm khi có phát hiện cần xử trí."
],
"ref": "29987497",
"quote": "Neuroimaging for recurrent headache in children who have normal neurological examinations has an overall low yield (0-4.1%) for actionable findings in recent studies."
},
{
"kind": "trap",
"text": [
"An occipital location alone is not a warning sign.",
"Vị trí vùng chẩm đơn thuần không phải dấu hiệu cảnh báo."
],
"ref": "29987497",
"quote": "In the absence of an atypical history or abnormalities on clinical examination, occipital headaches in children are no more likely to be associated with intracranial pathology than headaches in other locations."
},
{
"kind": "cut",
"text": [
"With an abnormal neurological examination, half had abnormal imaging.",
"Khi khám thần kinh bất thường, một nửa số trẻ có hình ảnh bất thường."
],
"ref": "21352214",
"quote": "The highest yield was in patients with an abnormal neurological examination wherein abnormal findings on neuroimaging were seen in 50.0% (9/18) of patients (P < .001)."
},
{
"kind": "epi",
"text": [
"No child with a clinical diagnosis of migraine had a significant MRI finding.",
"Không trẻ nào được chẩn đoán migraine trên lâm sàng có phát hiện đáng kể trên cộng hưởng từ."
],
"ref": "31696290",
"quote": "None of the children in whom the diagnosis of migraine could be made on clinical grounds (n = 40) had a significant MRI finding."
},
{
"kind": "next",
"text": [
"Image selectively: a headache of less than 3 months or with features atypical for migraine.",
"Chụp có chọn lọc: đau đầu dưới 3 tháng hoặc có đặc điểm không điển hình của migraine."
],
"ref": "31696290",
"quote": "Neuroimaging should be performed selectively in children with headache seen in pediatric neurology clinics, especially in headache of short duration (< 3 months) and features atypical for migraine."
},
{
"kind": "ddx",
"text": [
"Tumour, hydrocephalus, venous sinus thrombosis, idiopathic intracranial hypertension (flattened back of the globes, empty sella), Chiari 1 with crowding at the foramen magnum.",
"U não, não úng thủy, huyết khối xoang tĩnh mạch, tăng áp lực nội sọ vô căn (dẹt cực sau nhãn cầu, hố yên rỗng), Chiari 1 chèn ép lỗ chẩm."
]
}
],
"see": []
}
],
"refs": {
"26008871": {
"title": "Cinegraphic versus Combined Static and Cinegraphic Imaging for Initial Cranial Ultrasound Screening in Premature Infants.",
"authors": "O'Dell MC, Cassady C, et al.",
"journal": "Pediatr Radiol",
"year": "2015",
"doi": "10.1007/s00247-015-3382-0"
},
"32800815": {
"title": "Randomized Controlled Early versus Late Ventricular Intervention Study in Posthemorrhagic Ventricular Dilatation: Outcome at 2 Years.",
"authors": "Cizmeci MN, Groenendaal F, et al.",
"journal": "J Pediatr",
"year": "2020",
"doi": "10.1016/j.jpeds.2020.08.014"
},
"35879446": {
"title": "Neonatal neurosonography practices: a survey of active Society for Pediatric Radiology members.",
"authors": "Horst KK, Leschied JR, et al.",
"journal": "Pediatr Radiol",
"year": "2023",
"doi": "10.1007/s00247-022-05442-3"
},
"33061747": {
"title": "Intraventricular hemorrhage in preterm babies.",
"authors": "Özek E, Kersin SG.",
"journal": "Turk Pediatri Ars",
"year": "2020",
"doi": "10.14744/TurkPediatriArs.2020.66742"
},
"32218534": {
"title": "Preterm white matter injury: ultrasound diagnosis and classification.",
"authors": "Agut T, Alarcon A, et al.",
"journal": "Pediatr Res",
"year": "2020",
"doi": "10.1038/s41390-020-0781-1"
},
"24524447": {
"title": "Neuroimaging of white matter injury, intraventricular and cerebellar hemorrhage.",
"authors": "Benders MJ, Kersbergen KJ, de Vries LS.",
"journal": "Clin Perinatol",
"year": "2014",
"doi": "10.1016/j.clp.2013.09.005"
},
"21367430": {
"title": "Decreasing incidence and severity of cerebral palsy in prematurely born children.",
"authors": "van Haastert IC, Groenendaal F, et al.",
"journal": "J Pediatr",
"year": "2011",
"doi": "10.1016/j.jpeds.2010.12.053"
},
"20083516": {
"title": "Cerebral magnetic resonance biomarkers in neonatal encephalopathy: a meta-analysis.",
"authors": "Thayyil S, Chandrasekaran M, et al.",
"journal": "Pediatrics",
"year": "2010",
"doi": "10.1542/peds.2009-1046"
},
"34391766": {
"title": "Comparison of Predictive Values of Magnetic Resonance Biomarkers Based on Scan Timing in Neonatal Encephalopathy Following Therapeutic Hypothermia.",
"authors": "Shibasaki J, Niwa T, et al.",
"journal": "J Pediatr",
"year": "2021",
"doi": "10.1016/j.jpeds.2021.08.011"
},
"25754207": {
"title": "Brain magnetic resonance imaging and outcome after hypoxic ischaemic encephalopathy.",
"authors": "Hayes BC, Ryan S, et al.",
"journal": "J Matern Fetal Neonatal Med",
"year": "2016",
"doi": "10.3109/14767058.2015.1018167"
},
"29796797": {
"title": "Consensus statement on abusive head trauma in infants and young children.",
"authors": "Choudhary AK, Servaes S, et al.",
"journal": "Pediatr Radiol",
"year": "2018",
"doi": "10.1007/s00247-018-4149-1"
},
"33884464": {
"title": "Venous injury in pediatric abusive head trauma: a pictorial review.",
"authors": "Vilanilam GK, Jayappa S, et al.",
"journal": "Pediatr Radiol",
"year": "2021",
"doi": "10.1007/s00247-021-05016-9"
},
"33999235": {
"title": "Macrocephaly and subdural collections.",
"authors": "Caré MM.",
"journal": "Pediatr Radiol",
"year": "2021",
"doi": "10.1007/s00247-020-04848-1"
},
"24948499": {
"title": "Subdural hygromas in abusive head trauma: pathogenesis, diagnosis, and forensic implications.",
"authors": "Wittschieber D, Karger B, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "2015",
"doi": "10.3174/ajnr.A3989"
},
"38609287": {
"title": "PECARN prediction rules for CT imaging of children presenting to the emergency department with blunt abdominal or minor head trauma: a multicentre prospective validation study.",
"authors": "Holmes JF, Yen K, et al.",
"journal": "Lancet Child Adolesc Health",
"year": "2024",
"doi": "10.1016/S2352-4642(24)00029-4"
},
"29499992": {
"title": "Point-of-Care Ultrasound for the Diagnosis of Skull Fractures in Children Younger Than Two Years of Age.",
"authors": "Parri N, Crosby BJ, et al.",
"journal": "J Pediatr",
"year": "2018",
"doi": "10.1016/j.jpeds.2017.12.057"
},
"23690519": {
"title": "Accuracy of point-of-care ultrasound for diagnosis of skull fractures in children.",
"authors": "Rabiner JE, Friedman LM, et al.",
"journal": "Pediatrics",
"year": "2013",
"doi": "10.1542/peds.2012-3921"
},
"20217069": {
"title": "Association between linear skull fractures and intracranial hemorrhage in children with minor head trauma.",
"authors": "Erlichman DB, Blumfield E, et al.",
"journal": "Pediatr Radiol",
"year": "2010",
"doi": "10.1007/s00247-010-1555-4"
},
"24918222": {
"title": "Comparison of rapid cranial MRI to CT for ventricular shunt malfunction.",
"authors": "Boyle TP, Paldino MJ, Kimia AA, et al.",
"journal": "Pediatrics",
"year": "2014",
"doi": "10.1542/peds.2013-3739"
},
"25634816": {
"title": "Test characteristics of quick brain MRI for shunt evaluation in children: an alternative modality to avoid radiation.",
"authors": "Yue EL, Meckler GD, Fleischman RJ, et al.",
"journal": "J Neurosurg Pediatr",
"year": "2015",
"doi": "10.3171/2014.9.PEDS14207"
},
"31955215": {
"title": "Utility of image fusion software in identifying shunt malfunction.",
"authors": "Neuberger I, Hankinson TC, Meier M, et al.",
"journal": "Childs Nerv Syst",
"year": "2020",
"doi": "10.1007/s00381-019-04385-9"
},
"36207852": {
"title": "[A multicenter epidemiological study of acute bacterial meningitis in children].",
"authors": "Wang CY, Xu HM, Tian J, et al.",
"journal": "Zhonghua Er Ke Za Zhi",
"year": "2022",
"doi": "10.3760/cma.j.cn112140-20220608-00522"
},
"31553545": {
"title": "Intracranial subdural empyemas and epidural abscesses in children.",
"authors": "Lundy P, Kaufman C, Garcia D, et al.",
"journal": "J Neurosurg Pediatr",
"year": "2019",
"doi": "10.3171/2019.1.PEDS18434"
},
"20132860": {
"title": "Overview: Japanese encephalitis.",
"authors": "Misra UK, Kalita J.",
"journal": "Prog Neurobiol",
"year": "2010",
"doi": "10.1016/j.pneurobio.2010.01.008"
},
"25944308": {
"title": "Febrile seizures: emergency medicine perspective.",
"authors": "Kimia AA, Bachur RG, Torres A, et al.",
"journal": "Curr Opin Pediatr",
"year": "2015",
"doi": "10.1097/MOP.0000000000000220"
},
"34749253": {
"title": "Identification of children with first afebrile seizure for whom neuroimaging is unnecessary.",
"authors": "Amagasa S, Uematsu S, Tsuji S, et al.",
"journal": "Seizure",
"year": "2021",
"doi": "10.1016/j.seizure.2021.10.022"
},
"31135062": {
"title": "Recommendations for the use of structural magnetic resonance imaging in the care of patients with epilepsy: A consensus report from the International League Against Epilepsy Neuroimaging Task Force.",
"authors": "Bernasconi A, Cendes F, Theodore WH, et al.",
"journal": "Epilepsia",
"year": "2019",
"doi": "10.1111/epi.15612"
},
"30686119": {
"title": "Management of Stroke in Neonates and Children: A Scientific Statement From the American Heart Association/American Stroke Association.",
"authors": "Ferriero DM, Fullerton HJ, Bernard TJ, et al.",
"journal": "Stroke",
"year": "2019",
"doi": "10.1161/STR.0000000000000183"
},
"31345132": {
"title": "Posterior Arterial Ischemic Stroke in Childhood.",
"authors": "Fink M, Slavova N, Grunt S, et al.",
"journal": "Stroke",
"year": "2019",
"doi": "10.1161/STROKEAHA.119.025154"
},
"34972077": {
"title": "Ivy sign: a diagnostic and prognostic biomarker for pediatric moyamoya.",
"authors": "Montaser AS, Lalgudi Srinivasan H, Staffa SJ, et al.",
"journal": "J Neurosurg Pediatr",
"year": "2022",
"doi": "10.3171/2021.11.PEDS21384"
},
"26772661": {
"title": "Cranial Ultrasound as a First-Line Imaging Examination for Craniosynostosis.",
"authors": "Rozovsky K, Udjus K, Wilson N, et al.",
"journal": "Pediatrics",
"year": "2016",
"doi": "10.1542/peds.2015-2230"
},
"28213626": {
"title": "Effectiveness of screening for craniosynostosis with ultrasound: a retrospective review.",
"authors": "Hall KM, Besachio DA, Moore MD, et al.",
"journal": "Pediatr Radiol",
"year": "2017",
"doi": "10.1007/s00247-017-3793-1"
},
"25939873": {
"title": "Limiting CT radiation dose in children with craniosynostosis: phantom study using model-based iterative reconstruction.",
"authors": "Kaasalainen T, Palmu K, Lampinen A, et al.",
"journal": "Pediatr Radiol",
"year": "2015",
"doi": "10.1007/s00247-015-3348-2"
},
"26346154": {
"title": "Skull base development and craniosynostosis.",
"authors": "Blaser SI, Padfield N, Chitayat D, et al.",
"journal": "Pediatr Radiol",
"year": "2015",
"doi": "10.1007/s00247-015-3320-1"
},
"34809690": {
"title": "Optic pathway glioma and the sex association in neurofibromatosis type 1: a single-center study.",
"authors": "Henning AM, Handrup MM, Kjeldsen SM, et al.",
"journal": "Orphanet J Rare Dis",
"year": "2021",
"doi": "10.1186/s13023-021-02121-8"
},
"32816766": {
"title": "Focal Areas of High Signal Intensity in Children with Neurofibromatosis Type 1: Expected Evolution on MRI.",
"authors": "Calvez S, Levy R, Calvez R, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "2020",
"doi": "10.3174/ajnr.A6740"
},
"21621223": {
"title": "Plexiform neurofibromas in children with neurofibromatosis type 1: frequency and associated clinical deficits.",
"authors": "Nguyen R, Kluwe L, Fuensterer C, et al.",
"journal": "J Pediatr",
"year": "2011",
"doi": "10.1016/j.jpeds.2011.04.008"
},
"29987497": {
"title": "Occipital Headaches and Neuroimaging in Children.",
"authors": "Irwin SL, Gelfand AA.",
"journal": "Curr Pain Headache Rep",
"year": "2018",
"doi": "10.1007/s11916-018-0712-6"
},
"21352214": {
"title": "The role of neuroimaging in children and adolescents with recurrent headaches--multicenter study.",
"authors": "Rho YI, Chung HJ, Suh ES, et al.",
"journal": "Headache",
"year": "2011",
"doi": "10.1111/j.1526-4610.2011.01845.x"
},
"31696290": {
"title": "Pediatric headache and neuroimaging: experience of two tertiary centers.",
"authors": "Pektezel MY, Konuskan B, Sonmez FM, et al.",
"journal": "Childs Nerv Syst",
"year": "2020",
"doi": "10.1007/s00381-019-04411-w"
}
}
});
