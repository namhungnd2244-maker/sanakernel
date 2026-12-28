// Report templates, batch 18: more conditions that had no template, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 18,
"prepared": "2026-12-27",
"exams": [],
"labels": {},
"conditions": [
{
"id": "choanal-atresia",
"region": "airway",
"urgent": 2,
"name": [
"Choanal atresia and nasal obstruction in the newborn",
"Teo lỗ mũi sau và tắc mũi sơ sinh"
],
"also": "teo lỗ mũi sau; hẹp lỗ lê bẩm sinh; tắc mũi sơ sinh; hội chứng CHARGE; xương lá mía dày",
"fig": "choanal atresia CT newborn",
"variants": [
{
"id": "bony",
"exam": "ct-neck",
"name": [
"Choanal atresia",
"Teo lỗ mũi sau"
],
"set": {
"technique": [
"CT of the nasal cavity and skull base, thin bone algorithm, no contrast, paediatric low-dose protocol, after suction of secretions.",
"CLVT hốc mũi và nền sọ, lát mỏng cửa sổ xương, không tiêm thuốc, quy trình liều thấp cho trẻ em, sau khi hút sạch dịch tiết."
],
"airway": [
"{Right|Left|Bilateral} posterior choanal {bony plate with medial bowing of the lateral nasal wall and a thick vomer {d} mm (bony or mixed atresia)|soft tissue membrane, lateral wall and vomer near normal (membranous atresia)}; fluid in the nasal cavity in front of it.",
"Lỗ mũi sau {phải|trái|hai bên} bị bít bởi {tấm xương, thành ngoài hốc mũi cong vào trong, xương lá mía dày {d} mm (teo xương hoặc hỗn hợp)|màng mô mềm, thành ngoài và xương lá mía gần bình thường (teo màng)}; dịch đọng trong hốc mũi phía trước."
]
},
"drop": [],
"end": [
[
"{Right|Left|Bilateral} choanal atresia, {bony or mixed|membranous}. Look for CHARGE features (eyes, ears, heart).",
"Teo lỗ mũi sau {phải|trái|hai bên}, {thể xương hoặc hỗn hợp|thể màng}. Tìm các đặc điểm CHARGE (mắt, tai, tim)."
]
]
},
{
"id": "pyriform",
"exam": "ct-neck",
"name": [
"Pyriform aperture stenosis",
"Hẹp lỗ lê bẩm sinh"
],
"set": {
"technique": [
"CT of the nasal cavity and skull base, thin bone algorithm, no contrast, paediatric low-dose protocol, after suction of secretions.",
"CLVT hốc mũi và nền sọ, lát mỏng cửa sổ xương, không tiêm thuốc, quy trình liều thấp cho trẻ em, sau khi hút sạch dịch tiết."
],
"airway": [
"Pyriform aperture narrowed to {d} mm by overgrown nasal processes of the maxillae; choanae patent.",
"Lỗ lê hẹp còn {d} mm do mỏm mũi xương hàm trên phát triển quá mức; lỗ mũi sau thông."
],
"sinuses": [
"{Single central maxillary incisor; triangular palate with a midline bony ridge|Incisors and palate normal}.",
"{Một răng cửa giữa hàm trên duy nhất; vòm miệng hình tam giác có gờ xương giữa|Răng cửa và vòm miệng bình thường}."
]
},
"drop": [],
"end": [
[
"Congenital pyriform aperture stenosis, width {d} mm{, with a single central incisor; brain MRI and pituitary tests|}.",
"Hẹp lỗ lê bẩm sinh, bề rộng {d} mm{, kèm răng cửa giữa duy nhất; chụp cộng hưởng từ não và xét nghiệm tuyến yên|}."
]
]
},
{
"id": "normal",
"exam": "ct-neck",
"name": [
"Patent nasal airway",
"Đường thở mũi thông"
],
"set": {
"technique": [
"CT of the nasal cavity and skull base, thin bone algorithm, no contrast, paediatric low-dose protocol, after suction of secretions.",
"CLVT hốc mũi và nền sọ, lát mỏng cửa sổ xương, không tiêm thuốc, quy trình liều thấp cho trẻ em, sau khi hút sạch dịch tiết."
],
"airway": [
"Choanae patent, each {d} mm wide; pyriform aperture {d2} mm; vomer of normal thickness; {mucosal swelling only|no soft tissue obstruction}.",
"Lỗ mũi sau thông, mỗi bên rộng {d} mm; lỗ lê {d2} mm; xương lá mía dày bình thường; {chỉ phù nề niêm mạc|không có tắc nghẽn mô mềm}."
]
},
"drop": [],
"end": [
[
"No bony obstruction of the nasal airway{; mucosal swelling|}.",
"Không có tắc nghẽn xương ở đường thở mũi{; phù nề niêm mạc|}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A newborn who becomes blue when feeding and pinks up when crying, or a nasal tube that will not pass; one-sided atresia may show later as a runny nose on one side.",
"Trẻ sơ sinh tím khi bú, hồng lại khi khóc, hoặc không đặt được ống thông mũi; teo một bên có thể biểu hiện muộn hơn bằng chảy mũi một bên."
]
},
{
"kind": "epi",
"text": [
"Choanal atresia is the commonest congenital malformation of the nose.",
"Teo lỗ mũi sau là dị tật bẩm sinh thường gặp nhất của mũi."
],
"ref": "33494264",
"quote": "Choanal atresia is the most common congenital malformation of the nose."
},
{
"kind": "epi",
"text": [
"Nearly half had an associated syndrome, most often CHARGE.",
"Gần một nửa có hội chứng đi kèm, hay gặp nhất là CHARGE."
],
"ref": "33494264",
"quote": "Associated syndromes had been manifested in 11 (46%) children, with 7 (29%) patients having CHARGE syndrome."
},
{
"kind": "cut",
"text": [
"Bony atresia shows a bowed, thick lateral nasal wall and an enlarged vomer.",
"Teo xương có thành ngoài hốc mũi cong, dày và xương lá mía to."
],
"ref": "3983384",
"quote": "medial bowing and thickening of the lateral wall of the nasal cavity, enlargement of the vomer, and fusion of these elements"
},
{
"kind": "cut",
"text": [
"In membranous atresia the lateral wall is barely affected and the vomer is normal.",
"Trong teo màng, thành ngoài hầu như không bị ảnh hưởng và xương lá mía bình thường."
],
"ref": "3983384",
"quote": "In membranous atresia, the lateral wall of the nasal cavity is minimally affected and the vomer is normal."
},
{
"kind": "cut",
"text": [
"A pyriform aperture under 5.7 mm in a newborn predicts the need for surgery.",
"Lỗ lê dưới 5,7 mm ở trẻ sơ sinh dự báo cần phẫu thuật."
],
"ref": "26318025",
"quote": "A PA width of less than 5.7 mm in a neonate is 88% sensitive and specific in predicting that a patient will require surgical intervention."
},
{
"kind": "next",
"text": [
"Pyriform aperture stenosis is diagnosed clinically and confirmed on CT.",
"Hẹp lỗ lê được chẩn đoán lâm sàng và xác định bằng CLVT."
],
"ref": "26318025",
"quote": "CNPAS is diagnosed clinically and confirmed with CT scanning."
},
{
"kind": "trap",
"text": [
"All children with pyriform aperture stenosis had abnormal fusion of the midline palatal suture.",
"Mọi trẻ hẹp lỗ lê đều có đường khớp vòm miệng giữa dính bất thường."
],
"ref": "33766830",
"quote": "All patients with CNPAS had evidence of abnormal fusion of the midline palatal suture."
},
{
"kind": "ddx",
"text": [
"Mucosal swelling from rhinitis, nasolacrimal duct cyst, nasal dermoid or encephalocele, midnasal stenosis, adenoid enlargement.",
"Phù nề niêm mạc do viêm mũi, nang ống lệ mũi, nang bì hoặc thoát vị não - màng não vùng mũi, hẹp giữa hốc mũi, VA to."
]
}
],
"see": []
},
{
"id": "dsd",
"region": "genital",
"urgent": 2,
"name": [
"Disorders of sex development",
"Rối loạn phát triển giới tính"
],
"also": "rối loạn phát triển giới tính; DSD; cơ quan sinh dục không rõ ràng; tăng sản thượng thận bẩm sinh; xoang niệu dục; chụp đường sinh dục",
"fig": "disorders of sex development imaging ultrasound MRI",
"variants": [
{
"id": "cah",
"exam": "us-urinary",
"name": [
"Congenital adrenal hyperplasia",
"Tăng sản thượng thận bẩm sinh"
],
"set": {
"other": [
"Adrenal glands {enlarged, right {len} mm and left {len2} mm long, limbs {d} mm wide, with a wrinkled (cerebriform) outline|normal in size}.",
"Tuyến thượng thận {to, bên phải dài {len} mm và bên trái {len2} mm, cành rộng {d} mm, bờ nhăn dạng não|kích thước bình thường}."
],
"bladder": [
"Bladder normal. Uterus present behind the bladder, length {len3} mm.",
"Bàng quang bình thường. Có tử cung sau bàng quang, dài {len3} mm."
]
},
"drop": [],
"end": [
[
"{Enlarged adrenal glands with a uterus present, supporting congenital adrenal hyperplasia|Uterus present; adrenal glands of normal size, which does not exclude congenital adrenal hyperplasia}. Match with 17-hydroxyprogesterone.",
"{Thượng thận to và có tử cung, ủng hộ tăng sản thượng thận bẩm sinh|Có tử cung; thượng thận kích thước bình thường, không loại trừ tăng sản thượng thận bẩm sinh}. Đối chiếu 17-hydroxyprogesterone."
]
]
},
{
"id": "gonads",
"exam": "us-pelvis",
"name": [
"Mullerian structures and gonads",
"Cấu trúc Muller và tuyến sinh dục"
],
"set": {
"uterus": [
"{Uterus present, length {len} mm|Small midline structure that may be a rudimentary uterus|No uterus seen}.",
"{Có tử cung, dài {len} mm|Cấu trúc nhỏ đường giữa có thể là tử cung thô sơ|Không thấy tử cung}."
],
"right": [
"Right gonad {in the {pelvis|inguinal canal|labioscrotal fold}, {size} mm, {ovarian with follicles|testicular echotexture}|not seen}.",
"Tuyến sinh dục phải {ở {tiểu khung|ống bẹn|nếp môi - bìu}, {size} mm, {cấu trúc buồng trứng có nang noãn|cấu trúc tinh hoàn}|không thấy}."
],
"left": [
"Left gonad {in the {pelvis|inguinal canal|labioscrotal fold}, {size2} mm, {ovarian with follicles|testicular echotexture}|not seen}.",
"Tuyến sinh dục trái {ở {tiểu khung|ống bẹn|nếp môi - bìu}, {size2} mm, {cấu trúc buồng trứng có nang noãn|cấu trúc tinh hoàn}|không thấy}."
]
},
"drop": [],
"end": [
[
"Internal anatomy for the DSD team: {uterus present|possible rudimentary uterus|no uterus}; gonads as described. MRI if a gonad is not found.",
"Giải phẫu bên trong cho nhóm DSD: {có tử cung|có thể có tử cung thô sơ|không có tử cung}; tuyến sinh dục như mô tả. Chụp cộng hưởng từ nếu không tìm thấy tuyến sinh dục."
]
]
},
{
"id": "genitogram",
"exam": "fl-vcug",
"name": [
"Genitogram",
"Chụp đường sinh dục"
],
"set": {
"technique": [
"Contrast injected through the perineal opening or openings with a soft catheter, frontal and lateral views.",
"Bơm thuốc cản quang qua lỗ ở tầng sinh môn bằng ống thông mềm, phim thẳng và nghiêng."
],
"urethra": [
"{Common urogenital sinus {len} mm long, the vagina joining the urethra {high, above the external sphincter|low, near the perineum}|Separate urethral and vaginal openings}; {cervical impression seen|no cervix seen}.",
"{Xoang niệu dục chung dài {len} mm, âm đạo đổ vào niệu đạo {cao, trên cơ thắt ngoài|thấp, gần tầng sinh môn}|Lỗ niệu đạo và âm đạo riêng biệt}; {thấy dấu ấn cổ tử cung|không thấy cổ tử cung}."
]
},
"drop": [],
"end": [
[
"{Urogenital sinus with a {high|low} vaginal confluence, length {len} mm|Separate urethra and vagina}. For surgical planning.",
"{Xoang niệu dục, chỗ hợp lưu âm đạo {cao|thấp}, dài {len} mm|Niệu đạo và âm đạo riêng biệt}. Phục vụ lập kế hoạch phẫu thuật."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A newborn with ambiguous genitalia, a girl with an inguinal hernia containing a gonad, a salt-losing crisis, or a mismatch between prenatal karyotype and appearance at birth.",
"Trẻ sơ sinh có cơ quan sinh dục không rõ ràng, bé gái thoát vị bẹn có tuyến sinh dục, cơn mất muối, hoặc không phù hợp giữa nhiễm sắc thể đồ trước sinh và hình thái lúc sinh."
]
},
{
"kind": "next",
"text": [
"Ultrasound is the first test; genitography shows the urethra, vagina and fistulas; MRI assesses internal gonads.",
"Siêu âm là xét nghiệm đầu tiên; chụp đường sinh dục cho thấy niệu đạo, âm đạo và đường rò; cộng hưởng từ đánh giá tuyến sinh dục bên trong."
],
"ref": "28848186",
"quote": "Ultrasonography is the primary modality for demonstrating internal organs"
},
{
"kind": "cut",
"text": [
"Ultrasound was at least as accurate as MRI for sex development disorders.",
"Siêu âm chính xác ít nhất ngang cộng hưởng từ trong rối loạn phát triển giới tính."
],
"ref": "22297183",
"quote": "The accuracy of multi approach ultrasound was 89.8% compared to 85.7% in MR imaging."
},
{
"kind": "next",
"text": [
"Keep MRI for gonads that ultrasound cannot find and for surgical planning.",
"Dành cộng hưởng từ cho tuyến sinh dục mà siêu âm không tìm thấy và để lập kế hoạch phẫu thuật."
],
"ref": "22297183",
"quote": "MRI examination could be reserved for gonad identification when ultrasound examination fails to do so and for corrective surgery guidance."
},
{
"kind": "cut",
"text": [
"Adrenal length of 20 mm or more and width of 4 mm or more suggest congenital adrenal hyperplasia.",
"Thượng thận dài từ 20 mm và rộng từ 4 mm gợi ý tăng sản thượng thận bẩm sinh."
],
"ref": "1898548",
"quote": "mean length measurements of 20 mm or greater and mean width measurements of 4 mm or greater suggest the diagnosis"
},
{
"kind": "trap",
"text": [
"Normal-sized adrenals do not exclude congenital adrenal hyperplasia.",
"Thượng thận kích thước bình thường không loại trừ tăng sản thượng thận bẩm sinh."
],
"ref": "3070057",
"quote": "finding adrenals of normal size does not exclude the diagnosis"
},
{
"kind": "epi",
"text": [
"Congenital adrenal hyperplasia is the commonest cause of virilisation in genetic girls.",
"Tăng sản thượng thận bẩm sinh là nguyên nhân thường gặp nhất gây nam hóa ở trẻ gái về di truyền."
],
"ref": "3070057",
"quote": "It is the most common cause of female pseudohermaphroditism."
},
{
"kind": "ddx",
"text": [
"Isolated hypospadias with undescended testes, cloacal anomaly, adrenal haemorrhage, normal neonatal uterus enlarged by maternal hormones.",
"Lỗ tiểu lệch thấp đơn thuần kèm tinh hoàn ẩn, dị tật ổ nhớp, xuất huyết thượng thận, tử cung sơ sinh to bình thường do hormone của mẹ."
]
}
],
"see": []
},
{
"id": "parasitic",
"region": "liver",
"urgent": 1,
"name": [
"Parasitic infections",
"Bệnh nhiễm ký sinh trùng"
],
"also": "giun đũa đường mật; nang sán chó; sán lá gan lớn; ấu trùng sán lợn não; nhiễm ký sinh trùng; tắc ruột do giun",
"fig": "biliary ascariasis ultrasound hydatid fascioliasis neurocysticercosis",
"variants": [
{
"id": "ascaris",
"exam": "us-abdomen",
"name": [
"Biliary or bowel ascariasis",
"Giun đũa đường mật hoặc ruột"
],
"set": {
"biliary": [
"{Long echogenic tubular structure without shadowing in the common bile duct, with a central hypoechoic line, {moving|not moving}|Common bile duct normal}. Gallbladder normal.",
"{Cấu trúc ống dài tăng âm không bóng lưng trong ống mật chủ, có đường giảm âm ở giữa, {di động|không di động}|Ống mật chủ bình thường}. Túi mật bình thường."
],
"bowel": [
"{Bundles of parallel echogenic worms in the small bowel{, with dilated loops (obstruction)|}|Bowel normal}.",
"{Các bó giun tăng âm song song trong ruột non{, kèm quai ruột giãn (tắc ruột)|}|Ruột bình thường}."
]
},
"drop": [],
"end": [
[
"{Biliary ascariasis|No worm in the bile ducts}{; worm bolus in the small bowel{ causing obstruction|}|}.",
"{Giun đũa đường mật|Không có giun trong đường mật}{; búi giun trong ruột non{ gây tắc ruột|}|}."
]
]
},
{
"id": "hydatid",
"exam": "us-abdomen",
"name": [
"Hydatid cyst",
"Nang sán chó"
],
"set": {
"liver": [
"Cyst {size} mm in segment {seg}, {with a clearly visible wall (CE1, active)|with daughter cysts along the wall (CE2, active)|with a detached floating membrane (CE3a, transitional)|solid-looking or calcified (CE4 or CE5, inactive)}.",
"Nang {size} mm ở hạ phân thùy {seg}, {thành nhìn rõ (CE1, hoạt động)|có các nang con dọc thành (CE2, hoạt động)|có màng bong trôi nổi (CE3a, chuyển tiếp)|dạng đặc hoặc vôi hóa (CE4 hoặc CE5, bất hoạt)}."
]
},
"drop": [],
"end": [
[
"Hydatid cyst of the liver, WHO stage {CE1|CE2|CE3a|CE4 or CE5}. Serology; treatment depends on the stage.",
"Nang sán chó ở gan, giai đoạn WHO {CE1|CE2|CE3a|CE4 hoặc CE5}. Huyết thanh chẩn đoán; điều trị tùy giai đoạn."
]
]
},
{
"id": "ncc",
"exam": "mr-brain",
"name": [
"Neurocysticercosis",
"Ấu trùng sán lợn não"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"cortex": [
"{Cyst with a dot-like scolex and no oedema (vesicular)|Ring-enhancing cyst with surrounding oedema (colloidal)|Nodular enhancing lesion (granular nodular)|Calcified nodule (calcified)} at the grey-white junction of the {level}{; more lesions elsewhere|}.",
"{Nang có đầu sán dạng chấm, không phù (giai đoạn bọng)|Nang ngấm thuốc viền kèm phù xung quanh (giai đoạn keo)|Tổn thương dạng nốt ngấm thuốc (giai đoạn hạt nốt)|Nốt vôi hóa (giai đoạn vôi hóa)} ở ranh giới chất xám - chất trắng {level}{; có thêm tổn thương nơi khác|}."
]
},
"drop": [],
"end": [
[
"Neurocysticercosis, {vesicular|colloidal|granular nodular|calcified} stage{, multiple|}.",
"Ấu trùng sán lợn não, giai đoạn {bọng|keo|hạt nốt|vôi hóa}{, nhiều ổ|}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child from a region where these parasites are common with abdominal pain, jaundice, vomiting worms, a liver cyst found by chance, or a first seizure.",
"Trẻ sống ở vùng lưu hành có đau bụng, vàng da, nôn ra giun, nang gan tình cờ phát hiện, hoặc co giật lần đầu."
]
},
{
"kind": "next",
"text": [
"Ultrasound can show worms in the bile ducts and pancreas and follow them.",
"Siêu âm có thể thấy giun trong đường mật và tụy và dùng để theo dõi."
],
"ref": "8863040",
"quote": "Ultrasonography can detect worms in the biliary tract and pancreas and is a useful noninvasive technique for diagnosis and follow-up of such patients."
},
{
"kind": "trap",
"text": [
"Heavy worm loads often cause bowel obstruction in children.",
"Nhiễm nhiều giun thường gây tắc ruột ở trẻ em."
],
"ref": "8863040",
"quote": "Ascaris-induced intestinal obstruction is a frequent complication in children with heavy worm loads."
},
{
"kind": "cut",
"text": [
"Worm obstruction can lead to intussusception, perforation and gangrene.",
"Tắc ruột do giun có thể dẫn đến lồng ruột, thủng và hoại tử ruột."
],
"ref": "8863040",
"quote": "It can be complicated by intussusception, perforation, and gangrene of the bowel."
},
{
"kind": "cut",
"text": [
"A CE2 cyst has daughter vesicles along the wall of the mother cyst.",
"Nang CE2 có các nang con dọc thành nang mẹ."
],
"ref": "19455447",
"quote": "a unilocular mother cyst with multiple vesicles arranged peripherally along the cyst wall (CE2)"
},
{
"kind": "epi",
"text": [
"Neurocysticercosis is the commonest cause of acquired epilepsy where it is endemic.",
"Ấu trùng sán lợn não là nguyên nhân thường gặp nhất của động kinh mắc phải ở vùng lưu hành."
],
"ref": "23122261",
"quote": "is the most common cause of acquired epilepsy in endemic regions"
},
{
"kind": "cut",
"text": [
"Parenchymal neurocysticercosis passes through 4 stages with distinct imaging.",
"Ấu trùng sán lợn nhu mô não trải qua 4 giai đoạn với hình ảnh riêng."
],
"ref": "23122261",
"quote": "The natural history of parenchymal NCC lesions can be divided into 4 stages with unique imaging and clinical features."
},
{
"kind": "cut",
"text": [
"Fascioliasis shows linear, branching or nodular low-density lesions in the liver on CT.",
"Sán lá gan lớn có tổn thương giảm tỉ trọng dạng đường, phân nhánh hoặc nốt ở gan trên CLVT."
],
"ref": "19908182",
"quote": "CT examinations showed linear or branching, and nodular hypodense lesions in the liver."
},
{
"kind": "ddx",
"text": [
"Choledochal cyst, gallstones or sludge, simple liver cyst, liver abscess, tuberculoma or brain abscess, cystic brain tumour.",
"Nang ống mật chủ, sỏi hoặc bùn mật, nang gan đơn thuần, áp xe gan, u lao hoặc áp xe não, u não dạng nang."
]
}
],
"see": []
},
{
"id": "hypoglycaemia-kernicterus",
"region": "neuro",
"urgent": 2,
"name": [
"Neonatal hypoglycaemia and kernicterus brain injury",
"Tổn thương não do hạ đường huyết sơ sinh và vàng da nhân"
],
"also": "hạ đường huyết sơ sinh; tổn thương não đỉnh chẩm; vàng da nhân; bệnh não do bilirubin; nhân cầu nhạt",
"fig": "neonatal hypoglycemia MRI occipital kernicterus globus pallidus",
"variants": [
{
"id": "hypo",
"exam": "mr-brain",
"name": [
"Hypoglycaemic injury",
"Tổn thương do hạ đường huyết"
],
"set": {
"cortex": [
"Symmetric {restricted diffusion|high T2 signal with volume loss} in the {parieto-occipital cortex and subcortical white matter|occipital cortex}{, extending to the posterior temporal lobes|}.",
"{Hạn chế khuếch tán|Tăng tín hiệu T2 kèm teo} đối xứng ở {vỏ não và chất trắng dưới vỏ đỉnh - chẩm|vỏ não chẩm}{, lan đến thùy thái dương sau|}."
],
"deep": [
"{Basal ganglia and thalami normal|Globus pallidus also involved}.",
"{Nhân nền và đồi thị bình thường|Nhân cầu nhạt cũng bị tổn thương}."
]
},
"drop": [],
"end": [
[
"Pattern of {acute|chronic} hypoglycaemic brain injury, parieto-occipital. Follow up vision and development.",
"Hình ảnh tổn thương não do hạ đường huyết {cấp|mạn}, vùng đỉnh - chẩm. Theo dõi thị lực và phát triển."
]
]
},
{
"id": "acute-bili",
"exam": "mr-brain",
"name": [
"Acute kernicterus",
"Vàng da nhân cấp"
],
"set": {
"deep": [
"Symmetric high T1 signal in the globus pallidus{ and subthalamic nuclei|}, without matching T2 change; thalami spared.",
"Tăng tín hiệu T1 đối xứng ở nhân cầu nhạt{ và nhân dưới đồi|}, không có thay đổi T2 tương ứng; đồi thị không tổn thương."
]
},
"drop": [],
"end": [
[
"Findings of acute bilirubin encephalopathy (kernicterus). Hearing test (auditory brainstem response).",
"Hình ảnh bệnh não do bilirubin cấp (vàng da nhân). Đo thính lực (điện thế kích thích thân não)."
]
]
},
{
"id": "chronic-bili",
"exam": "mr-brain",
"name": [
"Chronic kernicterus",
"Vàng da nhân mạn"
],
"set": {
"deep": [
"Symmetric high T2 signal in the globus pallidus{ and subthalamic nuclei|}; T1 now normal; thalami spared.",
"Tăng tín hiệu T2 đối xứng ở nhân cầu nhạt{ và nhân dưới đồi|}; T1 nay bình thường; đồi thị không tổn thương."
]
},
"drop": [],
"end": [
[
"Chronic bilirubin injury of the globus pallidus. Developmental, movement and hearing follow-up.",
"Tổn thương mạn do bilirubin ở nhân cầu nhạt. Theo dõi phát triển, vận động và thính lực."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A newborn with prolonged or repeated low blood sugar, or very high bilirubin with poor feeding, high-pitched cry, arching or abnormal tone.",
"Trẻ sơ sinh hạ đường huyết kéo dài hoặc tái diễn, hoặc bilirubin rất cao kèm bú kém, khóc thét, ưỡn người hoặc trương lực bất thường."
]
},
{
"kind": "cut",
"text": [
"Hypoglycaemic injury affected the parietal and occipital lobes most.",
"Tổn thương do hạ đường huyết ảnh hưởng nhiều nhất đến thùy đỉnh và thùy chẩm."
],
"ref": "9541312",
"quote": "Diffuse cortical and subcortical white matter damage was seen, with the parietal and occipital lobes affected most severely."
},
{
"kind": "epi",
"text": [
"Bilateral occipital cortical injury was the commonest pattern.",
"Tổn thương vỏ não chẩm hai bên là kiểu thường gặp nhất."
],
"ref": "31447599",
"quote": "The pattern of bilateral occipital cortical injury is the most common abnormality for neonatal hypoglycemia."
},
{
"kind": "trap",
"text": [
"The number of days of hypoglycaemia, not the lowest glucose, related to abnormal MRI.",
"Số ngày hạ đường huyết, không phải mức đường huyết thấp nhất, liên quan với cộng hưởng từ bất thường."
],
"ref": "31447599",
"quote": "The number of days with hypoglycemia, not the lower blood glucose, was significantly related to abnormal MRI infants."
},
{
"kind": "cut",
"text": [
"Symmetric high T1 signal in the globus pallidus is typical of acute kernicterus.",
"Tăng tín hiệu T1 đối xứng ở nhân cầu nhạt là điển hình của vàng da nhân cấp."
],
"ref": "15565320",
"quote": "The symmetric involvement of globus pallidus seen as hyperintense on T1-weighted MR imaging is a common and characteristic finding of acute kernicterus."
},
{
"kind": "trap",
"text": [
"These lesions were not seen on T2-weighted images.",
"Các tổn thương này không thấy trên ảnh T2."
],
"ref": "15565320",
"quote": "These lesions were not apparent on T2-weighted images."
},
{
"kind": "cut",
"text": [
"Serial MRI shows a shift from acute T1 to permanent T2 signal in the globus pallidus.",
"Cộng hưởng từ theo thời gian cho thấy chuyển từ tăng tín hiệu T1 cấp sang tăng tín hiệu T2 vĩnh viễn ở nhân cầu nhạt."
],
"ref": "14654594",
"quote": "Serial MRI documents a shift from acute mainly T1 hypersignal to permanent T2 hypersignal in globus pallidus within the late neonatal period."
},
{
"kind": "ddx",
"text": [
"Subthalamic rather than thalamic involvement separates kernicterus from ischaemic or metabolic injury.",
"Tổn thương nhân dưới đồi thay vì đồi thị giúp phân biệt vàng da nhân với tổn thương thiếu máu hoặc chuyển hóa."
],
"ref": "14654594",
"quote": "Subthalamic and not thalamic involvement helps to differentiate from ischemic or metabolic disorder."
},
{
"kind": "next",
"text": [
"Normal T1 brightness of the globus pallidus from myelination can mimic acute kernicterus; compare with age and clinical bilirubin.",
"Tăng tín hiệu T1 sinh lý ở nhân cầu nhạt do myelin hóa có thể giống vàng da nhân cấp; đối chiếu với tuổi và bilirubin lâm sàng."
]
},
{
"kind": "ddx",
"text": [
"Hypoxic-ischaemic encephalopathy, posterior reversible encephalopathy, metabolic disease (methylmalonic acidaemia), occipital infarction.",
"Bệnh não thiếu oxy - thiếu máu, hội chứng não sau có hồi phục, bệnh chuyển hóa (toan methylmalonic), nhồi máu vùng chẩm."
]
}
],
"see": []
},
{
"id": "chylothorax",
"region": "chest",
"urgent": 2,
"name": [
"Chylothorax",
"Tràn dưỡng chấp màng phổi"
],
"also": "tràn dưỡng chấp; tràn dịch dưỡng chấp màng phổi; dưỡng chấp sau phẫu thuật tim; chụp bạch huyết cộng hưởng từ; tràn dịch màng phổi bẩm sinh",
"fig": "chylothorax children lymphangiography",
"variants": [
{
"id": "effusion",
"exam": "xr-chest",
"name": [
"Pleural effusion after surgery or at birth",
"Tràn dịch màng phổi sau phẫu thuật hoặc lúc sinh"
],
"set": {
"pleura": [
"{Large|Moderate} {right|left|bilateral} pleural effusion{, with mediastinal shift|}.",
"Tràn dịch màng phổi {phải|trái|hai bên} lượng {nhiều|vừa}{, kèm đẩy lệch trung thất|}."
],
"devices": [
"{Chest drain in place|No chest drain}.",
"{Có ống dẫn lưu ngực|Không có ống dẫn lưu ngực}."
]
},
"drop": [],
"end": [
[
"{Large|Moderate} {right|left|bilateral} pleural effusion; chylothorax is likely in this setting. Pleural fluid triglycerides and cell count.",
"Tràn dịch màng phổi {phải|trái|hai bên} lượng {nhiều|vừa}; trong bệnh cảnh này nhiều khả năng tràn dưỡng chấp. Xét nghiệm triglycerid và tế bào dịch màng phổi."
]
]
},
{
"id": "us",
"exam": "us-chest",
"name": [
"Ultrasound of the effusion",
"Siêu âm dịch màng phổi"
],
"set": {
"pleura": [
"{Right|Left|Bilateral} pleural effusion, depth {depth} mm, {anechoic|with fine echoes}, without septa.",
"Tràn dịch màng phổi {phải|trái|hai bên}, bề dày lớp dịch {depth} mm, {trống âm|có hồi âm mịn}, không có vách."
]
},
"drop": [],
"end": [
[
"{Right|Left|Bilateral} pleural effusion, suitable for drainage.",
"Tràn dịch màng phổi {phải|trái|hai bên}, có thể dẫn lưu."
]
]
},
{
"id": "lymph",
"exam": "mr-chest",
"name": [
"MR lymphangiography",
"Chụp bạch huyết cộng hưởng từ"
],
"set": {
"technique": [
"Dynamic contrast-enhanced MR lymphangiography after injection into groin lymph nodes, with heavily T2-weighted images.",
"Chụp bạch huyết cộng hưởng từ động học có tiêm thuốc vào hạch bẹn, kèm ảnh T2 nặng."
],
"pleura": [
"Thoracic duct {leaks contrast into the {right|left} pleural space at {level}|shows abnormal lymphatic flow into the lung and mediastinum (pulmonary lymphatic perfusion)|is not seen}.",
"Ống ngực {rò thuốc vào khoang màng phổi {phải|trái} ngang {level}|có dòng bạch huyết bất thường vào phổi và trung thất (tưới máu bạch huyết phổi)|không thấy}."
]
},
"drop": [],
"end": [
[
"{Thoracic duct leak at {level}|Abnormal pulmonary lymphatic flow|Thoracic duct not shown}; this guides lymphatic intervention.",
"{Rò ống ngực ngang {level}|Dòng bạch huyết phổi bất thường|Không thấy ống ngực}; kết quả này định hướng can thiệp bạch huyết."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with a growing pleural effusion after heart surgery (above all Fontan or transplant), or a newborn with fluid around the lungs, sometimes found before birth.",
"Trẻ có tràn dịch màng phổi tăng dần sau phẫu thuật tim (nhất là Fontan hoặc ghép tim), hoặc trẻ sơ sinh có dịch quanh phổi, đôi khi phát hiện trước sinh."
]
},
{
"kind": "epi",
"text": [
"Chylothorax followed 3.8% of cardiothoracic operations.",
"Tràn dưỡng chấp xảy ra sau 3,8% ca phẫu thuật tim lồng ngực."
],
"ref": "16242470",
"quote": "there were 48 cases of chylothorax in 1,257 surgeries--an incidence of 3.8%"
},
{
"kind": "epi",
"text": [
"It was commoner after heart transplantation and Fontan operations.",
"Bệnh gặp nhiều hơn sau ghép tim và phẫu thuật Fontan."
],
"ref": "16242470",
"quote": "Incidence of chylothorax was significantly higher with heart transplantation and Fontan procedures."
},
{
"kind": "cut",
"text": [
"Chyle is confirmed by triglycerides above 1.2 mmol/L and over 1000 cells/mL, mostly lymphocytes.",
"Dưỡng chấp được xác định khi triglycerid trên 1,2 mmol/L và trên 1000 tế bào/mL, chủ yếu lympho."
],
"ref": "22682519",
"quote": "is confirmed by the presence of a triglyceride level greater than 1.2 mmol/L and more than 1000 cells/mL, with lymphocyte predominance"
},
{
"kind": "next",
"text": [
"Nutritional measures are the mainstay of treatment after surgery.",
"Biện pháp dinh dưỡng là nền tảng điều trị sau phẫu thuật."
],
"ref": "16242470",
"quote": "Nutritional strategies remain the cornerstone for management of postoperative chylothorax."
},
{
"kind": "cut",
"text": [
"Dynamic contrast MR lymphangiography images the central lymphatic channels.",
"Chụp bạch huyết cộng hưởng từ động học cho thấy các kênh bạch huyết trung tâm."
],
"ref": "32471538",
"quote": "Dynamic contrast-enhanced magnetic resonance lymphangiography is a novel technique to image central conducting lymphatics."
},
{
"kind": "trap",
"text": [
"Most congenital cases resolve even without lymphatic imaging.",
"Phần lớn ca bẩm sinh tự hết kể cả khi không chụp hệ bạch huyết."
],
"ref": "28351595",
"quote": "Most cases of CC resolve with time even without specific lymphatic system studies to identify the exact pathology."
},
{
"kind": "ddx",
"text": [
"Parapneumonic effusion or empyema, haemothorax, heart failure, malposition of a central line into the pleura, lymphatic malformation.",
"Tràn dịch cận viêm phổi hoặc mủ màng phổi, tràn máu màng phổi, suy tim, catheter trung tâm lạc vào màng phổi, dị dạng bạch huyết."
]
}
],
"see": []
},
{
"id": "tapvr",
"region": "heart",
"urgent": 3,
"name": [
"Total anomalous pulmonary venous return",
"Bất thường hồi lưu tĩnh mạch phổi toàn phần"
],
"also": "bất thường hồi lưu tĩnh mạch phổi toàn phần; TAPVR; TAPVC; tắc nghẽn tĩnh mạch phổi; hình người tuyết; tím sơ sinh",
"fig": "total anomalous pulmonary venous return CT echocardiography",
"variants": [
{
"id": "echo",
"exam": "echo",
"name": [
"Echocardiography",
"Siêu âm tim"
],
"set": {
"situs": [
"Situs solitus, levocardia. No pulmonary vein enters the left atrium; the veins join a confluence behind the left atrium draining {up a vertical vein to the innominate vein (supracardiac)|into the coronary sinus (cardiac)|down through the diaphragm to the portal system (infracardiac)|by more than one route (mixed)}.",
"Phủ tạng bình thường, tim bên trái. Không có tĩnh mạch phổi đổ vào nhĩ trái; các tĩnh mạch hợp thành ống góp sau nhĩ trái, dẫn lưu {lên tĩnh mạch đứng vào thân tĩnh mạch cánh tay đầu (trên tim)|vào xoang vành (tại tim)|xuống qua cơ hoành vào hệ cửa (dưới tim)|theo nhiều đường (hỗn hợp)}."
],
"atrial": [
"Atrial septal communication with right-to-left flow, {unrestrictive|restrictive}.",
"Thông liên nhĩ, dòng phải - trái, {không hạn chế|hạn chế}."
],
"chambers": [
"Right heart dilated; left heart small. Flow in the draining vein {laminar|turbulent and continuous, peak velocity {v} m/s (obstructed)}.",
"Tim phải giãn; tim trái nhỏ. Dòng trong tĩnh mạch dẫn lưu {đều|xoáy, liên tục, vận tốc đỉnh {v} m/s (tắc nghẽn)}."
]
},
"drop": [],
"end": [
[
"Total anomalous pulmonary venous return, {supracardiac|cardiac|infracardiac|mixed} type, {unobstructed|obstructed}. Urgent surgical review.",
"Bất thường hồi lưu tĩnh mạch phổi toàn phần, thể {trên tim|tại tim|dưới tim|hỗn hợp}, {không tắc nghẽn|có tắc nghẽn}. Hội chẩn phẫu thuật khẩn."
]
]
},
{
"id": "ct",
"exam": "ct-chest",
"name": [
"CT angiography",
"Chụp CLVT mạch máu"
],
"set": {
"technique": [
"ECG-gated CT angiography, paediatric low-dose protocol.",
"Chụp CLVT mạch máu có đồng bộ điện tim, quy trình liều thấp cho trẻ em."
],
"mediastinum": [
"{All four|Three} pulmonary veins join a confluence that drains through a {vertical vein to the innominate vein|channel to the coronary sinus|descending vein to the portal vein}; {narrowing of {d} mm at {level}|no narrowing}.",
"{Cả bốn|Ba} tĩnh mạch phổi hợp thành ống góp dẫn lưu qua {tĩnh mạch đứng vào thân tĩnh mạch cánh tay đầu|kênh vào xoang vành|tĩnh mạch đi xuống vào tĩnh mạch cửa}; {hẹp {d} mm ngang {level}|không hẹp}."
],
"lungs": [
"{Interstitial oedema with septal lines|Lungs clear}.",
"{Phù kẽ kèm đường vách|Phổi sạch}."
]
},
"drop": [],
"end": [
[
"Anatomy of anomalous pulmonary venous return, {with obstruction at {level}|without obstruction}.",
"Giải phẫu bất thường hồi lưu tĩnh mạch phổi, {có tắc nghẽn ngang {level}|không tắc nghẽn}."
]
]
},
{
"id": "xr",
"exam": "xr-chest",
"name": [
"Chest radiograph",
"X quang ngực"
],
"set": {
"heart": [
"{Wide upper mediastinum with cardiomegaly (snowman shape)|Small heart}; cardiothoracic ratio {ctr}.",
"{Trung thất trên rộng kèm tim to (hình người tuyết)|Tim nhỏ}; chỉ số tim ngực {ctr}."
],
"lungs": [
"{Increased pulmonary blood flow|Diffuse interstitial oedema with fine reticular pattern (obstructed veins)}.",
"{Tăng tuần hoàn phổi|Phù kẽ lan tỏa dạng lưới mịn (tĩnh mạch tắc nghẽn)}."
]
},
"drop": [],
"end": [
[
"{Snowman heart with increased flow, in keeping with supracardiac anomalous venous return|Small heart with pulmonary oedema, suggesting obstructed anomalous venous return}.",
"{Tim hình người tuyết kèm tăng tuần hoàn phổi, phù hợp bất thường hồi lưu tĩnh mạch thể trên tim|Tim nhỏ kèm phù phổi, gợi ý bất thường hồi lưu tĩnh mạch có tắc nghẽn}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A newborn who is blue and breathless, sometimes with lung oedema mistaken for lung disease; or an infant with poor growth and a large right heart.",
"Trẻ sơ sinh tím và khó thở, đôi khi phù phổi bị nhầm với bệnh phổi; hoặc nhũ nhi chậm lớn, tim phải to."
]
},
{
"kind": "epi",
"text": [
"Supracardiac connection was commonest, then infracardiac, cardiac and mixed.",
"Thể trên tim thường gặp nhất, sau đó là dưới tim, tại tim và hỗn hợp."
],
"ref": "21135364",
"quote": "Of 422 live-born cases, 205 (48.6%) had supracardiac, 110 (26.1%) had infracardiac, 67 (15.9%) had cardiac, and 37 (8.8%) had mixed connections."
},
{
"kind": "trap",
"text": [
"Hypoplastic or narrow pulmonary veins and no common confluence predicted obstruction after repair.",
"Tĩnh mạch phổi thiểu sản hoặc hẹp và không có ống góp chung dự báo tắc nghẽn sau mổ."
],
"ref": "21135364",
"quote": "Risk factors for postoperative PVO comprised preoperative hypoplastic/stenotic pulmonary veins and absence of a common confluence."
},
{
"kind": "cut",
"text": [
"The snowman heart is the classic radiograph sign of total anomalous pulmonary venous return.",
"Tim hình người tuyết là dấu hiệu X quang kinh điển của bất thường hồi lưu tĩnh mạch phổi toàn phần."
],
"ref": "17848694",
"quote": "snowman (total anomalous pulmonary venous return)"
},
{
"kind": "next",
"text": [
"CT angiography showed the venous anatomy correctly in 96.4% at low radiation dose.",
"CLVT mạch máu cho thấy đúng giải phẫu tĩnh mạch ở 96,4% với liều tia thấp."
],
"ref": "34278867",
"quote": "Of the 28 studies with subsequent intervention, MDCTA accurately diagnosed the anomalous pulmonary venous anatomy in 27 (96.4%) patients."
},
{
"kind": "trap",
"text": [
"Even mild obstruction before surgery raises the risk of obstruction after.",
"Ngay cả tắc nghẽn nhẹ trước mổ cũng làm tăng nguy cơ tắc nghẽn sau mổ."
],
"ref": "30885849",
"quote": "Even mild preoperative obstruction is a risk factor for postoperative obstruction."
},
{
"kind": "cut",
"text": [
"Mixed type is an independent risk factor for postoperative obstruction.",
"Thể hỗn hợp là yếu tố nguy cơ độc lập của tắc nghẽn sau mổ."
],
"ref": "30885849",
"quote": "Mixed-type TAPVC is an independent risk factor for postoperative obstruction, particularly in patients with isolated TAPVC."
},
{
"kind": "ddx",
"text": [
"Persistent pulmonary hypertension of the newborn, respiratory distress syndrome, hypoplastic left heart, pulmonary vein stenosis, partial anomalous venous return (scimitar).",
"Tăng áp phổi tồn tại ở trẻ sơ sinh, hội chứng suy hô hấp, thiểu sản tim trái, hẹp tĩnh mạch phổi, bất thường hồi lưu tĩnh mạch bán phần (scimitar)."
]
}
],
"see": []
},
{
"id": "pulmonary-hypertension",
"region": "heart",
"urgent": 2,
"name": [
"Pulmonary hypertension in children",
"Tăng áp phổi ở trẻ em"
],
"also": "tăng áp động mạch phổi; tăng áp phổi trẻ em; vách liên thất dẹt; chỉ số lệch tâm; TAPSE; tỉ lệ động mạch phổi / động mạch chủ",
"fig": "pediatric pulmonary hypertension echocardiography CT",
"variants": [
{
"id": "echo",
"exam": "echo",
"name": [
"Echocardiography",
"Siêu âm tim"
],
"set": {
"chambers": [
"Right ventricle and right atrium dilated; right ventricular wall thickened.",
"Thất phải và nhĩ phải giãn; thành thất phải dày."
],
"ventricular": [
"Ventricular septum flattened in {systole|systole and diastole}, end-systolic eccentricity index {ratio}.",
"Vách liên thất dẹt thì {tâm thu|tâm thu và tâm trương}, chỉ số lệch tâm cuối tâm thu {ratio}."
],
"function": [
"Tricuspid regurgitation peak velocity {v} m/s; TAPSE {d} mm ({normal|reduced}); estimated pulmonary pressure {below half|half to full|above} systemic.",
"Vận tốc đỉnh hở van ba lá {v} m/s; TAPSE {d} mm ({bình thường|giảm}); áp lực phổi ước tính {dưới một nửa|từ một nửa đến bằng|trên} áp lực hệ thống."
]
},
"drop": [],
"end": [
[
"Pulmonary hypertension, estimated {below half|half to full|above} systemic, right ventricular function {preserved|reduced}. Cardiac catheterisation to confirm.",
"Tăng áp phổi, ước tính {dưới một nửa|từ một nửa đến bằng|trên} áp lực hệ thống, chức năng thất phải {bảo tồn|giảm}. Thông tim để xác định."
]
]
},
{
"id": "ct",
"exam": "ct-chest",
"name": [
"CT findings",
"Hình ảnh CLVT"
],
"set": {
"mediastinum": [
"Main pulmonary artery {d} mm, ascending aorta {d2} mm, ratio {ratio}; right ventricle dilated{; contrast reflux into the hepatic veins|}.",
"Thân động mạch phổi {d} mm, động mạch chủ lên {d2} mm, tỉ lệ {ratio}; thất phải giãn{; thuốc trào ngược vào tĩnh mạch gan|}."
],
"lungs": [
"{Mosaic attenuation|Centrilobular ground-glass nodules|Lungs normal}.",
"{Tỉ trọng khảm|Nốt kính mờ trung tâm tiểu thùy|Phổi bình thường}."
]
},
"drop": [],
"end": [
[
"Signs of pulmonary hypertension: main pulmonary artery to aorta ratio {ratio}{, with mosaic attenuation|, with centrilobular nodules|}.",
"Dấu hiệu tăng áp phổi: tỉ lệ thân động mạch phổi / động mạch chủ {ratio}{, kèm tỉ trọng khảm|, kèm nốt trung tâm tiểu thùy|}."
]
]
},
{
"id": "followup",
"exam": "echo",
"name": [
"Follow-up on treatment",
"Theo dõi điều trị"
],
"set": {
"ventricular": [
"Septal flattening {less than|the same as|worse than} on {date}.",
"Vách liên thất dẹt {ít hơn|như|nhiều hơn} so với ngày {date}."
],
"function": [
"TAPSE {d} mm; tricuspid regurgitation peak velocity {v} m/s; {no pericardial effusion|pericardial effusion}.",
"TAPSE {d} mm; vận tốc đỉnh hở van ba lá {v} m/s; {không tràn dịch màng ngoài tim|có tràn dịch màng ngoài tim}."
]
},
"drop": [],
"end": [
[
"Pulmonary hypertension {improving|stable|worse} compared with {date}{|; pericardial effusion is a poor sign}.",
"Tăng áp phổi {cải thiện|ổn định|nặng hơn} so với ngày {date}{|; tràn dịch màng ngoài tim là dấu hiệu xấu}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with breathlessness on exercise, fainting, chest pain or fatigue, or with lung disease, congenital heart disease, sickle cell disease or a syndrome such as Down syndrome.",
"Trẻ khó thở khi gắng sức, ngất, đau ngực hoặc mệt, hoặc có bệnh phổi, bệnh tim bẩm sinh, bệnh hồng cầu hình liềm hay hội chứng như Down."
]
},
{
"kind": "cut",
"text": [
"Children with pulmonary arterial hypertension had a higher pulmonary artery to aorta ratio (1.46 vs 1.11).",
"Trẻ tăng áp động mạch phổi có tỉ lệ động mạch phổi / động mạch chủ cao hơn (1,46 so với 1,11)."
],
"ref": "27194438",
"quote": "Children with documented primary pulmonary arterial hypertension have a significantly higher ratio of MPA to ascending aorta (1.46) than children without pulmonary arterial hypertension (1.11)."
},
{
"kind": "next",
"text": [
"A CT ratio of 1.3 should raise suspicion of pulmonary arterial hypertension.",
"Tỉ lệ 1,3 trên CLVT cần nghĩ đến tăng áp động mạch phổi."
],
"ref": "27194438",
"quote": "A CT-measured ratio of MPA to ascending aorta of 1.3 should raise the suspicion of pulmonary arterial hypertension in children."
},
{
"kind": "trap",
"text": [
"The normal ratio in children is a little above 1, so a slightly larger artery is not abnormal.",
"Tỉ lệ bình thường ở trẻ em hơi trên 1, nên động mạch phổi lớn hơn một chút không phải bất thường."
],
"ref": "26587940",
"quote": "The demonstration of an MPA segment that is slightly larger than the AA in children undergoing MDCT should not suggest a diagnosis of pulmonary arterial hypertension."
},
{
"kind": "cut",
"text": [
"An end-systolic eccentricity index of 1.16 best identified pulmonary hypertension.",
"Chỉ số lệch tâm cuối tâm thu 1,16 xác định tăng áp phổi tốt nhất."
],
"ref": "32408829",
"quote": "End-systolic EI of 1.16 best identified the presence of PH, whereas a maximal EI of 1.42 and 1.94 best identified half-systemic and systemic PH, respectively."
},
{
"kind": "cut",
"text": [
"Children with pulmonary hypertension had lower TAPSE and right ventricular function.",
"Trẻ tăng áp phổi có TAPSE và chức năng thất phải thấp hơn."
],
"ref": "28950335",
"quote": "PH patients had higher RV volumes, lower RV EF, lower free wall and septal RVLS, lower TAPSE, and lower FAC compared with normal controls (all P < 0.001)."
},
{
"kind": "next",
"text": [
"Right ventricular function measures predict outcome in children with pulmonary hypertension.",
"Các chỉ số chức năng thất phải dự báo kết cục ở trẻ tăng áp phổi."
],
"ref": "28950335",
"quote": "3D RV EF, volumes, FAC, and free wall RV strain serve as outcome predictors for paediatric PH patients."
},
{
"kind": "ddx",
"text": [
"Left heart disease with raised left atrial pressure, an unrepaired shunt, chronic thromboembolism, pulmonary vein stenosis, isolated right ventricular dilatation from volume load.",
"Bệnh tim trái tăng áp nhĩ trái, luồng thông chưa sửa, thuyên tắc mạn, hẹp tĩnh mạch phổi, giãn thất phải đơn thuần do quá tải thể tích."
]
}
],
"see": []
},
{
"id": "hlhs",
"region": "heart",
"urgent": 3,
"name": [
"Hypoplastic left heart syndrome and the Fontan circulation",
"Hội chứng thiểu sản tim trái và tuần hoàn Fontan"
],
"also": "thiểu sản tim trái; HLHS; phẫu thuật Norwood; Glenn; Fontan; vách liên nhĩ hạn chế; bệnh gan liên quan Fontan; FALD",
"fig": "hypoplastic left heart syndrome echocardiography Fontan liver",
"variants": [
{
"id": "newborn",
"exam": "echo",
"name": [
"Newborn echocardiography",
"Siêu âm tim sơ sinh"
],
"set": {
"chambers": [
"Left ventricle {small and thick-walled|not seen (slit-like)}; mitral valve {stenotic|atretic}; right ventricle dilated and supports the systemic circulation.",
"Thất trái {nhỏ, thành dày|không thấy (dạng khe)}; van hai lá {hẹp|teo}; thất phải giãn và đảm nhận tuần hoàn hệ thống."
],
"outflow": [
"Aortic valve {stenotic|atretic}; ascending aorta {d} mm, filled backwards from the duct.",
"Van động mạch chủ {hẹp|teo}; động mạch chủ lên {d} mm, được tưới ngược từ ống động mạch."
],
"atrial": [
"Atrial septum {unrestrictive|restrictive, mean gradient {pg} mmHg|intact}.",
"Vách liên nhĩ {không hạn chế|hạn chế, chênh áp trung bình {pg} mmHg|kín}."
],
"arch": [
"Arterial duct large with right-to-left flow.",
"Ống động mạch lớn, dòng phải - trái."
]
},
"drop": [],
"end": [
[
"Hypoplastic left heart syndrome, duct-dependent{|; restrictive atrial septum, an emergency|; intact atrial septum, an emergency}. Keep the duct open; surgical team.",
"Hội chứng thiểu sản tim trái, phụ thuộc ống động mạch{|; vách liên nhĩ hạn chế, cấp cứu|; vách liên nhĩ kín, cấp cứu}. Duy trì ống động mạch; báo nhóm phẫu thuật."
]
]
},
{
"id": "staged",
"exam": "echo",
"name": [
"After staged palliation",
"Sau các thì phẫu thuật tạm thời"
],
"set": {
"outflow": [
"{Norwood reconstruction|Bidirectional Glenn connection|Total cavopulmonary (Fontan) connection} in place; {no arch obstruction|arch gradient {pg} mmHg}.",
"{Tái tạo Norwood|Nối Glenn hai chiều|Nối tĩnh mạch chủ - phổi toàn phần (Fontan)} tồn tại; {không tắc nghẽn quai|chênh áp quai {pg} mmHg}."
],
"valves": [
"Tricuspid regurgitation {mild|moderate|severe}.",
"Hở van ba lá {nhẹ|vừa|nặng}."
],
"function": [
"Systemic right ventricular function {preserved|reduced}.",
"Chức năng thất phải hệ thống {bảo tồn|giảm}."
]
},
"drop": [],
"end": [
[
"{Norwood|Glenn|Fontan} stage, {no arch obstruction|arch obstruction}, systemic ventricle {preserved|reduced}.",
"Thì {Norwood|Glenn|Fontan}, {không tắc nghẽn quai|có tắc nghẽn quai}, thất hệ thống {bảo tồn|giảm}."
]
]
},
{
"id": "liver",
"exam": "us-abdomen",
"name": [
"Liver after Fontan",
"Gan sau phẫu thuật Fontan"
],
"set": {
"liver": [
"Liver {enlarged with heterogeneous echotexture and a nodular surface|enlarged, homogeneous}; hepatic veins dilated; {no focal lesion|focal lesion {size} mm in segment {seg}}.",
"Gan {to, cấu trúc không đồng nhất, bờ dạng nốt|to, đồng nhất}; tĩnh mạch gan giãn; {không có tổn thương khu trú|tổn thương khu trú {size} mm ở hạ phân thùy {seg}}."
],
"spleen": [
"Spleen {enlarged, {len} mm|normal size}.",
"Lách {to, {len} mm|kích thước bình thường}."
]
},
"drop": [],
"end": [
[
"Fontan-associated liver disease{|, without signs of cirrhosis}{|, with a focal lesion that needs MRI}.",
"Bệnh gan liên quan Fontan{|, chưa có dấu hiệu xơ gan}{|, kèm tổn thương khu trú cần chụp cộng hưởng từ}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A fetus or newborn with a small left heart, or a newborn who collapses as the duct closes; older children after Norwood, Glenn and Fontan operations.",
"Thai hoặc trẻ sơ sinh có tim trái nhỏ, hoặc trẻ sơ sinh trụy mạch khi ống động mạch đóng; trẻ lớn hơn sau phẫu thuật Norwood, Glenn và Fontan."
]
},
{
"kind": "epi",
"text": [
"Palliation is staged: Norwood in the first week, cavopulmonary connection at 4 to 6 months, and Fontan at 2 to 4 years.",
"Phẫu thuật tạm thời theo từng thì: Norwood trong tuần đầu, nối tĩnh mạch chủ - phổi lúc 4 đến 6 tháng, và Fontan lúc 2 đến 4 tuổi."
],
"ref": "30223915",
"quote": "Norwood (or hybrid) in the 1st week of life, superior cavopulmonary connection at 4-6 months of life, and finally total cavopulmonary connection (Fontan) at 2-4 years of age"
},
{
"kind": "next",
"text": [
"Prenatal diagnosis helps counselling, and some fetuses may be candidates for in utero intervention.",
"Chẩn đoán trước sinh giúp tư vấn, và một số thai có thể được can thiệp trong tử cung."
],
"ref": "30223915",
"quote": "Prenatal diagnosis of hypoplastic left heart syndrome will aid in counselling of parents, and selected fetuses may be candidates for in utero intervention."
},
{
"kind": "trap",
"text": [
"An intact or very restrictive atrial septum is highly lethal.",
"Vách liên nhĩ kín hoặc hạn chế nặng có tỉ lệ tử vong rất cao."
],
"ref": "15136496",
"quote": "Hypoplastic left heart syndrome (HLHS) with intact or very restrictive atrial septum is a highly lethal combination."
},
{
"kind": "cut",
"text": [
"Liver fibrosis is universal after the Fontan operation.",
"Xơ hóa gan gặp ở mọi trường hợp sau phẫu thuật Fontan."
],
"ref": "30928109",
"quote": "Liver fibrosis is a universal feature following the Fontan operation."
},
{
"kind": "next",
"text": [
"Suspected cirrhosis calls for liver cancer surveillance and variceal assessment.",
"Nghi xơ gan cần theo dõi ung thư gan và đánh giá giãn tĩnh mạch."
],
"ref": "30928109",
"quote": "Patients with suspected liver cirrhosis should be enrolled into HCC surveillance and require endoscopic variceal assessment."
},
{
"kind": "cut",
"text": [
"Fontan liver disease includes congestion, fibrosis, portal hypertension and focal lesions, some malignant.",
"Bệnh gan Fontan gồm sung huyết, xơ hóa, tăng áp cửa và tổn thương khu trú, một số ác tính."
],
"ref": "32809067",
"quote": "manifests as hepatic congestion and fibrosis, portal hypertension, and development of focal liver lesions, including malignant tumors"
},
{
"kind": "ddx",
"text": [
"Critical aortic stenosis, coarctation with a small left heart, unbalanced atrioventricular septal defect, Shone complex.",
"Hẹp van động mạch chủ nặng, hẹp eo động mạch chủ kèm tim trái nhỏ, thông sàn nhĩ thất không cân bằng, phức hợp Shone."
]
}
],
"see": []
},
{
"id": "spinal-cord-tumour",
"region": "neuro",
"urgent": 2,
"name": [
"Spinal cord tumours in children",
"U tủy sống ở trẻ em"
],
"also": "u tủy sống trong tủy; u tế bào hình sao tủy; u màng não thất tủy; u hạch thần kinh đệm; rỗng tủy; dấu hiệu mũ",
"fig": "pediatric intramedullary spinal cord tumor MRI",
"variants": [
{
"id": "astro",
"exam": "mr-spine",
"name": [
"Astrocytoma pattern",
"Hình ảnh gợi ý u tế bào hình sao"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR, after contrast; whole spine and brain.",
"Chuỗi T1 và T2 mặt cắt dọc và ngang, STIR, sau tiêm thuốc; toàn bộ cột sống và não."
],
"cord": [
"Expansile {eccentric|central} intramedullary mass from {level} to {level2}, high T2 signal with {patchy|no} enhancement{, and tumour cysts|}; {no|small} syrinx.",
"Khối trong tủy làm phồng tủy, {lệch tâm|trung tâm}, từ {level} đến {level2}, tăng tín hiệu T2, ngấm thuốc {dạng mảng|không ngấm}{, kèm nang u|}; {không có|có ít} rỗng tủy."
],
"vertebrae": [
"{Canal widened with scalloping of the vertebral bodies|Vertebrae normal}.",
"{Ống sống rộng, thân đốt sống bị lõm bờ sau|Đốt sống bình thường}."
]
},
"drop": [],
"end": [
[
"Intramedullary tumour from {level} to {level2}, most likely an astrocytoma. Neurosurgical review.",
"U trong tủy từ {level} đến {level2}, nhiều khả năng u tế bào hình sao. Hội chẩn phẫu thuật thần kinh."
]
]
},
{
"id": "ependymoma",
"exam": "mr-spine",
"name": [
"Ependymoma pattern",
"Hình ảnh gợi ý u màng não thất"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR, after contrast; whole spine and brain.",
"Chuỗi T1 và T2 mặt cắt dọc và ngang, STIR, sau tiêm thuốc; toàn bộ cột sống và não."
],
"cord": [
"Central, well-defined enhancing intramedullary mass from {level} to {level2}{, with a dark haemosiderin rim at its poles (cap sign)|}; syrinx above and below.",
"Khối trong tủy ở trung tâm, bờ rõ, ngấm thuốc, từ {level} đến {level2}{, có viền hemosiderin tối ở hai cực (dấu hiệu mũ)|}; rỗng tủy phía trên và dưới."
]
},
"drop": [],
"end": [
[
"Intramedullary tumour from {level} to {level2}, features favour an ependymoma. Neurosurgical review.",
"U trong tủy từ {level} đến {level2}, đặc điểm nghiêng về u màng não thất. Hội chẩn phẫu thuật thần kinh."
]
]
},
{
"id": "post",
"exam": "mr-spine",
"name": [
"After resection",
"Sau phẫu thuật cắt u"
],
"set": {
"technique": [
"Sagittal and axial T1 and T2, STIR{, after contrast|}.",
"Các chuỗi xung T1, T2 đứng dọc và cắt ngang, STIR{, sau tiêm thuốc đối quang từ|}."
],
"cord": [
"Postoperative change from {level} to {level2}; {no residual enhancing tumour|residual enhancing tumour {size} mm}; syrinx {smaller|unchanged}.",
"Thay đổi sau mổ từ {level} đến {level2}; {không còn u ngấm thuốc|còn u ngấm thuốc {size} mm}; rỗng tủy {nhỏ lại|không đổi}."
],
"vertebrae": [
"Laminectomy or laminoplasty at {level} to {level2}; {alignment preserved|kyphosis developing}.",
"Cắt hoặc tạo hình cung sau từ {level} đến {level2}; {trục cột sống bảo tồn|đang gù}."
]
},
"drop": [],
"end": [
[
"{No residual tumour|Residual tumour}{|; postoperative kyphosis}.",
"{Không còn u|Còn u}{|; gù sau mổ}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with back or neck pain, often at night, weakness, gait change, scoliosis or torticollis, or bladder problems.",
"Trẻ đau lưng hoặc cổ, thường về đêm, yếu chi, thay đổi dáng đi, vẹo cột sống hoặc vẹo cổ, hoặc rối loạn tiểu tiện."
]
},
{
"kind": "epi",
"text": [
"Low-grade astrocytomas predominate in children; ependymomas increase with age.",
"U tế bào hình sao độ thấp chiếm ưu thế ở trẻ em; u màng não thất tăng theo tuổi."
],
"ref": "11016739",
"quote": "Low-grade astrocytomas predominate; ependymomas increase in frequency with ascending age and become the most frequent IMSCT in adults."
},
{
"kind": "epi",
"text": [
"Gangliogliomas make up nearly a third of tumours under 3 years of age.",
"U hạch thần kinh đệm chiếm gần một phần ba số u ở trẻ dưới 3 tuổi."
],
"ref": "11016739",
"quote": "Gangliogliomas are very rare in adults but comprise nearly thirty percent of tumors in children under three years of age."
},
{
"kind": "cut",
"text": [
"The cervical spine is most often affected.",
"Cột sống cổ hay bị nhất."
],
"ref": "11016739",
"quote": "The cervical spine is the region of the spine most affected."
},
{
"kind": "cut",
"text": [
"Central location, haemorrhage, cap sign and syrinx favoured ependymoma.",
"Vị trí trung tâm, xuất huyết, dấu hiệu mũ và rỗng tủy nghiêng về u màng não thất."
],
"ref": "24034546",
"quote": "Central location, presence of enhancement, diffuse enhancement, syringohydromyelia, haemorrhage, and cap sign were more frequently observed in ependymoma."
},
{
"kind": "cut",
"text": [
"Ependymomas were mostly central and astrocytomas mostly eccentric.",
"U màng não thất phần lớn ở trung tâm và u tế bào hình sao phần lớn lệch tâm."
],
"ref": "37391969",
"quote": "While considering axial location ependymomas are mostly 17(89.5%) central and astrocytomas 5(62.5%) are eccentric in location."
},
{
"kind": "next",
"text": [
"Watch for spinal deformity: about a third of children need stabilisation.",
"Theo dõi biến dạng cột sống: khoảng một phần ba trẻ cần cố định."
],
"ref": "12908118",
"quote": "Spinal deformity is a concern in these patients since 35% of children may require a stabilization procedure."
},
{
"kind": "ddx",
"text": [
"Transverse myelitis or MOG antibody disease, demyelination, syrinx without tumour, cord infarct, metastatic seeding from a brain tumour.",
"Viêm tủy ngang hoặc bệnh kháng thể MOG, bệnh mất myelin, rỗng tủy không có u, nhồi máu tủy, gieo rắc di căn từ u não."
]
}
],
"see": []
},
{
"id": "laryngeal-airway",
"region": "airway",
"urgent": 2,
"name": [
"Laryngeal and subglottic airway disease",
"Bệnh thanh quản và hạ thanh môn"
],
"also": "mềm sụn thanh quản; hẹp hạ thanh môn; u máu hạ thanh môn; thở rít; phân độ Myer-Cotton; chiếu đường thở",
"fig": "laryngomalacia subglottic stenosis hemangioma children",
"variants": [
{
"id": "subglottic",
"exam": "xr-neck",
"name": [
"Subglottic narrowing",
"Hẹp hạ thanh môn"
],
"set": {
"technique": [
"Frontal and lateral views of the neck, in inspiration.",
"Phim thẳng và nghiêng cổ, thì hít vào."
],
"subglottis": [
"{Fixed symmetric narrowing of the subglottic airway over {len} mm|Asymmetric soft tissue swelling on the {right|left} subglottic wall} that does not change with breathing.",
"{Hẹp hạ thanh môn đối xứng, cố định trên đoạn {len} mm|Phồng mô mềm không đối xứng ở thành hạ thanh môn {phải|trái}} không thay đổi theo nhịp thở."
]
},
"drop": [],
"end": [
[
"{Fixed subglottic narrowing, suggesting subglottic stenosis|Asymmetric subglottic mass, suggesting a subglottic haemangioma}. Airway endoscopy.",
"{Hẹp hạ thanh môn cố định, gợi ý hẹp hạ thanh môn|Khối hạ thanh môn không đối xứng, gợi ý u máu hạ thanh môn}. Nội soi đường thở."
]
]
},
{
"id": "fluoro",
"exam": "fluoro",
"name": [
"Airway fluoroscopy",
"Chiếu đường thở"
],
"set": {
"technique": [
"Fluoroscopy of the airway in frontal and lateral projections during quiet breathing and crying, no contrast. Fluoroscopy time {time} s.",
"Chiếu đường thở hướng thẳng và nghiêng khi thở êm và khi khóc, không dùng thuốc cản quang. Thời gian chiếu {time} s."
],
"finding": [
"{Collapse of the trachea by more than half on expiration (tracheomalacia)|Supraglottic tissue collapsing into the airway on inspiration|No dynamic narrowing}.",
"{Khí quản xẹp hơn một nửa khi thở ra (nhuyễn khí quản)|Mô trên thanh môn sập vào đường thở khi hít vào|Không có hẹp động}."
],
"passage": [
"Subglottic airway {normal|narrow}.",
"Hạ thanh môn {bình thường|hẹp}."
]
},
"drop": [],
"end": [
[
"{Dynamic tracheal collapse in keeping with tracheomalacia|Supraglottic collapse in keeping with laryngomalacia|No dynamic narrowing}. A normal study does not exclude disease; endoscopy if symptoms persist.",
"{Xẹp khí quản động, phù hợp nhuyễn khí quản|Xẹp trên thanh môn, phù hợp mềm sụn thanh quản|Không có hẹp động}. Kết quả bình thường không loại trừ bệnh; nội soi nếu triệu chứng kéo dài."
]
]
},
{
"id": "ct",
"exam": "ct-neck",
"name": [
"CT of the airway",
"CLVT đường thở"
],
"set": {
"technique": [
"CT of the neck and upper chest {after contrast|without contrast}, low-dose protocol, with airway reformats.",
"CLVT cổ và ngực trên {sau tiêm thuốc|không tiêm thuốc}, quy trình liều thấp, tái tạo đường thở."
],
"airway": [
"{Enhancing soft tissue mass {size} mm on the {right|left} subglottic wall, narrowing the lumen by about {pct}%|Concentric subglottic narrowing to {d} mm over {len} mm}; {no extension beyond the larynx|extension into the neck soft tissue}.",
"{Khối mô mềm ngấm thuốc {size} mm ở thành hạ thanh môn {phải|trái}, làm hẹp lòng khoảng {pct}%|Hẹp hạ thanh môn đồng tâm còn {d} mm trên đoạn {len} mm}; {không lan ra ngoài thanh quản|lan vào mô mềm vùng cổ}."
]
},
"drop": [],
"end": [
[
"{Subglottic haemangioma|Subglottic stenosis}{|, extending outside the larynx}.",
"{U máu hạ thanh môn|Hẹp hạ thanh môn}{|, lan ra ngoài thanh quản}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant with noisy breathing, worse when feeding, crying or lying on the back; a child who had a breathing tube for a long time; a baby with a facial haemangioma in a beard distribution.",
"Nhũ nhi thở ồn, nặng hơn khi bú, khóc hoặc nằm ngửa; trẻ từng đặt nội khí quản lâu; trẻ có u máu ở mặt phân bố vùng râu."
]
},
{
"kind": "epi",
"text": [
"Laryngomalacia is the commonest cause of stridor in infants.",
"Mềm sụn thanh quản là nguyên nhân thường gặp nhất gây thở rít ở nhũ nhi."
],
"ref": "23905826",
"quote": "Laryngomalacia is the most common cause of stridor in infants."
},
{
"kind": "next",
"text": [
"Most laryngomalacia is mild and resolves; severe symptoms need investigation.",
"Phần lớn mềm sụn thanh quản nhẹ và tự khỏi; triệu chứng nặng cần thăm dò."
],
"ref": "23905826",
"quote": "Most cases of laryngomalacia are mild and self-resolve, but severe symptoms require investigation and intervention."
},
{
"kind": "cut",
"text": [
"Longer intubation was a significant risk factor for subglottic stenosis.",
"Đặt nội khí quản lâu hơn là yếu tố nguy cơ đáng kể của hẹp hạ thanh môn."
],
"ref": "31883152",
"quote": "The duration of intubation was found to be a significant risk factor for SGS development."
},
{
"kind": "epi",
"text": [
"Only 1.7% of infantile haemangiomas were subglottic.",
"Chỉ 1,7% u máu nhũ nhi nằm ở hạ thanh môn."
],
"ref": "30174006",
"quote": "Analysis of 761 cases of infantile hemangiomas demonstrated only 13 patients with subglottic hemangiomas (1.7%)."
},
{
"kind": "trap",
"text": [
"Many subglottic haemangiomas had no skin haemangioma at all.",
"Nhiều u máu hạ thanh môn hoàn toàn không có u máu ngoài da."
],
"ref": "30174006",
"quote": "Of those 13 patients, only 4 patients (30%) had BD while 2 patients (15%) had other cutaneous hemangiomas and 7 patients (55%) had no cutaneous hemangiomas."
},
{
"kind": "trap",
"text": [
"Airway fluoroscopy has poor sensitivity but excellent specificity.",
"Chiếu đường thở có độ nhạy kém nhưng độ đặc hiệu rất tốt."
],
"ref": "41545630",
"quote": "Airway fluoroscopy has poor sensitivity, but excellent specificity as a diagnostic test."
},
{
"kind": "cut",
"text": [
"Fluoroscopy was least sensitive for supraglottic and subglottic disease.",
"Chiếu đường thở kém nhạy nhất với bệnh trên thanh môn và hạ thanh môn."
],
"ref": "41545630",
"quote": "Sensitivity and specificity were 12%/99%, 12%/98%, 44%/96%, and 39%/100% respectively for pathology at the level of the supraglottis, subglottis, trachea, and bronchi."
},
{
"kind": "ddx",
"text": [
"Croup, vocal cord paralysis, vascular ring, laryngeal web or cyst, foreign body, recurrent respiratory papillomatosis.",
"Viêm thanh khí phế quản, liệt dây thanh, vòng mạch, màng ngăn hoặc nang thanh quản, dị vật, u nhú hô hấp tái phát."
]
}
],
"see": []
}
],
"refs": {
"3983384": {
"title": "Choanal atresia: precise CT evaluation.",
"authors": "Slovis TL, Renfro B, Watts FB, et al.",
"journal": "Radiology",
"year": "1985",
"doi": "10.1148/radiology.155.2.3983384"
},
"33494264": {
"title": "Nasal Cavity CT Imaging Contribution to the Diagnosis and Treatment of Choanal Atresia.",
"authors": "Sebova I, Vyrvova I, Barkociova J",
"journal": "Medicina (Kaunas)",
"year": "2021",
"doi": "10.3390/medicina57020093"
},
"26318025": {
"title": "Congenital nasal pyriform aperture stenosis 5.7 mm or less is associated with surgical intervention: A pooled case series.",
"authors": "Wormald R, Hinton-Bayre A, Bumbak P, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2015",
"doi": "10.1016/j.ijporl.2015.07.026"
},
"33766830": {
"title": "Congenital Nasal Pyriform Aperture Stenosis: Evidence of Premature Fusion of the Midline Palatal Suture.",
"authors": "Wine TM, Prager JD, Mirsky DM",
"journal": "AJNR Am J Neuroradiol",
"year": "2021",
"doi": "10.3174/ajnr.A7056"
},
"28848186": {
"title": "Imaging Techniques in the Diagnostic Journey of Disorders of Sex Development.",
"authors": "Guerra-Junior G, Andrade KC, Barcelos IHK, et al.",
"journal": "Sex Dev",
"year": "2018",
"doi": "10.1159/000479453"
},
"22297183": {
"title": "Does MRI add to ultrasound in the assessment of disorders of sex development?",
"authors": "Mansour SM, Hamed ST, Adel L, et al.",
"journal": "Eur J Radiol",
"year": "2012",
"doi": "10.1016/j.ejrad.2011.12.036"
},
"1898548": {
"title": "Sonography in neonatal congenital adrenal hyperplasia.",
"authors": "Sivit CJ, Hung W, Taylor GA, et al.",
"journal": "AJR Am J Roentgenol",
"year": "1991",
"doi": "10.2214/ajr.156.1.1898548"
},
"3070057": {
"title": "Ultrasound findings in the adreno-genital syndrome (congenital adrenal hyperplasia).",
"authors": "Bryan PJ, Caldamone AA, Morrison SC, et al.",
"journal": "J Ultrasound Med",
"year": "1988",
"doi": "10.7863/jum.1988.7.12.675"
},
"8863040": {
"title": "Ascariasis.",
"authors": "Khuroo MS",
"journal": "Gastroenterol Clin North Am",
"year": "1996",
"doi": "10.1016/s0889-8553(05)70263-6"
},
"19455447": {
"title": "Magnetic resonance appearance of cerebral cystic echinococcosis: World Health Organization (WHO) classification.",
"authors": "Abdel Razek AAK, El-Shamam O, Abdel Wahab N",
"journal": "Acta Radiol",
"year": "2009",
"doi": "10.1080/02841850902878161"
},
"23122261": {
"title": "Imaging of neurocysticercosis.",
"authors": "Lerner A, Shiroishi MS, Zee CS, et al.",
"journal": "Neuroimaging Clin N Am",
"year": "2012",
"doi": "10.1016/j.nic.2012.05.004"
},
"19908182": {
"title": "Hepatobiliary fascioliasis: imaging characteristics with a new finding.",
"authors": "Koc Z, Ulusan S, Tokmak N",
"journal": "Diagn Interv Radiol",
"year": "2009",
"doi": "10.4261/1305-3825.DIR.1851-08.2"
},
"9541312": {
"title": "Imaging patterns of neonatal hypoglycemia.",
"authors": "Barkovich AJ, Ali FA, Rowley HA, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "1998",
"doi": ""
},
"31447599": {
"title": "Brain Injury in Neonatal Hypoglycemia: A Hospital-Based Cohort Study.",
"authors": "Gu MH, Amanda F, Yuan TM",
"journal": "Clin Med Insights Pediatr",
"year": "2019",
"doi": "10.1177/1179556519867953"
},
"15565320": {
"title": "Hyperintense globus pallidus on T1-weighted MR imaging in acute kernicterus: is it common or rare?",
"authors": "Coskun A, Yikilmaz A, Kumandas S, et al.",
"journal": "Eur Radiol",
"year": "2005",
"doi": "10.1007/s00330-004-2502-2"
},
"14654594": {
"title": "Changes in globus pallidus with (pre)term kernicterus.",
"authors": "Govaert P, Lequin M, Swarte R, et al.",
"journal": "Pediatrics",
"year": "2003",
"doi": "10.1542/peds.112.6.1256"
},
"21135364": {
"title": "Total anomalous pulmonary venous connection: morphology and outcome from an international population-based study.",
"authors": "Seale AN, Uemura H, Webber SA, et al.",
"journal": "Circulation",
"year": "2010",
"doi": "10.1161/CIRCULATIONAHA.110.940825"
},
"17848694": {
"title": "Classic imaging signs of congenital cardiovascular abnormalities.",
"authors": "Ferguson EC, Krishnamurthy R, Oldham SAA",
"journal": "Radiographics",
"year": "2007",
"doi": "10.1148/rg.275065148"
},
"34278867": {
"title": "Perioperative Anomalous Pulmonary Venous Return Evaluation With Low-Dose Cardiac Computed Tomography.",
"authors": "Xiong L, Patel MD, Biliciler-Denktas G, et al.",
"journal": "World J Pediatr Congenit Heart Surg",
"year": "2021",
"doi": "10.1177/21501351211010115"
},
"30885849": {
"title": "Repair of Total Anomalous Pulmonary Venous Connection: Risk Factors for Postoperative Obstruction.",
"authors": "White BR, Ho DY, Faerber JA, et al.",
"journal": "Ann Thorac Surg",
"year": "2019",
"doi": "10.1016/j.athoracsur.2019.02.017"
},
"27194438": {
"title": "Pulmonary arterial hypertension in children: diagnosis using ratio of main pulmonary artery to ascending aorta diameter as determined by multi-detector computed tomography.",
"authors": "Caro-Dominguez P, Compton G, Humpl T, et al.",
"journal": "Pediatr Radiol",
"year": "2016",
"doi": "10.1007/s00247-016-3636-5"
},
"26587940": {
"title": "Main Pulmonary Artery-to-Ascending Aorta Diameter Ratio in Healthy Children on MDCT.",
"authors": "Compton GL, Florence J, MacDonald C, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2015",
"doi": "10.2214/AJR.15.14301"
},
"32408829": {
"title": "Relationship Between Left Ventricular Geometry and Invasive Hemodynamics in Pediatric Pulmonary Hypertension.",
"authors": "Burkett DA, Patel SS, Mertens L, et al.",
"journal": "Circ Cardiovasc Imaging",
"year": "2020",
"doi": "10.1161/CIRCIMAGING.119.009825"
},
"28950335": {
"title": "3D echocardiographic evaluation of right ventricular function and strain: a prognostic study in paediatric pulmonary hypertension.",
"authors": "Jone PN, Schafer M, Pan Z, et al.",
"journal": "Eur Heart J Cardiovasc Imaging",
"year": "2018",
"doi": "10.1093/ehjci/jex205"
},
"30223915": {
"title": "Hypoplastic left heart syndrome: from fetus to fontan.",
"authors": "Roeleveld PP, Axelrod DM, Klugman D, et al.",
"journal": "Cardiol Young",
"year": "2018",
"doi": "10.1017/S104795111800135X"
},
"15136496": {
"title": "Hypoplastic left heart syndrome with intact or highly restrictive atrial septum: outcome after neonatal transcatheter atrial septostomy.",
"authors": "Vlahos AP, Lock JE, McElhinney DB, et al.",
"journal": "Circulation",
"year": "2004",
"doi": "10.1161/01.CIR.0000128690.35860.C5"
},
"32809067": {
"title": "Imaging of Fontan-associated liver disease.",
"authors": "Dillman JR, Trout AT, Alsaied T, et al.",
"journal": "Pediatr Radiol",
"year": "2020",
"doi": "10.1007/s00247-020-04776-0"
},
"30928109": {
"title": "Fontan-associated liver disease: A review.",
"authors": "Gordon-Walker TT, Bove K, Veldtman G",
"journal": "J Cardiol",
"year": "2019",
"doi": "10.1016/j.jjcc.2019.02.016"
},
"16242470": {
"title": "Postoperative chylothorax after cardiothoracic surgery in children.",
"authors": "Chan EH, Russell JL, Williams WG, et al.",
"journal": "Ann Thorac Surg",
"year": "2005",
"doi": "10.1016/j.athoracsur.2005.04.048"
},
"32471538": {
"title": "Magnetic Resonance Lymphangiography.",
"authors": "Chavhan GB, Lam CZ, Greer MC, et al.",
"journal": "Radiol Clin North Am",
"year": "2020",
"doi": "10.1016/j.rcl.2020.02.002"
},
"28351595": {
"title": "Congenital chylothorax.",
"authors": "Attar MA, Donn SM",
"journal": "Semin Fetal Neonatal Med",
"year": "2017",
"doi": "10.1016/j.siny.2017.03.005"
},
"22682519": {
"title": "[Idiopathic chylothorax in an infant: management and progression].",
"authors": "Chemaou A, Ayachi M, Ailal F, et al.",
"journal": "Arch Pediatr",
"year": "2012",
"doi": "10.1016/j.arcped.2012.04.025"
},
"24034546": {
"title": "Differentiation between intramedullary spinal ependymoma and astrocytoma: comparative MRI analysis.",
"authors": "Kim DH, Kim JH, Choi SH, et al.",
"journal": "Clin Radiol",
"year": "2014",
"doi": "10.1016/j.crad.2013.07.017"
},
"37391969": {
"title": "Magnetic Resonance Imaging Evaluation of Common Spinal Intramedullary Tumours: Ependymoma and Astrocytoma.",
"authors": "Sultana N, Jabeen S, Rima S, et al.",
"journal": "Mymensingh Med J",
"year": "2023",
"doi": ""
},
"11016739": {
"title": "Pediatric intramedullary spinal cord tumors: special considerations.",
"authors": "Houten JK, Weiner HL",
"journal": "J Neurooncol",
"year": "2000",
"doi": "10.1023/a:1006418506213"
},
"12908118": {
"title": "Intramedullary spinal cord tumors in children.",
"authors": "Jallo GI, Freed D, Epstein F",
"journal": "Childs Nerv Syst",
"year": "2003",
"doi": "10.1007/s00381-003-0820-3"
},
"23905826": {
"title": "Laryngomalacia.",
"authors": "Dobbie AM, White DR",
"journal": "Pediatr Clin North Am",
"year": "2013",
"doi": "10.1016/j.pcl.2013.04.013"
},
"31883152": {
"title": "Post-intubation subglottic stenosis in children: Analysis of clinical features and risk factors.",
"authors": "Cakir E, Atabek AA, Calim OF, et al.",
"journal": "Pediatr Int",
"year": "2020",
"doi": "10.1111/ped.14122"
},
"30174006": {
"title": "Subglottic hemangioma: Understanding the association with facial segmental hemangioma in a beard distribution.",
"authors": "McCormick AA, Tarchichi T, Azbell C, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2018",
"doi": "10.1016/j.ijporl.2018.07.019"
},
"41545630": {
"title": "Utility of airway fluoroscopy as a diagnostic test in children with stridor.",
"authors": "Frank S, Pion T, Kavanagh K, et al.",
"journal": "Sci Rep",
"year": "2026",
"doi": "10.1038/s41598-025-90674-0"
}
}
});
