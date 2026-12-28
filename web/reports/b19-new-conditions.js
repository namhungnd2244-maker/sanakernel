// Report templates, batch 19: more conditions that had no template, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 19,
"prepared": "2026-12-27",
"exams": [],
"labels": {},
"conditions": [
{
"id": "congenital-cmv",
"region": "neuro",
"urgent": 1,
"name": [
"Congenital cytomegalovirus infection",
"Nhiễm cytomegalovirus bẩm sinh"
],
"also": "nhiễm CMV bẩm sinh; bệnh mạch máu thể vân - đậu; nang tiêu mầm; vôi hóa quanh não thất; đa hồi não nhỏ; điếc tiếp nhận",
"fig": "congenital cytomegalovirus cranial ultrasound MRI",
"variants": [
{
"id": "us",
"exam": "us-brain",
"name": [
"Cranial ultrasound",
"Siêu âm xuyên thóp"
],
"set": {
"germinal": [
"{Branching echogenic lines in the basal ganglia and thalami (lenticulostriate vasculopathy)|Small cysts at the caudothalamic grooves (germinolytic cysts)|No germinal matrix abnormality}.",
"{Các đường tăng âm phân nhánh ở nhân nền và đồi thị (bệnh mạch máu thể vân - đậu)|Nang nhỏ ở rãnh đuôi - đồi thị (nang tiêu mầm)|Không bất thường vùng mầm}."
],
"white": [
"{Periventricular echogenic foci with shadowing (calcification)|Periventricular white matter normal}.",
"{Các ổ tăng âm quanh não thất có bóng lưng (vôi hóa)|Chất trắng quanh não thất bình thường}."
],
"ventricles": [
"Lateral ventricles {dilated, atrium {d} mm|not dilated}.",
"Não thất bên {giãn, ngã ba {d} mm|không giãn}."
]
},
"drop": [],
"end": [
[
"{Lenticulostriate vasculopathy|Germinolytic cysts|No intracranial abnormality}{, with periventricular calcification|}{, with ventriculomegaly|} in a baby with congenital CMV. Brain MRI and hearing tests.",
"{Bệnh mạch máu thể vân - đậu|Nang tiêu mầm|Không có bất thường nội sọ}{, kèm vôi hóa quanh não thất|}{, kèm giãn não thất|} ở trẻ nhiễm CMV bẩm sinh. Chụp cộng hưởng từ não và đo thính lực."
]
]
},
{
"id": "mr",
"exam": "mr-brain",
"name": [
"Brain MRI",
"Cộng hưởng từ não"
],
"set": {
"white": [
"{Patchy high T2 signal in the deep white matter, most in the parietal lobes|White matter normal for age}{; cysts at the anterior temporal poles|}.",
"{Tăng tín hiệu T2 dạng mảng ở chất trắng sâu, nhiều nhất thùy đỉnh|Chất trắng bình thường theo tuổi}{; nang ở cực trước thùy thái dương|}."
],
"cortex": [
"{Polymicrogyria in the {frontal|perisylvian} cortex|Cortex normal}.",
"{Đa hồi não nhỏ ở vỏ não {trán|quanh rãnh Sylvius}|Vỏ não bình thường}."
],
"fossa": [
"Cerebellum {normal|small (hypoplasia)}.",
"Tiểu não {bình thường|nhỏ (thiểu sản)}."
]
},
"drop": [],
"end": [
[
"{White matter lesions|Normal brain}{ with temporal pole cysts|}{ and polymicrogyria|} in congenital CMV.",
"{Tổn thương chất trắng|Não bình thường}{ kèm nang cực thái dương|}{ và đa hồi não nhỏ|} trong nhiễm CMV bẩm sinh."
]
]
},
{
"id": "normal",
"exam": "us-brain",
"name": [
"Normal screening ultrasound",
"Siêu âm sàng lọc bình thường"
],
"set": {
"germinal": [
"No lenticulostriate vasculopathy, cysts or calcification.",
"Không có bệnh mạch máu thể vân - đậu, nang hay vôi hóa."
]
},
"drop": [],
"end": [
[
"No intracranial abnormality on ultrasound. MRI is better for subtle cortical malformations if there are symptoms or hearing loss.",
"Không có bất thường nội sọ trên siêu âm. Cộng hưởng từ tốt hơn để phát hiện dị tật vỏ não kín đáo nếu có triệu chứng hoặc giảm thính lực."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A newborn with a positive CMV test, small head, low platelets, jaundice, an enlarged liver or spleen, or a failed hearing screen.",
"Trẻ sơ sinh xét nghiệm CMV dương tính, đầu nhỏ, tiểu cầu thấp, vàng da, gan lách to, hoặc không đạt sàng lọc thính lực."
]
},
{
"kind": "trap",
"text": [
"Many cranial ultrasound findings are incidental and do not by themselves mean symptomatic infection.",
"Nhiều hình ảnh siêu âm xuyên thóp là tình cờ và tự chúng không có nghĩa là nhiễm trùng có triệu chứng."
],
"ref": "38847778",
"quote": "We propose that many cUS findings are incidental, and not diagnostic of symptomatic cCMV infection."
},
{
"kind": "epi",
"text": [
"Only 7% had disease-defining abnormalities on ultrasound; 24% had findings of uncertain significance.",
"Chỉ 7% có bất thường xác định bệnh trên siêu âm; 24% có hình ảnh chưa rõ ý nghĩa."
],
"ref": "38847778",
"quote": "CNS disease-defining abnormalities were present in 7%, while 24% had findings of uncertain significance."
},
{
"kind": "cut",
"text": [
"Lenticulostriate vasculopathy is a sign of brain involvement and of a higher risk of hearing loss.",
"Bệnh mạch máu thể vân - đậu là dấu hiệu tổn thương não và nguy cơ giảm thính lực cao hơn."
],
"ref": "21715394",
"quote": "Moreover, LSV is a possible marker of high risk for sensorineural hearing loss in infants with congenital CMV infection."
},
{
"kind": "trap",
"text": [
"Migration disorders were found only on MRI.",
"Rối loạn di chuyển tế bào thần kinh chỉ phát hiện được trên cộng hưởng từ."
],
"ref": "25790782",
"quote": "Migrational disorders were only diagnosed using MRI (p < 0.01)."
},
{
"kind": "epi",
"text": [
"In infants found through hearing screening, nearly half had white matter lesions on MRI.",
"Ở trẻ phát hiện qua sàng lọc thính lực, gần một nửa có tổn thương chất trắng trên cộng hưởng từ."
],
"ref": "32713673",
"quote": "White matter lesions were found in eight (47%) subjects, cysts in three (18%), and stroke in two (12%)."
},
{
"kind": "next",
"text": [
"Consider brain MRI in infants with congenital CMV found through hearing screening.",
"Cân nhắc chụp cộng hưởng từ não ở trẻ nhiễm CMV bẩm sinh phát hiện qua sàng lọc thính lực."
],
"ref": "32713673",
"quote": "Our results suggest that brain MRIs should be considered in infants with congenital cytomegalovirus infections who are identified through hearing screening programs."
},
{
"kind": "ddx",
"text": [
"Other congenital infections (toxoplasmosis, Zika, rubella), Aicardi-Goutieres syndrome, pseudo-TORCH syndromes, leukodystrophy, normal terminal myelination zones.",
"Nhiễm trùng bẩm sinh khác (toxoplasma, Zika, rubella), hội chứng Aicardi-Goutieres, hội chứng giả TORCH, loạn dưỡng chất trắng, vùng myelin hóa muộn bình thường."
]
}
],
"see": []
},
{
"id": "cerebral-palsy",
"region": "neuro",
"urgent": 1,
"name": [
"Cerebral palsy",
"Bại não"
],
"also": "bại não; nhuyễn hóa chất trắng quanh não thất; tổn thương chất xám sâu; bại não liệt nửa người; phân loại MRICS",
"fig": "cerebral palsy MRI classification",
"variants": [
{
"id": "white",
"exam": "mr-brain",
"name": [
"Predominant white matter injury",
"Tổn thương chất trắng ưu thế"
],
"set": {
"white": [
"Periventricular white matter loss with high T2 and FLAIR signal, {most in the peritrigonal regions|diffuse}; ventricles irregularly enlarged; corpus callosum thin.",
"Mất chất trắng quanh não thất kèm tăng tín hiệu T2 và FLAIR, {nhiều nhất vùng quanh ngã ba|lan tỏa}; não thất giãn bờ không đều; thể chai mỏng."
]
},
"drop": [],
"end": [
[
"Periventricular leukomalacia, the white matter injury pattern typical of preterm birth.",
"Nhuyễn hóa chất trắng quanh não thất, kiểu tổn thương chất trắng điển hình của sinh non."
]
]
},
{
"id": "grey",
"exam": "mr-brain",
"name": [
"Predominant grey matter injury",
"Tổn thương chất xám ưu thế"
],
"set": {
"deep": [
"{High T2 signal and atrophy of the posterior putamina and ventrolateral thalami|Parasagittal cortical and subcortical scarring in the watershed zones|Cystic encephalomalacia in the {left|right} middle cerebral artery territory}.",
"{Tăng tín hiệu T2 và teo phần sau nhân bèo sẫm và đồi thị bụng bên|Sẹo vỏ não và dưới vỏ cạnh đường giữa ở vùng giáp ranh tưới máu|Nhuyễn não dạng nang ở vùng động mạch não giữa {trái|phải}}."
]
},
"drop": [],
"end": [
[
"{Basal ganglia and thalamic injury|Watershed injury|Old perinatal arterial infarct}, a grey matter pattern of cerebral palsy{||; consider a clotting work-up}.",
"{Tổn thương nhân nền và đồi thị|Tổn thương vùng giáp ranh|Nhồi máu động mạch chu sinh cũ}, kiểu tổn thương chất xám của bại não{||; cân nhắc xét nghiệm đông máu}."
]
]
},
{
"id": "other",
"exam": "mr-brain",
"name": [
"Malformation or normal MRI",
"Dị tật hoặc cộng hưởng từ bình thường"
],
"set": {
"cortex": [
"{Polymicrogyria in the {right|left} perisylvian region|Schizencephaly cleft on the {right|left}|No malformation; brain structure normal for age}.",
"{Đa hồi não nhỏ quanh rãnh Sylvius {phải|trái}|Khe não bên {phải|trái}|Không có dị tật; cấu trúc não bình thường theo tuổi}."
]
},
"drop": [],
"end": [
[
"{Polymicrogyria|Schizencephaly|Normal brain MRI}{, which calls for genetic or metabolic assessment||; consider genetic or metabolic causes and dystonia mimics}.",
"{Đa hồi não nhỏ|Khe não|Cộng hưởng từ não bình thường}{, cần đánh giá di truyền hoặc chuyển hóa||; cân nhắc nguyên nhân di truyền, chuyển hóa và các bệnh giống loạn trương lực}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with delayed motor milestones, stiffness, abnormal movements or a hand preference before one year, often with a history of preterm birth or a difficult delivery.",
"Trẻ chậm phát triển vận động, co cứng, cử động bất thường hoặc thuận một tay trước một tuổi, thường có tiền sử sinh non hoặc sinh khó."
]
},
{
"kind": "next",
"text": [
"Neuroimaging is recommended, with MRI preferred to CT.",
"Khuyến cáo chụp hình ảnh thần kinh, ưu tiên cộng hưởng từ hơn CLVT."
],
"ref": "15037681",
"quote": "neuroimaging is recommended with MRI preferred to CT (Level A)."
},
{
"kind": "next",
"text": [
"A brain malformation warrants a search for a genetic or metabolic cause.",
"Dị tật não cần tìm nguyên nhân di truyền hoặc chuyển hóa."
],
"ref": "15037681",
"quote": "Detection of a brain malformation in a child with CP warrants consideration of an underlying genetic or metabolic etiology."
},
{
"kind": "trap",
"text": [
"Infarction is common in hemiplegic cerebral palsy, so consider testing for clotting disorders.",
"Nhồi máu thường gặp trong bại não liệt nửa người, nên cân nhắc xét nghiệm rối loạn đông máu."
],
"ref": "15037681",
"quote": "Because the incidence of cerebral infarction is high in children with hemiplegic CP, diagnostic testing for coagulation disorders should be considered (Level B)."
},
{
"kind": "cut",
"text": [
"The MRI classification has five groups: maldevelopments, white matter injury, grey matter injury, miscellaneous and normal.",
"Phân loại cộng hưởng từ có năm nhóm: dị tật, tổn thương chất trắng, tổn thương chất xám, nhóm khác và bình thường."
],
"ref": "27325153",
"quote": "The MRI classification system (MRICS) consists of five main groups: maldevelopments, predominant white matter injury, predominant grey matter injury, miscellaneous, and normal findings."
},
{
"kind": "epi",
"text": [
"MRI was abnormal in 86%, most often periventricular white matter lesions.",
"Cộng hưởng từ bất thường ở 86%, hay gặp nhất là tổn thương chất trắng quanh não thất."
],
"ref": "17254004",
"quote": "Abnormal MRI was reported in 334 out of 388 (86%) patients and gave clues to pathogenesis in 83%."
},
{
"kind": "cut",
"text": [
"White matter lesions were far commoner in preterm than term-born children.",
"Tổn thương chất trắng gặp nhiều hơn hẳn ở trẻ sinh non so với trẻ đủ tháng."
],
"ref": "17254004",
"quote": "periventricular white matter lesions occurred significantly more often in preterm than in term-born children (90% vs 20%)."
},
{
"kind": "epi",
"text": [
"MRI was normal in 13.6% of children with cerebral palsy.",
"Cộng hưởng từ bình thường ở 13,6% trẻ bại não."
],
"ref": "32246856",
"quote": "MRI revealed no abnormalities in 13.6% of children with CP."
},
{
"kind": "ddx",
"text": [
"Leukodystrophy, mitochondrial or other metabolic disease, hereditary spastic paraplegia, dopa-responsive dystonia, spinal cord lesion.",
"Loạn dưỡng chất trắng, bệnh ty thể hoặc chuyển hóa khác, liệt cứng hai chân di truyền, loạn trương lực đáp ứng dopa, tổn thương tủy sống."
]
}
],
"see": []
},
{
"id": "scrotal-trauma",
"region": "trauma",
"urgent": 2,
"name": [
"Scrotal trauma",
"Chấn thương bìu"
],
"also": "vỡ tinh hoàn; tụ máu tinh hoàn; tụ máu màng tinh hoàn; chấn thương bìu; bao trắng tinh hoàn",
"fig": "testicular rupture ultrasound adolescent",
"variants": [
{
"id": "rupture",
"exam": "us-scrotum",
"name": [
"Testicular rupture",
"Vỡ tinh hoàn"
],
"set": {
"testis": [
"{Right|Left} testis: break in the tunica albuginea at the {upper pole|lower pole|anterior surface}, ill-defined contour, heterogeneous parenchyma extruding through the defect.",
"Tinh hoàn {phải|trái}: bao trắng bị gián đoạn ở {cực trên|cực dưới|mặt trước}, bờ không rõ, nhu mô không đồng nhất thoát ra qua chỗ rách."
],
"flow": [
"{Reduced|Absent} flow in the extruded and adjacent parenchyma; flow preserved in the rest.",
"Tưới máu {giảm|mất} ở phần nhu mô thoát ra và lân cận; phần còn lại còn tưới máu."
],
"fluid": [
"Haematocele with scrotal wall thickening.",
"Tụ máu màng tinh hoàn kèm dày thành bìu."
]
},
"drop": [],
"end": [
[
"{Right|Left} testicular rupture with haematocele. Urgent surgical exploration.",
"Vỡ tinh hoàn {phải|trái} kèm tụ máu màng tinh hoàn. Thám sát phẫu thuật khẩn."
]
]
},
{
"id": "haematoma",
"exam": "us-scrotum",
"name": [
"Intratesticular haematoma, tunica intact",
"Tụ máu trong tinh hoàn, bao trắng nguyên vẹn"
],
"set": {
"testis": [
"{Right|Left} testis: avascular heterogeneous area {size} mm, tunica albuginea intact, contour smooth.",
"Tinh hoàn {phải|trái}: vùng không đồng nhất không có mạch {size} mm, bao trắng nguyên vẹn, bờ đều."
],
"fluid": [
"{Small haematocele|No haematocele}; scrotal wall swollen.",
"{Tụ máu màng tinh hoàn lượng ít|Không tụ máu màng tinh hoàn}; thành bìu phù nề."
]
},
"drop": [],
"end": [
[
"Intratesticular haematoma without rupture. Repeat ultrasound to confirm resolution and exclude an underlying tumour.",
"Tụ máu trong tinh hoàn không vỡ. Siêu âm lại để xác nhận tiêu và loại trừ u bên dưới."
]
]
},
{
"id": "minor",
"exam": "us-scrotum",
"name": [
"Scrotal wall injury only",
"Chỉ tổn thương thành bìu"
],
"set": {
"fluid": [
"Scrotal wall thickened {d} mm{, with a small wall haematoma|}; no haematocele.",
"Thành bìu dày {d} mm{, kèm tụ máu nhỏ trong thành|}; không tụ máu màng tinh hoàn."
]
},
"drop": [],
"end": [
[
"Scrotal wall contusion; both testes intact with normal flow.",
"Đụng dập thành bìu; hai tinh hoàn nguyên vẹn, tưới máu bình thường."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A boy or adolescent after a kick, fall astride or sports injury to the scrotum, with pain and swelling; always consider torsion triggered by trauma.",
"Bé trai hoặc thiếu niên sau khi bị đá, ngã cưỡi ngựa hoặc chấn thương thể thao vùng bìu, đau và sưng; luôn nghĩ đến xoắn tinh hoàn khởi phát sau chấn thương."
]
},
{
"kind": "cut",
"text": [
"Rupture shows a break in the tunica albuginea, poorly defined margins, extruded heterogeneous parenchyma and reduced flow.",
"Vỡ tinh hoàn có bao trắng gián đoạn, bờ không rõ, nhu mô không đồng nhất thoát ra và giảm tưới máu."
],
"ref": "42348106",
"quote": "All patients demonstrated characteristic US findings suggestive of testicular rupture, including discontinuity of the tunica albuginea, poorly defined testicular margins, heterogeneous echotexture of the extruded testicular parenchyma, and decreased blood flow in the extruded area."
},
{
"kind": "epi",
"text": [
"Most injuries were one-sided and from blunt trauma.",
"Phần lớn tổn thương ở một bên và do chấn thương kín."
],
"ref": "40088254",
"quote": "91.7% of cases presented with unilateral testicular injury and 94.5% of cases resulted from blunt trauma"
},
{
"kind": "next",
"text": [
"Early exploration gives an excellent chance of saving the testis.",
"Thám sát sớm cho cơ hội cứu tinh hoàn rất tốt."
],
"ref": "40088254",
"quote": "Early exploration is warranted in the setting of high risk and provides an excellent chance of testicular salvage."
},
{
"kind": "next",
"text": [
"A ruptured testis can usually be saved if repaired within 72 hours.",
"Tinh hoàn vỡ thường cứu được nếu được sửa chữa trong vòng 72 giờ."
],
"ref": "21387107",
"quote": "Ruptured testis can be salvaged, with a high success rate, if surgical repair is performed within 72 h of testicular injury."
},
{
"kind": "cut",
"text": [
"Haematocele and increased echogenicity were consistent findings.",
"Tụ máu màng tinh hoàn và tăng hồi âm là các dấu hiệu luôn gặp."
],
"ref": "20728174",
"quote": "Ultrasound findings consistently revealed hematocele and increased echogenicity."
},
{
"kind": "trap",
"text": [
"Some testes atrophied on follow-up after rupture.",
"Một số tinh hoàn bị teo khi theo dõi sau vỡ."
],
"ref": "42348106",
"quote": "During follow-up (mean, 9 months), ipsilateral testicular atrophy developed in three patients, whereas one patient showed preserved testicular volume without abnormal US findings."
},
{
"kind": "ddx",
"text": [
"Torsion after trauma, epididymo-orchitis, torsion of the appendix testis, tumour that bled after minor trauma, inguinal hernia.",
"Xoắn tinh hoàn sau chấn thương, viêm mào tinh - tinh hoàn, xoắn phần phụ tinh hoàn, u chảy máu sau chấn thương nhẹ, thoát vị bẹn."
]
}
],
"see": []
},
{
"id": "orbital-fracture",
"region": "trauma",
"urgent": 2,
"name": [
"Orbital fractures in children",
"Gãy xương hốc mắt ở trẻ em"
],
"also": "gãy sàn hốc mắt; gãy kiểu cửa sập; kẹt cơ thẳng dưới; gãy hốc mắt mắt trắng; song thị; buồn nôn sau chấn thương mắt",
"fig": "pediatric orbital trapdoor fracture CT",
"variants": [
{
"id": "trapdoor",
"exam": "ct-brain",
"name": [
"Trapdoor fracture with entrapment",
"Gãy kiểu cửa sập kèm kẹt cơ"
],
"set": {
"technique": [
"Thin-section CT of the orbits with coronal and sagittal bone reformats, no contrast, low-dose protocol.",
"CLVT hốc mắt lát mỏng, tái tạo xương mặt cắt đứng ngang và dọc, không tiêm thuốc, quy trình liều thấp."
],
"bone": [
"{Right|Left} orbital floor: linear minimally displaced fracture with {the inferior rectus muscle trapped in it|orbital fat trapped in it}; little or no orbital emphysema; sinuses {clear|with a little blood}.",
"Sàn hốc mắt {phải|trái}: đường gãy di lệch ít với {cơ thẳng dưới bị kẹt trong đường gãy|mỡ hốc mắt bị kẹt trong đường gãy}; khí hốc mắt ít hoặc không có; xoang {thông thoáng|có ít máu}."
]
},
"drop": [],
"end": [
[
"{Right|Left} orbital floor trapdoor fracture with {inferior rectus|soft tissue} entrapment. Urgent ophthalmology and maxillofacial review.",
"Gãy sàn hốc mắt {phải|trái} kiểu cửa sập kèm kẹt {cơ thẳng dưới|mô mềm}. Hội chẩn khẩn mắt và hàm mặt."
]
]
},
{
"id": "blowout",
"exam": "ct-brain",
"name": [
"Blowout fracture without entrapment",
"Gãy vỡ hốc mắt không kẹt cơ"
],
"set": {
"technique": [
"Thin-section CT of the orbits with coronal and sagittal bone reformats, no contrast, low-dose protocol.",
"CLVT hốc mắt lát mỏng, tái tạo xương mặt cắt đứng ngang và dọc, không tiêm thuốc, quy trình liều thấp."
],
"bone": [
"Comminuted fracture of the {right|left} {orbital floor|medial wall}, displaced {d} mm into the {maxillary|ethmoid} sinus; inferior rectus rounded but free; orbital emphysema.",
"Gãy nhiều mảnh {sàn hốc mắt|thành trong hốc mắt} {phải|trái}, di lệch {d} mm vào xoang {hàm|sàng}; cơ thẳng dưới tròn nhưng không bị kẹt; khí hốc mắt."
]
},
"drop": [],
"end": [
[
"Blowout fracture of the {right|left} {orbital floor|medial wall} without entrapment.",
"Gãy vỡ {sàn hốc mắt|thành trong hốc mắt} {phải|trái} không kẹt cơ."
]
]
},
{
"id": "normal",
"exam": "ct-brain",
"name": [
"No fracture",
"Không gãy xương"
],
"set": {
"technique": [
"Thin-section CT of the orbits with coronal and sagittal bone reformats, no contrast, low-dose protocol.",
"CLVT hốc mắt lát mỏng, tái tạo xương mặt cắt đứng ngang và dọc, không tiêm thuốc, quy trình liều thấp."
],
"bone": [
"Orbital walls intact; extraocular muscles normal; {periorbital soft tissue swelling|no soft tissue swelling}.",
"Thành hốc mắt nguyên vẹn; cơ vận nhãn bình thường; {sưng nề mô mềm quanh hốc mắt|không sưng nề mô mềm}."
]
},
"drop": [],
"end": [
[
"No orbital fracture seen. A trapdoor fracture can be subtle; if eye movement is restricted with nausea, the clinical picture still decides.",
"Không thấy gãy xương hốc mắt. Gãy kiểu cửa sập có thể kín đáo; nếu hạn chế vận nhãn kèm buồn nôn, lâm sàng vẫn quyết định."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child after a blow to the eye with double vision, painful or restricted upward gaze, nausea, vomiting or a slow heart rate, often with a quiet-looking eye.",
"Trẻ sau va đập vùng mắt có song thị, đau hoặc hạn chế nhìn lên, buồn nôn, nôn hoặc nhịp tim chậm, thường mắt trông bình thường."
]
},
{
"kind": "epi",
"text": [
"Trapdoor fractures with trapped muscle or soft tissue are the commonest orbital fracture in children.",
"Gãy kiểu cửa sập kèm kẹt cơ hoặc mô mềm là gãy hốc mắt thường gặp nhất ở trẻ em."
],
"ref": "21596296",
"quote": "Inferior trapdoor fractures with muscle and soft tissue incarceration are the most common type of orbital fracture in children (27.8%-93%)."
},
{
"kind": "trap",
"text": [
"Few external signs of trauma can lead to misdiagnosis and delay.",
"Ít dấu hiệu chấn thương bên ngoài có thể dẫn đến chẩn đoán sai và chậm trễ."
],
"ref": "17891646",
"quote": "The paucity of external signs of trauma may lead to initial misdiagnosis and delay in treatment."
},
{
"kind": "next",
"text": [
"Every child who meets white-eyed blowout criteria needs dedicated orbital CT.",
"Mọi trẻ đáp ứng tiêu chuẩn gãy hốc mắt mắt trắng cần chụp CLVT hốc mắt chuyên biệt."
],
"ref": "17891646",
"quote": "All patients who meet WEBOF criteria should undergo dedicated orbital CT as part of the ED evaluation."
},
{
"kind": "cut",
"text": [
"The inferior rectus was trapped in 69% of children with severe restriction.",
"Cơ thẳng dưới bị kẹt ở 69% trẻ hạn chế vận nhãn nặng."
],
"ref": "11013191",
"quote": "The inferior rectus muscle was entrapped in the orbital floor fracture in 69% (18 of 26) of patients with a severe limitation of ocular ductions."
},
{
"kind": "next",
"text": [
"Surgery should be considered within 48 hours of diagnosis.",
"Nên cân nhắc phẫu thuật trong vòng 48 giờ sau chẩn đoán."
],
"ref": "21596296",
"quote": "It is recommended that surgery be considered within 48 hours of diagnosis."
},
{
"kind": "cut",
"text": [
"CT shows the inferior rectus close to the floor with little fat to protect it.",
"CLVT cho thấy cơ thẳng dưới nằm sát sàn hốc mắt, ít mỡ bảo vệ."
],
"ref": "22459795",
"quote": "CT-based assessment demonstrated the vulnerability of the inferior rectus muscle with close proximity to the orbital floor and lack of periorbital fat for protection."
},
{
"kind": "ddx",
"text": [
"Orbital haematoma or muscle contusion without fracture, cranial nerve palsy, globe injury, orbital cellulitis.",
"Tụ máu hốc mắt hoặc đụng dập cơ không gãy xương, liệt dây thần kinh sọ, tổn thương nhãn cầu, viêm mô tế bào hốc mắt."
]
}
],
"see": []
},
{
"id": "cholesteatoma",
"region": "head",
"urgent": 1,
"name": [
"Cholesteatoma in children",
"Cholesteatoma ở trẻ em"
],
"also": "cholesteatoma; cholesteatoma bẩm sinh; cholesteatoma tồn lưu; khuếch tán không EPI; viêm tai giữa mạn; ăn mòn xương con",
"fig": "pediatric cholesteatoma non-EPI diffusion MRI CT",
"variants": [
{
"id": "ct",
"exam": "ct-temporal",
"name": [
"CT before surgery",
"CLVT trước phẫu thuật"
],
"set": {
"middle": [
"{Right|Left} middle ear: soft tissue mass in the {epitympanum (Prussak space)|mesotympanum behind an intact drum}, eroding the {scutum and ossicles|ossicles}; {tegmen intact|tegmen eroded}; {lateral semicircular canal intact|lateral semicircular canal eroded (fistula)}.",
"Tai giữa {phải|trái}: khối mô mềm ở {thượng nhĩ (khoang Prussak)|trung nhĩ sau màng nhĩ nguyên vẹn}, ăn mòn {tường thượng nhĩ và xương con|xương con}; {trần nhĩ nguyên vẹn|trần nhĩ bị ăn mòn}; {ống bán khuyên ngoài nguyên vẹn|ống bán khuyên ngoài bị ăn mòn (rò)}."
]
},
"drop": [],
"end": [
[
"{Acquired cholesteatoma of the epitympanum|Congenital cholesteatoma behind an intact drum} on the {right|left}{|, with tegmen erosion}{|, with a labyrinthine fistula}.",
"{Cholesteatoma mắc phải ở thượng nhĩ|Cholesteatoma bẩm sinh sau màng nhĩ nguyên vẹn} bên {phải|trái}{|, kèm ăn mòn trần nhĩ}{|, kèm rò mê đạo}."
]
]
},
{
"id": "dwi",
"exam": "mr-iac",
"name": [
"Non-EPI diffusion MRI after surgery",
"Cộng hưởng từ khuếch tán không EPI sau phẫu thuật"
],
"set": {
"technique": [
"Non-echo-planar diffusion-weighted imaging and T1 of the temporal bones, without contrast.",
"Chuỗi khuếch tán không EPI và T1 xương thái dương, không tiêm thuốc."
],
"cochlea": [
"{Focus of restricted diffusion {size} mm in the {right|left} {mastoid cavity|middle ear}, low on T1|No focus of restricted diffusion in either middle ear or mastoid}.",
"{Ổ hạn chế khuếch tán {size} mm ở {hốc chũm|tai giữa} {phải|trái}, giảm tín hiệu T1|Không có ổ hạn chế khuếch tán ở tai giữa hay xương chũm hai bên}."
]
},
"drop": [],
"end": [
[
"{Residual or recurrent cholesteatoma, {size} mm|No sign of residual cholesteatoma; lesions under 3 mm can be missed}.",
"{Cholesteatoma tồn lưu hoặc tái phát, {size} mm|Không có dấu hiệu cholesteatoma tồn lưu; tổn thương dưới 3 mm có thể bị bỏ sót}."
]
]
},
{
"id": "complication",
"exam": "ct-temporal",
"name": [
"Complication",
"Biến chứng"
],
"set": {
"middle": [
"{Right|Left} middle ear and mastoid opacified with {erosion of the facial nerve canal|tegmen defect with brain herniation|sigmoid sinus plate erosion}.",
"Tai giữa và xương chũm {phải|trái} mờ, kèm {ăn mòn ống thần kinh mặt|khuyết trần nhĩ kèm thoát vị não|ăn mòn vách xoang sigma}."
]
},
"drop": [],
"end": [
[
"Cholesteatoma with {facial canal erosion|tegmen defect and brain herniation|sigmoid plate erosion}. MRI with contrast for intracranial complications.",
"Cholesteatoma kèm {ăn mòn ống thần kinh mặt|khuyết trần nhĩ và thoát vị não|ăn mòn vách xoang sigma}. Chụp cộng hưởng từ có tiêm thuốc tìm biến chứng nội sọ."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with chronic smelly ear discharge, hearing loss, a retraction pocket, or a white mass behind an intact eardrum; or follow-up after cholesteatoma surgery.",
"Trẻ chảy mủ tai hôi kéo dài, giảm thính lực, túi co kéo màng nhĩ, hoặc khối trắng sau màng nhĩ nguyên vẹn; hoặc theo dõi sau mổ cholesteatoma."
]
},
{
"kind": "epi",
"text": [
"Children have acquired cholesteatoma, like adults, and congenital cholesteatoma.",
"Trẻ em có cholesteatoma mắc phải, giống người lớn, và cholesteatoma bẩm sinh."
],
"ref": "20860924",
"quote": "In children, there are two forms: acquired cholesteatoma, resembling the adult form, and congenital cholesteatoma."
},
{
"kind": "trap",
"text": [
"Childhood cholesteatoma is more aggressive than the adult form.",
"Cholesteatoma ở trẻ em tiến triển mạnh hơn ở người lớn."
],
"ref": "20860924",
"quote": "Clinical and histological evidence points to greater aggressiveness in childhood forms, although this difference cannot, at present, be precisely explained."
},
{
"kind": "next",
"text": [
"CT and MRI are indispensable before surgery and in follow-up.",
"CLVT và cộng hưởng từ không thể thiếu trước phẫu thuật và khi theo dõi."
],
"ref": "20860924",
"quote": "Diagnosis is clinical, but CT and MR imaging is indispensable for preoperative assessment and postoperative follow-up."
},
{
"kind": "cut",
"text": [
"Non-EPI diffusion MRI was 89.4% sensitive and 92.9% specific in children.",
"Cộng hưởng từ khuếch tán không EPI có độ nhạy 89,4% và độ đặc hiệu 92,9% ở trẻ em."
],
"ref": "30599286",
"quote": "Pooled sensitivity and specificity of non-echo planar imaging (non-EPI) DW-MRI were 89.4% (95%CI 51.9%-98.5%) and 92.9% (95%CI 81.4%-97.5%) respectively."
},
{
"kind": "trap",
"text": [
"Diffusion MRI is limited for lesions under 3 mm.",
"Cộng hưởng từ khuếch tán hạn chế với tổn thương dưới 3 mm."
],
"ref": "30599286",
"quote": "DW-MRI appears limited in its ability to detect lesions less than 3 mm in size."
},
{
"kind": "trap",
"text": [
"Children under 12 and canal wall up surgery carried a risk of false-negative MRI.",
"Trẻ dưới 12 tuổi và phẫu thuật giữ thành ống tai có nguy cơ cộng hưởng từ âm tính giả."
],
"ref": "39269619",
"quote": "Patients undergoing canal wall up surgery, as well as patients < 12 yrs, were at risk for false negative MRI-DWI."
},
{
"kind": "next",
"text": [
"Scanning at about 3 years after surgery gave more true positives.",
"Chụp khoảng 3 năm sau mổ cho nhiều kết quả dương tính thật hơn."
],
"ref": "39269619",
"quote": "Scanning after approximately 3 yrs yielded a significantly higher rate of true positive MRI-DWI, while sensitivity surpassed 80%."
},
{
"kind": "ddx",
"text": [
"Granulation tissue or scar, cholesterol granuloma, chronic otitis media with effusion, facial nerve schwannoma, Langerhans cell histiocytosis.",
"Mô hạt hoặc sẹo, u hạt cholesterol, viêm tai giữa mạn có dịch, u bao thần kinh mặt, bệnh mô bào Langerhans."
]
}
],
"see": []
},
{
"id": "nasal-mass",
"region": "head",
"urgent": 1,
"name": [
"Congenital midline nasal masses",
"Khối đường giữa mũi bẩm sinh"
],
"also": "nang bì mũi; xoang bì mũi; u thần kinh đệm mũi; thoát vị não - màng não trán mũi; lỗ tịt; mào gà",
"fig": "nasal dermoid sinus cyst MRI children intracranial extension",
"variants": [
{
"id": "dermoid",
"exam": "mr-brain",
"name": [
"Nasal dermoid sinus cyst",
"Nang và xoang bì mũi"
],
"set": {
"technique": [
"Thin sagittal T1, T2 and diffusion of the nose and anterior skull base, with brain sequences.",
"Chuỗi T1, T2 và khuếch tán lát mỏng mặt cắt dọc vùng mũi và nền sọ trước, kèm các chuỗi não."
],
"cortex": [
"Midline {cyst {size} mm with restricted diffusion at the nasal bridge|tract from a skin pit on the nasal dorsum} that {stays outside the skull|reaches the foramen caecum, which is widened, with a bifid crista galli|extends through the foramen caecum to a cyst in front of the crista galli}. Brain parenchyma otherwise normal.",
"{Nang {size} mm hạn chế khuếch tán ở sống mũi|Đường xoang từ lỗ da ở sống mũi} đường giữa {nằm ngoài sọ|đến lỗ tịt, lỗ tịt rộng, mào gà chẻ đôi|qua lỗ tịt đến nang phía trước mào gà}. Phần còn lại của nhu mô não bình thường."
]
},
"drop": [],
"end": [
[
"Nasal dermoid {without intracranial extension|reaching the skull base, intracranial extension possible|with intracranial extension}. For surgical planning.",
"Nang bì mũi {không lan vào sọ|đến nền sọ, có thể lan vào sọ|có lan vào sọ}. Phục vụ lập kế hoạch phẫu thuật."
]
]
},
{
"id": "glioma",
"exam": "mr-brain",
"name": [
"Nasal glioma (heterotopia)",
"U thần kinh đệm mũi (lạc chỗ)"
],
"set": {
"technique": [
"Thin sagittal and coronal T1 and T2 of the nose and anterior skull base, before and after contrast.",
"Chuỗi T1 và T2 lát mỏng mặt cắt dọc và đứng ngang vùng mũi và nền sọ trước, trước và sau tiêm thuốc."
],
"cortex": [
"Solid {extranasal|intranasal} mass {size} mm with signal like grey matter, {not connected to the brain|joined by a thin stalk to the skull base}; no CSF in the mass. Brain parenchyma otherwise normal.",
"Khối đặc {ngoài mũi|trong mũi} {size} mm, tín hiệu giống chất xám, {không thông với não|nối với nền sọ bằng cuống mảnh}; không có dịch não tủy trong khối. Phần còn lại của nhu mô não bình thường."
]
},
"drop": [],
"end": [
[
"Nasal glioma{|, with a stalk to the skull base}.",
"U thần kinh đệm mũi{|, có cuống nối nền sọ}."
]
]
},
{
"id": "cephalocele",
"exam": "mr-brain",
"name": [
"Frontonasal cephalocele",
"Thoát vị não - màng não trán mũi"
],
"set": {
"technique": [
"Thin sagittal and coronal T1 and T2 of the nose and anterior skull base, with brain sequences.",
"Chuỗi T1 và T2 lát mỏng mặt cắt dọc và đứng ngang vùng mũi và nền sọ trước, kèm các chuỗi não."
],
"cortex": [
"Herniation of {meninges and CSF|brain and meninges} through a {frontonasal|nasoethmoidal} skull defect {d} mm, continuous with the subarachnoid space. Brain parenchyma otherwise normal.",
"{Màng não và dịch não tủy|Não và màng não} thoát vị qua khuyết xương {trán - mũi|mũi - sàng} {d} mm, thông với khoang dưới nhện. Phần còn lại của nhu mô não bình thường."
]
},
"drop": [],
"end": [
[
"Frontonasal {meningocele|encephalocele}. Do not biopsy; neurosurgical review.",
"{Thoát vị màng não|Thoát vị não - màng não} trán mũi. Không sinh thiết; hội chẩn phẫu thuật thần kinh."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with a lump, pit or hair on the nasal bridge, a broad nasal root, nasal obstruction, or recurrent meningitis.",
"Trẻ có khối, lỗ hoặc lông ở sống mũi, gốc mũi rộng, tắc mũi, hoặc viêm màng não tái phát."
]
},
{
"kind": "epi",
"text": [
"The three main anomalies are nasal dermal sinus, anterior cephalocele and nasal glioma.",
"Ba dị tật chính là xoang bì mũi, thoát vị não trước và u thần kinh đệm mũi."
],
"ref": "16532348",
"quote": "Aberrant embryogenesis leads to three main types of anomalies: nasal dermal sinus, anterior cephalocele, and nasal glioma."
},
{
"kind": "trap",
"text": [
"Missing the intracranial part of a dermal sinus can lead to fatal meningitis.",
"Bỏ sót phần nội sọ của xoang bì có thể dẫn đến viêm màng não tử vong."
],
"ref": "16532348",
"quote": "In the case of the nasal dermal sinus, failure to appreciate the intracranial components of the malformation can lead to fatal meningitis."
},
{
"kind": "next",
"text": [
"MRI is the modality of choice for the frontonasal region in children.",
"Cộng hưởng từ là phương pháp chọn lựa cho vùng trán mũi ở trẻ em."
],
"ref": "16532348",
"quote": "MR imaging is the modality of choice for assessing the pediatric frontonasal region."
},
{
"kind": "cut",
"text": [
"Indirect signs of intracranial extension are a bifid crista galli, a wide foramen caecum and a cribriform defect.",
"Dấu hiệu gián tiếp của lan vào sọ là mào gà chẻ đôi, lỗ tịt rộng và khuyết mảnh sàng."
],
"ref": "12904880",
"quote": "indirect (bifid or deformed crista galli, widened foramen caecum, defect of the cribriform plate) and direct (identification of intracranially located lesion components or signal alterations) imaging signs of intracranial extension"
},
{
"kind": "epi",
"text": [
"Intracranial extension needing craniotomy was found in 8.5%.",
"Lan vào sọ cần mở sọ gặp ở 8,5%."
],
"ref": "37776254",
"quote": "Intraoperatively, intracranial extension requiring craniotomy was seen in 11 patients (8.5%)."
},
{
"kind": "next",
"text": [
"A single imaging test is usually enough before surgery.",
"Một phương pháp hình ảnh thường đủ trước phẫu thuật."
],
"ref": "37776254",
"quote": "Single-modality imaging is recommended preoperatively in the absence of other clinical indications."
},
{
"kind": "ddx",
"text": [
"Haemangioma, epidermoid or sebaceous cyst, lacrimal sac mucocele (dacryocystocele), frontoethmoidal mucocele, rhabdomyosarcoma.",
"U máu, nang thượng bì hoặc nang bã, nang túi lệ, nang nhầy trán - sàng, sarcoma cơ vân."
]
}
],
"see": []
},
{
"id": "lung-metastases",
"region": "tumour",
"urgent": 1,
"name": [
"Lung nodules in children with solid tumours",
"Nốt phổi ở trẻ có u đặc"
],
"also": "di căn phổi; nốt phổi không xác định; u Wilms; sarcoma xương; sarcoma Ewing; CLVT ngực đánh giá giai đoạn",
"fig": "pulmonary nodules pediatric solid tumors CT metastases",
"variants": [
{
"id": "mets",
"exam": "ct-chest",
"name": [
"Probable metastases",
"Nhiều khả năng di căn"
],
"set": {
"lungs": [
"{n} round, well-defined nodules in both lungs, the largest {size} mm in the {right|left} {lower|upper} lobe{, some calcified|}.",
"{n} nốt tròn, bờ rõ ở hai phổi, lớn nhất {size} mm ở thùy {dưới|trên} phổi {phải|trái}{, một số vôi hóa|}."
]
},
"drop": [],
"end": [
[
"Multiple pulmonary nodules, most likely metastases{, calcified as in osteosarcoma|}.",
"Nhiều nốt phổi, nhiều khả năng di căn{, có vôi hóa như trong sarcoma xương|}."
]
]
},
{
"id": "indeterminate",
"exam": "ct-chest",
"name": [
"Indeterminate nodules",
"Nốt không xác định"
],
"set": {
"lungs": [
"{One|A few} nodule(s) under 5 mm, the largest {size} mm in the {right|left} lung, {subpleural|perifissural|intraparenchymal}; no calcification.",
"{Một|Vài} nốt dưới 5 mm, lớn nhất {size} mm ở phổi {phải|trái}, {dưới màng phổi|cạnh rãnh liên thùy|trong nhu mô}; không vôi hóa."
]
},
"drop": [],
"end": [
[
"Indeterminate pulmonary nodule(s). Compare on follow-up CT; growth suggests metastasis.",
"Nốt phổi không xác định. So sánh trên CLVT theo dõi; tăng kích thước gợi ý di căn."
]
]
},
{
"id": "none",
"exam": "ct-chest",
"name": [
"No nodules",
"Không có nốt"
],
"set": {
"lungs": [
"No pulmonary nodule; lungs clear{; dependent atelectasis only|}.",
"Không có nốt phổi; phổi sạch{; chỉ có xẹp phổi vùng thấp|}."
]
},
"drop": [],
"end": [
[
"No pulmonary metastasis.",
"Không có di căn phổi."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Staging or follow-up CT of the chest in a child with Wilms tumour, osteosarcoma, Ewing sarcoma, rhabdomyosarcoma or hepatoblastoma.",
"CLVT ngực đánh giá giai đoạn hoặc theo dõi ở trẻ bị u Wilms, sarcoma xương, sarcoma Ewing, sarcoma cơ vân hoặc u nguyên bào gan."
]
},
{
"kind": "trap",
"text": [
"Unlike in adults, sharply defined nodules were more often malignant and size did not predict malignancy.",
"Khác người lớn, nốt bờ sắc gọn thường ác tính hơn và kích thước không dự báo ác tính."
],
"ref": "16641356",
"quote": "In contrast to findings in adults, sharply defined nodules in younger individuals were more likely to be malignant (P = .03) and nodule size was not associated with malignancy"
},
{
"kind": "epi",
"text": [
"Many children had only benign nodules at biopsy.",
"Nhiều trẻ chỉ có nốt lành tính khi sinh thiết."
],
"ref": "16641356",
"quote": "Four (10%) patients had both benign and malignant nodules; 17 (42%) had only benign nodules."
},
{
"kind": "cut",
"text": [
"In osteosarcoma, nodules of 5 mm or more and calcification raise the chance of malignancy.",
"Trong sarcoma xương, nốt từ 5 mm trở lên và có vôi hóa làm tăng khả năng ác tính."
],
"ref": "21496545",
"quote": "On chest CT, nodule size 5 mm or greater and the presence of calcifications are associated with an increased probability of malignant nodule histology in pediatric patients with osteosarcoma."
},
{
"kind": "trap",
"text": [
"Most benign nodules were read as indeterminate.",
"Phần lớn nốt lành tính được đọc là không xác định."
],
"ref": "21496545",
"quote": "Most of the benign lesions were classified as indeterminate by the readers (54%-65%)."
},
{
"kind": "epi",
"text": [
"Indeterminate nodules were seen in 8.7% of children with Ewing sarcoma.",
"Nốt không xác định gặp ở 8,7% trẻ bị sarcoma Ewing."
],
"ref": "33717939",
"quote": "Following radiologic re-review, IPN were found in 8.7% of patients."
},
{
"kind": "next",
"text": [
"Lung metastases developed in 40% of children with indeterminate nodules, so follow them up.",
"Di căn phổi xuất hiện ở 40% trẻ có nốt không xác định, nên cần theo dõi."
],
"ref": "33717939",
"quote": "Lung metastases developed in 40% of IPN patients at a median 9.6 months."
},
{
"kind": "ddx",
"text": [
"Intrapulmonary lymph node, granuloma, fungal infection in neutropenia, atelectasis, septic emboli from a central line.",
"Hạch trong phổi, u hạt, nhiễm nấm khi giảm bạch cầu, xẹp phổi, thuyên tắc nhiễm khuẩn từ catheter trung tâm."
]
}
],
"see": []
},
{
"id": "ptld",
"region": "tumour",
"urgent": 2,
"name": [
"Post-transplant lymphoproliferative disorder",
"Bệnh tăng sinh lympho sau ghép"
],
"also": "bệnh tăng sinh lympho sau ghép; PTLD; virus Epstein-Barr; lymphoma sau ghép; ghép gan; ghép tủy",
"fig": "post-transplant lymphoproliferative disorder children imaging",
"variants": [
{
"id": "abdomen",
"exam": "ct-abdomen",
"name": [
"Abdominal disease",
"Bệnh ở ổ bụng"
],
"set": {
"bowel": [
"{Circumferential bowel wall thickening of the {ileum|jejunum|colon} over {len} mm, without obstruction|Bowel normal}. Appendix normal.",
"{Dày thành ruột toàn chu vi ở {hồi tràng|hỗn tràng|đại tràng} trên đoạn {len} mm, không tắc|Ruột bình thường}. Ruột thừa bình thường."
],
"vessels": [
"{Enlarged mesenteric and retroperitoneal nodes, largest {size} mm|No enlarged node}. Aorta and inferior vena cava patent.",
"{Hạch mạc treo và sau phúc mạc to, lớn nhất {size} mm|Không có hạch to}. Động mạch chủ và tĩnh mạch chủ dưới thông."
],
"liver": [
"{Low-density masses in the liver, largest {size2} mm, {one at the transplant hilum|scattered}|Liver normal}. Gallbladder and bile ducts normal.",
"{Các khối giảm tỉ trọng ở gan, lớn nhất {size2} mm, {một khối ở rốn gan ghép|rải rác}|Gan bình thường}. Túi mật và đường mật bình thường."
]
},
"drop": [],
"end": [
[
"Findings suspicious for post-transplant lymphoproliferative disorder in the abdomen. Biopsy the most accessible lesion.",
"Hình ảnh nghi bệnh tăng sinh lympho sau ghép ở ổ bụng. Sinh thiết tổn thương dễ tiếp cận nhất."
]
]
},
{
"id": "chest",
"exam": "ct-chest",
"name": [
"Chest disease",
"Bệnh ở lồng ngực"
],
"set": {
"lungs": [
"{Multiple well-defined pulmonary nodules, largest {size} mm|Lungs clear}.",
"{Nhiều nốt phổi bờ rõ, lớn nhất {size} mm|Phổi sạch}."
],
"mediastinum": [
"{Enlarged mediastinal and hilar nodes, largest {size2} mm|No enlarged node}.",
"{Hạch trung thất và rốn phổi to, lớn nhất {size2} mm|Không có hạch to}."
]
},
"drop": [],
"end": [
[
"{Pulmonary nodules|No pulmonary nodule}{ and mediastinal nodes|} suspicious for post-transplant lymphoproliferative disorder.",
"{Nốt phổi|Không có nốt phổi}{ và hạch trung thất|} nghi bệnh tăng sinh lympho sau ghép."
]
]
},
{
"id": "response",
"exam": "ct-abdomen",
"name": [
"Response to treatment",
"Đáp ứng điều trị"
],
"set": {
"vessels": [
"Nodes and masses {smaller, largest now {size} mm|resolved|larger} compared with {date}. Aorta and inferior vena cava patent.",
"Hạch và khối {nhỏ lại, lớn nhất nay {size} mm|đã hết|to ra} so với ngày {date}. Động mạch chủ và tĩnh mạch chủ dưới thông."
]
},
"drop": [],
"end": [
[
"{Partial response|Complete response|Progression} of post-transplant lymphoproliferative disorder.",
"Bệnh tăng sinh lympho sau ghép {đáp ứng một phần|đáp ứng hoàn toàn|tiến triển}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child after organ or stem cell transplant with fever, weight loss, lymph nodes, tonsil enlargement, diarrhoea or rising Epstein-Barr virus load.",
"Trẻ sau ghép tạng hoặc ghép tế bào gốc có sốt, sụt cân, hạch to, amidan to, tiêu chảy hoặc tải lượng virus Epstein-Barr tăng."
]
},
{
"kind": "epi",
"text": [
"PTLD followed 14% of liver and 3% of stem cell transplants.",
"Bệnh tăng sinh lympho sau ghép gặp ở 14% ghép gan và 3% ghép tế bào gốc."
],
"ref": "20829531",
"quote": "The overall frequency of PTLD was 3% (17 of 552 patients) after hematopoietic cell transplantation (12% [nine of 75 patients] after umbilical cord blood transplantation) and 14% (27 of 194 patients) after liver transplantation."
},
{
"kind": "cut",
"text": [
"The abdomen was the commonest site in both groups.",
"Ổ bụng là vị trí thường gặp nhất ở cả hai nhóm."
],
"ref": "20829531",
"quote": "The abdomen was the most common site of involvement in both groups."
},
{
"kind": "cut",
"text": [
"Chest disease is commonest after lung transplant and abdominal disease after kidney transplant.",
"Bệnh ở ngực thường gặp nhất sau ghép phổi và ở bụng sau ghép thận."
],
"ref": "16247159",
"quote": "However, PTLD in the thorax is most common after lung transplantation, and PTLD in the abdomen most commonly follows kidney transplantation."
},
{
"kind": "epi",
"text": [
"EBV-associated PTLD is the commonest malignancy in children after transplant.",
"Bệnh tăng sinh lympho sau ghép liên quan EBV là ung thư thường gặp nhất ở trẻ sau ghép."
],
"ref": "38682750",
"quote": "Epstein-Barr virus (EBV)-associated post-transplant lymphoproliferative disorders (PTLD) is the most common malignancy in children after transplant; however, difficulties for early detection may worsen the prognosis."
},
{
"kind": "trap",
"text": [
"Recipient EBV seronegativity and strong immunosuppression are key risk factors.",
"Người nhận chưa có kháng thể EBV và ức chế miễn dịch mạnh là yếu tố nguy cơ chính."
],
"ref": "27189056",
"quote": "Recipient EBV seronegativity and the intensity of immunosuppression are among key risk factors."
},
{
"kind": "next",
"text": [
"Diagnosis needs histology; imaging supports it.",
"Chẩn đoán cần mô bệnh học; chẩn đoán hình ảnh hỗ trợ."
],
"ref": "27189056",
"quote": "Diagnosis requires histopathology, although imaging techniques can provide additional supportive evidence."
},
{
"kind": "ddx",
"text": [
"Infection (abscess, fungal, mycobacterial), rejection, adenovirus or CMV enteritis, recurrence of the original tumour.",
"Nhiễm trùng (áp xe, nấm, lao), thải ghép, viêm ruột do adenovirus hoặc CMV, tái phát u ban đầu."
]
}
],
"see": []
},
{
"id": "aortopathy",
"region": "heart",
"urgent": 1,
"name": [
"Aortic root dilatation in Marfan and related syndromes",
"Giãn gốc động mạch chủ trong hội chứng Marfan và các bệnh liên quan"
],
"also": "hội chứng Marfan; hội chứng Loeys-Dietz; giãn gốc động mạch chủ; xoang Valsalva; động mạch ngoằn ngoèo; Z-score gốc động mạch chủ",
"fig": "Marfan Loeys-Dietz aortic root children echocardiography",
"variants": [
{
"id": "echo",
"exam": "echo",
"name": [
"Echocardiography",
"Siêu âm tim"
],
"set": {
"outflow": [
"Aortic root at the sinuses of Valsalva {d} mm (Z-score {z}), {dilated with loss of the sinotubular junction|within normal limits}; ascending aorta {d2} mm.",
"Gốc động mạch chủ tại xoang Valsalva {d} mm (Z-score {z}), {giãn, mất eo xoang - ống|trong giới hạn bình thường}; động mạch chủ lên {d2} mm."
],
"valves": [
"{Mitral valve prolapse with {mild|moderate} regurgitation|Mitral valve normal}; aortic valve {competent|with {mild|moderate} regurgitation}.",
"{Sa van hai lá kèm hở {nhẹ|vừa}|Van hai lá bình thường}; van động mạch chủ {kín|hở {nhẹ|vừa}}."
]
},
"drop": [],
"end": [
[
"Aortic root {dilated, Z-score {z}|of normal size}{, with mitral valve prolapse|}. Yearly surveillance, sooner if growing.",
"Gốc động mạch chủ {giãn, Z-score {z}|kích thước bình thường}{, kèm sa van hai lá|}. Theo dõi hằng năm, sớm hơn nếu tăng kích thước."
]
]
},
{
"id": "mra",
"exam": "mr-heart",
"name": [
"MR angiography from head to pelvis",
"Chụp mạch cộng hưởng từ từ đầu đến chậu"
],
"set": {
"technique": [
"Cine SSFP and contrast-enhanced MR angiography from the head to the pelvis.",
"Cine SSFP và chụp mạch cộng hưởng từ có tiêm thuốc từ đầu đến chậu."
],
"aorta": [
"Aortic root {d} mm (Z-score {z}); {marked tortuosity of the {neck|head and neck} arteries|no arterial tortuosity}; {no aneurysm beyond the root|aneurysm of the {level}}.",
"Gốc động mạch chủ {d} mm (Z-score {z}); {động mạch {cổ|đầu và cổ} ngoằn ngoèo rõ|không có động mạch ngoằn ngoèo}; {không có phình ngoài gốc|phình mạch ở {level}}."
]
},
"drop": [],
"end": [
[
"Aortic root dilatation{ with arterial tortuosity, which suggests Loeys-Dietz syndrome|}{|; aneurysm of the {level}}. Genetic testing and whole-arterial surveillance.",
"Giãn gốc động mạch chủ{ kèm động mạch ngoằn ngoèo, gợi ý hội chứng Loeys-Dietz|}{|; phình ở {level}}. Xét nghiệm gen và theo dõi toàn bộ hệ động mạch."
]
]
},
{
"id": "post",
"exam": "mr-heart",
"name": [
"After root replacement",
"Sau thay gốc động mạch chủ"
],
"set": {
"aorta": [
"{Valve-sparing|Composite} aortic root replacement; graft {without|with} narrowing or leak; distal aorta {d} mm, {unchanged|enlarging} compared with {date}.",
"Thay gốc động mạch chủ {bảo tồn van|kèm van nhân tạo}; mảnh ghép {không|có} hẹp hoặc rò; động mạch chủ xa {d} mm, {không đổi|đang to ra} so với ngày {date}."
]
},
"drop": [],
"end": [
[
"Satisfactory aortic root replacement{|; distal aorta enlarging}.",
"Thay gốc động mạch chủ đạt yêu cầu{|; động mạch chủ xa đang to ra}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A tall child with long limbs, lens dislocation, chest wall deformity or a family history of Marfan syndrome or aortic dissection; wide-set eyes, bifid uvula or club feet in Loeys-Dietz syndrome.",
"Trẻ cao, chi dài, lệch thể thủy tinh, dị dạng thành ngực hoặc gia đình có hội chứng Marfan hay bóc tách động mạch chủ; hai mắt xa nhau, lưỡi gà chẻ đôi hoặc bàn chân khoèo trong hội chứng Loeys-Dietz."
]
},
{
"kind": "next",
"text": [
"Express the root diameter as a Z-score, because it depends on age, sex and body size.",
"Ghi đường kính gốc dưới dạng Z-score, vì phụ thuộc tuổi, giới và kích thước cơ thể."
],
"ref": "32006082",
"quote": "Therefore, the aortic root diameter needs to be determined and expressed as a z-score."
},
{
"kind": "epi",
"text": [
"Aortic dilatation is central to heritable aortopathy, and dissection is a leading cause of death.",
"Giãn động mạch chủ là đặc điểm chính của bệnh động mạch chủ di truyền, và bóc tách là nguyên nhân tử vong hàng đầu."
],
"ref": "38372858",
"quote": "Aortic dilation is a key feature in heritable aortopathies, and dissection is a leading cause of morbidity and mortality."
},
{
"kind": "next",
"text": [
"Consider heritable aortopathy when a child has a dilated root or a family history of aortic disease.",
"Cần nghĩ đến bệnh động mạch chủ di truyền khi trẻ có giãn gốc hoặc gia đình có bệnh động mạch chủ."
],
"ref": "38372858",
"quote": "Diagnosis of heritable aortopathies should be considered with identification of aortic root dilation, particularly in children and young adults, or when there is a family history of aortic disease."
},
{
"kind": "cut",
"text": [
"Loeys-Dietz syndrome is an aggressive disorder with root aneurysm and arterial tortuosity.",
"Hội chứng Loeys-Dietz là bệnh tiến triển nhanh với phình gốc động mạch chủ và động mạch ngoằn ngoèo."
],
"ref": "21801912",
"quote": "Loeys-Dietz syndrome (LDS) is a recently recognized aggressive aortic disorder characterized by root aneurysm, arterial tortuosity, hypertelorism, and bifid uvula or cleft palate."
},
{
"kind": "cut",
"text": [
"Intracranial and neck artery tortuosity was seen in most children with Loeys-Dietz syndrome.",
"Động mạch nội sọ và vùng cổ ngoằn ngoèo gặp ở phần lớn trẻ bị hội chứng Loeys-Dietz."
],
"ref": "31862516",
"quote": "Intracranial and cervical vascular tortuosity were seen in 79.5% and 64.1%, respectively."
},
{
"kind": "trap",
"text": [
"Tortuosity did not progress much over time.",
"Động mạch ngoằn ngoèo không tiến triển nhiều theo thời gian."
],
"ref": "31862516",
"quote": "Arterial tortuosity was most prevalent, though it did not progress significantly over time."
},
{
"kind": "ddx",
"text": [
"Bicuspid aortic valve aortopathy, Turner syndrome, vascular Ehlers-Danlos syndrome, homocystinuria, normal variation in tall children.",
"Bệnh động mạch chủ do van hai lá van, hội chứng Turner, hội chứng Ehlers-Danlos thể mạch máu, homocystin niệu, biến thể bình thường ở trẻ cao."
]
}
],
"see": []
},
{
"id": "coronary-anomaly",
"region": "heart",
"urgent": 2,
"name": [
"Anomalous coronary arteries",
"Bất thường động mạch vành"
],
"also": "động mạch vành trái xuất phát từ động mạch phổi; ALCAPA; động mạch vành xuất phát bất thường từ động mạch chủ; đường đi giữa hai động mạch; đoạn trong thành; đột tử",
"fig": "ALCAPA anomalous aortic origin coronary artery children",
"variants": [
{
"id": "alcapa",
"exam": "echo",
"name": [
"ALCAPA",
"Động mạch vành trái xuất phát từ động mạch phổi (ALCAPA)"
],
"set": {
"coronary": [
"Left coronary artery arising from the pulmonary trunk with reversed (retrograde) flow into it; right coronary artery dilated, {rca} mm; {abundant|few} septal collaterals.",
"Động mạch vành trái xuất phát từ thân động mạch phổi, dòng chảy ngược vào thân động mạch phổi; động mạch vành phải giãn, {rca} mm; tuần hoàn bàng hệ vách {nhiều|ít}."
],
"function": [
"Left ventricle dilated, ejection fraction {ef}%; {echogenic papillary muscles with {moderate|severe} mitral regurgitation|mitral valve competent}.",
"Thất trái giãn, phân suất tống máu {ef}%; {cơ nhú tăng âm kèm hở hai lá {vừa|nặng}|van hai lá kín}."
]
},
"drop": [],
"end": [
[
"Anomalous left coronary artery from the pulmonary artery with left ventricular dysfunction. Urgent surgical referral.",
"Động mạch vành trái xuất phát từ động mạch phổi kèm rối loạn chức năng thất trái. Chuyển phẫu thuật khẩn."
]
]
},
{
"id": "aaoca",
"exam": "ct-chest",
"name": [
"Anomalous aortic origin",
"Xuất phát bất thường từ động mạch chủ"
],
"set": {
"technique": [
"ECG-gated CT coronary angiography, paediatric low-dose protocol.",
"Chụp CLVT động mạch vành có đồng bộ điện tim, quy trình liều thấp cho trẻ em."
],
"mediastinum": [
"{Left|Right} coronary artery arises from the {right|left} sinus of Valsalva and runs {between the aorta and pulmonary artery (interarterial){, with an intramural segment of {len} mm and a slit-like ostium|}|through the ventricular septum (intraseptal)|behind the aorta (retroaortic)}.",
"Động mạch vành {trái|phải} xuất phát từ xoang Valsalva {phải|trái} và đi {giữa động mạch chủ và động mạch phổi (giữa hai động mạch){, có đoạn trong thành dài {len} mm và lỗ xuất phát dạng khe|}|qua vách liên thất (trong vách)|sau động mạch chủ (sau động mạch chủ)}."
]
},
"drop": [],
"end": [
[
"Anomalous aortic origin of the {left|right} coronary artery with an {interarterial course, a high-risk pattern|intraseptal course, usually benign|retroaortic course, usually benign}.",
"Động mạch vành {trái|phải} xuất phát bất thường từ động mạch chủ, đi {giữa hai động mạch, kiểu nguy cơ cao|trong vách, thường lành tính|sau động mạch chủ, thường lành tính}."
]
]
},
{
"id": "normal",
"exam": "echo",
"name": [
"Normal coronary origins",
"Lỗ xuất phát động mạch vành bình thường"
],
"set": {
"coronary": [
"Left coronary artery from the left sinus and right coronary artery from the right sinus, with normal antegrade flow: LMCA {lm} mm, RCA {rca} mm.",
"Động mạch vành trái từ xoang trái và động mạch vành phải từ xoang phải, dòng chảy xuôi bình thường: LMCA {lm} mm, RCA {rca} mm."
]
},
"drop": [],
"end": [
[
"Normal coronary artery origins on echocardiography. CT angiography if exercise symptoms persist.",
"Lỗ xuất phát động mạch vành bình thường trên siêu âm tim. Chụp CLVT mạch vành nếu triệu chứng khi gắng sức kéo dài."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant with heart failure, poor feeding and sweating; an older child or athlete with chest pain, fainting on exercise, or an aborted sudden death.",
"Nhũ nhi suy tim, bú kém và vã mồ hôi; trẻ lớn hoặc vận động viên đau ngực, ngất khi gắng sức, hoặc ngừng tim được cứu sống."
]
},
{
"kind": "cut",
"text": [
"ALCAPA shows a left coronary ostium on the pulmonary trunk with retrograde flow, a large right coronary and septal collaterals.",
"ALCAPA có lỗ vành trái ở thân động mạch phổi với dòng chảy ngược, động mạch vành phải lớn và bàng hệ vách."
],
"ref": "27082616",
"quote": "abnormal left coronary ostium arising from the pulmonary trunk with retrograde coronary artery flow in 20 patients; enlargement of the right coronary artery in 17 patients; abundant intercoronary septal collaterals in 17 patients"
},
{
"kind": "epi",
"text": [
"Echo diagnosis matched surgery with an accuracy of 90.9%.",
"Chẩn đoán siêu âm tim phù hợp phẫu thuật với độ chính xác 90,9%."
],
"ref": "27082616",
"quote": "Of 20 patients, echocardiographic diagnoses were in good agreement with findings at surgery, resulting in the diagnostic accuracy of 90.9%."
},
{
"kind": "trap",
"text": [
"Interarterial left and right coronary courses carry a risk of sudden death, though most subtypes are benign.",
"Đường đi giữa hai động mạch của vành trái và vành phải có nguy cơ đột tử, dù phần lớn các thể lành tính."
],
"ref": "28335843",
"quote": "Although most AAOCA subtypes are benign, autopsy studies report an associated risk of sudden death with interarterial anomalous left coronary artery (ALCA) and anomalous right coronary artery (ARCA)."
},
{
"kind": "cut",
"text": [
"Interarterial left coronary origin is much rarer than interarterial right coronary origin.",
"Vành trái đi giữa hai động mạch hiếm hơn nhiều so với vành phải đi giữa hai động mạch."
],
"ref": "28335843",
"quote": "Observational data suggests that interarterial ALCA is rare (weighted prevalence = 0.03%; 95% confidence interval [CI]: 0.01% to 0.04%) compared with interarterial ARCA (weighted prevalence = 0.23%; 95% CI: 0.17% to 0.31%)."
},
{
"kind": "next",
"text": [
"CT angiography showed the anatomic details.",
"Chụp CLVT mạch máu cho thấy chi tiết giải phẫu."
],
"ref": "37192311",
"quote": "Anatomic details were assessed using computed tomography angiography."
},
{
"kind": "trap",
"text": [
"An intraseptal left coronary course is generally benign but can be mistaken for the dangerous interarterial type.",
"Vành trái đi trong vách thường lành tính nhưng có thể bị nhầm với thể giữa hai động mạch nguy hiểm."
],
"ref": "25539262",
"quote": "Anomalous left coronary artery from the inappropriate aortic sinus with intraseptal course is generally benign but can be confused on imaging studies with the potentially lethal interarterial, intramural anomalous left coronary artery."
},
{
"kind": "ddx",
"text": [
"Dilated cardiomyopathy or myocarditis (for ALCAPA), Kawasaki disease, coronary fistula, hypertrophic cardiomyopathy, myocardial bridging.",
"Bệnh cơ tim giãn hoặc viêm cơ tim (với ALCAPA), bệnh Kawasaki, rò động mạch vành, bệnh cơ tim phì đại, cầu cơ."
]
}
],
"see": []
},
{
"id": "phaeochromocytoma",
"region": "tumour",
"urgent": 2,
"name": [
"Phaeochromocytoma and paraganglioma",
"U tủy thượng thận và u cận hạch"
],
"also": "u tủy thượng thận; u cận hạch; PPGL; von Hippel-Lindau; SDHB; MIBG; DOTATATE; tăng huyết áp trẻ em",
"fig": "pediatric pheochromocytoma paraganglioma imaging",
"variants": [
{
"id": "adrenal",
"exam": "mr-abdomen",
"name": [
"Adrenal phaeochromocytoma",
"U tủy thượng thận"
],
"set": {
"technique": [
"T1, T2, DWI and chemical shift sequences, before and after contrast.",
"Chuỗi T1, T2, DWI và dịch chuyển hóa học, trước và sau tiêm thuốc."
],
"spleen": [
"{Right|Left|Bilateral} adrenal mass {size} mm, very bright on T2, avidly enhancing{, with cystic areas|}; no signal drop on opposed phase; kidneys normal. Spleen normal.",
"Khối thượng thận {phải|trái|hai bên} {size} mm, tăng tín hiệu rất mạnh trên T2, ngấm thuốc mạnh{, có vùng dạng nang|}; không giảm tín hiệu ở thì đối pha; thận bình thường. Lách bình thường."
]
},
"drop": [],
"end": [
[
"{Right|Left|Bilateral} adrenal mass typical of phaeochromocytoma. Functional imaging and genetic testing.",
"Khối thượng thận {phải|trái|hai bên} điển hình u tủy thượng thận. Chụp hình ảnh chức năng và xét nghiệm gen."
]
]
},
{
"id": "extra",
"exam": "ct-abdomen",
"name": [
"Extra-adrenal paraganglioma",
"U cận hạch ngoài thượng thận"
],
"set": {
"vessels": [
"Enhancing mass {size} mm {beside the aorta at the organ of Zuckerkandl|at the renal hilum|in the bladder wall}{; a second lesion at {level}|}. No enlarged node.",
"Khối ngấm thuốc {size} mm {cạnh động mạch chủ tại cơ quan Zuckerkandl|ở rốn thận|ở thành bàng quang}{; tổn thương thứ hai ở {level}|}. Không có hạch to."
]
},
"drop": [],
"end": [
[
"Extra-adrenal paraganglioma{, multifocal|}. Test for SDHx mutations; functional imaging for staging.",
"U cận hạch ngoài thượng thận{, nhiều ổ|}. Xét nghiệm đột biến SDHx; chụp hình ảnh chức năng để đánh giá giai đoạn."
]
]
},
{
"id": "surveillance",
"exam": "mr-abdomen",
"name": [
"Surveillance in a gene carrier",
"Theo dõi người mang gen"
],
"set": {
"technique": [
"T1, T2 and DWI of the abdomen and pelvis, without contrast.",
"Chuỗi T1, T2 và DWI ổ bụng và chậu, không tiêm thuốc."
],
"spleen": [
"{No adrenal or paraganglionic mass|New {size} mm mass at {level}}; kidneys {normal|with cysts}; pancreas {normal|with cysts}. Spleen normal.",
"{Không có khối thượng thận hay cận hạch|Khối mới {size} mm ở {level}}; thận {bình thường|có nang}; tụy {bình thường|có nang}. Lách bình thường."
]
},
"drop": [],
"end": [
[
"{No tumour on surveillance|New mass suspicious for paraganglioma}.",
"{Không có u khi theo dõi|Khối mới nghi u cận hạch}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with high blood pressure, headaches, sweating or palpitations, raised metanephrines, or a family history of VHL, SDHx, MEN2 or NF1.",
"Trẻ tăng huyết áp, đau đầu, vã mồ hôi hoặc hồi hộp, metanephrin tăng, hoặc gia đình có VHL, SDHx, MEN2 hay NF1."
]
},
{
"kind": "epi",
"text": [
"Compared with adults, children more often had hereditary, extra-adrenal, multifocal and metastatic tumours.",
"So với người lớn, trẻ em thường có u di truyền, ngoài thượng thận, nhiều ổ và di căn hơn."
],
"ref": "28324046",
"quote": "Children showed higher (P < 0.0001) prevalence than adults of hereditary (80.4% vs 52.6%), extra-adrenal (66.3% vs 35.1%), multifocal (32.6% vs 13.5%), metastatic (49.5% vs 29.1%), and recurrent (29.5% vs 14.2%) PPGLs."
},
{
"kind": "next",
"text": [
"CT first, but MRI is better for metastases or when radiation must be limited.",
"CLVT trước, nhưng cộng hưởng từ tốt hơn khi có di căn hoặc cần hạn chế tia xạ."
],
"ref": "24893135",
"quote": "Computed tomography is suggested for initial imaging, but magnetic resonance is a better option in patients with metastatic disease or when radiation exposure must be limited."
},
{
"kind": "next",
"text": [
"Test paragangliomas for SDHx mutations, and metastatic disease for SDHB.",
"Xét nghiệm đột biến SDHx ở u cận hạch, và SDHB khi có di căn."
],
"ref": "24893135",
"quote": "Patients with paraganglioma should be tested for SDHx mutations, and those with metastatic disease for SDHB mutations."
},
{
"kind": "cut",
"text": [
"Gallium-68 DOTATATE is now the tracer of choice.",
"Gallium-68 DOTATATE hiện là chất đánh dấu được chọn."
],
"ref": "37717273",
"quote": "Right now 68GA-DOTATATE is regarded as the tracer of choice, leading to the complex evaluation of patients with different mutations and metastatic disease."
},
{
"kind": "epi",
"text": [
"Paediatric tumours tended to be extra-adrenal and bilateral, with frequent mutations.",
"U ở trẻ em thường ngoài thượng thận và hai bên, hay có đột biến."
],
"ref": "33584544",
"quote": "This study suggests that pediatric PPGL tends to be extra-adrenal and bilateral and shows a higher potential for genetic mutations."
},
{
"kind": "trap",
"text": [
"Nuclear imaging is recommended after CT or MRI for a specific diagnosis.",
"Nên chụp y học hạt nhân sau CLVT hoặc cộng hưởng từ để chẩn đoán đặc hiệu."
],
"ref": "37717273",
"quote": "Although CT and MR are reported to have overall good sensitivity for the tumor detection, further analysis with nuclear imaging is recommended for the specified diagnosis."
},
{
"kind": "ddx",
"text": [
"Neuroblastoma, adrenocortical tumour, adrenal haemorrhage, renal tumour, lymph node.",
"U nguyên bào thần kinh, u vỏ thượng thận, xuất huyết thượng thận, u thận, hạch."
]
}
],
"see": []
}
],
"refs": {
"38847778": {
"title": "Cranial Ultrasound Findings in Infants With Congenital Cytomegalovirus Infection in a Universal Newborn Screening Study in Minnesota.",
"authors": "Kruc RM, Osterholm EA, Holm T, et al.",
"journal": "Journal of the Pediatric Infectious Diseases Society",
"year": "2024",
"doi": "10.1093/jpids/piae059"
},
"32713673": {
"title": "Brain Magnetic Resonance Imaging in Congenital Cytomegalovirus With Failed Newborn Hearing Screen.",
"authors": "Hranilovich JA, Park AH, Knackstedt ED, et al.",
"journal": "Pediatric neurology",
"year": "2020",
"doi": "10.1016/j.pediatrneurol.2020.05.006"
},
"25790782": {
"title": "Neuro-imaging findings in infants with congenital cytomegalovirus infection: relation to trimester of infection.",
"authors": "Oosterom N, Nijman J, Gunkel J, et al.",
"journal": "Neonatology",
"year": "2015",
"doi": "10.1159/000375439"
},
"21715394": {
"title": "Is lenticulostriated vasculopathy a sign of central nervous system insult in infants with congenital CMV infection?",
"authors": "Amir J, Schwarz M, Levy I, et al.",
"journal": "Archives of disease in childhood",
"year": "2011",
"doi": "10.1136/adc.2010.208405"
},
"17254004": {
"title": "The role of magnetic resonance imaging in elucidating the pathogenesis of cerebral palsy: a systematic review.",
"authors": "Krägeloh-Mann I, Horber V",
"journal": "Developmental medicine and child neurology",
"year": "2007",
"doi": "10.1111/j.1469-8749.2007.00144.x"
},
"15037681": {
"title": "Practice parameter: diagnostic assessment of the child with cerebral palsy [RETIRED]: report of the Quality Standards Subcommittee of the American Academy of Neurology and the Practice Committee of the Child Neurology Society.",
"authors": "Ashwal S, Russman BS, Blasco PA, et al.",
"journal": "Neurology",
"year": "2004",
"doi": "10.1212/01.wnl.0000117981.35364.1b"
},
"27325153": {
"title": "MRI classification system (MRICS) for children with cerebral palsy: development, reliability, and recommendations.",
"authors": "Himmelmann K, Horber V, De La Cruz J, et al.",
"journal": "Developmental medicine and child neurology",
"year": "2017",
"doi": "10.1111/dmcn.13166"
},
"32246856": {
"title": "The usefulness of MRI Classification System (MRICS) in a cerebral palsy cohort.",
"authors": "Nagy E, Herbert Z, Péter I, et al.",
"journal": "Acta paediatrica (Oslo, Norway : 1992)",
"year": "2020",
"doi": "10.1111/apa.15280"
},
"21387107": {
"title": "Management of testicular rupture after blunt trauma in children.",
"authors": "Pogorelić Z, Jurić I, Biočić M, et al.",
"journal": "Pediatric surgery international",
"year": "2011",
"doi": "10.1007/s00383-011-2873-9"
},
"42348106": {
"title": "A case series on ultrasonographic findings in pediatric testicular rupture: a comparison with surgical findings.",
"authors": "Okamoto R, Miyasaka M, Imai A, et al.",
"journal": "Emergency radiology",
"year": "2026",
"doi": "10.1007/s10140-026-02511-0"
},
"20728174": {
"title": "A conservative approach to testicular rupture in adolescent boys.",
"authors": "Cubillos J, Reda EF, Gitlin J, et al.",
"journal": "The Journal of urology",
"year": "2010",
"doi": "10.1016/j.juro.2010.03.114"
},
"40088254": {
"title": "A scoping review of historical and contemporary management strategies for paediatric scrotal trauma.",
"authors": "Patterson K, Hennessey DB, O'Kelly F",
"journal": "Irish journal of medical science",
"year": "2025",
"doi": "10.1007/s11845-025-03929-0"
},
"21596296": {
"title": "Pediatric orbital floor fractures.",
"authors": "Wei LA, Durairaj VD",
"journal": "Journal of AAPOS : the official publication of the American Association for Pediatric Ophthalmology and Strabismus",
"year": "2011",
"doi": "10.1016/j.jaapos.2011.02.005"
},
"11013191": {
"title": "Pediatric orbital floor fracture : direct extraocular muscle involvement.",
"authors": "Egbert JE, May K, Kersten RC, et al.",
"journal": "Ophthalmology",
"year": "2000",
"doi": "10.1016/s0161-6420(00)00334-1"
},
"22459795": {
"title": "Pediatric orbital floor trapdoor fractures: outcomes and CT-based morphologic assessment of the inferior rectus muscle.",
"authors": "Neinstein RM, Phillips JH, Forrest CR",
"journal": "Journal of plastic, reconstructive & aesthetic surgery : JPRAS",
"year": "2012",
"doi": "10.1016/j.bjps.2012.02.004"
},
"17891646": {
"title": "Evaluation and management of pediatric orbital fractures in a primary care setting.",
"authors": "Lane K, Penne RB, Bilyk JR",
"journal": "Orbit (Amsterdam, Netherlands)",
"year": "2007",
"doi": "10.1080/01676830701519374"
},
"30599286": {
"title": "Diffusion-weighted magnetic resonance imaging in the detection of residual and recurrent cholesteatoma in children: A systematic review and meta-analysis.",
"authors": "Bazzi K, Wong E, Jufas N, et al.",
"journal": "International journal of pediatric otorhinolaryngology",
"year": "2019",
"doi": "10.1016/j.ijporl.2018.12.031"
},
"39269619": {
"title": "MRI-DWI detection of residual cholesteatoma: moving toward an optimum follow-up scheme.",
"authors": "Eggink MC, de Wolf MJF, Ebbens FA, et al.",
"journal": "European archives of oto-rhino-laryngology : official journal of the European Federation of Oto-Rhino-Laryngological Societies (EUFOS) : affiliated with the German Society for Oto-Rhino-Laryngology - Head and Neck Surgery",
"year": "2025",
"doi": "10.1007/s00405-024-08939-9"
},
"20860924": {
"title": "Childhood cholesteatoma.",
"authors": "Nevoux J, Lenoir M, Roger G, et al.",
"journal": "European annals of otorhinolaryngology, head and neck diseases",
"year": "2010",
"doi": "10.1016/j.anorl.2010.07.001"
},
"12904880": {
"title": "Developmental nasal midline masses in children: neuroradiological evaluation.",
"authors": "Huisman TA, Schneider JF, Kellenberger CJ, et al.",
"journal": "European radiology",
"year": "2004",
"doi": "10.1007/s00330-003-2008-3"
},
"16532348": {
"title": "Congenital frontonasal masses: developmental anatomy, malformations, and MR imaging.",
"authors": "Hedlund G",
"journal": "Pediatric radiology",
"year": "2006",
"doi": "10.1007/s00247-005-0100-3"
},
"37776254": {
"title": "Preoperative Imaging and Surgical Findings in Pediatric Frontonasal Dermoids.",
"authors": "Amin SN, Siu JM, Purcell PL, et al.",
"journal": "The Laryngoscope",
"year": "2024",
"doi": "10.1002/lary.31079"
},
"16641356": {
"title": "Distinguishing benign from malignant pulmonary nodules with helical chest CT in children with malignant solid tumors.",
"authors": "McCarville MB, Lederman HM, Santana VM, et al.",
"journal": "Radiology",
"year": "2006",
"doi": "10.1148/radiol.2392050631"
},
"21496545": {
"title": "Do characteristics of pulmonary nodules on computed tomography in children with known osteosarcoma help distinguish whether the nodules are malignant or benign?",
"authors": "Brader P, Abramson SJ, Price AP, et al.",
"journal": "Journal of pediatric surgery",
"year": "2011",
"doi": "10.1016/j.jpedsurg.2010.11.027"
},
"33717939": {
"title": "Indeterminate pulmonary nodules are not associated with worse overall survival in Ewing Sarcoma.",
"authors": "Tsoi KM, Tan D, Stevenson J, et al.",
"journal": "Journal of clinical orthopaedics and trauma",
"year": "2021",
"doi": "10.1016/j.jcot.2020.12.018"
},
"20829531": {
"title": "Posttransplantation lymphoproliferative disorder in children: manifestations in hematopoietic cell recipients in comparison with liver recipients.",
"authors": "Jeon TY, Kim JH, Eo H, et al.",
"journal": "Radiology",
"year": "2010",
"doi": "10.1148/radiol.10092389"
},
"38682750": {
"title": "Epstein-Barr virus-associated post-transplant lymphoproliferative disorders in pediatric transplantation: A prospective multicenter study in the United States.",
"authors": "Tajima T, Martinez OM, Bernstein D, et al.",
"journal": "Pediatric transplantation",
"year": "2024",
"doi": "10.1111/petr.14763"
},
"16247159": {
"title": "Posttransplantation lymphoproliferative disorder in pediatric recipients of solid organ transplants: timing and location of disease.",
"authors": "Wilde GE, Moore DJ, Bellah RD",
"journal": "AJR. American journal of roentgenology",
"year": "2005",
"doi": "10.2214/AJR.04.1546"
},
"27189056": {
"title": "Post-transplant lymphoproliferative disorders.",
"authors": "Dharnidharka VR, Webster AC, Martinez OM, et al.",
"journal": "Nature reviews. Disease primers",
"year": "2016",
"doi": "10.1038/nrdp.2015.88"
},
"31862516": {
"title": "Neurovascular findings in children and young adults with Loeys-Dietz syndromes: Informing recommendations for screening.",
"authors": "LoPresti MA, Ghali MZ, Srinivasan VM, et al.",
"journal": "Journal of the neurological sciences",
"year": "2020",
"doi": "10.1016/j.jns.2019.116633"
},
"21801912": {
"title": "Valve-sparing aortic root replacement in Loeys-Dietz syndrome.",
"authors": "Patel ND, Arnaoutakis GJ, George TJ, et al.",
"journal": "The Annals of thoracic surgery",
"year": "2011",
"doi": "10.1016/j.athoracsur.2011.04.003"
},
"32006082": {
"title": "New Screening Tool for Aortic Root Dilation in Children with Marfan Syndrome and Marfan-Like Disorders.",
"authors": "Wozniak-Mielczarek L, Sabiniewicz R, Nowak R, et al.",
"journal": "Pediatric cardiology",
"year": "2020",
"doi": "10.1007/s00246-020-02307-0"
},
"38372858": {
"title": "Echogenomics: Echocardiography in Heritable Aortopathies.",
"authors": "Hunter-Adamson L, Tierney S",
"journal": "Current cardiology reports",
"year": "2024",
"doi": "10.1007/s11886-024-02024-7"
},
"27082616": {
"title": "Diagnostic Value of Transthoracic Echocardiography in Patients With Anomalous Origin of the Left Coronary Artery From the Pulmonary Artery.",
"authors": "Li RJ, Sun Z, Yang J, et al.",
"journal": "Medicine",
"year": "2016",
"doi": "10.1097/MD.0000000000003401"
},
"28335843": {
"title": "Anomalous Aortic Origin of a Coronary Artery From the Inappropriate Sinus of Valsalva.",
"authors": "Cheezum MK, Liberthson RR, Shah NR, et al.",
"journal": "Journal of the American College of Cardiology",
"year": "2017",
"doi": "10.1016/j.jacc.2017.01.031"
},
"37192311": {
"title": "Clinical Presentation and Medium-Term Outcomes of Children With Anomalous Aortic Origin of the Left Coronary Artery: High-Risk Features Beyond Interarterial Course.",
"authors": "Doan TT, Wilkes JK, Reaves O'Neal DL, et al.",
"journal": "Circulation. Cardiovascular interventions",
"year": "2023",
"doi": "10.1161/CIRCINTERVENTIONS.122.012635"
},
"25539262": {
"title": "Cardiac MRI and CT: differentiation of normal ostium and intraseptal course from slitlike ostium and interarterial course in anomalous left coronary artery in children.",
"authors": "Brothers JA, Whitehead KK, Keller MS, et al.",
"journal": "AJR. American journal of roentgenology",
"year": "2015",
"doi": "10.2214/AJR.14.12953"
},
"28324046": {
"title": "Characteristics of Pediatric vs Adult Pheochromocytomas and Paragangliomas.",
"authors": "Pamporaki C, Hamplova B, Peitzsch M, et al.",
"journal": "The Journal of clinical endocrinology and metabolism",
"year": "2017",
"doi": "10.1210/jc.2016-3829"
},
"24893135": {
"title": "Pheochromocytoma and paraganglioma: an endocrine society clinical practice guideline.",
"authors": "Lenders JW, Duh QY, Eisenhofer G, et al.",
"journal": "The Journal of clinical endocrinology and metabolism",
"year": "2014",
"doi": "10.1210/jc.2014-1498"
},
"37717273": {
"title": "Pheochromocytoma and paraganglioma in children and adolescents.",
"authors": "Stachowicz-Stencel T, Pasikowska N, Synakiewicz A",
"journal": "Acta biochimica Polonica",
"year": "2023",
"doi": "10.18388/abp.2020_6955"
},
"33584544": {
"title": "Clinical Presentation and Treatment Outcomes of Children and Adolescents With Pheochromocytoma and Paraganglioma in a Single Center in Korea.",
"authors": "Park H, Kim MS, Lee J, et al.",
"journal": "Frontiers in endocrinology",
"year": "2020",
"doi": "10.3389/fendo.2020.610746"
}
}
});
