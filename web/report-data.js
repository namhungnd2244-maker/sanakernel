// Report templates for paediatric imaging, drafted by AI and not yet reviewed by a doctor.
// {name} is a blank, {a|b} a choice. sana_kernel/reports.py checks the form of the list below.
"use strict";
window.SANA_REPORTS = {
"prepared":"2026-12-26",
"exams":[
{
"id":"us-abdomen",
"mod":"us",
"name":[
"ABDOMINAL ULTRASOUND",
"SIÊU ÂM BỤNG"
],
"lines":[
[
"liver",
[
"Liver: normal size, smooth surface, homogeneous echotexture, no focal lesion. Portal vein patent with hepatopetal flow.",
"Gan: kích thước bình thường, bờ đều, nhu mô đồng nhất, không thấy tổn thương khu trú. Tĩnh mạch cửa thông, dòng chảy hướng gan."
]
],
[
"biliary",
[
"Gallbladder: thin wall, no stone. Intra- and extrahepatic bile ducts not dilated.",
"Túi mật: thành mỏng, không sỏi. Đường mật trong và ngoài gan không giãn."
]
],
[
"pancreas",
[
"Pancreas: normal size, homogeneous, duct not dilated.",
"Tụy: kích thước bình thường, nhu mô đều, ống tụy không giãn."
]
],
[
"spleen",
[
"Spleen: normal size, homogeneous.",
"Lách: không to, nhu mô đồng nhất."
]
],
[
"kidneys",
[
"Kidneys: normal size and position, preserved corticomedullary differentiation, no hydronephrosis, no stone.",
"Hai thận: kích thước và vị trí bình thường, phân biệt vỏ tủy rõ, không ứ nước, không sỏi."
]
],
[
"bladder",
[
"Bladder: thin wall, clear content. Ureters not dilated.",
"Bàng quang: thành mỏng, dịch trong. Hai niệu quản không giãn."
]
],
[
"bowel",
[
"Bowel: no wall thickening, no dilated loop, normal peristalsis. No intussusception.",
"Ống tiêu hóa: thành không dày, quai ruột không giãn, nhu động bình thường. Không thấy lồng ruột."
]
],
[
"appendix",
[
"Appendix: seen, compressible, diameter {d} mm, no surrounding fat change.",
"Ruột thừa: quan sát được, đè xẹp, đường kính {d} mm, mỡ xung quanh không thâm nhiễm."
]
],
[
"nodes",
[
"Mesentery: no enlarged lymph node. Superior mesenteric vein to the right of the artery.",
"Mạc treo: không thấy hạch to. Tĩnh mạch mạc treo tràng trên nằm bên phải động mạch."
]
],
[
"fluid",
[
"No free fluid, no collection.",
"Ổ bụng: không có dịch tự do, không có ổ tụ dịch."
]
]
],
"end":[
[
"No abnormality seen on abdominal ultrasound.",
"Chưa phát hiện bất thường trên siêu âm bụng."
]
]
},
{
"id":"us-urinary",
"mod":"us",
"name":[
"RENAL AND BLADDER ULTRASOUND",
"SIÊU ÂM HỆ TIẾT NIỆU"
],
"lines":[
[
"right",
[
"Right kidney: length {len} mm, normal parenchyma, renal pelvis not dilated.",
"Thận phải: dài {len} mm, nhu mô bình thường, bể thận không giãn."
]
],
[
"left",
[
"Left kidney: length {len2} mm, normal parenchyma, renal pelvis not dilated.",
"Thận trái: dài {len2} mm, nhu mô bình thường, bể thận không giãn."
]
],
[
"ureters",
[
"Ureters: not dilated.",
"Niệu quản hai bên: không giãn."
]
],
[
"bladder",
[
"Bladder: well filled, thin wall, clear content, no residual volume of note.",
"Bàng quang: căng tốt, thành mỏng, dịch trong, tồn dư sau tiểu không đáng kể."
]
],
[
"other",
[
"No mass, no collection around the kidneys. Adrenal glands unremarkable.",
"Không thấy khối hoặc ổ tụ dịch quanh thận. Tuyến thượng thận không thấy bất thường."
]
]
],
"end":[
[
"No abnormality seen in the kidneys, ureters and bladder.",
"Chưa phát hiện bất thường hệ tiết niệu trên siêu âm."
]
]
},
{
"id":"us-pelvis",
"mod":"us",
"name":[
"PELVIC ULTRASOUND, GIRL",
"SIÊU ÂM TIỂU KHUNG BÉ GÁI"
],
"lines":[
[
"uterus",
[
"Uterus: normal shape and size for age, thin endometrium.",
"Tử cung: hình dạng và kích thước phù hợp tuổi, nội mạc mỏng."
]
],
[
"right",
[
"Right ovary: volume {vol} ml, small follicles, normal flow.",
"Buồng trứng phải: thể tích {vol} ml, có nang noãn nhỏ, dòng chảy bình thường."
]
],
[
"left",
[
"Left ovary: volume {vol2} ml, small follicles, normal flow.",
"Buồng trứng trái: thể tích {vol2} ml, có nang noãn nhỏ, dòng chảy bình thường."
]
],
[
"mass",
[
"No adnexal mass.",
"Không thấy khối phần phụ."
]
],
[
"fluid",
[
"No free fluid. Bladder unremarkable.",
"Không có dịch tự do. Bàng quang bình thường."
]
]
],
"end":[
[
"No abnormality seen in the pelvis.",
"Chưa phát hiện bất thường tiểu khung trên siêu âm."
]
]
},
{
"id":"us-scrotum",
"mod":"us",
"name":[
"SCROTAL ULTRASOUND",
"SIÊU ÂM BÌU"
],
"lines":[
[
"testis",
[
"Both testes in the scrotum, vertical lie, equal size, homogeneous echotexture.",
"Hai tinh hoàn nằm trong bìu, trục dọc, kích thước cân đối, nhu mô đồng nhất."
]
],
[
"flow",
[
"Colour Doppler: flow present and symmetrical in both testes, same settings on each side.",
"Doppler màu: hai tinh hoàn có dòng chảy cân đối, khảo sát cùng thông số hai bên."
]
],
[
"cord",
[
"Spermatic cords straight up to the inguinal ring, no whirlpool sign.",
"Thừng tinh hai bên thẳng đến lỗ bẹn, không có dấu xoáy nước."
]
],
[
"epididymis",
[
"Epididymides of normal size and flow.",
"Mào tinh hai bên kích thước và dòng chảy bình thường."
]
],
[
"fluid",
[
"No hydrocele, scrotal wall not thickened.",
"Không tràn dịch màng tinh hoàn, da bìu không dày."
]
],
[
"canal",
[
"No hernia in the inguinal canals.",
"Ống bẹn hai bên không thấy thoát vị."
]
]
],
"end":[
[
"No abnormality seen in the scrotum.",
"Chưa phát hiện bất thường vùng bìu trên siêu âm."
]
]
},
{
"id":"us-brain",
"mod":"us",
"name":[
"NEONATAL CRANIAL ULTRASOUND",
"SIÊU ÂM NÃO QUA THÓP"
],
"lines":[
[
"parenchyma",
[
"Brain parenchyma: normal echogenicity, sulci appropriate for gestational age.",
"Nhu mô não: độ hồi âm bình thường, rãnh não phù hợp tuổi thai."
]
],
[
"ventricles",
[
"Lateral, third and fourth ventricles: not dilated, clear content.",
"Não thất bên, não thất ba và não thất tư: không giãn, dịch trong."
]
],
[
"germinal",
[
"Germinal matrix and caudothalamic grooves: no haemorrhage.",
"Chất mầm và rãnh nhân đuôi đồi thị: không thấy xuất huyết."
]
],
[
"white",
[
"Periventricular white matter: symmetrical, no cyst.",
"Chất trắng quanh não thất: cân đối, không có nang."
]
],
[
"midline",
[
"Midline not shifted. Corpus callosum and cavum septi pellucidi present.",
"Đường giữa không lệch. Có thể chai và khoang vách trong suốt."
]
],
[
"fossa",
[
"Cerebellum and cisterna magna: normal.",
"Tiểu não và bể lớn: bình thường."
]
],
[
"extra",
[
"Extra-axial spaces: not widened. Superior sagittal sinus patent.",
"Khoang ngoài trục: không rộng. Xoang dọc trên thông."
]
],
[
"doppler",
[
"Anterior cerebral artery: resistive index {ri}.",
"Động mạch não trước: chỉ số kháng RI {ri}."
]
]
],
"end":[
[
"No abnormality seen on cranial ultrasound.",
"Chưa phát hiện bất thường trên siêu âm qua thóp."
]
]
},
{
"id":"us-spine",
"mod":"us",
"name":[
"NEONATAL SPINAL ULTRASOUND",
"SIÊU ÂM ỐNG SỐNG SƠ SINH"
],
"lines":[
[
"conus",
[
"Conus medullaris ends at the level of {level}.",
"Chóp tủy kết thúc ngang mức {level}."
]
],
[
"cord",
[
"Spinal cord: normal echotexture, central echo complex seen, normal movement of the nerve roots.",
"Tủy sống: cấu trúc hồi âm bình thường, thấy phức hợp trung tâm, rễ thần kinh di động tốt."
]
],
[
"filum",
[
"Filum terminale: not thickened (under 2 mm).",
"Dây tận cùng: không dày (dưới 2 mm)."
]
],
[
"canal",
[
"No intraspinal mass, no lipoma, no syrinx.",
"Không thấy khối trong ống sống, không u mỡ, không rỗng tủy."
]
],
[
"skin",
[
"No sinus tract from the skin to the spinal canal.",
"Không thấy đường rò từ da vào ống sống."
]
]
],
"end":[
[
"No abnormality seen in the spinal canal.",
"Chưa phát hiện bất thường ống sống trên siêu âm."
]
]
},
{
"id":"us-hip",
"mod":"us",
"name":[
"INFANT HIP ULTRASOUND, GRAF METHOD",
"SIÊU ÂM KHỚP HÁNG TRẺ NHỎ, PHƯƠNG PHÁP GRAF"
],
"lines":[
[
"right",
[
"Right hip: good bony roof, sharp rim, alpha angle {a}°, beta angle {b}°. Femoral head well covered.",
"Khớp háng phải: trần xương tốt, bờ sắc, góc alpha {a}°, góc beta {b}°. Chỏm xương đùi được che phủ tốt."
]
],
[
"left",
[
"Left hip: good bony roof, sharp rim, alpha angle {a2}°, beta angle {b2}°. Femoral head well covered.",
"Khớp háng trái: trần xương tốt, bờ sắc, góc alpha {a2}°, góc beta {b2}°. Chỏm xương đùi được che phủ tốt."
]
],
[
"stress",
[
"Stable during the stress manoeuvre.",
"Khớp vững khi làm nghiệm pháp động."
]
],
[
"effusion",
[
"No joint effusion.",
"Không có dịch khớp."
]
]
],
"end":[
[
"Both hips are mature, Graf type I.",
"Hai khớp háng trưởng thành, Graf loại I."
]
]
},
{
"id":"us-joint",
"mod":"us",
"name":[
"HIP JOINT ULTRASOUND",
"SIÊU ÂM KHỚP HÁNG"
],
"lines":[
[
"joint",
[
"{side} hip: no effusion, anterior recess {thick} mm, equal to the other side.",
"Khớp háng {side}: không có dịch, ngách trước {thick} mm, cân đối với bên đối diện."
]
],
[
"synovium",
[
"Synovium not thickened, no increased flow.",
"Màng hoạt dịch không dày, không tăng tưới máu."
]
],
[
"bone",
[
"Femoral head and neck: smooth contour.",
"Chỏm và cổ xương đùi: đường bờ đều."
]
],
[
"soft",
[
"Surrounding muscles and soft tissues: normal.",
"Cơ và phần mềm quanh khớp: bình thường."
]
]
],
"end":[
[
"No effusion in the {side} hip.",
"Không có tràn dịch khớp háng {side}."
]
]
},
{
"id":"us-neck",
"mod":"us",
"name":[
"NECK ULTRASOUND",
"SIÊU ÂM VÙNG CỔ"
],
"lines":[
[
"thyroid",
[
"Thyroid: normal position and size, homogeneous, no nodule.",
"Tuyến giáp: vị trí và kích thước bình thường, nhu mô đồng nhất, không có nhân."
]
],
[
"salivary",
[
"Parotid and submandibular glands: normal.",
"Tuyến mang tai và tuyến dưới hàm: bình thường."
]
],
[
"nodes",
[
"Lymph nodes: small, oval, with fatty hilum.",
"Hạch cổ: nhỏ, hình bầu dục, còn rốn hạch."
]
],
[
"vessels",
[
"Carotid arteries and jugular veins patent.",
"Động mạch cảnh và tĩnh mạch cảnh hai bên thông."
]
],
[
"muscle",
[
"Sternocleidomastoid muscles symmetrical, normal echotexture.",
"Cơ ức đòn chũm hai bên cân đối, hồi âm bình thường."
]
],
[
"mass",
[
"No cystic or solid mass.",
"Không thấy khối dạng nang hoặc đặc."
]
]
],
"end":[
[
"No abnormality seen in the neck.",
"Chưa phát hiện bất thường vùng cổ trên siêu âm."
]
]
},
{
"id":"us-soft",
"mod":"us",
"name":[
"SOFT TISSUE ULTRASOUND",
"SIÊU ÂM PHẦN MỀM"
],
"lines":[
[
"skin",
[
"Skin and subcutaneous fat at {level}: normal thickness and echogenicity.",
"Da và mỡ dưới da vùng {level}: bề dày và hồi âm bình thường."
]
],
[
"mass",
[
"No mass, no collection.",
"Không thấy khối, không có ổ tụ dịch."
]
],
[
"muscle",
[
"Muscles and tendons: normal.",
"Cơ và gân: bình thường."
]
],
[
"flow",
[
"No increased flow on colour Doppler.",
"Doppler màu: không tăng tưới máu."
]
]
],
"end":[
[
"No abnormality seen in the soft tissues examined.",
"Chưa phát hiện bất thường phần mềm vùng khảo sát."
]
]
},
{
"id":"us-chest",
"mod":"us",
"name":[
"CHEST ULTRASOUND",
"SIÊU ÂM NGỰC"
],
"lines":[
[
"pleura",
[
"No pleural effusion on either side.",
"Không có tràn dịch màng phổi hai bên."
]
],
[
"lung",
[
"Normal lung sliding and A-lines. No subpleural consolidation.",
"Phổi trượt bình thường, có đường A. Không thấy đông đặc dưới màng phổi."
]
],
[
"diaphragm",
[
"Both hemidiaphragms move normally.",
"Vòm hoành hai bên di động tốt."
]
],
[
"pericardium",
[
"No pericardial effusion.",
"Không có tràn dịch màng ngoài tim."
]
]
],
"end":[
[
"No pleural effusion or subpleural consolidation.",
"Không thấy tràn dịch màng phổi hoặc đông đặc dưới màng phổi."
]
]
},
{
"id":"echo",
"mod":"echo",
"name":[
"TRANSTHORACIC ECHOCARDIOGRAPHY",
"SIÊU ÂM TIM QUA THÀNH NGỰC"
],
"lines":[
[
"situs",
[
"Situs solitus, levocardia. Normal systemic and pulmonary venous return. Concordant atrioventricular and ventriculo-arterial connections.",
"Tạng thuận, tim bên trái. Tĩnh mạch hệ thống và tĩnh mạch phổi về tim bình thường. Tương hợp nhĩ thất và thất đại động mạch."
]
],
[
"chambers",
[
"Chambers of normal size: LVEDD {lv} mm (Z-score {z}).",
"Các buồng tim không giãn: đường kính thất trái cuối tâm trương {lv} mm (Z-score {z})."
]
],
[
"atrial",
[
"Atrial septum intact.",
"Vách liên nhĩ kín."
]
],
[
"ventricular",
[
"Ventricular septum intact.",
"Vách liên thất kín."
]
],
[
"valves",
[
"Atrioventricular and semilunar valves: normal structure, no stenosis, no significant regurgitation.",
"Van nhĩ thất và van bán nguyệt: cấu trúc bình thường, không hẹp, không hở đáng kể."
]
],
[
"outflow",
[
"Outflow tracts free.",
"Đường thoát hai thất thông thoáng."
]
],
[
"arch",
[
"Left aortic arch, no coarctation. No patent ductus arteriosus.",
"Cung động mạch chủ bên trái, không hẹp eo. Không còn ống động mạch."
]
],
[
"coronary",
[
"Normal origin of the coronary arteries: LMCA {lm} mm, LAD {lad} mm, RCA {rca} mm.",
"Động mạch vành xuất phát bình thường: thân chung {lm} mm, liên thất trước {lad} mm, vành phải {rca} mm."
]
],
[
"function",
[
"Left ventricular ejection fraction {ef} %. No sign of pulmonary hypertension.",
"Phân suất tống máu thất trái {ef} %. Không có dấu hiệu tăng áp động mạch phổi."
]
],
[
"pericardium",
[
"No pericardial effusion.",
"Không có tràn dịch màng ngoài tim."
]
]
],
"end":[
[
"Normal cardiac structure and function.",
"Cấu trúc và chức năng tim bình thường."
]
]
},
{
"id":"xr-chest",
"mod":"xr",
"name":[
"CHEST RADIOGRAPH",
"X-QUANG NGỰC THẲNG"
],
"lines":[
[
"quality",
[
"{Frontal upright|Frontal supine} view, adequate inspiration, not rotated.",
"Phim {thẳng đứng|thẳng nằm}, hít vào đủ, không xoay."
]
],
[
"lungs",
[
"Both lungs well aerated, no consolidation, no nodule.",
"Hai phổi thông khí tốt, không thấy đám mờ đông đặc, không có nốt."
]
],
[
"airway",
[
"Trachea central, main bronchi patent.",
"Khí quản ở đường giữa, phế quản gốc hai bên thông."
]
],
[
"pleura",
[
"Costophrenic angles sharp, no pneumothorax.",
"Góc sườn hoành hai bên nhọn, không tràn khí màng phổi."
]
],
[
"heart",
[
"Heart size normal, cardiothoracic ratio {ctr}. Mediastinum and thymus appropriate for age.",
"Bóng tim không to, chỉ số tim ngực {ctr}. Trung thất và tuyến ức phù hợp tuổi."
]
],
[
"diaphragm",
[
"Diaphragm: normal position and contour.",
"Vòm hoành: vị trí và đường bờ bình thường."
]
],
[
"bones",
[
"Ribs, clavicles and spine: no lesion seen.",
"Xương sườn, xương đòn và cột sống: không thấy tổn thương."
]
],
[
"devices",
[
"No tube or catheter.",
"Không có ống thông hoặc catheter."
]
]
],
"end":[
[
"No abnormality seen on the chest radiograph.",
"Chưa phát hiện bất thường trên X-quang ngực."
]
]
},
{
"id":"xr-abdomen",
"mod":"xr",
"name":[
"ABDOMINAL RADIOGRAPH",
"X-QUANG BỤNG KHÔNG CHUẨN BỊ"
],
"lines":[
[
"gas",
[
"Gas in stomach, small bowel, colon and rectum. No dilated loop, no air-fluid level.",
"Có hơi trong dạ dày, ruột non, đại tràng và trực tràng. Quai ruột không giãn, không có mức nước hơi."
]
],
[
"free",
[
"No free air under the diaphragm.",
"Không có liềm hơi dưới hoành."
]
],
[
"wall",
[
"No intramural or portal venous gas.",
"Không có hơi trong thành ruột hoặc tĩnh mạch cửa."
]
],
[
"calcification",
[
"No abnormal calcification, no foreign body.",
"Không thấy vôi hóa bất thường, không thấy dị vật cản quang."
]
],
[
"stool",
[
"Normal amount of stool.",
"Lượng phân trong đại tràng bình thường."
]
],
[
"bones",
[
"Spine and pelvis: no lesion seen. Lung bases clear.",
"Cột sống và khung chậu: không thấy tổn thương. Hai đáy phổi sáng."
]
]
],
"end":[
[
"No abnormality seen on the abdominal radiograph.",
"Chưa phát hiện bất thường trên X-quang bụng."
]
]
},
{
"id":"xr-bone",
"mod":"xr",
"name":[
"LIMB RADIOGRAPH",
"X-QUANG XƯƠNG KHỚP CHI"
],
"lines":[
[
"bone",
[
"{side} {level}: no fracture line, cortex continuous.",
"{level} {side}: không thấy đường gãy, vỏ xương liên tục."
]
],
[
"physis",
[
"Growth plates: normal width, epiphyses in place.",
"Sụn tiếp hợp: bề rộng bình thường, đầu xương không di lệch."
]
],
[
"joint",
[
"Joint congruent, no effusion.",
"Khớp không trật, không tràn dịch."
]
],
[
"density",
[
"Normal bone density, no focal lesion, no periosteal reaction.",
"Đậm độ xương bình thường, không có tổn thương khu trú, không phản ứng màng xương."
]
],
[
"soft",
[
"Soft tissues not swollen, no foreign body.",
"Phần mềm không sưng, không thấy dị vật."
]
]
],
"end":[
[
"No bone lesion seen.",
"Chưa phát hiện tổn thương xương trên X-quang."
]
]
},
{
"id":"xr-hip",
"mod":"xr",
"name":[
"PELVIC RADIOGRAPH",
"X-QUANG KHUNG CHẬU THẲNG"
],
"lines":[
[
"femoral",
[
"Femoral heads: round, symmetrical, centred in the acetabulum.",
"Chỏm xương đùi hai bên: tròn đều, cân đối, nằm trong ổ cối."
]
],
[
"lines",
[
"Hilgenreiner, Perkin and Shenton lines normal. Acetabular index {ai}° right, {ai2}° left.",
"Đường Hilgenreiner, Perkin và Shenton bình thường. Chỉ số ổ cối phải {ai}°, trái {ai2}°."
]
],
[
"physis",
[
"Growth plates of the proximal femur: normal, Klein line crosses the femoral head on both sides.",
"Sụn tiếp hợp đầu trên xương đùi: bình thường, đường Klein cắt chỏm xương đùi hai bên."
]
],
[
"bone",
[
"No fracture, no focal lesion.",
"Không gãy xương, không có tổn thương khu trú."
]
],
[
"soft",
[
"Soft tissues normal.",
"Phần mềm bình thường."
]
]
],
"end":[
[
"No abnormality seen in the pelvis and hips.",
"Chưa phát hiện bất thường khung chậu và khớp háng."
]
]
},
{
"id":"fluoro",
"mod":"fl",
"name":[
"FLUOROSCOPIC CONTRAST STUDY",
"CHỤP CẢN QUANG DƯỚI MÀN TĂNG SÁNG"
],
"lines":[
[
"technique",
[
"Water-soluble contrast given by {mouth|rectum|bladder catheter}, last-image-hold and pulsed fluoroscopy. Fluoroscopy time {time} s.",
"Thuốc cản quang tan trong nước đưa qua {đường uống|trực tràng|ống thông bàng quang}, dùng chế độ xung và lưu hình cuối. Thời gian chiếu {time} giây."
]
],
[
"finding",
[
"The organ examined fills completely, with normal shape and calibre.",
"Cơ quan khảo sát ngấm thuốc đầy đủ, hình dạng và khẩu kính bình thường."
]
],
[
"passage",
[
"Passage of contrast without delay, no leak.",
"Thuốc lưu thông tốt, không rò ra ngoài."
]
]
],
"end":[
[
"Normal contrast study.",
"Chưa phát hiện bất thường trên phim chụp cản quang."
]
]
},
{
"id":"ct-brain",
"mod":"ct",
"name":[
"CT OF THE BRAIN",
"CẮT LỚP VI TÍNH SỌ NÃO"
],
"lines":[
[
"technique",
[
"{Without contrast|Before and after contrast}, paediatric low-dose protocol.",
"Chụp {không tiêm thuốc|trước và sau tiêm thuốc cản quang}, quy trình liều thấp cho trẻ em."
]
],
[
"parenchyma",
[
"Brain parenchyma: normal density, grey-white differentiation preserved.",
"Nhu mô não: đậm độ bình thường, phân biệt chất xám chất trắng rõ."
]
],
[
"bleed",
[
"No intra- or extra-axial haemorrhage.",
"Không thấy xuất huyết trong và ngoài trục."
]
],
[
"ventricles",
[
"Ventricles and cisterns: normal size, midline not shifted.",
"Hệ thống não thất và bể nền: kích thước bình thường, đường giữa không lệch."
]
],
[
"fossa",
[
"Posterior fossa: normal.",
"Hố sau: bình thường."
]
],
[
"bone",
[
"No skull fracture. Paranasal sinuses and mastoids aerated for age.",
"Không thấy đường vỡ xương sọ. Các xoang và xương chũm thông khí phù hợp tuổi."
]
]
],
"end":[
[
"No abnormality seen on CT of the brain.",
"Chưa phát hiện bất thường trên CLVT sọ não."
]
]
},
{
"id":"ct-chest",
"mod":"ct",
"name":[
"CT OF THE CHEST",
"CẮT LỚP VI TÍNH NGỰC"
],
"lines":[
[
"technique",
[
"{Without contrast|After contrast}, paediatric low-dose protocol.",
"Chụp {không tiêm thuốc|sau tiêm thuốc cản quang}, quy trình liều thấp cho trẻ em."
]
],
[
"lungs",
[
"Lungs: no consolidation, nodule or cavity.",
"Nhu mô phổi: không thấy đông đặc, nốt hoặc hang."
]
],
[
"airway",
[
"Trachea and bronchi patent.",
"Khí quản và phế quản thông."
]
],
[
"pleura",
[
"No pleural effusion, no pneumothorax.",
"Không tràn dịch, không tràn khí màng phổi."
]
],
[
"mediastinum",
[
"Mediastinum: normal vessels, thymus appropriate for age, no enlarged node.",
"Trung thất: mạch máu bình thường, tuyến ức phù hợp tuổi, không có hạch to."
]
],
[
"bones",
[
"Chest wall and spine: no lesion.",
"Thành ngực và cột sống: không thấy tổn thương."
]
]
],
"end":[
[
"No abnormality seen on CT of the chest.",
"Chưa phát hiện bất thường trên CLVT ngực."
]
]
},
{
"id":"ct-abdomen",
"mod":"ct",
"name":[
"CT OF THE ABDOMEN AND PELVIS",
"CẮT LỚP VI TÍNH BỤNG CHẬU"
],
"lines":[
[
"technique",
[
"Portal venous phase after intravenous contrast, single phase, paediatric low-dose protocol.",
"Chụp thì tĩnh mạch cửa sau tiêm thuốc cản quang, một thì, quy trình liều thấp cho trẻ em."
]
],
[
"liver",
[
"Liver, gallbladder and bile ducts: normal.",
"Gan, túi mật và đường mật: bình thường."
]
],
[
"spleen",
[
"Spleen and pancreas: normal, homogeneous enhancement.",
"Lách và tụy: bình thường, ngấm thuốc đều."
]
],
[
"kidneys",
[
"Kidneys and adrenal glands: normal, no hydronephrosis.",
"Thận và tuyến thượng thận: bình thường, không ứ nước."
]
],
[
"bowel",
[
"Bowel: no wall thickening, no obstruction. Appendix normal.",
"Ống tiêu hóa: thành không dày, không tắc. Ruột thừa bình thường."
]
],
[
"fluid",
[
"No free fluid, no free air, no collection.",
"Không có dịch tự do, không có khí tự do, không có ổ tụ dịch."
]
],
[
"vessels",
[
"Aorta, inferior vena cava and mesenteric vessels patent. No enlarged node.",
"Động mạch chủ, tĩnh mạch chủ dưới và mạch mạc treo thông. Không có hạch to."
]
],
[
"bones",
[
"Bones and lung bases: no lesion.",
"Xương và hai đáy phổi: không thấy tổn thương."
]
]
],
"end":[
[
"No abnormality seen on CT of the abdomen and pelvis.",
"Chưa phát hiện bất thường trên CLVT bụng chậu."
]
]
},
{
"id":"ct-neck",
"mod":"ct",
"name":[
"CT OF THE NECK, SINUSES AND TEMPORAL BONES",
"CẮT LỚP VI TÍNH VÙNG CỔ, XOANG VÀ XƯƠNG THÁI DƯƠNG"
],
"lines":[
[
"technique",
[
"After intravenous contrast, paediatric low-dose protocol.",
"Chụp sau tiêm thuốc cản quang, quy trình liều thấp cho trẻ em."
]
],
[
"airway",
[
"Pharynx, larynx and trachea patent.",
"Hầu, thanh quản và khí quản thông thoáng."
]
],
[
"spaces",
[
"Retropharyngeal and parapharyngeal spaces: not thickened, no collection.",
"Khoang sau hầu và khoang bên hầu: không dày, không có ổ tụ dịch."
]
],
[
"sinuses",
[
"Paranasal sinuses aerated for age. Orbits normal.",
"Các xoang cạnh mũi thông khí phù hợp tuổi. Hốc mắt bình thường."
]
],
[
"mastoid",
[
"Mastoid cells and middle ears aerated, bony walls intact.",
"Xương chũm và tai giữa thông khí tốt, vách xương nguyên vẹn."
]
],
[
"vessels",
[
"Carotid arteries, jugular veins and sigmoid sinuses patent.",
"Động mạch cảnh, tĩnh mạch cảnh và xoang sigma thông."
]
],
[
"nodes",
[
"No enlarged or necrotic lymph node.",
"Không có hạch to hoặc hạch hoại tử."
]
]
],
"end":[
[
"No abnormality seen in the region examined.",
"Chưa phát hiện bất thường vùng khảo sát."
]
]
},
{
"id":"mr-brain",
"mod":"mr",
"name":[
"MRI OF THE BRAIN",
"CỘNG HƯỞNG TỪ SỌ NÃO"
],
"lines":[
[
"technique",
[
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, without contrast|, before and after contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, không tiêm thuốc|, trước và sau tiêm thuốc đối quang từ}."
]
],
[
"cortex",
[
"Cerebral cortex: normal thickness and gyration, no signal change.",
"Vỏ não: bề dày và cuộn não bình thường, không thay đổi tín hiệu."
]
],
[
"white",
[
"White matter: myelination appropriate for age.",
"Chất trắng: myelin hóa phù hợp tuổi."
]
],
[
"deep",
[
"Basal ganglia, thalami and brainstem: normal signal.",
"Nhân nền, đồi thị và thân não: tín hiệu bình thường."
]
],
[
"dwi",
[
"No restricted diffusion, no blood products.",
"Không có vùng hạn chế khuếch tán, không có sản phẩm máu."
]
],
[
"ventricles",
[
"Ventricles not dilated, midline not shifted.",
"Não thất không giãn, đường giữa không lệch."
]
],
[
"hippocampus",
[
"Hippocampi: symmetrical volume and signal.",
"Hồi hải mã hai bên: thể tích và tín hiệu cân đối."
]
],
[
"fossa",
[
"Cerebellum: normal. Craniocervical junction normal.",
"Tiểu não: bình thường. Bản lề cổ chẩm bình thường."
]
],
[
"vessels",
[
"Flow voids of the main arteries and venous sinuses preserved.",
"Tín hiệu dòng chảy các động mạch chính và xoang tĩnh mạch bình thường."
]
]
],
"end":[
[
"No abnormality seen on MRI of the brain.",
"Chưa phát hiện bất thường trên CHT sọ não."
]
]
},
{
"id":"mr-spine",
"mod":"mr",
"name":[
"MRI OF THE SPINE",
"CỘNG HƯỞNG TỪ CỘT SỐNG"
],
"lines":[
[
"technique",
[
"Sagittal and axial T1 and T2, STIR{|, after contrast}.",
"Các chuỗi xung T1, T2 đứng dọc và cắt ngang, STIR{|, sau tiêm thuốc đối quang từ}."
]
],
[
"vertebrae",
[
"Vertebral bodies: normal height, alignment and marrow signal.",
"Thân đốt sống: chiều cao, trục và tín hiệu tủy xương bình thường."
]
],
[
"discs",
[
"Discs: normal height and signal.",
"Đĩa đệm: chiều cao và tín hiệu bình thường."
]
],
[
"cord",
[
"Spinal cord: normal calibre and signal. Conus at {level}.",
"Tủy sống: khẩu kính và tín hiệu bình thường. Chóp tủy ngang mức {level}."
]
],
[
"canal",
[
"Spinal canal: no stenosis, no mass, no collection.",
"Ống sống: không hẹp, không có khối, không có ổ tụ dịch."
]
],
[
"soft",
[
"Paravertebral soft tissues: normal.",
"Phần mềm cạnh sống: bình thường."
]
]
],
"end":[
[
"No abnormality seen on MRI of the spine.",
"Chưa phát hiện bất thường trên CHT cột sống."
]
]
},
{
"id":"mr-abdomen",
"mod":"mr",
"name":[
"MRI OF THE ABDOMEN AND MRCP",
"CỘNG HƯỞNG TỪ BỤNG VÀ ĐƯỜNG MẬT TỤY"
],
"lines":[
[
"technique",
[
"T1, T2, DWI and MRCP sequences{, without contrast|, before and after contrast}.",
"Các chuỗi xung T1, T2, DWI và MRCP{, không tiêm thuốc|, trước và sau tiêm thuốc đối quang từ}."
]
],
[
"liver",
[
"Liver: normal size and signal, no focal lesion.",
"Gan: kích thước và tín hiệu bình thường, không có tổn thương khu trú."
]
],
[
"ducts",
[
"Bile ducts: not dilated, no filling defect. Common bile duct {d} mm.",
"Đường mật: không giãn, không có hình khuyết. Ống mật chủ {d} mm."
]
],
[
"pancreas",
[
"Pancreas: normal signal, duct not dilated.",
"Tụy: tín hiệu bình thường, ống tụy không giãn."
]
],
[
"spleen",
[
"Spleen, kidneys and adrenal glands: normal.",
"Lách, thận và tuyến thượng thận: bình thường."
]
],
[
"fluid",
[
"No free fluid, no enlarged node.",
"Không có dịch tự do, không có hạch to."
]
]
],
"end":[
[
"No abnormality seen on MRI of the abdomen.",
"Chưa phát hiện bất thường trên CHT bụng."
]
]
},
{
"id":"mr-msk",
"mod":"mr",
"name":[
"MRI OF BONE AND JOINT",
"CỘNG HƯỞNG TỪ XƯƠNG KHỚP"
],
"lines":[
[
"technique",
[
"T1, fluid-sensitive (STIR or fat-suppressed T2) sequences of the {side} {level}{, without contrast|, before and after contrast}.",
"Các chuỗi xung T1, chuỗi nhạy dịch (STIR hoặc T2 xóa mỡ) vùng {level} {side}{, không tiêm thuốc|, trước và sau tiêm thuốc đối quang từ}."
]
],
[
"marrow",
[
"Bone marrow: normal signal for age.",
"Tủy xương: tín hiệu phù hợp tuổi."
]
],
[
"physis",
[
"Growth plates and epiphyses: normal.",
"Sụn tiếp hợp và đầu xương: bình thường."
]
],
[
"joint",
[
"Joint: no effusion, cartilage intact.",
"Khớp: không tràn dịch, sụn khớp nguyên vẹn."
]
],
[
"soft",
[
"Muscles and soft tissues: no oedema, no collection, no mass.",
"Cơ và phần mềm: không phù nề, không có ổ tụ dịch, không có khối."
]
]
],
"end":[
[
"No abnormality seen on MRI of the region examined.",
"Chưa phát hiện bất thường trên CHT vùng khảo sát."
]
]
},
{
"id":"ir",
"mod":"ir",
"name":[
"INTERVENTIONAL RADIOLOGY PROCEDURE",
"THỦ THUẬT ĐIỆN QUANG CAN THIỆP"
],
"lines":[
[
"consent",
[
"Indication reviewed, informed consent of the family obtained, safety checklist completed.",
"Đã xem lại chỉ định, gia đình đã ký cam kết, đã hoàn thành bảng kiểm an toàn."
]
],
[
"anaesthesia",
[
"{General anaesthesia|Sedation with local anaesthesia|Local anaesthesia}, sterile technique.",
"{Gây mê toàn thân|An thần kèm gây tê tại chỗ|Gây tê tại chỗ}, vô khuẩn."
]
],
[
"procedure",
[
"Procedure performed under {ultrasound|fluoroscopic|ultrasound and fluoroscopic|CT} guidance.",
"Thực hiện thủ thuật dưới hướng dẫn {siêu âm|màn tăng sáng|siêu âm và màn tăng sáng|CLVT}."
]
],
[
"result",
[
"Technical success.",
"Thủ thuật thành công về kỹ thuật."
]
],
[
"complication",
[
"No immediate complication.",
"Không có biến chứng ngay sau thủ thuật."
]
],
[
"dose",
[
"{Ultrasound only, no radiation|Fluoroscopy time {time} s, dose-area product {dap}}.",
"{Chỉ dùng siêu âm, không có tia xạ|Thời gian chiếu {time} giây, tích số liều diện tích {dap}}."
]
]
],
"end":[
[
"Procedure completed without immediate complication.",
"Đã hoàn thành thủ thuật, không có biến chứng tức thì."
]
]
}
],
"conditions":[
{
"id":"torsion",
"region":"genital",
"urgent":3,
"name":[
"Testicular torsion",
"Xoắn tinh hoàn"
],
"also":"đau bìu cấp; whirlpool; dấu xoáy nước; hoại tử tinh hoàn",
"fig":"testicular torsion",
"variants":[
{
"id":"early",
"exam":"us-scrotum",
"name":[
"Early, testis still viable",
"Sớm, tinh hoàn còn khả năng sống"
],
"set":{
"testis":[
"The {side} testis is enlarged, {size} mm, horizontal lie, echotexture still homogeneous. The {opp} testis is normal.",
"Tinh hoàn {side} to, kích thước {size} mm, trục nằm ngang, nhu mô còn đồng nhất. Tinh hoàn {opp} bình thường."
],
"flow":[
"Colour Doppler: {no flow|markedly reduced flow} in the {side} testis, normal flow in the {opp} testis, same settings.",
"Doppler màu: tinh hoàn {side} {không có dòng chảy|giảm rõ dòng chảy}, tinh hoàn {opp} có dòng chảy bình thường, cùng thông số khảo sát."
],
"cord":[
"Whirlpool sign of the {side} spermatic cord at {level}.",
"Thừng tinh {side} có dấu xoáy nước tại {level}."
],
"epididymis":[
"The {side} epididymis is enlarged, without increased flow.",
"Mào tinh {side} to, không tăng tưới máu."
],
"fluid":[
"Small reactive hydrocele on the {side} side.",
"Ít dịch màng tinh hoàn {side}."
]
},
"drop":[],
"end":[
[
"{side} testicular torsion, parenchyma still homogeneous. Urgent surgical consultation advised.",
"Xoắn tinh hoàn {side}, nhu mô còn đồng nhất. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id":"necrotic",
"exam":"us-scrotum",
"name":[
"Late, with infarction",
"Muộn, tinh hoàn hoại tử"
],
"set":{
"testis":[
"The {side} testis measures {size} mm, heterogeneous echotexture with hypoechoic areas and blurred contour. The {opp} testis is normal.",
"Tinh hoàn {side} kích thước {size} mm, nhu mô không đồng nhất, có các vùng giảm âm, bờ kém rõ. Tinh hoàn {opp} bình thường."
],
"flow":[
"Colour Doppler: no flow in the {side} testis, increased flow in the surrounding scrotal wall. Normal flow in the {opp} testis.",
"Doppler màu: tinh hoàn {side} không có dòng chảy, tăng tưới máu da bìu xung quanh. Tinh hoàn {opp} có dòng chảy bình thường."
],
"cord":[
"The {side} spermatic cord is twisted, with a mass-like knot above the testis.",
"Thừng tinh {side} xoắn, tạo khối dạng nút phía trên tinh hoàn."
],
"fluid":[
"Thickened scrotal wall and echogenic fluid on the {side} side.",
"Da bìu {side} dày, màng tinh hoàn có dịch hồi âm."
],
"epididymis":[
"The {side} epididymis is enlarged and heterogeneous, without flow.",
"Mào tinh {side} to, không đồng nhất, không có dòng chảy."
]
},
"drop":[],
"end":[
[
"{side} testicular torsion with signs of infarction. Urgent surgical consultation advised.",
"Xoắn tinh hoàn {side}, có dấu hiệu nhồi máu, hoại tử. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id":"partial",
"exam":"us-scrotum",
"name":[
"Partial or intermittent, flow preserved",
"Không hoàn toàn hoặc từng đợt, còn dòng chảy"
],
"set":{
"testis":[
"The {side} testis measures {size} mm, {normal|slightly enlarged}, {oblique|horizontal} lie. The {opp} testis is normal.",
"Tinh hoàn {side} kích thước {size} mm, {không to|to nhẹ}, trục {chếch|nằm ngang}. Tinh hoàn {opp} bình thường."
],
"flow":[
"Colour Doppler: flow present in the {side} testis, {reduced|equal|increased} compared with the {opp} side, arterial RI {ri}.",
"Doppler màu: tinh hoàn {side} còn dòng chảy, {giảm|tương đương|tăng} so với bên {opp}, RI động mạch {ri}."
],
"cord":[
"The {side} spermatic cord is redundant, with an abrupt change of course and a partial whirlpool.",
"Thừng tinh {side} dài thừa, đổi hướng đột ngột, có dấu xoáy không hoàn toàn."
],
"epididymis":[
"The {side} epididymis {of normal size|slightly enlarged}, no increased flow.",
"Mào tinh {side} {không to|to nhẹ}, không tăng tưới máu."
]
},
"drop":[],
"end":[
[
"Signs of partial or intermittent torsion of the {side} testis. Preserved flow does not exclude torsion. Urgent surgical consultation advised.",
"Hình ảnh gợi ý xoắn không hoàn toàn hoặc xoắn từng đợt tinh hoàn {side}. Còn dòng chảy không loại trừ xoắn. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id":"neonatal",
"exam":"us-scrotum",
"name":[
"Perinatal, extravaginal",
"Chu sinh, ngoài bao tinh hoàn"
],
"set":{
"testis":[
"The {side} testis is {enlarged|small}, {size} mm, heterogeneous, with {hypoechoic areas|a calcified rim}. The {opp} testis is normal.",
"Tinh hoàn {side} {to|nhỏ}, kích thước {size} mm, không đồng nhất, có {các vùng giảm âm|viền vôi hóa}. Tinh hoàn {opp} bình thường."
],
"flow":[
"Colour Doppler: no flow in the {side} testis.",
"Doppler màu: tinh hoàn {side} không có dòng chảy."
],
"cord":[
"The {side} spermatic cord is thickened in the inguinal canal.",
"Thừng tinh {side} dày trong ống bẹn."
],
"fluid":[
"Fluid with septa around the {side} testis, thickened scrotal wall.",
"Dịch có vách quanh tinh hoàn {side}, da bìu dày."
],
"epididymis":[
"The {side} epididymis cannot be told apart from the testis.",
"Mào tinh {side} không phân biệt được với tinh hoàn."
]
},
"drop":[],
"end":[
[
"Perinatal torsion of the {side} testis, {probably recent|probably prenatal and old}. Surgical consultation advised, including the question of fixing the {opp} testis.",
"Xoắn tinh hoàn {side} chu sinh, {nhiều khả năng mới|nhiều khả năng từ trước sinh}. Đề nghị hội chẩn ngoại khoa, kể cả việc cố định tinh hoàn {opp}."
]
]
},
{
"id":"undescended",
"exam":"us-scrotum",
"name":[
"Torsion of an undescended testis",
"Xoắn tinh hoàn ẩn"
],
"set":{
"testis":[
"The {side} scrotum is empty. The {side} testis lies in the {inguinal canal|abdomen}, enlarged, {size} mm, heterogeneous.",
"Bìu {side} rỗng. Tinh hoàn {side} nằm trong {ống bẹn|ổ bụng}, to, kích thước {size} mm, không đồng nhất."
],
"flow":[
"Colour Doppler: no flow in the {side} testis.",
"Doppler màu: tinh hoàn {side} không có dòng chảy."
],
"canal":[
"Oedematous fat around the {side} testis, no bowel loop in the inguinal canal.",
"Mỡ quanh tinh hoàn {side} phù nề, không thấy quai ruột trong ống bẹn."
],
"cord":[
"The {side} spermatic cord is thickened and twisted next to the testis.",
"Thừng tinh {side} dày, xoắn cạnh tinh hoàn."
],
"epididymis":[
"The {opp} epididymis is normal.",
"Mào tinh {opp} bình thường."
]
},
"drop":[],
"end":[
[
"Torsion of the {side} undescended testis. Urgent surgical consultation advised.",
"Xoắn tinh hoàn ẩn {side}. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Sudden scrotal pain, nausea or vomiting, often in a teenager or a newborn. A small child may only report abdominal pain, so examine the scrotum of every boy with lower abdominal pain.",
"Đau bìu đột ngột, buồn nôn hoặc nôn, hay gặp ở tuổi dậy thì và sơ sinh. Trẻ nhỏ có thể chỉ kêu đau bụng, vì vậy cần khám bìu ở mọi bé trai đau bụng dưới."
]
},
{
"kind":"epi",
"text":[
"Perinatal torsion occurs in about 6 of 100,000 live births and is probably underdiagnosed.",
"Xoắn tinh hoàn chu sinh gặp ở khoảng 6 trên 100.000 trẻ sinh sống và có lẽ còn bị bỏ sót."
],
"ref":"33277134",
"quote":"PTT has an incidence of 6.1 per 100,000 live births."
},
{
"kind":"ddx",
"text":[
"Torsion of the appendix testis, epididymo-orchitis, incarcerated hernia, testicular tumour with bleeding, IgA vasculitis.",
"Xoắn phần phụ tinh hoàn, viêm mào tinh tinh hoàn, thoát vị bẹn nghẹt, u tinh hoàn chảy máu, viêm mạch IgA."
]
},
{
"kind":"trap",
"text":[
"Flow in the testis does not exclude torsion. Always follow the cord up to the inguinal ring and compare both sides with the same settings.",
"Còn dòng chảy trong tinh hoàn không loại trừ xoắn. Luôn theo dõi thừng tinh đến lỗ bẹn và so sánh hai bên với cùng thông số."
]
},
{
"kind":"next",
"text":[
"Surgical exploration without delay. Imaging must not hold it up when the clinical suspicion is high.",
"Phẫu thuật thăm dò ngay. Không để chẩn đoán hình ảnh làm chậm trễ khi lâm sàng nghi ngờ nhiều."
],
"ref":"27894425",
"quote":"When testicular torsion is suspected, prompt surgical exploration is warranted."
}
],
"see":[]
},
{
"id":"appendix-testis",
"region":"genital",
"urgent":2,
"name":[
"Torsion of the appendix testis",
"Xoắn phần phụ tinh hoàn"
],
"also":"blue dot; đốm xanh; phần phụ mào tinh",
"fig":"torsion appendix testis",
"variants":[
{
"id":"acute",
"exam":"us-scrotum",
"name":[
"Acute",
"Giai đoạn cấp"
],
"set":{
"testis":[
"Both testes of equal size, homogeneous.",
"Hai tinh hoàn kích thước cân đối, nhu mô đồng nhất."
],
"epididymis":[
"Round nodule {d} mm at the upper pole of the {side} testis, {echogenic|mixed echo}, without flow inside. Epididymal head enlarged with increased flow.",
"Nốt tròn {d} mm ở cực trên tinh hoàn {side}, {tăng âm|hồi âm hỗn hợp}, bên trong không có dòng chảy. Đầu mào tinh to, tăng tưới máu."
],
"fluid":[
"Small hydrocele and thickened scrotal wall on the {side} side.",
"Ít dịch màng tinh hoàn và dày da bìu bên {side}."
]
},
"drop":[],
"end":[
[
"Torsion of the {side} appendix testis. Flow of both testes preserved, no whirlpool sign.",
"Xoắn phần phụ tinh hoàn {side}. Dòng chảy hai tinh hoàn bảo tồn, không có dấu xoáy nước."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Pain grows over hours to days, mostly before puberty. The upper pole is tender and a bluish spot may show through the skin.",
"Đau tăng dần trong vài giờ đến vài ngày, chủ yếu trước tuổi dậy thì. Đau khu trú ở cực trên, có thể thấy đốm xanh qua da."
]
},
{
"kind":"ddx",
"text":[
"Testicular torsion, epididymitis.",
"Xoắn tinh hoàn, viêm mào tinh."
]
},
{
"kind":"trap",
"text":[
"Reactive swelling of the epididymis is easily called epididymitis. Look for the round nodule without flow.",
"Mào tinh sưng phản ứng dễ bị gọi là viêm mào tinh. Hãy tìm nốt tròn không có dòng chảy."
]
},
{
"kind":"next",
"text":[
"Usually rest and pain relief. Review by a surgeon when testicular torsion cannot be excluded.",
"Thường chỉ cần nghỉ ngơi và giảm đau. Cần phẫu thuật viên khám lại khi chưa loại trừ được xoắn tinh hoàn."
]
}
],
"see":[
"33277134"
]
},
{
"id":"epididymitis",
"region":"genital",
"urgent":2,
"name":[
"Epididymitis and epididymo-orchitis",
"Viêm mào tinh, viêm mào tinh tinh hoàn"
],
"also":"viêm tinh hoàn; áp xe bìu; quai bị",
"fig":"epididymitis",
"variants":[
{
"id":"simple",
"exam":"us-scrotum",
"name":[
"Epididymitis",
"Viêm mào tinh"
],
"set":{
"flow":[
"Colour Doppler: increased flow in the {side} epididymis, both testes with symmetrical flow.",
"Doppler màu: tăng tưới máu mào tinh {side}, dòng chảy hai tinh hoàn cân đối."
],
"epididymis":[
"The {side} epididymis is enlarged, {d} mm, {hypoechoic|heterogeneous}.",
"Mào tinh {side} to, đường kính {d} mm, {giảm âm|không đồng nhất}."
],
"fluid":[
"Small reactive hydrocele, thickened scrotal wall on the {side} side.",
"Ít dịch màng tinh hoàn phản ứng, dày da bìu bên {side}."
]
},
"drop":[],
"end":[
[
"{side} epididymitis. No sign of testicular torsion.",
"Viêm mào tinh {side}. Không thấy dấu hiệu xoắn tinh hoàn."
]
]
},
{
"id":"orchitis",
"exam":"us-scrotum",
"name":[
"With orchitis",
"Kèm viêm tinh hoàn"
],
"set":{
"testis":[
"The {side} testis is enlarged, {size} mm, heterogeneous. The {opp} testis is normal.",
"Tinh hoàn {side} to, kích thước {size} mm, không đồng nhất. Tinh hoàn {opp} bình thường."
],
"flow":[
"Colour Doppler: increased flow in the {side} testis and epididymis.",
"Doppler màu: tăng tưới máu tinh hoàn và mào tinh {side}."
],
"epididymis":[
"The {side} epididymis is enlarged, {d} mm, heterogeneous.",
"Mào tinh {side} to, đường kính {d} mm, không đồng nhất."
],
"fluid":[
"Small reactive hydrocele, thickened scrotal wall on the {side} side.",
"Ít dịch màng tinh hoàn phản ứng, dày da bìu bên {side}."
]
},
"drop":[],
"end":[
[
"{side} epididymo-orchitis.",
"Viêm mào tinh tinh hoàn {side}."
]
]
},
{
"id":"abscess",
"exam":"us-scrotum",
"name":[
"With abscess",
"Có áp xe"
],
"set":{
"epididymis":[
"Collection {size} mm in the {side} {epididymis|testis|scrotal wall}, thick wall, echogenic content, no flow inside, increased flow around it.",
"Ổ tụ dịch {size} mm tại {mào tinh|tinh hoàn|thành bìu} bên {side}, thành dày, dịch hồi âm, bên trong không có dòng chảy, tăng tưới máu xung quanh."
],
"testis":[
"The {side} testis measures {size2} mm, {homogeneous|heterogeneous}. The {opp} testis is normal.",
"Tinh hoàn {side} kích thước {size2} mm, nhu mô {đồng nhất|không đồng nhất}. Tinh hoàn {opp} bình thường."
],
"flow":[
"Colour Doppler: flow present in both testes, {equal|increased on the {side} side}.",
"Doppler màu: hai tinh hoàn đều có dòng chảy, {cân đối|tăng bên {side}}."
],
"fluid":[
"Thickened scrotal wall on the {side} side, {no hydrocele|small hydrocele}.",
"Da bìu {side} dày, {không tràn dịch|ít dịch} màng tinh hoàn."
]
},
"drop":[],
"end":[
[
"{side} epididymo-orchitis with an abscess {size} mm. Surgical consultation advised.",
"Viêm mào tinh tinh hoàn {side} có ổ áp xe {size} mm. Đề nghị hội chẩn ngoại khoa."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Pain develops over days, sometimes with fever or urinary symptoms.",
"Đau tăng dần trong vài ngày, có thể kèm sốt hoặc triệu chứng đường tiểu."
]
},
{
"kind":"epi",
"text":[
"Under 14 years, reflux of urine into the ejaculatory ducts is considered the most common cause.",
"Dưới 14 tuổi, trào ngược nước tiểu vào ống phóng tinh được xem là nguyên nhân hay gặp nhất."
],
"ref":"27929243",
"quote":"reflux of urine into the ejaculatory ducts is considered the most common cause of epididymitis in children younger than 14 years"
},
{
"kind":"ddx",
"text":[
"Testicular torsion, torsion of the appendix testis, testicular tumour.",
"Xoắn tinh hoàn, xoắn phần phụ tinh hoàn, u tinh hoàn."
]
},
{
"kind":"trap",
"text":[
"A large epididymis without increased flow suggests torsion, not infection.",
"Mào tinh to mà không tăng tưới máu gợi ý xoắn, không phải nhiễm trùng."
]
},
{
"kind":"next",
"text":[
"Urinalysis and urine culture. In a young child, add ultrasound of the kidneys and bladder.",
"Xét nghiệm và cấy nước tiểu. Ở trẻ nhỏ, siêu âm thêm thận và bàng quang."
],
"ref":"7609173",
"quote":"Urinalysis and urine culture are recommended in all children with epididymitis"
}
],
"see":[]
},
{
"id":"undescended",
"region":"genital",
"urgent":1,
"name":[
"Undescended testis",
"Tinh hoàn ẩn"
],
"also":"tinh hoàn lạc chỗ; cryptorchidism; tinh hoàn co rút",
"fig":"undescended testis inguinal",
"variants":[
{
"id":"inguinal",
"exam":"us-scrotum",
"name":[
"In the inguinal canal",
"Trong ống bẹn"
],
"set":{
"testis":[
"The {side} scrotum is empty. The {side} testis lies in the inguinal canal, {d} mm from the external ring, {size} mm, homogeneous. The {opp} testis lies in the scrotum and is normal.",
"Bìu {side} rỗng. Tinh hoàn {side} nằm trong ống bẹn, cách lỗ bẹn nông {d} mm, kích thước {size} mm, nhu mô đồng nhất. Tinh hoàn {opp} trong bìu, bình thường."
],
"flow":[
"Flow present in both testes.",
"Hai tinh hoàn đều có dòng chảy."
],
"canal":[
"No hernia in the inguinal canals.",
"Ống bẹn hai bên không thấy thoát vị."
]
},
"drop":[],
"end":[
[
"{side} undescended testis in the inguinal canal.",
"Tinh hoàn ẩn {side}, vị trí trong ống bẹn."
]
]
},
{
"id":"notseen",
"exam":"us-scrotum",
"name":[
"Not seen",
"Không thấy tinh hoàn"
],
"set":{
"testis":[
"The {side} scrotum is empty. No {side} testis seen in the inguinal canal, near the bladder or below the kidney. The {opp} testis lies in the scrotum, {size} mm.",
"Bìu {side} rỗng. Không thấy tinh hoàn {side} trong ống bẹn, cạnh bàng quang và dưới thận. Tinh hoàn {opp} trong bìu, kích thước {size} mm."
],
"flow":[
"Flow present in the {opp} testis.",
"Tinh hoàn {opp} có dòng chảy bình thường."
],
"cord":[
"The {opp} spermatic cord is normal.",
"Thừng tinh {opp} bình thường."
],
"epididymis":[
"The {opp} epididymis is normal.",
"Mào tinh {opp} bình thường."
]
},
"drop":[],
"end":[
[
"{side} testis not seen on ultrasound. This does not exclude an abdominal testis. Paediatric surgical consultation advised.",
"Không thấy tinh hoàn {side} trên siêu âm. Kết quả này không loại trừ tinh hoàn trong ổ bụng. Đề nghị khám ngoại nhi."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Empty scrotum at birth or later. Examine in a warm room, because a retractile testis moves up with cold and touch.",
"Bìu rỗng từ khi sinh hoặc về sau. Khám trong phòng ấm vì tinh hoàn co rút sẽ chạy lên khi lạnh hoặc bị chạm."
]
},
{
"kind":"epi",
"text":[
"Affects about 3.5% of newborn boys.",
"Gặp ở khoảng 3,5% bé trai sơ sinh."
],
"ref":"27631723",
"quote":"affects 3.5% of male newborns"
},
{
"kind":"ddx",
"text":[
"Retractile testis, absent testis, difference of sex development when both testes are missing.",
"Tinh hoàn co rút, không có tinh hoàn, rối loạn phát triển giới tính khi thiếu cả hai tinh hoàn."
]
},
{
"kind":"trap",
"text":[
"A normal inguinal lymph node can look like a testis: look for the hilum.",
"Hạch bẹn bình thường có thể giống tinh hoàn: hãy tìm rốn hạch."
]
},
{
"kind":"next",
"text":[
"Refer early to paediatric surgery. Guidelines advise orchidopexy by 18 months of age.",
"Chuyển khám ngoại nhi sớm. Các hướng dẫn khuyên hạ tinh hoàn trước 18 tháng tuổi."
],
"ref":"27631723",
"quote":"Recent guideline recommendations advocate orchiopexy by 18 months of age"
}
],
"see":[]
},
{
"id":"hernia",
"region":"genital",
"urgent":2,
"name":[
"Inguinal hernia, hydrocele, cord cyst",
"Thoát vị bẹn, tràn dịch màng tinh hoàn, nang thừng tinh"
],
"also":"thoát vị nghẹt; nang nước thừng tinh; ống phúc tinh mạc",
"fig":"inguinal hernia children",
"variants":[
{
"id":"hydrocele",
"exam":"us-scrotum",
"name":[
"Hydrocele",
"Tràn dịch màng tinh hoàn"
],
"set":{
"fluid":[
"Clear fluid around the {side} testis, {depth} mm deep, {no change with crying|increasing with crying}.",
"Dịch trong quanh tinh hoàn {side}, bề dày {depth} mm, {không thay đổi khi trẻ khóc|tăng khi trẻ khóc}."
]
},
"drop":[],
"end":[
[
"{side} hydrocele, {not communicating|communicating with the abdomen}.",
"Tràn dịch màng tinh hoàn {side}, {không thông|có thông} với ổ bụng."
]
]
},
{
"id":"cyst",
"exam":"us-scrotum",
"name":[
"Cyst of the cord",
"Nang thừng tinh"
],
"set":{
"canal":[
"Oval cyst {size} mm along the {side} spermatic cord, clear content, separate from the testis, no communication with the abdomen.",
"Nang hình bầu dục {size} mm dọc thừng tinh {side}, dịch trong, tách biệt với tinh hoàn, không thông với ổ bụng."
]
},
"drop":[],
"end":[
[
"Cyst of the {side} spermatic cord {size} mm.",
"Nang thừng tinh {side} {size} mm."
]
]
},
{
"id":"hernia",
"exam":"us-scrotum",
"name":[
"Reducible hernia",
"Thoát vị bẹn, đẩy lên được"
],
"set":{
"canal":[
"{Bowel loop|Omentum|Ovary} passing through the {side} inguinal canal, neck {d} mm, normal peristalsis and flow, reducible.",
"{Quai ruột|Mạc nối|Buồng trứng} chui qua ống bẹn {side}, cổ túi {d} mm, nhu động và tưới máu bình thường, đẩy lên được."
]
},
"drop":[],
"end":[
[
"{side} inguinal hernia, no sign of incarceration.",
"Thoát vị bẹn {side}, chưa thấy dấu hiệu nghẹt."
]
]
},
{
"id":"incarcerated",
"exam":"us-scrotum",
"name":[
"Incarcerated hernia",
"Thoát vị bẹn nghẹt"
],
"set":{
"canal":[
"Bowel loop fixed in the {side} inguinal canal, wall {thick} mm, no peristalsis, {reduced|absent} flow, fluid in the sac.",
"Quai ruột cố định trong ống bẹn {side}, thành dày {thick} mm, không có nhu động, tưới máu {giảm|mất}, có dịch trong túi thoát vị."
],
"flow":[
"Colour Doppler: flow in the {side} testis {preserved|reduced}.",
"Doppler màu: tưới máu tinh hoàn {side} {bảo tồn|giảm}."
]
},
"drop":[],
"end":[
[
"Incarcerated {side} inguinal hernia. Urgent surgical consultation advised.",
"Thoát vị bẹn {side} nghẹt. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Swelling of the groin or scrotum that grows when the child cries. A hard, painful swelling with vomiting suggests incarceration.",
"Khối vùng bẹn bìu to lên khi trẻ khóc. Khối cứng, đau kèm nôn gợi ý nghẹt."
]
},
{
"kind":"epi",
"text":[
"Hernia repair is one of the most common operations in children.",
"Mổ thoát vị bẹn là một trong những phẫu thuật thường gặp nhất ở trẻ em."
],
"ref":"31292721",
"quote":"Hernia repair is one of the most common operations performed in children."
},
{
"kind":"ddx",
"text":[
"Inguinal lymph node, undescended testis, lipoma of the cord, abscess.",
"Hạch bẹn, tinh hoàn ẩn, u mỡ thừng tinh, áp xe."
]
},
{
"kind":"trap",
"text":[
"In a girl, look for an ovary in the sac and check its flow.",
"Ở bé gái, hãy tìm buồng trứng trong túi thoát vị và kiểm tra tưới máu."
]
},
{
"kind":"next",
"text":[
"A hernia needs repair; an incarcerated one is an emergency. A simple hydrocele of an infant is usually watched first.",
"Thoát vị cần phẫu thuật; thoát vị nghẹt là cấp cứu. Tràn dịch đơn thuần ở trẻ nhỏ thường được theo dõi trước."
]
}
],
"see":[]
},
{
"id":"varicocele",
"region":"genital",
"urgent":1,
"name":[
"Varicocele",
"Giãn tĩnh mạch thừng tinh"
],
"also":"giãn tĩnh mạch tinh; vô sinh",
"fig":"varicocele adolescent",
"variants":[
{
"id":"grade",
"exam":"us-scrotum",
"name":[
"With grading",
"Có phân độ"
],
"set":{
"cord":[
"Dilated veins of the {side} pampiniform plexus, {d} mm at rest, {d2} mm on Valsalva, with reflux lasting over 2 seconds.",
"Các tĩnh mạch đám rối tinh {side} giãn, {d} mm khi nghỉ, {d2} mm khi làm nghiệm pháp Valsalva, dòng trào ngược kéo dài trên 2 giây."
],
"testis":[
"Right testis {vol} ml, left testis {vol2} ml, homogeneous.",
"Thể tích tinh hoàn phải {vol} ml, trái {vol2} ml, nhu mô đồng nhất."
]
},
"drop":[],
"end":[
[
"{side} varicocele. Testicular volume {symmetrical|asymmetrical}.",
"Giãn tĩnh mạch thừng tinh {side}. Thể tích hai tinh hoàn {cân đối|không cân đối}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Mostly on the left, painless or a dull ache in an adolescent.",
"Chủ yếu bên trái, không đau hoặc đau âm ỉ ở tuổi vị thành niên."
]
},
{
"kind":"epi",
"text":[
"About 15% of adolescents, more often as puberty begins.",
"Khoảng 15% trẻ vị thành niên, tăng khi bắt đầu dậy thì."
],
"ref":"31500355",
"quote":"Pediatric varicocele has an overall prevalence of 15%, being more frequent as puberty begins."
},
{
"kind":"ddx",
"text":[
"Hernia, spermatocele, cord lipoma.",
"Thoát vị bẹn, nang mào tinh, u mỡ thừng tinh."
]
},
{
"kind":"trap",
"text":[
"An isolated right varicocele or one that does not empty when lying down needs a look at the kidneys and the retroperitoneum.",
"Giãn đơn độc bên phải hoặc không xẹp khi nằm cần khảo sát thận và khoang sau phúc mạc."
]
},
{
"kind":"next",
"text":[
"Follow the testicular volume. Treatment is considered when the volume falls or semen is abnormal.",
"Theo dõi thể tích tinh hoàn. Cân nhắc điều trị khi thể tích giảm hoặc tinh dịch bất thường."
],
"ref":"31500355",
"quote":"the treatment of adolescent varicocele is indicated in the case of decreased testicular volume or sperm abnormalities"
}
],
"see":[]
},
{
"id":"ovarian-torsion",
"region":"genital",
"urgent":3,
"name":[
"Ovarian torsion",
"Xoắn buồng trứng"
],
"also":"xoắn phần phụ; đau hố chậu bé gái",
"fig":"ovarian torsion",
"variants":[
{
"id":"acute",
"exam":"us-pelvis",
"name":[
"Suspected torsion",
"Nghi xoắn"
],
"set":{
"right":[
"The {side} ovary is enlarged, volume {vol} ml, displaced {to the midline|behind the uterus}, oedematous stroma, small follicles pushed to the rim.",
"Buồng trứng {side} to, thể tích {vol} ml, di lệch {vào đường giữa|ra sau tử cung}, mô đệm phù nề, các nang nhỏ bị đẩy ra ngoại vi."
],
"left":[
"The {opp} ovary is normal, volume {vol2} ml. Colour Doppler of the {side} ovary: {no flow|venous flow absent|flow still present}.",
"Buồng trứng {opp} bình thường, thể tích {vol2} ml. Doppler màu buồng trứng {side}: {không có dòng chảy|mất dòng tĩnh mạch|còn dòng chảy}."
],
"mass":[
"{No mass in the ovary|Cyst or mass {size} mm in the ovary}. Twisted vascular pedicle {seen|not seen}.",
"{Không thấy khối trong buồng trứng|Có nang hoặc khối {size} mm trong buồng trứng}. Cuống mạch xoắn {quan sát được|không quan sát được}."
],
"fluid":[
"Small amount of free fluid in the pelvis.",
"Ít dịch tự do trong tiểu khung."
]
},
"drop":[],
"end":[
[
"Suspected torsion of the {side} ovary. Preserved flow does not exclude it. Urgent surgical consultation advised.",
"Theo dõi xoắn buồng trứng {side}. Còn dòng chảy không loại trừ xoắn. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Sudden lower abdominal pain on one side, often with vomiting, at any age.",
"Đau bụng dưới đột ngột một bên, thường kèm nôn, có thể ở mọi lứa tuổi."
]
},
{
"kind":"ddx",
"text":[
"Appendicitis, haemorrhagic cyst, intussusception, ureteric stone.",
"Viêm ruột thừa, nang xuất huyết, lồng ruột, sỏi niệu quản."
]
},
{
"kind":"trap",
"text":[
"The size difference between the two ovaries is more useful than colour Doppler.",
"Chênh lệch kích thước hai buồng trứng có giá trị hơn Doppler màu."
]
},
{
"kind":"next",
"text":[
"Laparoscopic detorsion with preservation of the ovary, even when it looks dark.",
"Nội soi tháo xoắn và bảo tồn buồng trứng, kể cả khi buồng trứng sẫm màu."
],
"ref":"15846564",
"quote":"Current recommendations of treatment strongly support ovary conservation"
}
],
"see":[]
},
{
"id":"ovarian-cyst",
"region":"genital",
"urgent":1,
"name":[
"Ovarian cyst and mass",
"Nang và khối buồng trứng"
],
"also":"u nang buồng trứng; u quái; nang xuất huyết; teratoma",
"fig":"ovarian cyst children",
"variants":[
{
"id":"simple",
"exam":"us-pelvis",
"name":[
"Simple cyst",
"Nang đơn thuần"
],
"set":{
"mass":[
"Cyst {size} mm of the {side} ovary, thin wall, clear content, no septum, no solid part, no flow inside.",
"Nang {size} mm ở buồng trứng {side}, thành mỏng, dịch trong, không vách, không có phần đặc, bên trong không có dòng chảy."
],
"right":[
"{side} ovary: contains the lesion described below, {normal ovarian tissue seen around it|no normal ovarian tissue seen}, flow present in the ovary.",
"Buồng trứng {side}: chứa tổn thương mô tả bên dưới, {còn thấy|không thấy} mô buồng trứng lành xung quanh, buồng trứng có dòng chảy."
],
"left":[
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
]
},
"drop":[],
"end":[
[
"Simple cyst of the {side} ovary {size} mm. Follow-up ultrasound advised.",
"Nang đơn thuần buồng trứng {side} {size} mm. Đề nghị siêu âm theo dõi."
]
]
},
{
"id":"haemorrhagic",
"exam":"us-pelvis",
"name":[
"Haemorrhagic cyst",
"Nang xuất huyết"
],
"set":{
"mass":[
"Cyst {size} mm of the {side} ovary with a fine network of echoes and {a retracting clot|a fluid level}, no flow inside.",
"Nang {size} mm ở buồng trứng {side}, bên trong có hồi âm dạng lưới mảnh và {cục máu co|mức dịch}, không có dòng chảy bên trong."
],
"fluid":[
"{No free fluid|Echogenic free fluid} in the pelvis.",
"Tiểu khung {không có dịch tự do|có dịch tự do hồi âm}."
],
"right":[
"{side} ovary: contains the lesion described below, {normal ovarian tissue seen around it|no normal ovarian tissue seen}, flow present in the ovary.",
"Buồng trứng {side}: chứa tổn thương mô tả bên dưới, {còn thấy|không thấy} mô buồng trứng lành xung quanh, buồng trứng có dòng chảy."
],
"left":[
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
]
},
"drop":[],
"end":[
[
"Haemorrhagic cyst of the {side} ovary {size} mm. Follow-up ultrasound in 6 to 8 weeks advised.",
"Nang xuất huyết buồng trứng {side} {size} mm. Đề nghị siêu âm lại sau 6 đến 8 tuần."
]
]
},
{
"id":"teratoma",
"exam":"us-pelvis",
"name":[
"Mature teratoma",
"U quái trưởng thành"
],
"set":{
"mass":[
"Mass {size} mm of the {side} ovary with an echogenic nodule casting a shadow, {a fat-fluid level|fine echogenic lines}, no flow in the nodule.",
"Khối {size} mm ở buồng trứng {side}, có nốt tăng âm kèm bóng lưng, {mức mỡ dịch|các đường hồi âm mảnh}, nốt không có dòng chảy."
],
"right":[
"{side} ovary: contains the lesion described below, {normal ovarian tissue seen around it|no normal ovarian tissue seen}, flow present in the ovary.",
"Buồng trứng {side}: chứa tổn thương mô tả bên dưới, {còn thấy|không thấy} mô buồng trứng lành xung quanh, buồng trứng có dòng chảy."
],
"left":[
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
]
},
"drop":[],
"end":[
[
"Mass of the {side} ovary {size} mm, probably a mature teratoma. Paediatric surgical consultation advised.",
"Khối buồng trứng {side} {size} mm, nghĩ nhiều u quái trưởng thành. Đề nghị khám ngoại nhi."
]
]
},
{
"id":"suspicious",
"exam":"us-pelvis",
"name":[
"Suspicious mass",
"Khối nghi ác tính"
],
"set":{
"mass":[
"Mass {size} mm of the {side} ovary, {mainly solid|mixed}, irregular thick septa, flow in the solid part.",
"Khối {size} mm ở buồng trứng {side}, {chủ yếu đặc|hỗn hợp}, vách dày không đều, phần đặc có dòng chảy."
],
"fluid":[
"Free fluid {depth} mm. {No peritoneal nodule|Peritoneal nodules} seen.",
"Dịch tự do {depth} mm. {Không thấy|Có} nốt phúc mạc."
],
"right":[
"{side} ovary: contains the lesion described below, {normal ovarian tissue seen around it|no normal ovarian tissue seen}, flow present in the ovary.",
"Buồng trứng {side}: chứa tổn thương mô tả bên dưới, {còn thấy|không thấy} mô buồng trứng lành xung quanh, buồng trứng có dòng chảy."
],
"left":[
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
]
},
"drop":[],
"end":[
[
"Solid mass of the {side} ovary {size} mm, malignancy not excluded. MRI, tumour markers and referral to a specialised centre advised.",
"Khối đặc buồng trứng {side} {size} mm, chưa loại trừ ác tính. Đề nghị CHT, chất chỉ điểm u và chuyển trung tâm chuyên khoa."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Often found by chance. Pain suggests bleeding, rupture or torsion.",
"Thường phát hiện tình cờ. Đau gợi ý chảy máu, vỡ hoặc xoắn."
]
},
{
"kind":"epi",
"text":[
"Mature teratoma is the most common ovarian neoplasm in children and adolescents.",
"U quái trưởng thành là u buồng trứng hay gặp nhất ở trẻ em và vị thành niên."
],
"ref":"37508611",
"quote":"Mature teratoma is the most common ovarian neoplasm in children and adolescents"
},
{
"kind":"ddx",
"text":[
"Paraovarian cyst, mesenteric or duplication cyst, abscess of the appendix, haematocolpos.",
"Nang cạnh buồng trứng, nang mạc treo, nang ruột đôi, áp xe ruột thừa, ứ máu âm đạo."
]
},
{
"kind":"trap",
"text":[
"A cyst with a small cyst inside its wall comes from the ovary. This helps in newborns.",
"Nang có nang con trong thành là nang từ buồng trứng. Dấu hiệu này hữu ích ở trẻ sơ sinh."
]
},
{
"kind":"next",
"text":[
"Most simple cysts are watched. A mass belongs in a specialised centre, to save the ovary.",
"Phần lớn nang đơn thuần chỉ cần theo dõi. Khối đặc nên chuyển trung tâm chuyên khoa để giữ được buồng trứng."
],
"ref":"37508611",
"quote":"Children and adolescents with an ovarian mass should be treated in specialized centers to avoid unnecessary oophorectomies"
}
],
"see":[]
},
{
"id":"hematocolpos",
"region":"genital",
"urgent":2,
"name":[
"Haematocolpos, imperforate hymen",
"Ứ máu âm đạo do màng trinh không thủng"
],
"also":"ứ máu tử cung; bế kinh; đau bụng chu kỳ",
"fig":"hematocolpos imperforate hymen",
"variants":[
{
"id":"typical",
"exam":"us-pelvis",
"name":[
"Typical",
"Điển hình"
],
"set":{
"uterus":[
"Vagina distended by echogenic fluid, {size} mm, in the midline behind the bladder. Uterus above it, cavity {not dilated|dilated by blood}.",
"Âm đạo giãn chứa dịch hồi âm, kích thước {size} mm, nằm đường giữa sau bàng quang. Tử cung ở phía trên, buồng tử cung {không giãn|giãn ứ máu}."
],
"fluid":[
"Bladder pushed forward. Kidneys: {no hydronephrosis|hydronephrosis}.",
"Bàng quang bị đẩy ra trước. Hai thận: {không ứ nước|ứ nước}."
]
},
"drop":[],
"end":[
[
"{Haematocolpos|Haematometrocolpos}, in keeping with an imperforate hymen. Gynaecological consultation advised.",
"{Ứ máu âm đạo|Ứ máu tử cung âm đạo}, phù hợp màng trinh không thủng. Đề nghị khám phụ khoa."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"A girl in puberty without periods, with monthly abdominal pain or difficulty passing urine.",
"Bé gái tuổi dậy thì chưa có kinh, đau bụng theo chu kỳ hoặc bí tiểu."
],
"ref":"35713674",
"quote":"The presence of hematocolpos should be suspected in premenarchal patients complaining of low abdominal pain, abdominal swelling, and urinary retention."
},
{
"kind":"epi",
"text":[
"Imperforate hymen is the most common obstructive anomaly of the female genital tract.",
"Màng trinh không thủng là bất thường gây tắc hay gặp nhất của đường sinh dục nữ."
],
"ref":"19646660",
"quote":"is the most common obstructive congenital abnormality of the female genital tract"
},
{
"kind":"ddx",
"text":[
"Transverse vaginal septum, duplicated uterus with one blocked side, ovarian cyst.",
"Vách ngang âm đạo, tử cung đôi có một bên tắc, nang buồng trứng."
]
},
{
"kind":"trap",
"text":[
"Look at both kidneys: anomalies of the uterus and kidneys often go together.",
"Khảo sát cả hai thận: dị tật tử cung và thận hay đi cùng nhau."
]
},
{
"kind":"next",
"text":[
"Surgical opening of the hymen. Do not puncture the collection.",
"Phẫu thuật mở màng trinh. Không chọc hút khối ứ máu."
]
}
],
"see":[]
},
{
"id":"appendicitis",
"region":"gi",
"urgent":3,
"name":[
"Acute appendicitis",
"Viêm ruột thừa cấp"
],
"also":"đau hố chậu phải; ruột thừa mủ; ruột thừa hoại tử; viêm phúc mạc; áp xe ruột thừa",
"fig":"appendicitis",
"variants":[
{
"id":"simple",
"exam":"us-abdomen",
"name":[
"Uncomplicated",
"Chưa biến chứng"
],
"set":{
"appendix":[
"Appendix {in the right iliac fossa|retrocaecal|pelvic}, not compressible, outer diameter {d} mm, layers preserved, increased wall flow, {no appendicolith|appendicolith {d2} mm}.",
"Ruột thừa ở {hố chậu phải|sau manh tràng|tiểu khung}, đè không xẹp, đường kính ngoài {d} mm, còn cấu trúc lớp, tăng tưới máu thành, {không có sỏi phân|có sỏi phân {d2} mm}."
],
"nodes":[
"Echogenic fat around the appendix. A few reactive mesenteric nodes.",
"Mỡ quanh ruột thừa tăng âm. Vài hạch mạc treo phản ứng."
]
},
"drop":[],
"end":[
[
"Acute appendicitis, no sign of perforation. Surgical consultation advised.",
"Viêm ruột thừa cấp, chưa thấy dấu hiệu thủng. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id":"suppurative",
"exam":"us-abdomen",
"name":[
"Suppurative",
"Ruột thừa mủ"
],
"set":{
"appendix":[
"Appendix {in the right iliac fossa|retrocaecal|pelvic}, not compressible, outer diameter {d} mm, lumen distended by echogenic fluid, wall {thick} mm with increased flow, layers {preserved|partly blurred}.",
"Ruột thừa ở {hố chậu phải|sau manh tràng|tiểu khung}, đè không xẹp, đường kính ngoài {d} mm, lòng căng chứa dịch hồi âm, thành dày {thick} mm, tăng tưới máu, cấu trúc lớp {còn rõ|mất một phần}."
],
"nodes":[
"Marked echogenic fat around the appendix, reactive mesenteric nodes.",
"Mỡ quanh ruột thừa tăng âm rõ, hạch mạc treo phản ứng."
],
"fluid":[
"Small amount of clear fluid next to the appendix.",
"Ít dịch trong cạnh ruột thừa."
]
},
"drop":[],
"end":[
[
"Acute appendicitis, probably suppurative, no sign of perforation. Urgent surgical consultation advised.",
"Viêm ruột thừa cấp, nghĩ nhiều ruột thừa mủ, chưa thấy dấu hiệu thủng. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id":"gangrenous",
"exam":"us-abdomen",
"name":[
"Gangrenous",
"Ruột thừa hoại tử"
],
"set":{
"appendix":[
"Appendix not compressible, outer diameter {d} mm, submucosal layer lost over a segment, no flow in that part of the wall, {no appendicolith|appendicolith {d2} mm}.",
"Ruột thừa đè không xẹp, đường kính ngoài {d} mm, mất lớp dưới niêm mạc một đoạn, đoạn thành này không còn tưới máu, {không có sỏi phân|có sỏi phân {d2} mm}."
],
"nodes":[
"Thick echogenic fat around the appendix.",
"Mỡ quanh ruột thừa thâm nhiễm dày, tăng âm."
],
"fluid":[
"Fluid next to the appendix, {depth} mm.",
"Dịch cạnh ruột thừa, bề dày {depth} mm."
]
},
"drop":[],
"end":[
[
"Acute appendicitis with signs of gangrene, impending perforation. Urgent surgical consultation advised.",
"Viêm ruột thừa cấp có dấu hiệu hoại tử, dọa thủng. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id":"local",
"exam":"us-abdomen",
"name":[
"Perforated, localised peritonitis",
"Thủng, viêm phúc mạc khu trú"
],
"set":{
"appendix":[
"Appendix with an interrupted wall at {level}, outer diameter {d} mm, {no appendicolith|appendicolith {d2} mm, outside the lumen}.",
"Ruột thừa mất liên tục thành tại {level}, đường kính ngoài {d} mm, {không thấy sỏi phân|sỏi phân {d2} mm nằm ngoài lòng}."
],
"nodes":[
"Thick echogenic fat in the right iliac fossa, reactive mesenteric nodes.",
"Mỡ hố chậu phải thâm nhiễm dày, hạch mạc treo phản ứng."
],
"fluid":[
"Echogenic fluid in the right iliac fossa and pelvis, {depth} mm, no walled collection.",
"Dịch hồi âm ở hố chậu phải và tiểu khung, bề dày {depth} mm, chưa tạo ổ khu trú."
],
"bowel":[
"Loops next to the appendix with thickened walls and weak peristalsis. No obstruction, no intussusception.",
"Các quai ruột cạnh ruột thừa dày thành, giảm nhu động. Không tắc ruột, không lồng ruột."
]
},
"drop":[],
"end":[
[
"Perforated appendicitis with localised peritonitis. Urgent surgical consultation advised.",
"Viêm ruột thừa thủng, viêm phúc mạc khu trú. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id":"general",
"exam":"us-abdomen",
"name":[
"Generalised peritonitis",
"Viêm phúc mạc toàn thể"
],
"set":{
"bowel":[
"Dilated, fluid-filled loops with weak peristalsis, thickened walls.",
"Các quai ruột giãn, ứ dịch, nhu động yếu, thành dày."
],
"appendix":[
"Appendix {poorly seen|with an interrupted wall}, outer diameter {d} mm.",
"Ruột thừa {khó quan sát|mất liên tục thành}, đường kính ngoài {d} mm."
],
"nodes":[
"Diffusely echogenic mesentery and omentum.",
"Mạc treo và mạc nối tăng âm lan tỏa."
],
"fluid":[
"Echogenic fluid in several recesses: {right iliac fossa, pelvis and subhepatic space|the whole abdomen}, with septa.",
"Dịch hồi âm ở nhiều khoang: {hố chậu phải, tiểu khung và dưới gan|khắp ổ bụng}, có vách."
]
},
"drop":[],
"end":[
[
"Generalised peritonitis, probably from a perforated appendix. Urgent surgical consultation advised.",
"Viêm phúc mạc toàn thể, nghĩ nhiều do viêm ruột thừa thủng. Đề nghị hội chẩn ngoại khoa cấp cứu."
]
]
},
{
"id":"abscess",
"exam":"us-abdomen",
"name":[
"Appendiceal abscess",
"Áp xe ruột thừa"
],
"set":{
"appendix":[
"Appendix {not clearly seen|partly seen, {d} mm}, {no appendicolith|appendicolith {d2} mm in the collection}.",
"Ruột thừa {không quan sát rõ|quan sát được một phần, {d} mm}, {không thấy sỏi phân|sỏi phân {d2} mm trong ổ tụ dịch}."
],
"fluid":[
"Walled collection {size} mm (about {vol} ml) at {level}, thick wall with increased flow, echogenic content{|, gas bubbles}. {Safe access|No safe access} for drainage.",
"Ổ tụ dịch có vỏ {size} mm (khoảng {vol} ml) tại {level}, thành dày tăng tưới máu, dịch hồi âm{|, có bóng khí}. {Có|Không có} đường vào an toàn để dẫn lưu."
],
"bowel":[
"Loops next to the collection with thickened walls. No obstruction.",
"Các quai ruột cạnh ổ tụ dịch dày thành. Không tắc ruột."
],
"nodes":[
"Echogenic fat around the collection, reactive mesenteric nodes.",
"Mỡ quanh ổ tụ dịch tăng âm, hạch mạc treo phản ứng."
]
},
"drop":[],
"end":[
[
"Appendiceal abscess {size} mm. Surgical and interventional radiology consultation advised.",
"Áp xe ruột thừa {size} mm. Đề nghị hội chẩn ngoại khoa và điện quang can thiệp."
]
]
},
{
"id":"mass",
"exam":"us-abdomen",
"name":[
"Appendiceal mass (phlegmon)",
"Đám quánh ruột thừa"
],
"set":{
"appendix":[
"Appendix in the centre of a conglomerate, {d} mm.",
"Ruột thừa nằm giữa một đám quánh, đường kính {d} mm."
],
"nodes":[
"Conglomerate {size} mm of thickened bowel loops, omentum and echogenic fat in the right iliac fossa, no liquid part.",
"Khối kết tụ {size} mm gồm các quai ruột dày thành, mạc nối và mỡ tăng âm ở hố chậu phải, chưa có phần hóa dịch."
],
"bowel":[
"Bowel loops around the mass with thickened walls. No obstruction.",
"Các quai ruột quanh đám quánh dày thành. Không tắc ruột."
]
},
"drop":[],
"end":[
[
"Appendiceal mass {size} mm, no abscess yet. Surgical consultation and follow-up ultrasound advised.",
"Đám quánh ruột thừa {size} mm, chưa hóa áp xe. Đề nghị hội chẩn ngoại khoa và siêu âm theo dõi."
]
]
},
{
"id":"notseen",
"exam":"us-abdomen",
"name":[
"Appendix not seen, no indirect sign",
"Không thấy ruột thừa, không có dấu hiệu gián tiếp"
],
"set":{
"appendix":[
"Appendix not seen. No echogenic fat, no collection and no thickened loop in the right iliac fossa.",
"Không quan sát được ruột thừa. Hố chậu phải không có thâm nhiễm mỡ, không có ổ tụ dịch, không có quai ruột dày thành."
]
},
"drop":[],
"end":[
[
"Appendix not seen, no indirect sign of appendicitis. Clinical review, and repeat ultrasound if pain persists.",
"Không quan sát được ruột thừa, không có dấu hiệu gián tiếp của viêm ruột thừa. Đề nghị theo dõi lâm sàng, siêu âm lại nếu còn đau."
]
]
},
{
"id":"indirect",
"exam":"us-abdomen",
"name":[
"Appendix not seen, indirect signs",
"Không thấy ruột thừa, có dấu hiệu gián tiếp"
],
"set":{
"appendix":[
"Appendix not seen.",
"Không quan sát được ruột thừa."
],
"nodes":[
"Echogenic fat in the right iliac fossa, mesenteric nodes up to {d} mm.",
"Mỡ hố chậu phải tăng âm, hạch mạc treo lớn nhất {d} mm."
],
"fluid":[
"Free fluid in the {right iliac fossa|pelvis}, {depth} mm.",
"Dịch tự do ở {hố chậu phải|tiểu khung}, bề dày {depth} mm."
]
},
"drop":[],
"end":[
[
"Appendix not seen, but indirect signs suggest appendicitis. Surgical consultation; CT or MRI if the diagnosis stays open.",
"Không quan sát được ruột thừa nhưng có dấu hiệu gián tiếp gợi ý viêm ruột thừa. Đề nghị hội chẩn ngoại khoa; CLVT hoặc CHT nếu chưa rõ chẩn đoán."
]
]
},
{
"id":"ct-simple",
"exam":"ct-abdomen",
"name":[
"CT: uncomplicated",
"CLVT: chưa biến chứng"
],
"set":{
"bowel":[
"Appendix {d} mm in diameter, thickened enhancing wall, stranding of the surrounding fat, {no appendicolith|appendicolith {d2} mm}. No obstruction.",
"Ruột thừa đường kính {d} mm, thành dày, ngấm thuốc, thâm nhiễm mỡ xung quanh, {không có sỏi phân|có sỏi phân {d2} mm}. Không tắc ruột."
]
},
"drop":[],
"end":[
[
"Acute appendicitis, no perforation or collection. Surgical consultation advised.",
"Viêm ruột thừa cấp, chưa thủng, không có ổ tụ dịch. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id":"ct-abscess",
"exam":"ct-abdomen",
"name":[
"CT: perforated with abscess",
"CLVT: thủng, có áp xe"
],
"set":{
"bowel":[
"Appendix {d} mm with a defect of the wall, {no appendicolith|appendicolith {d2} mm outside the lumen}. Neighbouring loops thickened.",
"Ruột thừa {d} mm, mất liên tục thành, {không có sỏi phân|sỏi phân {d2} mm ngoài lòng}. Các quai ruột lân cận dày thành."
],
"fluid":[
"Rim-enhancing collection {size} mm at {level}, {without|with} gas. {No free air|Small free air bubbles}.",
"Ổ tụ dịch ngấm thuốc viền {size} mm tại {level}, {không có|có} khí. {Không có khí tự do|Có vài bóng khí tự do}."
]
},
"drop":[],
"end":[
[
"Perforated appendicitis with an abscess {size} mm. Urgent surgical and interventional radiology consultation advised.",
"Viêm ruột thừa thủng có áp xe {size} mm. Đề nghị hội chẩn ngoại khoa và điện quang can thiệp khẩn."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Pain moving to the right lower abdomen, fever, vomiting. Under 5 years the picture is vague and perforation is frequent.",
"Đau chuyển xuống hố chậu phải, sốt, nôn. Dưới 5 tuổi bệnh cảnh không rõ và hay thủng."
]
},
{
"kind":"epi",
"text":[
"The most common surgical emergency in children.",
"Cấp cứu ngoại khoa thường gặp nhất ở trẻ em."
],
"ref":"28214369",
"quote":"Acute appendicitis (AA) is the most common surgical emergency in children."
},
{
"kind":"cut",
"text":[
"Diameter over 6 mm with a non-compressible appendix and echogenic fat. Diameter alone is not enough: a normal appendix filled with stool or gas can be larger.",
"Đường kính trên 6 mm, đè không xẹp và mỡ quanh tăng âm. Chỉ dựa vào đường kính là chưa đủ: ruột thừa bình thường chứa phân hoặc hơi có thể lớn hơn."
]
},
{
"kind":"ddx",
"text":[
"Mesenteric adenitis, ileocolitis, ovarian torsion, intussusception, Meckel diverticulitis, pneumonia of the lower lobe.",
"Viêm hạch mạc treo, viêm hồi manh tràng, xoắn buồng trứng, lồng ruột, viêm túi thừa Meckel, viêm phổi thùy dưới."
]
},
{
"kind":"trap",
"text":[
"Inflammation may involve only the tip. Follow the appendix to its blind end.",
"Có thể chỉ viêm đầu ruột thừa. Hãy theo dõi ruột thừa đến đầu tận."
]
},
{
"kind":"next",
"text":[
"Surgery is the usual treatment. For a mass or an abscess, starting without surgery had fewer complications in a meta-analysis, at the price of a longer stay.",
"Phẫu thuật là điều trị thông thường. Với đám quánh hoặc áp xe, một phân tích gộp cho thấy bắt đầu bằng điều trị không mổ ít biến chứng hơn, đổi lại nằm viện lâu hơn."
],
"ref":"32710216",
"quote":"NOT was associated with a lower overall complication rate … NOT led to increased length of stay"
}
],
"see":[]
},
{
"id":"intussusception",
"region":"gi",
"urgent":3,
"name":[
"Intussusception",
"Lồng ruột"
],
"also":"target sign; pseudokidney; đau bụng từng cơn; phân nhầy máu",
"fig":"intussusception",
"variants":[
{
"id":"ileocolic",
"exam":"us-abdomen",
"name":[
"Ileocolic, no sign of ischaemia",
"Hồi đại tràng, chưa có dấu hiệu thiếu máu"
],
"set":{
"bowel":[
"Target sign in the {right upper quadrant|right iliac fossa|epigastrium|left abdomen}, diameter {d} mm, containing fat and nodes. Flow present in the wall. No trapped fluid.",
"Hình bia ở {hạ sườn phải|hố chậu phải|thượng vị|bụng trái}, đường kính {d} mm, bên trong có mỡ và hạch. Thành ruột còn tưới máu. Không có dịch kẹt trong khối lồng."
],
"nodes":[
"No pathological lead point seen.",
"Không thấy điểm dẫn đầu bệnh lý."
],
"fluid":[
"{No free fluid|Small amount of clear free fluid}. No dilated small bowel.",
"{Không có dịch tự do|Ít dịch tự do trong}. Ruột non không giãn."
]
},
"drop":[],
"end":[
[
"Ileocolic intussusception, no sign of ischaemia. Suitable for enema reduction after surgical review.",
"Lồng ruột hồi đại tràng, chưa có dấu hiệu thiếu máu ruột. Có thể tháo lồng bằng hơi hoặc nước sau khi ngoại khoa khám."
]
]
},
{
"id":"complicated",
"exam":"us-abdomen",
"name":[
"Signs of ischaemia or obstruction",
"Có dấu hiệu thiếu máu hoặc tắc ruột"
],
"set":{
"bowel":[
"Target sign at {level}, diameter {d} mm, wall {thick} mm, {reduced|absent} flow, fluid trapped inside. Dilated small-bowel loops up to {d2} mm.",
"Hình bia tại {level}, đường kính {d} mm, thành dày {thick} mm, tưới máu {giảm|mất}, có dịch kẹt trong khối lồng. Quai ruột non giãn tới {d2} mm."
],
"fluid":[
"Free fluid {depth} mm, {clear|echogenic}. {No free air|Suspected free air}.",
"Dịch tự do {depth} mm, {trong|hồi âm}. {Không có khí tự do|Nghi có khí tự do}."
]
},
"drop":[],
"end":[
[
"Intussusception with signs of {bowel ischaemia|bowel obstruction}. Urgent surgical consultation before any attempt at reduction.",
"Lồng ruột có dấu hiệu {thiếu máu ruột|tắc ruột}. Đề nghị hội chẩn ngoại khoa cấp cứu trước khi tháo lồng."
]
]
},
{
"id":"leadpoint",
"exam":"us-abdomen",
"name":[
"With a lead point",
"Có điểm dẫn đầu"
],
"set":{
"bowel":[
"Target sign at {level}, diameter {d} mm. Inside it a {cyst|mass|polyp|blind-ending loop} {size} mm.",
"Hình bia tại {level}, đường kính {d} mm. Bên trong có {nang|khối|polyp|quai ruột bịt đầu} {size} mm."
]
},
"drop":[],
"end":[
[
"Intussusception with a pathological lead point, probably {a duplication cyst|a lymphoma|a polyp|a Meckel diverticulum}. Surgical consultation advised.",
"Lồng ruột có điểm dẫn đầu bệnh lý, nghĩ nhiều {nang ruột đôi|u lympho|polyp|túi thừa Meckel}. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id":"smallbowel",
"exam":"us-abdomen",
"name":[
"Transient small-bowel intussusception",
"Lồng ruột non thoáng qua"
],
"set":{
"bowel":[
"Small target {d} mm at {level}, length {len} mm, little fat, no nodes inside, normal wall and flow, disappearing during the examination.",
"Hình bia nhỏ {d} mm tại {level}, chiều dài {len} mm, ít mỡ, không có hạch bên trong, thành và tưới máu bình thường, tự hết trong lúc khảo sát."
]
},
"drop":[],
"end":[
[
"Transient small-bowel intussusception. Repeat ultrasound if symptoms persist.",
"Lồng ruột non thoáng qua. Siêu âm lại nếu còn triệu chứng."
]
]
},
{
"id":"after",
"exam":"us-abdomen",
"name":[
"After reduction",
"Sau tháo lồng"
],
"set":{
"bowel":[
"No target sign left. Swollen ileocaecal valve {d} mm. Fluid and gas pass into the ileum.",
"Không còn hình bia. Van hồi manh tràng phù nề {d} mm. Dịch và hơi qua được hồi tràng."
]
},
"drop":[],
"end":[
[
"No residual intussusception. Observe for early recurrence.",
"Không còn lồng ruột. Theo dõi tái phát sớm."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Crying in attacks, vomiting, later blood and mucus in the stool.",
"Khóc cơn, nôn, về sau đi tiêu phân nhầy máu."
]
},
{
"kind":"epi",
"text":[
"Mostly between 3 months and 5 years. A lead point is found in 10 to 25%.",
"Chủ yếu từ 3 tháng đến 5 tuổi. Có điểm dẫn đầu ở 10 đến 25%."
],
"ref":"39987626",
"quote":"Most cases are idiopathic, with 10-25 % associated with a pathologic mass or lead point. The most common age group affected includes those between 3 months to 5 years."
},
{
"kind":"cut",
"text":[
"Ileocolic: usually over 25 mm wide with fat and nodes inside. Small-bowel: usually under 20 mm and short.",
"Hồi đại tràng: thường rộng trên 25 mm, có mỡ và hạch bên trong. Ruột non: thường dưới 20 mm và ngắn."
]
},
{
"kind":"ddx",
"text":[
"Colitis, haematoma of the bowel wall, stool, volvulus.",
"Viêm đại tràng, tụ máu thành ruột, phân trong đại tràng, xoắn ruột."
]
},
{
"kind":"trap",
"text":[
"Search the whole abdomen: the head of the intussusception can reach the left side or the rectum.",
"Khảo sát toàn bộ ổ bụng: đầu khối lồng có thể đến bụng trái hoặc trực tràng."
]
},
{
"kind":"next",
"text":[
"Enema reduction under imaging guidance in a stable child. Surgery for peritonitis, free air, shock or failed reduction.",
"Tháo lồng dưới hướng dẫn hình ảnh khi trẻ ổn định. Phẫu thuật khi viêm phúc mạc, có khí tự do, sốc hoặc tháo không được."
],
"ref":"37665367",
"quote":"It may be adopted as the first-line nonsurgical treatment of pediatric intussusception."
}
],
"see":[]
},
{
"id":"pyloric",
"region":"gi",
"urgent":2,
"name":[
"Hypertrophic pyloric stenosis",
"Hẹp phì đại môn vị"
],
"also":"nôn vọt; u cơ môn vị; olive",
"fig":"hypertrophic pyloric stenosis",
"variants":[
{
"id":"typical",
"exam":"us-abdomen",
"name":[
"Typical",
"Điển hình"
],
"set":{
"bowel":[
"Pylorus: muscle {thick} mm, channel length {len} mm, does not open during the examination. Stomach full of fluid with strong peristalsis.",
"Môn vị: lớp cơ dày {thick} mm, ống môn vị dài {len} mm, không mở trong lúc khảo sát. Dạ dày ứ dịch, tăng nhu động."
]
},
"drop":[
"appendix"
],
"end":[
[
"Hypertrophic pyloric stenosis. Correct fluids and electrolytes, paediatric surgical consultation advised.",
"Hẹp phì đại môn vị. Đề nghị bù dịch, điện giải và hội chẩn ngoại nhi."
]
]
},
{
"id":"borderline",
"exam":"us-abdomen",
"name":[
"Borderline",
"Giới hạn"
],
"set":{
"bowel":[
"Pylorus: muscle {thick} mm, channel length {len} mm, opens {from time to time|late}. Fluid passes into the duodenum.",
"Môn vị: lớp cơ dày {thick} mm, ống môn vị dài {len} mm, mở {từng lúc|muộn}. Dịch qua được tá tràng."
]
},
"drop":[
"appendix"
],
"end":[
[
"Borderline measurements, pylorospasm or early stenosis. Repeat ultrasound in 24 to 48 hours if vomiting continues.",
"Số đo giới hạn, co thắt môn vị hoặc hẹp giai đoạn sớm. Siêu âm lại sau 24 đến 48 giờ nếu còn nôn."
]
]
},
{
"id":"normal",
"exam":"us-abdomen",
"name":[
"Excluded",
"Loại trừ"
],
"set":{
"bowel":[
"Pylorus: muscle {thick} mm, opens normally, fluid passes into the duodenum. Superior mesenteric vessels in normal position.",
"Môn vị: lớp cơ {thick} mm, mở bình thường, dịch qua tá tràng tốt. Mạch mạc treo tràng trên ở vị trí bình thường."
]
},
"drop":[
"appendix"
],
"end":[
[
"No pyloric stenosis.",
"Không có hẹp phì đại môn vị."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Forceful, non-bilious vomiting after feeds at 2 to 8 weeks of age, the baby stays hungry.",
"Nôn vọt không mật sau bú ở trẻ 2 đến 8 tuần tuổi, trẻ vẫn đói."
]
},
{
"kind":"epi",
"text":[
"In one series 85% were boys, operated at 5.6 weeks on average.",
"Trong một loạt ca, 85% là bé trai, tuổi phẫu thuật trung bình 5,6 tuần."
],
"ref":"1934223",
"quote":"Eighty-five per cent of the infants were male … Surgical correction was undertaken at an average age of 5.6 wk"
},
{
"kind":"cut",
"text":[
"Muscle 3 mm or more and channel 15 mm or more, measured in a true long axis.",
"Lớp cơ từ 3 mm và ống môn vị từ 15 mm trở lên, đo trên trục dọc đúng."
]
},
{
"kind":"ddx",
"text":[
"Reflux, pylorospasm, malrotation (bilious vomiting), duodenal web.",
"Trào ngược, co thắt môn vị, ruột xoay bất toàn (nôn mật), màng ngăn tá tràng."
]
},
{
"kind":"trap",
"text":[
"An oblique plane through the antrum imitates a thick muscle. An overfilled stomach hides the pylorus.",
"Mặt cắt chếch qua hang vị tạo hình dày cơ giả. Dạ dày quá căng che khuất môn vị."
]
},
{
"kind":"next",
"text":[
"Rehydration comes first, then pyloromyotomy.",
"Bù dịch trước, sau đó mới mở cơ môn vị."
],
"ref":"1934223",
"quote":"it is essential to realize that pyloric stenosis is a medical and not a surgical emergency"
}
],
"see":[]
},
{
"id":"malrotation",
"region":"gi",
"urgent":3,
"name":[
"Malrotation and midgut volvulus",
"Ruột xoay bất toàn, xoắn ruột"
],
"also":"nôn mật; xoắn trung tràng; whirlpool mạc treo",
"fig":"midgut volvulus malrotation",
"variants":[
{
"id":"volvulus",
"exam":"us-abdomen",
"name":[
"Volvulus",
"Xoắn trung tràng"
],
"set":{
"bowel":[
"Whirlpool sign of the mesentery and the superior mesenteric vein around the artery, turning clockwise. Dilated proximal duodenum. Distal loops {normal|thickened with reduced flow}.",
"Dấu xoáy nước của mạc treo và tĩnh mạch mạc treo tràng trên quanh động mạch, theo chiều kim đồng hồ. Tá tràng phía trên giãn. Các quai ruột phía dưới {bình thường|dày thành, giảm tưới máu}."
],
"nodes":[
"Superior mesenteric vein {to the left|in front} of the artery.",
"Tĩnh mạch mạc treo tràng trên nằm {bên trái|phía trước} động mạch."
],
"fluid":[
"{No free fluid|Free fluid {depth} mm}.",
"{Không có dịch tự do|Dịch tự do {depth} mm}."
]
},
"drop":[
"appendix"
],
"end":[
[
"Midgut volvulus on malrotation. Immediate surgical consultation.",
"Xoắn trung tràng trên nền ruột xoay bất toàn. Đề nghị hội chẩn ngoại khoa cấp cứu ngay."
]
]
},
{
"id":"noVolvulus",
"exam":"us-abdomen",
"name":[
"Malrotation without volvulus",
"Ruột xoay bất toàn, chưa xoắn"
],
"set":{
"bowel":[
"The third part of the duodenum is not seen between the aorta and the superior mesenteric artery. No whirlpool sign.",
"Không thấy đoạn ba tá tràng đi giữa động mạch chủ và động mạch mạc treo tràng trên. Không có dấu xoáy nước."
],
"nodes":[
"Superior mesenteric vein {to the left|in front} of the artery.",
"Tĩnh mạch mạc treo tràng trên nằm {bên trái|phía trước} động mạch."
]
},
"drop":[
"appendix"
],
"end":[
[
"Signs of malrotation, no volvulus at the time of examination. Upper gastrointestinal series and surgical consultation advised.",
"Dấu hiệu ruột xoay bất toàn, chưa thấy xoắn tại thời điểm khảo sát. Đề nghị chụp dạ dày tá tràng cản quang và hội chẩn ngoại khoa."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Bilious vomiting in a newborn is volvulus until shown otherwise.",
"Trẻ sơ sinh nôn dịch mật phải coi là xoắn ruột cho đến khi loại trừ."
]
},
{
"kind":"epi",
"text":[
"Volvulus with malrotation is a paediatric surgical emergency.",
"Xoắn ruột trên nền ruột xoay bất toàn là cấp cứu ngoại nhi."
],
"ref":"35107311",
"quote":"Midgut volvulus in association with malrotation is a pediatric surgical emergency."
},
{
"kind":"ddx",
"text":[
"Duodenal atresia, jejunal atresia, pyloric stenosis (non-bilious), sepsis with ileus.",
"Teo tá tràng, teo hỗng tràng, hẹp môn vị (nôn không mật), nhiễm trùng huyết liệt ruột."
]
},
{
"kind":"trap",
"text":[
"A normal position of the mesenteric vessels does not exclude malrotation.",
"Mạch mạc treo ở vị trí bình thường không loại trừ ruột xoay bất toàn."
]
},
{
"kind":"next",
"text":[
"Surgery without delay when volvulus is suspected.",
"Phẫu thuật ngay khi nghi xoắn."
]
}
],
"see":[]
},
{
"id":"adenitis",
"region":"gi",
"urgent":1,
"name":[
"Mesenteric adenitis and enterocolitis",
"Viêm hạch mạc treo, viêm ruột"
],
"also":"hạch mạc treo; viêm hồi tràng; tiêu chảy; Crohn",
"fig":"mesenteric lymphadenitis children",
"variants":[
{
"id":"adenitis",
"exam":"us-abdomen",
"name":[
"Mesenteric adenitis",
"Viêm hạch mạc treo"
],
"set":{
"nodes":[
"Several mesenteric nodes in the right iliac fossa, short axis up to {d} mm, oval, hilum preserved, increased flow.",
"Nhiều hạch mạc treo ở hố chậu phải, trục ngắn lớn nhất {d} mm, hình bầu dục, còn rốn hạch, tăng tưới máu."
]
},
"drop":[],
"end":[
[
"Mesenteric adenitis, normal appendix.",
"Viêm hạch mạc treo, ruột thừa bình thường."
]
]
},
{
"id":"ileocolitis",
"exam":"us-abdomen",
"name":[
"Ileocolitis",
"Viêm hồi manh tràng"
],
"set":{
"bowel":[
"Terminal ileum {and caecum|only} thickened, wall {thick} mm over {len} mm, layers {preserved|lost}, increased flow, {reduced|normal} peristalsis.",
"Hồi tràng tận {và manh tràng|đơn thuần} dày thành {thick} mm trên đoạn dài {len} mm, cấu trúc lớp {còn rõ|mất}, tăng tưới máu, nhu động {giảm|bình thường}."
],
"nodes":[
"Reactive mesenteric nodes up to {d} mm, {normal|echogenic} surrounding fat.",
"Hạch mạc treo phản ứng tới {d} mm, mỡ xung quanh {bình thường|tăng âm}."
]
},
"drop":[],
"end":[
[
"Ileocolitis, {probably infectious|chronic inflammatory bowel disease not excluded}. Stool tests, and review if it lasts.",
"Viêm hồi manh tràng, {nghĩ nhiều do nhiễm trùng|chưa loại trừ bệnh ruột viêm mạn}. Đề nghị xét nghiệm phân, khám lại nếu kéo dài."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Pain in the right lower abdomen, often after a respiratory or intestinal infection.",
"Đau hố chậu phải, thường sau nhiễm trùng hô hấp hoặc tiêu hóa."
]
},
{
"kind":"cut",
"text":[
"Short axis of 8 mm or more in several nodes is often used. Nodes below this size are frequent in healthy children.",
"Thường dùng ngưỡng trục ngắn từ 8 mm ở nhiều hạch. Hạch nhỏ hơn hay gặp ở trẻ khỏe mạnh."
]
},
{
"kind":"ddx",
"text":[
"Appendicitis, lymphoma, tuberculosis, Crohn disease.",
"Viêm ruột thừa, u lympho, lao, bệnh Crohn."
]
},
{
"kind":"trap",
"text":[
"Make this diagnosis only after a normal appendix was seen.",
"Chỉ kết luận chẩn đoán này khi đã thấy ruột thừa bình thường."
]
},
{
"kind":"epi",
"text":[
"There is no agreed definition: number and size of nodes differ between studies.",
"Chưa có định nghĩa thống nhất: số lượng và kích thước hạch khác nhau giữa các nghiên cứu."
],
"ref":"41869511",
"quote":"Definitions of mesenteric adenitis were heterogeneous in terms of the number of lymph nodes visible and lymph node size."
},
{
"kind":"next",
"text":[
"Pain relief and observation. Repeat ultrasound when pain or fever persists.",
"Giảm đau và theo dõi. Siêu âm lại khi còn đau hoặc sốt."
]
}
],
"see":[]
},
{
"id":"choledochal",
"region":"liver",
"urgent":2,
"name":[
"Choledochal cyst",
"Nang ống mật chủ"
],
"also":"giãn đường mật bẩm sinh; Todani",
"fig":"choledochal cyst",
"variants":[
{
"id":"type1",
"exam":"us-abdomen",
"name":[
"Type I",
"Loại I"
],
"set":{
"biliary":[
"Common bile duct with {cystic|fusiform} dilatation {size} mm, continuous with the hepatic ducts, {clear content|sludge|stones}. Intrahepatic ducts not dilated. Gallbladder separate.",
"Ống mật chủ giãn {dạng nang|hình thoi} {size} mm, liên tục với ống gan, {dịch trong|có bùn mật|có sỏi}. Đường mật trong gan không giãn. Túi mật tách biệt."
]
},
"drop":[],
"end":[
[
"Choledochal cyst, probably Todani type I, {size} mm. MRCP and paediatric surgical consultation advised.",
"Nang ống mật chủ, nghĩ nhiều Todani loại I, {size} mm. Đề nghị chụp CHT đường mật và khám ngoại nhi."
]
]
},
{
"id":"type4",
"exam":"us-abdomen",
"name":[
"Type IV",
"Loại IV"
],
"set":{
"biliary":[
"Common bile duct dilated {size} mm, together with cystic dilatation of the {left|right|left and right} intrahepatic ducts.",
"Ống mật chủ giãn {size} mm, kèm giãn dạng nang đường mật trong gan {trái|phải|hai bên}."
]
},
"drop":[],
"end":[
[
"Choledochal cyst with intrahepatic dilatation, probably Todani type IV. MRCP and paediatric surgical consultation advised.",
"Nang ống mật chủ có giãn đường mật trong gan, nghĩ nhiều Todani loại IV. Đề nghị chụp CHT đường mật và khám ngoại nhi."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Pain, jaundice and a mass are rarely all present. It may show as pancreatitis or as a finding before birth.",
"Hiếm khi đủ cả đau, vàng da và khối. Có thể biểu hiện bằng viêm tụy hoặc phát hiện trước sinh."
]
},
{
"kind":"epi",
"text":[
"Types I and IV are the most common, and the most likely to be linked with cancer.",
"Loại I và IV hay gặp nhất và có nguy cơ ung thư cao nhất."
],
"ref":"28364277",
"quote":"Type I and IV are the most common and most likely to be associated with malignancy."
},
{
"kind":"ddx",
"text":[
"Biliary atresia with a cyst, duplication cyst of the duodenum, dilatation above a stone.",
"Teo đường mật thể nang, nang đôi tá tràng, giãn đường mật do sỏi."
]
},
{
"kind":"trap",
"text":[
"In a jaundiced newborn, a cyst at the porta hepatis with a small irregular gallbladder suggests biliary atresia.",
"Ở trẻ sơ sinh vàng da, nang ở rốn gan kèm túi mật nhỏ, không đều gợi ý teo đường mật."
]
},
{
"kind":"next",
"text":[
"Complete surgical excision.",
"Phẫu thuật cắt trọn nang."
],
"ref":"1345479",
"quote":"Treatment is by surgical excision."
}
],
"see":[]
},
{
"id":"biliary-atresia",
"region":"liver",
"urgent":3,
"name":[
"Biliary atresia",
"Teo đường mật"
],
"also":"vàng da kéo dài; dải thừng tam giác; ứ mật sơ sinh; Kasai",
"fig":"biliary atresia ultrasound",
"variants":[
{
"id":"suspected",
"exam":"us-abdomen",
"name":[
"Suspected",
"Nghi ngờ"
],
"set":{
"liver":[
"Liver {of normal size|enlarged}, {homogeneous|coarse} echotexture. Triangular cord {thick} mm in front of the portal vein. Right hepatic artery {d} mm. {No subcapsular flow|Subcapsular flow present}.",
"Gan {kích thước bình thường|to}, nhu mô {đồng nhất|thô}. Dải thừng tam giác dày {thick} mm trước tĩnh mạch cửa. Động mạch gan phải {d} mm. {Không có|Có} dòng chảy dưới bao gan."
],
"biliary":[
"Gallbladder after {4|6} hours of fasting: length {len} mm, irregular wall, mucosal line not clear. Common bile duct not seen.",
"Túi mật sau nhịn bú {4|6} giờ: dài {len} mm, thành không đều, đường niêm mạc không rõ. Không thấy ống mật chủ."
],
"spleen":[
"Spleen {single, normal|multiple small spleens}.",
"Lách {một lách, bình thường|đa lách}."
]
},
"drop":[
"appendix"
],
"end":[
[
"Signs suggesting biliary atresia. Urgent referral to a paediatric hepatology and surgical centre.",
"Hình ảnh gợi ý teo đường mật. Đề nghị chuyển khẩn trung tâm gan mật và ngoại nhi."
]
]
},
{
"id":"nosign",
"exam":"us-abdomen",
"name":[
"No sign",
"Chưa thấy dấu hiệu"
],
"set":{
"biliary":[
"Gallbladder after {4|6} hours of fasting: length {len} mm, smooth wall, clear mucosal line. No triangular cord.",
"Túi mật sau nhịn bú {4|6} giờ: dài {len} mm, thành đều, đường niêm mạc rõ. Không có dải thừng tam giác."
]
},
"drop":[
"appendix"
],
"end":[
[
"No sign of biliary atresia. This does not fully exclude it: repeat ultrasound and further tests if pale stools or cholestasis persist.",
"Chưa thấy dấu hiệu teo đường mật. Kết quả chưa loại trừ hoàn toàn: siêu âm lại và làm thêm xét nghiệm nếu còn phân bạc màu hoặc ứ mật."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Jaundice beyond 2 weeks of age, pale stools, dark urine, raised direct bilirubin.",
"Vàng da kéo dài quá 2 tuần tuổi, phân bạc màu, nước tiểu sẫm, tăng bilirubin trực tiếp."
]
},
{
"kind":"epi",
"text":[
"The most common reason for liver transplantation in children.",
"Nguyên nhân ghép gan hay gặp nhất ở trẻ em."
],
"ref":"35868678",
"quote":"remains the most common indication for pediatric liver transplantation"
},
{
"kind":"cut",
"text":[
"One study used: gallbladder 15 mm or shorter, cord over 3 mm at the portal bifurcation, right hepatic artery over 1.9 mm.",
"Một nghiên cứu dùng: túi mật dài từ 15 mm trở xuống, dải thừng trên 3 mm tại chỗ chia đôi tĩnh mạch cửa, động mạch gan phải trên 1,9 mm."
]
},
{
"kind":"ddx",
"text":[
"Neonatal hepatitis, choledochal cyst, Alagille syndrome, parenteral nutrition cholestasis.",
"Viêm gan sơ sinh, nang ống mật chủ, hội chứng Alagille, ứ mật do nuôi ăn tĩnh mạch."
]
},
{
"kind":"trap",
"text":[
"A baby that has just fed has an empty gallbladder. Repeat after fasting.",
"Trẻ vừa bú có túi mật xẹp. Hãy siêu âm lại sau khi nhịn bú."
]
},
{
"kind":"next",
"text":[
"Cholangiography during surgery confirms it. Kasai operation as early as possible.",
"Chụp đường mật trong mổ để xác định. Phẫu thuật Kasai càng sớm càng tốt."
],
"ref":"19914515",
"quote":"up to 60% of children will achieve biliary drainage after Kasai portoenterostomy"
}
],
"see":[]
},
{
"id":"gallstones",
"region":"liver",
"urgent":2,
"name":[
"Gallstones and cholecystitis",
"Sỏi túi mật, viêm túi mật"
],
"also":"sỏi mật; bùn mật; ceftriaxone",
"fig":"gallstones children ultrasound",
"variants":[
{
"id":"stones",
"exam":"us-abdomen",
"name":[
"Stones or sludge",
"Sỏi hoặc bùn mật"
],
"set":{
"biliary":[
"Gallbladder with {one stone|several stones|sludge}, largest {d} mm, moving with position, wall {thick} mm. Common bile duct {d2} mm.",
"Túi mật có {một viên sỏi|nhiều sỏi|bùn mật}, lớn nhất {d} mm, di động theo tư thế, thành dày {thick} mm. Ống mật chủ {d2} mm."
]
},
"drop":[],
"end":[
[
"{Gallstones|Gallbladder sludge} without cholecystitis.",
"{Sỏi túi mật|Bùn túi mật}, chưa viêm túi mật."
]
]
},
{
"id":"cholecystitis",
"exam":"us-abdomen",
"name":[
"Acute cholecystitis",
"Viêm túi mật cấp"
],
"set":{
"biliary":[
"Distended gallbladder {size} mm, wall {thick} mm with increased flow, {stone at the neck {d} mm|no stone}, fluid around it, pain under the probe.",
"Túi mật căng {size} mm, thành dày {thick} mm, tăng tưới máu, {sỏi kẹt cổ {d} mm|không có sỏi}, có dịch quanh túi mật, đau khi ấn đầu dò."
]
},
"drop":[],
"end":[
[
"Acute {calculous|acalculous} cholecystitis. Surgical consultation advised.",
"Viêm túi mật cấp {do sỏi|không do sỏi}. Đề nghị hội chẩn ngoại khoa."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Look for haemolytic disease, obesity, ceftriaxone and parenteral nutrition.",
"Tìm bệnh tán huyết, béo phì, dùng ceftriaxone và nuôi ăn tĩnh mạch."
]
},
{
"kind":"epi",
"text":[
"Gallstone disease in children has become more frequent.",
"Bệnh sỏi mật ở trẻ em ngày càng gặp nhiều hơn."
],
"ref":"36362164",
"quote":"The incidence of gallstone disease has increased in recent years."
},
{
"kind":"ddx",
"text":[
"Wall oedema in hepatitis, dengue or low albumin, hydrops of the gallbladder in Kawasaki disease.",
"Phù thành túi mật do viêm gan, sốt xuất huyết hoặc giảm albumin, túi mật căng trong bệnh Kawasaki."
]
},
{
"kind":"trap",
"text":[
"A thick wall alone is not cholecystitis: dengue is a frequent cause in Vietnam.",
"Chỉ dày thành chưa phải viêm túi mật: sốt xuất huyết là nguyên nhân hay gặp ở Việt Nam."
]
},
{
"kind":"next",
"text":[
"Stones without symptoms are usually watched. Refer when there is pain, fever, jaundice or pancreatitis.",
"Sỏi không triệu chứng thường chỉ theo dõi. Chuyển khám khi đau, sốt, vàng da hoặc viêm tụy."
]
}
],
"see":[]
},
{
"id":"liver-focal",
"region":"liver",
"urgent":2,
"name":[
"Focal liver lesion",
"Tổn thương gan khu trú"
],
"also":"áp xe gan; u nguyên bào gan; u máu gan; hepatoblastoma",
"fig":"hepatoblastoma liver mass children",
"variants":[
{
"id":"abscess",
"exam":"us-abdomen",
"name":[
"Abscess",
"Áp xe gan"
],
"set":{
"liver":[
"Lesion {size} mm in segment {seg}, irregular thick wall, {echogenic fluid|partly liquefied content}, no flow inside, increased flow around it.",
"Tổn thương {size} mm ở phân thùy {seg}, thành dày không đều, {dịch hồi âm|hóa dịch một phần}, bên trong không có dòng chảy, tăng tưới máu xung quanh."
]
},
"drop":[],
"end":[
[
"Liver abscess {size} mm in segment {seg}. Blood culture, and drainage to be discussed.",
"Áp xe gan {size} mm phân thùy {seg}. Đề nghị cấy máu và cân nhắc dẫn lưu."
]
]
},
{
"id":"tumour",
"exam":"us-abdomen",
"name":[
"Solid tumour",
"U đặc"
],
"set":{
"liver":[
"Solid mass {size} mm in segment {seg}, heterogeneous, {with|without} calcification, irregular flow. Portal and hepatic veins {free|invaded}.",
"Khối đặc {size} mm ở phân thùy {seg}, không đồng nhất, {có|không có} vôi hóa, mạch máu không đều. Tĩnh mạch cửa và tĩnh mạch gan {thông|bị xâm lấn}."
]
},
"drop":[],
"end":[
[
"Solid liver mass {size} mm, hepatoblastoma to be considered. Alpha-fetoprotein, MRI or CT and referral to an oncology centre advised.",
"Khối gan đặc {size} mm, cần nghĩ đến u nguyên bào gan. Đề nghị định lượng AFP, chụp CHT hoặc CLVT và chuyển trung tâm ung bướu nhi."
]
]
},
{
"id":"haemangioma",
"exam":"us-abdomen",
"name":[
"Haemangioma",
"U máu gan"
],
"set":{
"liver":[
"{One lesion|Several lesions} up to {size} mm, {hypoechoic|echogenic}, clear border, {high-flow vessels|slow flow}. Hepatic artery and hepatic veins {normal|dilated}.",
"{Một tổn thương|Nhiều tổn thương} lớn nhất {size} mm, {giảm âm|tăng âm}, bờ rõ, {mạch dòng cao|dòng chảy chậm}. Động mạch gan và tĩnh mạch gan {bình thường|giãn}."
]
},
"drop":[],
"end":[
[
"Probable infantile haemangioma of the liver. Follow-up; look for heart failure when shunting is large.",
"Nghĩ nhiều u máu gan trẻ nhỏ. Theo dõi; tìm dấu hiệu suy tim khi luồng thông lớn."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Fever and pain suggest abscess. A painless mass before 3 years of age raises the question of hepatoblastoma.",
"Sốt và đau gợi ý áp xe. Khối không đau ở trẻ dưới 3 tuổi đặt ra câu hỏi về u nguyên bào gan."
]
},
{
"kind":"epi",
"text":[
"Hepatoblastoma is the most common primary liver cancer in children, at a median age of 18 months.",
"U nguyên bào gan là ung thư gan nguyên phát hay gặp nhất ở trẻ em, tuổi trung vị 18 tháng."
],
"ref":"40404742",
"quote":"Hepatoblastoma is the most common primary liver cancer in children"
},
{
"kind":"ddx",
"text":[
"Hydatid cyst, fascioliasis, metastasis of neuroblastoma, focal nodular hyperplasia.",
"Nang sán, sán lá gan lớn, di căn u nguyên bào thần kinh, tăng sản nốt khu trú."
]
},
{
"kind":"trap",
"text":[
"Look at both adrenal glands when a small child has several liver lesions.",
"Khảo sát hai tuyến thượng thận khi trẻ nhỏ có nhiều tổn thương gan."
]
},
{
"kind":"next",
"text":[
"Never biopsy before discussion in a specialised centre.",
"Không sinh thiết khi chưa hội chẩn với trung tâm chuyên khoa."
]
}
],
"see":[]
},
{
"id":"pancreatitis",
"region":"liver",
"urgent":2,
"name":[
"Acute pancreatitis",
"Viêm tụy cấp"
],
"also":"amylase; lipase; nang giả tụy",
"fig":"acute pancreatitis children imaging",
"variants":[
{
"id":"acute",
"exam":"us-abdomen",
"name":[
"Acute",
"Giai đoạn cấp"
],
"set":{
"pancreas":[
"Pancreas enlarged, {hypoechoic|heterogeneous}, blurred border, main duct {d} mm.",
"Tụy to, {giảm âm|không đồng nhất}, bờ không rõ, ống tụy chính {d} mm."
],
"fluid":[
"Fluid around the pancreas, {depth} mm. Echogenic surrounding fat.",
"Dịch quanh tụy, bề dày {depth} mm. Mỡ quanh tụy tăng âm."
]
},
"drop":[],
"end":[
[
"Signs of acute pancreatitis. Correlate with lipase and look for a biliary cause.",
"Hình ảnh viêm tụy cấp. Đề nghị đối chiếu lipase và tìm nguyên nhân đường mật."
]
]
},
{
"id":"pseudocyst",
"exam":"us-abdomen",
"name":[
"Pseudocyst",
"Nang giả tụy"
],
"set":{
"pancreas":[
"Collection {size} mm next to the pancreatic {head|body|tail}, thin regular wall, {clear|echogenic} content.",
"Ổ tụ dịch {size} mm cạnh {đầu|thân|đuôi} tụy, thành mỏng đều, dịch {trong|hồi âm}."
]
},
"drop":[],
"end":[
[
"Pancreatic pseudocyst {size} mm.",
"Nang giả tụy {size} mm."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Upper abdominal pain and vomiting, lipase over three times normal.",
"Đau thượng vị, nôn, lipase tăng trên ba lần bình thường."
]
},
{
"kind":"epi",
"text":[
"Less often fatal than in adults, but complications remain important.",
"Tử vong thấp hơn người lớn nhưng biến chứng vẫn đáng kể."
],
"ref":"40228704",
"quote":"Compared with adults, pediatric AP has lower mortality rates but still carries significant morbidity"
},
{
"kind":"ddx",
"text":[
"Choledochal cyst, gallstones, trauma, drugs, hereditary pancreatitis.",
"Nang ống mật chủ, sỏi mật, chấn thương, thuốc, viêm tụy di truyền."
]
},
{
"kind":"trap",
"text":[
"A normal pancreas on ultrasound does not exclude pancreatitis.",
"Tụy bình thường trên siêu âm không loại trừ viêm tụy."
]
},
{
"kind":"next",
"text":[
"Fluids, pain relief and early feeding. MRCP when a duct anomaly is suspected.",
"Bù dịch, giảm đau và cho ăn sớm. Chụp CHT đường mật tụy khi nghi bất thường ống tụy."
]
}
],
"see":[]
},
{
"id":"nec",
"region":"gi",
"urgent":3,
"name":[
"Necrotising enterocolitis",
"Viêm ruột hoại tử sơ sinh"
],
"also":"NEC; hơi thành ruột; hơi tĩnh mạch cửa; Bell",
"fig":"necrotizing enterocolitis",
"variants":[
{
"id":"us",
"exam":"us-abdomen",
"name":[
"Ultrasound",
"Siêu âm"
],
"set":{
"liver":[
"Liver: {no portal venous gas|gas bubbles in the portal vein}.",
"Gan: {không có hơi tĩnh mạch cửa|có bóng hơi trong tĩnh mạch cửa}."
],
"bowel":[
"Loops at {level}: wall {thickened {thick} mm|thinned {thick} mm}, {intramural gas|no intramural gas}, flow {increased|reduced|absent}, peristalsis {weak|absent}.",
"Các quai ruột tại {level}: thành {dày {thick} mm|mỏng {thick} mm}, {có hơi trong thành|không có hơi trong thành}, tưới máu {tăng|giảm|mất}, nhu động {yếu|mất}."
],
"fluid":[
"{No free fluid|Clear free fluid, {depth} mm|Free fluid with echoes, {depth} mm}. {No free air|Free air}.",
"{Không có dịch tự do|Dịch tự do trong, {depth} mm|Dịch tự do có hồi âm, {depth} mm}. {Không có|Có} khí tự do."
]
},
"drop":[
"appendix"
],
"end":[
[
"Signs of necrotising enterocolitis, {no sign of perforation|signs of necrosis or perforation}. Neonatal and surgical consultation advised.",
"Hình ảnh viêm ruột hoại tử, {chưa thấy dấu hiệu thủng|có dấu hiệu hoại tử hoặc thủng ruột}. Đề nghị hội chẩn sơ sinh và ngoại khoa."
]
]
},
{
"id":"xr",
"exam":"xr-abdomen",
"name":[
"Radiograph",
"X-quang"
],
"set":{
"gas":[
"{Generalised|Localised} dilatation of loops, {changing|fixed} on repeated films.",
"Quai ruột giãn {lan tỏa|khu trú}, {thay đổi|cố định} trên các phim liên tiếp."
],
"wall":[
"{Intramural gas at {level}|No intramural gas}. {Portal venous gas|No portal venous gas}.",
"{Có hơi thành ruột tại {level}|Không có hơi thành ruột}. {Có|Không có} hơi tĩnh mạch cửa."
],
"free":[
"{No free air|Free air, football sign}.",
"{Không có khí tự do|Có khí tự do, dấu quả bóng}."
]
},
"drop":[],
"end":[
[
"Signs of necrotising enterocolitis, {no pneumoperitoneum|with pneumoperitoneum}. Repeat film in {6|8|12} hours.",
"Hình ảnh viêm ruột hoại tử, {không có|có} tràn khí phúc mạc. Đề nghị chụp lại sau {6|8|12} giờ."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"A preterm baby with a distended abdomen, bloody stool and feeding intolerance.",
"Trẻ non tháng chướng bụng, đi tiêu máu, không dung nạp sữa."
]
},
{
"kind":"ddx",
"text":[
"Sepsis with ileus, volvulus, spontaneous intestinal perforation, Hirschsprung enterocolitis.",
"Nhiễm trùng huyết liệt ruột, xoắn ruột, thủng ruột tự phát, viêm ruột do Hirschsprung."
]
},
{
"kind":"trap",
"text":[
"Stool mixed with gas imitates intramural gas. Compare with earlier films.",
"Phân lẫn hơi có thể giống hơi thành ruột. Hãy so với phim trước."
]
},
{
"kind":"next",
"text":[
"Bowel rest, antibiotics and repeated imaging. Surgery for perforation or necrosis.",
"Nhịn ăn, kháng sinh và chụp lại nhiều lần. Phẫu thuật khi thủng hoặc hoại tử ruột."
]
}
],
"see":[
"29369246"
]
},
{
"id":"trauma-abdomen",
"region":"trauma",
"urgent":3,
"name":[
"Blunt abdominal trauma",
"Chấn thương bụng kín"
],
"also":"vỡ lách; vỡ gan; dập thận; FAST",
"fig":"splenic injury children CT",
"variants":[
{
"id":"fast",
"exam":"us-abdomen",
"name":[
"Focused ultrasound (FAST)",
"Siêu âm nhanh FAST"
],
"set":{
"fluid":[
"{No free fluid|Free fluid in {the hepatorenal space|the splenorenal space|the pelvis}, {depth} mm}. {No pericardial effusion|Pericardial effusion {d} mm}.",
"{Không có dịch tự do|Dịch tự do ở {khoang gan thận|khoang lách thận|tiểu khung}, {depth} mm}. {Không có tràn dịch màng ngoài tim|Tràn dịch màng ngoài tim {d} mm}."
],
"liver":[
"Liver, spleen and kidneys: {no lesion seen|suspected lesion at {level}}.",
"Gan, lách và thận: {chưa thấy tổn thương|nghi tổn thương tại {level}}."
]
},
"drop":[
"biliary",
"pancreas",
"spleen",
"kidneys",
"bladder",
"bowel",
"appendix",
"nodes"
],
"end":[
[
"{No free fluid|Free fluid after trauma}. A normal FAST does not exclude organ injury. {Clinical observation|Contrast-enhanced CT if the child is stable}.",
"{Không có dịch tự do|Có dịch tự do sau chấn thương}. FAST bình thường không loại trừ tổn thương tạng. Đề nghị {theo dõi lâm sàng|chụp CLVT có thuốc nếu trẻ ổn định}."
]
]
},
{
"id":"spleen",
"exam":"ct-abdomen",
"name":[
"CT: splenic injury",
"CLVT: tổn thương lách"
],
"set":{
"spleen":[
"Spleen: laceration {depth} mm deep{| reaching the hilum}, subcapsular haematoma {thick} mm. {No active bleeding|Active bleeding}. Pancreas normal.",
"Lách: đường vỡ sâu {depth} mm{| đến rốn lách}, tụ máu dưới bao dày {thick} mm. {Không có|Có} thoát thuốc chủ động. Tụy bình thường."
],
"fluid":[
"Free fluid {around the spleen|in the pelvis}, {depth2} mm. No free air.",
"Dịch tự do {quanh lách|ở tiểu khung}, {depth2} mm. Không có khí tự do."
]
},
"drop":[],
"end":[
[
"Splenic injury, AAST grade {…|I|II|III|IV|V}, {without|with} active bleeding. Surgical consultation advised.",
"Tổn thương lách độ {…|I|II|III|IV|V} theo AAST, {không|có} chảy máu chủ động. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id":"liver",
"exam":"ct-abdomen",
"name":[
"CT: liver injury",
"CLVT: tổn thương gan"
],
"set":{
"liver":[
"Liver: laceration {depth} mm deep in segment {seg}{| reaching a hepatic vein}. {No active bleeding|Active bleeding}. Gallbladder normal.",
"Gan: đường vỡ sâu {depth} mm ở phân thùy {seg}{| đến tĩnh mạch gan}. {Không có|Có} thoát thuốc chủ động. Túi mật bình thường."
],
"fluid":[
"Free fluid {around the liver|in the pelvis}, {depth2} mm. No free air.",
"Dịch tự do {quanh gan|ở tiểu khung}, {depth2} mm. Không có khí tự do."
]
},
"drop":[],
"end":[
[
"Liver injury, AAST grade {…|I|II|III|IV|V}, {without|with} active bleeding. Surgical consultation advised.",
"Tổn thương gan độ {…|I|II|III|IV|V} theo AAST, {không|có} chảy máu chủ động. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id":"kidney",
"exam":"ct-abdomen",
"name":[
"CT: renal injury",
"CLVT: tổn thương thận"
],
"set":{
"kidneys":[
"{side} kidney: {contusion|laceration {depth} mm|laceration reaching the collecting system}, perirenal haematoma {thick} mm, {no urine leak|urine leak on the late phase}. The {opp} kidney is normal.",
"Thận {side}: {đụng dập|đường vỡ {depth} mm|đường vỡ thông hệ thống bài tiết}, tụ máu quanh thận dày {thick} mm, {không có|có} thoát nước tiểu ở thì muộn. Thận {opp} bình thường."
]
},
"drop":[],
"end":[
[
"{side} renal injury, AAST grade {…|I|II|III|IV|V}. Urological consultation advised.",
"Tổn thương thận {side} độ {…|I|II|III|IV|V} theo AAST. Đề nghị hội chẩn ngoại tiết niệu."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Bicycle handlebar, fall or road accident. Ask how it happened: a story that does not fit raises the question of abuse.",
"Tay lái xe đạp, ngã hoặc tai nạn giao thông. Hỏi kỹ cơ chế: lời kể không phù hợp phải nghĩ đến bạo hành."
]
},
{
"kind":"ddx",
"text":[
"Bowel or pancreatic injury, which shows late.",
"Tổn thương ruột hoặc tụy, thường biểu hiện muộn."
]
},
{
"kind":"trap",
"text":[
"Free fluid without a solid organ injury suggests a bowel or mesenteric lesion.",
"Dịch tự do mà không có tổn thương tạng đặc gợi ý tổn thương ruột hoặc mạc treo."
]
},
{
"kind":"next",
"text":[
"Stable children with solid organ injury are mostly treated without surgery, whatever the grade.",
"Trẻ ổn định có tổn thương tạng đặc phần lớn được điều trị không mổ, dù phân độ nào."
]
}
],
"see":[
"15185236"
]
},
{
"id":"hydronephrosis",
"region":"urinary",
"urgent":2,
"name":[
"Hydronephrosis and urinary tract dilation (UTD)",
"Thận ứ nước, giãn đường tiết niệu (UTD)"
],
"also":"giãn bể thận; hẹp khúc nối; UPJ; niệu quản to",
"fig":"hydronephrosis children ultrasound",
"variants":[
{
"id":"p1",
"exam":"us-urinary",
"name":[
"UTD P1, low risk",
"UTD P1, nguy cơ thấp"
],
"set":{
"right":[
"{side} kidney: length {len} mm, renal pelvis {ap} mm (anteroposterior), central calyces {dilated|not dilated}, peripheral calyces not dilated, normal parenchyma.",
"Thận {side}: dài {len} mm, đường kính trước sau bể thận {ap} mm, đài trung tâm {giãn|không giãn}, đài ngoại vi không giãn, nhu mô bình thường."
],
"left":[
"{opp} kidney: length {len2} mm, no dilation.",
"Thận {opp}: dài {len2} mm, không giãn."
]
},
"drop":[],
"end":[
[
"{side} urinary tract dilation, UTD P1. Follow-up ultrasound in 1 to 6 months.",
"Giãn đường tiết niệu {side}, UTD P1. Đề nghị siêu âm lại sau 1 đến 6 tháng."
]
]
},
{
"id":"p2",
"exam":"us-urinary",
"name":[
"UTD P2, intermediate risk",
"UTD P2, nguy cơ trung bình"
],
"set":{
"right":[
"{side} kidney: length {len} mm, renal pelvis {ap} mm, peripheral calyces dilated, parenchyma of normal thickness and echogenicity.",
"Thận {side}: dài {len} mm, đường kính trước sau bể thận {ap} mm, đài ngoại vi giãn, nhu mô dày và hồi âm bình thường."
],
"left":[
"{opp} kidney: length {len2} mm, no dilation.",
"Thận {opp}: dài {len2} mm, không giãn."
],
"ureters":[
"Ureter {not dilated|dilated, {d} mm}.",
"Niệu quản {không giãn|giãn, {d} mm}."
]
},
"drop":[],
"end":[
[
"{side} urinary tract dilation, UTD P2. Follow-up ultrasound in 1 to 3 months; further tests to be decided by the urologist.",
"Giãn đường tiết niệu {side}, UTD P2. Đề nghị siêu âm lại sau 1 đến 3 tháng; khảo sát thêm theo bác sĩ niệu nhi."
]
]
},
{
"id":"p3",
"exam":"us-urinary",
"name":[
"UTD P3, high risk",
"UTD P3, nguy cơ cao"
],
"set":{
"right":[
"{side} kidney: length {len} mm, renal pelvis {ap} mm, all calyces dilated, parenchyma {thinned to {thick} mm|echogenic|with cortical cysts}.",
"Thận {side}: dài {len} mm, đường kính trước sau bể thận {ap} mm, giãn toàn bộ đài thận, nhu mô {mỏng còn {thick} mm|tăng âm|có nang vỏ}."
],
"left":[
"{opp} kidney: length {len2} mm, no dilation.",
"Thận {opp}: dài {len2} mm, không giãn."
],
"ureters":[
"Ureter {not dilated|dilated, {d} mm}.",
"Niệu quản {không giãn|giãn, {d} mm}."
],
"bladder":[
"Bladder: wall {thick2} mm, {no ureterocele|ureterocele}.",
"Bàng quang: thành {thick2} mm, {không có|có} nang niệu quản."
]
},
"drop":[],
"end":[
[
"{side} urinary tract dilation, UTD P3. Early paediatric urology consultation advised.",
"Giãn đường tiết niệu {side}, UTD P3. Đề nghị khám niệu nhi sớm."
]
]
},
{
"id":"upj",
"exam":"us-urinary",
"name":[
"Ureteropelvic junction obstruction",
"Hẹp khúc nối bể thận niệu quản"
],
"set":{
"right":[
"{side} kidney: length {len} mm, large renal pelvis {ap} mm ending abruptly at the ureteropelvic junction, dilated calyces, parenchyma {thick} mm.",
"Thận {side}: dài {len} mm, bể thận giãn lớn {ap} mm, dừng đột ngột tại khúc nối, các đài giãn, nhu mô dày {thick} mm."
],
"left":[
"{opp} kidney: length {len2} mm, no dilation.",
"Thận {opp}: dài {len2} mm, không giãn."
],
"ureters":[
"Ureters not seen, not dilated.",
"Niệu quản hai bên không giãn."
]
},
"drop":[],
"end":[
[
"{side} hydronephrosis, probably from ureteropelvic junction obstruction. Diuretic renography and paediatric urology consultation advised.",
"Thận {side} ứ nước, nghĩ nhiều do hẹp khúc nối bể thận niệu quản. Đề nghị xạ hình thận lợi tiểu và khám niệu nhi."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Often known before birth. Later: infection, pain or a mass.",
"Thường được biết trước sinh. Về sau có thể nhiễm trùng, đau hoặc sờ thấy khối."
]
},
{
"kind":"epi",
"text":[
"Dilation is seen in 1 to 2% of fetuses.",
"Giãn đường tiết niệu gặp ở 1 đến 2% thai nhi."
],
"ref":"25435247",
"quote":"Urinary tract (UT) dilation is sonographically identified in 1-2% of fetuses"
},
{
"kind":"cut",
"text":[
"Over 48 hours of age: P1 pelvis 10 to under 15 mm or central calyces; P2 15 mm or more or peripheral calyces or ureter; P3 parenchyma or bladder abnormal.",
"Sau 48 giờ tuổi: P1 bể thận 10 đến dưới 15 mm hoặc giãn đài trung tâm; P2 từ 15 mm hoặc giãn đài ngoại vi hoặc niệu quản; P3 bất thường nhu mô hoặc bàng quang."
]
},
{
"kind":"ddx",
"text":[
"Multicystic dysplastic kidney, extrarenal pelvis, reflux, posterior urethral valve, megaureter.",
"Thận loạn sản đa nang, bể thận ngoài xoang, trào ngược, van niệu đạo sau, niệu quản to."
]
},
{
"kind":"trap",
"text":[
"In the first 48 hours the baby is dry and dilation is underestimated. Empty the bladder and measure again.",
"Trong 48 giờ đầu trẻ thiếu dịch nên mức giãn bị đánh giá thấp. Cho trẻ tiểu rồi đo lại."
]
},
{
"kind":"next",
"text":[
"Most are followed with imaging; some need repair because of falling function, infection or symptoms.",
"Phần lớn theo dõi bằng hình ảnh; một số cần mổ do giảm chức năng, nhiễm trùng hoặc có triệu chứng."
],
"ref":"37385700",
"quote":"Although most cases can be managed conservatively with follow-up and serial imaging, some patients need surgical repair"
}
],
"see":[]
},
{
"id":"uti",
"region":"urinary",
"urgent":2,
"name":[
"Urinary tract infection and pyelonephritis",
"Nhiễm trùng tiểu, viêm bể thận cấp"
],
"also":"sốt không rõ nguyên nhân; áp xe thận; viêm bàng quang",
"fig":"pyelonephritis children ultrasound",
"variants":[
{
"id":"pyelo",
"exam":"us-urinary",
"name":[
"Acute pyelonephritis",
"Viêm bể thận cấp"
],
"set":{
"right":[
"{side} kidney enlarged, {len} mm, {focal echogenic area with reduced flow at the {upper pole|middle part|lower pole}|loss of corticomedullary differentiation}, thickened pelvic wall.",
"Thận {side} to, dài {len} mm, {vùng tăng âm khu trú giảm tưới máu ở {cực trên|phần giữa|cực dưới}|mất phân biệt vỏ tủy}, thành bể thận dày."
],
"left":[
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
]
},
"drop":[],
"end":[
[
"Signs of acute pyelonephritis on the {side} side. No obstruction, no abscess.",
"Hình ảnh viêm bể thận cấp bên {side}. Không tắc nghẽn, chưa có áp xe."
]
]
},
{
"id":"abscess",
"exam":"us-urinary",
"name":[
"Renal abscess",
"Áp xe thận"
],
"set":{
"right":[
"{side} kidney, {len} mm: collection {size} mm at the {upper pole|middle part|lower pole}, thick wall, echogenic content, no flow inside.",
"Thận {side}, dài {len} mm: ổ tụ dịch {size} mm ở {cực trên|phần giữa|cực dưới}, thành dày, dịch hồi âm, bên trong không có dòng chảy."
],
"left":[
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
],
"other":[
"{No fluid around the kidneys|Fluid around the {side} kidney, {d} mm}. Adrenal glands without abnormality.",
"{Không có dịch quanh thận|Dịch quanh thận {side} dày {d} mm}. Tuyến thượng thận không thấy bất thường."
]
},
"drop":[],
"end":[
[
"Abscess of the {side} kidney {size} mm.",
"Áp xe thận {side} {size} mm."
]
]
},
{
"id":"cystitis",
"exam":"us-urinary",
"name":[
"Cystitis",
"Viêm bàng quang"
],
"set":{
"bladder":[
"Bladder wall {diffusely|locally} thickened, {thick} mm when full, echogenic debris in the urine.",
"Thành bàng quang dày {lan tỏa|khu trú}, {thick} mm khi căng, nước tiểu có cặn hồi âm."
]
},
"drop":[],
"end":[
[
"Signs of cystitis.",
"Hình ảnh viêm bàng quang."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Fever without a source in an infant; flank pain and urinary symptoms in an older child.",
"Sốt không rõ nguyên nhân ở trẻ nhỏ; đau hông lưng và triệu chứng đường tiểu ở trẻ lớn."
]
},
{
"kind":"ddx",
"text":[
"Nephroblastoma or lymphoma when an area does not heal, renal infarction.",
"U nguyên bào thận hoặc u lympho khi vùng tổn thương không lành, nhồi máu thận."
]
},
{
"kind":"trap",
"text":[
"A normal ultrasound does not exclude pyelonephritis.",
"Siêu âm bình thường không loại trừ viêm bể thận."
]
},
{
"kind":"next",
"text":[
"Urine culture and antibiotics. Ultrasound looks for an anomaly after a first febrile infection; guidelines differ on who needs it.",
"Cấy nước tiểu và kháng sinh. Siêu âm giúp tìm dị tật sau lần nhiễm trùng tiểu có sốt đầu tiên; các hướng dẫn chưa thống nhất về đối tượng."
],
"ref":"37252727",
"quote":"clinical practice guideline recommendations vary"
}
],
"see":[]
},
{
"id":"stones-kidney",
"region":"urinary",
"urgent":2,
"name":[
"Urinary stones",
"Sỏi hệ tiết niệu"
],
"also":"sỏi thận; sỏi niệu quản; tiểu máu; twinkling",
"fig":"urolithiasis children ultrasound",
"variants":[
{
"id":"stone",
"exam":"us-urinary",
"name":[
"Stone",
"Có sỏi"
],
"set":{
"right":[
"{side} kidney: length {len} mm, stone {d} mm in the {upper|middle|lower} calyx, shadow and twinkling artefact. Pelvis {ap} mm.",
"Thận {side}: dài {len} mm, sỏi {d} mm ở đài {trên|giữa|dưới}, có bóng lưng và ảnh giả lấp lánh. Bể thận {ap} mm."
],
"left":[
"{opp} kidney: length {len2} mm, no stone, no dilation.",
"Thận {opp}: dài {len2} mm, không sỏi, không giãn."
],
"ureters":[
"{side} ureter: {no stone seen|stone {d2} mm at the {upper|middle|lower} third, dilated above it}.",
"Niệu quản {side}: {không thấy sỏi|sỏi {d2} mm ở 1/3 {trên|giữa|dưới}, giãn phía trên}."
]
},
"drop":[],
"end":[
[
"{Stone of the {side} kidney|Stone of the {side} ureter}, {without|with} obstruction.",
"{Sỏi thận {side}|Sỏi niệu quản {side}}, {không|có} tắc nghẽn."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Colicky pain, blood in the urine, or vague abdominal pain in a small child.",
"Đau quặn, tiểu máu, hoặc đau bụng mơ hồ ở trẻ nhỏ."
]
},
{
"kind":"epi",
"text":[
"Stones in children have increased markedly over two decades.",
"Sỏi thận ở trẻ em tăng rõ trong hai thập kỷ qua."
],
"ref":"36833086",
"quote":"The prevalence of pediatric nephrolithiasis has increased dramatically in the past two decades"
},
{
"kind":"ddx",
"text":[
"Nephrocalcinosis, gas, vessel calcification, foreign body.",
"Vôi hóa nhu mô thận, hơi, vôi hóa mạch, dị vật."
]
},
{
"kind":"trap",
"text":[
"Small ureteric stones hide behind bowel gas: look behind the full bladder.",
"Sỏi niệu quản nhỏ bị hơi che khuất: hãy khảo sát sau bàng quang căng."
]
},
{
"kind":"next",
"text":[
"Metabolic work-up in every child with a stone. Obstruction with fever is an emergency.",
"Tìm nguyên nhân chuyển hóa ở mọi trẻ có sỏi. Tắc nghẽn kèm sốt là cấp cứu."
]
}
],
"see":[]
},
{
"id":"duplex",
"region":"urinary",
"urgent":1,
"name":[
"Duplex kidney and ureterocele",
"Thận đôi, nang niệu quản"
],
"also":"hệ thống đôi; nang trong bàng quang",
"fig":"duplex kidney ureterocele",
"variants":[
{
"id":"ureterocele",
"exam":"us-urinary",
"name":[
"Duplex with ureterocele",
"Thận đôi có nang niệu quản"
],
"set":{
"right":[
"{side} kidney: length {len} mm, two separate sinuses, upper pole {dilated {ap} mm, thin parenchyma|not dilated}, lower pole {dilated|not dilated}.",
"Thận {side}: dài {len} mm, hai xoang thận riêng, cực trên {giãn {ap} mm, nhu mô mỏng|không giãn}, cực dưới {giãn|không giãn}."
],
"left":[
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
],
"ureters":[
"Upper-pole ureter dilated, {d} mm.",
"Niệu quản cực trên giãn, {d} mm."
],
"bladder":[
"Thin-walled cyst {size} mm at the {side} ureteric opening.",
"Nang thành mỏng {size} mm tại lỗ niệu quản {side} trong bàng quang."
]
},
"drop":[],
"end":[
[
"{side} duplex kidney with an obstructed upper pole and a ureterocele. Paediatric urology consultation advised.",
"Thận đôi {side}, cực trên tắc nghẽn, có nang niệu quản. Đề nghị khám niệu nhi."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Often without symptoms, or febrile infection in a girl.",
"Thường không triệu chứng, hoặc nhiễm trùng tiểu có sốt ở bé gái."
]
},
{
"kind":"epi",
"text":[
"Duplex kidneys are found in 0.8% of people.",
"Thận đôi gặp ở 0,8% dân số."
],
"ref":"11746148",
"quote":"Duplex kidneys occur in 0.8% of the general population"
},
{
"kind":"trap",
"text":[
"An overfilled bladder flattens the ureterocele: repeat with little urine.",
"Bàng quang quá căng làm xẹp nang niệu quản: hãy khảo sát lại khi ít nước tiểu."
]
},
{
"kind":"next",
"text":[
"Surgery is mostly for symptoms.",
"Phẫu thuật chủ yếu khi có triệu chứng."
],
"ref":"11746148",
"quote":"Surgical management is usually required once symptoms occur."
}
],
"see":[]
},
{
"id":"mcdk",
"region":"urinary",
"urgent":1,
"name":[
"Multicystic dysplastic kidney",
"Thận loạn sản đa nang"
],
"also":"MCDK; thận đa nang; nang thận sơ sinh",
"fig":"multicystic dysplastic kidney",
"variants":[
{
"id":"typical",
"exam":"us-urinary",
"name":[
"Typical",
"Điển hình"
],
"set":{
"right":[
"{side} renal fossa: several cysts of different sizes, not communicating, largest {d} mm, no normal parenchyma, no renal pelvis.",
"Hố thận {side}: nhiều nang kích thước khác nhau, không thông nhau, lớn nhất {d} mm, không có nhu mô lành, không thấy bể thận."
],
"left":[
"{opp} kidney: length {len2} mm, {compensatory hypertrophy|normal size}, no dilation.",
"Thận {opp}: dài {len2} mm, {phì đại bù trừ|kích thước bình thường}, không giãn."
]
},
"drop":[],
"end":[
[
"{side} multicystic dysplastic kidney. Follow the {opp} kidney.",
"Thận {side} loạn sản đa nang. Theo dõi thận {opp}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Usually found before birth or as a mass in a newborn.",
"Thường phát hiện trước sinh hoặc do sờ thấy khối ở trẻ sơ sinh."
]
},
{
"kind":"ddx",
"text":[
"Hydronephrosis (the cysts communicate), cystic nephroblastoma, polycystic kidney disease (both sides).",
"Thận ứ nước (các khoang dịch thông nhau), u nguyên bào thận dạng nang, bệnh thận đa nang (hai bên)."
]
},
{
"kind":"trap",
"text":[
"The other kidney decides the outcome: look for dilation and reflux.",
"Thận còn lại quyết định tiên lượng: hãy tìm giãn và trào ngược."
]
},
{
"kind":"next",
"text":[
"Usually no surgery: it shrinks over the years. Follow-up ultrasound.",
"Thường không cần mổ: thận teo dần theo năm tháng. Siêu âm theo dõi."
]
}
],
"see":[
"33252759"
]
},
{
"id":"renal-tumour",
"region":"urinary",
"urgent":2,
"name":[
"Renal and adrenal tumour",
"U thận và u thượng thận"
],
"also":"Wilms; u nguyên bào thận; neuroblastoma; u nguyên bào thần kinh; khối bụng",
"fig":"wilms tumor neuroblastoma",
"variants":[
{
"id":"wilms",
"exam":"us-urinary",
"name":[
"Renal mass, probably Wilms",
"Khối thận, nghĩ nhiều u Wilms"
],
"set":{
"right":[
"{side} kidney: solid mass {size} mm at the {upper pole|middle part|lower pole}, claw sign of the remaining parenchyma, {homogeneous|with necrotic areas}.",
"Thận {side}: khối đặc {size} mm ở {cực trên|phần giữa|cực dưới}, dấu càng cua của nhu mô còn lại, {đồng nhất|có vùng hoại tử}."
],
"left":[
"{opp} kidney: length {len2} mm, no lesion.",
"Thận {opp}: dài {len2} mm, không thấy tổn thương."
],
"other":[
"Renal vein and inferior vena cava {free|contain thrombus}. {No|Enlarged} para-aortic nodes.",
"Tĩnh mạch thận và tĩnh mạch chủ dưới {thông|có huyết khối}. {Không có|Có} hạch cạnh động mạch chủ to."
]
},
"drop":[],
"end":[
[
"Solid mass of the {side} kidney {size} mm, Wilms tumour to be considered first. MRI or CT and urgent referral to a paediatric oncology centre advised.",
"Khối đặc thận {side} {size} mm, trước hết nghĩ đến u Wilms. Đề nghị CHT hoặc CLVT và chuyển khẩn trung tâm ung bướu nhi."
]
]
},
{
"id":"neuroblastoma",
"exam":"us-urinary",
"name":[
"Adrenal mass, probably neuroblastoma",
"Khối thượng thận, nghĩ nhiều u nguyên bào thần kinh"
],
"set":{
"right":[
"{side} kidney: length {len} mm, displaced downwards by a mass, no claw sign.",
"Thận {side}: dài {len} mm, bị khối đẩy xuống dưới, không có dấu càng cua."
],
"left":[
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
],
"other":[
"Mass {size} mm in the {side} adrenal region, heterogeneous, {with calcification|without calcification}, {encasing the aorta and its branches|not encasing the vessels}.",
"Khối {size} mm vùng thượng thận {side}, không đồng nhất, {có|không có} vôi hóa, {bao quanh động mạch chủ và các nhánh|không bao quanh mạch máu}."
]
},
"drop":[],
"end":[
[
"Mass of the {side} adrenal region {size} mm, neuroblastoma to be considered first. Urine catecholamines, MRI and urgent referral to a paediatric oncology centre advised.",
"Khối vùng thượng thận {side} {size} mm, trước hết nghĩ đến u nguyên bào thần kinh. Đề nghị catecholamine niệu, CHT và chuyển khẩn trung tâm ung bướu nhi."
]
]
},
{
"id":"haemorrhage",
"exam":"us-urinary",
"name":[
"Neonatal adrenal haemorrhage",
"Xuất huyết thượng thận sơ sinh"
],
"set":{
"other":[
"{side} adrenal gland: avascular lesion {size} mm, {echogenic|mixed|cystic}, no flow.",
"Tuyến thượng thận {side}: tổn thương vô mạch {size} mm, {tăng âm|hỗn hợp|dạng nang}, không có dòng chảy."
]
},
"drop":[],
"end":[
[
"Probable haemorrhage of the {side} adrenal gland. Repeat ultrasound in {1|2|4} weeks to confirm that it shrinks.",
"Nghĩ nhiều xuất huyết tuyến thượng thận {side}. Siêu âm lại sau {1|2|4} tuần để xác nhận tổn thương nhỏ dần."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Abdominal mass found by the parents while bathing the child. Bone pain or bruised eyelids suggest spread neuroblastoma.",
"Cha mẹ sờ thấy khối bụng khi tắm cho trẻ. Đau xương hoặc bầm mi mắt gợi ý u nguyên bào thần kinh di căn."
]
},
{
"kind":"epi",
"text":[
"Neuroblastoma is the most common solid cancer outside the brain in childhood.",
"U nguyên bào thần kinh là u ác tính đặc ngoài sọ hay gặp nhất ở trẻ em."
],
"ref":"36063183",
"quote":"Neuroblastoma is the most common extracranial solid malignancy of childhood."
},
{
"kind":"trap",
"text":[
"Press gently: a Wilms tumour can rupture.",
"Ấn đầu dò nhẹ tay: u Wilms có thể vỡ."
]
},
{
"kind":"next",
"text":[
"No biopsy before the case is discussed in a paediatric oncology centre.",
"Không sinh thiết khi chưa hội chẩn với trung tâm ung bướu nhi."
]
}
],
"see":[]
},
{
"id":"puv",
"region":"urinary",
"urgent":3,
"name":[
"Posterior urethral valve",
"Van niệu đạo sau"
],
"also":"bí tiểu bé trai; keyhole; lỗ khóa",
"fig":"posterior urethral valve",
"variants":[
{
"id":"typical",
"exam":"us-urinary",
"name":[
"Typical",
"Điển hình"
],
"set":{
"right":[
"Right kidney: length {len} mm, pelvis {ap} mm, parenchyma {normal|echogenic|thinned}.",
"Thận phải: dài {len} mm, bể thận {ap} mm, nhu mô {bình thường|tăng âm|mỏng}."
],
"left":[
"Left kidney: length {len2} mm, pelvis {ap2} mm, parenchyma {normal|echogenic|thinned}.",
"Thận trái: dài {len2} mm, bể thận {ap2} mm, nhu mô {bình thường|tăng âm|mỏng}."
],
"ureters":[
"Both ureters dilated, right {d} mm, left {d2} mm.",
"Hai niệu quản giãn, phải {d} mm, trái {d2} mm."
],
"bladder":[
"Bladder wall thickened, {thick} mm, trabeculated, dilated posterior urethra (keyhole sign).",
"Thành bàng quang dày {thick} mm, có hốc, niệu đạo sau giãn (dấu lỗ khóa)."
],
"other":[
"{No fluid around the kidneys|Fluid around the {side} kidney, urinoma suspected}.",
"{Không có dịch quanh thận|Dịch quanh thận {side}, nghi nang niệu}."
]
},
"drop":[],
"end":[
[
"Signs of posterior urethral valve with bilateral dilation. Urgent urology consultation, bladder drainage, then voiding cystourethrography.",
"Hình ảnh van niệu đạo sau, giãn đường tiết niệu hai bên. Đề nghị hội chẩn niệu nhi khẩn, dẫn lưu bàng quang, sau đó chụp bàng quang niệu đạo lúc tiểu."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"A boy with dilation on both sides before birth, a weak stream or infection.",
"Bé trai giãn đường tiết niệu hai bên trước sinh, tia tiểu yếu hoặc nhiễm trùng."
]
},
{
"kind":"epi",
"text":[
"An important cause of lasting kidney damage in children.",
"Nguyên nhân quan trọng gây tổn thương thận lâu dài ở trẻ em."
],
"ref":"21822988",
"quote":"Posterior urethral valve (PUV) is a significant cause of morbidity, mortality and ongoing renal damage in children."
},
{
"kind":"next",
"text":[
"Drain the bladder at once, treat infection and electrolytes, then ablate the valve.",
"Dẫn lưu bàng quang ngay, điều trị nhiễm trùng và điện giải, sau đó cắt van."
]
}
],
"see":[]
},
{
"id":"ivh",
"region":"neuro",
"urgent":3,
"name":[
"Germinal matrix and intraventricular haemorrhage",
"Xuất huyết mầm và xuất huyết não thất"
],
"also":"Papile; xuất huyết não sơ sinh non tháng",
"fig":"intraventricular hemorrhage preterm ultrasound",
"variants":[
{
"id":"g1",
"exam":"us-brain",
"name":[
"Grade I",
"Độ I"
],
"set":{
"germinal":[
"Echogenic focus {d} mm in the {side} caudothalamic groove, not entering the ventricle.",
"Ổ tăng âm {d} mm ở rãnh nhân đuôi đồi thị {side}, chưa vào não thất."
]
},
"drop":[],
"end":[
[
"{side} germinal matrix haemorrhage, grade I.",
"Xuất huyết chất mầm {side}, độ I."
]
]
},
{
"id":"g2",
"exam":"us-brain",
"name":[
"Grade II",
"Độ II"
],
"set":{
"germinal":[
"Echogenic clot in the {side} lateral ventricle, filling less than half of it.",
"Cục máu tăng âm trong não thất bên {side}, chiếm dưới một nửa não thất."
],
"ventricles":[
"Ventricles not dilated. Ventricular index {vi} mm.",
"Não thất không giãn. Chỉ số não thất {vi} mm."
]
},
"drop":[],
"end":[
[
"{side} intraventricular haemorrhage, grade II.",
"Xuất huyết não thất {side}, độ II."
]
]
},
{
"id":"g3",
"exam":"us-brain",
"name":[
"Grade III",
"Độ III"
],
"set":{
"germinal":[
"Clot filling more than half of the {side} lateral ventricle.",
"Cục máu chiếm trên một nửa não thất bên {side}."
],
"ventricles":[
"Acutely dilated ventricles, ventricular index {vi} mm, anterior horn width {ahw} mm.",
"Não thất giãn cấp, chỉ số não thất {vi} mm, bề rộng sừng trán {ahw} mm."
]
},
"drop":[],
"end":[
[
"{side} intraventricular haemorrhage with ventricular dilatation, grade III. Follow-up ultrasound advised.",
"Xuất huyết não thất {side} kèm giãn não thất, độ III. Đề nghị siêu âm theo dõi."
]
]
},
{
"id":"g4",
"exam":"us-brain",
"name":[
"Periventricular haemorrhagic infarction (grade IV)",
"Nhồi máu xuất huyết quanh não thất (độ IV)"
],
"set":{
"germinal":[
"Clot in the {side} lateral ventricle.",
"Cục máu trong não thất bên {side}."
],
"white":[
"Echogenic fan-shaped area {size} mm in the {side} {frontal|parietal} white matter.",
"Vùng tăng âm hình quạt {size} mm ở chất trắng {trán|đỉnh} {side}."
],
"ventricles":[
"Ventricular index {vi} mm.",
"Chỉ số não thất {vi} mm."
],
"midline":[
"Midline {not shifted|shifted by {d} mm}.",
"Đường giữa {không lệch|lệch {d} mm}."
],
"parenchyma":[
"Brain parenchyma outside the area described: normal echogenicity.",
"Nhu mô não ngoài vùng tổn thương: độ hồi âm bình thường."
]
},
"drop":[],
"end":[
[
"{side} intraventricular haemorrhage with periventricular haemorrhagic infarction (grade IV).",
"Xuất huyết não thất {side} kèm nhồi máu xuất huyết quanh não thất (độ IV)."
]
]
},
{
"id":"phh",
"exam":"us-brain",
"name":[
"Ventricular dilatation after haemorrhage",
"Giãn não thất sau xuất huyết"
],
"set":{
"germinal":[
"Clot being resorbed in the {side} lateral ventricle.",
"Cục máu đang tiêu trong não thất bên {side}."
],
"ventricles":[
"Ventricular index {vi} mm (previous {vi2} mm), anterior horn width {ahw} mm, third ventricle {d} mm.",
"Chỉ số não thất {vi} mm (lần trước {vi2} mm), bề rộng sừng trán {ahw} mm, não thất ba {d} mm."
],
"doppler":[
"Anterior cerebral artery: RI {ri}, {no change|rise} on gentle compression.",
"Động mạch não trước: RI {ri}, {không đổi|tăng} khi ép nhẹ thóp."
]
},
"drop":[],
"end":[
[
"Post-haemorrhagic ventricular dilatation, {stable|progressing}. Neurosurgical consultation advised when it progresses.",
"Giãn não thất sau xuất huyết, {ổn định|đang tiến triển}. Đề nghị hội chẩn ngoại thần kinh khi tiến triển."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Preterm baby, mostly under 32 weeks, in the first days of life. Often silent.",
"Trẻ non tháng, chủ yếu dưới 32 tuần, trong những ngày đầu. Thường không có triệu chứng."
]
},
{
"kind":"cut",
"text":[
"Follow the ventricular index on a chart for gestational age; 4 mm above the 97th centile is a common line for treatment.",
"Theo dõi chỉ số não thất trên biểu đồ theo tuổi thai; mức 4 mm trên bách phân vị 97 thường dùng để xét can thiệp."
]
},
{
"kind":"ddx",
"text":[
"Normal echogenic choroid plexus, which never lies in front of the foramen of Monro.",
"Đám rối mạch mạc bình thường tăng âm, không bao giờ nằm trước lỗ Monro."
]
},
{
"kind":"trap",
"text":[
"Look through the mastoid window for bleeding in the cerebellum.",
"Khảo sát thêm qua cửa sổ xương chũm để tìm xuất huyết tiểu não."
]
},
{
"kind":"next",
"text":[
"Repeat the scan at regular intervals and around term.",
"Siêu âm lại định kỳ và quanh thời điểm đủ tháng."
]
}
],
"see":[
"32218535"
]
},
{
"id":"pvl",
"region":"neuro",
"urgent":2,
"name":[
"White matter injury of the preterm baby",
"Tổn thương chất trắng ở trẻ non tháng"
],
"also":"PVL; nhuyễn hóa chất trắng quanh não thất",
"fig":"periventricular leukomalacia",
"variants":[
{
"id":"echogenic",
"exam":"us-brain",
"name":[
"Increased echogenicity",
"Tăng âm quanh não thất"
],
"set":{
"white":[
"Echogenicity of the periventricular white matter raised on {both sides|the {side} side}, {equal to|above} the choroid plexus, no cyst.",
"Chất trắng quanh não thất {hai bên|bên {side}} tăng âm, {bằng|hơn} đám rối mạch mạc, chưa có nang."
],
"parenchyma":[
"Cortex and basal ganglia: normal echogenicity.",
"Vỏ não và nhân nền: độ hồi âm bình thường."
]
},
"drop":[],
"end":[
[
"Periventricular echogenicity, white matter injury not excluded. Repeat ultrasound in {1|2|4} weeks.",
"Tăng âm quanh não thất, chưa loại trừ tổn thương chất trắng. Siêu âm lại sau {1|2|4} tuần."
]
]
},
{
"id":"cystic",
"exam":"us-brain",
"name":[
"Cystic",
"Giai đoạn tạo nang"
],
"set":{
"white":[
"Several cysts up to {d} mm in the {frontal|parietal|parieto-occipital} white matter on {both sides|the {side} side}.",
"Nhiều nang tới {d} mm ở chất trắng {trán|đỉnh|đỉnh chẩm} {hai bên|bên {side}}."
],
"parenchyma":[
"Cortex and basal ganglia: normal echogenicity.",
"Vỏ não và nhân nền: độ hồi âm bình thường."
],
"ventricles":[
"Lateral ventricles {not dilated|dilated}. Third and fourth ventricles not dilated.",
"Não thất bên {không giãn|giãn}. Não thất ba và não thất tư không giãn."
]
},
"drop":[],
"end":[
[
"Cystic periventricular leukomalacia. MRI and developmental follow-up advised.",
"Nhuyễn hóa chất trắng quanh não thất dạng nang. Đề nghị CHT và theo dõi phát triển."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Preterm baby after infection, low blood pressure or low carbon dioxide.",
"Trẻ non tháng sau nhiễm trùng, tụt huyết áp hoặc giảm CO2 máu."
]
},
{
"kind":"epi",
"text":[
"White matter injury is the most common cause of lasting neurological problems of preterm babies.",
"Tổn thương chất trắng là nguyên nhân hay gặp nhất của di chứng thần kinh lâu dài ở trẻ non tháng."
],
"ref":"28534077",
"quote":"the most common cause of chronic neurological morbidity from cerebral palsy"
},
{
"kind":"trap",
"text":[
"Echogenicity that fades within 7 days is often harmless. Cysts need 2 to 4 weeks to appear.",
"Tăng âm mất trong 7 ngày thường lành tính. Nang cần 2 đến 4 tuần mới xuất hiện."
]
},
{
"kind":"next",
"text":[
"Repeat ultrasound, MRI at term, early developmental support.",
"Siêu âm lại, CHT khi đủ tháng, hỗ trợ phát triển sớm."
]
}
],
"see":[]
},
{
"id":"dysraphism",
"region":"neuro",
"urgent":2,
"name":[
"Closed spinal dysraphism, low-lying cord",
"Dị tật ống sống kín, tủy bám thấp"
],
"also":"hõm cùng cụt; tethered cord; u mỡ tủy",
"fig":"tethered cord neonatal spine ultrasound",
"variants":[
{
"id":"tethered",
"exam":"us-spine",
"name":[
"Low conus or lipoma",
"Chóp tủy thấp hoặc u mỡ"
],
"set":{
"conus":[
"Conus medullaris ends at {level}, {lying against the back of the canal|in the middle of the canal}.",
"Chóp tủy kết thúc ngang mức {level}, {áp sát thành sau ống sống|nằm giữa ống sống}."
],
"cord":[
"Movement of the cord and nerve roots {reduced|absent}.",
"Di động của tủy và rễ thần kinh {giảm|mất}."
],
"filum":[
"Filum terminale {thick} mm, {normal|thickened, echogenic}.",
"Dây tận cùng dày {thick} mm, {bình thường|dày, tăng âm}."
],
"canal":[
"{No mass|Echogenic lipoma {size} mm continuous with the subcutaneous fat}.",
"{Không thấy khối|U mỡ tăng âm {size} mm liên tục với mỡ dưới da}."
]
},
"drop":[],
"end":[
[
"Low-lying cord, tethering suspected. MRI and paediatric neurosurgical consultation advised.",
"Chóp tủy thấp, nghi tủy bám thấp. Đề nghị CHT và khám ngoại thần kinh nhi."
]
]
},
{
"id":"dimple",
"exam":"us-spine",
"name":[
"Simple sacral dimple",
"Hõm cùng cụt đơn thuần"
],
"set":{
"conus":[
"Conus medullaris ends at {level}.",
"Chóp tủy kết thúc ngang mức {level}."
],
"skin":[
"Dimple {d} mm above the anus, blind, no tract to the spinal canal.",
"Hõm da cách hậu môn {d} mm, có đáy, không có đường rò vào ống sống."
]
},
"drop":[],
"end":[
[
"Simple sacral dimple, normal spinal canal.",
"Hõm cùng cụt đơn thuần, ống sống bình thường."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Dimple, hair, lipoma or haemangioma over the lower back; anorectal malformation.",
"Hõm da, túm lông, u mỡ hoặc u máu vùng thắt lưng cùng; dị tật hậu môn trực tràng."
]
},
{
"kind":"cut",
"text":[
"Conus normally at or above the L2 to L3 disc in a term baby.",
"Bình thường chóp tủy ngang hoặc trên đĩa đệm L2 L3 ở trẻ đủ tháng."
]
},
{
"kind":"trap",
"text":[
"Count the vertebrae twice, for example from the last rib and from the sacrum.",
"Đếm đốt sống hai lần, ví dụ từ xương sườn cuối và từ xương cùng."
]
},
{
"kind":"next",
"text":[
"Ultrasound first in the first months, then MRI when it is abnormal.",
"Siêu âm trước trong những tháng đầu, sau đó CHT khi bất thường."
],
"ref":"31270899",
"quote":"US should be considered as a first-line imaging for neonates suspected of spinal anomalies."
}
],
"see":[]
},
{
"id":"ddh",
"region":"msk",
"urgent":2,
"name":[
"Developmental dysplasia of the hip",
"Loạn sản phát triển khớp háng"
],
"also":"trật khớp háng bẩm sinh; Graf; DDH",
"fig":"developmental dysplasia hip ultrasound",
"variants":[
{
"id":"g2a",
"exam":"us-hip",
"name":[
"Graf IIa, immature",
"Graf IIa, chưa trưởng thành"
],
"set":{
"right":[
"{side} hip: bony roof adequate, rounded rim, alpha angle {a}° (50 to 59), beta angle {b}°, age under 3 months.",
"Khớp háng {side}: trần xương đủ, bờ tròn, góc alpha {a}° (50 đến 59), góc beta {b}°, tuổi dưới 3 tháng."
],
"left":[
"{opp} hip: alpha angle {a2}°, beta angle {b2}°, Graf type I.",
"Khớp háng {opp}: góc alpha {a2}°, góc beta {b2}°, Graf loại I."
]
},
"drop":[],
"end":[
[
"{side} hip Graf type IIa, immature. Repeat ultrasound at {6|8|12} weeks of age.",
"Khớp háng {side} Graf loại IIa, chưa trưởng thành. Siêu âm lại lúc {6|8|12} tuần tuổi."
]
]
},
{
"id":"g2b",
"exam":"us-hip",
"name":[
"Graf IIb, IIc or D",
"Graf IIb, IIc hoặc D"
],
"set":{
"right":[
"{side} hip: {adequate|poor} bony roof, rounded rim, alpha angle {a}°, beta angle {b}°, femoral head coverage {cov} %.",
"Khớp háng {side}: trần xương {thiếu nhẹ|thiếu nhiều}, bờ tròn, góc alpha {a}°, góc beta {b}°, độ che phủ chỏm {cov} %."
],
"left":[
"{opp} hip: alpha angle {a2}°, beta angle {b2}°, Graf type I.",
"Khớp háng {opp}: góc alpha {a2}°, góc beta {b2}°, Graf loại I."
],
"stress":[
"{Stable|Unstable} during the stress manoeuvre.",
"Khớp {vững|không vững} khi làm nghiệm pháp động."
]
},
"drop":[],
"end":[
[
"Dysplasia of the {side} hip, Graf type {IIb|IIc|D}. Paediatric orthopaedic consultation advised.",
"Loạn sản khớp háng {side}, Graf loại {IIb|IIc|D}. Đề nghị khám chỉnh hình nhi."
]
]
},
{
"id":"g34",
"exam":"us-hip",
"name":[
"Graf III or IV, dislocated",
"Graf III hoặc IV, trật khớp"
],
"set":{
"right":[
"{side} hip: flat bony roof, alpha angle {a}° (under 43), femoral head displaced, labrum pushed {upwards|downwards}.",
"Khớp háng {side}: trần xương dẹt, góc alpha {a}° (dưới 43), chỏm xương đùi ra ngoài ổ cối, sụn viền bị đẩy {lên trên|xuống dưới}."
],
"left":[
"{opp} hip: alpha angle {a2}°, beta angle {b2}°, Graf type I.",
"Khớp háng {opp}: góc alpha {a2}°, góc beta {b2}°, Graf loại I."
],
"stress":[
"Femoral head {reducible|not reducible}.",
"Chỏm xương đùi {nắn được|không nắn được}."
]
},
"drop":[],
"end":[
[
"Dislocated {side} hip, Graf type {III|IV}. Early paediatric orthopaedic consultation advised.",
"Trật khớp háng {side}, Graf loại {III|IV}. Đề nghị khám chỉnh hình nhi sớm."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Breech birth, family history, girl, positive Ortolani or Barlow test, limited abduction.",
"Ngôi mông, tiền sử gia đình, bé gái, nghiệm pháp Ortolani hoặc Barlow dương tính, dạng háng hạn chế."
]
},
{
"kind":"cut",
"text":[
"Alpha 60° or more is type I. From 3 months on, 50 to 59° is type IIb, no longer IIa.",
"Alpha từ 60° là loại I. Từ 3 tháng tuổi, 50 đến 59° là loại IIb, không còn là IIa."
]
},
{
"kind":"trap",
"text":[
"Measure only on a standard plane: straight iliac wing, lower limb of the ilium and labrum.",
"Chỉ đo trên mặt cắt chuẩn: cánh chậu thẳng, bờ dưới xương chậu và sụn viền."
]
},
{
"kind":"next",
"text":[
"Early treatment with an abduction harness works best. After 4 to 6 months use a radiograph.",
"Điều trị sớm bằng đai dạng háng cho kết quả tốt nhất. Sau 4 đến 6 tháng tuổi dùng X-quang."
]
}
],
"see":[
"37879719"
]
},
{
"id":"hip-effusion",
"region":"msk",
"urgent":3,
"name":[
"Painful hip: transient synovitis or septic arthritis",
"Đau khớp háng: viêm màng hoạt dịch thoáng qua hay viêm khớp nhiễm khuẩn"
],
"also":"đi khập khiễng; tràn dịch khớp háng; Kocher",
"fig":"hip effusion septic arthritis children",
"variants":[
{
"id":"simple",
"exam":"us-joint",
"name":[
"Small, clear effusion",
"Dịch trong, lượng ít"
],
"set":{
"joint":[
"{side} hip: effusion {thick} mm in the anterior recess, clear, {thick2} mm more than the other side.",
"Khớp háng {side}: dịch ngách trước dày {thick} mm, dịch trong, hơn bên đối diện {thick2} mm."
],
"synovium":[
"Synovium {not thickened|slightly thickened}, no increased flow.",
"Màng hoạt dịch {không dày|dày nhẹ}, không tăng tưới máu."
]
},
"drop":[],
"end":[
[
"Effusion of the {side} hip, transient synovitis possible. Ultrasound cannot exclude infection: correlate with fever, CRP and white cells.",
"Tràn dịch khớp háng {side}, có thể viêm màng hoạt dịch thoáng qua. Siêu âm không loại trừ được nhiễm khuẩn: đối chiếu sốt, CRP và bạch cầu."
]
]
},
{
"id":"septic",
"exam":"us-joint",
"name":[
"Suspicious for infection",
"Nghi nhiễm khuẩn"
],
"set":{
"joint":[
"{side} hip: effusion {thick} mm, echogenic, with floating particles.",
"Khớp háng {side}: dịch dày {thick} mm, dịch hồi âm, có cặn lơ lửng."
],
"synovium":[
"Synovium thickened, {thick2} mm, increased flow.",
"Màng hoạt dịch dày {thick2} mm, tăng tưới máu."
],
"soft":[
"Oedema of the surrounding muscles. {No subperiosteal collection|Subperiosteal collection {d} mm}.",
"Phù nề cơ quanh khớp. {Không có ổ tụ dịch dưới màng xương|Ổ tụ dịch dưới màng xương {d} mm}."
]
},
"drop":[],
"end":[
[
"Effusion of the {side} hip, septic arthritis suspected. Urgent aspiration and orthopaedic consultation advised.",
"Tràn dịch khớp háng {side}, nghi viêm khớp nhiễm khuẩn. Đề nghị chọc dịch khớp và hội chẩn chỉnh hình khẩn."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Limping child. High fever and refusal to stand suggest infection.",
"Trẻ đi khập khiễng. Sốt cao và không chịu đứng gợi ý nhiễm khuẩn."
]
},
{
"kind":"epi",
"text":[
"Septic arthritis in a child is a surgical emergency.",
"Viêm khớp nhiễm khuẩn ở trẻ em là cấp cứu ngoại khoa."
],
"ref":"39233979",
"quote":"Pediatric septic arthritis (SA), an intra-articular infection in children, is considered a surgical emergency."
},
{
"kind":"ddx",
"text":[
"Perthes disease, slipped epiphysis, osteomyelitis, pyomyositis, leukaemia.",
"Bệnh Perthes, trượt chỏm xương đùi, viêm xương tủy, viêm cơ mủ, bạch cầu cấp."
]
},
{
"kind":"trap",
"text":[
"Neither the amount nor the clarity of the fluid excludes infection.",
"Lượng dịch và độ trong của dịch đều không loại trừ được nhiễm khuẩn."
]
},
{
"kind":"next",
"text":[
"Joint aspiration is the reference test when infection is suspected.",
"Chọc dịch khớp là xét nghiệm chuẩn khi nghi nhiễm khuẩn."
],
"ref":"39233979",
"quote":"it should not replace arthrocentesis as the diagnostic gold standard"
}
],
"see":[]
},
{
"id":"neck-cyst",
"region":"neck",
"urgent":1,
"name":[
"Congenital neck cyst",
"Nang vùng cổ bẩm sinh"
],
"also":"nang ống giáp lưỡi; nang khe mang; nang bạch huyết",
"fig":"thyroglossal duct cyst branchial cleft",
"variants":[
{
"id":"thyroglossal",
"exam":"us-neck",
"name":[
"Thyroglossal duct cyst",
"Nang ống giáp lưỡi"
],
"set":{
"mass":[
"Cyst {size} mm in the midline at the level of the hyoid bone, {clear|echogenic} content, moving with the tongue, wall {thin|thick with flow}.",
"Nang {size} mm ở đường giữa ngang xương móng, dịch {trong|hồi âm}, di động theo lưỡi, thành {mỏng|dày, tăng tưới máu}."
],
"thyroid":[
"Thyroid gland present in its normal position.",
"Tuyến giáp có mặt, đúng vị trí."
]
},
"drop":[],
"end":[
[
"Thyroglossal duct cyst {size} mm{|, infected}. Normal thyroid gland present.",
"Nang ống giáp lưỡi {size} mm{|, bội nhiễm}. Tuyến giáp bình thường, đúng vị trí."
]
]
},
{
"id":"branchial",
"exam":"us-neck",
"name":[
"Branchial cleft cyst",
"Nang khe mang"
],
"set":{
"mass":[
"Cyst {size} mm at the {side} mandibular angle, in front of the sternocleidomastoid muscle and lateral to the carotid artery, {clear|echogenic} content.",
"Nang {size} mm ở góc hàm {side}, trước cơ ức đòn chũm và ngoài động mạch cảnh, dịch {trong|hồi âm}."
]
},
"drop":[],
"end":[
[
"Probable second branchial cleft cyst on the {side} side, {size} mm.",
"Nghĩ nhiều nang khe mang thứ hai bên {side}, {size} mm."
]
]
},
{
"id":"lymphatic",
"exam":"us-neck",
"name":[
"Lymphatic malformation",
"Dị dạng bạch mạch"
],
"set":{
"mass":[
"Mass {size} mm in the {side} {posterior|anterior} neck, many cysts with thin septa, {macrocystic|microcystic|mixed}, no flow except in the septa, extending to {level}.",
"Khối {size} mm vùng cổ {sau|trước} bên {side}, gồm nhiều nang có vách mỏng, thể {nang lớn|nang nhỏ|hỗn hợp}, chỉ vách có dòng chảy, lan đến {level}."
]
},
"drop":[],
"end":[
[
"Lymphatic malformation {size} mm, {macrocystic|microcystic|mixed}. MRI before treatment; interventional radiology consultation advised.",
"Dị dạng bạch mạch {size} mm, thể {nang lớn|nang nhỏ|hỗn hợp}. Đề nghị CHT trước điều trị và hội chẩn điện quang can thiệp."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"A soft lump, often noticed after a cold when it becomes infected or bleeds.",
"Khối mềm, thường được để ý sau viêm hô hấp khi nang bội nhiễm hoặc chảy máu."
]
},
{
"kind":"epi",
"text":[
"Branchial cleft anomalies are the second most common congenital lesions of the head and neck in children.",
"Bất thường khe mang là tổn thương bẩm sinh vùng đầu cổ hay gặp thứ hai ở trẻ em."
],
"ref":"30251021",
"quote":"Branchial cleft anomalies are the second most common head and neck congenital lesions in children."
},
{
"kind":"ddx",
"text":[
"Dermoid cyst, abscess, cystic node, ranula, thymic cyst.",
"Nang bì, áp xe, hạch hóa nang, nang nhái, nang tuyến ức."
]
},
{
"kind":"trap",
"text":[
"Always look for the thyroid gland before a midline cyst is removed: it may be the only thyroid tissue.",
"Luôn tìm tuyến giáp trước khi cắt nang đường giữa: đó có thể là mô giáp duy nhất."
]
},
{
"kind":"next",
"text":[
"Surgery for thyroglossal and branchial cysts. Sclerotherapy often replaces surgery for lymphatic malformations.",
"Phẫu thuật với nang giáp lưỡi và nang khe mang. Tiêm xơ thường thay được phẫu thuật ở dị dạng bạch mạch."
],
"ref":"27993327",
"quote":"play an important role in the treatment of these lesions, often obviating the need for surgical intervention"
}
],
"see":[]
},
{
"id":"neck-nodes",
"region":"neck",
"urgent":2,
"name":[
"Cervical lymph nodes",
"Hạch cổ"
],
"also":"viêm hạch; áp xe hạch; lao hạch; u lympho",
"fig":"cervical lymphadenitis children ultrasound",
"variants":[
{
"id":"reactive",
"exam":"us-neck",
"name":[
"Reactive",
"Hạch phản ứng"
],
"set":{
"nodes":[
"Several nodes on {both sides|the {side} side}, short axis up to {d} mm, oval, hilum preserved, central flow.",
"Nhiều hạch {hai bên|bên {side}}, trục ngắn lớn nhất {d} mm, hình bầu dục, còn rốn hạch, tưới máu trung tâm."
]
},
"drop":[],
"end":[
[
"Reactive cervical nodes.",
"Hạch cổ phản ứng."
]
]
},
{
"id":"abscess",
"exam":"us-neck",
"name":[
"Suppurative, abscess",
"Viêm mủ, áp xe"
],
"set":{
"nodes":[
"Node {size} mm at {level} on the {side} side, liquefied centre {size2} mm, increased flow around it, oedema of the skin and fat.",
"Hạch {size} mm tại {level} bên {side}, trung tâm hóa dịch {size2} mm, tăng tưới máu xung quanh, phù nề da và mỡ."
],
"vessels":[
"Internal jugular vein {patent|compressed|with thrombus}.",
"Tĩnh mạch cảnh trong {thông|bị chèn ép|có huyết khối}."
]
},
"drop":[],
"end":[
[
"Suppurative lymphadenitis on the {side} side with abscess {size2} mm. Surgical consultation advised.",
"Viêm hạch mủ bên {side}, có ổ áp xe {size2} mm. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id":"suspicious",
"exam":"us-neck",
"name":[
"Suspicious",
"Nghi ngờ"
],
"set":{
"nodes":[
"Nodes up to {size} mm at {level}, round, hilum lost, {hypoechoic|necrotic|with calcification}, {peripheral|mixed} flow, {matted|separate}.",
"Hạch tới {size} mm tại {level}, hình tròn, mất rốn hạch, {giảm âm|hoại tử|có vôi hóa}, tưới máu {ngoại vi|hỗn hợp}, {dính chùm|rời nhau}."
]
},
"drop":[],
"end":[
[
"Suspicious cervical nodes: {lymphoma|tuberculosis or other mycobacteria} to be considered. Chest radiograph and biopsy to be discussed.",
"Hạch cổ nghi ngờ: cần nghĩ đến {u lympho|lao hoặc mycobacteria khác}. Đề nghị X-quang ngực và cân nhắc sinh thiết."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Most children have palpable nodes. Worry about nodes above the clavicle, weight loss, night sweats or growth over weeks.",
"Phần lớn trẻ em sờ được hạch cổ. Cần lo ngại khi hạch thượng đòn, sụt cân, đổ mồ hôi đêm hoặc to dần trong nhiều tuần."
]
},
{
"kind":"epi",
"text":[
"Up to 90% of children aged 4 to 8 years have enlarged cervical nodes.",
"Tới 90% trẻ 4 đến 8 tuổi có hạch cổ to."
],
"ref":"30171054",
"quote":"Cervical lymphadenopathy affects as many as 90% of children aged 4 to 8 years."
},
{
"kind":"ddx",
"text":[
"Kawasaki disease, cat-scratch disease, infectious mononucleosis, metastasis.",
"Bệnh Kawasaki, bệnh mèo cào, tăng bạch cầu đơn nhân nhiễm khuẩn, di căn."
]
},
{
"kind":"trap",
"text":[
"Steroids before biopsy can hide a lymphoma.",
"Dùng corticoid trước sinh thiết có thể che lấp u lympho."
]
},
{
"kind":"next",
"text":[
"Reactive nodes: watch. Abscess: antibiotics and drainage. Suspicious nodes: biopsy.",
"Hạch phản ứng: theo dõi. Áp xe: kháng sinh và dẫn lưu. Hạch nghi ngờ: sinh thiết."
]
}
],
"see":[]
},
{
"id":"torticollis",
"region":"neck",
"urgent":1,
"name":[
"Fibromatosis colli",
"Xơ hóa cơ ức đòn chũm"
],
"also":"vẹo cổ bẩm sinh; torticollis",
"fig":"fibromatosis colli",
"variants":[
{
"id":"typical",
"exam":"us-neck",
"name":[
"Typical",
"Điển hình"
],
"set":{
"muscle":[
"The {side} sternocleidomastoid muscle shows a spindle-shaped thickening {size} mm, {echogenic|heterogeneous}, inside the muscle and moving with it. The {opp} muscle is normal.",
"Cơ ức đòn chũm {side} dày hình thoi {size} mm, {tăng âm|không đồng nhất}, nằm trong cơ và di động cùng cơ. Cơ bên {opp} bình thường."
]
},
"drop":[],
"end":[
[
"Fibromatosis colli on the {side} side. Physiotherapy; no further imaging needed.",
"Xơ hóa cơ ức đòn chũm bên {side}. Tập vật lý trị liệu; không cần chụp thêm."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Firm lump in the neck at 2 to 8 weeks of age, head tilted to the same side.",
"Khối chắc ở cổ lúc 2 đến 8 tuần tuổi, đầu nghiêng về cùng bên."
]
},
{
"kind":"epi",
"text":[
"Congenital torticollis is the third most common orthopaedic diagnosis in childhood.",
"Vẹo cổ bẩm sinh là chẩn đoán chỉnh hình hay gặp thứ ba ở trẻ em."
],
"ref":"16470158",
"quote":"which is the third most common pediatric orthopaedic diagnosis in childhood"
},
{
"kind":"ddx",
"text":[
"Neuroblastoma or sarcoma: a mass outside the muscle.",
"U nguyên bào thần kinh hoặc sarcom: khối nằm ngoài cơ."
]
},
{
"kind":"next",
"text":[
"Early stretching exercises. Check the hips for dysplasia.",
"Tập kéo giãn sớm. Kiểm tra loạn sản khớp háng kèm theo."
]
}
],
"see":[]
},
{
"id":"thyroid",
"region":"neck",
"urgent":1,
"name":[
"Thyroid nodule and thyroiditis",
"Nhân giáp, viêm tuyến giáp"
],
"also":"TI-RADS; Hashimoto; bướu giáp",
"fig":"thyroid nodule children ultrasound",
"variants":[
{
"id":"nodule",
"exam":"us-neck",
"name":[
"Nodule",
"Nhân giáp"
],
"set":{
"thyroid":[
"Nodule {size} mm in the {side} lobe, {solid|cystic|mixed}, {isoechoic|hypoechoic|markedly hypoechoic}, {smooth|irregular} margin, {wider than tall|taller than wide}, {no echogenic foci|microcalcifications}.",
"Nhân {size} mm ở thùy {side}, {đặc|nang|hỗn hợp}, {đồng âm|giảm âm|giảm âm nhiều}, bờ {đều|không đều}, trục {ngang|đứng}, {không có vôi hóa|có vi vôi hóa}."
],
"nodes":[
"{No suspicious node|Suspicious node {d} mm at {level}}.",
"{Không có hạch nghi ngờ|Có hạch nghi ngờ {d} mm tại {level}}."
]
},
"drop":[],
"end":[
[
"Nodule of the {side} thyroid lobe {size} mm, ACR TI-RADS {…|1|2|3|4|5}. Paediatric endocrinology consultation advised.",
"Nhân giáp thùy {side} {size} mm, ACR TI-RADS {…|1|2|3|4|5}. Đề nghị khám nội tiết nhi."
]
]
},
{
"id":"thyroiditis",
"exam":"us-neck",
"name":[
"Thyroiditis",
"Viêm tuyến giáp"
],
"set":{
"thyroid":[
"Thyroid {enlarged|of normal size}, volume {vol} ml, heterogeneous and hypoechoic with fine septa, {increased|normal} flow, no nodule.",
"Tuyến giáp {to|không to}, thể tích {vol} ml, giảm âm không đồng nhất, có vách mảnh, tưới máu {tăng|bình thường}, không có nhân."
]
},
"drop":[],
"end":[
[
"Signs of autoimmune thyroiditis. Thyroid function and antibodies advised.",
"Hình ảnh viêm tuyến giáp tự miễn. Đề nghị xét nghiệm chức năng giáp và kháng thể."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Nodules are rarer in children than in adults, but more often malignant.",
"Nhân giáp ở trẻ ít gặp hơn người lớn nhưng tỷ lệ ác tính cao hơn."
]
},
{
"kind":"trap",
"text":[
"Adult size limits for biopsy do not fit a small gland. Diffuse microcalcification can be a diffuse papillary cancer.",
"Ngưỡng kích thước sinh thiết của người lớn không phù hợp với tuyến nhỏ. Vi vôi hóa lan tỏa có thể là ung thư nhú thể lan tỏa."
]
},
{
"kind":"next",
"text":[
"Follow paediatric guidelines, not adult ones.",
"Theo hướng dẫn dành cho trẻ em, không dùng hướng dẫn người lớn."
],
"ref":"36228315",
"quote":"emphasize the need for specific recommendations for the pediatric population"
}
],
"see":[]
},
{
"id":"soft-tissue",
"region":"msk",
"urgent":1,
"name":[
"Superficial lump: haemangioma, malformation, abscess",
"Khối phần mềm nông: u máu, dị dạng mạch, áp xe"
],
"also":"u máu trẻ nhỏ; viêm mô tế bào; pilomatricoma",
"fig":"infantile hemangioma ultrasound",
"variants":[
{
"id":"haemangioma",
"exam":"us-soft",
"name":[
"Infantile haemangioma",
"U máu trẻ nhỏ"
],
"set":{
"mass":[
"Solid mass {size} mm in the {skin|subcutaneous fat} at {level}, {hypoechoic|heterogeneous}, clear border.",
"Khối đặc {size} mm ở {da|mỡ dưới da} vùng {level}, {giảm âm|không đồng nhất}, bờ rõ."
],
"flow":[
"Dense vessels, over 5 per cm², arterial flow with low resistance, no arteriovenous shunt.",
"Mạch máu dày đặc, trên 5 mạch trên 1 cm², dòng động mạch kháng lực thấp, không có thông động tĩnh mạch."
],
"skin":[
"Skin over the lesion: {normal|thickened, with vessels}.",
"Da trên tổn thương: {bình thường|dày, có mạch máu}."
]
},
"drop":[],
"end":[
[
"Infantile haemangioma {size} mm at {level}, {growing|involuting} phase.",
"U máu trẻ nhỏ {size} mm vùng {level}, giai đoạn {tăng sinh|thoái triển}."
]
]
},
{
"id":"venous",
"exam":"us-soft",
"name":[
"Venous malformation",
"Dị dạng tĩnh mạch"
],
"set":{
"mass":[
"Compressible lesion {size} mm at {level}, with venous channels{| and phleboliths}.",
"Tổn thương đè xẹp {size} mm vùng {level}, có các khoang tĩnh mạch{| và sỏi tĩnh mạch}."
],
"flow":[
"Slow venous flow or no flow, filling on compression.",
"Dòng tĩnh mạch chậm hoặc không thấy dòng chảy, đầy lên khi ép."
],
"skin":[
"Skin over the lesion: {normal|thickened, with vessels}.",
"Da trên tổn thương: {bình thường|dày, có mạch máu}."
]
},
"drop":[],
"end":[
[
"Probable venous malformation {size} mm. MRI for its extent; interventional radiology consultation advised.",
"Nghĩ nhiều dị dạng tĩnh mạch {size} mm. Đề nghị CHT đánh giá lan rộng và hội chẩn điện quang can thiệp."
]
]
},
{
"id":"abscess",
"exam":"us-soft",
"name":[
"Cellulitis and abscess",
"Viêm mô tế bào, áp xe"
],
"set":{
"skin":[
"Skin and subcutaneous fat at {level} thickened and echogenic, with a cobblestone pattern.",
"Da và mỡ dưới da vùng {level} dày, tăng âm, hình ảnh lát đá."
],
"mass":[
"{No collection|Collection {size} mm, {depth} mm below the skin, echogenic content moving on compression}.",
"{Không có ổ tụ dịch|Ổ tụ dịch {size} mm, cách da {depth} mm, dịch hồi âm di động khi ép}."
],
"flow":[
"Increased flow around it.",
"Tăng tưới máu xung quanh."
]
},
"drop":[],
"end":[
[
"{Cellulitis, no abscess|Abscess {size} mm} at {level}.",
"{Viêm mô tế bào, chưa có áp xe|Áp xe {size} mm} vùng {level}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Ask when it appeared: a haemangioma grows after birth, a malformation is there at birth and grows with the child.",
"Hỏi thời điểm xuất hiện: u máu lớn lên sau sinh, dị dạng có từ khi sinh và lớn theo trẻ."
]
},
{
"kind":"epi",
"text":[
"Infantile haemangioma occurs in up to 5% of infants and is the most common benign tumour of infancy.",
"U máu trẻ nhỏ gặp ở tới 5% trẻ và là u lành hay gặp nhất ở trẻ nhỏ."
],
"ref":"30584062",
"quote":"Infantile hemangiomas (IHs) occur in as many as 5% of infants, making them the most common benign tumor of infancy."
},
{
"kind":"ddx",
"text":[
"Rhabdomyosarcoma, infantile fibrosarcoma, lipoblastoma, pilomatricoma.",
"Sarcom cơ vân, sarcom xơ trẻ nhỏ, u nguyên bào mỡ, u nang lông vôi hóa."
]
},
{
"kind":"trap",
"text":[
"A solid mass that does not fit any pattern needs MRI and biopsy, not follow-up.",
"Khối đặc không khớp với mẫu hình nào cần CHT và sinh thiết, không nên chỉ theo dõi."
]
},
{
"kind":"next",
"text":[
"Most haemangiomas need no treatment. Refer early when the eye, airway, lip or a large area is involved.",
"Phần lớn u máu không cần điều trị. Chuyển khám sớm khi ở mắt, đường thở, môi hoặc diện rộng."
],
"ref":"30584062",
"quote":"Most IHs are small, innocuous, self-resolving, and require no treatment."
}
],
"see":[]
},
{
"id":"effusion-us",
"region":"chest",
"urgent":2,
"name":[
"Pleural effusion and empyema",
"Tràn dịch màng phổi, mủ màng phổi"
],
"also":"TDMP; viêm phổi biến chứng",
"fig":"pleural effusion empyema children ultrasound",
"variants":[
{
"id":"simple",
"exam":"us-chest",
"name":[
"Simple",
"Đơn thuần"
],
"set":{
"pleura":[
"{side} pleural effusion, {depth} mm at its deepest, clear, no septum.",
"Tràn dịch màng phổi {side}, chỗ dày nhất {depth} mm, dịch trong, không vách."
],
"lung":[
"Consolidation of the {side} {upper|middle|lower} lobe with air bronchograms, normal flow.",
"Đông đặc thùy {trên|giữa|dưới} phổi {side}, có đường khí phế quản, tưới máu bình thường."
]
},
"drop":[],
"end":[
[
"Simple {side} pleural effusion {depth} mm with pneumonia.",
"Tràn dịch màng phổi {side} đơn thuần {depth} mm, kèm viêm phổi."
]
]
},
{
"id":"complex",
"exam":"us-chest",
"name":[
"Complex, empyema",
"Phức tạp, nghi mủ màng phổi"
],
"set":{
"pleura":[
"{side} pleural effusion, {depth} mm, echogenic, with {thin|thick} septa, pleura {thick} mm.",
"Tràn dịch màng phổi {side}, dày {depth} mm, dịch hồi âm, có vách {mỏng|dày}, màng phổi dày {thick} mm."
],
"lung":[
"Consolidation of the {side} {upper|middle|lower} lobe{|, with areas without flow suggesting necrosis}.",
"Đông đặc thùy {trên|giữa|dưới} phổi {side}{|, có vùng mất tưới máu gợi ý hoại tử}."
],
"diaphragm":[
"Reduced movement of the {side} hemidiaphragm.",
"Vòm hoành {side} giảm di động."
]
},
"drop":[],
"end":[
[
"Complex {side} pleural effusion {depth} mm, empyema suspected. Drainage to be discussed.",
"Tràn dịch màng phổi {side} phức tạp {depth} mm, nghi mủ màng phổi. Đề nghị hội chẩn dẫn lưu."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Pneumonia with fever that lasts beyond 48 to 72 hours of antibiotics.",
"Viêm phổi còn sốt sau 48 đến 72 giờ dùng kháng sinh."
]
},
{
"kind":"epi",
"text":[
"Pneumonia is the most common cause of empyema in children.",
"Viêm phổi là nguyên nhân hay gặp nhất của mủ màng phổi ở trẻ em."
],
"ref":"38584781",
"quote":"The most common cause of empyema in children is parapneumonic effusion."
},
{
"kind":"ddx",
"text":[
"Haemothorax, chylothorax, tumour, heart failure.",
"Tràn máu, tràn dưỡng chấp, u, suy tim."
]
},
{
"kind":"trap",
"text":[
"CT may not show septa: ultrasound shows them better.",
"CLVT có thể không thấy vách: siêu âm thấy rõ hơn."
]
},
{
"kind":"next",
"text":[
"Antibiotics; drainage with or without fibrinolytics, or thoracoscopy, when the effusion is large or complex.",
"Kháng sinh; dẫn lưu có hoặc không kèm tiêu sợi huyết, hoặc nội soi lồng ngực, khi dịch nhiều hoặc phức tạp."
]
}
],
"see":[]
},
{
"id":"pneumonia",
"region":"chest",
"urgent":2,
"name":[
"Pneumonia",
"Viêm phổi"
],
"also":"đông đặc thùy; viêm phế quản phổi; viêm phổi tròn; viêm phổi hoại tử; áp xe phổi",
"fig":"pneumonia children chest radiograph",
"variants":[
{
"id":"lobar",
"exam":"xr-chest",
"name":[
"Lobar consolidation",
"Đông đặc thùy"
],
"set":{
"lungs":[
"Consolidation of the {right upper|right middle|right lower|left upper|left lower} lobe with air bronchograms, no volume loss.",
"Đám mờ đông đặc thùy {trên phải|giữa phải|dưới phải|trên trái|dưới trái}, có đường khí phế quản, không giảm thể tích."
]
},
"drop":[],
"end":[
[
"Pneumonia of the {right upper|right middle|right lower|left upper|left lower} lobe, no effusion.",
"Viêm phổi thùy {trên phải|giữa phải|dưới phải|trên trái|dưới trái}, không tràn dịch."
]
]
},
{
"id":"broncho",
"exam":"xr-chest",
"name":[
"Bronchopneumonia",
"Viêm phế quản phổi"
],
"set":{
"lungs":[
"Patchy opacities in {both lungs|the right lung|the left lung}, mainly {around the hila|in the lower zones}, bronchial wall thickening.",
"Các đám mờ rải rác ở {hai phổi|phổi phải|phổi trái}, chủ yếu {quanh rốn phổi|vùng đáy}, dày thành phế quản."
]
},
"drop":[],
"end":[
[
"Bronchopneumonia.",
"Viêm phế quản phổi."
]
]
},
{
"id":"round",
"exam":"xr-chest",
"name":[
"Round pneumonia",
"Viêm phổi dạng tròn"
],
"set":{
"lungs":[
"Round opacity {d} mm in the {right|left} {upper|middle|lower} zone, clear border, no calcification, no rib lesion.",
"Đám mờ tròn {d} mm ở vùng {trên|giữa|dưới} phổi {phải|trái}, bờ rõ, không vôi hóa, xương sườn không tổn thương."
]
},
"drop":[],
"end":[
[
"Round opacity, round pneumonia most likely. Repeat radiograph after treatment, in {2|4|6} weeks.",
"Đám mờ dạng tròn, nghĩ nhiều viêm phổi dạng tròn. Đề nghị chụp lại sau điều trị {2|4|6} tuần."
]
]
},
{
"id":"complicated",
"exam":"xr-chest",
"name":[
"Complicated: necrosis, abscess, effusion",
"Có biến chứng: hoại tử, áp xe, tràn dịch"
],
"set":{
"lungs":[
"Consolidation of the {right|left} {upper|middle|lower} zone with {small lucencies|a cavity {d} mm with an air-fluid level}.",
"Đông đặc vùng {trên|giữa|dưới} phổi {phải|trái}, bên trong có {các ổ sáng nhỏ|hang {d} mm có mức nước hơi}."
],
"pleura":[
"{side} pleural effusion, {small|moderate|large}. No pneumothorax.",
"Tràn dịch màng phổi {side} lượng {ít|trung bình|nhiều}. Không tràn khí."
]
},
"drop":[],
"end":[
[
"Pneumonia with {necrosis|an abscess|a pleural effusion}. Chest ultrasound advised; contrast-enhanced CT if it does not settle the question.",
"Viêm phổi biến chứng {hoại tử|áp xe|tràn dịch màng phổi}. Đề nghị siêu âm ngực; CLVT có thuốc nếu còn chưa rõ."
]
]
},
{
"id":"ct",
"exam":"ct-chest",
"name":[
"Complicated, on CT",
"Biến chứng, trên CLVT"
],
"set":{
"lungs":[
"Consolidation of the {right|left} {upper|middle|lower} lobe with {areas that do not enhance|thin-walled cavities without an enhancing border|a cavity {size} mm with a thick enhancing wall}.",
"Đông đặc thùy {trên|giữa|dưới} phổi {phải|trái}, có {vùng không ngấm thuốc|các hang thành mỏng, bờ không ngấm thuốc|hang {size} mm thành dày ngấm thuốc}."
],
"pleura":[
"{side} pleural effusion {depth} mm, {free|loculated}, pleura {normal|thickened and enhancing}. {No pneumothorax|Air in the pleural space, fistula suspected}.",
"Tràn dịch màng phổi {side} {depth} mm, {tự do|khu trú}, màng phổi {bình thường|dày, ngấm thuốc}. {Không tràn khí|Có khí màng phổi, nghi rò phế quản màng phổi}."
],
"technique":[
"{After contrast|Without contrast}, paediatric low-dose protocol.",
"Chụp {sau tiêm thuốc cản quang|không tiêm thuốc}, quy trình liều thấp cho trẻ em."
]
},
"drop":[],
"end":[
[
"{Necrotising pneumonia|Lung abscess {size} mm|Empyema}.",
"{Viêm phổi hoại tử|Áp xe phổi {size} mm|Mủ màng phổi}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Fever, cough, fast breathing. Lower-lobe pneumonia can present as abdominal pain.",
"Sốt, ho, thở nhanh. Viêm phổi thùy dưới có thể biểu hiện bằng đau bụng."
]
},
{
"kind":"epi",
"text":[
"The most common infection and the leading cause of death in children worldwide.",
"Nhiễm trùng hay gặp nhất và là nguyên nhân tử vong hàng đầu ở trẻ em trên thế giới."
],
"ref":"38255434",
"quote":"The most common acute infection and leading cause of death in children worldwide is pneumonia."
},
{
"kind":"ddx",
"text":[
"Atelectasis, thymus (sail sign), aspiration, tuberculosis, congenital malformation when it keeps coming back at the same place.",
"Xẹp phổi, tuyến ức (dấu cánh buồm), hít sặc, lao, dị tật bẩm sinh khi tái phát cùng vị trí."
]
},
{
"kind":"trap",
"text":[
"Look behind the heart and below the diaphragm.",
"Hãy xem kỹ vùng sau tim và dưới vòm hoành."
]
},
{
"kind":"next",
"text":[
"A mild case treated at home needs no routine film. Image when the child does not improve or needs admission.",
"Trẻ nhẹ điều trị tại nhà không cần chụp thường quy. Chụp khi trẻ không đỡ hoặc cần nhập viện."
],
"ref":"38255434",
"quote":"Imaging is usually reserved for children who do not respond to treatment, need hospitalisation, or have hospital-acquired pneumonia."
}
],
"see":[]
},
{
"id":"bronchiolitis",
"region":"chest",
"urgent":1,
"name":[
"Bronchiolitis and viral infection",
"Viêm tiểu phế quản, nhiễm virus hô hấp"
],
"also":"RSV; ứ khí; khò khè",
"fig":"bronchiolitis radiograph",
"variants":[
{
"id":"typical",
"exam":"xr-chest",
"name":[
"Typical",
"Điển hình"
],
"set":{
"lungs":[
"Hyperinflated lungs, perihilar bronchial wall thickening, {no consolidation|small areas of atelectasis in the {right upper|right middle|left lower} lobe}.",
"Hai phổi ứ khí, dày thành phế quản quanh rốn phổi, {không có đông đặc|có xẹp phổi nhỏ ở thùy {trên phải|giữa phải|dưới trái}}."
],
"diaphragm":[
"Flattened diaphragm.",
"Vòm hoành dẹt."
]
},
"drop":[],
"end":[
[
"Hyperinflation and bronchial wall thickening, in keeping with bronchiolitis or a viral infection.",
"Ứ khí và dày thành phế quản, phù hợp viêm tiểu phế quản hoặc nhiễm virus hô hấp."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Infant under 2 years with a cold, wheeze and fast breathing.",
"Trẻ dưới 2 tuổi sổ mũi, khò khè, thở nhanh."
]
},
{
"kind":"ddx",
"text":[
"Asthma, foreign body when one side is hyperinflated, heart failure.",
"Hen, dị vật khi ứ khí một bên, suy tim."
]
},
{
"kind":"trap",
"text":[
"A small area of atelectasis is easily called pneumonia and leads to unnecessary antibiotics.",
"Xẹp phổi nhỏ dễ bị gọi là viêm phổi và dẫn đến dùng kháng sinh không cần thiết."
]
},
{
"kind":"next",
"text":[
"Diagnosis is clinical and care is supportive. Keep the film for severe or unusual cases.",
"Chẩn đoán dựa vào lâm sàng, điều trị hỗ trợ. Chỉ chụp khi nặng hoặc không điển hình."
]
}
],
"see":[
"40685806"
]
},
{
"id":"foreign-body",
"region":"chest",
"urgent":3,
"name":[
"Inhaled foreign body",
"Dị vật đường thở"
],
"also":"hạt đậu phộng; khí phế thũng một bên; bẫy khí",
"fig":"foreign body aspiration children",
"variants":[
{
"id":"trapping",
"exam":"xr-chest",
"name":[
"Air trapping",
"Bẫy khí một bên"
],
"set":{
"lungs":[
"The {side} lung is hyperinflated and more lucent, vessels narrowed, more marked on expiration or with the child lying on that side.",
"Phổi {side} ứ khí, tăng sáng, mạch máu thưa, rõ hơn ở thì thở ra hoặc khi nằm nghiêng bên đó."
],
"heart":[
"Mediastinum shifted to the {opp} side on expiration.",
"Trung thất lệch sang bên {opp} khi thở ra."
],
"diaphragm":[
"The {side} hemidiaphragm is {at normal height|pushed down and flat}.",
"Vòm hoành {side} {ở vị trí bình thường|bị đẩy thấp, dẹt}."
]
},
"drop":[],
"end":[
[
"Air trapping of the {side} lung, foreign body in the {side} main bronchus suspected. Bronchoscopy advised.",
"Bẫy khí phổi {side}, nghi dị vật phế quản gốc {side}. Đề nghị nội soi phế quản."
]
]
},
{
"id":"normal",
"exam":"xr-chest",
"name":[
"Normal film, suspicion remains",
"Phim bình thường, còn nghi ngờ"
],
"set":{
"lungs":[
"Both lungs equally aerated on inspiration and expiration. No radiopaque foreign body.",
"Hai phổi thông khí cân đối ở thì hít vào và thở ra. Không thấy dị vật cản quang."
]
},
"drop":[],
"end":[
[
"No sign of a foreign body. A normal film does not exclude it: bronchoscopy or low-dose CT if there was a choking episode.",
"Chưa thấy dấu hiệu dị vật. Phim bình thường không loại trừ dị vật: đề nghị nội soi phế quản hoặc CLVT liều thấp nếu có hội chứng xâm nhập."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Sudden choking and cough while eating or playing, mostly at 1 to 3 years. Ask for it: parents may forget.",
"Ho sặc đột ngột khi ăn hoặc chơi, chủ yếu 1 đến 3 tuổi. Phải hỏi kỹ vì gia đình có thể quên."
]
},
{
"kind":"ddx",
"text":[
"Asthma, pneumonia, mucus plug, congenital lobar overinflation.",
"Hen, viêm phổi, nút nhầy, khí phế thũng thùy bẩm sinh."
]
},
{
"kind":"trap",
"text":[
"Most foreign bodies are food and cannot be seen on the film.",
"Phần lớn dị vật là thức ăn và không thấy được trên phim."
]
},
{
"kind":"next",
"text":[
"No prediction score is reliable enough to replace bronchoscopy when the story fits.",
"Chưa có thang điểm nào đủ tin cậy để thay nội soi khi bệnh sử phù hợp."
],
"ref":"34264309",
"quote":"No current models can be recommended to guide clinical decision-making."
}
],
"see":[]
},
{
"id":"pneumothorax",
"region":"chest",
"urgent":3,
"name":[
"Pneumothorax and pneumomediastinum",
"Tràn khí màng phổi, tràn khí trung thất"
],
"also":"tràn khí áp lực; air leak",
"fig":"pneumothorax children radiograph",
"variants":[
{
"id":"simple",
"exam":"xr-chest",
"name":[
"Without tension",
"Không áp lực"
],
"set":{
"pleura":[
"{side} pneumothorax, {thick} mm at the {apex|hilum}, {no|small} effusion.",
"Tràn khí màng phổi {side}, dày {thick} mm ở {đỉnh|ngang rốn phổi}, {không|có ít} dịch."
],
"heart":[
"Mediastinum not shifted.",
"Trung thất không lệch."
],
"lungs":[
"The {side} lung is partly collapsed, no consolidation. The {opp} lung is clear.",
"Phổi {side} xẹp một phần, không có đông đặc. Phổi {opp} sáng."
]
},
"drop":[],
"end":[
[
"{side} pneumothorax without signs of tension.",
"Tràn khí màng phổi {side}, chưa có dấu hiệu áp lực."
]
]
},
{
"id":"tension",
"exam":"xr-chest",
"name":[
"Tension",
"Áp lực"
],
"set":{
"pleura":[
"Large {side} pneumothorax, collapsed lung.",
"Tràn khí màng phổi {side} lượng nhiều, phổi xẹp."
],
"heart":[
"Mediastinum shifted to the {opp} side.",
"Trung thất bị đẩy sang bên {opp}."
],
"diaphragm":[
"{side} hemidiaphragm pushed down.",
"Vòm hoành {side} bị đẩy xuống."
],
"lungs":[
"The {side} lung is collapsed towards the hilum. The {opp} lung is {clear|compressed}.",
"Phổi {side} xẹp về phía rốn phổi. Phổi {opp} {sáng|bị ép}."
]
},
"drop":[],
"end":[
[
"{side} tension pneumothorax. Immediate decompression, the team was informed at {time}.",
"Tràn khí màng phổi {side} áp lực. Cần giải áp ngay, đã báo bác sĩ điều trị lúc {time}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Sudden chest pain in a tall adolescent; sudden worsening of a ventilated newborn.",
"Đau ngực đột ngột ở trẻ vị thành niên cao gầy; xấu đi đột ngột ở trẻ sơ sinh thở máy."
]
},
{
"kind":"trap",
"text":[
"On a supine film the air lies in front: look for a deep costophrenic angle and a sharp heart border.",
"Trên phim nằm, khí ở phía trước: hãy tìm góc sườn hoành sâu và bờ tim rất rõ."
]
},
{
"kind":"ddx",
"text":[
"Skin fold, bulla, lung cyst, diaphragmatic hernia.",
"Nếp da, bóng khí, nang phổi, thoát vị hoành."
]
},
{
"kind":"next",
"text":[
"Tension is treated before the film. Small stable cases may be observed.",
"Áp lực phải xử trí trước khi chụp phim. Trường hợp ít và ổn định có thể theo dõi."
]
}
],
"see":[
"38409329"
]
},
{
"id":"neonatal-chest",
"region":"chest",
"urgent":3,
"name":[
"Newborn with respiratory distress",
"Suy hô hấp sơ sinh"
],
"also":"bệnh màng trong; RDS; TTN; hít phân su; thoát vị hoành",
"fig":"respiratory distress syndrome newborn radiograph",
"variants":[
{
"id":"rds",
"exam":"xr-chest",
"name":[
"Respiratory distress syndrome",
"Bệnh màng trong"
],
"set":{
"lungs":[
"Small lung volumes, diffuse fine granular opacities with air bronchograms, {heart border visible|heart border lost}.",
"Thể tích phổi giảm, mờ dạng hạt mịn lan tỏa, có đường khí phế quản, {còn thấy bờ tim|xóa bờ tim}."
],
"quality":[
"{Frontal supine|Frontal upright} view, adequate inspiration, not rotated.",
"Phim {thẳng nằm|thẳng đứng}, hít vào đủ, không xoay."
]
},
"drop":[],
"end":[
[
"Respiratory distress syndrome of the preterm baby, grade {…|I|II|III|IV}.",
"Bệnh màng trong ở trẻ non tháng, độ {…|I|II|III|IV}."
]
]
},
{
"id":"ttn",
"exam":"xr-chest",
"name":[
"Transient tachypnoea",
"Thở nhanh thoáng qua"
],
"set":{
"lungs":[
"Normal or large lung volumes, streaky perihilar markings, fluid in the fissure.",
"Thể tích phổi bình thường hoặc tăng, dải mờ quanh rốn phổi, dịch rãnh liên thùy."
],
"quality":[
"{Frontal supine|Frontal upright} view, adequate inspiration, not rotated.",
"Phim {thẳng nằm|thẳng đứng}, hít vào đủ, không xoay."
]
},
"drop":[],
"end":[
[
"In keeping with transient tachypnoea of the newborn. Should clear within 24 to 72 hours.",
"Phù hợp cơn thở nhanh thoáng qua ở trẻ sơ sinh. Thường hết sau 24 đến 72 giờ."
]
]
},
{
"id":"mas",
"exam":"xr-chest",
"name":[
"Meconium aspiration",
"Hít phân su"
],
"set":{
"lungs":[
"Hyperinflated lungs with coarse, patchy opacities on both sides.",
"Hai phổi ứ khí, các đám mờ thô rải rác hai bên."
],
"pleura":[
"{No air leak|Pneumothorax on the {side} side}.",
"{Không có tràn khí|Tràn khí màng phổi bên {side}}."
],
"quality":[
"{Frontal supine|Frontal upright} view, adequate inspiration, not rotated.",
"Phim {thẳng nằm|thẳng đứng}, hít vào đủ, không xoay."
]
},
"drop":[],
"end":[
[
"Meconium aspiration syndrome{|, with air leak}.",
"Hội chứng hít phân su{|, có tràn khí}."
]
]
},
{
"id":"cdh",
"exam":"xr-chest",
"name":[
"Congenital diaphragmatic hernia",
"Thoát vị hoành bẩm sinh"
],
"set":{
"lungs":[
"Gas-filled bowel loops in the {side} chest, small {side} lung.",
"Các quai ruột chứa hơi trong lồng ngực {side}, phổi {side} nhỏ."
],
"heart":[
"Heart and mediastinum shifted to the {opp} side.",
"Tim và trung thất bị đẩy sang bên {opp}."
],
"diaphragm":[
"{side} hemidiaphragm not seen. Little gas in the abdomen.",
"Không thấy vòm hoành {side}. Ổ bụng ít hơi."
],
"quality":[
"{Frontal supine|Frontal upright} view, adequate inspiration, not rotated.",
"Phim {thẳng nằm|thẳng đứng}, hít vào đủ, không xoay."
]
},
"drop":[],
"end":[
[
"{side} congenital diaphragmatic hernia.",
"Thoát vị hoành bẩm sinh {side}."
]
]
},
{
"id":"tubes",
"exam":"xr-chest",
"name":[
"Position of tubes and catheters",
"Vị trí ống và catheter"
],
"set":{
"devices":[
"Endotracheal tube tip at {level}, {d} mm above the carina. Umbilical venous catheter tip at {level2}. Umbilical arterial catheter tip at {level3}. Gastric tube tip {in the stomach|in the oesophagus}.",
"Đầu ống nội khí quản ngang {level}, cách carina {d} mm. Đầu catheter tĩnh mạch rốn ngang {level2}. Đầu catheter động mạch rốn ngang {level3}. Đầu ống thông dạ dày {trong dạ dày|trong thực quản}."
],
"quality":[
"{Frontal supine|Frontal upright} view, adequate inspiration, not rotated.",
"Phim {thẳng nằm|thẳng đứng}, hít vào đủ, không xoay."
]
},
"drop":[],
"end":[
[
"Tubes and catheters {in correct position|to be adjusted: {level4}}.",
"Ống và catheter {đúng vị trí|cần chỉnh: {level4}}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Gestational age and hours of life matter more than any single sign.",
"Tuổi thai và số giờ tuổi quan trọng hơn bất kỳ dấu hiệu đơn lẻ nào."
]
},
{
"kind":"epi",
"text":[
"Transient tachypnoea is the most common cause of respiratory distress in term newborns.",
"Thở nhanh thoáng qua là nguyên nhân hay gặp nhất gây suy hô hấp ở trẻ đủ tháng."
],
"ref":"32753712",
"quote":"TTN represents the most common etiology of respiratory distress in term gestation newborns"
},
{
"kind":"ddx",
"text":[
"Neonatal pneumonia, congenital heart disease, congenital lung malformation.",
"Viêm phổi sơ sinh, tim bẩm sinh, dị dạng phổi bẩm sinh."
]
},
{
"kind":"trap",
"text":[
"Group B streptococcal pneumonia can look exactly like respiratory distress syndrome.",
"Viêm phổi do liên cầu nhóm B có thể giống hệt bệnh màng trong."
]
},
{
"kind":"next",
"text":[
"Surfactant and respiratory support for the preterm baby; a gastric tube and no mask ventilation for diaphragmatic hernia.",
"Surfactant và hỗ trợ hô hấp cho trẻ non tháng; đặt ống dạ dày và không bóp bóng qua mặt nạ khi thoát vị hoành."
]
}
],
"see":[]
},
{
"id":"tuberculosis",
"region":"chest",
"urgent":2,
"name":[
"Pulmonary tuberculosis",
"Lao phổi trẻ em"
],
"also":"lao sơ nhiễm; hạch trung thất; lao kê",
"fig":"tuberculosis children chest imaging",
"variants":[
{
"id":"primary",
"exam":"xr-chest",
"name":[
"Primary",
"Lao sơ nhiễm"
],
"set":{
"lungs":[
"Opacity of the {right upper|right middle|right lower|left upper|left lower} lobe.",
"Đám mờ thùy {trên phải|giữa phải|dưới phải|trên trái|dưới trái}."
],
"heart":[
"Enlarged {right hilar|left hilar|paratracheal} nodes{|, narrowing the bronchus}.",
"Hạch {rốn phổi phải|rốn phổi trái|cạnh khí quản} to{|, chèn ép phế quản}."
],
"airway":[
"Trachea in the midline. Main bronchi {patent|narrowed on the {side} side}.",
"Khí quản ở đường giữa. Phế quản gốc {thông hai bên|hẹp bên {side}}."
]
},
"drop":[],
"end":[
[
"Hilar nodes with a lung opacity, primary tuberculosis to be considered. Tuberculosis tests advised.",
"Hạch rốn phổi kèm tổn thương nhu mô, cần nghĩ đến lao sơ nhiễm. Đề nghị xét nghiệm lao."
]
]
},
{
"id":"miliary",
"exam":"xr-chest",
"name":[
"Miliary",
"Lao kê"
],
"set":{
"lungs":[
"Innumerable 1 to 2 mm nodules spread evenly through both lungs.",
"Vô số nốt 1 đến 2 mm phân bố đều hai phổi."
]
},
"drop":[],
"end":[
[
"Miliary pattern, miliary tuberculosis to be considered first. Urgent tests, including the meninges.",
"Tổn thương dạng kê, trước hết nghĩ đến lao kê. Đề nghị xét nghiệm khẩn, kể cả tìm lao màng não."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Contact with a case, cough over 2 weeks, weight loss or poor growth.",
"Tiếp xúc nguồn lây, ho trên 2 tuần, sụt cân hoặc chậm lớn."
]
},
{
"kind":"ddx",
"text":[
"Lymphoma, bacterial pneumonia, thymus, sarcoidosis, Langerhans cell histiocytosis.",
"U lympho, viêm phổi vi khuẩn, tuyến ức, sarcoidosis, bệnh mô bào Langerhans."
]
},
{
"kind":"trap",
"text":[
"Nodes are the main sign in children, cavities are rare. A lateral film helps.",
"Hạch là dấu hiệu chính ở trẻ em, hang hiếm gặp. Phim nghiêng rất có ích."
]
},
{
"kind":"next",
"text":[
"Notify and treat within the national tuberculosis programme.",
"Báo cáo và điều trị theo Chương trình Chống lao Quốc gia."
]
}
],
"see":[
"30762202"
]
},
{
"id":"croup",
"region":"airway",
"urgent":3,
"name":[
"Upper airway: croup, epiglottitis, retropharyngeal abscess",
"Đường thở trên: viêm thanh khí phế quản, viêm nắp thanh môn, áp xe thành sau họng"
],
"also":"croup; steeple; ngón tay cái; thở rít",
"fig":"croup steeple sign epiglottitis",
"variants":[
{
"id":"croup",
"exam":"xr-chest",
"name":[
"Croup",
"Viêm thanh khí phế quản"
],
"set":{
"airway":[
"Subglottic narrowing with a steeple shape on the frontal view, distended hypopharynx on the lateral view.",
"Hẹp hạ thanh môn hình tháp chuông trên phim thẳng, hạ họng căng hơi trên phim nghiêng."
]
},
"drop":[],
"end":[
[
"Subglottic narrowing, in keeping with croup.",
"Hẹp hạ thanh môn, phù hợp viêm thanh khí phế quản cấp."
]
]
},
{
"id":"retro",
"exam":"xr-chest",
"name":[
"Prevertebral swelling",
"Dày phần mềm trước sống"
],
"set":{
"airway":[
"Lateral neck film: prevertebral soft tissue {thick} mm at C2 to C3, {no gas|gas inside}, airway {open|narrowed}.",
"Phim cổ nghiêng: phần mềm trước sống dày {thick} mm ngang C2 C3, {không có khí|có khí bên trong}, đường thở {thông|hẹp}."
]
},
"drop":[],
"end":[
[
"Prevertebral swelling, retropharyngeal abscess suspected. Contrast-enhanced CT and ENT consultation advised.",
"Dày phần mềm trước sống, nghi áp xe thành sau họng. Đề nghị CLVT có thuốc và hội chẩn tai mũi họng."
]
]
},
{
"id":"ctabscess",
"exam":"ct-neck",
"name":[
"CT: deep neck abscess",
"CLVT: áp xe khoang cổ sâu"
],
"set":{
"spaces":[
"{Retropharyngeal|Parapharyngeal|Peritonsillar} collection {size} mm on the {side} side with rim enhancement, extending to {level}.",
"Ổ tụ dịch {thành sau họng|khoang bên họng|quanh amidan} {size} mm bên {side}, ngấm thuốc viền, lan đến {level}."
],
"airway":[
"Airway {patent|narrowed to {d} mm}.",
"Đường thở {thông|hẹp còn {d} mm}."
],
"vessels":[
"Internal jugular vein {patent|with thrombus}.",
"Tĩnh mạch cảnh trong {thông|có huyết khối}."
]
},
"drop":[],
"end":[
[
"{Retropharyngeal|Parapharyngeal|Peritonsillar} abscess {size} mm. Urgent ENT consultation advised.",
"Áp xe {thành sau họng|khoang bên họng|quanh amidan} {size} mm. Đề nghị hội chẩn tai mũi họng khẩn."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Barking cough and stridor suggest croup. Fever, drooling and a stiff neck suggest abscess or epiglottitis.",
"Ho ông ổng và thở rít gợi ý viêm thanh khí phế quản. Sốt, chảy nước bọt, cứng cổ gợi ý áp xe hoặc viêm nắp thanh môn."
]
},
{
"kind":"epi",
"text":[
"Deep neck infections are most frequent at 2 to 5 years.",
"Nhiễm trùng khoang cổ sâu hay gặp nhất ở 2 đến 5 tuổi."
],
"ref":"42275833",
"quote":"DNSIs peak at ages 2-5 years because of prominent retropharyngeal lymph nodes."
},
{
"kind":"trap",
"text":[
"Never send an unstable child with suspected epiglottitis to radiology. A flexed neck or expiration imitates prevertebral swelling.",
"Không đưa trẻ nghi viêm nắp thanh môn đang nguy kịch đi chụp phim. Cổ gập hoặc thở ra tạo hình dày giả phần mềm trước sống."
]
},
{
"kind":"next",
"text":[
"Croup is a clinical diagnosis. An abscess over 2 to 2.5 cm or a threatened airway needs drainage.",
"Viêm thanh khí phế quản chẩn đoán bằng lâm sàng. Áp xe trên 2 đến 2,5 cm hoặc đe dọa đường thở cần dẫn lưu."
],
"ref":"42275833",
"quote":"Surgical drainage is indicated for abscesses >2-2.5 cm, airway compromise, or failure of medical therapy."
}
],
"see":[]
},
{
"id":"obstruction",
"region":"gi",
"urgent":3,
"name":[
"Bowel obstruction and perforation",
"Tắc ruột, thủng tạng rỗng"
],
"also":"mức nước hơi; double bubble; teo tá tràng; Hirschsprung; hơi tự do",
"fig":"bowel obstruction newborn radiograph",
"variants":[
{
"id":"small",
"exam":"xr-abdomen",
"name":[
"Obstruction",
"Tắc ruột"
],
"set":{
"gas":[
"Dilated {small-bowel|large-bowel} loops up to {d} mm, {several|few} air-fluid levels, {no|little} gas in the rectum.",
"Quai {ruột non|đại tràng} giãn tới {d} mm, {nhiều|ít} mức nước hơi, trực tràng {không có|có ít} hơi."
]
},
"drop":[
"stool"
],
"end":[
[
"{Small-bowel|Large-bowel} obstruction, no free air. Ultrasound and surgical consultation advised.",
"Tắc {ruột non|đại tràng}, không có khí tự do. Đề nghị siêu âm và hội chẩn ngoại khoa."
]
]
},
{
"id":"duodenal",
"exam":"xr-abdomen",
"name":[
"Duodenal obstruction in a newborn",
"Tắc tá tràng sơ sinh"
],
"set":{
"gas":[
"Double-bubble sign, {no gas|little gas} beyond the duodenum.",
"Dấu bóng đôi, {không có hơi|có ít hơi} phía sau tá tràng."
]
},
"drop":[
"stool"
],
"end":[
[
"Duodenal obstruction: {atresia most likely|volvulus must be excluded at once}. Surgical consultation advised.",
"Tắc tá tràng: {nghĩ nhiều teo tá tràng|phải loại trừ xoắn ruột ngay}. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id":"perforation",
"exam":"xr-abdomen",
"name":[
"Pneumoperitoneum",
"Tràn khí phúc mạc"
],
"set":{
"free":[
"Free air under the diaphragm{| and on both sides of the bowel wall}.",
"Có liềm hơi dưới hoành{| và hơi hai bên thành ruột}."
],
"gas":[
"Bowel loops {of normal calibre|dilated up to {d} mm}.",
"Quai ruột {khẩu kính bình thường|giãn tới {d} mm}."
]
},
"drop":[
"stool"
],
"end":[
[
"Pneumoperitoneum, perforation of a hollow organ. The team was informed at {time}.",
"Tràn khí phúc mạc, thủng tạng rỗng. Đã báo bác sĩ điều trị lúc {time}."
]
]
},
{
"id":"constipation",
"exam":"xr-abdomen",
"name":[
"Faecal loading",
"Ứ phân"
],
"set":{
"stool":[
"Large amount of stool in {the whole colon|the rectum and sigmoid colon}, rectum {d} mm wide.",
"Nhiều phân ở {toàn bộ đại tràng|trực tràng và đại tràng chậu hông}, trực tràng rộng {d} mm."
]
},
"drop":[],
"end":[
[
"Faecal loading. No obstruction.",
"Ứ phân đại tràng. Không tắc ruột."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Green vomiting, distension, no stool or gas. Age gives the list: atresia and volvulus in the newborn, intussusception and hernia in the infant, adhesions and appendicitis later.",
"Nôn xanh, chướng bụng, bí trung đại tiện. Tuổi quyết định nhóm nguyên nhân: teo ruột và xoắn ruột ở sơ sinh, lồng ruột và thoát vị ở trẻ nhỏ, dính ruột và viêm ruột thừa ở trẻ lớn."
]
},
{
"kind":"trap",
"text":[
"In a newborn, small and large bowel cannot be told apart on the plain film.",
"Ở trẻ sơ sinh không phân biệt được ruột non với đại tràng trên phim không chuẩn bị."
]
},
{
"kind":"next",
"text":[
"Bilious vomiting: exclude volvulus within hours, not days.",
"Nôn mật: phải loại trừ xoắn ruột trong vài giờ, không để sang ngày."
],
"ref":"35107311",
"quote":"Midgut volvulus in association with malrotation is a pediatric surgical emergency."
}
],
"see":[]
},
{
"id":"swallowed",
"region":"gi",
"urgent":3,
"name":[
"Swallowed foreign body: coin, battery, magnet",
"Dị vật nuốt: đồng xu, pin cúc áo, nam châm"
],
"also":"pin nút; button battery; nam châm",
"fig":"button battery ingestion children",
"variants":[
{
"id":"battery",
"exam":"xr-abdomen",
"name":[
"Button battery",
"Pin cúc áo"
],
"set":{
"calcification":[
"Round radiopaque body {d} mm with a double rim, at the level of {the upper oesophagus|the lower oesophagus|the stomach|the bowel}.",
"Vật cản quang tròn {d} mm có viền đôi, ngang mức {thực quản trên|thực quản dưới|dạ dày|ruột}."
]
},
"drop":[],
"end":[
[
"Button battery in {the oesophagus: removal at once|the stomach|the bowel}. The team was informed at {time}.",
"Pin cúc áo trong {thực quản: cần lấy ra ngay|dạ dày|ruột}. Đã báo bác sĩ điều trị lúc {time}."
]
]
},
{
"id":"coin",
"exam":"xr-abdomen",
"name":[
"Coin or other object",
"Đồng xu hoặc vật khác"
],
"set":{
"calcification":[
"Radiopaque object {d} mm, {coin|sharp object|other}, at the level of {the upper oesophagus|the lower oesophagus|the stomach|the bowel}, single rim.",
"Vật cản quang {d} mm, {đồng xu|vật nhọn|vật khác}, ngang mức {thực quản trên|thực quản dưới|dạ dày|ruột}, viền đơn."
]
},
"drop":[],
"end":[
[
"{Coin|Sharp object|Foreign body} in the {oesophagus|stomach|bowel}.",
"{Đồng xu|Vật nhọn|Dị vật} trong {thực quản|dạ dày|ruột}."
]
]
},
{
"id":"magnets",
"exam":"xr-abdomen",
"name":[
"Magnets",
"Nam châm"
],
"set":{
"calcification":[
"{One magnet|{n} magnets, attached to each other}, at {level}. No free air.",
"{Một nam châm|{n} nam châm, dính vào nhau}, tại {level}. Không có khí tự do."
]
},
"drop":[],
"end":[
[
"{Single magnet|Several magnets: risk of bowel perforation between them}. Urgent gastroenterology and surgical consultation advised.",
"{Một nam châm|Nhiều nam châm: nguy cơ thủng ruột do kẹp giữa hai nam châm}. Đề nghị hội chẩn tiêu hóa và ngoại khoa khẩn."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Drooling, refusal to eat, or a parent who saw it. The film must run from the mouth to the anus.",
"Chảy nước bọt, bỏ ăn, hoặc người nhà nhìn thấy trẻ nuốt. Phim phải lấy từ miệng đến hậu môn."
]
},
{
"kind":"trap",
"text":[
"A battery has a double rim and a step on the lateral view; a coin does not.",
"Pin có viền đôi và bậc thang trên phim nghiêng; đồng xu thì không."
]
},
{
"kind":"next",
"text":[
"A battery stuck in the oesophagus should be out within 2 hours.",
"Pin kẹt ở thực quản cần được lấy ra trong vòng 2 giờ."
],
"ref":"33555169",
"quote":"in case of esophageal impaction, the BB should be removed instantly (preferably <2 hours)"
}
],
"see":[]
},
{
"id":"fracture",
"region":"trauma",
"urgent":2,
"name":[
"Fractures in children",
"Gãy xương ở trẻ em"
],
"also":"gãy cành tươi; torus; Salter-Harris; trên lồi cầu; Gartland; gãy trẻ tập đi",
"fig":"supracondylar fracture children radiograph",
"variants":[
{
"id":"torus",
"exam":"xr-bone",
"name":[
"Buckle or greenstick",
"Gãy phồng vỏ, gãy cành tươi"
],
"set":{
"bone":[
"{Buckle|Greenstick} fracture of the {distal|middle|proximal} {side} {radius|radius and ulna|tibia}, angulation {ang}°.",
"Gãy {phồng vỏ (torus)|cành tươi} 1/3 {dưới|giữa|trên} xương {quay|quay và trụ|chày} {side}, gập góc {ang}°."
],
"soft":[
"Swelling of the soft tissues.",
"Sưng nề phần mềm."
]
},
"drop":[],
"end":[
[
"{Buckle|Greenstick} fracture of the {side} {radius|radius and ulna|tibia}.",
"Gãy {phồng vỏ|cành tươi} xương {quay|quay và trụ|chày} {side}."
]
]
},
{
"id":"supracondylar",
"exam":"xr-bone",
"name":[
"Supracondylar fracture of the humerus",
"Gãy trên lồi cầu xương cánh tay"
],
"set":{
"bone":[
"{side} supracondylar fracture, {not displaced|angulated backwards with an intact posterior cortex|completely displaced}. Anterior humeral line {normal|in front of the middle third of the capitellum}.",
"Gãy trên lồi cầu xương cánh tay {side}, {không di lệch|gập góc ra sau, còn vỏ xương sau|di lệch hoàn toàn}. Đường trước xương cánh tay {bình thường|đi trước 1/3 giữa chỏm con}."
],
"joint":[
"Joint effusion with raised fat pads.",
"Tràn dịch khớp khuỷu, dấu đệm mỡ."
],
"soft":[
"Swelling of the soft tissues around the elbow.",
"Sưng nề phần mềm quanh khuỷu."
]
},
"drop":[],
"end":[
[
"{side} supracondylar fracture, Gartland type {I|II|III}. Check pulse and nerves; orthopaedic consultation advised.",
"Gãy trên lồi cầu xương cánh tay {side}, Gartland loại {I|II|III}. Cần kiểm tra mạch và thần kinh; đề nghị hội chẩn chỉnh hình."
]
]
},
{
"id":"salter",
"exam":"xr-bone",
"name":[
"Growth plate injury",
"Tổn thương sụn tiếp hợp"
],
"set":{
"physis":[
"Fracture through the growth plate of the {side} {level}, {epiphysis displaced {d} mm|epiphysis not displaced}, {with a metaphyseal fragment|with a fracture of the epiphysis|through metaphysis and epiphysis|no bone fragment}.",
"Gãy qua sụn tiếp hợp {level} {side}, {đầu xương di lệch {d} mm|đầu xương không di lệch}, {kèm mảnh hành xương|kèm gãy đầu xương|qua cả hành xương và đầu xương|không có mảnh xương}."
],
"bone":[
"Shaft of the bone: no other fracture.",
"Thân xương: không thấy đường gãy khác."
],
"soft":[
"Swelling of the soft tissues.",
"Sưng nề phần mềm."
]
},
"drop":[],
"end":[
[
"Growth plate injury of the {side} {level}, Salter-Harris type {…|I|II|III|IV|V}. Follow-up of growth advised.",
"Tổn thương sụn tiếp hợp {level} {side}, Salter-Harris loại {…|I|II|III|IV|V}. Cần theo dõi sự phát triển của xương."
]
]
},
{
"id":"toddler",
"exam":"xr-bone",
"name":[
"Toddler fracture",
"Gãy xương chày ở trẻ tập đi"
],
"set":{
"bone":[
"Fine oblique or spiral line in the distal {side} tibia, no displacement, intact fibula.",
"Đường gãy mảnh, chéo hoặc xoắn ở 1/3 dưới xương chày {side}, không di lệch, xương mác nguyên vẹn."
]
},
"drop":[],
"end":[
[
"Toddler fracture of the {side} tibia. If the film is normal but the child still limps, repeat in 10 days.",
"Gãy xương chày {side} ở trẻ tập đi. Nếu phim bình thường mà trẻ còn đau, chụp lại sau 10 ngày."
]
]
},
{
"id":"occult",
"exam":"xr-bone",
"name":[
"Occult elbow fracture",
"Nghi gãy kín vùng khuỷu"
],
"set":{
"bone":[
"{side} elbow: no fracture line seen.",
"Khuỷu {side}: không thấy đường gãy."
],
"joint":[
"Joint effusion, raised {anterior|posterior|anterior and posterior} fat pad.",
"Tràn dịch khớp, dấu đệm mỡ {trước|sau|trước và sau}."
],
"soft":[
"{Swelling|No swelling} of the soft tissues.",
"Phần mềm {sưng nề|không sưng}."
]
},
"drop":[],
"end":[
[
"Effusion of the {side} elbow after trauma, occult fracture probable. Immobilise and repeat the film in 10 to 14 days.",
"Tràn dịch khớp khuỷu {side} sau chấn thương, nhiều khả năng gãy kín. Đề nghị bất động và chụp lại sau 10 đến 14 ngày."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Two views at right angles, with both neighbouring joints.",
"Chụp hai phim vuông góc, lấy cả hai khớp lân cận."
]
},
{
"kind":"epi",
"text":[
"Supracondylar fractures are the most common elbow fractures in children.",
"Gãy trên lồi cầu là gãy vùng khuỷu hay gặp nhất ở trẻ em."
],
"ref":"24378825",
"quote":"Supracondylar humerus fractures are the most common elbow fractures in children."
},
{
"kind":"trap",
"text":[
"Know the ossification centres of the elbow (CRITOE). A trochlear centre without an inner epicondyle means an avulsed epicondyle in the joint.",
"Nắm thứ tự điểm cốt hóa vùng khuỷu (CRITOE). Thấy điểm ròng rọc mà không thấy mỏm trên lồi cầu trong nghĩa là mỏm này đã bong, kẹt vào khớp."
]
},
{
"kind":"ddx",
"text":[
"Nutrient artery, accessory ossicle, normal growth plate. Fractures that do not fit the story or the age: consider abuse.",
"Rãnh mạch nuôi, xương phụ, sụn tiếp hợp bình thường. Gãy không phù hợp lời kể hoặc tuổi: nghĩ đến bạo hành."
]
},
{
"kind":"next",
"text":[
"A buckle fracture needs only a soft bandage or a removable splint.",
"Gãy phồng vỏ chỉ cần băng mềm hoặc nẹp tháo được."
],
"ref":"39251716",
"quote":"soft bandage or removable wrist splint seem to be optimal first-line treatment of distal forearm torus fracture"
}
],
"see":[]
},
{
"id":"hip-xr",
"region":"msk",
"urgent":2,
"name":[
"Hip disease on radiographs",
"Bệnh khớp háng trên X-quang"
],
"also":"Perthes; trượt chỏm xương đùi; SCFE; trật khớp háng",
"fig":"slipped capital femoral epiphysis perthes radiograph",
"variants":[
{
"id":"ddh",
"exam":"xr-hip",
"name":[
"Dysplasia or dislocation",
"Loạn sản hoặc trật khớp"
],
"set":{
"femoral":[
"{side} femoral head {small|not ossified}, {displaced upwards and outwards|displaced outwards|in normal position}, IHDI grade {…|I|II|III|IV}.",
"Chỏm xương đùi {side} {nhỏ|chưa cốt hóa}, {lệch lên trên ra ngoài|lệch ra ngoài|đúng vị trí}, IHDI độ {…|I|II|III|IV}."
],
"lines":[
"Shenton line broken on the {side} side. Acetabular index {ai}° right, {ai2}° left.",
"Đường Shenton mất liên tục bên {side}. Chỉ số ổ cối phải {ai}°, trái {ai2}°."
]
},
"drop":[],
"end":[
[
"{Dysplasia|Subluxation|Dislocation} of the {side} hip. Paediatric orthopaedic consultation advised.",
"{Loạn sản|Bán trật|Trật} khớp háng {side}. Đề nghị khám chỉnh hình nhi."
]
]
},
{
"id":"perthes",
"exam":"xr-hip",
"name":[
"Perthes disease",
"Bệnh Perthes"
],
"set":{
"femoral":[
"{side} femoral head {dense|fragmented|flattened|being rebuilt}, height of the lateral part {normal|over 50 %|under 50 %}.",
"Chỏm xương đùi {side} {đặc xương|phân mảnh|dẹt|đang tái tạo}, chiều cao trụ ngoài {bình thường|trên 50 %|dưới 50 %}."
]
},
"drop":[],
"end":[
[
"Perthes disease of the {side} hip, {early|fragmentation|healing} stage, lateral pillar group {A|B|C}.",
"Bệnh Perthes khớp háng {side}, giai đoạn {sớm|phân mảnh|tái tạo}, trụ ngoài nhóm {A|B|C}."
]
]
},
{
"id":"scfe",
"exam":"xr-hip",
"name":[
"Slipped capital femoral epiphysis",
"Trượt chỏm xương đùi"
],
"set":{
"physis":[
"{side} epiphysis slipped backwards and inwards, Klein line does not cross the femoral head, widened growth plate. Slip angle {ang}°.",
"Chỏm xương đùi {side} trượt ra sau và vào trong, đường Klein không cắt chỏm, sụn tiếp hợp rộng. Góc trượt {ang}°."
],
"femoral":[
"Femoral heads in the acetabulum on both sides.",
"Chỏm xương đùi hai bên nằm trong ổ cối."
]
},
"drop":[],
"end":[
[
"Slipped capital femoral epiphysis on the {side} side, {…|mild|moderate|severe}. No weight-bearing, urgent orthopaedic consultation.",
"Trượt chỏm xương đùi {side}, mức độ {…|nhẹ|trung bình|nặng}. Không cho chịu lực, hội chẩn chỉnh hình khẩn."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Perthes: limping boy of 4 to 8 years. Slipped epiphysis: overweight child of 8 to 15 years, sometimes with knee pain only.",
"Perthes: bé trai 4 đến 8 tuổi đi khập khiễng. Trượt chỏm: trẻ thừa cân 8 đến 15 tuổi, đôi khi chỉ đau gối."
]
},
{
"kind":"epi",
"text":[
"Slipped epiphysis is the most common hip disorder of adolescents, 10.8 per 100,000 children.",
"Trượt chỏm là bệnh khớp háng hay gặp nhất ở vị thành niên, 10,8 trên 100.000 trẻ."
],
"ref":"28671425",
"quote":"is the most common hip disorder in adolescents, occurring in 10.8 per 100,000 children"
},
{
"kind":"trap",
"text":[
"Add a frog-leg view: an early slip hides on the frontal film. Knee pain with a normal knee: look at the hip.",
"Chụp thêm tư thế ếch: trượt sớm khó thấy trên phim thẳng. Đau gối mà gối bình thường: hãy chụp khớp háng."
]
},
{
"kind":"ddx",
"text":[
"Transient synovitis, septic arthritis, osteomyelitis, sickle cell disease, epiphyseal dysplasia.",
"Viêm màng hoạt dịch thoáng qua, viêm khớp nhiễm khuẩn, viêm xương tủy, hồng cầu hình liềm, loạn sản đầu xương."
]
},
{
"kind":"next",
"text":[
"A slipped epiphysis: stop weight-bearing at once and refer for surgical fixation.",
"Trượt chỏm: ngừng chịu lực ngay và chuyển mổ cố định."
],
"ref":"41118186",
"quote":"patients should be immediately placed into non-weight-bearing status and urgently referred to an orthopedic surgeon for surgical fixation"
}
],
"see":[]
},
{
"id":"bone-lesion",
"region":"msk",
"urgent":2,
"name":[
"Bone lesion: infection, rickets, tumour",
"Tổn thương xương: nhiễm trùng, còi xương, u"
],
"also":"viêm xương tủy; còi xương; u xương; nang xương; phản ứng màng xương",
"fig":"osteomyelitis children radiograph",
"variants":[
{
"id":"osteomyelitis",
"exam":"xr-bone",
"name":[
"Osteomyelitis",
"Viêm xương tủy"
],
"set":{
"density":[
"{side} {level}: {no bone change yet|ill-defined lucency of the metaphysis {size} mm}, {no periosteal reaction|thin periosteal reaction}.",
"{level} {side}: {chưa thấy thay đổi xương|ổ tiêu xương hành xương {size} mm bờ không rõ}, {không có phản ứng màng xương|có phản ứng màng xương mảnh}."
],
"soft":[
"Deep soft-tissue swelling.",
"Sưng nề phần mềm sâu."
]
},
"drop":[],
"end":[
[
"Osteomyelitis of the {side} {level} suspected. A normal film does not exclude it in the first 10 days: MRI advised.",
"Nghi viêm xương tủy {level} {side}. Phim bình thường không loại trừ trong 10 ngày đầu: đề nghị CHT."
]
]
},
{
"id":"rickets",
"exam":"xr-bone",
"name":[
"Rickets",
"Còi xương"
],
"set":{
"physis":[
"Widened growth plates, cupped and frayed metaphyses at the {wrists|knees|wrists and knees}.",
"Sụn tiếp hợp rộng, hành xương lõm hình chén và tưa ở {cổ tay|gối|cổ tay và gối}."
],
"density":[
"Reduced bone density{|, bowed long bones}.",
"Giảm đậm độ xương{|, cong xương dài}."
]
},
"drop":[],
"end":[
[
"Signs of rickets, {active|healing}. Calcium, phosphate, alkaline phosphatase, vitamin D and PTH advised.",
"Hình ảnh còi xương, {đang tiến triển|đang hồi phục}. Đề nghị xét nghiệm canxi, phospho, phosphatase kiềm, vitamin D và PTH."
]
]
},
{
"id":"benign",
"exam":"xr-bone",
"name":[
"Benign-looking lesion",
"Tổn thương có đặc điểm lành tính"
],
"set":{
"density":[
"{Lucent|Sclerotic|Bony outgrowth} lesion {size} mm in the {metaphysis|diaphysis|epiphysis} of the {side} {level}, sharp sclerotic border, no periosteal reaction.",
"Tổn thương {tiêu xương|đặc xương|chồi xương} {size} mm ở {hành xương|thân xương|đầu xương} {level} {side}, bờ rõ, viền đặc xương, không phản ứng màng xương."
]
},
"drop":[],
"end":[
[
"Benign-looking lesion of the {side} {level}, probably {non-ossifying fibroma|simple bone cyst|osteochondroma|osteoid osteoma}.",
"Tổn thương có đặc điểm lành tính ở {level} {side}, nghĩ nhiều {u xơ không cốt hóa|nang xương đơn thuần|u xương sụn|u xương dạng xương}."
]
]
},
{
"id":"aggressive",
"exam":"xr-bone",
"name":[
"Aggressive lesion",
"Tổn thương nghi ác tính"
],
"set":{
"density":[
"Destructive lesion {size} mm in the {metaphysis|diaphysis} of the {side} {level}, ill-defined, {sunburst|lamellated} periosteal reaction, Codman triangle.",
"Tổn thương hủy xương {size} mm ở {hành xương|thân xương} {level} {side}, bờ không rõ, phản ứng màng xương {dạng tia nắng|dạng vỏ hành}, tam giác Codman."
],
"soft":[
"Soft-tissue mass{| with bone formation}.",
"Khối phần mềm{| có tạo xương}."
]
},
"drop":[],
"end":[
[
"Aggressive bone lesion of the {side} {level}, {osteosarcoma|Ewing sarcoma|osteomyelitis} to be considered first. MRI of the whole bone and referral to a bone tumour centre before any biopsy.",
"Tổn thương xương nghi ác tính ở {level} {side}, trước hết nghĩ đến {sarcom xương|sarcom Ewing|viêm xương tủy}. Đề nghị CHT toàn bộ xương và chuyển trung tâm u xương trước khi sinh thiết."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Night pain, fever, or a lump that grows.",
"Đau về đêm, sốt, hoặc khối to dần."
]
},
{
"kind":"epi",
"text":[
"Osteosarcoma is the most common primary cancer of bone, with a first peak at 18 years.",
"Sarcom xương là ung thư xương nguyên phát hay gặp nhất, đỉnh đầu tiên ở tuổi 18."
],
"ref":"36481668",
"quote":"Osteosarcoma is the most common primary malignant tumour of the bone. Osteosarcoma incidence is bimodal, peaking at 18 and 60 years of age"
},
{
"kind":"trap",
"text":[
"Infection and Ewing sarcoma can look the same.",
"Nhiễm trùng và sarcom Ewing có thể giống nhau."
]
},
{
"kind":"ddx",
"text":[
"Langerhans cell histiocytosis, leukaemia, stress fracture.",
"Bệnh mô bào Langerhans, bạch cầu cấp, gãy xương do mỏi."
]
},
{
"kind":"next",
"text":[
"A wrongly placed biopsy can cost the limb: leave it to the treating centre.",
"Sinh thiết sai đường có thể làm mất khả năng giữ chi: để trung tâm điều trị thực hiện."
]
}
],
"see":[]
},
{
"id":"contrast-studies",
"region":"gi",
"urgent":2,
"name":[
"Contrast studies: reflux, malrotation, Hirschsprung",
"Chụp cản quang: trào ngược, ruột xoay, Hirschsprung"
],
"also":"VCUG; UGI; thụt cản quang; trào ngược bàng quang niệu quản",
"fig":"voiding cystourethrography vesicoureteral reflux",
"variants":[
{
"id":"vcug",
"exam":"fluoro",
"name":[
"Voiding cystourethrography",
"Bàng quang niệu đạo lúc tiểu"
],
"set":{
"finding":[
"Bladder {smooth|trabeculated}, volume {vol} ml. Reflux: right {none|grade I|grade II|grade III|grade IV|grade V}, left {none|grade I|grade II|grade III|grade IV|grade V}, {while filling|while voiding}.",
"Bàng quang bờ {đều|không đều}, dung tích {vol} ml. Trào ngược: phải {không|độ I|độ II|độ III|độ IV|độ V}, trái {không|độ I|độ II|độ III|độ IV|độ V}, thì {làm đầy|đi tiểu}."
],
"passage":[
"Urethra {normal|with a dilated posterior part}. Residual volume {vol2} ml.",
"Niệu đạo {bình thường|giãn đoạn sau}. Nước tiểu tồn dư {vol2} ml."
],
"technique":[
"Water-soluble contrast given by bladder catheter, last-image-hold and pulsed fluoroscopy. Fluoroscopy time {time} s.",
"Thuốc cản quang tan trong nước đưa qua ống thông bàng quang, dùng chế độ xung và lưu hình cuối. Thời gian chiếu {time} giây."
]
},
"drop":[],
"end":[
[
"{No vesicoureteral reflux|Vesicoureteral reflux, right {none|I|II|III|IV|V}, left {none|I|II|III|IV|V}}.",
"{Không có trào ngược bàng quang niệu quản|Trào ngược bàng quang niệu quản, phải {không|độ I|độ II|độ III|độ IV|độ V}, trái {không|độ I|độ II|độ III|độ IV|độ V}}."
]
]
},
{
"id":"ugi",
"exam":"fluoro",
"name":[
"Upper gastrointestinal series",
"Dạ dày tá tràng cản quang"
],
"set":{
"finding":[
"Duodenojejunal junction {to the left of the spine at the level of the pylorus|low|to the right of the spine}. Duodenum {normal|corkscrew-shaped|ending abruptly}.",
"Góc tá hỗng tràng {bên trái cột sống ngang mức môn vị|thấp|bên phải cột sống}. Tá tràng {bình thường|hình xoắn ốc|dừng đột ngột}."
],
"technique":[
"Water-soluble contrast given by {mouth|gastric tube}, last-image-hold and pulsed fluoroscopy. Fluoroscopy time {time} s.",
"Thuốc cản quang tan trong nước đưa qua {đường uống|ống thông dạ dày}, dùng chế độ xung và lưu hình cuối. Thời gian chiếu {time} giây."
]
},
"drop":[
"passage"
],
"end":[
[
"{Normal position of the duodenojejunal junction|Malrotation without volvulus|Malrotation with midgut volvulus: immediate surgical consultation}.",
"{Góc tá hỗng tràng ở vị trí bình thường|Ruột xoay bất toàn, chưa xoắn|Ruột xoay bất toàn có xoắn trung tràng: hội chẩn ngoại khoa cấp cứu}."
]
]
},
{
"id":"enema",
"exam":"fluoro",
"name":[
"Contrast enema, Hirschsprung",
"Thụt cản quang, Hirschsprung"
],
"set":{
"finding":[
"Rectum {d} mm, sigmoid colon {d2} mm, rectosigmoid ratio {ratio}. Transition zone {at {level}|not seen}.",
"Trực tràng {d} mm, đại tràng chậu hông {d2} mm, tỷ lệ trực tràng trên chậu hông {ratio}. Vùng chuyển tiếp {tại {level}|không thấy}."
],
"passage":[
"Contrast {still present|cleared} after 24 hours.",
"Sau 24 giờ thuốc {còn ứ đọng|đã thoát hết}."
],
"technique":[
"Water-soluble contrast given by rectum, last-image-hold and pulsed fluoroscopy. Fluoroscopy time {time} s.",
"Thuốc cản quang tan trong nước đưa qua trực tràng, dùng chế độ xung và lưu hình cuối. Thời gian chiếu {time} giây."
]
},
"drop":[],
"end":[
[
"{Hirschsprung disease suspected, transition zone at {level}. Rectal biopsy advised|No sign of Hirschsprung disease on this study}.",
"{Nghi bệnh Hirschsprung, vùng chuyển tiếp tại {level}. Đề nghị sinh thiết trực tràng|Chưa thấy dấu hiệu bệnh Hirschsprung trên phim này}."
]
]
},
{
"id":"atresia",
"exam":"fluoro",
"name":[
"Oesophageal atresia",
"Teo thực quản"
],
"set":{
"finding":[
"Gastric tube coiled in the upper pouch at {level}. Gas {present|absent} in the stomach.",
"Ống thông dạ dày cuộn ở túi cùng trên ngang {level}. Dạ dày {có|không có} hơi."
],
"technique":[
"Frontal view of the chest and abdomen with a gastric tube, {no contrast given|small amount of water-soluble contrast, then aspirated}.",
"Phim thẳng ngực bụng có đặt ống thông dạ dày, {không bơm thuốc cản quang|bơm ít thuốc cản quang tan trong nước rồi hút ra}."
]
},
"drop":[
"passage"
],
"end":[
[
"Oesophageal atresia {with|without} a distal tracheo-oesophageal fistula. Look for heart, spine, anorectal, kidney and limb anomalies.",
"Teo thực quản {có|không có} rò khí quản thực quản đầu dưới. Cần tìm dị tật tim, cột sống, hậu môn trực tràng, thận và chi."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Use pulsed fluoroscopy, collimation and stored images; keep the time short.",
"Dùng chế độ xung, khu trú chùm tia và lưu hình; giữ thời gian chiếu ngắn."
]
},
{
"kind":"epi",
"text":[
"Vesicoureteral reflux is one of the most common urological abnormalities of children.",
"Trào ngược bàng quang niệu quản là một trong những bất thường tiết niệu hay gặp nhất ở trẻ em."
],
"ref":"39389958",
"quote":"Primary vesicoureteral reflux (VUR) is one of the most common urological abnormalities in infants and children."
},
{
"kind":"trap",
"text":[
"A short newborn study can miss malrotation: the first pass of contrast through the duodenum is the one that counts.",
"Khảo sát vội ở trẻ sơ sinh có thể bỏ sót ruột xoay: lần thuốc đầu tiên qua tá tràng là quan trọng nhất."
]
},
{
"kind":"next",
"text":[
"High-grade reflux with febrile infection is treated medically first; surgery is kept for breakthrough infections or lasting symptoms.",
"Trào ngược độ cao có nhiễm trùng sốt được điều trị nội khoa trước; phẫu thuật khi nhiễm trùng tái phát hoặc còn triệu chứng."
],
"ref":"38182493",
"quote":"Recommendations for children with febrile UTI and high-grade VUR include initial medical treatment"
}
],
"see":[]
},
{
"id":"head-trauma",
"region":"neuro",
"urgent":3,
"name":[
"Head injury",
"Chấn thương sọ não"
],
"also":"tụ máu ngoài màng cứng; dưới màng cứng; vỡ xương sọ; lắc trẻ; PECARN",
"fig":"epidural hematoma children CT",
"variants":[
{
"id":"epidural",
"exam":"ct-brain",
"name":[
"Epidural haematoma",
"Tụ máu ngoài màng cứng"
],
"set":{
"bleed":[
"Biconvex hyperdense collection {thick} mm thick, {len} mm long, over the {side} {frontal|temporal|parietal|occipital} lobe{|, with hypodense areas suggesting active bleeding}.",
"Khối tăng đậm độ hình thấu kính hai mặt lồi dày {thick} mm, dài {len} mm, vùng {trán|thái dương|đỉnh|chẩm} {side}{|, có vùng giảm đậm độ gợi ý đang chảy máu}."
],
"ventricles":[
"Midline shifted by {d} mm. Basal cisterns {open|compressed}.",
"Đường giữa lệch {d} mm. Bể nền {còn|bị chèn ép}."
],
"bone":[
"{Fracture of the {side} {frontal|temporal|parietal|occipital} bone|No fracture seen}.",
"{Đường vỡ xương {trán|thái dương|đỉnh|chẩm} {side}|Không thấy đường vỡ}."
]
},
"drop":[],
"end":[
[
"{side} epidural haematoma {thick} mm with midline shift of {d} mm. Immediate neurosurgical consultation.",
"Tụ máu ngoài màng cứng {side} dày {thick} mm, lệch đường giữa {d} mm. Đề nghị hội chẩn ngoại thần kinh ngay."
]
]
},
{
"id":"subdural",
"exam":"ct-brain",
"name":[
"Subdural haematoma",
"Tụ máu dưới màng cứng"
],
"set":{
"bleed":[
"Crescent-shaped collection {thick} mm over the {side} {hemisphere|frontal and parietal lobes}, {hyperdense|mixed density|hypodense}{|, also along the falx or tentorium}.",
"Khối hình liềm dày {thick} mm vùng {bán cầu|trán đỉnh} {side}, {tăng đậm độ|đậm độ hỗn hợp|giảm đậm độ}{|, có cả dọc liềm não hoặc lều tiểu não}."
],
"ventricles":[
"Midline shifted by {d} mm. Basal cisterns {open|compressed}.",
"Đường giữa lệch {d} mm. Bể nền {còn|bị chèn ép}."
],
"bone":[
"{No skull fracture|Fracture of the {side} {frontal|temporal|parietal|occipital} bone}.",
"{Không thấy đường vỡ xương sọ|Đường vỡ xương {trán|thái dương|đỉnh|chẩm} {side}}."
]
},
"drop":[],
"end":[
[
"{side} subdural haematoma {thick} mm. Neurosurgical consultation advised. {In an infant, abusive head trauma must be excluded|}.",
"Tụ máu dưới màng cứng {side} dày {thick} mm. Đề nghị hội chẩn ngoại thần kinh. {Ở trẻ nhỏ phải loại trừ chấn thương do bạo hành|}."
]
]
},
{
"id":"contusion",
"exam":"ct-brain",
"name":[
"Contusion, swelling",
"Dập não, phù não"
],
"set":{
"parenchyma":[
"{Haemorrhagic contusion {size} mm in the {side} {frontal|temporal} lobe|Diffuse swelling with loss of grey-white differentiation}.",
"{Ổ dập não xuất huyết {size} mm thùy {trán|thái dương} {side}|Phù não lan tỏa, mất phân biệt chất xám chất trắng}."
],
"ventricles":[
"Ventricles {normal|compressed}, basal cisterns {open|compressed}, midline shifted by {d} mm.",
"Não thất {bình thường|bị ép}, bể nền {còn|bị ép}, đường giữa lệch {d} mm."
],
"bone":[
"{No skull fracture|Fracture of the {side} {frontal|temporal|parietal|occipital} bone}.",
"{Không thấy đường vỡ xương sọ|Đường vỡ xương {trán|thái dương|đỉnh|chẩm} {side}}."
],
"bleed":[
"No epidural or subdural collection.",
"Không có tụ máu ngoài màng cứng hoặc dưới màng cứng."
]
},
"drop":[],
"end":[
[
"{Haemorrhagic contusion|Diffuse brain swelling}. Neurosurgical and intensive care consultation advised.",
"{Dập não xuất huyết|Phù não lan tỏa}. Đề nghị hội chẩn ngoại thần kinh và hồi sức."
]
]
},
{
"id":"fracture",
"exam":"ct-brain",
"name":[
"Skull fracture only",
"Chỉ vỡ xương sọ"
],
"set":{
"bone":[
"{Linear|Depressed by {d} mm|Diastatic} fracture of the {side} {frontal|temporal|parietal|occipital} bone, scalp haematoma.",
"{Đường vỡ|Lún {d} mm|Toác khớp} xương {trán|thái dương|đỉnh|chẩm} {side}, tụ máu da đầu."
]
},
"drop":[],
"end":[
[
"{Linear|Depressed|Diastatic} skull fracture, no intracranial haemorrhage.",
"{Vỡ xương sọ đường thẳng|Lún xương sọ|Toác khớp sọ}, không có xuất huyết nội sọ."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Decide on CT with a rule such as PECARN: state of alertness, signs of a base fracture, vomiting, headache, how it happened.",
"Chỉ định CLVT theo quy tắc như PECARN: tri giác, dấu vỡ nền sọ, nôn, đau đầu, cơ chế chấn thương."
]
},
{
"kind":"epi",
"text":[
"Abusive head trauma is most frequent in the first year of life and has high mortality.",
"Chấn thương đầu do bạo hành hay gặp nhất trong năm đầu đời và có tỷ lệ tử vong cao."
],
"ref":"40335171",
"quote":"most prevalent in the first year of life and is associated with high morbidity and mortality"
},
{
"kind":"ddx",
"text":[
"Normal sutures and accessory sutures, dense venous sinus, benign enlargement of the subarachnoid space.",
"Khớp sọ bình thường và khớp phụ, xoang tĩnh mạch đậm, rộng khoang dưới nhện lành tính."
]
},
{
"kind":"trap",
"text":[
"Read the film with bone reconstructions and 3D: a fracture in the plane of the slice is easily missed.",
"Đọc cả tái tạo xương và 3D: đường vỡ song song lát cắt rất dễ bỏ sót."
]
},
{
"kind":"next",
"text":[
"Subdural bleeding, injuries of different ages or a story that changes: child protection team, eye examination and skeletal survey.",
"Tụ máu dưới màng cứng, tổn thương nhiều giai đoạn hoặc lời kể thay đổi: báo nhóm bảo vệ trẻ em, khám mắt và chụp toàn bộ xương."
]
}
],
"see":[]
},
{
"id":"hydrocephalus",
"region":"neuro",
"urgent":2,
"name":[
"Hydrocephalus and shunt",
"Não úng thủy, kiểm tra van dẫn lưu"
],
"also":"giãn não thất; shunt; VP",
"fig":"hydrocephalus children imaging",
"variants":[
{
"id":"obstructive",
"exam":"ct-brain",
"name":[
"Obstructive",
"Thể tắc nghẽn"
],
"set":{
"ventricles":[
"Dilated {lateral and third|lateral, third and fourth} ventricles, Evans index {ratio}, {periventricular hypodensity|no periventricular hypodensity}. Midline not shifted.",
"Giãn {não thất bên và não thất ba|não thất bên, não thất ba và não thất tư}, chỉ số Evans {ratio}, {có|không có} giảm đậm độ quanh não thất. Đường giữa không lệch."
],
"fossa":[
"Cause: {aqueductal stenosis|mass of the posterior fossa|not seen}.",
"Nguyên nhân: {hẹp cống não|khối hố sau|chưa rõ}."
]
},
"drop":[],
"end":[
[
"Obstructive hydrocephalus{|, with signs of raised pressure}. MRI and neurosurgical consultation advised.",
"Não úng thủy thể tắc nghẽn{|, có dấu hiệu tăng áp lực nội sọ}. Đề nghị CHT và hội chẩn ngoại thần kinh."
]
]
},
{
"id":"shunt",
"exam":"ct-brain",
"name":[
"Shunt check",
"Kiểm tra van"
],
"set":{
"ventricles":[
"Catheter tip in the {side} lateral ventricle. Ventricles {unchanged|larger|smaller} compared with {date}, Evans index {ratio}.",
"Đầu catheter trong não thất bên {side}. Não thất {không đổi|to hơn|nhỏ hơn} so với ngày {date}, chỉ số Evans {ratio}."
]
},
"drop":[],
"end":[
[
"{No sign of shunt dysfunction|Larger ventricles, shunt dysfunction suspected: neurosurgical consultation}.",
"{Chưa thấy dấu hiệu tắc van|Não thất to hơn, nghi tắc van: đề nghị hội chẩn ngoại thần kinh}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Fast head growth in an infant; morning headache and vomiting later.",
"Vòng đầu tăng nhanh ở trẻ nhỏ; đau đầu buổi sáng và nôn ở trẻ lớn."
]
},
{
"kind":"epi",
"text":[
"Most acquired cases follow haemorrhage, infection or a brain tumour.",
"Phần lớn thể mắc phải do xuất huyết, nhiễm trùng hoặc u não."
],
"ref":"39085190",
"quote":"The most common acquired forms of hydrocephalus include posthemorrhagic hydrocephalus, postinfectious hydrocephalus, and brain tumor."
},
{
"kind":"trap",
"text":[
"Stiff ventricles may stay small although the shunt is blocked: trust the symptoms and compare with old images.",
"Não thất cứng có thể không giãn dù van tắc: hãy tin triệu chứng và so với phim cũ."
]
},
{
"kind":"next",
"text":[
"Use fast MRI for follow-up when possible, to spare radiation.",
"Theo dõi bằng CHT nhanh nếu có thể để tránh tia xạ."
]
}
],
"see":[]
},
{
"id":"brain-tumour",
"region":"neuro",
"urgent":2,
"name":[
"Brain tumour",
"U não"
],
"also":"u nguyên bào tủy; u sao bào lông; u màng não thất; u thân não; DIPG",
"fig":"medulloblastoma MRI children",
"variants":[
{
"id":"posterior",
"exam":"mr-brain",
"name":[
"Posterior fossa",
"Hố sau"
],
"set":{
"fossa":[
"Mass {size} mm in the {vermis and fourth ventricle|{side} cerebellar hemisphere|pons}, {solid|cystic with an enhancing nodule|infiltrating}, T2 {hypointense|hyperintense}.",
"Khối {size} mm ở {thùy nhộng và não thất tư|bán cầu tiểu não {side}|cầu não}, {đặc|dạng nang có nốt ngấm thuốc|thâm nhiễm}, {giảm|tăng} tín hiệu trên T2."
],
"dwi":[
"Diffusion {restricted|not restricted}, ADC {adc}.",
"{Có|Không} hạn chế khuếch tán, ADC {adc}."
],
"ventricles":[
"{Hydrocephalus|No hydrocephalus}. Tonsils {normal|displaced downwards {d} mm}.",
"{Có|Không có} não úng thủy. Hạnh nhân tiểu não {bình thường|tụt {d} mm}."
],
"technique":[
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"deep":[
"Basal ganglia and thalami: normal signal. Brainstem {normal|displaced by the mass|infiltrated by the mass}.",
"Nhân nền và đồi thị: tín hiệu bình thường. Thân não {bình thường|bị khối đẩy|bị khối thâm nhiễm}."
]
},
"drop":[],
"end":[
[
"Posterior fossa mass {size} mm, {medulloblastoma|pilocytic astrocytoma|ependymoma|diffuse midline glioma} most likely. MRI of the whole spine and neurosurgical consultation advised.",
"Khối hố sau {size} mm, nghĩ nhiều {u nguyên bào tủy|u sao bào lông|u màng não thất|u thần kinh đệm lan tỏa đường giữa}. Đề nghị CHT toàn bộ cột sống và hội chẩn ngoại thần kinh."
]
]
},
{
"id":"supra",
"exam":"mr-brain",
"name":[
"Supratentorial or suprasellar",
"Trên lều hoặc trên yên"
],
"set":{
"cortex":[
"Mass {size} mm in the {side} {frontal|temporal|parietal} lobe{| or suprasellar region}, {solid|cystic|mixed}, {with|without} calcification, enhancement {none|nodular|irregular}, oedema {none|mild|marked}.",
"Khối {size} mm ở thùy {trán|thái dương|đỉnh} {side}{| hoặc vùng trên yên}, {đặc|nang|hỗn hợp}, {có|không có} vôi hóa, {không ngấm thuốc|ngấm thuốc dạng nốt|ngấm thuốc không đều}, {không phù|phù nhẹ|phù nhiều}."
],
"ventricles":[
"Ventricles {not dilated|dilated}, midline {not shifted|shifted by {d} mm}.",
"Não thất {không giãn|giãn}, đường giữa {không lệch|lệch {d} mm}."
],
"dwi":[
"Diffusion of the mass {not restricted|restricted}.",
"Khối {không|có} hạn chế khuếch tán."
],
"technique":[
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
]
},
"drop":[],
"end":[
[
"Mass {size} mm, {low-grade glioma|high-grade glioma|craniopharyngioma|germ cell tumour} to be considered. Neurosurgical consultation advised.",
"Khối {size} mm, cần nghĩ đến {u thần kinh đệm độ thấp|u thần kinh đệm độ cao|u sọ hầu|u tế bào mầm}. Đề nghị hội chẩn ngoại thần kinh."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Morning vomiting, unsteady gait, squint, head tilt, change of behaviour.",
"Nôn buổi sáng, đi loạng choạng, lé, nghiêng đầu, thay đổi tính tình."
]
},
{
"kind":"epi",
"text":[
"Medulloblastoma is the most common malignant solid tumour of childhood in this review.",
"Theo bài tổng quan này, u nguyên bào tủy là u đặc ác tính hay gặp nhất ở trẻ em."
],
"ref":"30516696",
"quote":"Medulloblastoma is the most common malignant solid tumor in childhood"
},
{
"kind":"trap",
"text":[
"Take the spine before surgery: blood after the operation imitates spread.",
"Chụp cột sống trước mổ: máu sau mổ dễ nhầm với di căn."
]
},
{
"kind":"ddx",
"text":[
"Abscess, tuberculoma, demyelination.",
"Áp xe, u lao, bệnh mất myelin."
]
},
{
"kind":"next",
"text":[
"Low ADC suggests a cellular tumour such as medulloblastoma. Refer to a paediatric neuro-oncology centre.",
"ADC thấp gợi ý u giàu tế bào như u nguyên bào tủy. Chuyển trung tâm ung bướu thần kinh nhi."
]
}
],
"see":[]
},
{
"id":"brain-infection",
"region":"neuro",
"urgent":3,
"name":[
"Infection and inflammation of the brain",
"Nhiễm trùng và viêm não màng não"
],
"also":"viêm não; viêm màng não; áp xe não; ADEM; viêm não Nhật Bản",
"fig":"brain abscess encephalitis MRI children",
"variants":[
{
"id":"abscess",
"exam":"mr-brain",
"name":[
"Brain abscess",
"Áp xe não"
],
"set":{
"cortex":[
"Rim-enhancing lesion {size} mm in the {side} {frontal|temporal|parietal} lobe, smooth thin capsule, surrounding oedema.",
"Tổn thương ngấm thuốc viền {size} mm ở thùy {trán|thái dương|đỉnh} {side}, vỏ mỏng đều, phù xung quanh."
],
"dwi":[
"Marked restriction of diffusion in the centre.",
"Trung tâm hạn chế khuếch tán mạnh."
],
"ventricles":[
"Midline shifted by {d} mm. {No ventriculitis|Ventriculitis}.",
"Đường giữa lệch {d} mm. {Không có|Có} viêm não thất."
],
"technique":[
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
]
},
"drop":[],
"end":[
[
"Brain abscess {size} mm. Neurosurgical consultation; look for a sinus, ear or heart source.",
"Áp xe não {size} mm. Đề nghị hội chẩn ngoại thần kinh; tìm ổ nhiễm từ xoang, tai hoặc tim."
]
]
},
{
"id":"encephalitis",
"exam":"mr-brain",
"name":[
"Encephalitis",
"Viêm não"
],
"set":{
"cortex":[
"T2 and FLAIR hyperintensity with swelling of the {side} {temporal and insular|frontal} cortex.",
"Tăng tín hiệu T2 và FLAIR kèm phù vỏ não {thái dương và thùy đảo|trán} {side}."
],
"deep":[
"Thalami and basal ganglia: {normal|hyperintense on both sides}.",
"Đồi thị và nhân nền: {bình thường|tăng tín hiệu hai bên}."
],
"dwi":[
"Diffusion {restricted|not restricted}{|, with small haemorrhages}.",
"{Có|Không} hạn chế khuếch tán{|, có xuất huyết nhỏ}."
],
"hippocampus":[
"The {side} hippocampus is {normal|swollen and hyperintense}.",
"Hồi hải mã {side} {bình thường|phù, tăng tín hiệu}."
]
},
"drop":[],
"end":[
[
"Encephalitis, {herpes simplex to be treated first|Japanese encephalitis to be considered|cause not specific}.",
"Viêm não, {cần điều trị herpes simplex ngay|cần nghĩ đến viêm não Nhật Bản|chưa đặc hiệu nguyên nhân}."
]
]
},
{
"id":"adem",
"exam":"mr-brain",
"name":[
"ADEM",
"Viêm não tủy rải rác cấp tính"
],
"set":{
"white":[
"Several large, blurred T2 hyperintense lesions in the white matter on both sides, up to {d} mm, enhancement {none|partial}.",
"Nhiều tổn thương lớn bờ mờ tăng tín hiệu T2 ở chất trắng hai bên, tới {d} mm, {không ngấm thuốc|ngấm thuốc một phần}."
],
"deep":[
"Thalami and basal ganglia {normal|involved}.",
"Đồi thị và nhân nền {bình thường|có tổn thương}."
],
"dwi":[
"Diffusion of the lesions {not restricted|restricted at the edge}. No haemorrhage.",
"Các tổn thương {không hạn chế khuếch tán|hạn chế khuếch tán ở viền}. Không có xuất huyết."
],
"technique":[
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
]
},
"drop":[],
"end":[
[
"Acute demyelination, ADEM most likely. MRI of the spine and MOG antibodies advised.",
"Tổn thương mất myelin cấp, nghĩ nhiều viêm não tủy rải rác cấp tính. Đề nghị CHT cột sống và kháng thể MOG."
]
]
},
{
"id":"meningitis",
"exam":"mr-brain",
"name":[
"Complications of meningitis",
"Biến chứng viêm màng não"
],
"set":{
"vessels":[
"Leptomeningeal enhancement{|, thrombosis of the {superior sagittal|transverse} sinus}.",
"Ngấm thuốc màng mềm{|, huyết khối xoang {dọc trên|ngang}}."
],
"ventricles":[
"{No hydrocephalus|Hydrocephalus}. Subdural collection {thick} mm, {without|with} restricted diffusion.",
"{Không có|Có} não úng thủy. Tụ dịch dưới màng cứng dày {thick} mm, {không|có} hạn chế khuếch tán."
],
"dwi":[
"{No infarct|Acute infarct {size} mm at {level}}.",
"{Không có nhồi máu|Nhồi máu cấp {size} mm tại {level}}."
],
"technique":[
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
]
},
"drop":[],
"end":[
[
"Meningitis with {a subdural effusion|an empyema|an infarct|hydrocephalus|sinus thrombosis}.",
"Viêm màng não có {tràn dịch dưới màng cứng|tụ mủ dưới màng cứng|nhồi máu não|não úng thủy|huyết khối xoang tĩnh mạch}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Fever with altered consciousness, seizures or a focal sign.",
"Sốt kèm rối loạn tri giác, co giật hoặc dấu thần kinh khu trú."
]
},
{
"kind":"trap",
"text":[
"MRI may be normal in the first 48 hours: do not delay treatment.",
"CHT có thể bình thường trong 48 giờ đầu: không vì thế mà trì hoãn điều trị."
]
},
{
"kind":"ddx",
"text":[
"Tumour with necrosis (centre does not restrict), tuberculoma, stroke, mitochondrial disease.",
"U hoại tử (trung tâm không hạn chế khuếch tán), u lao, đột quỵ, bệnh ty thể."
]
},
{
"kind":"next",
"text":[
"MRI is the recommended test for a brain abscess.",
"CHT là kỹ thuật được khuyến cáo để chẩn đoán áp xe não."
],
"ref":"37648062",
"quote":"Magnetic resonance imaging is recommended for diagnosis of brain abscess"
}
],
"see":[]
},
{
"id":"hie",
"region":"neuro",
"urgent":3,
"name":[
"Neonatal hypoxic-ischaemic injury and stroke",
"Tổn thương não thiếu oxy ở trẻ sơ sinh, đột quỵ"
],
"also":"HIE; ngạt chu sinh; nhồi máu não trẻ em",
"fig":"hypoxic ischemic encephalopathy MRI neonate",
"variants":[
{
"id":"central",
"exam":"mr-brain",
"name":[
"Basal ganglia pattern",
"Thể nhân nền đồi thị"
],
"set":{
"deep":[
"T1 hyperintensity of the thalami, putamina and perirolandic cortex, loss of the normal signal of the posterior limb of the internal capsule.",
"Tăng tín hiệu T1 ở đồi thị, nhân bèo và vỏ não quanh rãnh trung tâm, mất tín hiệu bình thường của cánh tay sau bao trong."
],
"dwi":[
"Restricted diffusion in the same areas.",
"Hạn chế khuếch tán ở cùng vị trí."
],
"cortex":[
"Cortex outside the central region: normal.",
"Vỏ não ngoài vùng trung tâm: bình thường."
]
},
"drop":[],
"end":[
[
"Hypoxic-ischaemic injury, central pattern (severe acute event).",
"Tổn thương não thiếu oxy thiếu máu, thể trung tâm (biến cố cấp nặng)."
]
]
},
{
"id":"watershed",
"exam":"mr-brain",
"name":[
"Watershed pattern",
"Thể vùng ranh giới"
],
"set":{
"cortex":[
"Restricted diffusion and T2 change in the {frontal|parieto-occipital|frontal and parieto-occipital} watershed zones on both sides.",
"Hạn chế khuếch tán và thay đổi tín hiệu T2 vùng ranh giới tưới máu {trán|đỉnh chẩm|trán và đỉnh chẩm} hai bên."
],
"dwi":[
"Restricted diffusion in the areas described{|, with small haemorrhages}.",
"Hạn chế khuếch tán ở các vùng nêu trên{|, có xuất huyết nhỏ}."
],
"white":[
"Subcortical white matter of the same areas hyperintense on T2.",
"Chất trắng dưới vỏ cùng vị trí tăng tín hiệu T2."
]
},
"drop":[],
"end":[
[
"Hypoxic-ischaemic injury, watershed pattern (prolonged partial event).",
"Tổn thương não thiếu oxy thiếu máu, thể vùng ranh giới (biến cố kéo dài, không hoàn toàn)."
]
]
},
{
"id":"stroke",
"exam":"mr-brain",
"name":[
"Arterial stroke",
"Nhồi máu động mạch"
],
"set":{
"cortex":[
"Area {size} mm of cortex and white matter in the territory of the {side} {middle|anterior|posterior} cerebral artery.",
"Vùng vỏ não và chất trắng {size} mm thuộc vùng tưới máu động mạch não {giữa|trước|sau} {side}."
],
"dwi":[
"Restricted diffusion, {no haemorrhage|with haemorrhage}.",
"Hạn chế khuếch tán, {không|có} xuất huyết."
],
"vessels":[
"{side} {internal carotid|middle cerebral} artery {normal|narrowed|occluded}.",
"Động mạch {cảnh trong|não giữa} {side} {bình thường|hẹp|tắc}."
]
},
"drop":[],
"end":[
[
"Acute infarct in the territory of the {side} {middle|anterior|posterior} cerebral artery. Immediate stroke team consultation.",
"Nhồi máu não cấp vùng động mạch não {giữa|trước|sau} {side}. Đề nghị hội chẩn đột quỵ ngay."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Newborn with seizures or low Apgar scores; older child with sudden weakness of one side.",
"Trẻ sơ sinh co giật hoặc Apgar thấp; trẻ lớn yếu nửa người đột ngột."
]
},
{
"kind":"trap",
"text":[
"Diffusion looks normal again after about a week although the damage remains: note the age at examination.",
"Khuếch tán có thể trở lại bình thường sau khoảng một tuần dù tổn thương còn: hãy ghi rõ ngày tuổi khi chụp."
]
},
{
"kind":"ddx",
"text":[
"Metabolic disease, hypoglycaemia (occipital), infection, venous thrombosis.",
"Bệnh chuyển hóa, hạ đường huyết (vùng chẩm), nhiễm trùng, huyết khối tĩnh mạch."
]
},
{
"kind":"next",
"text":[
"Cooling started early lowers death and disability after moderate or severe asphyxia.",
"Hạ thân nhiệt sớm giảm tử vong và di chứng sau ngạt mức độ vừa hoặc nặng."
],
"ref":"22312166",
"quote":"Therapeutic hypothermia resulted in a reduction in the risk of death or major neurodevelopmental disability"
}
],
"see":[]
},
{
"id":"epilepsy",
"region":"neuro",
"urgent":1,
"name":[
"Epilepsy",
"Động kinh"
],
"also":"xơ hóa hải mã; loạn sản vỏ não khu trú; FCD; xơ củ",
"fig":"focal cortical dysplasia hippocampal sclerosis MRI",
"variants":[
{
"id":"fcd",
"exam":"mr-brain",
"name":[
"Focal cortical dysplasia",
"Loạn sản vỏ não khu trú"
],
"set":{
"cortex":[
"Focal thickening of the {side} {frontal|temporal|parietal} cortex, blurred grey-white junction{|, T2 band reaching the ventricle}.",
"Dày vỏ não khu trú vùng {trán|thái dương|đỉnh} {side}, ranh giới chất xám chất trắng mờ{|, dải tăng tín hiệu T2 hướng về não thất}."
]
},
"drop":[],
"end":[
[
"Focal cortical dysplasia of the {side} {frontal|temporal|parietal} lobe suspected. Correlate with the EEG.",
"Nghi loạn sản vỏ não khu trú thùy {trán|thái dương|đỉnh} {side}. Đề nghị đối chiếu điện não đồ."
]
]
},
{
"id":"mts",
"exam":"mr-brain",
"name":[
"Hippocampal sclerosis",
"Xơ hóa hải mã"
],
"set":{
"hippocampus":[
"{side} hippocampus small, T2 and FLAIR hyperintense, loss of internal structure.",
"Hồi hải mã {side} teo nhỏ, tăng tín hiệu T2 và FLAIR, mất cấu trúc bên trong."
]
},
"drop":[],
"end":[
[
"{side} hippocampal sclerosis.",
"Xơ hóa hải mã {side}."
]
]
},
{
"id":"tsc",
"exam":"mr-brain",
"name":[
"Tuberous sclerosis",
"Xơ cứng củ"
],
"set":{
"cortex":[
"Several cortical tubers and radial bands of the white matter.",
"Nhiều củ vỏ não và các dải chất trắng dạng nan hoa."
],
"ventricles":[
"Subependymal nodules up to {d} mm, {no lesion at the foramen of Monro|lesion {d2} mm at the foramen of Monro}.",
"Nốt dưới màng não thất tới {d} mm, {không có tổn thương lỗ Monro|có tổn thương {d2} mm ở lỗ Monro}."
],
"technique":[
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
]
},
"drop":[],
"end":[
[
"Signs of tuberous sclerosis. Kidney ultrasound and echocardiography advised.",
"Hình ảnh xơ cứng củ. Đề nghị siêu âm thận và siêu âm tim."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"First unprovoked seizure or focal epilepsy. A simple febrile seizure needs no imaging.",
"Cơn co giật không yếu tố kích gợi đầu tiên hoặc động kinh khu trú. Co giật do sốt đơn thuần không cần chụp."
]
},
{
"kind":"trap",
"text":[
"A routine protocol misses small lesions: use thin 3D T1 and FLAIR and coronal T2 across the hippocampi.",
"Quy trình thường quy dễ bỏ sót tổn thương nhỏ: dùng T1 và FLAIR 3D lát mỏng và T2 cắt vuông góc hải mã."
]
},
{
"kind":"next",
"text":[
"Refer drug-resistant epilepsy to an epilepsy surgery centre.",
"Động kinh kháng thuốc nên được chuyển trung tâm phẫu thuật động kinh."
]
}
],
"see":[
"31135062"
]
},
{
"id":"spine-mr",
"region":"neuro",
"urgent":3,
"name":[
"Spine: tethered cord, infection, compression",
"Cột sống: tủy bám thấp, nhiễm trùng, chèn ép tủy"
],
"also":"viêm đĩa đệm; lao cột sống; tethered cord",
"fig":"spondylodiscitis tethered cord MRI children",
"variants":[
{
"id":"tethered",
"exam":"mr-spine",
"name":[
"Tethered cord",
"Tủy bám thấp"
],
"set":{
"cord":[
"Conus at {level}. Filum terminale {thick} mm{|, fatty}. {No syrinx|Syrinx {d} mm}.",
"Chóp tủy ngang {level}. Dây tận cùng dày {thick} mm{|, nhiễm mỡ}. {Không có rỗng tủy|Rỗng tủy {d} mm}."
],
"canal":[
"{No mass|Lipoma {size} mm}{|, dorsal dermal sinus}.",
"{Không có khối|U mỡ {size} mm}{|, xoang bì lưng}."
]
},
"drop":[],
"end":[
[
"Tethered cord{| with a lipoma}. Neurosurgical consultation advised.",
"Tủy bám thấp{| kèm u mỡ}. Đề nghị hội chẩn ngoại thần kinh."
]
]
},
{
"id":"discitis",
"exam":"mr-spine",
"name":[
"Spondylodiscitis",
"Viêm thân sống đĩa đệm"
],
"set":{
"discs":[
"Disc {level} narrowed, T2 {hyperintense|hypointense}, with oedema of both neighbouring vertebral bodies.",
"Đĩa đệm {level} hẹp, {tăng|giảm} tín hiệu T2, phù tủy xương hai thân sống lân cận."
],
"canal":[
"{No epidural collection|Epidural collection {thick} mm}. Cord {not compressed|compressed}.",
"{Không có ổ tụ dịch ngoài màng cứng|Ổ tụ dịch ngoài màng cứng dày {thick} mm}. Tủy sống {không bị chèn ép|bị chèn ép}."
],
"soft":[
"{No paravertebral collection|Paravertebral collection {size} mm}.",
"{Không có ổ tụ dịch cạnh sống|Ổ tụ dịch cạnh sống {size} mm}."
],
"technique":[
"Sagittal and axial T1 and T2, STIR{, after contrast|}.",
"Các chuỗi xung T1, T2 đứng dọc và cắt ngang, STIR{, sau tiêm thuốc đối quang từ|}."
]
},
"drop":[],
"end":[
[
"Spondylodiscitis at {level}, {pyogenic|tuberculous} cause more likely.",
"Viêm thân sống đĩa đệm {level}, nghĩ nhiều {vi khuẩn sinh mủ|lao}."
]
]
},
{
"id":"compression",
"exam":"mr-spine",
"name":[
"Cord compression",
"Chèn ép tủy"
],
"set":{
"canal":[
"{Intradural|Extradural} mass {size} mm at {level}{|, passing through the foramen}.",
"Khối {trong màng cứng|ngoài màng cứng} {size} mm tại {level}{|, lan qua lỗ liên hợp}."
],
"cord":[
"Cord compressed, T2 signal {normal|increased}.",
"Tủy bị chèn ép, tín hiệu T2 {bình thường|tăng}."
]
},
"drop":[],
"end":[
[
"Spinal cord compression at {level}. Immediate neurosurgical and oncology consultation, the team was informed at {time}.",
"Chèn ép tủy sống tại {level}. Hội chẩn ngoại thần kinh và ung bướu ngay, đã báo bác sĩ điều trị lúc {time}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Back pain in a small child, refusal to walk or sit, loss of bladder control: always take it seriously.",
"Đau lưng ở trẻ nhỏ, không chịu đi hoặc ngồi, tiểu không kiểm soát: luôn phải coi trọng."
]
},
{
"kind":"trap",
"text":[
"Image the whole spine when neurological signs are present.",
"Chụp toàn bộ cột sống khi có dấu thần kinh."
]
},
{
"kind":"ddx",
"text":[
"Leukaemia, Langerhans cell histiocytosis, neuroblastoma.",
"Bạch cầu cấp, bệnh mô bào Langerhans, u nguyên bào thần kinh."
]
},
{
"kind":"next",
"text":[
"Cord compression is treated within hours.",
"Chèn ép tủy phải được xử trí trong vài giờ."
]
}
],
"see":[
"36000507"
]
},
{
"id":"osteomyelitis-mr",
"region":"msk",
"urgent":2,
"name":[
"Bone and joint infection, bone tumour on MRI",
"Nhiễm trùng xương khớp, u xương trên CHT"
],
"also":"viêm xương tủy; áp xe dưới màng xương; viêm cơ",
"fig":"osteomyelitis MRI children",
"variants":[
{
"id":"osteomyelitis",
"exam":"mr-msk",
"name":[
"Osteomyelitis",
"Viêm xương tủy"
],
"set":{
"marrow":[
"{side} {level}: marrow oedema {size} mm in the {metaphysis|epiphysis|diaphysis}, T1 low, STIR high{|, intraosseous abscess {d} mm}.",
"{level} {side}: phù tủy xương {size} mm ở {hành xương|đầu xương|thân xương}, giảm tín hiệu T1, tăng tín hiệu STIR{|, áp xe trong xương {d} mm}."
],
"soft":[
"{No subperiosteal abscess|Subperiosteal abscess {size2} mm}. Muscle oedema.",
"{Không có áp xe dưới màng xương|Áp xe dưới màng xương {size2} mm}. Phù cơ xung quanh."
],
"joint":[
"Joint effusion {none|present}.",
"{Không|Có} tràn dịch khớp."
],
"technique":[
"T1, fluid-sensitive (STIR or fat-suppressed T2) sequences of the {side} {level}{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, chuỗi nhạy dịch (STIR hoặc T2 xóa mỡ) vùng {level} {side}{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
]
},
"drop":[],
"end":[
[
"Osteomyelitis of the {side} {level}, {no abscess|with an abscess to be drained}.",
"Viêm xương tủy {level} {side}, {chưa có áp xe|có áp xe cần dẫn lưu}."
]
]
},
{
"id":"tumour",
"exam":"mr-msk",
"name":[
"Malignant bone tumour",
"U xương ác tính"
],
"set":{
"marrow":[
"{side} {level}: mass {size} mm, T1 low, length in the bone {len} mm, distance to the joint {d} mm, {no skip lesion|skip lesion at {level2}}.",
"{level} {side}: khối {size} mm, giảm tín hiệu T1, chiều dài trong xương {len} mm, cách khớp {d} mm, {không có tổn thương nhảy cóc|có tổn thương nhảy cóc tại {level2}}."
],
"physis":[
"Growth plate and epiphysis {free|invaded}.",
"Sụn tiếp hợp và đầu xương {chưa bị|bị} xâm lấn."
],
"soft":[
"Soft-tissue part {size2} mm, vessels and nerves {free|in contact|encased}.",
"Phần mềm {size2} mm, bó mạch thần kinh {tự do|tiếp xúc|bị bao quanh}."
],
"technique":[
"T1, fluid-sensitive (STIR or fat-suppressed T2) sequences of the {side} {level}{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, chuỗi nhạy dịch (STIR hoặc T2 xóa mỡ) vùng {level} {side}{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
]
},
"drop":[],
"end":[
[
"Malignant bone tumour of the {side} {level}, {osteosarcoma|Ewing sarcoma} most likely. CT of the chest and referral to a bone tumour centre.",
"U xương ác tính {level} {side}, nghĩ nhiều {sarcom xương|sarcom Ewing}. Đề nghị CLVT ngực và chuyển trung tâm u xương."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Fever with refusal to use a limb; painful swelling that lasts.",
"Sốt kèm không chịu dùng chi; sưng đau kéo dài."
]
},
{
"kind":"trap",
"text":[
"Red marrow of a young child is not oedema: compare both sides.",
"Tủy đỏ ở trẻ nhỏ không phải là phù: hãy so sánh hai bên."
]
},
{
"kind":"next",
"text":[
"Suspected osteosarcoma: chest CT to look for spread, biopsy in the treating centre.",
"Nghi sarcom xương: CLVT ngực tìm di căn, sinh thiết tại trung tâm điều trị."
],
"ref":"36481668",
"quote":"requires pathological evaluation of a bone biopsy specimen for definitive diagnosis and CT imaging of the chest should be performed to identify lung nodules"
}
],
"see":[]
},
{
"id":"mrcp",
"region":"liver",
"urgent":2,
"name":[
"Bile ducts and pancreas on MRCP",
"Đường mật và tụy trên CHT"
],
"also":"nang ống mật chủ; kênh chung mật tụy",
"fig":"choledochal cyst MRCP children",
"variants":[
{
"id":"choledochal",
"exam":"mr-abdomen",
"name":[
"Choledochal cyst",
"Nang ống mật chủ"
],
"set":{
"ducts":[
"Common bile duct dilated {size} mm, {cystic|fusiform}, intrahepatic ducts {normal|dilated}, {no stone|stones}. Common channel {len} mm.",
"Ống mật chủ giãn {size} mm, {dạng nang|hình thoi}, đường mật trong gan {bình thường|giãn}, {không có sỏi|có sỏi}. Kênh chung mật tụy dài {len} mm."
]
},
"drop":[],
"end":[
[
"Choledochal cyst, Todani type {I|II|III|IV|V}, common channel {len} mm. Paediatric surgical consultation advised.",
"Nang ống mật chủ, Todani loại {I|II|III|IV|V}, kênh chung dài {len} mm. Đề nghị khám ngoại nhi."
]
]
},
{
"id":"liver",
"exam":"mr-abdomen",
"name":[
"Liver mass, PRETEXT",
"Khối gan, PRETEXT"
],
"set":{
"liver":[
"Mass {size} mm in segment {seg}, {n} adjoining sections free. Portal vein {free|invaded}, hepatic veins {free|invaded}.",
"Khối {size} mm ở phân thùy {seg}, còn {n} phân khu liền kề không có u. Tĩnh mạch cửa {thông|bị xâm lấn}, tĩnh mạch gan {thông|bị xâm lấn}."
]
},
"drop":[],
"end":[
[
"Liver mass {size} mm, PRETEXT {…|I|II|III|IV}, {hepatoblastoma|haemangioma|focal nodular hyperplasia} most likely.",
"Khối gan {size} mm, PRETEXT {…|I|II|III|IV}, nghĩ nhiều {u nguyên bào gan|u máu|tăng sản nốt khu trú}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Jaundice, recurrent pancreatitis or a mass seen on ultrasound.",
"Vàng da, viêm tụy tái phát hoặc khối thấy trên siêu âm."
]
},
{
"kind":"trap",
"text":[
"A long common channel explains pancreatitis: measure it and write it down.",
"Kênh chung dài giải thích viêm tụy: hãy đo và ghi vào kết quả."
]
},
{
"kind":"next",
"text":[
"Types I and IV are removed because of the cancer risk.",
"Loại I và IV cần cắt bỏ vì nguy cơ ung thư."
],
"ref":"28364277",
"quote":"Type I and IV are the most common and most likely to be associated with malignancy."
}
],
"see":[]
},
{
"id":"sinus-mastoid",
"region":"head",
"urgent":2,
"name":[
"Complications of sinusitis and otitis",
"Biến chứng viêm xoang và viêm tai"
],
"also":"viêm mô tế bào hốc mắt; áp xe dưới màng xương; viêm xương chũm",
"fig":"orbital cellulitis subperiosteal abscess CT",
"variants":[
{
"id":"orbital",
"exam":"ct-neck",
"name":[
"Orbital complication",
"Biến chứng hốc mắt"
],
"set":{
"sinuses":[
"Opacified {side} {ethmoid|maxillary|frontal|ethmoid and maxillary} sinuses. {Preseptal|Postseptal} swelling, {no subperiosteal collection|subperiosteal collection {size} mm}, globe {normal|displaced}.",
"Mờ xoang {sàng|hàm|trán|sàng và hàm} {side}. Phù nề {trước vách|sau vách}, {không có ổ tụ dịch dưới màng xương|ổ tụ dịch dưới màng xương {size} mm}, nhãn cầu {bình thường|bị đẩy lệch}."
],
"vessels":[
"Superior ophthalmic vein and cavernous sinus {patent|with thrombus}.",
"Tĩnh mạch mắt trên và xoang hang {thông|có huyết khối}."
]
},
"drop":[],
"end":[
[
"{side} {preseptal cellulitis|orbital cellulitis|subperiosteal abscess {size} mm}. Urgent ENT and eye consultation advised.",
"{Viêm mô tế bào trước vách|Viêm mô tế bào hốc mắt|Áp xe dưới màng xương {size} mm} bên {side}. Đề nghị hội chẩn tai mũi họng và mắt khẩn."
]
]
},
{
"id":"mastoid",
"exam":"ct-neck",
"name":[
"Mastoiditis",
"Viêm xương chũm cấp"
],
"set":{
"mastoid":[
"{side} mastoid and middle ear opacified, septa {intact|destroyed}, outer cortex {intact|broken}, {no collection|collection {size} mm} behind the ear.",
"Mờ xương chũm và tai giữa {side}, vách tế bào chũm {còn|bị phá hủy}, vỏ xương ngoài {còn|mất liên tục}, {không có ổ tụ dịch sau tai|ổ tụ dịch sau tai {size} mm}."
],
"vessels":[
"Sigmoid sinus {patent|with thrombus}. No intracranial collection.",
"Xoang sigma {thông|có huyết khối}. Không có ổ tụ dịch nội sọ."
]
},
"drop":[],
"end":[
[
"Acute {side} mastoiditis{| with abscess}{| and sigmoid sinus thrombosis}. Urgent ENT consultation advised.",
"Viêm xương chũm cấp {side}{| có áp xe}{| và huyết khối xoang sigma}. Đề nghị hội chẩn tai mũi họng khẩn."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Swollen eyelid with fever; or a pushed-out ear after otitis.",
"Sưng mi mắt kèm sốt; hoặc tai bị đẩy ra sau viêm tai giữa."
]
},
{
"kind":"epi",
"text":[
"Acute mastoiditis is the most common complication of acute otitis media.",
"Viêm xương chũm cấp là biến chứng hay gặp nhất của viêm tai giữa cấp."
],
"ref":"32073562",
"quote":"Acute mastoiditis is the most common complication of acute otitis media."
},
{
"kind":"trap",
"text":[
"Fluid in the mastoid alone is not mastoiditis: it accompanies every otitis.",
"Chỉ có dịch xương chũm chưa phải viêm xương chũm: dịch này đi kèm mọi viêm tai giữa."
]
},
{
"kind":"next",
"text":[
"Cellulitis is mostly treated without surgery; an orbital abscess or sinus thrombosis needs surgery.",
"Viêm mô tế bào phần lớn điều trị nội khoa; áp xe hốc mắt hoặc huyết khối xoang cần phẫu thuật."
],
"ref":"29859573",
"quote":"Pre-septal and post-septal cellulitis can generally be managed non-surgically"
}
],
"see":[]
},
{
"id":"lung-malformation",
"region":"chest",
"urgent":1,
"name":[
"Congenital lung malformation",
"Dị dạng phổi bẩm sinh"
],
"also":"CPAM; phổi biệt lập; khí phế thũng thùy bẩm sinh; nang phế quản",
"fig":"congenital pulmonary airway malformation CT",
"variants":[
{
"id":"cpam",
"exam":"ct-chest",
"name":[
"CPAM",
"Dị dạng nang tuyến phổi"
],
"set":{
"lungs":[
"Cystic lesion {size} mm in the {right|left} {upper|middle|lower} lobe, {one large cyst|several cysts|small cysts}, {no fluid level|fluid level}.",
"Tổn thương dạng nang {size} mm ở thùy {trên|giữa|dưới} phổi {phải|trái}, {một nang lớn|nhiều nang|nang nhỏ}, {không có|có} mức dịch."
],
"mediastinum":[
"No artery from the aorta to the lesion. Mediastinum {central|shifted}.",
"Không có động mạch từ động mạch chủ vào tổn thương. Trung thất {cân đối|lệch}."
],
"technique":[
"{After contrast|Without contrast}, paediatric low-dose protocol.",
"Chụp {sau tiêm thuốc cản quang|không tiêm thuốc}, quy trình liều thấp cho trẻ em."
]
},
"drop":[],
"end":[
[
"Probable congenital pulmonary airway malformation of the {right|left} {upper|middle|lower} lobe.",
"Nghĩ nhiều dị dạng đường dẫn khí phổi bẩm sinh thùy {trên|giữa|dưới} phổi {phải|trái}."
]
]
},
{
"id":"sequestration",
"exam":"ct-chest",
"name":[
"Sequestration",
"Phổi biệt lập"
],
"set":{
"lungs":[
"Mass {size} mm in the {right|left} lower lobe, {solid|with cysts}.",
"Khối {size} mm ở thùy dưới phổi {phải|trái}, {đặc|có nang}."
],
"mediastinum":[
"Feeding artery {d} mm from the {thoracic|abdominal} aorta, drainage into the {pulmonary|systemic} veins.",
"Động mạch nuôi {d} mm từ động mạch chủ {ngực|bụng}, dẫn lưu về tĩnh mạch {phổi|hệ thống}."
],
"technique":[
"{After contrast|Without contrast}, paediatric low-dose protocol.",
"Chụp {sau tiêm thuốc cản quang|không tiêm thuốc}, quy trình liều thấp cho trẻ em."
]
},
"drop":[],
"end":[
[
"Pulmonary sequestration, {intralobar|extralobar}.",
"Phổi biệt lập, thể {trong thùy|ngoài thùy}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Seen before birth, or pneumonia that returns at the same place.",
"Phát hiện trước sinh, hoặc viêm phổi tái phát cùng vị trí."
]
},
{
"kind":"epi",
"text":[
"Congenital lung malformations occur in 4 of 10,000 live births.",
"Dị dạng phổi bẩm sinh gặp ở 4 trên 10.000 trẻ sinh sống."
],
"ref":"37919294",
"quote":"CLMs occur in 4 out of 10,000 live births."
},
{
"kind":"trap",
"text":[
"Always look for an artery below the diaphragm: it must be known before surgery.",
"Luôn tìm động mạch nuôi dưới hoành: phải biết trước khi mổ."
]
},
{
"kind":"ddx",
"text":[
"Pneumatocele, diaphragmatic hernia, abscess, pleuropulmonary blastoma.",
"Bóng khí sau viêm phổi, thoát vị hoành, áp xe, u nguyên bào màng phổi phổi."
]
},
{
"kind":"next",
"text":[
"Surgery when there are symptoms. Without symptoms, experts still disagree.",
"Phẫu thuật khi có triệu chứng. Khi không triệu chứng, các chuyên gia chưa thống nhất."
],
"ref":"37919294",
"quote":"Although surgical treatment is the gold standard for symptomatic CLMs, a consensus on asymptomatic cases has not been reached."
}
],
"see":[]
},
{
"id":"vsd",
"region":"heart",
"urgent":2,
"name":[
"Ventricular septal defect",
"Thông liên thất"
],
"also":"TLT; VSD; lỗ thông quanh màng; phần cơ",
"fig":"ventricular septal defect echocardiography",
"variants":[
{
"id":"small",
"exam":"echo",
"name":[
"Restrictive",
"Lỗ nhỏ, hạn chế"
],
"set":{
"ventricular":[
"{Perimembranous|Muscular|Inlet|Doubly committed (subarterial)} defect {d} mm, left-to-right shunt, peak gradient {pg} mmHg.",
"Lỗ thông {phần quanh màng|phần cơ|phần nhận|dưới hai đại động mạch} {d} mm, luồng thông trái phải, chênh áp tối đa {pg} mmHg."
]
},
"drop":[],
"end":[
[
"Small restrictive ventricular septal defect {d} mm, no chamber dilatation, no pulmonary hypertension. Cardiology follow-up.",
"Thông liên thất lỗ nhỏ {d} mm, hạn chế, không giãn buồng tim, không tăng áp động mạch phổi. Theo dõi chuyên khoa tim mạch nhi."
]
]
},
{
"id":"large",
"exam":"echo",
"name":[
"Large, haemodynamically significant",
"Lỗ lớn, ảnh hưởng huyết động"
],
"set":{
"chambers":[
"Dilated left atrium and left ventricle: LVEDD {lv} mm (Z-score {z}), LA/Ao ratio {ratio}.",
"Giãn nhĩ trái và thất trái: đường kính thất trái cuối tâm trương {lv} mm (Z-score {z}), tỷ lệ LA/Ao {ratio}."
],
"ventricular":[
"{Perimembranous|Muscular|Inlet|Doubly committed (subarterial)} defect {d} mm, {left-to-right|bidirectional} shunt, peak gradient {pg} mmHg.",
"Lỗ thông {phần quanh màng|phần cơ|phần nhận|dưới hai đại động mạch} {d} mm, luồng thông {trái phải|hai chiều}, chênh áp tối đa {pg} mmHg."
],
"valves":[
"Aortic valve: {no prolapse|prolapse of a cusp}, regurgitation {none|mild|moderate|severe}.",
"Van động mạch chủ: {không sa lá van|có sa lá van}, {không hở|hở nhẹ|hở trung bình|hở nặng}."
],
"function":[
"Left ventricular ejection fraction {ef} %. Estimated systolic pulmonary artery pressure {pap} mmHg.",
"Phân suất tống máu thất trái {ef} %. Áp lực động mạch phổi tâm thu ước tính {pap} mmHg."
]
},
"drop":[],
"end":[
[
"Large ventricular septal defect {d} mm with left heart dilatation and {no|mild|moderate|severe} pulmonary hypertension. Early paediatric cardiology consultation advised.",
"Thông liên thất lỗ lớn {d} mm, giãn tim trái, {không tăng áp động mạch phổi|tăng áp động mạch phổi nhẹ|tăng áp động mạch phổi trung bình|tăng áp động mạch phổi nặng}. Đề nghị khám tim mạch nhi sớm."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Murmur after the first weeks; poor feeding, sweating and slow weight gain when the shunt is large.",
"Âm thổi sau vài tuần đầu; bú kém, vã mồ hôi, chậm tăng cân khi luồng thông lớn."
]
},
{
"kind":"ddx",
"text":[
"Atrioventricular septal defect, double outlet right ventricle, small muscular defects seen only in colour.",
"Kênh nhĩ thất, thất phải hai đường ra, lỗ cơ nhỏ chỉ thấy trên Doppler màu."
]
},
{
"kind":"trap",
"text":[
"In the first weeks, high lung resistance hides the size of the shunt: repeat the study.",
"Trong những tuần đầu, kháng lực phổi còn cao che lấp độ lớn luồng thông: hãy siêu âm lại."
]
},
{
"kind":"next",
"text":[
"Small muscular defects often close by themselves. Large ones need heart-failure treatment and closure.",
"Lỗ cơ nhỏ thường tự đóng. Lỗ lớn cần điều trị suy tim và đóng lỗ thông."
]
}
],
"see":[
"33327983"
]
},
{
"id":"asd",
"region":"heart",
"urgent":1,
"name":[
"Atrial septal defect",
"Thông liên nhĩ"
],
"also":"TLN; ASD lỗ thứ phát; PFO",
"fig":"atrial septal defect echocardiography",
"variants":[
{
"id":"secundum",
"exam":"echo",
"name":[
"Secundum defect",
"Lỗ thứ phát"
],
"set":{
"chambers":[
"Right atrium and right ventricle {not dilated|dilated}, {normal|paradoxical} septal movement.",
"Nhĩ phải và thất phải {không giãn|giãn}, vách liên thất di động {bình thường|nghịch thường}."
],
"atrial":[
"Secundum defect {d} mm, left-to-right shunt. Rims: aortic {r1} mm, inferior caval {r2} mm, posterior {r3} mm.",
"Lỗ thông lỗ thứ phát {d} mm, luồng thông trái phải. Gờ: phía động mạch chủ {r1} mm, phía tĩnh mạch chủ dưới {r2} mm, phía sau {r3} mm."
],
"situs":[
"Four pulmonary veins draining into the left atrium. Concordant connections.",
"Bốn tĩnh mạch phổi đổ về nhĩ trái. Các nối liền tương hợp."
]
},
"drop":[],
"end":[
[
"Secundum atrial septal defect {d} mm, {without|with} right heart dilatation.",
"Thông liên nhĩ lỗ thứ phát {d} mm, {không|có} giãn tim phải."
]
]
},
{
"id":"pfo",
"exam":"echo",
"name":[
"Patent foramen ovale",
"Còn lỗ bầu dục"
],
"set":{
"atrial":[
"Slit-like opening {d} mm at the oval fossa, small left-to-right shunt.",
"Khe hở {d} mm tại hố bầu dục, luồng thông trái phải nhỏ."
]
},
"drop":[],
"end":[
[
"Patent foramen ovale {d} mm, a frequent finding in infants.",
"Còn lỗ bầu dục {d} mm, hay gặp ở trẻ nhỏ."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Often found by a murmur or by chance.",
"Thường phát hiện nhờ âm thổi hoặc tình cờ."
]
},
{
"kind":"epi",
"text":[
"One of the most common heart defects in children.",
"Một trong những tật tim bẩm sinh hay gặp nhất ở trẻ em."
],
"ref":"31263827",
"quote":"Atrial septal defect (ASD) is one of the most common congenital heart diseases (CHDs) diagnosed in children."
},
{
"kind":"trap",
"text":[
"A dilated right heart without a visible defect: look for a sinus venosus defect and an abnormal pulmonary vein.",
"Tim phải giãn mà không thấy lỗ thông: hãy tìm lỗ thông xoang tĩnh mạch và tĩnh mạch phổi về bất thường."
]
},
{
"kind":"next",
"text":[
"Defects that overload the right heart should be closed.",
"Lỗ thông gây quá tải tim phải nên được đóng."
],
"ref":"14728003",
"quote":"Atrial septal defects that result in right atrial and ventricular volume overload should be closed if diagnosed in children and adolescents."
}
],
"see":[]
},
{
"id":"pda",
"region":"heart",
"urgent":2,
"name":[
"Patent ductus arteriosus",
"Còn ống động mạch"
],
"also":"PDA; ống động mạch non tháng",
"fig":"patent ductus arteriosus echocardiography",
"variants":[
{
"id":"preterm",
"exam":"echo",
"name":[
"Preterm baby",
"Trẻ non tháng"
],
"set":{
"arch":[
"Duct {d} mm at its pulmonary end, {left-to-right|bidirectional|right-to-left} shunt, peak velocity {vel} m/s, {pulsatile|restrictive} pattern. No coarctation.",
"Ống động mạch {d} mm ở đầu phổi, luồng thông {trái phải|hai chiều|phải trái}, vận tốc tối đa {vel} m/s, dạng {đập|hạn chế}. Không hẹp eo động mạch chủ."
],
"chambers":[
"LA/Ao ratio {ratio}. Left ventricle {not dilated|dilated}.",
"Tỷ lệ LA/Ao {ratio}. Thất trái {không giãn|giãn}."
],
"function":[
"Diastolic flow in the descending aorta {forward|absent|reversed}. Ejection fraction {ef} %.",
"Dòng tâm trương động mạch chủ xuống {xuôi dòng|mất|đảo ngược}. Phân suất tống máu {ef} %."
]
},
"drop":[],
"end":[
[
"Patent ductus arteriosus {d} mm, haemodynamically {not significant|significant}.",
"Còn ống động mạch {d} mm, {không ảnh hưởng|có ảnh hưởng} huyết động."
]
]
},
{
"id":"child",
"exam":"echo",
"name":[
"Older child",
"Trẻ lớn"
],
"set":{
"arch":[
"Duct: narrowest part {d} mm, ampulla {d2} mm, length {len} mm, continuous left-to-right shunt, peak gradient {pg} mmHg. No coarctation.",
"Ống động mạch: chỗ hẹp nhất {d} mm, đầu chủ {d2} mm, dài {len} mm, luồng thông trái phải liên tục, chênh áp {pg} mmHg. Không hẹp eo động mạch chủ."
],
"chambers":[
"Left atrium and left ventricle {dilated|not dilated}: LVEDD {lv} mm (Z-score {z}).",
"Nhĩ trái và thất trái {giãn|không giãn}: đường kính thất trái cuối tâm trương {lv} mm (Z-score {z})."
]
},
"drop":[],
"end":[
[
"Patent ductus arteriosus {d} mm. Consultation about closure by catheter advised.",
"Còn ống động mạch {d} mm. Đề nghị hội chẩn đóng ống qua thông tim."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Preterm baby who cannot be weaned from support; continuous murmur in a child.",
"Trẻ non tháng khó cai hỗ trợ hô hấp; âm thổi liên tục ở trẻ lớn."
]
},
{
"kind":"trap",
"text":[
"Exclude a duct-dependent heart defect before treatment to close the duct.",
"Loại trừ tật tim phụ thuộc ống trước khi điều trị đóng ống."
]
},
{
"kind":"next",
"text":[
"In preterm babies, early or preventive drug closure brings no benefit over waiting.",
"Ở trẻ non tháng, đóng ống bằng thuốc sớm hoặc dự phòng không có lợi hơn theo dõi."
],
"ref":"40288780",
"quote":"indicate the lack of benefits of prophylactic or early (<2 weeks of age) medical closure of PDA as compared with expectant management"
}
],
"see":[]
},
{
"id":"cyanotic",
"region":"heart",
"urgent":3,
"name":[
"Cyanotic heart disease: Fallot, transposition",
"Tim bẩm sinh tím: Fallot, chuyển vị đại động mạch"
],
"also":"TOF; TGA; tím sơ sinh",
"fig":"tetralogy of Fallot echocardiography",
"variants":[
{
"id":"tof",
"exam":"echo",
"name":[
"Tetralogy of Fallot",
"Tứ chứng Fallot"
],
"set":{
"ventricular":[
"Large malaligned defect {d} mm below the aorta, aorta overriding by {pct} %.",
"Lỗ thông liên thất rộng {d} mm dưới động mạch chủ, động mạch chủ cưỡi ngựa {pct} %."
],
"outflow":[
"Obstruction of the right ventricular outflow tract: infundibular {mild|severe|none}, valve ring {pv} mm (Z-score {z2}), peak gradient {pg} mmHg.",
"Hẹp đường thoát thất phải: {hẹp nhẹ phần phễu|hẹp nặng phần phễu|không hẹp phần phễu}, vòng van động mạch phổi {pv} mm (Z-score {z2}), chênh áp {pg} mmHg."
],
"chambers":[
"Right ventricular hypertrophy.",
"Phì đại thất phải."
],
"arch":[
"{Left|Right} aortic arch. Pulmonary branches: right {rpa} mm, left {lpa} mm. Duct {closed|open}.",
"Cung động mạch chủ bên {trái|phải}. Nhánh động mạch phổi: phải {rpa} mm, trái {lpa} mm. Ống động mạch {đã đóng|còn mở}."
],
"coronary":[
"{No coronary artery crossing the outflow tract|A coronary branch crosses the outflow tract}.",
"{Không có nhánh vành băng qua đường thoát|Có nhánh vành băng qua đường thoát}."
],
"valves":[
"Atrioventricular valves and aortic valve: normal.",
"Van nhĩ thất và van động mạch chủ: bình thường."
]
},
"drop":[],
"end":[
[
"Tetralogy of Fallot, peak gradient {pg} mmHg. Paediatric cardiac surgery consultation advised.",
"Tứ chứng Fallot, chênh áp {pg} mmHg. Đề nghị hội chẩn phẫu thuật tim nhi."
]
]
},
{
"id":"tga",
"exam":"echo",
"name":[
"Transposition of the great arteries",
"Chuyển vị đại động mạch"
],
"set":{
"situs":[
"Situs solitus. Concordant atrioventricular, discordant ventriculo-arterial connection: aorta from the right ventricle, pulmonary artery from the left ventricle.",
"Tạng thuận. Tương hợp nhĩ thất, bất tương hợp thất đại động mạch: động mạch chủ xuất phát từ thất phải, động mạch phổi từ thất trái."
],
"atrial":[
"Atrial communication {d} mm, {restrictive|not restrictive}.",
"Lỗ thông liên nhĩ {d} mm, {hạn chế|không hạn chế}."
],
"ventricular":[
"Ventricular septum {intact|with a defect {d2} mm}.",
"Vách liên thất {kín|có lỗ thông {d2} mm}."
],
"arch":[
"Duct {open {d3} mm|closed}. No coarctation.",
"Ống động mạch {còn mở {d3} mm|đã đóng}. Không hẹp eo."
],
"coronary":[
"Origin and course of the coronary arteries: {usual pattern|variant: {level}}.",
"Xuất phát và đường đi động mạch vành: {dạng thường gặp|biến thể: {level}}."
],
"outflow":[
"Left ventricular outflow tract {free|narrowed}.",
"Đường thoát thất trái {thông thoáng|hẹp}."
]
},
"drop":[],
"end":[
[
"Transposition of the great arteries, {intact ventricular septum|with a ventricular septal defect}. Emergency: keep the duct open, balloon septostomy to be discussed at once.",
"Chuyển vị đại động mạch, {vách liên thất kín|có thông liên thất}. Cấp cứu: giữ mở ống động mạch, hội chẩn phá vách liên nhĩ bằng bóng ngay."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Blue newborn that does not improve with oxygen; blue spells in an infant.",
"Trẻ sơ sinh tím không cải thiện khi thở oxy; cơn tím ở trẻ nhỏ."
]
},
{
"kind":"epi",
"text":[
"Tetralogy of Fallot: 3 of 10,000 live births, 7 to 10% of congenital heart defects.",
"Tứ chứng Fallot: 3 trên 10.000 trẻ sinh sống, chiếm 7 đến 10% tật tim bẩm sinh."
],
"ref":"19144126",
"quote":"This combination of lesions occurs in 3 of every 10,000 live births, and accounts for 7-10% of all congenital cardiac malformations."
},
{
"kind":"ddx",
"text":[
"Pulmonary atresia, tricuspid atresia, total anomalous pulmonary venous return, truncus arteriosus, persistent pulmonary hypertension.",
"Teo van động mạch phổi, teo van ba lá, bất thường tĩnh mạch phổi về tim toàn phần, thân chung động mạch, tăng áp phổi tồn tại sơ sinh."
]
},
{
"kind":"trap",
"text":[
"Follow each great artery to its branches: the pulmonary artery divides, the aorta gives the coronaries.",
"Theo dõi từng đại động mạch đến các nhánh: động mạch phổi chia đôi, động mạch chủ cho động mạch vành."
]
},
{
"kind":"next",
"text":[
"Prostaglandin before transport when the lesion depends on the duct. Treatment is surgical.",
"Dùng prostaglandin trước khi chuyển viện nếu tật phụ thuộc ống. Điều trị là phẫu thuật."
],
"ref":"19144126",
"quote":"usually provides sufficient information for planning of treatment, which is surgical"
}
],
"see":[]
},
{
"id":"coarctation",
"region":"heart",
"urgent":3,
"name":[
"Coarctation of the aorta",
"Hẹp eo động mạch chủ"
],
"also":"CoA; mạch bẹn yếu",
"fig":"coarctation aorta echocardiography children",
"variants":[
{
"id":"typical",
"exam":"echo",
"name":[
"Typical",
"Điển hình"
],
"set":{
"arch":[
"Isthmus {d} mm (Z-score {z2}), posterior shelf, peak gradient {pg} mmHg with a diastolic tail. Transverse arch {d2} mm. Duct {closed|open {d3} mm}.",
"Eo động mạch chủ {d} mm (Z-score {z2}), có gờ phía sau, chênh áp {pg} mmHg, dòng chảy kéo dài thì tâm trương. Quai ngang {d2} mm. Ống động mạch {đã đóng|còn mở {d3} mm}."
],
"valves":[
"Aortic valve {tricuspid|bicuspid}. Mitral valve normal.",
"Van động mạch chủ {ba lá|hai lá}. Van hai lá bình thường."
],
"chambers":[
"Left ventricular {hypertrophy|dilatation}.",
"{Phì đại|Giãn} thất trái."
],
"function":[
"Ejection fraction {ef} %. Abdominal aorta: {damped|pulsatile} flow.",
"Phân suất tống máu {ef} %. Động mạch chủ bụng: dòng chảy {giảm đập|đập bình thường}."
]
},
"drop":[],
"end":[
[
"Coarctation of the aorta, {preserved|reduced} left ventricular function. Urgent paediatric cardiology consultation advised.",
"Hẹp eo động mạch chủ, chức năng thất trái {bảo tồn|giảm}. Đề nghị hội chẩn tim mạch nhi khẩn."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Shock in the first 2 weeks when the duct closes; high blood pressure in the arms later.",
"Sốc trong 2 tuần đầu khi ống động mạch đóng; tăng huyết áp chi trên ở trẻ lớn."
]
},
{
"kind":"epi",
"text":[
"6 to 8% of all congenital heart disease.",
"Chiếm 6 đến 8% các bệnh tim bẩm sinh."
],
"ref":"30761242",
"quote":"It accounts for 6-8% of all congenital heart diseases."
},
{
"kind":"trap",
"text":[
"An open duct hides a coarctation: examine again after it closes.",
"Ống động mạch còn mở che lấp hẹp eo: hãy siêu âm lại sau khi ống đóng."
]
},
{
"kind":"next",
"text":[
"Newborn: prostaglandin, then surgery. Older child: surgery, balloon or stent.",
"Sơ sinh: prostaglandin rồi phẫu thuật. Trẻ lớn: phẫu thuật, nong bóng hoặc đặt stent."
],
"ref":"30761242",
"quote":"various management options like surgical treatment, transcatheter balloon angioplasty and transcatheter stent implantation are available"
}
],
"see":[]
},
{
"id":"avsd",
"region":"heart",
"urgent":2,
"name":[
"Atrioventricular septal defect",
"Kênh nhĩ thất"
],
"also":"thông sàn nhĩ thất; hội chứng Down",
"fig":"atrioventricular septal defect",
"variants":[
{
"id":"complete",
"exam":"echo",
"name":[
"Complete or partial",
"Toàn phần hoặc bán phần"
],
"set":{
"atrial":[
"Primum defect {d} mm.",
"Lỗ thông liên nhĩ lỗ nguyên phát {d} mm."
],
"ventricular":[
"{Inlet defect {d2} mm|No inlet defect}.",
"{Lỗ thông liên thất phần nhận {d2} mm|Không có lỗ thông liên thất phần nhận}."
],
"valves":[
"{Common atrioventricular valve|Two valve openings at the same level, cleft of the left valve}, regurgitation {mild|moderate|severe}.",
"{Van nhĩ thất chung|Hai lỗ van ngang mức, van bên trái có chẻ}, hở {nhẹ|trung bình|nặng}."
],
"chambers":[
"Ventricles {balanced|unbalanced}.",
"Hai thất {cân đối|không cân đối}."
],
"function":[
"Ejection fraction {ef} %. Estimated systolic pulmonary artery pressure {pap} mmHg.",
"Phân suất tống máu {ef} %. Áp lực động mạch phổi tâm thu ước tính {pap} mmHg."
]
},
"drop":[],
"end":[
[
"{Complete|Partial} atrioventricular septal defect, {balanced|unbalanced} ventricles. Paediatric cardiac surgery consultation advised.",
"Kênh nhĩ thất {toàn phần|bán phần}, hai thất {cân đối|không cân đối}. Đề nghị hội chẩn phẫu thuật tim nhi."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Examine every child with Down syndrome, even without a murmur.",
"Siêu âm tim cho mọi trẻ có hội chứng Down, kể cả khi không có âm thổi."
]
},
{
"kind":"next",
"text":[
"Complete form: surgery at 3 to 6 months of age.",
"Thể toàn phần: phẫu thuật lúc 3 đến 6 tháng tuổi."
],
"ref":"32583199",
"quote":"Surgery is recommended between 3 and 6 months of age."
}
],
"see":[]
},
{
"id":"pulmonary-stenosis",
"region":"heart",
"urgent":1,
"name":[
"Pulmonary valve stenosis",
"Hẹp van động mạch phổi"
],
"also":"PS; nong van",
"fig":"pulmonary valve stenosis echocardiography",
"variants":[
{
"id":"valve",
"exam":"echo",
"name":[
"Valvular",
"Tại van"
],
"set":{
"outflow":[
"Thick, doming pulmonary valve, ring {pv} mm (Z-score {z2}), peak gradient {pg} mmHg, mean {mg} mmHg. No infundibular obstruction.",
"Van động mạch phổi dày, mở dạng vòm, vòng van {pv} mm (Z-score {z2}), chênh áp tối đa {pg} mmHg, trung bình {mg} mmHg. Không hẹp phần phễu."
],
"chambers":[
"Right ventricular hypertrophy {none|mild|marked}.",
"{Không phì đại|Phì đại nhẹ|Phì đại rõ} thất phải."
],
"valves":[
"Atrioventricular valves and aortic valve: normal.",
"Van nhĩ thất và van động mạch chủ: bình thường."
]
},
"drop":[],
"end":[
[
"Pulmonary valve stenosis, {…|mild|moderate|severe}, peak gradient {pg} mmHg.",
"Hẹp van động mạch phổi, mức độ {…|nhẹ|trung bình|nặng}, chênh áp tối đa {pg} mmHg."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Systolic murmur in a well child; a blue newborn when it is critical.",
"Âm thổi tâm thu ở trẻ khỏe mạnh; trẻ sơ sinh tím khi hẹp nguy kịch."
]
},
{
"kind":"trap",
"text":[
"An open duct or a weak ventricle lowers the gradient.",
"Còn ống động mạch hoặc thất phải yếu làm giảm chênh áp."
]
},
{
"kind":"next",
"text":[
"Balloon dilatation is the treatment of choice for isolated valve stenosis.",
"Nong van bằng bóng là lựa chọn hàng đầu cho hẹp van đơn thuần."
],
"ref":"10159512",
"quote":"is the treatment of choice for the treatment of isolated valvular pulmonary stenosis in the infant, child, and adolescent"
}
],
"see":[]
},
{
"id":"kawasaki",
"region":"heart",
"urgent":3,
"name":[
"Kawasaki disease, coronary arteries",
"Bệnh Kawasaki, động mạch vành"
],
"also":"giãn động mạch vành; phình mạch vành; MIS-C",
"fig":"kawasaki disease coronary aneurysm",
"variants":[
{
"id":"coronary",
"exam":"echo",
"name":[
"Coronary assessment",
"Đánh giá mạch vành"
],
"set":{
"coronary":[
"LMCA {lm} mm (Z {z1}), LAD {lad} mm (Z {z2}), RCA {rca} mm (Z {z3}). {No aneurysm|Dilatation only|Aneurysm {d} mm of the {left anterior descending|right coronary} artery}. {No thrombus|Thrombus seen}.",
"Thân chung {lm} mm (Z {z1}), liên thất trước {lad} mm (Z {z2}), vành phải {rca} mm (Z {z3}). {Không phình|Chỉ giãn|Phình {d} mm ở động mạch {liên thất trước|vành phải}}. {Không có|Có} huyết khối."
],
"valves":[
"{No mitral regurgitation|Mild mitral regurgitation|Moderate mitral regurgitation}.",
"{Không hở van hai lá|Hở van hai lá nhẹ|Hở van hai lá trung bình}."
],
"function":[
"Ejection fraction {ef} %.",
"Phân suất tống máu {ef} %."
],
"pericardium":[
"{No pericardial effusion|Pericardial effusion {depth} mm}.",
"{Không có tràn dịch màng ngoài tim|Tràn dịch màng ngoài tim {depth} mm}."
]
},
"drop":[],
"end":[
[
"Coronary arteries {normal|dilated, Z-score 2 to under 2.5|with a small aneurysm, Z-score 2.5 to under 5|with a medium aneurysm, Z-score 5 to under 10|with a giant aneurysm, Z-score 10 or more}. Repeat echocardiography as scheduled.",
"Động mạch vành {bình thường|giãn, Z-score 2 đến dưới 2,5|phình nhỏ, Z-score 2,5 đến dưới 5|phình vừa, Z-score 5 đến dưới 10|phình khổng lồ, Z-score từ 10}. Siêu âm tim lại theo lịch."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Fever of 5 days or more with red eyes and lips, rash, swollen hands and feet, neck node. Incomplete forms are frequent in infants.",
"Sốt từ 5 ngày kèm mắt đỏ, môi đỏ, phát ban, sưng nề bàn tay chân, hạch cổ. Thể không điển hình hay gặp ở trẻ nhỏ."
]
},
{
"kind":"trap",
"text":[
"A normal first study does not exclude the disease. Always give the Z-score, not only millimetres.",
"Siêu âm lần đầu bình thường không loại trừ bệnh. Luôn ghi Z-score, không chỉ milimét."
]
},
{
"kind":"next",
"text":[
"Immunoglobulin early, best within 10 days of fever. Echocardiography at diagnosis, after 1 to 2 weeks and after 4 to 6 weeks.",
"Truyền immunoglobulin sớm, tốt nhất trong 10 ngày đầu của sốt. Siêu âm tim lúc chẩn đoán, sau 1 đến 2 tuần và sau 4 đến 6 tuần."
]
}
],
"see":[
"37762250"
]
},
{
"id":"pericardial",
"region":"heart",
"urgent":3,
"name":[
"Pericardial effusion and tamponade",
"Tràn dịch màng ngoài tim, chèn ép tim"
],
"also":"TDMT; tamponade",
"fig":"pericardial effusion children echocardiography",
"variants":[
{
"id":"effusion",
"exam":"echo",
"name":[
"Effusion",
"Tràn dịch"
],
"set":{
"pericardium":[
"Pericardial effusion {depth} mm in diastole, {around the whole heart|localised}, {clear|with strands}.",
"Tràn dịch màng ngoài tim {depth} mm thì tâm trương, {toàn bộ|khu trú}, {dịch trong|có sợi fibrin}."
],
"chambers":[
"Right atrium and right ventricle: {no collapse|collapse in diastole}. Inferior vena cava {normal|dilated without respiratory change}.",
"Nhĩ phải và thất phải: {không xẹp|xẹp thì tâm trương}. Tĩnh mạch chủ dưới {bình thường|giãn, không thay đổi theo hô hấp}."
],
"function":[
"Ejection fraction {ef} %. Mitral inflow variation with breathing {pct} %.",
"Phân suất tống máu {ef} %. Biến thiên dòng qua van hai lá theo hô hấp {pct} %."
]
},
"drop":[],
"end":[
[
"Pericardial effusion {depth} mm, {no sign of tamponade|signs of tamponade: immediate drainage, the team was informed at {time}}.",
"Tràn dịch màng ngoài tim {depth} mm, {chưa có dấu hiệu chèn ép|có dấu hiệu chèn ép tim: dẫn lưu ngay, đã báo bác sĩ điều trị lúc {time}}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Chest pain, fast heart rate, muffled heart sounds; also after heart surgery or with a central catheter in a newborn.",
"Đau ngực, tim nhanh, tiếng tim mờ; cũng gặp sau mổ tim hoặc ở trẻ sơ sinh có catheter trung tâm."
]
},
{
"kind":"trap",
"text":[
"Tamponade depends on how fast the fluid came, not on how much there is.",
"Chèn ép tim phụ thuộc tốc độ tích dịch, không phụ thuộc lượng dịch."
]
},
{
"kind":"ddx",
"text":[
"Pleural effusion, epicardial fat, tuberculosis, lupus, leukaemia.",
"Tràn dịch màng phổi, mỡ thượng tâm mạc, lao, lupus, bạch cầu cấp."
]
},
{
"kind":"next",
"text":[
"Tamponade is a clinical diagnosis: drain without waiting for more tests.",
"Chèn ép tim là chẩn đoán lâm sàng: dẫn lưu ngay, không chờ thêm xét nghiệm."
]
}
],
"see":[
"36749541"
]
},
{
"id":"pphn",
"region":"heart",
"urgent":3,
"name":[
"Persistent pulmonary hypertension of the newborn",
"Tăng áp phổi tồn tại ở trẻ sơ sinh"
],
"also":"PPHN; tím sơ sinh; shunt phải trái",
"fig":"persistent pulmonary hypertension newborn echocardiography",
"variants":[
{
"id":"typical",
"exam":"echo",
"name":[
"Typical",
"Điển hình"
],
"set":{
"situs":[
"Normal connections, pulmonary veins draining into the left atrium.",
"Các nối liền bình thường, tĩnh mạch phổi đổ về nhĩ trái."
],
"atrial":[
"Shunt through the oval foramen {right to left|bidirectional}.",
"Luồng thông qua lỗ bầu dục {phải trái|hai chiều}."
],
"arch":[
"Duct {d} mm, {right-to-left|bidirectional} shunt.",
"Ống động mạch {d} mm, luồng thông {phải trái|hai chiều}."
],
"function":[
"Systolic pulmonary artery pressure {pap} mmHg from tricuspid regurgitation. Septum {flattened|bowing to the left}. Right ventricular function {normal|reduced}.",
"Áp lực động mạch phổi tâm thu {pap} mmHg theo dòng hở van ba lá. Vách liên thất {dẹt|lồi sang trái}. Chức năng thất phải {bình thường|giảm}."
],
"chambers":[
"Right atrium and right ventricle {dilated|not dilated}.",
"Nhĩ phải và thất phải {giãn|không giãn}."
],
"valves":[
"Tricuspid regurgitation {mild|moderate|severe}. Other valves normal.",
"Hở van ba lá {nhẹ|trung bình|nặng}. Các van khác bình thường."
]
},
"drop":[],
"end":[
[
"Persistent pulmonary hypertension of the newborn, no structural heart disease seen.",
"Tăng áp phổi tồn tại ở trẻ sơ sinh, chưa thấy bất thường cấu trúc tim."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Term newborn with severe low oxygen, after meconium aspiration, infection, asphyxia or diaphragmatic hernia.",
"Trẻ đủ tháng giảm oxy máu nặng, sau hít phân su, nhiễm trùng, ngạt hoặc thoát vị hoành."
]
},
{
"kind":"trap",
"text":[
"Exclude total anomalous pulmonary venous return: see at least one vein enter the left atrium.",
"Loại trừ bất thường tĩnh mạch phổi về tim toàn phần: phải thấy ít nhất một tĩnh mạch đổ vào nhĩ trái."
]
},
{
"kind":"next",
"text":[
"Oxygen, gentle ventilation, support of blood pressure, inhaled nitric oxide; ECMO centre when these fail.",
"Oxy, thông khí nhẹ nhàng, nâng huyết áp, hít khí NO; chuyển trung tâm ECMO khi thất bại."
]
}
],
"see":[
"34353582"
]
},
{
"id":"ir-intussusception",
"region":"intervention",
"urgent":3,
"name":[
"Reduction of intussusception",
"Tháo lồng ruột"
],
"also":"tháo lồng bằng hơi; bơm hơi đại tràng; tháo lồng bằng nước",
"fig":"intussusception pneumatic reduction",
"variants":[
{
"id":"success",
"exam":"ir",
"name":[
"Successful",
"Thành công"
],
"set":{
"consent":[
"Ileocolic intussusception confirmed by ultrasound. No peritonitis, no free air, child stable, surgeon informed, venous line in place.",
"Lồng ruột hồi đại tràng đã xác định trên siêu âm. Không viêm phúc mạc, không khí tự do, trẻ ổn định, đã báo phẫu thuật viên, có đường truyền tĩnh mạch."
],
"procedure":[
"{Air|Saline} reduction under {ultrasound|fluoroscopic} guidance, maximum pressure {pres} mmHg, {n} attempts, total {time2} minutes.",
"Tháo lồng bằng {hơi|nước muối} dưới hướng dẫn {siêu âm|màn tăng sáng}, áp lực tối đa {pres} mmHg, {n} lần, tổng thời gian {time2} phút."
],
"result":[
"Intussusception reduced, {air|fluid} passed freely into the ileum. No residual mass on ultrasound.",
"Đã tháo lồng, {hơi|dịch} qua hồi tràng dễ dàng. Siêu âm kiểm tra không còn khối lồng."
],
"anaesthesia":[
"{No sedation|Sedation|General anaesthesia}.",
"{Không an thần|An thần|Gây mê toàn thân}."
]
},
"drop":[],
"end":[
[
"Successful reduction of ileocolic intussusception. Observe, feed again when awake, repeat ultrasound if pain returns.",
"Tháo lồng ruột hồi đại tràng thành công. Theo dõi, cho ăn lại khi tỉnh, siêu âm lại nếu đau trở lại."
]
]
},
{
"id":"failed",
"exam":"ir",
"name":[
"Not reduced or perforated",
"Không tháo được hoặc thủng"
],
"set":{
"procedure":[
"{Air|Saline} reduction under {ultrasound|fluoroscopic} guidance, maximum pressure {pres} mmHg, {n} attempts.",
"Tháo lồng bằng {hơi|nước muối} dưới hướng dẫn {siêu âm|màn tăng sáng}, áp lực tối đa {pres} mmHg, {n} lần."
],
"result":[
"Intussusception stopped at {level}.",
"Khối lồng dừng tại {level}."
],
"complication":[
"{No perforation|Perforation: pressure released at once, abdomen decompressed with a needle at {time}}.",
"{Không thủng ruột|Thủng ruột: đã xả áp ngay, chọc kim giải áp ổ bụng lúc {time}}."
],
"anaesthesia":[
"{No sedation|Sedation|General anaesthesia}.",
"{Không an thần|An thần|Gây mê toàn thân}."
]
},
"drop":[],
"end":[
[
"Reduction {incomplete|stopped because of perforation}. Transfer to surgery at {time}.",
"Tháo lồng {không thành công|phải ngừng do thủng ruột}. Chuyển phẫu thuật lúc {time}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Contraindications: peritonitis, free air, shock that does not respond.",
"Chống chỉ định: viêm phúc mạc, khí tự do, sốc chưa đáp ứng điều trị."
]
},
{
"kind":"epi",
"text":[
"Ultrasound-guided saline reduction in infants, meta-analysis: success 80%, recurrence 8%, perforation 2%.",
"Tháo lồng bằng nước dưới siêu âm ở trẻ nhỏ, theo phân tích gộp: thành công 80%, tái phát 8%, thủng 2%."
],
"ref":"42536183",
"quote":"The pooled success rate was 80%, the recurrence rate was 8%, and the perforation rate was 2%."
},
{
"kind":"trap",
"text":[
"Keep a needle ready to release tension air in the abdomen. A swollen valve can look like residual intussusception.",
"Luôn có sẵn kim để giải áp khí ổ bụng. Van hồi manh tràng phù nề có thể giống còn lồng."
]
},
{
"kind":"next",
"text":[
"When the child is stable and part of it moved, a delayed second attempt can be discussed with the surgeon.",
"Khi trẻ ổn định và khối lồng đã di chuyển một phần, có thể bàn với phẫu thuật viên về lần tháo thứ hai sau đó."
]
}
],
"see":[]
},
{
"id":"ir-drainage",
"region":"intervention",
"urgent":2,
"name":[
"Drainage of an abscess or collection",
"Dẫn lưu áp xe, ổ tụ dịch"
],
"also":"dẫn lưu qua da; pigtail; áp xe ruột thừa; áp xe gan",
"fig":"percutaneous abscess drainage children",
"variants":[
{
"id":"drain",
"exam":"ir",
"name":[
"Catheter placed",
"Đặt ống dẫn lưu"
],
"set":{
"procedure":[
"{Transabdominal|Transgluteal|Transrectal|Intercostal} access under {ultrasound|ultrasound and fluoroscopic|CT} guidance. {F} F pigtail catheter placed by the {Seldinger|trocar} technique.",
"Đường vào {qua thành bụng|qua mông|qua trực tràng|qua khoang liên sườn} dưới hướng dẫn {siêu âm|siêu âm và màn tăng sáng|CLVT}. Đặt ống đuôi heo {F} F theo kỹ thuật {Seldinger|trocar}."
],
"result":[
"{vol} ml of {pus|cloudy fluid|clear fluid} drained, sample sent for culture. Residual collection {size} mm. Catheter fixed, connected to gravity drainage.",
"Dẫn lưu {vol} ml {mủ|dịch đục|dịch trong}, đã gửi mẫu cấy. Ổ tụ dịch còn lại {size} mm. Cố định ống, nối dẫn lưu trọng lực."
]
},
"drop":[],
"end":[
[
"Drainage of the {appendiceal|liver|pelvic|psoas} collection with a {F} F catheter. Flush with saline, record the daily output, ultrasound before removal.",
"Dẫn lưu ổ tụ dịch {ruột thừa|gan|tiểu khung|cơ thắt lưng chậu} bằng ống {F} F. Bơm rửa bằng nước muối, ghi lượng dịch mỗi ngày, siêu âm trước khi rút."
]
]
},
{
"id":"aspiration",
"exam":"ir",
"name":[
"Needle aspiration",
"Chọc hút bằng kim"
],
"set":{
"procedure":[
"Aspiration with a {G} G needle under ultrasound guidance.",
"Chọc hút bằng kim {G} G dưới hướng dẫn siêu âm."
],
"result":[
"{vol} ml of {pus|cloudy fluid|clear fluid} removed, sample sent for culture.",
"Hút {vol} ml {mủ|dịch đục|dịch trong}, đã gửi mẫu cấy."
]
},
"drop":[],
"end":[
[
"Aspiration of a collection at {level}, {vol} ml.",
"Chọc hút ổ tụ dịch tại {level}, {vol} ml."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Walled collection, usually over 3 cm, that does not respond to antibiotics.",
"Ổ tụ dịch có vỏ, thường trên 3 cm, không đáp ứng kháng sinh."
]
},
{
"kind":"epi",
"text":[
"Appendicitis is the most frequent reason for abdominal drainage in paediatric intervention.",
"Viêm ruột thừa là lý do thường gặp nhất của dẫn lưu ổ bụng trong can thiệp nhi khoa."
],
"ref":"14767853",
"quote":"the most frequent indication for abdominal drainage encountered in pediatric interventional radiology"
},
{
"kind":"trap",
"text":[
"Check clotting and platelets, and look for bowel on the path with compression.",
"Kiểm tra đông máu, tiểu cầu, và ấn đầu dò để tìm quai ruột trên đường chọc."
]
},
{
"kind":"next",
"text":[
"Remove the catheter when the output is under 10 to 20 ml a day, the child is well and the cavity has closed.",
"Rút ống khi dịch dưới 10 đến 20 ml mỗi ngày, trẻ ổn và ổ tụ dịch đã xẹp."
]
}
],
"see":[]
},
{
"id":"ir-chestdrain",
"region":"intervention",
"urgent":2,
"name":[
"Chest drain",
"Dẫn lưu màng phổi"
],
"also":"mủ màng phổi; urokinase; tràn khí",
"fig":"empyema chest drain children fibrinolytic",
"variants":[
{
"id":"drain",
"exam":"ir",
"name":[
"Drain placed",
"Đặt ống dẫn lưu"
],
"set":{
"procedure":[
"Ultrasound-guided puncture in the {side} {midaxillary|posterior axillary} line, intercostal space {n}, above the rib. {F} F catheter by the Seldinger technique.",
"Chọc dưới hướng dẫn siêu âm ở đường nách {giữa|sau} bên {side}, khoang liên sườn {n}, sát bờ trên xương sườn. Đặt ống {F} F theo kỹ thuật Seldinger."
],
"result":[
"{vol} ml of {clear fluid|pus|cloudy fluid|air} drained, samples sent. {No fibrinolytic given|First dose of fibrinolytic given}.",
"Dẫn lưu {vol} ml {dịch trong|mủ|dịch đục|khí}, đã gửi xét nghiệm. {Chưa dùng tiêu sợi huyết|Đã bơm liều tiêu sợi huyết đầu tiên}."
],
"complication":[
"No pneumothorax on the check film.",
"Phim kiểm tra không có tràn khí."
]
},
"drop":[],
"end":[
[
"{side} pleural drain {F} F placed under ultrasound guidance.",
"Đặt dẫn lưu màng phổi {side} {F} F dưới hướng dẫn siêu âm."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Large or complex effusion with breathing difficulty or continuing fever.",
"Tràn dịch nhiều hoặc phức tạp gây khó thở hoặc còn sốt."
]
},
{
"kind":"epi",
"text":[
"Image-guided drainage was successful in 94% of cases in one series.",
"Dẫn lưu dưới hướng dẫn hình ảnh thành công 94% trong một loạt ca."
],
"ref":"7587425",
"quote":"Drainage was successful in 111 cases (94%)."
},
{
"kind":"trap",
"text":[
"Stop drainage for a while after a large volume, to avoid re-expansion oedema.",
"Tạm kẹp ống sau khi ra nhiều dịch để tránh phù phổi do tái nở."
]
},
{
"kind":"next",
"text":[
"Thoracoscopy when drainage and fibrinolytics fail.",
"Nội soi lồng ngực khi dẫn lưu và tiêu sợi huyết thất bại."
]
}
],
"see":[]
},
{
"id":"ir-sclerotherapy",
"region":"intervention",
"urgent":1,
"name":[
"Sclerotherapy of a venous or lymphatic malformation",
"Tiêm xơ dị dạng tĩnh mạch, bạch mạch"
],
"also":"sclerotherapy; bleomycin; doxycycline; STS",
"fig":"sclerotherapy venous malformation children",
"variants":[
{
"id":"venous",
"exam":"ir",
"name":[
"Venous malformation",
"Dị dạng tĩnh mạch"
],
"set":{
"procedure":[
"Direct puncture of the malformation at {level} with {n} needles under ultrasound guidance. Contrast injection: drainage type Puig {I|II|III|IV}. {No outflow control|Manual compression|Tourniquet} during injection.",
"Chọc trực tiếp dị dạng tại {level} bằng {n} kim dưới hướng dẫn siêu âm. Bơm thuốc cản quang: dẫn lưu Puig loại {I|II|III|IV}. {Không cần kiểm soát dẫn lưu|Ép bằng tay|Garô} khi bơm thuốc."
],
"result":[
"{Sodium tetradecyl sulfate foam|Polidocanol foam|Bleomycin} {vol} ml injected, within the weight-based limit. No extravasation.",
"Bơm {bọt natri tetradecyl sulfat|bọt polidocanol|bleomycin} {vol} ml, trong giới hạn liều theo cân nặng. Không thoát thuốc ra ngoài."
],
"complication":[
"Skin and distal circulation normal at the end.",
"Cuối thủ thuật, da và tuần hoàn ngoại vi bình thường."
]
},
"drop":[],
"end":[
[
"Sclerotherapy of a venous malformation at {level}, session {n2}. Next review in {4|6|8} weeks.",
"Tiêm xơ dị dạng tĩnh mạch vùng {level}, đợt {n2}. Tái khám sau {4|6|8} tuần."
]
]
},
{
"id":"lymphatic",
"exam":"ir",
"name":[
"Lymphatic malformation",
"Dị dạng bạch mạch"
],
"set":{
"procedure":[
"Puncture of {n} cysts at {level} under ultrasound guidance, {needles|pigtail catheter}. {vol} ml of {clear|bloody} fluid removed.",
"Chọc {n} nang tại {level} dưới hướng dẫn siêu âm, dùng {kim|ống đuôi heo}. Hút {vol} ml dịch {trong|lẫn máu}."
],
"result":[
"{Doxycycline|Bleomycin|Sodium tetradecyl sulfate} {dose} mg injected, within the weight-based limit, dwell time {time2} minutes.",
"Bơm {doxycycline|bleomycin|natri tetradecyl sulfat} {dose} mg, trong giới hạn liều theo cân nặng, lưu {time2} phút."
]
},
"drop":[],
"end":[
[
"Sclerotherapy of a {macrocystic|mixed} lymphatic malformation at {level}, session {n2}.",
"Tiêm xơ dị dạng bạch mạch thể {nang lớn|hỗn hợp} vùng {level}, đợt {n2}."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Plan it in a multidisciplinary meeting, with MRI and clotting tests.",
"Lập kế hoạch qua hội chẩn đa chuyên khoa, có CHT và xét nghiệm đông máu."
]
},
{
"kind":"epi",
"text":[
"Head and neck lymphatic malformations: complete cure in about half, 53% of macrocystic and 35% of microcystic lesions.",
"Dị dạng bạch mạch đầu cổ: khỏi hoàn toàn khoảng một nửa, 53% ở thể nang lớn và 35% ở thể nang nhỏ."
],
"ref":"31734224",
"quote":"The overall rate of complete cure of any pathologic type of LM after percutaneous sclerotherapy with any agent was 50.5% … Macrocystic lesions had a cure rate of 53.1% compared with cure rates of 35.1% for microcystic lesions"
},
{
"kind":"trap",
"text":[
"Swelling near the airway peaks after hours: plan observation. Look up the dose limit of each drug every time.",
"Sưng nề gần đường thở tăng tối đa sau nhiều giờ: phải lên kế hoạch theo dõi. Luôn tra giới hạn liều của từng thuốc."
]
},
{
"kind":"next",
"text":[
"Pain relief, compression garment for venous lesions, clinical and ultrasound review.",
"Giảm đau, băng ép với tổn thương tĩnh mạch, khám và siêu âm lại."
]
}
],
"see":[]
},
{
"id":"ir-access",
"region":"intervention",
"urgent":1,
"name":[
"Central venous access, PICC",
"Đặt catheter tĩnh mạch trung tâm, PICC"
],
"also":"đường truyền trung tâm; port",
"fig":"PICC tip position children",
"variants":[
{
"id":"picc",
"exam":"ir",
"name":[
"Catheter placed",
"Đã đặt catheter"
],
"set":{
"procedure":[
"{side} {basilic|cephalic|internal jugular|femoral|great saphenous} vein punctured under ultrasound guidance, first pass {yes|no}. {F} F {single|double}-lumen catheter, {len} cm in the vein.",
"Chọc tĩnh mạch {nền|đầu|cảnh trong|đùi|hiển lớn} {side} dưới hướng dẫn siêu âm, {thành công ngay lần đầu|phải chọc nhiều lần}. Catheter {F} F {một|hai} nòng, chiều dài trong lòng mạch {len} cm."
],
"result":[
"Tip at the {junction of the superior vena cava and right atrium|inferior vena cava above the diaphragm}, confirmed by {fluoroscopy|ultrasound|radiograph}. Free blood return.",
"Đầu catheter ở {chỗ nối tĩnh mạch chủ trên và nhĩ phải|tĩnh mạch chủ dưới trên cơ hoành}, xác nhận bằng {màn tăng sáng|siêu âm|X-quang}. Máu trào ngược tốt."
]
},
"drop":[],
"end":[
[
"{side} central venous catheter in correct position, ready for use.",
"Catheter tĩnh mạch trung tâm {side} đúng vị trí, có thể sử dụng."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Long treatment, parenteral nutrition, chemotherapy or difficult veins.",
"Điều trị dài ngày, nuôi ăn tĩnh mạch, hóa trị hoặc khó lấy ven."
]
},
{
"kind":"trap",
"text":[
"In a newborn the tip must stay outside the heart: it can perforate and cause tamponade.",
"Ở trẻ sơ sinh, đầu catheter phải nằm ngoài tim: có thể gây thủng và chèn ép tim."
]
},
{
"kind":"next",
"text":[
"Remove it as soon as it is no longer needed.",
"Rút catheter ngay khi không còn cần."
]
}
],
"see":[
"36220149"
]
},
{
"id":"ir-biopsy",
"region":"intervention",
"urgent":1,
"name":[
"Image-guided biopsy",
"Sinh thiết dưới hướng dẫn hình ảnh"
],
"also":"sinh thiết gan; sinh thiết thận; sinh thiết u",
"fig":"percutaneous biopsy children ultrasound guided",
"variants":[
{
"id":"biopsy",
"exam":"ir",
"name":[
"Biopsy",
"Sinh thiết"
],
"set":{
"consent":[
"Platelets {plt} G/L, INR {inr}, blood pressure controlled.",
"Tiểu cầu {plt} G/L, INR {inr}, huyết áp ổn định."
],
"procedure":[
"Coaxial {G} G needle into the {liver|{side} kidney|mass at {level}} under ultrasound guidance, {n} cores of {len} mm.",
"Kim đồng trục {G} G vào {gan|thận {side}|khối tại {level}} dưới hướng dẫn siêu âm, lấy {n} mẫu dài {len} mm."
],
"result":[
"Samples sent for histology{| and fresh tissue for molecular tests}. {Track plugged with gelatin|Track not plugged}.",
"Gửi mẫu giải phẫu bệnh{| và mô tươi để xét nghiệm phân tử}. {Có|Không} bít đường chọc bằng gelatin."
],
"complication":[
"Ultrasound after 10 minutes: {no haematoma|haematoma {size} mm}.",
"Siêu âm sau 10 phút: {không có tụ máu|tụ máu {size} mm}."
]
},
"drop":[],
"end":[
[
"Ultrasound-guided biopsy of the {liver|{side} kidney|mass at {level}}. Bed rest and monitoring for {4|6|24} hours.",
"Sinh thiết {gan|thận {side}|khối tại {level}} dưới hướng dẫn siêu âm. Nằm nghỉ và theo dõi {4|6|24} giờ."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"The question for the pathologist should be clear before the needle goes in.",
"Cần xác định rõ câu hỏi cho nhà giải phẫu bệnh trước khi chọc kim."
]
},
{
"kind":"epi",
"text":[
"Overall bleeding after image-guided liver biopsy was below 2% in this review.",
"Tỷ lệ chảy máu chung sau sinh thiết gan dưới hướng dẫn hình ảnh dưới 2% trong bài tổng quan này."
],
"ref":"30644369",
"quote":"The overall rate of bleeding was, however, found to be less than 2%."
},
{
"kind":"trap",
"text":[
"For a possible cancer, the treating centre decides on the path of the needle.",
"Khi nghi ung thư, trung tâm điều trị quyết định đường chọc."
]
},
{
"kind":"next",
"text":[
"Fever, pain or a falling blood count: repeat the ultrasound at once.",
"Sốt, đau hoặc tụt huyết sắc tố: siêu âm lại ngay."
]
}
],
"see":[]
},
{
"id":"ir-embolisation",
"region":"intervention",
"urgent":3,
"name":[
"Embolisation",
"Nút mạch"
],
"also":"nút động mạch phế quản; ho ra máu; chấn thương lách; dị dạng động tĩnh mạch",
"fig":"embolization children angiography",
"variants":[
{
"id":"arterial",
"exam":"ir",
"name":[
"Arterial embolisation",
"Nút động mạch"
],
"set":{
"procedure":[
"{side} femoral artery, {F} F sheath, ultrasound-guided puncture. Angiography of the {bronchial|splenic|hepatic|renal} artery: {hypertrophied vessels with a blush|active bleeding|pseudoaneurysm {d} mm|arteriovenous fistula}.",
"Chọc động mạch đùi {side} dưới siêu âm, ống mở đường {F} F. Chụp động mạch {phế quản|lách|gan|thận}: {mạch phì đại, ngấm thuốc bất thường|đang chảy máu|giả phình {d} mm|thông động tĩnh mạch}."
],
"result":[
"Embolisation with {particles {um} µm|coils|gelatin sponge|glue} through a microcatheter. Final angiogram: abnormal flow stopped, no branch to the spinal cord involved.",
"Nút mạch bằng {hạt {um} µm|coil|gelatin|keo sinh học} qua vi ống thông. Chụp kiểm tra: hết dòng bất thường, không có nhánh nuôi tủy sống liên quan."
],
"complication":[
"Puncture site closed by compression, foot pulses present.",
"Ép tay cầm máu vị trí chọc, mạch bàn chân rõ."
],
"dose":[
"Fluoroscopy time {time} s, dose-area product {dap}, contrast {vol} ml ({mlkg} ml/kg).",
"Thời gian chiếu {time} giây, tích số liều diện tích {dap}, thuốc cản quang {vol} ml ({mlkg} ml/kg)."
]
},
"drop":[],
"end":[
[
"Embolisation of the {bronchial|splenic|hepatic|renal} artery, immediate success.",
"Nút động mạch {phế quản|lách|gan|thận}, thành công ngay."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Bleeding that continues in spite of treatment, or a planned vascular lesion.",
"Chảy máu tiếp diễn dù đã điều trị, hoặc tổn thương mạch có kế hoạch."
]
},
{
"kind":"epi",
"text":[
"Bronchial arteries are the source in 90 to 95% of cases of haemoptysis.",
"Động mạch phế quản là nguồn chảy máu ở 90 đến 95% trường hợp ho ra máu."
],
"ref":"39128986",
"quote":"account for 90-95% cases of hemoptysis due to their systemic pressure levels"
},
{
"kind":"trap",
"text":[
"Look for a spinal artery before embolising a bronchial artery. Count contrast and flush volume per kilogram.",
"Tìm động mạch tủy trước khi nút động mạch phế quản. Tính lượng thuốc cản quang và dịch bơm rửa theo cân nặng."
]
},
{
"kind":"next",
"text":[
"Pulses of the limb, temperature and pain every hour at first.",
"Theo dõi mạch chi, nhiệt độ và đau mỗi giờ trong thời gian đầu."
]
}
],
"see":[]
},
{
"id":"ir-biliary",
"region":"intervention",
"urgent":2,
"name":[
"Biliary drainage and dilatation",
"Dẫn lưu và nong đường mật"
],
"also":"PTBD; PTC; hẹp miệng nối sau ghép gan",
"fig":"percutaneous transhepatic biliary drainage children",
"variants":[
{
"id":"ptbd",
"exam":"ir",
"name":[
"Transhepatic drainage",
"Dẫn lưu xuyên gan qua da"
],
"set":{
"procedure":[
"Puncture of a {segment II|segment III|segment VI|segment VII} duct under ultrasound guidance. Cholangiogram: {stricture of the anastomosis|non-anastomotic strictures|stones}, ducts up to {d} mm.",
"Chọc ống mật {hạ phân thùy II|hạ phân thùy III|hạ phân thùy VI|hạ phân thùy VII} dưới hướng dẫn siêu âm. Chụp đường mật: {hẹp miệng nối|hẹp ngoài miệng nối|có sỏi}, đường mật giãn tới {d} mm."
],
"result":[
"{Balloon dilatation to {d2} mm|No dilatation}. {F} F {internal-external|external} catheter placed. Bile {clear|purulent}, sample sent.",
"{Nong bóng tới {d2} mm|Không nong}. Đặt ống {F} F dẫn lưu {trong ngoài|ngoài}. Dịch mật {trong|đục mủ}, đã gửi cấy."
],
"dose":[
"Fluoroscopy time {time} s, dose-area product {dap}.",
"Thời gian chiếu {time} giây, tích số liều diện tích {dap}."
]
},
"drop":[],
"end":[
[
"Percutaneous biliary drainage{| and dilatation of the stricture}. Next cholangiogram in {4|6|8} weeks.",
"Dẫn lưu đường mật qua da{| và nong chỗ hẹp}. Chụp đường mật kiểm tra sau {4|6|8} tuần."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Cholestasis or cholangitis after liver transplantation or Kasai operation.",
"Ứ mật hoặc viêm đường mật sau ghép gan hoặc sau mổ Kasai."
]
},
{
"kind":"epi",
"text":[
"Strictures follow 13% of paediatric liver transplantations; percutaneous treatment resolves about 78%.",
"Hẹp đường mật gặp ở 13% sau ghép gan trẻ em; điều trị qua da khỏi khoảng 78%."
],
"ref":"40444521",
"quote":"Incidence of BS was 13.1% … Overall efficacy of PTCD to achieve stricture resolution was 78.3%"
},
{
"kind":"trap",
"text":[
"Give antibiotics before the puncture and keep the injection pressure low.",
"Dùng kháng sinh trước khi chọc và bơm thuốc với áp lực thấp."
]
},
{
"kind":"next",
"text":[
"Several sessions are usual before the catheter can come out.",
"Thường cần nhiều đợt trước khi rút được ống."
]
}
],
"see":[]
},
{
"id":"ir-oesophagus",
"region":"intervention",
"urgent":2,
"name":[
"Balloon dilatation of the oesophagus",
"Nong thực quản bằng bóng"
],
"also":"hẹp thực quản; sau mổ teo thực quản; hẹp do kiềm",
"fig":"esophageal stricture balloon dilatation children",
"variants":[
{
"id":"dilatation",
"exam":"ir",
"name":[
"Dilatation",
"Nong"
],
"set":{
"procedure":[
"Stricture at {level}, {len} mm long, narrowest part {d} mm. Guidewire into the stomach. Balloon {d2} mm inflated {n} times for {time2} seconds under fluoroscopy.",
"Chỗ hẹp tại {level}, dài {len} mm, chỗ hẹp nhất {d} mm. Luồn dây dẫn xuống dạ dày. Bơm bóng {d2} mm, {n} lần, mỗi lần {time2} giây dưới màn tăng sáng."
],
"result":[
"Waist of the balloon {disappeared|remained in part}. Lumen after dilatation {d3} mm.",
"Eo thắt trên bóng {mất hoàn toàn|còn một phần}. Khẩu kính sau nong {d3} mm."
],
"complication":[
"Contrast check: no leak.",
"Bơm thuốc kiểm tra: không rò."
],
"dose":[
"Fluoroscopy time {time} s, dose-area product {dap}.",
"Thời gian chiếu {time} giây, tích số liều diện tích {dap}."
]
},
"drop":[],
"end":[
[
"Balloon dilatation of an oesophageal stricture to {d2} mm, no leak. Next session in {2|3|4} weeks.",
"Nong chỗ hẹp thực quản bằng bóng tới {d2} mm, không rò. Đợt sau trong {2|3|4} tuần."
]
]
}
],
"notes":[
{
"kind":"ctx",
"text":[
"Trouble swallowing after repair of oesophageal atresia, caustic burn or reflux.",
"Nuốt khó sau mổ teo thực quản, bỏng hóa chất hoặc trào ngược."
]
},
{
"kind":"trap",
"text":[
"Increase the balloon in small steps. Pain, fever or air in the neck afterwards: look for a perforation at once.",
"Tăng cỡ bóng từng bước nhỏ. Đau, sốt hoặc tràn khí vùng cổ sau nong: tìm thủng thực quản ngay."
]
},
{
"kind":"next",
"text":[
"Liquids first, soft food the next day when the child is well. Treat reflux.",
"Cho uống trước, hôm sau ăn mềm nếu trẻ ổn. Điều trị trào ngược."
]
}
],
"see":[
"35617475"
]
}
],
"refs":{
"10159512":{
"title":"Balloon valvuloplasty for pulmonary valve stenosis.",
"authors":"Fedderly RT, Beekman RH.",
"journal":"J Interv Cardiol",
"year":"1995",
"doi":"10.1111/j.1540-8183.1995.tb00575.x"
},
"11746148":{
"title":"Duplex systems.",
"authors":"Whitten SM, Wilcox DT.",
"journal":"Prenat Diagn",
"year":"2001",
"doi":"10.1002/pd.206"
},
"1345479":{
"title":"Choledochal cyst.",
"authors":"Altman RP.",
"journal":"Semin Pediatr Surg",
"year":"1992",
"doi":""
},
"14728003":{
"title":"Contemporary management of children with atrial septal defects: a focus on transcatheter closure.",
"authors":"Bennhagen RG, McLaughlin P, Benson LN.",
"journal":"Am J Cardiovasc Drugs",
"year":"2001",
"doi":"10.2165/00129784-200101060-00004"
},
"14767853":{
"title":"Appendiceal abscess drainage.",
"authors":"Hogan MJ.",
"journal":"Tech Vasc Interv Radiol",
"year":"2003",
"doi":"10.1053/j.tvir.2003.10.006"
},
"15185236":{
"title":"Pediatric splenic injuries with a contrast blush: successful nonoperative management without angiography and embolization.",
"authors":"Cloutier DR, Baird TB, Gormley P, et al.",
"journal":"J Pediatr Surg",
"year":"2004",
"doi":"10.1016/j.jpedsurg.2004.02.030"
},
"15846564":{
"title":"Ovarian torsion.",
"authors":"Cass DL.",
"journal":"Semin Pediatr Surg",
"year":"2005",
"doi":"10.1053/j.sempedsurg.2005.01.003"
},
"16470158":{
"title":"Congenital muscular torticollis: current concepts and review of treatment.",
"authors":"Do TT.",
"journal":"Curr Opin Pediatr",
"year":"2006",
"doi":"10.1097/01.mop.0000192520.48411.fa"
},
"19144126":{
"title":"Tetralogy of Fallot.",
"authors":"Bailliard F, Anderson RH.",
"journal":"Orphanet J Rare Dis",
"year":"2009",
"doi":"10.1186/1750-1172-4-2"
},
"1934223":{
"title":"Pyloric stenosis.",
"authors":"Bissonnette B, Sullivan PJ.",
"journal":"Can J Anaesth",
"year":"1991",
"doi":"10.1007/BF03008206"
},
"19646660":{
"title":"Hymen sparing surgery for imperforate hymen: case reports and review of literature.",
"authors":"Basaran M, Usal D, Aydemir C.",
"journal":"J Pediatr Adolesc Gynecol",
"year":"2009",
"doi":"10.1016/j.jpag.2008.03.009"
},
"19914515":{
"title":"Biliary atresia.",
"authors":"Hartley JL, Davenport M, Kelly DA.",
"journal":"Lancet",
"year":"2009",
"doi":"10.1016/S0140-6736(09)60946-6"
},
"21822988":{
"title":"Posterior urethral valve.",
"authors":"Nasir AA, Ameh EA, Abdur-Rahman LO, et al.",
"journal":"World J Pediatr",
"year":"2011",
"doi":"10.1007/s12519-011-0289-1"
},
"22312166":{
"title":"Hypothermia for neonatal hypoxic ischemic encephalopathy: an updated systematic review and meta-analysis.",
"authors":"Tagin MA, Woolcott CG, Vincer MJ, et al.",
"journal":"Arch Pediatr Adolesc Med",
"year":"2012",
"doi":"10.1001/archpediatrics.2011.1772"
},
"24378825":{
"title":"The displaced supracondylar humerus fracture: indications for surgery and surgical options: a 2014 update.",
"authors":"Ladenhauf HN, Schaffert M, Bauer J.",
"journal":"Curr Opin Pediatr",
"year":"2014",
"doi":"10.1097/MOP.0000000000000044"
},
"25435247":{
"title":"Multidisciplinary consensus on the classification of prenatal and postnatal urinary tract dilation (UTD classification system).",
"authors":"Nguyen HT, Benson CB, Bromley B, et al.",
"journal":"J Pediatr Urol",
"year":"2014",
"doi":"10.1016/j.jpurol.2014.10.002"
},
"27631723":{
"title":"Surgical Management of the Undescended Testis: Recent Advances and Controversies.",
"authors":"Elder JS.",
"journal":"Eur J Pediatr Surg",
"year":"2016",
"doi":"10.1055/s-0036-1592197"
},
"27894425":{
"title":"Pediatric Testicular Torsion.",
"authors":"Bowlin PR, Gatti JM, Murphy JP.",
"journal":"Surg Clin North Am",
"year":"2017",
"doi":"10.1016/j.suc.2016.08.012"
},
"27929243":{
"title":"Epididymitis: An Overview.",
"authors":"McConaghy JR, Panchal B.",
"journal":"Am Fam Physician",
"year":"2016",
"doi":""
},
"27993327":{
"title":"Percutaneous Treatment of Lymphatic Malformations.",
"authors":"Acord M, Srinivasan AS, Cahill AM.",
"journal":"Tech Vasc Interv Radiol",
"year":"2016",
"doi":"10.1053/j.tvir.2016.10.001"
},
"28214369":{
"title":"Diagnostic Accuracy of History, Physical Examination, Laboratory Tests, and Point-of-care Ultrasound for Pediatric Acute Appendicitis in the Emergency Department: A Systematic Review and Meta-analysis.",
"authors":"Benabbas R, Hanna M, Shah J, et al.",
"journal":"Acad Emerg Med",
"year":"2017",
"doi":"10.1111/acem.13181"
},
"28364277":{
"title":"Pediatric choledochal cysts: diagnosis and current management.",
"authors":"Soares KC, Goldstein SD, Ghaseb MA, et al.",
"journal":"Pediatr Surg Int",
"year":"2017",
"doi":"10.1007/s00383-017-4083-6"
},
"28534077":{
"title":"White matter injury in the preterm infant: pathology and mechanisms.",
"authors":"Back SA.",
"journal":"Acta Neuropathol",
"year":"2017",
"doi":"10.1007/s00401-017-1718-6"
},
"28671425":{
"title":"Slipped Capital Femoral Epiphysis: Diagnosis and Management.",
"authors":"Peck DM, Voss LM, Voss TT.",
"journal":"Am Fam Physician",
"year":"2017",
"doi":""
},
"29369246":{
"title":"Bowel Ultrasound for the Diagnosis of Necrotizing Enterocolitis: A Meta-analysis.",
"authors":"Cuna AC, Lee JC, Robinson AL, et al.",
"journal":"Ultrasound Q",
"year":"2018",
"doi":"10.1097/RUQ.0000000000000342"
},
"29859573":{
"title":"Management of pediatric orbital cellulitis: A systematic review.",
"authors":"Wong SJ, Levi J.",
"journal":"Int J Pediatr Otorhinolaryngol",
"year":"2018",
"doi":"10.1016/j.ijporl.2018.05.006"
},
"30171054":{
"title":"Pediatric Cervical Lymphadenopathy.",
"authors":"Weinstock MS, Patel NA, Smith LP.",
"journal":"Pediatr Rev",
"year":"2018",
"doi":"10.1542/pir.2017-0249"
},
"30251021":{
"title":"Second branchial cleft anomalies in children: a literature review.",
"authors":"Shen LF, Zhou SH, Chen QQ, et al.",
"journal":"Pediatr Surg Int",
"year":"2018",
"doi":"10.1007/s00383-018-4348-8"
},
"30516696":{
"title":"Childhood Medulloblastoma Revisited.",
"authors":"Cassia GSE, Alves CAPF, Taranath A, et al.",
"journal":"Top Magn Reson Imaging",
"year":"2018",
"doi":"10.1097/RMR.0000000000000184"
},
"30584062":{
"title":"Clinical Practice Guideline for the Management of Infantile Hemangiomas.",
"authors":"Krowchuk DP, Frieden IJ, Mancini AJ, et al.",
"journal":"Pediatrics",
"year":"2019",
"doi":"10.1542/peds.2018-3475"
},
"30644369":{
"title":"Predictors of bleeding complications following percutaneous image-guided liver biopsy: a scoping review.",
"authors":"Midia M, Odedra D, Shuster A, et al.",
"journal":"Diagn Interv Radiol",
"year":"2019",
"doi":"10.5152/dir.2018.17525"
},
"30761242":{
"title":"Coarctation of Aorta in Children.",
"authors":"Doshi AR, Chikkabyrappa S.",
"journal":"Cureus",
"year":"2018",
"doi":"10.7759/cureus.3690"
},
"30762202":{
"title":"Chest Tuberculosis in Children.",
"authors":"Naranje P, Bhalla AS, Sherwani P.",
"journal":"Indian J Pediatr",
"year":"2019",
"doi":"10.1007/s12098-018-02847-7"
},
"31135062":{
"title":"Recommendations for the use of structural magnetic resonance imaging in the care of patients with epilepsy: A consensus report from the International League Against Epilepsy Neuroimaging Task Force.",
"authors":"Bernasconi A, Cendes F, Theodore WH, et al.",
"journal":"Epilepsia",
"year":"2019",
"doi":"10.1111/epi.15612"
},
"31263827":{
"title":"Complex atrial septal defect closure in children.",
"authors":"Mahmoud H, Nicolescu AM, Filip C, et al.",
"journal":"Rom J Morphol Embryol",
"year":"2019",
"doi":""
},
"31270899":{
"title":"Ultrasound to Evaluate Neonatal Spinal Dysraphism: A First-Line Alternative to CT and MRI.",
"authors":"Orman G, Tijssen MPM, Seyfert D, et al.",
"journal":"J Neuroimaging",
"year":"2019",
"doi":"10.1111/jon.12649"
},
"31292721":{
"title":"Laparoscopic versus open inguinal hernia repair in children: which is the true gold-standard? A systematic review and meta-analysis.",
"authors":"Kantor N, Travis N, Wayne C, et al.",
"journal":"Pediatr Surg Int",
"year":"2019",
"doi":"10.1007/s00383-019-04521-1"
},
"31500355":{
"title":"Management and Treatment of Varicocele in Children and Adolescents: An Endocrinologic Perspective.",
"authors":"Cannarella R, Calogero AE, Condorelli RA, et al.",
"journal":"J Clin Med",
"year":"2019",
"doi":"10.3390/jcm8091410"
},
"31734224":{
"title":"Sclerotherapy for lymphatic malformations of head and neck: Systematic review and meta-analysis.",
"authors":"De Maria L, De Sanctis P, Balakrishnan K, et al.",
"journal":"J Vasc Surg Venous Lymphat Disord",
"year":"2020",
"doi":"10.1016/j.jvsv.2019.09.007"
},
"32073562":{
"title":"Acute mastoiditis in children.",
"authors":"Cassano P, Ciprandi G, Passali D.",
"journal":"Acta Biomed",
"year":"2020",
"doi":"10.23750/abm.v91i1-S.9259"
},
"32218535":{
"title":"Cranial ultrasound findings in preterm germinal matrix haemorrhage, sequelae and outcome.",
"authors":"Parodi A, Govaert P, Horsch S, et al.",
"journal":"Pediatr Res",
"year":"2020",
"doi":"10.1038/s41390-020-0780-2"
},
"32583199":{
"title":"Surgical Management for Complete Atrioventricular Septal Defects: A Systematic Review and Meta-Analysis.",
"authors":"Wu Y, Kuang H, Wang G, et al.",
"journal":"Pediatr Cardiol",
"year":"2020",
"doi":"10.1007/s00246-020-02397-w"
},
"32710216":{
"title":"Management of appendiceal mass and abscess in children; early appendectomy or initial non-operative treatment? A systematic review and meta-analysis.",
"authors":"van Amstel P, Sluckin TC, van Amstel T, et al.",
"journal":"Surg Endosc",
"year":"2020",
"doi":"10.1007/s00464-020-07822-y"
},
"32753712":{
"title":"Recent Advances in Pathophysiology and Management of Transient Tachypnea of Newborn.",
"authors":"Alhassen Z, Vali P, Guglani L, et al.",
"journal":"J Perinatol",
"year":"2021",
"doi":"10.1038/s41372-020-0757-3"
},
"33252759":{
"title":"Imaging of fetal cystic kidney disease: multicystic dysplastic kidney versus renal cystic dysplasia.",
"authors":"Meyers ML, Treece AL, Brown BP, et al.",
"journal":"Pediatr Radiol",
"year":"2020",
"doi":"10.1007/s00247-020-04755-5"
},
"33277134":{
"title":"Perinatal testicular torsion.",
"authors":"Kylat RI.",
"journal":"Arch Pediatr",
"year":"2021",
"doi":"10.1016/j.arcped.2020.10.006"
},
"33327983":{
"title":"Ventricular septal defect: diagnosis and treatments in the neonates: a systematic review.",
"authors":"Adan A, Eleyan L, Zaidi M, et al.",
"journal":"Cardiol Young",
"year":"2021",
"doi":"10.1017/S1047951120004576"
},
"33555169":{
"title":"Diagnosis, Management, and Prevention of Button Battery Ingestion in Childhood: A European Society for Paediatric Gastroenterology Hepatology and Nutrition Position Paper.",
"authors":"Mubarak A, Benninga MA, Broekaert I, et al.",
"journal":"J Pediatr Gastroenterol Nutr",
"year":"2021",
"doi":"10.1097/MPG.0000000000003048"
},
"34264309":{
"title":"Clinical Prediction Models for Suspected Pediatric Foreign Body Aspiration: A Systematic Review and Meta-analysis.",
"authors":"Lee JJW, Philteos J, Levin M, et al.",
"journal":"JAMA Otolaryngol Head Neck Surg",
"year":"2021",
"doi":"10.1001/jamaoto.2021.1548"
},
"34353582":{
"title":"Pathophysiology and Management of Persistent Pulmonary Hypertension of the Newborn.",
"authors":"Singh Y, Lakshminrusimha S.",
"journal":"Clin Perinatol",
"year":"2021",
"doi":"10.1016/j.clp.2021.05.009"
},
"35107311":{
"title":"Ultrasound for Midgut Malrotation and Midgut Volvulus: AJR Expert Panel Narrative Review.",
"authors":"Nguyen HN, Navarro OM, Bloom DA, et al.",
"journal":"AJR Am J Roentgenol",
"year":"2022",
"doi":"10.2214/AJR.21.27242"
},
"35617475":{
"title":"An overview of esophageal atresia and tracheoesophageal fistula.",
"authors":"McGowan NA, Grosel J.",
"journal":"JAAPA",
"year":"2022",
"doi":"10.1097/01.JAA.0000830180.79745.b9"
},
"35713674":{
"title":"Hematocolpos due to imperforate hymen: a case report and literature systematic review.",
"authors":"Marino G, Alfieri N, Tessitore IV, et al.",
"journal":"Int Urogynecol J",
"year":"2023",
"doi":"10.1007/s00192-022-05270-x"
},
"35868678":{
"title":"Biliary Atresia in Children: Update on Disease Mechanism, Therapies, and Patient Outcomes.",
"authors":"Antala S, Taylor SA.",
"journal":"Clin Liver Dis",
"year":"2022",
"doi":"10.1016/j.cld.2022.03.001"
},
"36000507":{
"title":"Spondylodiscitis in children.",
"authors":"Al Yazidi LS, Hameed H, Kesson A, et al.",
"journal":"J Paediatr Child Health",
"year":"2022",
"doi":"10.1111/jpc.16175"
},
"36063183":{
"title":"Imaging in neuroblastoma.",
"authors":"Littooij AS, de Keizer B.",
"journal":"Pediatr Radiol",
"year":"2023",
"doi":"10.1007/s00247-022-05489-2"
},
"36220149":{
"title":"Impact of peripherally inserted central venous catheter-associated phlebitis in neonate guided by intracavitary electrocardiogram: A systematic review and meta-analysis of randomised controlled trials.",
"authors":"Gan W, Hu L, Luo Y, et al.",
"journal":"Int Wound J",
"year":"2023",
"doi":"10.1111/iwj.13971"
},
"36228315":{
"title":"2022 European Thyroid Association Guidelines for the management of pediatric thyroid nodules and differentiated thyroid carcinoma.",
"authors":"Lebbink CA, Links TP, Czarniecka A, et al.",
"journal":"Eur Thyroid J",
"year":"2022",
"doi":"10.1530/ETJ-22-0146"
},
"36362164":{
"title":"The Etiology of Cholelithiasis in Children and Adolescents-A Literature Review.",
"authors":"Zdanowicz K, Daniluk J, Lebensztejn DM, et al.",
"journal":"Int J Mol Sci",
"year":"2022",
"doi":"10.3390/ijms232113376"
},
"36481668":{
"title":"Osteosarcoma.",
"authors":"Beird HC, Bielack SS, Flanagan AM, et al.",
"journal":"Nat Rev Dis Primers",
"year":"2022",
"doi":"10.1038/s41572-022-00409-y"
},
"36749541":{
"title":"Pediatric Pericarditis: Update.",
"authors":"Shahid R, Jin J, Hope K, et al.",
"journal":"Curr Cardiol Rep",
"year":"2023",
"doi":"10.1007/s11886-023-01839-0"
},
"36833086":{
"title":"Pediatric Nephrolithiasis.",
"authors":"Cao B, Daniel R, McGregor R, et al.",
"journal":"Healthcare (Basel)",
"year":"2023",
"doi":"10.3390/healthcare11040552"
},
"37252727":{
"title":"Kidney Ultrasonography After First Febrile Urinary Tract Infection in Children: A Systematic Review and Meta-analysis.",
"authors":"Yang S, Gill PJ, Anwar MR, et al.",
"journal":"JAMA Pediatr",
"year":"2023",
"doi":"10.1001/jamapediatrics.2023.1387"
},
"37385700":{
"title":"Ureteropelvic Junction Obstruction/Hydronephrosis.",
"authors":"Cai PY, Lee RS.",
"journal":"Urol Clin North Am",
"year":"2023",
"doi":"10.1016/j.ucl.2023.04.001"
},
"37508611":{
"title":"Ovarian Masses in Children and Adolescents: A Review of the Literature with Emphasis on the Diagnostic Approach.",
"authors":"Birbas E, Kanavos T, Gkrozou F, et al.",
"journal":"Children (Basel)",
"year":"2023",
"doi":"10.3390/children10071114"
},
"37648062":{
"title":"European society of Clinical Microbiology and Infectious Diseases guidelines on diagnosis and treatment of brain abscess in children and adults.",
"authors":"Bodilsen J, D'Alessandris QG, Humphreys H, et al.",
"journal":"Clin Microbiol Infect",
"year":"2024",
"doi":"10.1016/j.cmi.2023.08.016"
},
"37665367":{
"title":"Ultrasound-guided pneumatic reduction of intussusception in children: 15-year experience in a tertiary children's hospital.",
"authors":"Vakaki M, Sfakiotaki R, Liasi S, et al.",
"journal":"Pediatr Radiol",
"year":"2023",
"doi":"10.1007/s00247-023-05730-6"
},
"37762250":{
"title":"Diagnosis, Progress, and Treatment Update of Kawasaki Disease.",
"authors":"Kuo HC.",
"journal":"Int J Mol Sci",
"year":"2023",
"doi":"10.3390/ijms241813948"
},
"37879719":{
"title":"Prevalence of developmental dysplasia of the hip (DDH) in infants: a systematic review and meta-analysis.",
"authors":"Tao Z, Wang J, Li Y, et al.",
"journal":"BMJ Paediatr Open",
"year":"2023",
"doi":"10.1136/bmjpo-2023-002080"
},
"37919294":{
"title":"Congenital lung malformations.",
"authors":"Pederiva F, Rothenberg SS, Hall N, et al.",
"journal":"Nat Rev Dis Primers",
"year":"2023",
"doi":"10.1038/s41572-023-00470-1"
},
"38182493":{
"title":"Update and Summary of the European Association of Urology/European Society of Paediatric Urology Paediatric Guidelines on Vesicoureteral Reflux in Children.",
"authors":"Gnech M, 't Hoen L, Zachou A, et al.",
"journal":"Eur Urol",
"year":"2024",
"doi":"10.1016/j.eururo.2023.12.005"
},
"38255434":{
"title":"Imaging of Acute Complications of Community-Acquired Pneumonia in the Paediatric Population-From Chest Radiography to MRI.",
"authors":"Alexopoulou E, Prountzos S, Raissaki M, et al.",
"journal":"Children (Basel)",
"year":"2024",
"doi":"10.3390/children11010122"
},
"38409329":{
"title":"Pneumothorax in a term newborn.",
"authors":"Jhaveri V, Vali P, Giusto E, et al.",
"journal":"J Perinatol",
"year":"2024",
"doi":"10.1038/s41372-024-01899-2"
},
"38584781":{
"title":"Empyema in children.",
"authors":"Kuru M, Altinok T.",
"journal":"Turk Gogus Kalp Damar Cerrahisi Derg",
"year":"2024",
"doi":"10.5606/tgkdc.dergisi.2024.25759"
},
"39085190":{
"title":"Infant Hydrocephalus.",
"authors":"Lu VM, Shimony N, Jallo GI, et al.",
"journal":"Pediatr Rev",
"year":"2024",
"doi":"10.1542/pir.2023-006318"
},
"39128986":{
"title":"Pediatric hemoptysis: diagnostic and interventional challenges.",
"authors":"Garg A, Bhalla A, Naranje P, et al.",
"journal":"Pediatr Radiol",
"year":"2024",
"doi":"10.1007/s00247-024-06002-7"
},
"39233979":{
"title":"Paediatric Septic Arthritis of the Hip and the Efficacy of Kocher's Criteria: A Literature Review.",
"authors":"Hanna J, Rashid R, Hanna M, et al.",
"journal":"Cureus",
"year":"2024",
"doi":"10.7759/cureus.66184"
},
"39251716":{
"title":"Soft bandage, splint or cast as the treatment of distal forearm torus fracture in children: a systematic review and meta-analysis.",
"authors":"Pakarinen O, Saarinen AJ, Ponkilainen VT, et al.",
"journal":"Sci Rep",
"year":"2024",
"doi":"10.1038/s41598-024-71970-7"
},
"39389958":{
"title":"Primary vesicoureteral reflux.",
"authors":"Puri P, Friedmacher F, Farrugia MK, et al.",
"journal":"Nat Rev Dis Primers",
"year":"2024",
"doi":"10.1038/s41572-024-00560-8"
},
"39987626":{
"title":"High risk and low incidence diseases: Pediatric intussusception.",
"authors":"Long B, Easter J, Koyfman A.",
"journal":"Am J Emerg Med",
"year":"2025",
"doi":"10.1016/j.ajem.2025.02.020"
},
"40228704":{
"title":"Acute Pancreatitis in Children: It's Not Just a Simple Attack.",
"authors":"Ahmed F, Abu-El-Haija M.",
"journal":"Gastroenterology",
"year":"2025",
"doi":"10.1053/j.gastro.2025.04.001"
},
"40288780":{
"title":"Patent Ductus Arteriosus in Preterm Infants.",
"authors":"Ambalavanan N, Aucott SW, Salavitabar A, et al.",
"journal":"Pediatrics",
"year":"2025",
"doi":"10.1542/peds.2025-071425"
},
"40335171":{
"title":"Abusive Head Trauma.",
"authors":"Sailer T, Wade E, Burge L, et al.",
"journal":"Pediatr Clin North Am",
"year":"2025",
"doi":"10.1016/j.pcl.2024.12.007"
},
"40404742":{
"title":"Hepatoblastoma.",
"authors":"Pio L, O'Neill AF, Woodley H, et al.",
"journal":"Nat Rev Dis Primers",
"year":"2025",
"doi":"10.1038/s41572-025-00620-7"
},
"40444521":{
"title":"Percutaneous transhepatic cholangiography and drainage for biliary strictures after pediatric liver transplantation.",
"authors":"Seisenbacher J, Kavallar AM, Mayerhofer C, et al.",
"journal":"J Pediatr Gastroenterol Nutr",
"year":"2025",
"doi":"10.1002/jpn3.70093"
},
"40685806":{
"title":"Australasian Bronchiolitis Guideline: 2025 Update.",
"authors":"Borland ML, Loveys K, Babl FE, et al.",
"journal":"J Paediatr Child Health",
"year":"2025",
"doi":"10.1111/jpc.70144"
},
"41118186":{
"title":"Slipped Capital Femoral Epiphysis: Rapid Evidence Review.",
"authors":"Webb CW, Liu R, Bouchereau-Lal N.",
"journal":"Am Fam Physician",
"year":"2025",
"doi":""
},
"41869511":{
"title":"Ultrasound findings and their utility in paediatric mesenteric adenitis: A scoping review.",
"authors":"Chowdhury R, McCreary D, Hamilton C, et al.",
"journal":"Ultrasound",
"year":"2026",
"doi":"10.1177/1742271X261421990"
},
"42275833":{
"title":"Deep neck space Infections in children: Peritonsillar, retropharyngeal, parapharyngeal, and Ludwig's angina emergencies in the pediatric emergency department.",
"authors":"Darawish SM, Shahid MA, Aziz N, et al.",
"journal":"Am J Otolaryngol",
"year":"2026",
"doi":"10.1016/j.amjoto.2026.104864"
},
"42536183":{
"title":"Ultrasound-guided hydrostatic enema reduction for intussusception in children younger than 12 months: a systematic review and meta-analysis.",
"authors":"Alansari AN, Messaoud M, Zaazouee MS, et al.",
"journal":"Pediatr Surg Int",
"year":"2026",
"doi":"10.1007/s00383-026-06546-9"
},
"7587425":{
"title":"Treatment of complicated pleural fluid collections with image-guided drainage and intracavitary urokinase.",
"authors":"Moulton JS, Benkert RE, Weisiger KH, et al.",
"journal":"Chest",
"year":"1995",
"doi":"10.1378/chest.108.5.1252"
},
"7609173":{
"title":"Epididymitis in older boys: dysfunctional voiding as an etiology.",
"authors":"Bukowski TP, Lewis AG, Reeves D, et al.",
"journal":"J Urol",
"year":"1995",
"doi":""
}
}
};
