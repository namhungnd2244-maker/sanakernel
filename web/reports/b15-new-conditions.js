// Report templates, batch 15: more conditions that had no template, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 15,
"prepared": "2026-12-27",
"exams": [
{
"id": "us-renal-transplant",
"mod": "us",
"name": [
"KIDNEY TRANSPLANT ULTRASOUND AND DOPPLER",
"SIÊU ÂM VÀ DOPPLER THẬN GHÉP"
],
"lines": [
[
"technique",
[
"Grey-scale, colour and spectral Doppler of the transplanted kidney in the {right|left} iliac fossa.",
"Siêu âm thang xám, Doppler màu và Doppler phổ thận ghép ở hố chậu {phải|trái}."
]
],
[
"graft",
[
"Graft length {len} mm, normal cortical echogenicity and corticomedullary differentiation.",
"Thận ghép dài {len} mm, độ hồi âm vỏ bình thường, phân biệt vỏ tủy rõ."
]
],
[
"collecting",
[
"Collecting system and ureter not dilated.",
"Đài bể thận và niệu quản không giãn."
]
],
[
"artery",
[
"Main renal artery and anastomosis patent, peak systolic velocity {v} cm/s.",
"Động mạch thận chính và miệng nối thông, vận tốc đỉnh tâm thu {v} cm/s."
]
],
[
"vein",
[
"Renal vein patent with normal phasic flow.",
"Tĩnh mạch thận thông, dòng chảy thay đổi theo pha bình thường."
]
],
[
"intrarenal",
[
"Intrarenal arterial waveforms with a sharp upstroke, resistive index {ri}; perfusion reaches the cortex on colour Doppler.",
"Phổ động mạch trong thận dốc lên nhanh, chỉ số trở kháng {ri}; Doppler màu thấy tưới máu đến vỏ thận."
]
],
[
"around",
[
"No collection around the graft.",
"Không có tụ dịch quanh thận ghép."
]
],
[
"bladder",
[
"Bladder: normal wall, clear content.",
"Bàng quang: thành bình thường, dịch trong."
]
]
],
"end": [
[
"Transplanted kidney with normal ultrasound and Doppler appearance.",
"Thận ghép có hình ảnh siêu âm và Doppler bình thường."
]
]
},
{
"id": "ct-temporal",
"mod": "ct",
"name": [
"CT OF THE TEMPORAL BONES",
"CLVT XƯƠNG THÁI DƯƠNG"
],
"lines": [
[
"technique",
[
"High-resolution axial CT of both temporal bones with coronal reformats, low-dose protocol, no contrast.",
"CLVT độ phân giải cao mặt cắt ngang hai xương thái dương, tái tạo mặt cắt đứng ngang, quy trình liều thấp, không tiêm thuốc."
]
],
[
"middle",
[
"External canals, middle ears and ossicles: normal, aerated.",
"Ống tai ngoài, tai giữa và chuỗi xương con: bình thường, thông khí tốt."
]
],
[
"cochlea",
[
"Cochleae: normal two and a half turns with a normal modiolus.",
"Ốc tai: đủ hai vòng rưỡi, trụ ốc bình thường."
]
],
[
"vestibule",
[
"Vestibules and semicircular canals: normal.",
"Tiền đình và các ống bán khuyên: bình thường."
]
],
[
"aqueduct",
[
"Vestibular aqueducts not enlarged, midpoint width {d} mm.",
"Cống tiền đình không giãn, bề rộng điểm giữa {d} mm."
]
],
[
"iac",
[
"Internal auditory canals and cochlear apertures of normal width.",
"Ống tai trong và lỗ ốc tai bề rộng bình thường."
]
]
],
"end": [
[
"Normal CT of the temporal bones.",
"CLVT xương thái dương bình thường."
]
]
},
{
"id": "mr-iac",
"mod": "mr",
"name": [
"MRI OF THE INNER EARS AND INTERNAL AUDITORY CANALS",
"CỘNG HƯỞNG TỪ TAI TRONG VÀ ỐNG TAI TRONG"
],
"lines": [
[
"technique",
[
"Heavily T2-weighted 3D sequence of the inner ears with oblique sagittal reformats of the internal auditory canals, and T2 and FLAIR of the brain.",
"Chuỗi 3D T2 nặng tai trong, tái tạo mặt cắt dọc chếch ống tai trong, kèm T2 và FLAIR toàn não."
]
],
[
"cochlea",
[
"Cochleae: normal size, turns and fluid signal.",
"Ốc tai: kích thước, số vòng và tín hiệu dịch bình thường."
]
],
[
"vestibule",
[
"Vestibules, semicircular canals and endolymphatic sacs: normal.",
"Tiền đình, ống bán khuyên và túi nội dịch: bình thường."
]
],
[
"nerves",
[
"Cochlear, vestibular and facial nerves present in both internal auditory canals, cochlear nerves of normal size.",
"Thần kinh ốc tai, tiền đình và thần kinh mặt có mặt trong hai ống tai trong, thần kinh ốc tai kích thước bình thường."
]
],
[
"brain",
[
"Brain: normal white matter signal, no malformation.",
"Não: tín hiệu chất trắng bình thường, không có dị tật."
]
]
],
"end": [
[
"Normal inner ears and cochlear nerves on MRI.",
"Tai trong và thần kinh ốc tai bình thường trên cộng hưởng từ."
]
]
}
],
"labels": {
"hi": [
"Haller index",
"Chỉ số Haller"
],
"ci": [
"Correction index, %",
"Chỉ số chỉnh sửa, %"
]
},
"conditions": [
{
"id": "brain-malformation",
"region": "neuro",
"urgent": 1,
"name": [
"Congenital brain malformations",
"Dị tật não bẩm sinh"
],
"also": "bất sản thể chai; não trước không phân chia; holoprosencephaly; Dandy-Walker; đa hồi não nhỏ; lạc chỗ chất xám; não trơn; dị tật phát triển vỏ não",
"fig": "corpus callosum agenesis holoprosencephaly MRI children",
"variants": [
{
"id": "acc",
"exam": "mr-brain",
"name": [
"Agenesis of the corpus callosum",
"Bất sản thể chai"
],
"set": {
"ventricles": [
"Corpus callosum {absent|partly formed, the splenium missing}; lateral ventricles parallel and widely spaced, with dilated occipital horns (colpocephaly) and a high-riding third ventricle.",
"Thể chai {không hình thành|hình thành một phần, thiếu lồi thể chai}; hai não thất bên song song, xa nhau, sừng chẩm giãn (colpocephaly), não thất ba nằm cao."
],
"cortex": [
"Medial hemispheric sulci radiate to the third ventricle; {no other malformation|associated {heterotopia|polymicrogyria|interhemispheric cyst}}.",
"Các rãnh mặt trong bán cầu tỏa hình nan quạt về não thất ba; {không có dị tật khác|kèm {lạc chỗ chất xám|đa hồi não nhỏ|nang liên bán cầu}}."
]
},
"drop": [],
"end": [
[
"{Complete|Partial} agenesis of the corpus callosum, {isolated|with associated malformation}.",
"Bất sản thể chai {hoàn toàn|một phần}, {đơn độc|kèm dị tật khác}."
]
]
},
{
"id": "holo",
"exam": "mr-brain",
"name": [
"Holoprosencephaly",
"Não trước không phân chia (holoprosencephaly)"
],
"set": {
"ventricles": [
"{Single monoventricle with a dorsal cyst|Frontal horns fused, occipital horns partly separated|Lateral ventricles largely separated, frontal horns fused}; septum pellucidum absent.",
"{Một não thất duy nhất kèm nang lưng|Sừng trán dính nhau, sừng chẩm tách một phần|Hai não thất bên phần lớn tách nhau, sừng trán dính}; không có vách trong suốt."
],
"deep": [
"Thalami {fused|partly fused|separate}; interhemispheric fissure {absent|present only posteriorly|present except anteriorly}.",
"Đồi thị {dính liền|dính một phần|tách rời}; {không có khe liên bán cầu|khe liên bán cầu chỉ có ở phía sau|khe liên bán cầu thiếu ở phía trước}."
]
},
"drop": [],
"end": [
[
"{Alobar|Semilobar|Lobar} holoprosencephaly. Check the face, pituitary function and genetics.",
"Não trước không phân chia thể {không thùy|bán thùy|thùy}. Cần đánh giá mặt, chức năng tuyến yên và di truyền."
]
]
},
{
"id": "dandy",
"exam": "mr-brain",
"name": [
"Dandy-Walker malformation and posterior fossa cysts",
"Dị tật Dandy-Walker và nang hố sau"
],
"set": {
"fossa": [
"{Hypoplastic, upwardly rotated vermis with cystic dilatation of the fourth ventricle and an enlarged posterior fossa, torcula raised|Vermis normal in size and position; retrocerebellar CSF space {d} mm, without mass effect (mega cisterna magna)|Vermis normal; fourth ventricle bulging through a widened foramen of Magendie (Blake pouch cyst)}.",
"{Thùy nhộng thiểu sản, xoay lên trên, não thất bốn giãn dạng nang, hố sau rộng, hội lưu xoang nâng cao|Thùy nhộng kích thước và vị trí bình thường; khoang dịch sau tiểu não {d} mm, không chèn ép (bể lớn rộng)|Thùy nhộng bình thường; não thất bốn phồng qua lỗ Magendie rộng (nang túi Blake)}."
],
"ventricles": [
"{Hydrocephalus|No hydrocephalus}.",
"{Có giãn não thất|Không giãn não thất}."
]
},
"drop": [],
"end": [
[
"{Dandy-Walker malformation|Mega cisterna magna, a normal variant|Blake pouch cyst}{, with hydrocephalus|}.",
"{Dị tật Dandy-Walker|Bể lớn rộng, biến thể bình thường|Nang túi Blake}{, kèm giãn não thất|}."
]
]
},
{
"id": "cortical",
"exam": "mr-brain",
"name": [
"Malformation of cortical development",
"Dị tật phát triển vỏ não"
],
"set": {
"cortex": [
"{Many small irregular gyri with a bumpy cortex in the {frontal|perisylvian|parietal} region (polymicrogyria)|Nodules of grey matter lining the ventricles (periventricular nodular heterotopia)|Thick smooth cortex with few shallow sulci (lissencephaly)} on the {side}.",
"{Nhiều hồi não nhỏ, không đều, vỏ não gồ ghề vùng {trán|quanh rãnh Sylvius|đỉnh} (đa hồi não nhỏ)|Các nốt chất xám nằm dọc thành não thất (lạc chỗ chất xám quanh não thất)|Vỏ não dày, trơn, ít rãnh nông (não trơn)} bên {side}."
],
"white": [
"White matter under the lesion {normal|with high T2 signal}.",
"Chất trắng dưới tổn thương {bình thường|tăng tín hiệu T2}."
]
},
"drop": [],
"end": [
[
"{Polymicrogyria|Periventricular nodular heterotopia|Lissencephaly} on the {side}. Genetic counselling and EEG.",
"{Đa hồi não nhỏ|Lạc chỗ chất xám quanh não thất|Não trơn} bên {side}. Tư vấn di truyền và đo điện não."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A fetal finding on ultrasound, large or small head, developmental delay, seizures, or facial midline anomalies.",
"Phát hiện trên siêu âm thai, đầu to hoặc nhỏ, chậm phát triển, co giật, hoặc dị tật đường giữa mặt."
]
},
{
"kind": "epi",
"text": [
"Holoprosencephaly occurs in about 1 in 16,000 live births and is far commoner in early pregnancies.",
"Não trước không phân chia gặp khoảng 1/16.000 trẻ sinh sống và thường gặp hơn nhiều ở thai sớm."
],
"ref": "17274816",
"quote": "It is estimated to occur in 1/16,000 live births and 1/250 conceptuses."
},
{
"kind": "cut",
"text": [
"Holoprosencephaly is graded by severity as alobar, semilobar or lobar.",
"Não trước không phân chia được phân độ theo mức nặng: không thùy, bán thùy hoặc thùy."
],
"ref": "17274816",
"quote": "Three ranges of increasing severity are described: lobar, semi-lobar and alobar HPE."
},
{
"kind": "trap",
"text": [
"A milder middle interhemispheric variant also exists and is easy to miss.",
"Còn có thể nhẹ dính liên bán cầu giữa, dễ bị bỏ sót."
],
"ref": "17274816",
"quote": "Another milder subtype of HPE called middle interhemispheric variant (MIHF) or syntelencephaly is also reported."
},
{
"kind": "next",
"text": [
"Isolated callosal agenesis carries a better outlook than agenesis with other anomalies, so search hard for them.",
"Bất sản thể chai đơn độc có tiên lượng tốt hơn khi kèm dị tật khác, nên cần tìm kỹ các dị tật đi kèm."
],
"ref": "33517337",
"quote": "Fetuses with isolated corpus callosum agenesis (CCA) have a better prognosis than those with additional anomalies."
},
{
"kind": "epi",
"text": [
"About two-thirds of isolated cases develop well, though mild problems can appear later.",
"Khoảng hai phần ba ca đơn độc phát triển tốt, dù có thể xuất hiện rối loạn nhẹ về sau."
],
"ref": "33517337",
"quote": "In this review, neurodevelopment was favorable in two-thirds of the cases, but mild disabilities emerged in older children."
},
{
"kind": "cut",
"text": [
"Dandy-Walker malformation means a hypoplastic upwardly rotated vermis, a cystic fourth ventricle and an enlarged posterior fossa with a raised torcula.",
"Dị tật Dandy-Walker gồm thùy nhộng thiểu sản xoay lên, não thất bốn dạng nang và hố sau rộng với hội lưu xoang nâng cao."
],
"ref": "29797040",
"quote": "It is defined by hypoplasia and upward rotation of the vermis cerebelli, a cystic enlargement of the fourth ventricle and in total an enlarged posterior fossa with cranially shifted position of the lateral sinus, tentorium and torcula herophili."
},
{
"kind": "trap",
"text": [
"Dandy-Walker malformation often comes with callosal agenesis, heterotopia and other brain anomalies.",
"Dị tật Dandy-Walker thường kèm bất sản thể chai, lạc chỗ chất xám và dị tật não khác."
],
"ref": "29797040",
"quote": "In addition to these classical findings, the Dandy-Walker malformation is characterized by other abnormalities and malformations of the central nervous system (CNS) including agenesis of the corpus callosum, heterotopia, occipital meningocele, visual deficits and epilepsy."
},
{
"kind": "epi",
"text": [
"Cortical malformations usually present with developmental delay, cerebral palsy or seizures.",
"Dị tật vỏ não thường biểu hiện bằng chậm phát triển, bại não hoặc co giật."
],
"ref": "32779696",
"quote": "Malformations of cortical development are a group of rare disorders commonly manifesting with developmental delay, cerebral palsy or seizures."
},
{
"kind": "next",
"text": [
"Use the consensus terms when naming a cortical malformation pattern.",
"Dùng thuật ngữ đồng thuận khi gọi tên kiểu dị tật vỏ não."
],
"ref": "32779696",
"quote": "The purpose of this consensus statement is to provide standardized malformations of cortical development terminology and classification for neuroradiological pattern interpretation."
},
{
"kind": "cut",
"text": [
"Polymicrogyria shows many small gyri with abnormal cortical layering.",
"Đa hồi não nhỏ có nhiều hồi nhỏ với phân lớp vỏ não bất thường."
],
"ref": "15863665",
"quote": "Polymicrogyria is a relatively common malformation of cortical development, characterised by multiple small gyri with abnormal cortical lamination."
},
{
"kind": "ddx",
"text": [
"Hydrocephalus or hydranencephaly mimicking alobar holoprosencephaly, septo-optic dysplasia, arachnoid cyst of the posterior fossa, cerebellar hypoplasia, schizencephaly.",
"Não úng thủy hoặc vô não chứa nước giống thể không thùy, loạn sản vách - thị, nang màng nhện hố sau, thiểu sản tiểu não, khe não."
]
}
],
"see": []
},
{
"id": "vein-of-galen",
"region": "neuro",
"urgent": 2,
"name": [
"Vein of Galen aneurysmal malformation",
"Dị dạng phình tĩnh mạch Galen"
],
"also": "dị dạng tĩnh mạch Galen; phình tĩnh mạch Galen; VGAM; suy tim sơ sinh cung lượng cao; nút mạch",
"fig": "vein of Galen aneurysmal malformation neonatal",
"variants": [
{
"id": "us",
"exam": "us-brain",
"name": [
"Neonatal cranial ultrasound",
"Siêu âm xuyên thóp sơ sinh"
],
"set": {
"midline": [
"Midline anechoic tubular structure {d} mm behind the third ventricle, filling with turbulent flow on colour Doppler and draining into a dilated straight sinus.",
"Cấu trúc ống trống âm đường giữa {d} mm sau não thất ba, đầy dòng chảy xoáy trên Doppler màu, dẫn lưu vào xoang thẳng giãn."
],
"doppler": [
"Feeding arteries enlarged with high-velocity, low-resistance flow, resistive index {ri}.",
"Các động mạch nuôi giãn, dòng tốc độ cao, trở kháng thấp, chỉ số trở kháng {ri}."
],
"ventricles": [
"{No ventricular dilatation|Lateral ventricles dilated}.",
"{Không giãn não thất|Hai não thất bên giãn}."
]
},
"drop": [],
"end": [
[
"Vein of Galen aneurysmal malformation{|, with hydrocephalus}. Urgent echocardiography and referral to a neurointerventional team.",
"Dị dạng phình tĩnh mạch Galen{|, kèm giãn não thất}. Siêu âm tim khẩn và chuyển nhóm can thiệp thần kinh."
]
]
},
{
"id": "mr",
"exam": "mr-brain",
"name": [
"MRI and MR angiography",
"Cộng hưởng từ và chụp mạch cộng hưởng từ"
],
"set": {
"vessels": [
"Dilated median prosencephalic vein {d} mm fed by {choroidal arteries (choroidal type)|a few arteries on its wall (mural type)}, draining into a {falcine sinus|dilated straight sinus}{|; jugular bulb narrowing}.",
"Tĩnh mạch não trước giữa giãn {d} mm, nuôi bởi {các động mạch mạch mạc (thể mạch mạc)|vài động mạch ở thành (thể thành)}, dẫn lưu vào {xoang liềm|xoang thẳng giãn}{|; hẹp hành tĩnh mạch cảnh}."
],
"white": [
"{No parenchymal injury|Areas of white matter loss and calcification (melting brain)}.",
"{Không có tổn thương nhu mô|Các vùng mất chất trắng và vôi hóa (não tan chảy)}."
],
"ventricles": [
"{Ventricles not dilated|Hydrocephalus}.",
"{Não thất không giãn|Giãn não thất}."
]
},
"drop": [],
"end": [
[
"Vein of Galen aneurysmal malformation, {choroidal|mural} type, {without|with} brain injury.",
"Dị dạng phình tĩnh mạch Galen, thể {mạch mạc|thành}, {không có|có} tổn thương não."
]
]
},
{
"id": "echo",
"exam": "echo",
"name": [
"Echocardiography for high-output failure",
"Siêu âm tim đánh giá suy tim cung lượng cao"
],
"set": {
"chambers": [
"Right heart dilated, LVEDD {lv} mm (Z-score {z}); superior vena cava dilated with high flow.",
"Tim phải giãn, LVEDD {lv} mm (Z-score {z}); tĩnh mạch chủ trên giãn, lưu lượng cao."
],
"arch": [
"Retrograde diastolic flow in the descending aorta.",
"Dòng chảy ngược thì tâm trương ở động mạch chủ xuống."
],
"function": [
"Estimated pulmonary artery pressure {below|equal to|above} systemic pressure.",
"Áp lực động mạch phổi ước tính {thấp hơn|bằng|cao hơn} áp lực hệ thống."
]
},
"drop": [],
"end": [
[
"High-output cardiac failure from the cerebral shunt, pulmonary pressure {subsystemic|systemic|suprasystemic}.",
"Suy tim cung lượng cao do luồng thông mạch não, áp lực phổi {dưới hệ thống|ngang hệ thống|trên hệ thống}."
]
]
},
{
"id": "after",
"exam": "mr-brain",
"name": [
"After embolisation",
"Sau nút mạch"
],
"set": {
"vessels": [
"Glue cast at the fistula; the venous pouch {smaller, {d} mm|thrombosed|unchanged} compared with {date}; {no residual shunt seen|residual shunt}.",
"Keo nút tại vị trí rò; túi tĩnh mạch {nhỏ lại, {d} mm|đã huyết khối|không thay đổi} so với ngày {date}; {không thấy luồng thông tồn lưu|còn luồng thông tồn lưu}."
],
"white": [
"{No new parenchymal injury|New white matter injury}.",
"{Không có tổn thương nhu mô mới|Có tổn thương chất trắng mới}."
]
},
"drop": [],
"end": [
[
"After embolisation, {no residual shunt|residual shunt}; {no new brain injury|new brain injury}.",
"Sau nút mạch, {không còn luồng thông|còn luồng thông}; {không có tổn thương não mới|có tổn thương não mới}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A fetus or newborn with heart failure, a cranial bruit, or a midline cystic structure on ultrasound; older infants with a large head or hydrocephalus.",
"Thai hoặc trẻ sơ sinh suy tim, nghe tiếng thổi ở sọ, hoặc cấu trúc dạng nang đường giữa trên siêu âm; trẻ lớn hơn có đầu to hoặc giãn não thất."
]
},
{
"kind": "epi",
"text": [
"It is rare, under 1% of brain arteriovenous malformations.",
"Bệnh hiếm, dưới 1% dị dạng động tĩnh mạch não."
],
"ref": "29860355",
"quote": "Vein of Galen aneurysmal malformation (VGAM) is a rare congenital vascular malformation representing <1% of all arteriovenous malformations."
},
{
"kind": "cut",
"text": [
"Hydrocephalus was found in 70% of the choroidal and 58% of the mural type.",
"Giãn não thất gặp ở 70% thể mạch mạc và 58% thể thành."
],
"ref": "29860355",
"quote": "Hydrocephalus due to hydrodynamic disorder was present in 70% of choroidal and 58% of mural types."
},
{
"kind": "next",
"text": [
"Treatment is transarterial glue embolisation at the fistula.",
"Điều trị bằng nút keo qua đường động mạch tại vị trí rò."
],
"ref": "17053602",
"quote": "The treatment method of choice was a transfemoral arterial approach to deliver glue at the fistulous zone."
},
{
"kind": "epi",
"text": [
"After embolisation, about three-quarters of survivors were neurologically normal.",
"Sau nút mạch, khoảng ba phần tư trẻ sống sót có thần kinh bình thường."
],
"ref": "17053602",
"quote": "Twenty out of the 193 (10.4%) surviving patients were severely retarded, 30 (15.6%) were moderately retarded, and 143 (74%) were neurologically normal on follow-up."
},
{
"kind": "trap",
"text": [
"Enlarged middle cerebral artery pseudofeeders on fetal MRI predict brain melting at birth.",
"Động mạch não giữa giãn dạng nuôi giả trên cộng hưởng từ thai dự báo não tan chảy lúc sinh."
],
"ref": "28076893",
"quote": "Prenatal MCA pseudofeeders were a risk factor for encephalomalacia at birth (p = 0.001)."
},
{
"kind": "cut",
"text": [
"Death was linked to severe neonatal heart failure or systemic-level pulmonary hypertension.",
"Tử vong liên quan suy tim sơ sinh nặng hoặc tăng áp phổi ngang mức hệ thống."
],
"ref": "31713850",
"quote": "Risk of postnatal death was associated with severe neonatal cardiac failure (p=0.007) or isosystemic or suprasystemic pulmonary hypertension (p=0.014)."
},
{
"kind": "trap",
"text": [
"Prenatal cases with heart failure, haemorrhage or hydrocephalus have a poor outlook.",
"Ca chẩn đoán trước sinh có suy tim, xuất huyết hoặc giãn não thất có tiên lượng xấu."
],
"ref": "35020567",
"quote": "Prenatally diagnosed VGAM have a poor prognosis, mainly if a cardiac failure or neurological consequences (intracranial haemorrhage, hydrocephaly) are present in utero."
},
{
"kind": "ddx",
"text": [
"Pial arteriovenous fistula or malformation draining into the vein of Galen (vein of Galen dilatation), dural sinus malformation, arachnoid or pineal cyst, interhemispheric cyst.",
"Rò hoặc dị dạng động tĩnh mạch màng mềm dẫn lưu vào tĩnh mạch Galen (giãn tĩnh mạch Galen), dị dạng xoang màng cứng, nang màng nhện hoặc nang tuyến tùng, nang liên bán cầu."
]
}
],
"see": []
},
{
"id": "pectus-excavatum",
"region": "chest",
"urgent": 1,
"name": [
"Pectus excavatum",
"Lõm ngực bẩm sinh"
],
"also": "lõm ngực; ngực lõm; chỉ số Haller; chỉ số chỉnh sửa; phẫu thuật Nuss; thanh Nuss",
"fig": "pectus excavatum Haller index CT MRI",
"variants": [
{
"id": "ct",
"exam": "ct-chest",
"name": [
"Low-dose CT with Haller index",
"CLVT liều thấp đo chỉ số Haller"
],
"set": {
"technique": [
"Limited low-dose CT at the deepest point of the depression, in {expiration|inspiration}, no contrast.",
"CLVT liều thấp giới hạn tại điểm lõm sâu nhất, thì {thở ra|hít vào}, không tiêm thuốc."
],
"bones": [
"Sternal depression deepest at {level}, {symmetric|asymmetric, deeper on the {right|left}}, sternal rotation {d} degrees; Haller index {hi}, correction index {ci}%.",
"Xương ức lõm sâu nhất ngang {level}, {cân xứng|không cân xứng, sâu hơn bên {phải|trái}}, xương ức xoay {d} độ; chỉ số Haller {hi}, chỉ số chỉnh sửa {ci}%."
],
"mediastinum": [
"Heart {compressed, the right ventricle flattened|displaced to the left without compression}.",
"Tim {bị chèn ép, thất phải dẹt|bị đẩy sang trái, không chèn ép}."
]
},
"drop": [],
"end": [
[
"Pectus excavatum, Haller index {hi} ({above|below} the usual surgical threshold of 3.25), {with|without} cardiac compression.",
"Lõm ngực, chỉ số Haller {hi} ({trên|dưới} ngưỡng phẫu thuật thường dùng 3,25), {có|không} chèn ép tim."
]
]
},
{
"id": "mr",
"exam": "mr-chest",
"name": [
"MRI without radiation",
"Cộng hưởng từ không tia xạ"
],
"set": {
"technique": [
"Axial MRI of the chest with cine sequences at end-expiration, no contrast.",
"Cộng hưởng từ ngực mặt cắt ngang có chuỗi cine thì cuối thở ra, không tiêm thuốc."
],
"pleura": [
"Sternal depression deepest at {level}; Haller index {hi} at end-expiration; heart {displaced to the left|compressed}, biventricular function {normal|reduced}. No pleural effusion.",
"Xương ức lõm sâu nhất ngang {level}; chỉ số Haller {hi} cuối thở ra; tim {bị đẩy sang trái|bị chèn ép}, chức năng hai thất {bình thường|giảm}. Không tràn dịch màng phổi."
]
},
"drop": [],
"end": [
[
"Pectus excavatum, Haller index {hi} at end-expiration, cardiac function {normal|reduced}.",
"Lõm ngực, chỉ số Haller {hi} cuối thở ra, chức năng tim {bình thường|giảm}."
]
]
},
{
"id": "bar",
"exam": "xr-chest",
"name": [
"Radiograph after the Nuss bar",
"X quang sau đặt thanh Nuss"
],
"set": {
"devices": [
"{One|Two} retrosternal Nuss bar(s) with stabilisers, {position unchanged|bar rotated or displaced} compared with {date}.",
"{Một|Hai} thanh Nuss sau xương ức kèm thanh cố định, {vị trí không đổi|thanh xoay hoặc di lệch} so với ngày {date}."
],
"pleura": [
"{No pneumothorax or effusion|Small {right|left} pneumothorax}.",
"{Không tràn khí, tràn dịch màng phổi|Tràn khí màng phổi {phải|trái} lượng ít}."
]
},
"drop": [],
"end": [
[
"Nuss bar {in satisfactory position|displaced}{|, small pneumothorax}.",
"Thanh Nuss {đúng vị trí|di lệch}{|, tràn khí màng phổi lượng ít}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child or teenager with a sunken chest, shortness of breath on exercise or concern about appearance, being assessed for surgery.",
"Trẻ em hoặc thiếu niên ngực lõm, khó thở khi gắng sức hoặc lo ngại thẩm mỹ, đang được đánh giá phẫu thuật."
]
},
{
"kind": "epi",
"text": [
"Pectus excavatum is the commonest chest wall deformity in children.",
"Lõm ngực là dị dạng thành ngực thường gặp nhất ở trẻ em."
],
"ref": "30078482",
"quote": "Pectus excavatum is the most common chest wall deformity in children."
},
{
"kind": "cut",
"text": [
"Severity is mostly measured with the Haller index or the pectus correction index.",
"Mức nặng chủ yếu được đo bằng chỉ số Haller hoặc chỉ số chỉnh sửa."
],
"ref": "30078482",
"quote": "Quantification of defect severity can be performed with multiple imaging modalities or external thoracic measures, but is most commonly quantified by the Haller Index (HI) or Pectus Correction Index (PCI)."
},
{
"kind": "trap",
"text": [
"Measured at inspiration, the Haller index falls below 3.25 in some children who exceed it on expiration.",
"Đo thì hít vào, chỉ số Haller có thể dưới 3,25 ở trẻ mà thì thở ra lại vượt ngưỡng."
],
"ref": "22021545",
"quote": "Of 11 patients with a Haller index less than 3.25 at inspiration, eight (72.7%) had an index greater than 3.25 on expiration and stop quiet breathing, which accounted for 17% (8/47) of all patients imaged."
},
{
"kind": "next",
"text": [
"Measure the indices at end-expiration in quiet breathing.",
"Đo các chỉ số ở cuối thì thở ra khi thở êm."
],
"ref": "36307555",
"quote": "Real-time MRI reveals patterns of chest wall motion and indicate that thoracic indices of pectus excavatum should be assessed in the end-expiratory phase of quiet expiration."
},
{
"kind": "next",
"text": [
"A limited CT around the deepest point cut radiation dose by 63%.",
"CLVT giới hạn quanh điểm lõm sâu nhất giảm 63% liều tia."
],
"ref": "35216798",
"quote": "Both DLP and mSv were reduced by 63% in children who received a mini-CT."
},
{
"kind": "cut",
"text": [
"Cardiac MRI showed normal biventricular volumes and function in adolescents.",
"Cộng hưởng từ tim cho thấy thể tích và chức năng hai thất bình thường ở thiếu niên."
],
"ref": "33256973",
"quote": "In adolescents affected by PE, cardiacMRI (CMR) demonstrates normal values of biventricular volume and systolic function."
},
{
"kind": "ddx",
"text": [
"Pectus carinatum, Poland syndrome, Marfan syndrome or another connective tissue disorder, chest wall asymmetry after surgery.",
"Ngực ức gà, hội chứng Poland, hội chứng Marfan hoặc bệnh mô liên kết khác, thành ngực mất cân xứng sau phẫu thuật."
]
}
],
"see": []
},
{
"id": "vascular-ring",
"region": "heart",
"urgent": 1,
"name": [
"Vascular rings and aortic arch anomalies",
"Vòng mạch và bất thường cung động mạch chủ"
],
"also": "vòng mạch; quai động mạch chủ đôi; cung động mạch chủ phải; động mạch dưới đòn trái lạc chỗ; túi thừa Kommerell; quai động mạch phổi; thở rít; khó nuốt",
"fig": "vascular ring double aortic arch CT children",
"variants": [
{
"id": "double",
"exam": "ct-chest",
"name": [
"Double aortic arch",
"Quai động mạch chủ đôi"
],
"set": {
"technique": [
"CT angiography after contrast, paediatric low-dose protocol, free breathing.",
"Chụp CLVT mạch máu sau tiêm thuốc, quy trình liều thấp cho trẻ em, thở tự do."
],
"mediastinum": [
"Double aortic arch encircling the trachea and oesophagus; {right|left} arch dominant{, the smaller arch atretic in part|}; each arch gives off its own carotid and subclavian arteries.",
"Quai động mạch chủ đôi vòng quanh khí quản và thực quản; quai {phải|trái} ưu thế{, quai nhỏ teo một đoạn|}; mỗi quai cho nhánh động mạch cảnh và dưới đòn riêng."
],
"airway": [
"Trachea narrowed to {d} mm at the ring{, with tracheomalacia|}.",
"Khí quản hẹp còn {d} mm tại vòng mạch{, kèm nhuyễn khí quản|}."
]
},
"drop": [],
"end": [
[
"Double aortic arch, {right|left} dominant, compressing the trachea and oesophagus. Vascular ring for surgical review.",
"Quai động mạch chủ đôi, quai {phải|trái} ưu thế, chèn ép khí quản và thực quản. Vòng mạch cần hội chẩn phẫu thuật."
]
]
},
{
"id": "right",
"exam": "ct-chest",
"name": [
"Right arch with aberrant left subclavian artery",
"Cung phải kèm động mạch dưới đòn trái lạc chỗ"
],
"set": {
"technique": [
"CT angiography after contrast, paediatric low-dose protocol, free breathing.",
"Chụp CLVT mạch máu sau tiêm thuốc, quy trình liều thấp cho trẻ em, thở tự do."
],
"mediastinum": [
"Right aortic arch; aberrant left subclavian artery passing behind the oesophagus{ from a Kommerell diverticulum {d} mm|}; ring completed by a left ligamentum.",
"Cung động mạch chủ bên phải; động mạch dưới đòn trái lạc chỗ đi sau thực quản{ từ túi thừa Kommerell {d} mm|}; vòng được khép bởi dây chằng động mạch bên trái."
],
"airway": [
"{Mild|Marked} tracheal narrowing at the ring.",
"Khí quản hẹp {nhẹ|rõ} tại vòng mạch."
]
},
"drop": [],
"end": [
[
"Right aortic arch with aberrant left subclavian artery{ and Kommerell diverticulum|}, forming a vascular ring.",
"Cung động mạch chủ phải kèm động mạch dưới đòn trái lạc chỗ{ và túi thừa Kommerell|}, tạo vòng mạch."
]
]
},
{
"id": "sling",
"exam": "ct-chest",
"name": [
"Pulmonary artery sling",
"Quai động mạch phổi"
],
"set": {
"technique": [
"CT angiography after contrast, paediatric low-dose protocol, free breathing.",
"Chụp CLVT mạch máu sau tiêm thuốc, quy trình liều thấp cho trẻ em, thở tự do."
],
"mediastinum": [
"Left pulmonary artery arising from the right pulmonary artery and passing between the trachea and oesophagus.",
"Động mạch phổi trái xuất phát từ động mạch phổi phải, đi giữa khí quản và thực quản."
],
"airway": [
"Distal trachea narrowed to {d} mm{, with complete cartilage rings over {len} mm|}.",
"Khí quản đoạn xa hẹp còn {d} mm{, có vòng sụn hoàn toàn dài {len} mm|}."
]
},
"drop": [],
"end": [
[
"Pulmonary artery sling with distal tracheal narrowing{|, suspected long-segment tracheal stenosis}. Bronchoscopy and echocardiography.",
"Quai động mạch phổi kèm hẹp khí quản đoạn xa{|, nghi hẹp khí quản đoạn dài}. Nội soi phế quản và siêu âm tim."
]
]
},
{
"id": "barium",
"exam": "fl-ugi",
"name": [
"Contrast swallow",
"Chụp thực quản cản quang"
],
"set": {
"oesophagus": [
"{Posterior indentation of the oesophagus at the arch level, with bilateral side indentations|Posterior indentation of the oesophagus|Anterior indentation of the oesophagus between the trachea and oesophagus}.",
"{Thực quản bị ấn lõm phía sau ngang cung động mạch chủ, kèm ấn lõm hai bên|Thực quản bị ấn lõm phía sau|Thực quản bị ấn lõm phía trước, giữa khí quản và thực quản}."
]
},
"drop": [],
"end": [
[
"{Indentations suggesting a double aortic arch|Posterior indentation suggesting an aberrant subclavian artery|Anterior indentation suggesting a pulmonary artery sling}. CT angiography to show the anatomy.",
"{Ấn lõm gợi ý quai động mạch chủ đôi|Ấn lõm sau gợi ý động mạch dưới đòn lạc chỗ|Ấn lõm trước gợi ý quai động mạch phổi}. Chụp CLVT mạch máu để xác định giải phẫu."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant or child with stridor, noisy breathing, recurrent chest infections or difficulty swallowing; a right arch seen on a chest radiograph.",
"Trẻ nhỏ thở rít, thở ồn, nhiễm trùng hô hấp tái diễn hoặc khó nuốt; thấy cung động mạch chủ phải trên X quang ngực."
]
},
{
"kind": "epi",
"text": [
"The two commonest rings are a double arch and a right arch with an aberrant left subclavian artery.",
"Hai vòng mạch thường gặp nhất là quai đôi và cung phải kèm động mạch dưới đòn trái lạc chỗ."
],
"ref": "16939680",
"quote": "The two most common forms are double aortic arch and right aortic arch with an aberrant left subclavian artery and a left-sided ligamentum arteriosum."
},
{
"kind": "trap",
"text": [
"The worse the compression, the younger the child usually is at presentation.",
"Chèn ép càng nặng thì trẻ thường biểu hiện càng sớm."
],
"ref": "16939680",
"quote": "Typically, the more severe the airway or esophageal compression, the earlier the age at presentation."
},
{
"kind": "next",
"text": [
"CT best shows the ring and the tracheal problems that come with it.",
"CLVT cho thấy rõ nhất vòng mạch và tổn thương khí quản đi kèm."
],
"ref": "27301603",
"quote": "In the current era, the diagnosis of a vascular ring is best established by CT imaging that can accurately delineate the anatomy of the vascular ring and associated tracheal pathology."
},
{
"kind": "next",
"text": [
"Every child with a vascular ring needs an echocardiogram for associated heart disease.",
"Mọi trẻ có vòng mạch đều cần siêu âm tim tìm bệnh tim đi kèm."
],
"ref": "27301603",
"quote": "Patients with vascular rings should all have an echocardiogram because of the incidence of associated congenital heart disease."
},
{
"kind": "trap",
"text": [
"In a pulmonary artery sling, look for the tracheal stenosis that often comes with it.",
"Với quai động mạch phổi, cần tìm hẹp khí quản thường đi kèm."
],
"ref": "27301603",
"quote": "Pulmonary artery sling is rare and these patients need to be carefully evaluated for frequently associated tracheal stenosis."
},
{
"kind": "trap",
"text": [
"The smaller left arch may be atretic, which can hide a double arch on CT or MRI.",
"Quai trái nhỏ có thể teo, làm che lấp quai đôi trên CLVT hoặc cộng hưởng từ."
],
"ref": "38960285",
"quote": "The smaller LAA can develop coarctation or atresia related to postnatal constriction of the arterial duct, making diagnosis of DAA challenging with contrast-enhanced CT/CMR."
},
{
"kind": "cut",
"text": [
"The right arch was dominant in 94% of double arches.",
"Quai phải ưu thế ở 94% trường hợp quai đôi."
],
"ref": "38960285",
"quote": "The RAA was dominant in 32/34 (94%)."
},
{
"kind": "cut",
"text": [
"Free-breathing CT was reliable against endoscopy for tracheal narrowing.",
"CLVT thở tự do đáng tin cậy so với nội soi khi đánh giá hẹp khí quản."
],
"ref": "29961107",
"quote": "Free breathing routine MDCT is a reliable exam compared to LT endoscopy in the evaluation of tracheal impairment in children with VR."
},
{
"kind": "ddx",
"text": [
"Innominate artery compression, tracheomalacia, mediastinal mass or nodes, oesophageal foreign body, mirror-image right arch without a ring.",
"Động mạch thân cánh tay đầu chèn ép, nhuyễn khí quản, khối hoặc hạch trung thất, dị vật thực quản, cung phải hình ảnh soi gương không tạo vòng."
]
}
],
"see": []
},
{
"id": "kidney-transplant",
"region": "urinary",
"urgent": 2,
"name": [
"Kidney transplant in children",
"Ghép thận ở trẻ em"
],
"also": "thận ghép; hẹp động mạch thận ghép; huyết khối tĩnh mạch thận ghép; tụ dịch bạch huyết; ứ nước thận ghép; rối loạn chức năng thận ghép",
"fig": "pediatric kidney transplant Doppler ultrasound complications",
"variants": [
{
"id": "stenosis",
"exam": "us-renal-transplant",
"name": [
"Transplant renal artery stenosis",
"Hẹp động mạch thận ghép"
],
"set": {
"artery": [
"Focal aliasing at the {anastomosis|proximal renal artery}, peak systolic velocity {v} cm/s, ratio to the iliac artery {ratio}.",
"Hiện tượng chồng phổ khu trú tại {miệng nối|đoạn gần động mạch thận}, vận tốc đỉnh tâm thu {v} cm/s, tỉ lệ so với động mạch chậu {ratio}."
],
"intrarenal": [
"Intrarenal tardus parvus waveforms, acceleration time {d} ms, resistive index {ri}.",
"Phổ trong thận dạng tardus parvus, thời gian tăng tốc {d} ms, chỉ số trở kháng {ri}."
]
},
"drop": [],
"end": [
[
"Doppler findings suggesting transplant renal artery stenosis at the {anastomosis|proximal artery}. CT or MR angiography, or catheter angiography for treatment.",
"Hình ảnh Doppler gợi ý hẹp động mạch thận ghép tại {miệng nối|đoạn gần}. Chụp mạch CLVT hoặc cộng hưởng từ, hoặc chụp mạch số hóa để điều trị."
]
]
},
{
"id": "thrombosis",
"exam": "us-renal-transplant",
"name": [
"Graft vessel thrombosis",
"Huyết khối mạch máu thận ghép"
],
"set": {
"vein": [
"{No flow in the renal vein, which contains echogenic thrombus|Renal vein patent}.",
"{Không có dòng chảy trong tĩnh mạch thận, lòng có huyết khối tăng âm|Tĩnh mạch thận thông}."
],
"intrarenal": [
"{Reversed diastolic flow in the intrarenal arteries|No arterial flow in the graft}.",
"{Dòng tâm trương đảo ngược ở động mạch trong thận|Không có dòng động mạch trong thận ghép}."
],
"graft": [
"Graft swollen, length {len} mm, with {reduced|absent} cortical perfusion.",
"Thận ghép phù to, dài {len} mm, tưới máu vỏ {giảm|mất}."
]
},
"drop": [],
"end": [
[
"{Renal vein thrombosis|Renal artery thrombosis} of the transplanted kidney. Tell the transplant surgeon at once.",
"{Huyết khối tĩnh mạch thận|Huyết khối động mạch thận} của thận ghép. Báo ngay phẫu thuật viên ghép."
]
]
},
{
"id": "collection",
"exam": "us-renal-transplant",
"name": [
"Collection around the graft",
"Tụ dịch quanh thận ghép"
],
"set": {
"around": [
"{Anechoic collection with thin septa|Echogenic collection|Collection with debris and a thick wall} {size} × {size2} mm at the {lower pole|upper pole|hilum}{|, compressing the collecting system}.",
"{Tụ dịch trống âm có vách mỏng|Tụ dịch tăng âm|Tụ dịch có cặn, thành dày} {size} × {size2} mm ở {cực dưới|cực trên|rốn thận}{|, chèn ép đài bể thận}."
]
},
"drop": [],
"end": [
[
"Collection around the graft, {probably a lymphocele|probably a haematoma|possibly an abscess}{|, causing hydronephrosis}. Follow up, or aspirate if it grows or is infected.",
"Tụ dịch quanh thận ghép, {nhiều khả năng tụ dịch bạch huyết|nhiều khả năng tụ máu|có thể áp xe}{|, gây ứ nước thận}. Theo dõi, hoặc chọc hút nếu tăng kích thước hoặc nhiễm trùng."
]
]
},
{
"id": "hydro",
"exam": "us-renal-transplant",
"name": [
"Hydronephrosis of the graft",
"Ứ nước thận ghép"
],
"set": {
"collecting": [
"Renal pelvis {ap} mm with calyceal dilatation; ureter dilated to the {vesicoureteric junction|level of a collection}; {grade worse than|grade the same as} on {date}.",
"Bể thận {ap} mm kèm giãn đài thận; niệu quản giãn đến {chỗ nối niệu quản - bàng quang|ngang ổ tụ dịch}; {nặng hơn|không đổi so với} lần khám ngày {date}."
],
"bladder": [
"Bladder {full|empty} at the time of scanning.",
"Bàng quang {đầy|rỗng} lúc khám."
]
},
"drop": [],
"end": [
[
"Hydronephrosis of the transplanted kidney, {increasing|stable}. Rescan after voiding; antegrade study if it persists with worsening function.",
"Ứ nước thận ghép, {tăng lên|ổn định}. Siêu âm lại sau đi tiểu; chụp bể thận xuôi dòng nếu tồn tại kèm chức năng giảm."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child after kidney transplantation with rising creatinine, low urine output, hypertension, fever or pain over the graft; or routine early scans.",
"Trẻ sau ghép thận có creatinin tăng, tiểu ít, tăng huyết áp, sốt hoặc đau vùng thận ghép; hoặc siêu âm thường quy giai đoạn sớm."
]
},
{
"kind": "epi",
"text": [
"Vascular complications such as thrombosis and stenosis are commoner in children because the vessels are small.",
"Biến chứng mạch máu như huyết khối và hẹp thường gặp hơn ở trẻ em vì mạch máu nhỏ."
],
"ref": "24025922",
"quote": "Vascular complications are more prevalent in pediatric patients because of the small vessel caliber and include vascular thrombosis and stenosis."
},
{
"kind": "next",
"text": [
"Ultrasound at the bedside quickly shows whether the graft vessels are patent.",
"Siêu âm tại giường nhanh chóng cho biết mạch máu thận ghép có thông hay không."
],
"ref": "34477970",
"quote": "After pediatric kidney transplantation, US can ensure immediate bedside diagnosis of vessel patency and possible postoperative non-vascular complications."
},
{
"kind": "trap",
"text": [
"Ultrasound cannot diagnose tubular necrosis or drug toxicity; it rules out other causes.",
"Siêu âm không chẩn đoán được hoại tử ống thận hay độc tính thuốc; siêu âm giúp loại trừ nguyên nhân khác."
],
"ref": "34477970",
"quote": "US is of little or no help in detection of tubular necrosis or drug toxicity, but it can exclude other differential diagnoses."
},
{
"kind": "cut",
"text": [
"Renal artery stenosis is a growing cause of hypertension after transplantation.",
"Hẹp động mạch thận ghép là nguyên nhân ngày càng được nhận biết của tăng huyết áp sau ghép."
],
"ref": "24305958",
"quote": "Transplant renal artery stenosis (TRAS) is an increasingly recognised cause of post-transplant hypertension."
},
{
"kind": "next",
"text": [
"Confirm suspected stenosis with CT or MR angiography.",
"Xác định hẹp nghi ngờ bằng chụp mạch CLVT hoặc cộng hưởng từ."
],
"ref": "24305958",
"quote": "TRAS diagnosis was refined using angio-computed tomography or angio-magnetic resonance imaging."
},
{
"kind": "cut",
"text": [
"Non-infected collections often settle on their own but need follow-up.",
"Tụ dịch không nhiễm trùng thường tự hết nhưng cần theo dõi."
],
"ref": "24025922",
"quote": "Noninfected collections frequently resolve spontaneously but should be monitored to exclude progression."
},
{
"kind": "trap",
"text": [
"Doppler and resistive index miss most changes of cortical perfusion in graft dysfunction.",
"Doppler và chỉ số trở kháng bỏ sót phần lớn thay đổi tưới máu vỏ khi thận ghép rối loạn chức năng."
],
"ref": "15528939",
"quote": "Ultrasound (US) and color Doppler are not sensitive enough to detect anomalies in cortical perfusion, which is affected in most graft dysfunctions."
},
{
"kind": "next",
"text": [
"Contrast ultrasound can look for stenosis, thrombosis, bleeding, pseudoaneurysm or fistula.",
"Siêu âm có chất tương phản có thể tìm hẹp, huyết khối, chảy máu, giả phình hoặc rò."
],
"ref": "33978794",
"quote": "CEUS is indicated to evaluate for vascular complications including vascular stenosis or thrombosis, active bleeding, pseudoaneurysms and arteriovenous fistulas."
},
{
"kind": "ddx",
"text": [
"Acute rejection, tubular necrosis, drug toxicity, pyelonephritis of the graft, arteriovenous fistula after biopsy, post-transplant lymphoproliferative disease.",
"Thải ghép cấp, hoại tử ống thận, độc tính thuốc, viêm thận bể thận ghép, rò động tĩnh mạch sau sinh thiết, bệnh tăng sinh lympho sau ghép."
]
}
],
"see": []
},
{
"id": "neurogenic-bladder",
"region": "urinary",
"urgent": 1,
"name": [
"Neurogenic bladder",
"Bàng quang thần kinh"
],
"also": "bàng quang thần kinh; tật nứt đốt sống; thoát vị tủy - màng tủy; bàng quang hình cây thông; trào ngược bàng quang niệu quản; thông tiểu sạch ngắt quãng",
"fig": "neurogenic bladder spina bifida ultrasound",
"variants": [
{
"id": "highrisk",
"exam": "us-urinary",
"name": [
"Ultrasound with upper tract change",
"Siêu âm có thay đổi đường tiết niệu trên"
],
"set": {
"right": [
"Right kidney: length {len} mm, pelvis {ap} mm with calyceal dilatation{, thin cortex|}.",
"Thận phải: dài {len} mm, bể thận {ap} mm kèm giãn đài thận{, vỏ thận mỏng|}."
],
"ureters": [
"{Right|Left|Both} ureter(s) dilated to {d} mm.",
"Niệu quản {phải|trái|hai bên} giãn {d} mm."
],
"bladder": [
"Bladder wall thick and trabeculated, {thick} mm at a volume of {vol} ml{, with diverticula|}; post-void residual {vol2} ml.",
"Thành bàng quang dày, có bè, {thick} mm ở thể tích {vol} ml{, kèm túi thừa|}; nước tiểu tồn lưu sau tiểu {vol2} ml."
]
},
"drop": [],
"end": [
[
"Thick-walled trabeculated bladder with {right|left|bilateral} upper tract dilatation, a sign of a high-pressure bladder. Urodynamic study.",
"Bàng quang thành dày có bè, kèm giãn đường tiết niệu trên {phải|trái|hai bên}, dấu hiệu bàng quang áp lực cao. Đo niệu động học."
]
]
},
{
"id": "vcug",
"exam": "fl-vcug",
"name": [
"Cystogram",
"Chụp bàng quang"
],
"set": {
"bladder": [
"Bladder elongated and trabeculated with a pine-tree shape{ and diverticula|}; bladder neck {open at rest|closed}.",
"Bàng quang dài, có bè, hình cây thông{ kèm túi thừa|}; cổ bàng quang {mở lúc nghỉ|đóng}."
],
"right": [
"Right side: {vesicoureteral reflux grade {grade}|no reflux}.",
"Bên phải: {trào ngược bàng quang niệu quản độ {grade}|không trào ngược}."
],
"left": [
"Left side: {vesicoureteral reflux grade {grade2}|no reflux}.",
"Bên trái: {trào ngược bàng quang niệu quản độ {grade2}|không trào ngược}."
],
"residual": [
"{Incomplete emptying after voiding|The bladder empties completely after voiding}.",
"{Bàng quang không tự tháo hết sau tiểu|Bàng quang tháo hết sau tiểu}."
]
},
"drop": [],
"end": [
[
"Neurogenic bladder pattern{ with vesicoureteral reflux|}.",
"Hình ảnh bàng quang thần kinh{ kèm trào ngược bàng quang niệu quản|}."
]
]
},
{
"id": "stable",
"exam": "us-urinary",
"name": [
"Routine surveillance, no change",
"Theo dõi định kỳ, không thay đổi"
],
"set": {
"bladder": [
"Bladder wall {thick} mm at a volume of {vol} ml, {smooth|mildly trabeculated}; post-void or post-catheter residual {vol2} ml.",
"Thành bàng quang {thick} mm ở thể tích {vol} ml, {nhẵn|có bè nhẹ}; tồn lưu sau tiểu hoặc sau thông {vol2} ml."
],
"other": [
"No hydronephrosis; kidney lengths unchanged compared with {date}. No collection around the kidneys; adrenal glands unremarkable.",
"Không ứ nước thận; chiều dài hai thận không đổi so với ngày {date}. Không có tụ dịch quanh thận; tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"Neurogenic bladder without upper tract dilatation, stable since {date}.",
"Bàng quang thần kinh không giãn đường tiết niệu trên, ổn định từ ngày {date}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with spina bifida, spinal cord injury or a tethered cord on clean intermittent catheterisation; urinary infections, wetting or a rise in creatinine.",
"Trẻ có tật nứt đốt sống, tổn thương tủy sống hoặc tủy bám thấp, đang thông tiểu sạch ngắt quãng; nhiễm trùng tiểu, són tiểu hoặc creatinin tăng."
]
},
{
"kind": "epi",
"text": [
"Spina bifida is the commonest cause of neurogenic bladder in children.",
"Tật nứt đốt sống là nguyên nhân thường gặp nhất của bàng quang thần kinh ở trẻ em."
],
"ref": "38057255",
"quote": "Spina bifida is the most common cause of neurogenic bladder dysfunction in children."
},
{
"kind": "epi",
"text": [
"Ultrasound showed hydronephrosis in about a third and bladder trabeculation or thickening in 43.6%.",
"Siêu âm thấy ứ nước thận ở khoảng một phần ba và bàng quang có bè hoặc dày thành ở 43,6%."
],
"ref": "36999336",
"quote": "Urinary tract ultrasound imaging revealed hydronephrosis in 44 patients (35.9%), parenchymal thinning in 20 patients (17.1%), increased parenchymal echo in 20 patients (17.1%) and trabeculation or increase in wall thickness of the bladder in 51 patients (43.6%)."
},
{
"kind": "cut",
"text": [
"Reflux was found in 31.6% on cystography.",
"Chụp bàng quang thấy trào ngược ở 31,6%."
],
"ref": "36999336",
"quote": "Voiding cystogram revealed the presence of vesicoureteral reflux in a total of 37 patients (31.6%), with 28 patients being unilateral and 9 patients bilateral."
},
{
"kind": "trap",
"text": [
"Wall thickness rises as the bladder empties, so always give the volume.",
"Thành bàng quang dày lên khi bàng quang vơi, nên luôn ghi kèm thể tích."
],
"ref": "38057255",
"quote": "In all BWT measurements, a significant increase in wall thickness was observed with decreasing bladder volume."
},
{
"kind": "trap",
"text": [
"Bladder wall thickness on ultrasound cannot replace urodynamics.",
"Bề dày thành bàng quang trên siêu âm không thay thế được niệu động học."
],
"ref": "34332835",
"quote": "As BWT ultrasound cannot identify bladder dysfunction of children with spina bifida, this cannot be used as a substitute for invasive urodynamics."
},
{
"kind": "next",
"text": [
"Early urodynamics help find bladders that put the upper tracts at risk.",
"Đo niệu động học sớm giúp phát hiện bàng quang đe dọa đường tiết niệu trên."
],
"ref": "10992409",
"quote": "Early urodynamic studies are recommended for spina bifida to help identify bladder characteristics that may cause a risk of upper tract deterioration."
},
{
"kind": "cut",
"text": [
"Most had a leak point pressure above 40 cm of water.",
"Phần lớn có áp lực rò trên 40 cm nước."
],
"ref": "10992409",
"quote": "Uninhibited detrusor contractions and an areflexic bladder were identified in 6% and 43% of patients, respectively, while 19% had decreased compliance and 75% had leak point pressure greater than 40 cm. water."
},
{
"kind": "ddx",
"text": [
"Posterior urethral valves, non-neurogenic voiding dysfunction (Hinman syndrome), bladder outlet obstruction, prune belly syndrome.",
"Van niệu đạo sau, rối loạn đi tiểu không do thần kinh (hội chứng Hinman), tắc nghẽn đường ra bàng quang, hội chứng bụng quả mận."
]
}
],
"see": []
},
{
"id": "pyomyositis",
"region": "msk",
"urgent": 2,
"name": [
"Pyomyositis and deep soft tissue infection",
"Viêm cơ mủ và nhiễm trùng mô mềm sâu"
],
"also": "viêm cơ mủ; áp xe cơ; áp xe cơ thắt lưng chậu; viêm cơ bịt; viêm cân hoại tử; nhiễm trùng mô mềm; tụ cầu vàng",
"fig": "pyomyositis children MRI",
"variants": [
{
"id": "phlegmon",
"exam": "mr-msk",
"name": [
"Early pyomyositis without abscess",
"Viêm cơ mủ giai đoạn sớm, chưa áp xe"
],
"set": {
"technique": [
"T1, fluid-sensitive (STIR or fat-suppressed T2) sequences of the {side} {level}{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, chuỗi nhạy dịch (STIR hoặc T2 xóa mỡ) vùng {level} {side}{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"soft": [
"High T2 signal and swelling of the {obturator internus|iliopsoas|gluteal|quadriceps|calf} muscle(s), with diffuse enhancement and no fluid collection.",
"Tăng tín hiệu T2 và phù cơ {bịt trong|thắt lưng chậu|mông|tứ đầu đùi|cẳng chân}, ngấm thuốc lan tỏa, không có ổ dịch."
],
"joint": [
"{No joint effusion|Small reactive effusion of the {side} hip}.",
"{Không tràn dịch khớp|Tràn dịch phản ứng lượng ít khớp háng {side}}."
]
},
"drop": [],
"end": [
[
"Pyomyositis of the {obturator internus|iliopsoas|gluteal|quadriceps|calf} muscle(s), no abscess.",
"Viêm cơ mủ cơ {bịt trong|thắt lưng chậu|mông|tứ đầu đùi|cẳng chân}, chưa có áp xe."
]
]
},
{
"id": "abscess",
"exam": "mr-msk",
"name": [
"Intramuscular abscess",
"Áp xe trong cơ"
],
"set": {
"technique": [
"T1, fluid-sensitive (STIR or fat-suppressed T2) sequences of the {side} {level}{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, chuỗi nhạy dịch (STIR hoặc T2 xóa mỡ) vùng {level} {side}{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"soft": [
"Rim-enhancing fluid collection {size} × {size2} × {size3} mm in the {iliopsoas|obturator|gluteal|thigh} muscles, with surrounding muscle oedema.",
"Ổ dịch ngấm thuốc viền {size} × {size2} × {size3} mm trong cơ {thắt lưng chậu|bịt|mông|đùi}, phù cơ xung quanh."
],
"marrow": [
"{No bone marrow oedema|Bone marrow oedema of the adjacent {level}, suspicious for osteomyelitis}.",
"{Không phù tủy xương|Phù tủy xương {level} kế cận, nghi viêm xương tủy}."
]
},
"drop": [],
"end": [
[
"Intramuscular abscess{|, with suspected osteomyelitis}. Consider drainage.",
"Áp xe trong cơ{|, nghi kèm viêm xương tủy}. Cân nhắc dẫn lưu."
]
]
},
{
"id": "us",
"exam": "us-soft",
"name": [
"Ultrasound of a limb abscess",
"Siêu âm áp xe chi"
],
"set": {
"muscle": [
"{Hypoechoic collection with debris and no internal flow, {size} × {size2} mm|Swollen hyperechoic muscle without a collection} in the {level} muscles.",
"{Ổ dịch giảm âm có cặn, không có dòng chảy bên trong, {size} × {size2} mm|Cơ phù, tăng âm, chưa có ổ dịch} ở cơ {level}."
],
"flow": [
"Increased flow around the lesion.",
"Tăng tưới máu quanh tổn thương."
]
},
"drop": [
"mass"
],
"end": [
[
"{Intramuscular abscess|Pyomyositis without a drainable collection} in the {level}.",
"{Áp xe trong cơ|Viêm cơ mủ chưa có ổ dịch dẫn lưu được} ở {level}."
]
]
},
{
"id": "nf",
"exam": "mr-msk",
"name": [
"Signs of necrotising fasciitis",
"Dấu hiệu viêm cân hoại tử"
],
"set": {
"technique": [
"T1, fluid-sensitive (STIR or fat-suppressed T2) sequences of the {side} {level}{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, chuỗi nhạy dịch (STIR hoặc T2 xóa mỡ) vùng {level} {side}{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"soft": [
"Thick high T2 signal in the deep and intermuscular fascia, {d} mm, across {n} compartments{, with gas|}; patchy loss of fascial enhancement.",
"Tăng tín hiệu T2 dày ở cân sâu và cân liên cơ, {d} mm, lan {n} khoang{, có khí|}; mất ngấm thuốc cân từng vùng."
]
},
"drop": [],
"end": [
[
"Findings suspicious for necrotising fasciitis. Tell the surgeon at once; imaging must not delay surgery.",
"Hình ảnh nghi viêm cân hoại tử. Báo ngay phẫu thuật viên; chẩn đoán hình ảnh không được làm chậm phẫu thuật."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with fever, limp or refusal to walk, hip or thigh pain and raised inflammatory markers; septic arthritis or osteomyelitis is often suspected first.",
"Trẻ sốt, đi khập khiễng hoặc không chịu đi, đau háng hoặc đùi, chỉ số viêm tăng; thường nghi viêm khớp nhiễm khuẩn hoặc viêm xương tủy trước."
]
},
{
"kind": "epi",
"text": [
"The muscles most often involved are the iliopsoas, obturators and gluteal muscles.",
"Các cơ hay bị nhất là cơ thắt lưng chậu, cơ bịt và cơ mông."
],
"ref": "34411048",
"quote": "Iliopsoas, obturator musculature, and gluteus musculature were the most commonly affected muscle groups."
},
{
"kind": "epi",
"text": [
"Staphylococcus aureus is the usual organism.",
"Tụ cầu vàng là tác nhân thường gặp."
],
"ref": "34411048",
"quote": "Staphylococcus aureus was the most common offending organism."
},
{
"kind": "trap",
"text": [
"Obturator or calf involvement often means other muscles are infected too.",
"Tổn thương cơ bịt hoặc cơ cẳng chân thường đi kèm nhiễm trùng ở cơ khác."
],
"ref": "34411048",
"quote": "Obturator and calf muscle involvement were strongly associated with multifocal involvement."
},
{
"kind": "next",
"text": [
"Ultrasound first in the limbs; MRI is the test of choice in the pelvis.",
"Siêu âm trước ở chi; cộng hưởng từ là lựa chọn hàng đầu ở vùng chậu."
],
"ref": "12695827",
"quote": "Ultrasound should be the first imaging modality in the extremities."
},
{
"kind": "cut",
"text": [
"Infected muscle shows high T2 signal, ill-defined margins and enhancement.",
"Cơ nhiễm trùng tăng tín hiệu T2, bờ không rõ và ngấm thuốc."
],
"ref": "12695827",
"quote": "In all patients who had MRI ( n=8) the infected muscles were found to have the following features: hyperintensity on the T2-weighted images, diffuse borders and contrast enhancement."
},
{
"kind": "trap",
"text": [
"Gadolinium is not needed when the images before contrast are normal.",
"Không cần tiêm gadolinium khi hình ảnh trước tiêm bình thường."
],
"ref": "21523583",
"quote": "There is an increasing understanding of the appropriate role for gadolinium enhancement, which is not indicated when the pre-gadolinium images are normal."
},
{
"kind": "cut",
"text": [
"Deep fascial signal thicker than 3 mm is an important sign of necrotising fasciitis.",
"Tín hiệu cân sâu dày trên 3 mm là dấu hiệu quan trọng của viêm cân hoại tử."
],
"ref": "24288403",
"quote": "The presence of thick (>3 mm) hyperintense signal in the deep fascia (particularly intermuscular fascia) on fat-suppressed T2 weighted or short tau inversion-recovery images is an important marker for necrotizing fasciitis."
},
{
"kind": "cut",
"text": [
"Involvement of several compartments makes necrotising fasciitis more likely.",
"Tổn thương nhiều khoang làm tăng khả năng viêm cân hoại tử."
],
"ref": "24288403",
"quote": "Involvement of multiple musculofascial compartments increases the likelihood of necrotizing fasciitis."
},
{
"kind": "trap",
"text": [
"Fascial high signal is not specific; it is also seen with muscle tears and non-infective fasciitis.",
"Tăng tín hiệu cân không đặc hiệu; cũng gặp khi rách cơ và viêm cân không nhiễm trùng."
],
"ref": "24288403",
"quote": "It is important to remember that T2-hyperintense signal in the deep fascia is not specific to necrotizing fasciitis and can also be seen in cases such as non-infective inflammatory fasciitis or muscle tear."
},
{
"kind": "ddx",
"text": [
"Septic arthritis of the hip, osteomyelitis, muscle tear or haematoma, inflammatory myositis, soft tissue sarcoma.",
"Viêm khớp háng nhiễm khuẩn, viêm xương tủy, rách cơ hoặc tụ máu, viêm cơ tự miễn, sarcoma mô mềm."
]
}
],
"see": []
},
{
"id": "hearing-loss",
"region": "head",
"urgent": 1,
"name": [
"Sensorineural hearing loss: inner ear imaging",
"Giảm thính lực tiếp nhận: chẩn đoán hình ảnh tai trong"
],
"also": "giảm thính lực tiếp nhận; điếc bẩm sinh; giãn cống tiền đình; dị dạng phân chia không hoàn toàn; Mondini; thiểu sản thần kinh ốc tai; cấy ốc tai",
"fig": "sensorineural hearing loss children CT MRI inner ear",
"variants": [
{
"id": "eva",
"exam": "ct-temporal",
"name": [
"Enlarged vestibular aqueduct",
"Giãn cống tiền đình"
],
"set": {
"aqueduct": [
"{Right|Left|Both} vestibular aqueduct(s) enlarged, midpoint width {d} mm, operculum width {d2} mm.",
"Cống tiền đình {phải|trái|hai bên} giãn, bề rộng điểm giữa {d} mm, bề rộng lỗ mở {d2} mm."
],
"cochlea": [
"Cochleae: {normal|deficient modiolus with fused apical and middle turns}.",
"Ốc tai: {bình thường|thiếu trụ ốc, vòng giữa và vòng đỉnh dính nhau}."
]
},
"drop": [],
"end": [
[
"Enlarged vestibular aqueduct on the {right|left|both sides}{|, with incomplete partition type 2}. Genetic testing for SLC26A4; avoid head injury.",
"Giãn cống tiền đình {phải|trái|hai bên}{|, kèm phân chia không hoàn toàn type 2}. Xét nghiệm gen SLC26A4; tránh chấn thương đầu."
]
]
},
{
"id": "ip",
"exam": "ct-temporal",
"name": [
"Cochlear malformation",
"Dị dạng ốc tai"
],
"set": {
"cochlea": [
"{Right|Left|Both} cochlea(s): {apical and middle turns fused into a cystic apex with a deficient modiolus (incomplete partition type 2)|cystic cochlea without a modiolus (incomplete partition type 1)|cochlea and vestibule forming a single cavity (common cavity)|no cochlea (cochlear aplasia)}.",
"Ốc tai {phải|trái|hai bên}: {vòng giữa và vòng đỉnh dính thành đỉnh dạng nang, thiếu trụ ốc (phân chia không hoàn toàn type 2)|ốc tai dạng nang không có trụ ốc (phân chia không hoàn toàn type 1)|ốc tai và tiền đình tạo một khoang chung (khoang chung)|không có ốc tai (bất sản ốc tai)}."
],
"vestibule": [
"Vestibule {dilated|normal}.",
"Tiền đình {giãn|bình thường}."
]
},
"drop": [],
"end": [
[
"{Incomplete partition type 2|Incomplete partition type 1|Common cavity|Cochlear aplasia} on the {right|left|both sides}. MRI for the cochlear nerves before implantation.",
"{Phân chia không hoàn toàn type 2|Phân chia không hoàn toàn type 1|Khoang chung|Bất sản ốc tai} {bên phải|bên trái|hai bên}. Chụp cộng hưởng từ đánh giá thần kinh ốc tai trước khi cấy."
]
]
},
{
"id": "cnd",
"exam": "mr-iac",
"name": [
"Cochlear nerve deficiency",
"Thiểu sản hoặc bất sản thần kinh ốc tai"
],
"set": {
"nerves": [
"{Right|Left} cochlear nerve {absent|smaller than the facial nerve} on oblique sagittal images; {narrow internal auditory canal|internal auditory canal of normal width}.",
"Thần kinh ốc tai {phải|trái} {không có|nhỏ hơn thần kinh mặt} trên mặt cắt dọc chếch; {ống tai trong hẹp|ống tai trong bề rộng bình thường}."
],
"cochlea": [
"Cochlea {normal|with a narrow cochlear aperture}.",
"Ốc tai {bình thường|lỗ ốc tai hẹp}."
]
},
"drop": [],
"end": [
[
"{Aplasia|Hypoplasia} of the {right|left} cochlear nerve. This affects cochlear implant planning on that side.",
"{Bất sản|Thiểu sản} thần kinh ốc tai {phải|trái}. Điều này ảnh hưởng đến kế hoạch cấy ốc tai bên đó."
]
]
},
{
"id": "normal",
"exam": "mr-iac",
"name": [
"Normal MRI before cochlear implant",
"Cộng hưởng từ bình thường trước cấy ốc tai"
],
"set": {
"cochlea": [
"Cochleae: normal size and turns, fluid signal preserved in all turns, no fibrosis or ossification.",
"Ốc tai: kích thước và số vòng bình thường, tín hiệu dịch còn ở mọi vòng, không xơ hóa hay cốt hóa."
],
"brain": [
"Brain: {normal|scattered white matter high T2 signal, as seen after congenital cytomegalovirus}.",
"Não: {bình thường|rải rác tăng tín hiệu T2 chất trắng, như gặp sau nhiễm cytomegalovirus bẩm sinh}."
]
},
"drop": [],
"end": [
[
"Normal inner ears and cochlear nerves{|, with white matter changes that may point to congenital cytomegalovirus}. No imaging barrier to cochlear implantation.",
"Tai trong và thần kinh ốc tai bình thường{|, kèm thay đổi chất trắng có thể gợi ý nhiễm cytomegalovirus bẩm sinh}. Không có trở ngại hình ảnh cho cấy ốc tai."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child who failed newborn hearing screening, has confirmed sensorineural hearing loss, sudden or progressive loss, or is being assessed for a cochlear implant.",
"Trẻ không đạt sàng lọc thính lực sơ sinh, đã xác định giảm thính lực tiếp nhận, giảm đột ngột hoặc tiến triển, hoặc đang đánh giá cấy ốc tai."
]
},
{
"kind": "epi",
"text": [
"Most congenital hearing loss is membranous and does not show on imaging.",
"Phần lớn điếc bẩm sinh là tổn thương màng, không thấy trên chẩn đoán hình ảnh."
],
"ref": "28840850",
"quote": "The majority of congenital hearing loss causes (80%) are membranous malformations."
},
{
"kind": "epi",
"text": [
"About 20% have bony labyrinth malformations visible on CT and MRI.",
"Khoảng 20% có dị dạng mê đạo xương, thấy được trên CLVT và cộng hưởng từ."
],
"ref": "28840850",
"quote": "The remaining 20% have various malformations involving the bony labyrinth and, therefore, can be radiologically demonstrated by computerized tomography and magnetic resonance imaging."
},
{
"kind": "next",
"text": [
"MRI had a higher yield than CT and is the first test for bilateral loss.",
"Cộng hưởng từ cho tỉ lệ phát hiện cao hơn CLVT và là xét nghiệm đầu tiên khi giảm thính lực hai bên."
],
"ref": "29605351",
"quote": "The diagnostic yield of MR (34%) was considerably higher than that of CT (20%)."
},
{
"kind": "cut",
"text": [
"Abnormalities were commoner with profound and with asymmetric loss.",
"Bất thường gặp nhiều hơn khi giảm thính lực sâu và không cân xứng."
],
"ref": "29605351",
"quote": "We found a higher rate of abnormalities in children with profound hearing loss (41%) compared to milder hearing loss (8-29%), and in asymmetric SNHL (52%) compared to symmetric SNHL (30%)."
},
{
"kind": "trap",
"text": [
"Adding CT to MRI found little more, mostly subtle incomplete partition type 2, at a radiation cost.",
"Thêm CLVT vào cộng hưởng từ phát hiện thêm ít, chủ yếu phân chia không hoàn toàn type 2 kín đáo, nhưng tốn liều tia."
],
"ref": "31547783",
"quote": "MRI detected 32/54 cases of cochleovestibular dysplasia, with the majority of the additional CT findings comprising subtle incomplete partition type 2 (IP2) anomalies."
},
{
"kind": "cut",
"text": [
"The Cincinnati criteria (midpoint over 0.9 mm or operculum over 1.9 mm) found more enlarged aqueducts than the 1.5 mm rule.",
"Tiêu chuẩn Cincinnati (điểm giữa trên 0,9 mm hoặc lỗ mở trên 1,9 mm) phát hiện nhiều giãn cống tiền đình hơn ngưỡng 1,5 mm."
],
"ref": "19328346",
"quote": "Comparison of the Cincinnati criteria (midpoint >0.9 mm or operculum >1.9 mm) to the Valvassori criterion (midpoint > or =1.5 mm) for enlarged vestibular aqueduct (EVA) in pediatric cochlear implant patients."
},
{
"kind": "epi",
"text": [
"In unilateral loss, cochlear nerve deficiency was common on MRI.",
"Ở giảm thính lực một bên, thiểu sản thần kinh ốc tai thường gặp trên cộng hưởng từ."
],
"ref": "30946449",
"quote": "Cochlear nerve deficiency and associated cochlear aperture stenosis had a pooled frequency of 16% for MRI (95% CI, 3%-29%) and 44% for CT (95% CI, 36%-53%), respectively."
},
{
"kind": "next",
"text": [
"Implant outcomes depend closely on the state of the cochlear nerve.",
"Kết quả cấy ốc tai phụ thuộc chặt chẽ vào tình trạng thần kinh ốc tai."
],
"ref": "28840850",
"quote": "Hearing and language outcomes after various implantation methods are closely related to the status of the cochlear nerve, and a practical classification of the cochlear nerve deficiency is also provided."
},
{
"kind": "ddx",
"text": [
"Congenital cytomegalovirus, labyrinthitis ossificans after meningitis, otosclerosis, vestibular schwannoma in neurofibromatosis type 2, conductive loss from middle ear disease.",
"Nhiễm cytomegalovirus bẩm sinh, viêm mê đạo cốt hóa sau viêm màng não, xơ cứng tai, u bao dây VIII trong u xơ thần kinh type 2, giảm thính lực dẫn truyền do bệnh tai giữa."
]
}
],
"see": []
}
],
"refs": {
"17274816": {
"title": "Holoprosencephaly.",
"authors": "Dubourg C, Bendavid C, Pasquier L, et al.",
"journal": "Orphanet J Rare Dis",
"year": "2007",
"doi": "10.1186/1750-1172-2-8"
},
"33517337": {
"title": "Neurodevelopmental Outcomes following Prenatal Diagnosis of Isolated Corpus Callosum Agenesis: A Systematic Review.",
"authors": "Bernardes da Cunha S, Carneiro MC, Miguel Sa M, et al.",
"journal": "Fetal Diagn Ther",
"year": "2021",
"doi": "10.1159/000512534"
},
"29797040": {
"title": "[Dandy-Walker malformation].",
"authors": "Reith W, Haussmann A",
"journal": "Radiologe",
"year": "2018",
"doi": "10.1007/s00117-018-0403-7"
},
"32779696": {
"title": "Definitions and classification of malformations of cortical development: practical guidelines.",
"authors": "Severino M, Geraldo AF, Utz N, et al.",
"journal": "Brain",
"year": "2020",
"doi": "10.1093/brain/awaa174"
},
"15863665": {
"title": "Genetics of the polymicrogyria syndromes.",
"authors": "Jansen A, Andermann E",
"journal": "J Med Genet",
"year": "2005",
"doi": "10.1136/jmg.2004.023952"
},
"17053602": {
"title": "The management of vein of Galen aneurysmal malformations.",
"authors": "Lasjaunias PL, Chng SM, Sachet M, et al.",
"journal": "Neurosurgery",
"year": "2006",
"doi": "10.1227/01.NEU.0000237445.39514.16"
},
"28076893": {
"title": "Pseudofeeders on fetal magnetic resonance imaging predict outcome in vein of Galen malformations.",
"authors": "Saliou G, Vraka I, Teglas JP, et al.",
"journal": "Ann Neurol",
"year": "2017",
"doi": "10.1002/ana.24873"
},
"29860355": {
"title": "Vein of Galen Aneurysmal Malformation: Advances in Management and Endovascular treatment.",
"authors": "Berenstein A, Paramasivam S, Sorscher M, et al.",
"journal": "Neurosurgery",
"year": "2019",
"doi": "10.1093/neuros/nyy100"
},
"35020567": {
"title": "The outcome of the vein of Galen aneurysmal malformation cases diagnosed prenatally.",
"authors": "Turkyilmaz G, Arisoy R, Turkyilmaz S, et al.",
"journal": "J Obstet Gynaecol",
"year": "2022",
"doi": "10.1080/01443615.2021.2012439"
},
"31713850": {
"title": "Long-term outcome of vein of Galen malformation.",
"authors": "Taffin H, Maurey H, Ozanne A, et al.",
"journal": "Dev Med Child Neurol",
"year": "2020",
"doi": "10.1111/dmcn.14392"
},
"22021545": {
"title": "Breathe in... breathe out... stop breathing: does phase of respiration affect the Haller index in patients with pectus excavatum?",
"authors": "Birkemeier KL, Podberesky DJ, Salisbury S, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2011",
"doi": "10.2214/AJR.11.6430"
},
"36307555": {
"title": "Pectus excavatum in motion: dynamic evaluation using real-time MRI.",
"authors": "Grafe D, Lacher M, Martynov I, et al.",
"journal": "Eur Radiol",
"year": "2023",
"doi": "10.1007/s00330-022-09197-1"
},
"30078482": {
"title": "Quantification of pectus excavatum: Anatomic indices.",
"authors": "Sujka JA, St Peter SD",
"journal": "Semin Pediatr Surg",
"year": "2018",
"doi": "10.1053/j.sempedsurg.2018.05.006"
},
"35216798": {
"title": "Mini thoracic CT adequately determines Haller index and decreases radiation exposure in children with pectus excavatum.",
"authors": "Gosztyla CE, Petrosyan M, Kane T, et al.",
"journal": "J Pediatr Surg",
"year": "2022",
"doi": "10.1016/j.jpedsurg.2022.01.040"
},
"33256973": {
"title": "Cardiovascular MRI assessment of pectus excavatum in pediatric patients and postoperative simulation using vacuum bell.",
"authors": "Stagnaro N, Trocchio G, Torre M, et al.",
"journal": "J Pediatr Surg",
"year": "2021",
"doi": "10.1016/j.jpedsurg.2020.11.017"
},
"16939680": {
"title": "Common aortic arch anomalies: diagnosis and management.",
"authors": "Juraszek AL, Guleserian KJ",
"journal": "Curr Treat Options Cardiovasc Med",
"year": "2006",
"doi": "10.1007/s11936-006-0046-2"
},
"27301603": {
"title": "Vascular rings.",
"authors": "Backer CL, Monge MC, Popescu AR, et al.",
"journal": "Semin Pediatr Surg",
"year": "2016",
"doi": "10.1053/j.sempedsurg.2016.02.009"
},
"38960285": {
"title": "Double aortic arch: a comparison of fetal cardiovascular magnetic resonance, postnatal computed tomography and surgical findings.",
"authors": "van Poppel MPM, Lloyd DFA, Steinweg JK, et al.",
"journal": "J Cardiovasc Magn Reson",
"year": "2024",
"doi": "10.1016/j.jocmr.2024.101053"
},
"29961107": {
"title": "Routine multi detector computed tomography evaluation of tracheal impairment compared to laryngo-tracheal endoscopy in children with vascular ring.",
"authors": "Muller CO, Derycke L, Kheniche A, et al.",
"journal": "Pediatr Surg Int",
"year": "2018",
"doi": "10.1007/s00383-018-4279-4"
},
"24025922": {
"title": "Imaging of pediatric renal transplants and their complications: a pictorial review.",
"authors": "Nixon JN, Biyyam DR, Stanescu L, et al.",
"journal": "Radiographics",
"year": "2013",
"doi": "10.1148/rg.335125150"
},
"34477970": {
"title": "The diagnostic value of Doppler ultrasonography after pediatric kidney transplantation.",
"authors": "Franke D",
"journal": "Pediatr Nephrol",
"year": "2022",
"doi": "10.1007/s00467-021-05253-y"
},
"24305958": {
"title": "Transplant renal artery stenosis in children: risk factors and outcome after endovascular treatment.",
"authors": "Ghirardo G, De Franceschi M, Vidal E, et al.",
"journal": "Pediatr Nephrol",
"year": "2014",
"doi": "10.1007/s00467-013-2681-7"
},
"33978794": {
"title": "Contrast-enhanced ultrasound of transplant organs - liver and kidney - in children.",
"authors": "Franke D, Daugherty RJ, Kljucevsek D, et al.",
"journal": "Pediatr Radiol",
"year": "2021",
"doi": "10.1007/s00247-020-04867-y"
},
"15528939": {
"title": "Color Doppler ultrasound in renal transplant: role of resistive index versus renal cortical ratio in the evaluation of renal transplant diseases.",
"authors": "Drudi FM, Pretagostini R, Padula S, et al.",
"journal": "Nephron Clin Pract",
"year": "2004",
"doi": "10.1159/000080675"
},
"36999336": {
"title": "Risk determination for upper urinary tract damage in children with neuropathic bladder.",
"authors": "Ekberli G, Taner S",
"journal": "J Paediatr Child Health",
"year": "2023",
"doi": "10.1111/jpc.16402"
},
"34332835": {
"title": "Can ultrasound measurement of bladder wall thickness be a useful adjunct for regular urodynamics in children with spina bifida?",
"authors": "Togo M, Kitta T, Chiba H, et al.",
"journal": "J Pediatr Urol",
"year": "2021",
"doi": "10.1016/j.jpurol.2021.07.007"
},
"38057255": {
"title": "Effect of bladder volume and compliance on ultrasonographic measurement of bladder wall thickness in children with neurogenic bladder dysfunction.",
"authors": "Bozbeyoglu SG, Ersoy F, Canmemis A, et al.",
"journal": "J Pediatr Urol",
"year": "2024",
"doi": "10.1016/j.jpurol.2023.11.015"
},
"10992409": {
"title": "The urodynamic profile of myelodysplasia in childhood with spinal closure during gestation.",
"authors": "Holzbeierlein J, Pope JC IV, Adams MC, et al.",
"journal": "J Urol",
"year": "2000",
"doi": ""
},
"34411048": {
"title": "Primary Bacterial Pyomyositis in Children: A Systematic Review.",
"authors": "Vij N, Ranade AS, Kang P, et al.",
"journal": "J Pediatr Orthop",
"year": "2021",
"doi": "10.1097/BPO.0000000000001944"
},
"12695827": {
"title": "Ultrasound and MRI features of pyomyositis in children.",
"authors": "Trusen A, Beissert M, Schultz G, et al.",
"journal": "Eur Radiol",
"year": "2003",
"doi": "10.1007/s00330-002-1585-x"
},
"21523583": {
"title": "Infection: musculoskeletal.",
"authors": "Jaramillo D",
"journal": "Pediatr Radiol",
"year": "2011",
"doi": "10.1007/s00247-011-2001-y"
},
"24288403": {
"title": "MRI in necrotizing fasciitis of the extremities.",
"authors": "Ali SZ, Srinivasan S, Peh WCG",
"journal": "Br J Radiol",
"year": "2014",
"doi": "10.1259/bjr.20130560"
},
"30946449": {
"title": "Assessment of the Clinical Benefit of Imaging in Children With Unilateral Sensorineural Hearing Loss: A Systematic Review and Meta-analysis.",
"authors": "Ropers FG, Pham ENB, Kant SG, et al.",
"journal": "JAMA Otolaryngol Head Neck Surg",
"year": "2019",
"doi": "10.1001/jamaoto.2019.0121"
},
"19328346": {
"title": "Enlarged vestibular aqueduct in pediatric sensorineural hearing loss.",
"authors": "Dewan K, Wippold FJ, Lieu JEC",
"journal": "Otolaryngol Head Neck Surg",
"year": "2009",
"doi": "10.1016/j.otohns.2008.12.035"
},
"28840850": {
"title": "Classification and Current Management of Inner Ear Malformations.",
"authors": "Sennaroglu L, Bajin MD",
"journal": "Balkan Med J",
"year": "2017",
"doi": "10.4274/balkanmedj.2017.0367"
},
"31547783": {
"title": "Is CT necessary for imaging paediatric congenital sensorineural hearing loss?",
"authors": "Chin O, Dharsono F, Kuthubutheen J, et al.",
"journal": "Cochlear Implants Int",
"year": "2020",
"doi": "10.1080/14670100.2019.1669291"
},
"29605351": {
"title": "Evaluation of the outcome of CT and MR imaging in pediatric patients with bilateral sensorineural hearing loss.",
"authors": "van Beeck Calkoen EA, Merkus P, Goverts ST, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2018",
"doi": "10.1016/j.ijporl.2018.02.022"
}
}
});
