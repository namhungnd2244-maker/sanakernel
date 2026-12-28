// Report templates, batch 2: chest and airway, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 2,
"prepared": "2026-12-27",
"conditions": [
{
"id": "asthma",
"region": "chest",
"urgent": 1,
"name": [
"Asthma exacerbation",
"Cơn hen phế quản"
],
"also": "hen phế quản; cơn hen cấp; khò khè; ứ khí; dày thành phế quản; xẹp phổi; tràn khí trung thất; asthma; wheeze",
"fig": "asthma children chest radiograph",
"variants": [
{
"id": "typical",
"exam": "xr-chest",
"name": [
"Hyperinflation without complication",
"Ứ khí, chưa có biến chứng"
],
"set": {
"lungs": [
"Both lungs hyperinflated: {count} anterior ribs above the diaphragm, flattened domes. Peribronchial thickening {in the perihilar regions|in both lower zones}. No consolidation.",
"Hai phổi ứ khí: thấy {count} cung sườn trước trên vòm hoành, vòm hoành dẹt. Dày thành phế quản {quanh rốn phổi|hai đáy phổi}. Không có đông đặc."
],
"diaphragm": [
"Both hemidiaphragms flattened and low.",
"Hai vòm hoành dẹt, hạ thấp."
]
},
"drop": [],
"end": [
[
"Hyperinflation and peribronchial thickening, consistent with asthma or viral airway disease. No pneumonia, no air leak.",
"Ứ khí và dày thành phế quản, phù hợp hen phế quản hoặc bệnh đường thở do virus. Không viêm phổi, không tràn khí."
]
]
},
{
"id": "atelectasis",
"exam": "xr-chest",
"name": [
"Atelectasis from mucus plugging",
"Xẹp phổi do nút nhầy"
],
"set": {
"lungs": [
"Hyperinflated lungs. {Linear subsegmental|Triangular} opacity in the {right middle lobe|left lower lobe|right upper lobe}, with loss of volume: {displaced fissure|elevated hemidiaphragm|shift of the hilum}. No air bronchogram beyond the collapsed segment.",
"Hai phổi ứ khí. Đám mờ {dạng dải dưới phân thùy|hình tam giác} ở {thùy giữa phổi phải|thùy dưới phổi trái|thùy trên phổi phải}, kèm giảm thể tích: {rãnh liên thùy bị kéo lệch|vòm hoành nâng cao|rốn phổi bị kéo}. Không thấy khí phế quản đồ ngoài vùng xẹp."
],
"diaphragm": [
"Hemidiaphragms {in a normal position|asymmetric because of the volume loss}.",
"Hai vòm hoành {ở vị trí bình thường|không cân xứng do giảm thể tích}."
]
},
"drop": [],
"end": [
[
"Atelectasis of the {right middle lobe|left lower lobe|right upper lobe} in a child with asthma, more likely mucus plugging than pneumonia.",
"Xẹp {thùy giữa phổi phải|thùy dưới phổi trái|thùy trên phổi phải} ở trẻ hen, nghĩ nhiều do nút nhầy hơn là viêm phổi."
]
]
},
{
"id": "airleak",
"exam": "xr-chest",
"name": [
"Air leak: pneumomediastinum",
"Tràn khí trung thất"
],
"set": {
"heart": [
"Lucent lines outline the mediastinum and the heart border, {continuous diaphragm sign|thymus lifted, spinnaker sail sign}. Heart size normal.",
"Các đường sáng viền quanh trung thất và bờ tim, {dấu cơ hoành liên tục|tuyến ức bị nâng lên, dấu cánh buồm}. Bóng tim không to."
],
"bones": [
"Subcutaneous emphysema in the {neck|neck and chest wall}. Bones normal.",
"Tràn khí dưới da {vùng cổ|vùng cổ và thành ngực}. Xương không tổn thương."
],
"pleura": [
"{No pneumothorax|Small {right|left} pneumothorax}.",
"{Không tràn khí màng phổi|Tràn khí màng phổi {phải|trái} lượng ít}."
],
"lungs": [
"Both lungs hyperinflated, no consolidation.",
"Hai phổi ứ khí, không có đông đặc."
]
},
"drop": [],
"end": [
[
"Spontaneous pneumomediastinum with subcutaneous emphysema in a child with asthma{, without| with} pneumothorax. Usually settles with treatment of the asthma.",
"Tràn khí trung thất tự phát kèm tràn khí dưới da ở trẻ hen{, không có| có} tràn khí màng phổi. Thường tự hết khi điều trị cơn hen."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Known asthma or recurrent wheeze, now with breathlessness. A film is for fever with focal signs, chest pain, suspected air leak or a severe attack, not for every exacerbation.",
"Trẻ đã biết hen hoặc khò khè tái diễn, nay khó thở. Chỉ chụp khi sốt kèm dấu hiệu khu trú, đau ngực, nghi tràn khí hoặc cơn nặng, không chụp mọi cơn hen."
]
},
{
"kind": "next",
"text": [
"Even in children with chest pain, few films taken during an attack showed anything new.",
"Ngay cả ở trẻ đau ngực, rất ít phim chụp trong cơn hen phát hiện điều gì mới."
],
"ref": "30256317",
"quote": "Providers are more likely to obtain CXRs in asthmatic patients complaining of chest pain; however, these CXRs infrequently yield positive findings."
},
{
"kind": "trap",
"text": [
"More films during asthma attacks go with more pneumonia diagnoses and more return visits: atelectasis is read as pneumonia.",
"Chụp phim nhiều trong cơn hen đi kèm chẩn đoán viêm phổi nhiều hơn và tái khám nhiều hơn: xẹp phổi bị đọc thành viêm phổi."
],
"ref": "41494630",
"quote": "CXR utilization in pediatric asthma exacerbations is common, highly variable, and linked to increased pneumonia diagnoses and return visits."
},
{
"kind": "cut",
"text": [
"Atelectasis on the admission film of a child with critical asthma marks a higher need for respiratory support; report it as atelectasis.",
"Xẹp phổi trên phim lúc vào khoa hồi sức ở trẻ hen nặng báo hiệu nhu cầu hỗ trợ hô hấp cao hơn; ghi là xẹp phổi."
],
"ref": "39400483",
"quote": "After transfer to PICU, children with chest radiograph detected atelectasis on admission are at higher risk of needing respiratory support."
},
{
"kind": "epi",
"text": [
"Asthma is the most frequent background of spontaneous pneumomediastinum in children, and the plain film almost always makes the diagnosis.",
"Hen là bệnh nền hay gặp nhất của tràn khí trung thất tự phát ở trẻ, và phim thường hầu như luôn chẩn đoán được."
],
"ref": "26855340",
"quote": "Chest x-ray provides the right diagnosis in 99.5% of the patients."
},
{
"kind": "ddx",
"text": [
"Bronchiolitis, inhaled foreign body (one-sided hyperinflation), pneumonia, vascular ring or airway compression, cystic fibrosis or ciliary dyskinesia when it does not settle.",
"Viêm tiểu phế quản, dị vật đường thở (ứ khí một bên), viêm phổi, vòng mạch hoặc chèn ép đường thở, xơ nang hoặc rối loạn vận động lông chuyển khi không đáp ứng điều trị."
]
},
{
"kind": "next",
"text": [
"Pneumomediastinum alone is treated with the asthma and needs no routine CT or contrast swallow unless vomiting or chest pain suggests oesophageal injury.",
"Tràn khí trung thất đơn thuần được điều trị cùng cơn hen, không cần chụp cắt lớp hay chụp thực quản thường quy, trừ khi nôn nhiều hoặc đau ngực gợi ý tổn thương thực quản."
]
}
],
"see": []
},
{
"id": "bronchiolitis",
"region": "chest",
"urgent": 1,
"name": [
"Bronchiolitis and viral lower respiratory infection",
"Viêm tiểu phế quản và nhiễm virus đường hô hấp dưới"
],
"also": "viêm tiểu phế quản; RSV; nhiễm virus hô hấp; cúm; khò khè nhũ nhi; siêu âm phổi; bronchiolitis",
"fig": "bronchiolitis radiograph",
"variants": [
{
"id": "typical",
"exam": "xr-chest",
"name": [
"Typical film",
"Phim điển hình"
],
"set": {
"lungs": [
"Both lungs hyperinflated, with peribronchial thickening and streaky perihilar opacities. {No consolidation|Small subsegmental atelectasis in the {right upper lobe|right middle lobe}}.",
"Hai phổi ứ khí, dày thành phế quản, các vệt mờ quanh rốn phổi. {Không có đông đặc|Xẹp nhỏ dưới phân thùy ở {thùy trên phổi phải|thùy giữa phổi phải}}."
],
"diaphragm": [
"Hemidiaphragms flattened.",
"Hai vòm hoành dẹt."
]
},
"drop": [],
"end": [
[
"Hyperinflation and peribronchial thickening, consistent with bronchiolitis or a viral infection. No sign of bacterial pneumonia.",
"Ứ khí và dày thành phế quản, phù hợp viêm tiểu phế quản hoặc nhiễm virus. Không thấy dấu hiệu viêm phổi vi khuẩn."
]
]
},
{
"id": "atelectasis",
"exam": "xr-chest",
"name": [
"Lobar atelectasis",
"Xẹp thùy phổi"
],
"set": {
"lungs": [
"Hyperinflated lungs. Dense opacity of the {right upper lobe|right middle lobe|left lower lobe} with loss of volume and a {elevated|displaced} fissure.",
"Hai phổi ứ khí. Đám mờ đậm {thùy trên phổi phải|thùy giữa phổi phải|thùy dưới phổi trái} kèm giảm thể tích, rãnh liên thùy {nâng cao|bị kéo lệch}."
],
"heart": [
"Mediastinum {in the midline|slightly shifted towards the collapse}. Heart size normal.",
"Trung thất {ở giữa|hơi kéo về phía phổi xẹp}. Bóng tim không to."
]
},
"drop": [],
"end": [
[
"Lobar atelectasis in an infant with bronchiolitis. Volume loss favours mucus plugging over bacterial pneumonia.",
"Xẹp thùy phổi ở trẻ viêm tiểu phế quản. Dấu giảm thể tích nghiêng về nút nhầy hơn là viêm phổi vi khuẩn."
]
]
},
{
"id": "us",
"exam": "us-chest",
"name": [
"Lung ultrasound",
"Siêu âm phổi"
],
"set": {
"lung": [
"{Multiple separate|Confluent} B lines in {count} of 12 areas, irregular thickened pleural line, small subpleural consolidations up to {size} mm. Lung ultrasound score {stage}.",
"Đường B {rải rác|hợp lưu} ở {count} trên 12 vùng, đường màng phổi dày, không đều, các ổ đông đặc nhỏ dưới màng phổi tới {size} mm. Điểm siêu âm phổi {stage}."
],
"pleura": [
"No pleural effusion.",
"Không có tràn dịch màng phổi."
]
},
"drop": [],
"end": [
[
"Lung ultrasound pattern of bronchiolitis, score {stage}. Small subpleural consolidations are usually atelectasis, not bacterial pneumonia.",
"Hình ảnh siêu âm phổi của viêm tiểu phế quản, điểm {stage}. Các ổ đông đặc nhỏ dưới màng phổi thường là xẹp phổi, không phải viêm phổi vi khuẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant under 2 years with a runny nose, cough, wheeze or crackles and fast breathing, often in the rainy season.",
"Trẻ dưới 2 tuổi sổ mũi, ho, khò khè hoặc ran, thở nhanh, hay gặp vào mùa mưa."
]
},
{
"kind": "next",
"text": [
"Bronchiolitis is a clinical diagnosis and a chest film is not routinely needed.",
"Viêm tiểu phế quản là chẩn đoán lâm sàng và không cần chụp phim thường quy."
],
"ref": "37082471",
"quote": "The diagnosis is mainly clinical with limited role of diagnostic investigations and chest radiographs are not routinely indicated."
},
{
"kind": "epi",
"text": [
"Films of admitted infants are nearly always abnormal: hyperinflation, focal opacity or atelectasis. Films taken outside the guidelines raise antibiotic use.",
"Phim của trẻ nhập viện hầu như luôn bất thường: ứ khí, đám mờ khu trú hoặc xẹp phổi. Chụp ngoài khuyến cáo làm tăng dùng kháng sinh."
],
"ref": "27884536",
"quote": "It was abnormal in 96.3 % of cases, revealing distension and/or bronchial wall thickening (56.7 %), focal opacity (23.5 %), or atelectasis (19.5 %)."
},
{
"kind": "trap",
"text": [
"Opacity from retained secretions is easily read as pneumonia and leads to antibiotics that are not needed.",
"Đám mờ do ứ đọng đờm dễ bị đọc là viêm phổi và dẫn đến dùng kháng sinh không cần thiết."
],
"ref": "18810409",
"quote": "consolidation resulting from retained secretions is interpreted as pneumonia and the child is started on antibiotics unnecessarily"
},
{
"kind": "cut",
"text": [
"In young infants a lung ultrasound score above 8 predicted the need for respiratory support, and above 13 the need for ventilation.",
"Ở trẻ nhỏ, điểm siêu âm phổi trên 8 dự báo cần hỗ trợ hô hấp, trên 13 dự báo cần thở máy."
],
"ref": "38161431",
"quote": "An LUS score higher than 8 was identified to significantly predict the need for any respiratory support (p = 0.0035)"
},
{
"kind": "trap",
"text": [
"On ultrasound, small consolidations in bronchiolitis are hard to tell from atelectasis.",
"Trên siêu âm, các ổ đông đặc nhỏ trong viêm tiểu phế quản khó phân biệt với xẹp phổi."
],
"ref": "31445523",
"quote": "Distinguishing consolidations from atelectasis in young infants with bronchiolitis can be challenging"
},
{
"kind": "ddx",
"text": [
"Asthma, inhaled foreign body when one side is hyperinflated, bacterial pneumonia, heart failure from a shunt, pertussis.",
"Hen, dị vật đường thở khi ứ khí một bên, viêm phổi vi khuẩn, suy tim do luồng thông, ho gà."
]
}
],
"see": [
"40685806"
]
},
{
"id": "pneumonia",
"region": "chest",
"urgent": 2,
"name": [
"Community-acquired pneumonia and its complications",
"Viêm phổi cộng đồng và biến chứng"
],
"also": "viêm phổi; đông đặc; viêm phổi tròn; viêm phổi hoại tử; áp xe phổi; kén khí; khí phế quản đồ; siêu âm phổi; pneumonia",
"fig": "pneumonia children chest radiograph",
"variants": [
{
"id": "lobar",
"exam": "xr-chest",
"name": [
"Lobar consolidation",
"Đông đặc thùy"
],
"set": {
"lungs": [
"Homogeneous consolidation of the {right upper lobe|right middle lobe|right lower lobe|left upper lobe|left lower lobe}, with air bronchograms, without loss of volume. {Silhouette sign with the {heart border|hemidiaphragm}|Borders preserved}.",
"Đông đặc đồng nhất {thùy trên phổi phải|thùy giữa phổi phải|thùy dưới phổi phải|thùy trên phổi trái|thùy dưới phổi trái}, có khí phế quản đồ, không giảm thể tích. {Dấu hiệu xóa bờ với {bờ tim|vòm hoành}|Các bờ còn rõ}."
],
"diaphragm": [
"Hemidiaphragms in a normal position.",
"Hai vòm hoành ở vị trí bình thường."
]
},
"drop": [],
"end": [
[
"Lobar pneumonia of the {right upper lobe|right middle lobe|right lower lobe|left upper lobe|left lower lobe}, no pleural effusion.",
"Viêm phổi thùy {trên phổi phải|giữa phổi phải|dưới phổi phải|trên phổi trái|dưới phổi trái}, không tràn dịch màng phổi."
]
]
},
{
"id": "broncho",
"exam": "xr-chest",
"name": [
"Bronchopneumonia",
"Viêm phế quản phổi"
],
"set": {
"lungs": [
"Patchy, poorly defined opacities in {both lower zones|both perihilar regions|the {right|left} lung}, with peribronchial thickening.",
"Các đám mờ rải rác, bờ không rõ ở {hai đáy phổi|quanh hai rốn phổi|phổi {phải|trái}}, kèm dày thành phế quản."
]
},
"drop": [],
"end": [
[
"Bronchopneumonia of {both lungs|the {right|left} lung}. Viral and bacterial causes cannot be told apart on the film.",
"Viêm phế quản phổi {hai phổi|phổi {phải|trái}}. Phim không phân biệt được nguyên nhân virus hay vi khuẩn."
]
]
},
{
"id": "round",
"exam": "xr-chest",
"name": [
"Round pneumonia",
"Viêm phổi tròn"
],
"set": {
"lungs": [
"Rounded, well-defined opacity {size} mm in the {right lower lobe|left lower lobe}, posterior on the lateral view, {with|without} air bronchograms. No mediastinal mass.",
"Đám mờ tròn, bờ rõ, kích thước {size} mm ở {thùy dưới phổi phải|thùy dưới phổi trái}, nằm phía sau trên phim nghiêng, {có|không có} khí phế quản đồ. Không có khối trung thất."
]
},
"drop": [],
"end": [
[
"Round opacity in a febrile young child, consistent with round pneumonia. A follow-up film after treatment is advised only if symptoms persist or the child is older than 8 years.",
"Đám mờ tròn ở trẻ nhỏ đang sốt, phù hợp viêm phổi tròn. Chỉ chụp lại sau điều trị khi còn triệu chứng hoặc trẻ trên 8 tuổi."
]
]
},
{
"id": "complicated",
"exam": "xr-chest",
"name": [
"Necrotising pneumonia on the film",
"Viêm phổi hoại tử trên X-quang"
],
"set": {
"lungs": [
"Consolidation of the {right|left} {upper|lower} lobe containing {lucencies|thin-walled cavities with air-fluid levels|pneumatoceles}.",
"Đông đặc thùy {trên|dưới} phổi {phải|trái} có {các vùng sáng|các hang thành mỏng có mức nước hơi|các kén khí}."
],
"pleura": [
"{No pleural effusion|Pleural effusion on the same side, {blunting the costophrenic angle|reaching the {level}}}.",
"{Không tràn dịch màng phổi|Tràn dịch màng phổi cùng bên, {tù góc sườn hoành|lên tới {level}}}."
]
},
"drop": [],
"end": [
[
"Complicated pneumonia with necrosis or cavitation of the {right|left} lung. Lung ultrasound to look at the pleura and the necrosis; CT only if the course is unusual.",
"Viêm phổi biến chứng hoại tử hoặc tạo hang ở phổi {phải|trái}. Đề nghị siêu âm đánh giá màng phổi và vùng hoại tử; chỉ chụp cắt lớp khi diễn tiến bất thường."
]
]
},
{
"id": "us",
"exam": "us-chest",
"name": [
"Pneumonia on lung ultrasound",
"Viêm phổi trên siêu âm phổi"
],
"set": {
"lung": [
"Subpleural consolidation {size} mm in the {right|left} {upper|lower} zone, tissue-like, with {dynamic|static} air bronchograms and irregular deep border. {No|With} hypoechoic areas without flow, suggesting necrosis.",
"Ổ đông đặc dưới màng phổi kích thước {size} mm ở vùng {trên|dưới} phổi {phải|trái}, dạng nhu mô hóa, có khí phế quản đồ {động|tĩnh}, bờ sâu không đều. {Không có|Có} vùng giảm âm không có dòng chảy gợi ý hoại tử."
],
"pleura": [
"{No pleural effusion|Small anechoic effusion beside the consolidation}.",
"{Không tràn dịch màng phổi|Ít dịch màng phổi trong cạnh vùng đông đặc}."
]
},
"drop": [],
"end": [
[
"Consolidation of the {right|left} {upper|lower} zone with dynamic air bronchograms, consistent with pneumonia.",
"Đông đặc vùng {trên|dưới} phổi {phải|trái} có khí phế quản đồ động, phù hợp viêm phổi."
]
]
},
{
"id": "ct",
"exam": "ct-chest",
"name": [
"CT of complicated pneumonia",
"Cắt lớp vi tính viêm phổi biến chứng"
],
"set": {
"technique": [
"After contrast, paediatric low-dose protocol.",
"Sau tiêm thuốc cản quang, quy trình liều thấp cho trẻ em."
],
"lungs": [
"Consolidation of the {right|left} {upper|lower} lobe with {areas of reduced enhancement and small cavities, necrotising pneumonia|a thick-walled cavity {size} mm with an enhancing rim, lung abscess}.",
"Đông đặc thùy {trên|dưới} phổi {phải|trái} có {các vùng giảm ngấm thuốc và hang nhỏ, viêm phổi hoại tử|hang thành dày {size} mm, viền ngấm thuốc, áp xe phổi}."
],
"pleura": [
"{No effusion|Pleural effusion with enhancing, thickened pleura (split pleura sign)|Bronchopleural fistula with hydropneumothorax}.",
"{Không tràn dịch|Tràn dịch màng phổi, màng phổi dày ngấm thuốc (dấu màng phổi tách đôi)|Rò phế quản - màng phổi kèm tràn dịch tràn khí}."
]
},
"drop": [],
"end": [
[
"Complicated pneumonia of the {right|left} lung: {necrotising pneumonia|lung abscess}. Most lesions heal without surgery over weeks to months.",
"Viêm phổi biến chứng phổi {phải|trái}: {viêm phổi hoại tử|áp xe phổi}. Phần lớn tự lành không cần phẫu thuật sau vài tuần đến vài tháng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Fever, cough and fast breathing; lower lobe pneumonia may present as abdominal pain, upper lobe pneumonia as neck stiffness.",
"Sốt, ho, thở nhanh; viêm phổi thùy dưới có thể biểu hiện đau bụng, thùy trên có thể biểu hiện cứng cổ."
]
},
{
"kind": "epi",
"text": [
"Pneumonia is the most common acute infection and the leading cause of death in children worldwide.",
"Viêm phổi là nhiễm trùng cấp hay gặp nhất và là nguyên nhân tử vong hàng đầu ở trẻ em trên thế giới."
],
"ref": "38255434",
"quote": "The most common acute infection and leading cause of death in children worldwide is pneumonia."
},
{
"kind": "cut",
"text": [
"Lung ultrasound is more sensitive than the radiograph for pneumonia in children, with similar specificity.",
"Siêu âm phổi nhạy hơn X-quang trong chẩn đoán viêm phổi ở trẻ, độ đặc hiệu tương đương."
],
"ref": "39239917",
"quote": "Compared with chest radiography, lung ultrasound has higher sensitivity, similar specificity"
},
{
"kind": "epi",
"text": [
"Round pneumonia is a disease of young children, usually solitary and posterior, and other disease is rarely mistaken for it.",
"Viêm phổi tròn gặp ở trẻ nhỏ, thường đơn độc và nằm phía sau, hiếm khi nhầm với bệnh khác."
],
"ref": "17952428",
"quote": "Round pneumonia occurs in young children (mean age 5 years), tends to be a solitary lesion, and is most commonly posteriorly located."
},
{
"kind": "ddx",
"text": [
"Call round pneumonia only with a typical clinical picture; otherwise think of a mass or a congenital lesion. Also atelectasis, the thymus (sail sign), aspiration, tuberculosis.",
"Chỉ kết luận viêm phổi tròn khi lâm sàng điển hình; nếu không, nghĩ đến khối u hoặc dị dạng bẩm sinh. Ngoài ra: xẹp phổi, tuyến ức (dấu cánh buồm), hít sặc, lao."
],
"ref": "20686763",
"quote": "The diagnosis of round pneumonia should be made in children who have the typical clinical presentation along with chest radiographs demonstrating the characteristic findings."
},
{
"kind": "next",
"text": [
"Necrotising pneumonia is followed with ultrasound; CT is kept for a course that is not as expected.",
"Viêm phổi hoại tử được theo dõi bằng siêu âm; chỉ chụp cắt lớp khi diễn tiến không như mong đợi."
],
"ref": "38749797",
"quote": "Chest CT scans should be reserved for specific cases not following the expected clinical course."
},
{
"kind": "next",
"text": [
"No routine follow-up film is needed after an uneventful recovery.",
"Không cần chụp lại thường quy khi trẻ hồi phục bình thường."
],
"ref": "16010671",
"quote": "routine follow-up chest radiographs are not needed in childhood community-acquired pneumonia if the child has a clinically uneventful recovery."
},
{
"kind": "trap",
"text": [
"Look behind the heart and below the diaphragm on every film, and on the lateral view when there is one.",
"Luôn xem vùng sau tim và dưới vòm hoành, và phim nghiêng nếu có."
]
}
],
"see": []
},
{
"id": "effusion-us",
"region": "chest",
"urgent": 2,
"name": [
"Parapneumonic effusion and empyema",
"Tràn dịch cận viêm phổi và tràn mủ màng phổi"
],
"also": "tràn dịch màng phổi; tràn mủ màng phổi; vách hóa; dịch khu trú; dẫn lưu; tiêu sợi huyết; empyema; septations",
"fig": "pleural effusion empyema children ultrasound",
"variants": [
{
"id": "simple",
"exam": "us-chest",
"name": [
"Simple effusion",
"Tràn dịch đơn giản"
],
"set": {
"pleura": [
"Anechoic pleural effusion on the {right|left}, without septa, depth {depth} mm, estimated volume {vol} ml. Fluid moves freely with breathing.",
"Tràn dịch màng phổi {phải|trái}, dịch trong, không có vách, bề dày {depth} mm, thể tích ước tính {vol} ml. Dịch di chuyển tự do theo nhịp thở."
],
"lung": [
"Compressed lung above the fluid, consolidation {size} mm with air bronchograms.",
"Phổi phía trên dịch bị ép, đông đặc {size} mm có khí phế quản đồ."
]
},
"drop": [],
"end": [
[
"Simple parapneumonic effusion on the {right|left}, depth {depth} mm, without septa.",
"Tràn dịch cận viêm phổi {phải|trái} dạng đơn giản, bề dày {depth} mm, không có vách."
]
]
},
{
"id": "complex",
"exam": "us-chest",
"name": [
"Septated or echogenic effusion, empyema",
"Dịch có vách hoặc có hồi âm, tràn mủ"
],
"set": {
"pleura": [
"{Right|Left} pleural effusion, depth {depth} mm, {with floating echoes|with {thin|thick} septa|loculated, honeycomb}, pleura thickened to {thick} mm.",
"Tràn dịch màng phổi {phải|trái}, bề dày {depth} mm, {có hồi âm lơ lửng|có vách {mỏng|dày}|khu trú nhiều ngăn, dạng tổ ong}, màng phổi dày {thick} mm."
],
"lung": [
"Adjacent lung consolidated{, with hypoechoic areas without flow| without necrosis}.",
"Nhu mô phổi kế cận đông đặc{, có vùng giảm âm không có dòng chảy|, không có hoại tử}."
],
"diaphragm": [
"Hemidiaphragm on that side moves {less|normally}.",
"Vòm hoành bên đó vận động {giảm|bình thường}."
]
},
"drop": [],
"end": [
[
"Complicated parapneumonic effusion or empyema on the {right|left}, {with septa|loculated}. Drainage with or without fibrinolytics to be discussed; the site with the deepest pocket is marked on the skin if needed.",
"Tràn dịch cận viêm phổi biến chứng hoặc tràn mủ màng phổi {phải|trái}, {có vách|khu trú nhiều ngăn}. Đề nghị bàn dẫn lưu kèm hoặc không kèm thuốc tiêu sợi huyết; có thể đánh dấu vị trí dịch sâu nhất trên da."
]
]
},
{
"id": "xr",
"exam": "xr-chest",
"name": [
"Large effusion on the film",
"Tràn dịch lượng nhiều trên X-quang"
],
"set": {
"pleura": [
"Opacity of the {right|left} hemithorax with a meniscus, reaching {level}, {free|loculated, without a meniscus}.",
"Mờ nửa ngực {phải|trái} có đường cong Damoiseau, lên tới {level}, {dịch tự do|khu trú, không có đường cong}."
],
"heart": [
"Heart size normal. Mediastinum {shifted to the other side|in the midline}.",
"Kích thước tim bình thường. Trung thất {bị đẩy sang bên đối diện|ở giữa}."
],
"lungs": [
"Underlying lung not assessable on the film. The other lung is clear.",
"Nhu mô phổi phía dưới không đánh giá được trên phim. Phổi bên đối diện sáng."
],
"diaphragm": [
"The hemidiaphragm on that side is hidden by the fluid.",
"Vòm hoành bên tràn dịch bị dịch che lấp."
]
},
"drop": [],
"end": [
[
"Large {right|left} pleural effusion{, with mediastinal shift| without mediastinal shift}. Ultrasound for septa and drainage advised.",
"Tràn dịch màng phổi {phải|trái} lượng nhiều{, đẩy lệch trung thất|, không đẩy lệch trung thất}. Đề nghị siêu âm đánh giá vách và định hướng dẫn lưu."
]
]
},
{
"id": "drain",
"exam": "us-chest",
"name": [
"After drainage",
"Sau dẫn lưu"
],
"set": {
"pleura": [
"Drain in the {right|left} pleural space. {Little fluid left, {depth} mm|Residual loculated pocket {vol} ml not connected to the drain}.",
"Ống dẫn lưu trong khoang màng phổi {phải|trái}. {Còn ít dịch, {depth} mm|Còn ổ dịch khu trú {vol} ml không thông với ống dẫn lưu}."
],
"lung": [
"Lung {re-expanded|still partly consolidated}.",
"Phổi {nở tốt|còn đông đặc một phần}."
]
},
"drop": [],
"end": [
[
"After drainage of the {right|left} pleural space: {little fluid left|residual loculated pocket}.",
"Sau dẫn lưu khoang màng phổi {phải|trái}: {còn ít dịch|còn ổ dịch khu trú}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Fever that persists 48 to 72 hours into treatment of pneumonia, chest pain, dullness on one side.",
"Sốt kéo dài sau 48 đến 72 giờ điều trị viêm phổi, đau ngực, gõ đục một bên."
]
},
{
"kind": "epi",
"text": [
"Most empyema in children follows pneumonia.",
"Phần lớn tràn mủ màng phổi ở trẻ là hậu quả của viêm phổi."
],
"ref": "38584781",
"quote": "The most common cause of empyema in children is parapneumonic effusion."
},
{
"kind": "next",
"text": [
"Radiograph and ultrasound are the first tests and CT is not usually needed; the findings in the pleural space guide the use of fibrinolytics.",
"X-quang và siêu âm là khảo sát đầu tiên, thường không cần chụp cắt lớp; hình ảnh khoang màng phổi định hướng dùng thuốc tiêu sợi huyết."
],
"ref": "32919518",
"quote": "Patients have initial imaging with chest radiography and ultrasound, which can also be used to assess the lung parenchyma, to identify pleural fluid; CT scanning is not usually indicated."
},
{
"kind": "cut",
"text": [
"With a drain and fibrinolytics, children without complex septa on the first ultrasound failed treatment about twice as often.",
"Khi dẫn lưu kèm tiêu sợi huyết, trẻ không có vách phức tạp trên siêu âm ban đầu thất bại điều trị nhiều gấp khoảng hai lần."
],
"ref": "26964704",
"quote": "absence of complex septations on baseline ultrasound (odds ratio=2.1)"
},
{
"kind": "trap",
"text": [
"No single ultrasound feature predicted a second intervention, and readers agreed poorly: describe what you see without promising the outcome.",
"Không dấu hiệu siêu âm nào dự báo được can thiệp lần hai, và các người đọc ít đồng thuận: mô tả đúng điều thấy, không hứa trước kết quả."
],
"ref": "35438254",
"quote": "There was minimal interobserver agreement in reporting ultrasound characteristics despite more objective criteria."
},
{
"kind": "trap",
"text": [
"CT shows fewer septa than MRI and ultrasound.",
"Cắt lớp vi tính thấy ít vách hơn cộng hưởng từ và siêu âm."
],
"ref": "33963675",
"quote": "Septations within the fluid were detected in 16 (84.2%) patients on MRI, and in 14 (73.7%) patients on MDCT."
},
{
"kind": "epi",
"text": [
"Most children recover completely; long-term damage is rare.",
"Phần lớn trẻ hồi phục hoàn toàn; di chứng lâu dài hiếm gặp."
],
"ref": "22945017",
"quote": "virtually all children with pleural empyema have no long-term sequelae."
},
{
"kind": "ddx",
"text": [
"Haemothorax, chylothorax, tumour (lymphoma), heart failure, tuberculous effusion, which in Vietnam must be thought of when the fluid is lymphocytic.",
"Tràn máu, tràn dưỡng chấp màng phổi, khối u (lymphoma), suy tim, tràn dịch do lao (ở Việt Nam cần nghĩ đến khi dịch ưu thế lympho)."
]
}
],
"see": []
},
{
"id": "tuberculosis",
"region": "chest",
"urgent": 2,
"name": [
"Pulmonary tuberculosis",
"Lao phổi"
],
"also": "lao phổi; lao sơ nhiễm; hạch trung thất; lao kê; hang lao; tràn dịch do lao; tuberculosis; Ghon",
"fig": "tuberculosis children chest imaging",
"variants": [
{
"id": "primary",
"exam": "xr-chest",
"name": [
"Primary tuberculosis",
"Lao sơ nhiễm"
],
"set": {
"heart": [
"Enlarged {right paratracheal|hilar|right paratracheal and hilar} lymph nodes. Heart size normal.",
"Hạch {cạnh khí quản phải|rốn phổi|cạnh khí quản phải và rốn phổi} to. Bóng tim không to."
],
"lungs": [
"{No parenchymal opacity|Consolidation of the {right upper lobe|right middle lobe|left lower lobe}}. On the lateral view {subcarinal nodes fill the space below the carina|no subcarinal mass}.",
"{Không có tổn thương nhu mô|Đông đặc {thùy trên phổi phải|thùy giữa phổi phải|thùy dưới phổi trái}}. Trên phim nghiêng {hạch dưới carina lấp đầy vùng dưới chỗ chia khí quản|không thấy khối dưới carina}."
],
"airway": [
"{Trachea and main bronchi patent|The {right|left} main bronchus narrowed by nodes}.",
"{Khí quản và phế quản gốc thông|Phế quản gốc {phải|trái} bị hạch chèn hẹp}."
]
},
"drop": [],
"end": [
[
"Hilar and mediastinal lymphadenopathy{ without parenchymal lesion| with parenchymal consolidation}, suggesting primary tuberculosis in the right setting. Microbiological testing advised.",
"Hạch rốn phổi và trung thất to{, chưa có tổn thương nhu mô| kèm đông đặc nhu mô}, gợi ý lao sơ nhiễm nếu bệnh cảnh phù hợp. Đề nghị xét nghiệm vi sinh tìm vi khuẩn lao."
]
]
},
{
"id": "miliary",
"exam": "xr-chest",
"name": [
"Miliary tuberculosis",
"Lao kê"
],
"set": {
"lungs": [
"Countless tiny nodules of 1 to 3 mm, evenly spread through both lungs. {No|With} hilar nodes.",
"Vô số nốt rất nhỏ 1 đến 3 mm, phân bố đều khắp hai phổi. {Không có|Có} hạch rốn phổi."
]
},
"drop": [],
"end": [
[
"Miliary pattern in both lungs, suggesting miliary tuberculosis. Look for tuberculous meningitis: neurological assessment and brain imaging if indicated.",
"Hình ảnh lao kê hai phổi. Cần tìm lao màng não: khám thần kinh và chụp sọ não nếu có chỉ định."
]
]
},
{
"id": "ct",
"exam": "ct-chest",
"name": [
"CT of nodes and airway",
"Cắt lớp vi tính hạch và đường thở"
],
"set": {
"technique": [
"After contrast, paediatric low-dose protocol.",
"Sau tiêm thuốc cản quang, quy trình liều thấp cho trẻ em."
],
"mediastinum": [
"Enlarged nodes in the {paratracheal|subcarinal|hilar} stations, up to {size} mm, with {low-attenuation centres and rim enhancement|calcification|homogeneous enhancement}.",
"Hạch to ở nhóm {cạnh khí quản|dưới carina|rốn phổi}, tới {size} mm, {trung tâm giảm tỷ trọng, viền ngấm thuốc|có vôi hóa|ngấm thuốc đồng nhất}."
],
"airway": [
"{Airways patent|Compression of the {bronchus intermedius|left main bronchus} by nodes, with air trapping or collapse distally}.",
"{Đường thở thông|Hạch chèn ép {phế quản trung gian|phế quản gốc trái}, ứ khí hoặc xẹp phổi phía dưới}."
],
"lungs": [
"{No parenchymal lesion|Consolidation of {level} with {tree-in-bud nodules|small cavities}}.",
"{Không có tổn thương nhu mô|Đông đặc {level} kèm {nốt dạng nụ cây|hang nhỏ}}."
]
},
"drop": [],
"end": [
[
"Mediastinal lymphadenopathy with necrotic centres{, without airway compression|, compressing the airway}, typical of tuberculosis.",
"Hạch trung thất hoại tử trung tâm{, chưa chèn ép đường thở|, chèn ép đường thở}, điển hình của lao."
]
]
},
{
"id": "cavity",
"exam": "xr-chest",
"name": [
"Adult-type disease in an adolescent",
"Lao thể người lớn ở trẻ vị thành niên"
],
"set": {
"lungs": [
"Consolidation of the {right|left} upper lobe with a cavity of {size} mm{ and nodules in the other lung| without spread}.",
"Đông đặc thùy trên phổi {phải|trái} có hang {size} mm{ kèm các nốt ở phổi đối diện|, chưa thấy lan tràn}."
]
},
"drop": [],
"end": [
[
"Cavitating upper lobe disease, suggesting post-primary tuberculosis. Infectious: isolation and sputum testing advised.",
"Tổn thương thùy trên có hang, gợi ý lao hậu sơ nhiễm. Có khả năng lây: đề nghị cách ly và xét nghiệm đờm."
]
]
},
{
"id": "pleural",
"exam": "us-chest",
"name": [
"Tuberculous pleural effusion",
"Tràn dịch màng phổi do lao"
],
"set": {
"pleura": [
"{Right|Left} pleural effusion, depth {depth} mm, {with fine septa and fibrin strands|anechoic}, pleura thickened, {nodular|smooth}.",
"Tràn dịch màng phổi {phải|trái}, bề dày {depth} mm, {có vách mảnh và sợi fibrin|dịch trong}, màng phổi dày, {dạng nốt|đều}."
]
},
"drop": [],
"end": [
[
"{Right|Left} pleural effusion with septa in a child with suspected tuberculosis. Pleural fluid analysis advised.",
"Tràn dịch màng phổi {phải|trái} có vách ở trẻ nghi lao. Đề nghị xét nghiệm dịch màng phổi."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Contact with a case, cough over 2 weeks, weight loss or poor growth, fever. Young children rarely have bacteria in their sputum.",
"Có tiếp xúc nguồn lây, ho trên 2 tuần, sụt cân hoặc chậm lớn, sốt. Trẻ nhỏ hiếm khi tìm thấy vi khuẩn trong đờm."
]
},
{
"kind": "epi",
"text": [
"On CT most children with tuberculosis had mediastinal or hilar nodes, and in some only CT suggested the diagnosis.",
"Trên cắt lớp vi tính, phần lớn trẻ lao có hạch trung thất hoặc rốn phổi, và ở một số trẻ chỉ cắt lớp mới gợi ý được chẩn đoán."
],
"ref": "9124105",
"quote": "Mediastinal and hilar lymphadenopathy was seen in 34 patients (83%)."
},
{
"kind": "trap",
"text": [
"The lateral film shows subcarinal nodes that the frontal view misses, but readers often disagree about nodes.",
"Phim nghiêng thấy hạch dưới carina mà phim thẳng bỏ sót, nhưng người đọc thường không đồng thuận về hạch."
],
"ref": "29052774",
"quote": "However poor interobserver agreement has been reported for radiologist and clinician assessment of lymphadenopathy."
},
{
"kind": "next",
"text": [
"The radiograph remains the first test despite reader variation; CT shows nodes better but costs more and gives more radiation.",
"X-quang vẫn là xét nghiệm đầu tiên dù khác biệt giữa người đọc; cắt lớp thấy hạch rõ hơn nhưng tốn kém và nhiều tia xạ hơn."
],
"ref": "37069395",
"quote": "Chest radiographs provided the mainstay of diagnosis in children, despite high inter-reader variability limiting its accuracy."
},
{
"kind": "epi",
"text": [
"Mediastinal ultrasound found nodes in many children with tuberculosis, including most with a normal or doubtful film.",
"Siêu âm trung thất phát hiện hạch ở nhiều trẻ lao, kể cả phần lớn trẻ có phim bình thường hoặc nghi ngờ."
],
"ref": "33431316",
"quote": "Three retrospective studies reported mediastinal lymphadenopathy on ultrasound for most cases presenting with a normal or inconclusive CXR."
},
{
"kind": "cut",
"text": [
"A film suggestive of tuberculosis raised the odds of culture-confirmed disease about tenfold.",
"Phim gợi ý lao làm tăng khoảng mười lần khả năng cấy dương tính."
],
"ref": "26376315",
"quote": "with a chest radiograph (CXR) suggestive of PTB (AOR: 10.0, 95% CI: 3.22-31.2)"
},
{
"kind": "ddx",
"text": [
"Lymphoma, bacterial pneumonia, a normal thymus, histoplasmosis, sarcoidosis, Langerhans cell histiocytosis.",
"Lymphoma, viêm phổi vi khuẩn, tuyến ức bình thường, nhiễm nấm histoplasma, sarcoidosis, mô bào Langerhans."
]
},
{
"kind": "next",
"text": [
"Notify and treat within the national tuberculosis programme; screen the household contacts.",
"Báo cáo và điều trị theo chương trình chống lao quốc gia; tầm soát người tiếp xúc trong gia đình."
]
}
],
"see": [
"30762202"
]
},
{
"id": "foreign-body",
"region": "chest",
"urgent": 3,
"name": [
"Inhaled foreign body",
"Dị vật đường thở"
],
"also": "dị vật đường thở; hít dị vật; ứ khí một bên; xẹp phổi; hạt đậu phộng; nội soi phế quản; foreign body aspiration",
"fig": "foreign body aspiration children",
"variants": [
{
"id": "trapping",
"exam": "xr-chest",
"name": [
"Air trapping on one side",
"Ứ khí một bên"
],
"set": {
"lungs": [
"The {right|left} lung is more lucent and larger, with fewer vessels, and does not empty on the {expiratory|decubitus} film.",
"Phổi {phải|trái} sáng hơn và lớn hơn, ít mạch máu, không xẹp đi trên phim {thở ra|nằm nghiêng}."
],
"heart": [
"Heart size normal. Mediastinum shifted away from the lucent lung {on expiration|on both films}.",
"Kích thước tim bình thường. Trung thất bị đẩy về phía đối diện với phổi sáng {khi thở ra|trên cả hai phim}."
],
"diaphragm": [
"{Right|Left} hemidiaphragm low and flat.",
"Vòm hoành {phải|trái} hạ thấp, dẹt."
]
},
"drop": [],
"end": [
[
"Air trapping in the {right|left} lung, suggesting an inhaled foreign body. Bronchoscopy advised.",
"Ứ khí phổi {phải|trái}, gợi ý dị vật đường thở. Đề nghị nội soi phế quản."
]
]
},
{
"id": "atelectasis",
"exam": "xr-chest",
"name": [
"Collapse or persistent consolidation",
"Xẹp phổi hoặc đông đặc kéo dài"
],
"set": {
"lungs": [
"{Collapse|Consolidation that has not cleared for {time}} of the {right lower lobe|right middle lobe|left lower lobe}, with loss of volume.",
"{Xẹp|Đông đặc không tan sau {time}} {thùy dưới phổi phải|thùy giữa phổi phải|thùy dưới phổi trái}, kèm giảm thể tích."
],
"heart": [
"Mediastinum {in the midline|pulled towards the collapsed lobe}. Heart size normal.",
"Trung thất {ở giữa|bị kéo về phía thùy xẹp}. Bóng tim không to."
]
},
"drop": [],
"end": [
[
"{Collapse|Non-resolving consolidation} of the {right lower lobe|right middle lobe|left lower lobe}. An inhaled foreign body should be excluded.",
"{Xẹp|Đông đặc không tan} {thùy dưới phổi phải|thùy giữa phổi phải|thùy dưới phổi trái}. Cần loại trừ dị vật đường thở."
]
]
},
{
"id": "ct",
"exam": "ct-chest",
"name": [
"Low-dose CT",
"Cắt lớp vi tính liều thấp"
],
"set": {
"technique": [
"Without contrast, low-dose paediatric protocol, thin reconstructions and minimum-intensity projections.",
"Không tiêm thuốc cản quang, quy trình liều thấp cho trẻ em, tái tạo lát mỏng và chiếu cường độ tối thiểu."
],
"airway": [
"{Filling defect of {size} mm in the {right main|bronchus intermedius|left main|left lower lobe} bronchus, suggesting a foreign body|Trachea and bronchi patent, no filling defect}.",
"{Hình khuyết {size} mm trong phế quản {gốc phải|trung gian|gốc trái|thùy dưới trái}, gợi ý dị vật|Khí quản và phế quản thông, không có hình khuyết}."
],
"lungs": [
"{Air trapping|Collapse|No abnormality} of the lung beyond.",
"{Ứ khí|Xẹp phổi|Không bất thường} nhu mô phía sau."
]
},
"drop": [],
"end": [
[
"{Foreign body in the bronchial tree, bronchoscopy advised|No foreign body in the airways on CT}.",
"{Dị vật trong cây phế quản, đề nghị nội soi phế quản|Không thấy dị vật đường thở trên cắt lớp vi tính}."
]
]
},
{
"id": "normal",
"exam": "xr-chest",
"name": [
"Normal film, story fits",
"Phim bình thường, bệnh sử gợi ý"
],
"set": {
"lungs": [
"Both lungs equally aerated on inspiration and expiration, no opaque foreign body.",
"Hai phổi thông khí đều trên phim hít vào và thở ra, không thấy dị vật cản quang."
]
},
"drop": [],
"end": [
[
"No radiographic sign of an inhaled foreign body. A normal film does not exclude it: bronchoscopy if the story fits.",
"Chưa thấy dấu hiệu dị vật đường thở trên X-quang. Phim bình thường không loại trừ: nội soi phế quản nếu bệnh sử phù hợp."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Sudden choking and cough while eating or playing, mostly between 1 and 3 years of age, often with nuts or seeds. Parents may forget the episode.",
"Đột ngột sặc và ho khi đang ăn hoặc chơi, chủ yếu ở trẻ 1 đến 3 tuổi, thường do hạt đậu, hạt dưa. Cha mẹ có thể quên kể."
]
},
{
"kind": "trap",
"text": [
"Inspiratory and expiratory films are neither sensitive nor specific; when the object does not show, obstructive emphysema is the most specific sign.",
"Phim hít vào - thở ra không nhạy cũng không đặc hiệu; khi không thấy dị vật, ứ khí tắc nghẽn là dấu hiệu đặc hiệu nhất."
],
"ref": "22018977",
"quote": "Chest radiography during inspiration and expiration, often performed as the first-line radiographic investigation, has a low sensitivity and specificity."
},
{
"kind": "next",
"text": [
"Air trapping is the most common abnormal sign, and any abnormal film makes a foreign body probable.",
"Ứ khí là dấu hiệu bất thường hay gặp nhất, và phim bất thường bất kỳ đều gợi ý có dị vật."
],
"ref": "27071446",
"quote": "The presence of any radiologic finding suggests that endoscopy should be performed, as a foreign body is probable."
},
{
"kind": "cut",
"text": [
"Low-dose CT is highly sensitive and specific and can avoid bronchoscopies that find nothing.",
"Cắt lớp vi tính liều thấp có độ nhạy và độ đặc hiệu cao, giúp tránh nội soi không cần thiết."
],
"ref": "36621123",
"quote": "The sensitivity and specificity of CT were 98.8% and 96.6%, respectively."
},
{
"kind": "next",
"text": [
"No prediction score is reliable enough to replace bronchoscopy when the story fits.",
"Chưa có thang điểm nào đủ tin cậy để thay nội soi khi bệnh sử phù hợp."
],
"ref": "34264309",
"quote": "No current models can be recommended to guide clinical decision-making."
},
{
"kind": "ddx",
"text": [
"Asthma, pneumonia, mucus plug, congenital lobar overinflation, Swyer-James lung, swallowed foreign body in the oesophagus pressing on the trachea.",
"Hen, viêm phổi, nút nhầy, ứ khí thùy phổi bẩm sinh, phổi Swyer-James, dị vật thực quản chèn ép khí quản."
]
}
],
"see": []
},
{
"id": "pneumothorax",
"region": "chest",
"urgent": 3,
"name": [
"Pneumothorax",
"Tràn khí màng phổi"
],
"also": "tràn khí màng phổi; tràn khí áp lực; tràn khí tự phát; mất dấu trượt phổi; điểm phổi; lung point; pneumothorax",
"fig": "pneumothorax children radiograph",
"variants": [
{
"id": "simple",
"exam": "xr-chest",
"name": [
"Pneumothorax without tension",
"Tràn khí màng phổi không áp lực"
],
"set": {
"pleura": [
"{Right|Left} pneumothorax: visceral pleural line {d} mm from the chest wall at the {apex|level of the hilum}, no lung markings beyond it.",
"Tràn khí màng phổi {phải|trái}: đường màng phổi tạng cách thành ngực {d} mm ở {đỉnh phổi|ngang rốn phổi}, ngoài đường này không có vân phổi."
],
"lungs": [
"The {right|left} lung partly collapsed. {No bulla seen|Apical bulla or bleb}. The other lung is clear.",
"Phổi {phải|trái} xẹp một phần. {Không thấy bóng khí|Có bóng khí ở đỉnh phổi}. Phổi bên đối diện sáng."
],
"heart": [
"Heart size normal. Mediastinum in the midline.",
"Kích thước tim bình thường. Trung thất ở giữa."
]
},
"drop": [],
"end": [
[
"{Right|Left} pneumothorax, {small|large}, without signs of tension.",
"Tràn khí màng phổi {phải|trái} lượng {ít|nhiều}, không có dấu hiệu áp lực."
]
]
},
{
"id": "tension",
"exam": "xr-chest",
"name": [
"Tension pneumothorax",
"Tràn khí màng phổi áp lực"
],
"set": {
"pleura": [
"Large {right|left} pneumothorax with a completely collapsed lung at the hilum.",
"Tràn khí màng phổi {phải|trái} lượng nhiều, phổi xẹp hoàn toàn về rốn phổi."
],
"lungs": [
"No lung markings in the {right|left} hemithorax. The other lung compressed.",
"Không còn vân phổi ở nửa ngực {phải|trái}. Phổi bên đối diện bị ép."
],
"heart": [
"Heart size normal. Mediastinum shifted to the {left|right}.",
"Kích thước tim bình thường. Trung thất bị đẩy sang {trái|phải}."
],
"diaphragm": [
"{Right|Left} hemidiaphragm flattened or inverted.",
"Vòm hoành {phải|trái} dẹt hoặc đảo ngược."
]
},
"drop": [],
"end": [
[
"Tension pneumothorax on the {right|left}. Immediate decompression; the treating doctor was told at once.",
"Tràn khí màng phổi áp lực bên {phải|trái}. Cần giải áp ngay; đã báo bác sĩ điều trị."
]
]
},
{
"id": "supine",
"exam": "xr-chest",
"name": [
"Anterior pneumothorax on a supine newborn film",
"Tràn khí phía trước trên phim nằm sơ sinh"
],
"set": {
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
],
"pleura": [
"{Right|Left} hemithorax more lucent, deep costophrenic sulcus, unusually sharp heart border and diaphragm on that side.",
"Nửa ngực {phải|trái} sáng hơn, góc sườn hoành sâu, bờ tim và vòm hoành bên đó sắc nét bất thường."
],
"lungs": [
"Lung markings reach the chest wall; no visible pleural line.",
"Vân phổi vẫn ra tới thành ngực; không thấy đường màng phổi."
],
"devices": [
"{Endotracheal tube tip at {level}|No endotracheal tube}. {Chest drain|No chest drain}.",
"{Đầu nội khí quản ngang {level}|Không có ống nội khí quản}. {Có|Không có} dẫn lưu màng phổi."
]
},
"drop": [],
"end": [
[
"Signs of an anterior {right|left} pneumothorax on a supine film. Lung ultrasound or a horizontal-beam film can confirm it.",
"Dấu hiệu tràn khí màng phổi phía trước bên {phải|trái} trên phim nằm. Siêu âm phổi hoặc phim tia ngang giúp xác định."
]
]
},
{
"id": "us",
"exam": "us-chest",
"name": [
"Lung ultrasound",
"Siêu âm phổi"
],
"set": {
"lung": [
"{Right|Left}: no lung sliding, no B lines, barcode sign on M-mode, {with a lung point at the {level}|without a lung point}.",
"Bên {phải|trái}: mất dấu trượt phổi, không có đường B, dấu mã vạch trên M-mode, {có điểm phổi tại {level}|không thấy điểm phổi}."
],
"pleura": [
"No pleural effusion.",
"Không có tràn dịch màng phổi."
]
},
"drop": [],
"end": [
[
"Ultrasound signs of a {right|left} pneumothorax{, partial, with a lung point|, probably large, no lung point found}.",
"Dấu hiệu siêu âm tràn khí màng phổi {phải|trái}{, không hoàn toàn, có điểm phổi|, có thể lượng nhiều, không tìm thấy điểm phổi}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Sudden chest pain and breathlessness in a tall, thin adolescent; sudden worsening of a ventilated newborn; asthma or cystic lung disease.",
"Đau ngực và khó thở đột ngột ở trẻ vị thành niên cao gầy; trẻ sơ sinh thở máy xấu đi đột ngột; trẻ hen hoặc bệnh phổi dạng nang."
]
},
{
"kind": "cut",
"text": [
"In newborns, lung ultrasound diagnosed pneumothorax with about 99% sensitivity and 98% specificity; the lung point helps to grade its size.",
"Ở trẻ sơ sinh, siêu âm phổi chẩn đoán tràn khí màng phổi với độ nhạy khoảng 99% và độ đặc hiệu 98%; điểm phổi giúp ước lượng mức độ."
],
"ref": "33341304",
"quote": "Lung point could help judge the severity of pneumothorax."
},
{
"kind": "epi",
"text": [
"Primary spontaneous pneumothorax came back in about 40% of children, mostly within a year; a CT without blebs did not predict who would be spared.",
"Tràn khí màng phổi tự phát nguyên phát tái phát ở khoảng 40% trẻ, phần lớn trong năm đầu; cắt lớp không thấy bóng khí không dự báo được trẻ nào không tái phát."
],
"ref": "29361279",
"quote": "A negative CT scan for subpleural blebs did not predict recurrence."
},
{
"kind": "next",
"text": [
"Symptoms guide treatment: observation, aspiration or a drain. Routine CT has not been shown to help.",
"Triệu chứng quyết định điều trị: theo dõi, chọc hút hoặc dẫn lưu. Chưa có bằng chứng chụp cắt lớp thường quy có lợi."
],
"ref": "37130765",
"quote": "There is no evidence of benefit for cross-sectional imaging."
},
{
"kind": "trap",
"text": [
"On a supine film the air lies in front: look for a deep costophrenic angle and a sharp heart border. A skin fold continues beyond the chest wall.",
"Trên phim nằm, khí nằm phía trước: tìm góc sườn hoành sâu và bờ tim sắc nét. Nếp da thì kéo dài ra ngoài thành ngực."
]
},
{
"kind": "ddx",
"text": [
"Skin fold, bulla or pneumatocele, congenital lobar overinflation, diaphragmatic hernia, pneumomediastinum.",
"Nếp da, bóng khí hoặc kén khí, ứ khí thùy bẩm sinh, thoát vị hoành, tràn khí trung thất."
]
},
{
"kind": "next",
"text": [
"Tension is treated before any film. Tell the treating doctor at once about any pneumothorax in a ventilated child.",
"Tràn khí áp lực phải xử trí trước khi chụp. Báo ngay bác sĩ điều trị mọi trường hợp tràn khí ở trẻ thở máy."
]
}
],
"see": [
"38409329"
]
},
{
"id": "neonatal-chest",
"region": "chest",
"urgent": 3,
"name": [
"Respiratory distress in the newborn",
"Suy hô hấp sơ sinh"
],
"also": "bệnh màng trong; thở nhanh thoáng qua; hít phân su; tràn khí; vị trí ống; RDS; TTN; MAS; siêu âm phổi sơ sinh",
"fig": "respiratory distress syndrome newborn radiograph",
"variants": [
{
"id": "rds",
"exam": "xr-chest",
"name": [
"Surfactant deficiency (hyaline membrane disease)",
"Thiếu surfactant (bệnh màng trong)"
],
"set": {
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
],
"lungs": [
"Low lung volumes. Diffuse fine granular opacities in both lungs with air bronchograms reaching the periphery. {Heart borders still seen|Heart borders lost, white lungs}.",
"Thể tích phổi giảm. Mờ dạng hạt mịn lan tỏa hai phổi, khí phế quản đồ ra tới ngoại vi. {Bờ tim còn thấy|Mất bờ tim, phổi trắng}."
],
"devices": [
"{No tubes or lines|Lines and tubes: {level}}.",
"{Không có ống thông hoặc catheter|Ống thông và catheter: {level}}."
]
},
"drop": [],
"end": [
[
"Appearance of surfactant deficiency in a preterm baby{, heart borders still seen|, heart borders lost}.",
"Hình ảnh thiếu surfactant ở trẻ non tháng{, còn thấy bờ tim|, mất bờ tim}."
]
]
},
{
"id": "ttn",
"exam": "xr-chest",
"name": [
"Transient tachypnoea",
"Thở nhanh thoáng qua"
],
"set": {
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
],
"lungs": [
"Normal or increased lung volumes. Prominent perihilar streaks, fluid in the fissures{, small effusions|, no effusion}.",
"Thể tích phổi bình thường hoặc tăng. Các vệt mờ quanh rốn phổi, dịch trong rãnh liên thùy{, tràn dịch màng phổi lượng ít|, không tràn dịch}."
],
"devices": [
"{No tubes or lines|Lines and tubes: {level}}.",
"{Không có ống thông hoặc catheter|Ống thông và catheter: {level}}."
]
},
"drop": [],
"end": [
[
"Appearance of transient tachypnoea of the newborn. Expected to clear within 48 to 72 hours.",
"Hình ảnh thở nhanh thoáng qua ở trẻ sơ sinh. Thường hết sau 48 đến 72 giờ."
]
]
},
{
"id": "mas",
"exam": "xr-chest",
"name": [
"Meconium aspiration",
"Hít phân su"
],
"set": {
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
],
"lungs": [
"Hyperinflated lungs with coarse, patchy, asymmetric opacities and areas of overinflation.",
"Hai phổi ứ khí, các đám mờ thô, rải rác, không đối xứng, xen các vùng tăng sáng."
],
"pleura": [
"{No air leak|Pneumothorax on the {right|left}|Pneumomediastinum}.",
"{Không có tràn khí|Tràn khí màng phổi {phải|trái}|Tràn khí trung thất}."
],
"devices": [
"{No tubes or lines|Lines and tubes: {level}}.",
"{Không có ống thông hoặc catheter|Ống thông và catheter: {level}}."
]
},
"drop": [],
"end": [
[
"Appearance of meconium aspiration{, no air leak|, with air leak}.",
"Hình ảnh hít phân su{, chưa có tràn khí|, có tràn khí}."
]
]
},
{
"id": "cdh",
"exam": "xr-chest",
"name": [
"Diaphragmatic hernia",
"Thoát vị hoành"
],
"set": {
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
],
"lungs": [
"Gas-filled loops in the {left|right} hemithorax. Contralateral lung aerated.",
"Các quai ruột chứa hơi trong nửa ngực {trái|phải}. Phổi bên đối diện thông khí."
],
"heart": [
"Heart size normal. Mediastinum shifted to the {right|left}.",
"Kích thước tim bình thường. Trung thất bị đẩy sang {phải|trái}."
],
"diaphragm": [
"{Left|Right} hemidiaphragm not seen.",
"Không thấy vòm hoành {trái|phải}."
]
},
"drop": [],
"end": [
[
"Congenital diaphragmatic hernia on the {left|right}. See the dedicated template for the full report.",
"Thoát vị hoành bẩm sinh bên {trái|phải}. Xem mẫu riêng để viết phiếu đầy đủ."
]
]
},
{
"id": "tubes",
"exam": "xr-chest",
"name": [
"Lines and tubes",
"Vị trí ống và catheter"
],
"set": {
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
],
"devices": [
"Endotracheal tube tip at {level}. Gastric tube tip {in the stomach|in the oesophagus}. Umbilical venous catheter tip {at the junction of the inferior vena cava and right atrium|in the liver|in the heart}. Umbilical arterial catheter tip at {level2}.",
"Đầu nội khí quản ngang {level}. Đầu ống thông dạ dày {trong dạ dày|trong thực quản}. Đầu catheter tĩnh mạch rốn {ở chỗ nối tĩnh mạch chủ dưới và nhĩ phải|trong gan|trong tim}. Đầu catheter động mạch rốn ngang {level2}."
]
},
"drop": [],
"end": [
[
"Lines and tubes as described; {all in a suitable position|adjustment advised for the tube or catheter described}.",
"Vị trí ống và catheter như mô tả; {tất cả ở vị trí phù hợp|đề nghị điều chỉnh ống hoặc catheter như đã mô tả}."
]
]
},
{
"id": "us-rds",
"exam": "us-chest",
"name": [
"Lung ultrasound: surfactant deficiency",
"Siêu âm phổi: thiếu surfactant"
],
"set": {
"lung": [
"Confluent B lines in both lungs (white lung), thickened irregular pleural line, subpleural consolidations with air bronchograms. Lung ultrasound score {stage} of 18.",
"Đường B hợp lưu hai phổi (phổi trắng), đường màng phổi dày, không đều, ổ đông đặc dưới màng phổi có khí phế quản đồ. Điểm siêu âm phổi {stage} trên 18."
]
},
"drop": [],
"end": [
[
"Lung ultrasound pattern of surfactant deficiency, score {stage}. To be read with oxygen need for the surfactant decision.",
"Hình ảnh siêu âm phổi của thiếu surfactant, điểm {stage}. Đối chiếu nhu cầu oxy để quyết định dùng surfactant."
]
]
},
{
"id": "us-ttn",
"exam": "us-chest",
"name": [
"Lung ultrasound: transient tachypnoea",
"Siêu âm phổi: thở nhanh thoáng qua"
],
"set": {
"lung": [
"Regular pleural line, B lines more dense in the {lower|posterior} fields, {double lung point|no double lung point}. No consolidation.",
"Đường màng phổi đều, đường B dày hơn ở vùng {dưới|sau}, {có|không có} dấu điểm phổi kép. Không có đông đặc."
]
},
"drop": [],
"end": [
[
"Lung ultrasound pattern of transient tachypnoea, without consolidation.",
"Hình ảnh siêu âm phổi phù hợp thở nhanh thoáng qua, không có đông đặc."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Gestational age, hours of life, the mode of delivery and the maternal history matter more than any single sign.",
"Tuổi thai, số giờ sau sinh, cách sinh và tiền sử mẹ quan trọng hơn mọi dấu hiệu đơn lẻ."
]
},
{
"kind": "epi",
"text": [
"Transient tachypnoea is the most common cause of respiratory distress in term newborns.",
"Thở nhanh thoáng qua là nguyên nhân hay gặp nhất gây suy hô hấp ở trẻ đủ tháng."
],
"ref": "32753712",
"quote": "TTN represents the most common etiology of respiratory distress in term gestation newborns"
},
{
"kind": "cut",
"text": [
"The lung ultrasound score predicts the need for a first dose of surfactant well, although cut-offs differ between studies.",
"Điểm siêu âm phổi dự báo tốt nhu cầu surfactant liều đầu, dù ngưỡng khác nhau giữa các nghiên cứu."
],
"ref": "36717970",
"quote": "Despite current significant variation in LUS thresholds, lung ultrasound is highly predictive of the need for early surfactant replacement."
},
{
"kind": "ddx",
"text": [
"Consolidation with air bronchograms was not seen in transient tachypnoea; it points to surfactant deficiency, meconium or pneumonia.",
"Đông đặc có khí phế quản đồ không gặp trong thở nhanh thoáng qua; dấu hiệu này gợi ý thiếu surfactant, hít phân su hoặc viêm phổi."
],
"ref": "26836942",
"quote": "Lung consolidation with air bronchograms was not observed in TTN patients."
},
{
"kind": "trap",
"text": [
"The double lung point is not needed for transient tachypnoea; its absence does not exclude it.",
"Dấu điểm phổi kép không bắt buộc trong thở nhanh thoáng qua; không có dấu này cũng không loại trừ."
],
"ref": "30731475",
"quote": "The presence of a DLP is not essential for the LUS diagnosis of TTN."
},
{
"kind": "trap",
"text": [
"Group B streptococcal pneumonia can look exactly like surfactant deficiency.",
"Viêm phổi do liên cầu nhóm B có thể giống hệt bệnh màng trong."
]
},
{
"kind": "next",
"text": [
"Surfactant and respiratory support for the preterm baby; report every tube and line position, and any air leak at once.",
"Surfactant và hỗ trợ hô hấp cho trẻ non tháng; ghi vị trí mọi ống, catheter và báo ngay khi có tràn khí."
]
}
],
"see": []
},
{
"id": "bpd",
"region": "chest",
"urgent": 2,
"name": [
"Bronchopulmonary dysplasia",
"Loạn sản phế quản phổi"
],
"also": "loạn sản phế quản phổi; bệnh phổi mạn sơ sinh; trẻ non tháng; BPD; chronic lung disease of prematurity",
"fig": "bronchopulmonary dysplasia CT",
"variants": [
{
"id": "xr",
"exam": "xr-chest",
"name": [
"Radiograph of established disease",
"X-quang giai đoạn đã hình thành"
],
"set": {
"quality": [
"Supine frontal film, not rotated.",
"Phim thẳng nằm ngửa, không xoay."
],
"lungs": [
"Coarse linear opacities with {bubbly lucencies|cystic areas} in both lungs, {hyperinflation|normal volumes}, {with|without} areas of atelectasis.",
"Các dải mờ thô xen {các vùng sáng dạng bọt|các vùng dạng nang} ở hai phổi, {ứ khí|thể tích bình thường}, {có|không có} vùng xẹp phổi."
],
"heart": [
"Heart size {normal|enlarged, right heart strain to be excluded}. Mediastinum and thymus appropriate for age.",
"Bóng tim {không to|to, cần loại trừ tăng áp phổi}. Trung thất và tuyến ức phù hợp tuổi."
]
},
"drop": [],
"end": [
[
"Appearance of bronchopulmonary dysplasia in a former preterm baby. Compare with previous films for new consolidation.",
"Hình ảnh loạn sản phế quản phổi ở trẻ sinh non. So sánh phim cũ để phát hiện đông đặc mới."
]
]
},
{
"id": "ct",
"exam": "ct-chest",
"name": [
"CT of severe disease",
"Cắt lớp vi tính thể nặng"
],
"set": {
"technique": [
"Without contrast, low-dose protocol, inspiratory images{, with expiratory images|, inspiration only}.",
"Không tiêm thuốc cản quang, quy trình liều thấp, chụp thì hít vào{, có thêm thì thở ra|, chỉ thì hít vào}."
],
"lungs": [
"Mosaic attenuation with hyperlucent areas, linear and triangular subpleural opacities, {bullae|no bullae}, {bronchial wall thickening|normal bronchi}.",
"Tỷ trọng khảm, các vùng tăng sáng, dải mờ và đám mờ hình tam giác dưới màng phổi, {có bóng khí|không có bóng khí}, {dày thành phế quản|phế quản bình thường}."
],
"airway": [
"{Trachea and bronchi patent|Tracheobronchomalacia suspected: airway collapse on expiration}.",
"{Khí quản và phế quản thông|Nghi nhuyễn khí phế quản: đường thở xẹp khi thở ra}."
]
},
"drop": [],
"end": [
[
"CT pattern of bronchopulmonary dysplasia, {mild|moderate|severe} extent.",
"Hình ảnh cắt lớp vi tính của loạn sản phế quản phổi, mức độ {nhẹ|vừa|nặng}."
]
]
},
{
"id": "us",
"exam": "us-chest",
"name": [
"Lung ultrasound at 7 to 14 days",
"Siêu âm phổi ngày 7 đến 14"
],
"set": {
"lung": [
"Thickened irregular pleural line, B lines in {count} of 6 areas, {small subpleural consolidations|no consolidation}. Lung ultrasound score {stage}.",
"Đường màng phổi dày, không đều, đường B ở {count} trên 6 vùng, {ổ đông đặc nhỏ dưới màng phổi|không có đông đặc}. Điểm siêu âm phổi {stage}."
]
},
"drop": [],
"end": [
[
"Lung ultrasound score {stage} at day {time}, {suggesting a higher|suggesting a lower} risk of bronchopulmonary dysplasia.",
"Điểm siêu âm phổi {stage} ở ngày {time}, {gợi ý nguy cơ loạn sản phế quản phổi cao hơn|gợi ý nguy cơ loạn sản phế quản phổi thấp hơn}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A baby born very preterm who still needs oxygen or respiratory support at 36 weeks' postmenstrual age.",
"Trẻ sinh rất non tháng vẫn cần oxy hoặc hỗ trợ hô hấp ở tuổi 36 tuần sau kinh cuối."
]
},
{
"kind": "epi",
"text": [
"The definition that best predicts later problems grades the disease by the kind of respiratory support at 36 weeks, whatever the oxygen.",
"Định nghĩa dự báo tốt nhất phân độ bệnh theo hình thức hỗ trợ hô hấp ở 36 tuần, không phụ thuộc lượng oxy."
],
"ref": "30995069",
"quote": "The definition of bronchopulmonary dysplasia that best predicted early childhood morbidity categorized disease severity according to the mode of respiratory support administered at 36 weeks' postmenstrual age, regardless of supplemental oxygen use."
},
{
"kind": "cut",
"text": [
"Lung ultrasound scores at 7 and 14 days predicted the disease with good accuracy.",
"Điểm siêu âm phổi ở ngày 7 và 14 dự báo bệnh với độ chính xác tốt."
],
"ref": "34788582",
"quote": "LUS and eLUS showed good diagnostic accuracy in predicting BPD at 7 and 14 days of life (area under the curve, 0.85-0.87; pooled sensitivity, 70-80%; pooled specificity, 80-87%)."
},
{
"kind": "trap",
"text": [
"Imaging scores were rarely and inconsistently linked to lung function and clinical outcome.",
"Các thang điểm hình ảnh hiếm khi và không nhất quán liên quan đến chức năng phổi và kết cục lâm sàng."
],
"ref": "32799061",
"quote": "The association with functional and clinical outcomes was only rarely reported, showing varying correlation with spirometry results and respiratory exacerbations."
},
{
"kind": "next",
"text": [
"For CT scoring of severe disease, choose a reproducible method so that follow-up studies can be compared.",
"Khi cho điểm cắt lớp thể nặng, chọn phương pháp lặp lại được để so sánh các lần theo dõi."
],
"ref": "37897957",
"quote": "PRAGMA-BPD and the manual HU method have the best reproducibility for quantification of CT abnormalities in BPD."
},
{
"kind": "ddx",
"text": [
"Pneumonia or aspiration, pulmonary oedema from a shunt such as a ductus, interstitial lung disease of infancy, Wilson-Mikity syndrome.",
"Viêm phổi hoặc hít sặc, phù phổi do luồng thông như còn ống động mạch, bệnh phổi kẽ nhũ nhi, hội chứng Wilson-Mikity."
]
},
{
"kind": "next",
"text": [
"Screen for pulmonary hypertension by echocardiography in established disease.",
"Tầm soát tăng áp phổi bằng siêu âm tim khi bệnh đã hình thành."
]
}
],
"see": []
},
{
"id": "lung-malformation",
"region": "chest",
"urgent": 1,
"name": [
"Congenital lung malformations",
"Dị dạng phổi bẩm sinh"
],
"also": "CPAM; CCAM; phổi biệt lập; ứ khí thùy phổi bẩm sinh; nang phế quản; u nguyên bào màng phổi phổi; sequestration; bronchogenic cyst; congenital lobar overinflation",
"fig": "congenital pulmonary airway malformation CT",
"variants": [
{
"id": "cpam",
"exam": "ct-chest",
"name": [
"CPAM",
"Dị dạng đường thở phổi bẩm sinh (CPAM)"
],
"set": {
"technique": [
"After contrast, CT angiography, paediatric low-dose protocol.",
"Sau tiêm thuốc cản quang, chụp mạch cắt lớp vi tính, quy trình liều thấp cho trẻ em."
],
"lungs": [
"Multicystic lesion of the {right|left} {upper|middle|lower} lobe, {size} mm, with {a few large cysts up to {d} mm|many small cysts under 2 cm|a solid microcystic component}, {air-filled|air and fluid levels}. No systemic arterial supply.",
"Tổn thương nhiều nang ở thùy {trên|giữa|dưới} phổi {phải|trái}, kích thước {size} mm, {vài nang lớn tới {d} mm|nhiều nang nhỏ dưới 2 cm|có phần đặc vi nang}, {chứa khí|có mức nước hơi}. Không có động mạch nuôi từ tuần hoàn hệ thống."
],
"mediastinum": [
"Mediastinum {in the midline|shifted to the {left|right}}.",
"Trung thất {ở giữa|bị đẩy sang {trái|phải}}."
]
},
"drop": [],
"end": [
[
"Congenital pulmonary airway malformation of the {right|left} {upper|middle|lower} lobe, {size} mm. Surgical consultation; pleuropulmonary blastoma cannot be excluded on imaging alone.",
"Dị dạng đường thở phổi bẩm sinh thùy {trên|giữa|dưới} phổi {phải|trái}, kích thước {size} mm. Đề nghị hội chẩn ngoại khoa; hình ảnh đơn thuần không loại trừ u nguyên bào màng phổi phổi."
]
]
},
{
"id": "sequestration",
"exam": "ct-chest",
"name": [
"Sequestration",
"Phổi biệt lập"
],
"set": {
"technique": [
"After contrast, CT angiography, paediatric low-dose protocol.",
"Sau tiêm thuốc cản quang, chụp mạch cắt lớp vi tính, quy trình liều thấp cho trẻ em."
],
"lungs": [
"{Solid|Cystic} lesion of the {right|left} lower lobe, posterior basal, {size} mm, {intralobar|extralobar}.",
"Tổn thương {đặc|dạng nang} ở phân thùy đáy sau thùy dưới phổi {phải|trái}, kích thước {size} mm, {nội thùy|ngoại thùy}."
],
"mediastinum": [
"Feeding artery {d} mm arising from the {descending thoracic aorta|abdominal aorta|coeliac trunk}, venous drainage to the {pulmonary veins|azygos system|inferior vena cava}.",
"Động mạch nuôi {d} mm xuất phát từ {động mạch chủ ngực xuống|động mạch chủ bụng|thân tạng}, dẫn lưu tĩnh mạch về {tĩnh mạch phổi|hệ azygos|tĩnh mạch chủ dưới}."
]
},
"drop": [],
"end": [
[
"{Intralobar|Extralobar} pulmonary sequestration of the {right|left} lower lobe with a systemic artery from the {thoracic|abdominal} aorta. The artery must be known before surgery.",
"Phổi biệt lập {nội thùy|ngoại thùy} thùy dưới phổi {phải|trái}, động mạch nuôi từ động mạch chủ {ngực|bụng}. Cần biết rõ động mạch này trước phẫu thuật."
]
]
},
{
"id": "clo",
"exam": "xr-chest",
"name": [
"Congenital lobar overinflation",
"Ứ khí thùy phổi bẩm sinh"
],
"set": {
"lungs": [
"Hyperlucent, overinflated {left upper|right middle|right upper} lobe with sparse vessels, compressing the adjacent lobes. {In the first days the lobe may be opaque with retained fetal fluid|No retained fluid}.",
"Thùy {trên phổi trái|giữa phổi phải|trên phổi phải} tăng sáng, ứ khí, mạch máu thưa, đè ép các thùy lân cận. {Những ngày đầu thùy có thể mờ do còn dịch phổi bào thai|Không còn dịch phổi}."
],
"heart": [
"Heart size normal. Mediastinum shifted to the {right|left}.",
"Kích thước tim bình thường. Trung thất bị đẩy sang {phải|trái}."
]
},
"drop": [],
"end": [
[
"Overinflated {left upper|right middle|right upper} lobe with mediastinal shift, suggesting congenital lobar overinflation. An inhaled foreign body or extrinsic bronchial compression should be excluded.",
"Ứ khí thùy {trên phổi trái|giữa phổi phải|trên phổi phải} kèm đẩy lệch trung thất, gợi ý ứ khí thùy phổi bẩm sinh. Cần loại trừ dị vật đường thở hoặc chèn ép phế quản từ ngoài."
]
]
},
{
"id": "bronchogenic",
"exam": "ct-chest",
"name": [
"Bronchogenic cyst",
"Nang phế quản"
],
"set": {
"technique": [
"After contrast, CT angiography, paediatric low-dose protocol.",
"Sau tiêm thuốc cản quang, chụp mạch cắt lớp vi tính, quy trình liều thấp cho trẻ em."
],
"mediastinum": [
"Well-defined cyst {size} mm in the {subcarinal|right paratracheal|hilar} region, {fluid|high} attenuation, thin wall without enhancement. {No|With} compression of the {trachea|left main bronchus}.",
"Nang bờ rõ {size} mm ở vùng {dưới carina|cạnh khí quản phải|rốn phổi}, tỷ trọng {dịch|cao}, thành mỏng không ngấm thuốc. {Không|Có} chèn ép {khí quản|phế quản gốc trái}."
]
},
"drop": [],
"end": [
[
"Mediastinal cyst consistent with a bronchogenic cyst{, without compression|, compressing the airway}. Surgical consultation advised.",
"Nang trung thất phù hợp nang phế quản{, chưa chèn ép|, chèn ép đường thở}. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "ppb-concern",
"exam": "ct-chest",
"name": [
"Large cyst with worrying features",
"Nang lớn có dấu hiệu đáng lo"
],
"set": {
"technique": [
"After contrast, CT angiography, paediatric low-dose protocol.",
"Sau tiêm thuốc cản quang, chụp mạch cắt lớp vi tính, quy trình liều thấp cho trẻ em."
],
"lungs": [
"Large air-filled cyst {size} mm in the {right|left} lung, {with septa|with a solid nodule in the wall|multilocular}, no systemic artery.",
"Nang khí lớn {size} mm ở phổi {phải|trái}, {có vách|có nốt đặc ở thành|nhiều ngăn}, không có động mạch hệ thống."
],
"pleura": [
"{Pneumothorax on the same side|No pneumothorax}.",
"{Tràn khí màng phổi cùng bên|Không tràn khí màng phổi}."
],
"mediastinum": [
"Mediastinum {shifted|in the midline}.",
"Trung thất {bị đẩy lệch|ở giữa}."
]
},
"drop": [],
"end": [
[
"Large cystic lung lesion with {septa|a solid component|pneumothorax}: pleuropulmonary blastoma type I and CPAM type 4 cannot be told apart. Surgical resection and DICER1 testing to be discussed.",
"Tổn thương nang lớn ở phổi kèm {vách|phần đặc|tràn khí màng phổi}: không phân biệt được u nguyên bào màng phổi phổi típ I với CPAM típ 4. Đề nghị bàn phẫu thuật cắt bỏ và xét nghiệm DICER1."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Usually seen before birth; later, pneumonia that keeps coming back in the same place, or a cyst found by chance.",
"Thường phát hiện trước sinh; sau đó là viêm phổi tái phát cùng một vị trí, hoặc nang phát hiện tình cờ."
]
},
{
"kind": "epi",
"text": [
"Congenital lung malformations occur in about 4 of 10,000 live births.",
"Dị dạng phổi bẩm sinh gặp ở khoảng 4 trên 10.000 trẻ sinh sống."
],
"ref": "37919294",
"quote": "CLMs occur in 4 out of 10,000 live births."
},
{
"kind": "next",
"text": [
"Every lesion seen before birth needs at least one CT after birth to characterise it.",
"Mọi tổn thương phát hiện trước sinh cần ít nhất một lần chụp cắt lớp sau sinh để đánh giá."
],
"ref": "28589256",
"quote": "A prenatally diagnosed congenital lung lesion should be evaluated postnatally with CT"
},
{
"kind": "epi",
"text": [
"About one in four lesions without symptoms at birth later caused symptoms that needed surgery.",
"Khoảng 1/4 tổn thương không triệu chứng lúc sinh về sau gây triệu chứng cần phẫu thuật."
],
"ref": "29632964",
"quote": "Of the 128 patients managed expectantly, 31 (24.2%) developed symptoms requiring surgical intervention."
},
{
"kind": "trap",
"text": [
"Imaging often misjudges the type, and pleuropulmonary blastoma can look like a CPAM.",
"Hình ảnh thường đánh giá sai típ, và u nguyên bào màng phổi phổi có thể giống CPAM."
],
"ref": "37989646",
"quote": "In 9 patients (9/21, 43%) the CPAM subtype scored by the radiologists did not correspond with the subtype given at pathology assessment."
},
{
"kind": "ddx",
"text": [
"A very large cyst, mediastinal shift and pneumothorax point to a type 4 lesion, the pleuropulmonary blastoma mimic. Also pneumatocele, diaphragmatic hernia, abscess.",
"Nang rất lớn, đẩy lệch trung thất và tràn khí màng phổi gợi ý típ 4, dễ nhầm với u nguyên bào màng phổi phổi. Ngoài ra: kén khí, thoát vị hoành, áp xe."
],
"ref": "32224324",
"quote": "A cyst of >7.9 cm in diameter, mediastinal shift, and pneumothorax were the most important characteristics of type 4 CPAMs."
},
{
"kind": "next",
"text": [
"Surgery when there are symptoms; without symptoms, experts still disagree.",
"Phẫu thuật khi có triệu chứng; khi không triệu chứng, các chuyên gia chưa thống nhất."
],
"ref": "37919294",
"quote": "Although surgical treatment is the gold standard for symptomatic CLMs, a consensus on asymptomatic cases has not been reached."
},
{
"kind": "trap",
"text": [
"Always look for a systemic artery below the diaphragm; it must be known before surgery.",
"Luôn tìm động mạch hệ thống từ dưới cơ hoành; cần biết trước phẫu thuật."
]
}
],
"see": []
},
{
"id": "bronchiectasis",
"region": "chest",
"urgent": 2,
"name": [
"Bronchiectasis",
"Giãn phế quản"
],
"also": "giãn phế quản; bệnh phổi nung mủ mạn; tỉ số phế quản động mạch; dấu nhẫn; rối loạn vận động lông chuyển; Kartagener; bronchiectasis",
"fig": "bronchiectasis children CT",
"variants": [
{
"id": "ct",
"exam": "ct-chest",
"name": [
"Bronchiectasis on CT",
"Giãn phế quản trên cắt lớp vi tính"
],
"set": {
"technique": [
"Without contrast, low-dose volumetric acquisition, {awake|under anaesthesia}, thin reconstructions.",
"Không tiêm thuốc cản quang, chụp thể tích liều thấp, {trẻ thức|gây mê}, tái tạo lát mỏng."
],
"airway": [
"Bronchi wider than their arteries in the {right middle lobe|lingula|lower lobes|{level}}, broncho-arterial ratio up to {count}, lack of tapering, {cylindrical|varicose|cystic} pattern, thickened walls.",
"Phế quản rộng hơn động mạch đi kèm ở {thùy giữa phổi phải|thùy lưỡi|các thùy dưới|{level}}, tỉ số phế quản/động mạch tới {count}, mất thuôn nhỏ dần, dạng {trụ|tràng hạt|nang}, thành dày."
],
"lungs": [
"{Mucus plugging and tree-in-bud nodules|Mosaic attenuation|No consolidation}.",
"{Nút nhầy và nốt dạng nụ cây|Tỷ trọng khảm|Không có đông đặc}."
]
},
"drop": [],
"end": [
[
"Bronchiectasis of the {right middle lobe|lingula|lower lobes|{level}}, {cylindrical|varicose|cystic}. Work-up for the cause advised (immune deficiency, ciliary dyskinesia, aspiration, cystic fibrosis, previous infection or tuberculosis).",
"Giãn phế quản {thùy giữa phổi phải|thùy lưỡi|các thùy dưới|{level}}, dạng {trụ|tràng hạt|nang}. Đề nghị tìm nguyên nhân (suy giảm miễn dịch, rối loạn vận động lông chuyển, hít sặc, xơ nang, nhiễm trùng hoặc lao trước đó)."
]
]
},
{
"id": "xr",
"exam": "xr-chest",
"name": [
"Suspected on the radiograph",
"Nghi ngờ trên X-quang"
],
"set": {
"lungs": [
"Thick-walled parallel lines (tram lines) and ring shadows in the {right lower zone|left lower zone|both lower zones}, {with|without} volume loss.",
"Các đường song song thành dày (đường ray) và bóng vòng nhẫn ở {đáy phổi phải|đáy phổi trái|hai đáy phổi}, {có|không có} giảm thể tích."
]
},
"drop": [],
"end": [
[
"Signs suggesting bronchiectasis of the {right lower|left lower|both lower} zones. Low-dose CT to confirm advised.",
"Dấu hiệu gợi ý giãn phế quản {đáy phổi phải|đáy phổi trái|hai đáy phổi}. Đề nghị chụp cắt lớp liều thấp để xác định."
]
]
},
{
"id": "pcd",
"exam": "ct-chest",
"name": [
"With situs inversus (Kartagener)",
"Kèm đảo ngược phủ tạng (Kartagener)"
],
"set": {
"technique": [
"Without contrast, low-dose protocol.",
"Không tiêm thuốc cản quang, quy trình liều thấp."
],
"airway": [
"Bronchiectasis of the {middle lobe|lingula|both lower lobes} with mucus plugging.",
"Giãn phế quản {thùy giữa|thùy lưỡi|hai thùy dưới} kèm nút nhầy."
],
"mediastinum": [
"Heart and aortic arch on the right, mirror-image arrangement of the bronchi. {Liver on the left in the included upper abdomen|Abdominal situs not included}.",
"Tim và quai động mạch chủ bên phải, phế quản sắp xếp đối xứng gương. {Gan nằm bên trái ở phần bụng trên được khảo sát|Không khảo sát được vị trí tạng bụng}."
]
},
"drop": [],
"end": [
[
"Bronchiectasis with situs inversus, suggesting primary ciliary dyskinesia (Kartagener syndrome). Specialist testing advised.",
"Giãn phế quản kèm đảo ngược phủ tạng, gợi ý rối loạn vận động lông chuyển nguyên phát (hội chứng Kartagener). Đề nghị xét nghiệm chuyên sâu."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Wet cough for more than 4 weeks, recurrent chest infections, crackles that do not clear, clubbing.",
"Ho có đờm trên 4 tuần, nhiễm trùng hô hấp tái diễn, ran không hết, ngón tay dùi trống."
]
},
{
"kind": "cut",
"text": [
"In children scanned awake the normal broncho-arterial ratio averaged 0.65 and never exceeded 0.9, so the adult cut-off of 1 is too high.",
"Ở trẻ chụp khi thức, tỉ số phế quản/động mạch bình thường trung bình 0,65 và không vượt 0,9, nên ngưỡng 1 của người lớn là quá cao."
],
"ref": "34340172",
"quote": "For the CT-awake group, the mean BAR was 0.65 (range: 0.42 to 0.89), with no child having a BAR above 0.9."
},
{
"kind": "trap",
"text": [
"Ratios are higher under anaesthesia; say how the child was scanned.",
"Tỉ số cao hơn khi chụp có gây mê; ghi rõ trẻ được chụp trong điều kiện nào."
],
"ref": "34340172",
"quote": "Children undergoing CT under anaesthesia have higher BARs than those undergoing awake CT."
},
{
"kind": "trap",
"text": [
"Criteria taken from adults and the lack of norms for children limit the diagnosis.",
"Tiêu chuẩn lấy từ người lớn và thiếu giá trị bình thường ở trẻ làm hạn chế chẩn đoán."
],
"ref": "21458737",
"quote": "absence of normative data on broncho-arterial ratio in children"
},
{
"kind": "epi",
"text": [
"Where infections are frequent, previous pneumonia is the main cause; elsewhere airway malformation, immune deficiency and ciliary dyskinesia.",
"Ở nơi nhiễm trùng phổ biến, viêm phổi trước đó là nguyên nhân chính; nơi khác là dị dạng đường thở, suy giảm miễn dịch và rối loạn vận động lông chuyển."
],
"ref": "26307756",
"quote": "In countries with less of infectious illnesses and good diagnostic facilities, malformations of airways, immune deficiency disorders and primary ciliary dyskinesia are common causes of bronchiectasis."
},
{
"kind": "next",
"text": [
"Mild bronchiectasis in children may reverse if treated early, so look for the cause without delay.",
"Giãn phế quản nhẹ ở trẻ có thể hồi phục nếu điều trị sớm, nên cần tìm nguyên nhân ngay."
],
"ref": "30215382",
"quote": "mild bronchiectasis determined by radiography might be reversible at any age if treated early"
},
{
"kind": "ddx",
"text": [
"Transient bronchial dilatation during pneumonia, which should be rescanned only after recovery; inhaled foreign body; allergic bronchopulmonary aspergillosis; post-tuberculous scarring.",
"Giãn phế quản thoáng qua trong đợt viêm phổi (chỉ chụp lại sau khi khỏi); dị vật đường thở; bệnh aspergillus phế quản phổi dị ứng; xơ sẹo sau lao."
]
}
],
"see": []
}
],
"refs": {
"30256317": {
"title": "Utility of Chest Radiographs in Children Presenting to a Pediatric Emergency Department With Acute Asthma Exacerbation and Chest Pain.",
"authors": "Majerus CR, Tredway TL, Yun NK, et al.",
"journal": "Pediatr Emerg Care",
"year": "2021",
"doi": "10.1097/PEC.0000000000001615"
},
"41494630": {
"title": "Trends and Associations of Chest Radiography Utilization in Children With Asthma Exacerbations.",
"authors": "Hoffmann RM, Monuteaux MC, Gravel CA, et al.",
"journal": "Pediatrics",
"year": "2026",
"doi": "10.1542/peds.2025-072913"
},
"26855340": {
"title": "Pediatric Spontaneous Pneumomediastinum: Narrative Literature Review.",
"authors": "Gasser CR, Pellaton R, Rochat CP.",
"journal": "Pediatr Emerg Care",
"year": "2017",
"doi": "10.1097/PEC.0000000000000625"
},
"39400483": {
"title": "Features of children with critical asthma hospitalized in a pediatric intensive care unit: Results from the ICU-3A study.",
"authors": "Eusebe C, Dauger S, Leger PL, et al.",
"journal": "Pediatr Pulmonol",
"year": "2025",
"doi": "10.1002/ppul.27322"
},
"18810409": {
"title": "Imaging utilization commentary: a radiology perspective.",
"authors": "Reed MH.",
"journal": "Pediatr Radiol",
"year": "2008",
"doi": "10.1007/s00247-008-0982-y"
},
"27884536": {
"title": "[Chest X-ray and acute bronchiolitis: Are these indications decreasing?].",
"authors": "Arnoux V, Carsin A, Bosdure E, et al.",
"journal": "Arch Pediatr",
"year": "2017",
"doi": "10.1016/j.arcped.2016.10.016"
},
"37082471": {
"title": "Acute Viral Bronchiolitis: A Narrative Review.",
"authors": "Angurana SK, Williams V, Takia L.",
"journal": "J Pediatr Intensive Care",
"year": "2023",
"doi": "10.1055/s-0040-1715852"
},
"38161431": {
"title": "Are lung ultrasound features more severe in infants with bronchiolitis and coinfections?",
"authors": "De Rose DU, Maddaloni C, Martini L, et al.",
"journal": "Front Pediatr",
"year": "2023",
"doi": "10.3389/fped.2023.1238522"
},
"31445523": {
"title": "Lung ultrasound in infants with bronchiolitis.",
"authors": "Buonsenso D, Musolino AM, Gatto A, et al.",
"journal": "BMC Pulm Med",
"year": "2019",
"doi": "10.1186/s12890-019-0925-4"
},
"39239917": {
"title": "Systematic review and meta-analysis of the accuracy of lung ultrasound and chest radiography in diagnosing community acquired pneumonia in children.",
"authors": "Shi C, Xu X, Xu Y.",
"journal": "Pediatr Pulmonol",
"year": "2024",
"doi": "10.1002/ppul.27221"
},
"17952428": {
"title": "Round pneumonia: imaging findings in a large series of children.",
"authors": "Kim YW, Donnelly LF.",
"journal": "Pediatr Radiol",
"year": "2007",
"doi": "10.1007/s00247-007-0654-3"
},
"20686763": {
"title": "Imaging of round pneumonia and mimics in children.",
"authors": "Restrepo R, Palani R, Matapathi UM, et al.",
"journal": "Pediatr Radiol",
"year": "2010",
"doi": "10.1007/s00247-010-1767-7"
},
"38749797": {
"title": "Necrotizing Pneumonia In Children: A Review.",
"authors": "Teresinha Mocelin H, Bueno Fischer G, Danezi Piccini J, et al.",
"journal": "Paediatr Respir Rev",
"year": "2024",
"doi": "10.1016/j.prrv.2024.02.003"
},
"16010671": {
"title": "Radiographic follow-up of pneumonia in children.",
"authors": "Virkki R, Juven T, Mertsola J, et al.",
"journal": "Pediatr Pulmonol",
"year": "2005",
"doi": "10.1002/ppul.20258"
},
"26964704": {
"title": "Are some children with empyema at risk for treatment failure with fibrinolytics? A multicenter cohort study.",
"authors": "Livingston MH, Cohen E, Giglia L, et al.",
"journal": "J Pediatr Surg",
"year": "2016",
"doi": "10.1016/j.jpedsurg.2016.02.032"
},
"35438254": {
"title": "Pediatric empyema: Are ultrasound characteristics at the time of intervention predictive of reintervention?",
"authors": "Haggie S, Selvadurai H, Gunasekera H, et al.",
"journal": "Pediatr Pulmonol",
"year": "2022",
"doi": "10.1002/ppul.25931"
},
"32919518": {
"title": "Complicated pneumonia in children.",
"authors": "de Benedictis FM, Kerem E, Chang AB.",
"journal": "Lancet",
"year": "2020",
"doi": "10.1016/S0140-6736(20)31550-6"
},
"33963675": {
"title": "Chest MRI as an emerging modality in the evaluation of empyema in children with specific indications: Pilot study.",
"authors": "Sodhi KS, Bhatia A, Nichat V, et al.",
"journal": "Pediatr Pulmonol",
"year": "2021",
"doi": "10.1002/ppul.25457"
},
"22945017": {
"title": "The long-term outcomes of pediatric pleural empyema: a prospective study.",
"authors": "Cohen E, Mahant S, Dell SD, et al.",
"journal": "Arch Pediatr Adolesc Med",
"year": "2012",
"doi": "10.1001/archpediatrics.2012.1055"
},
"9124105": {
"title": "Pulmonary tuberculosis in children: evaluation with CT.",
"authors": "Kim WS, Moon WK, Kim IO, et al.",
"journal": "AJR Am J Roentgenol",
"year": "1997",
"doi": "10.2214/ajr.168.4.9124105"
},
"29052774": {
"title": "Intrathoracic tuberculous lymphadenopathy in children: a guide to chest radiography.",
"authors": "George A, Andronikou S, Pillay T, et al.",
"journal": "Pediatr Radiol",
"year": "2017",
"doi": "10.1007/s00247-017-3890-1"
},
"37069395": {
"title": "Evolving role of chest radiographs for diagnosis of pediatric pulmonary tuberculosis.",
"authors": "Miranda-Schaeubinger M, Venkatakrishna SSB, Otero HJ, et al.",
"journal": "Pediatr Radiol",
"year": "2023",
"doi": "10.1007/s00247-023-05652-3"
},
"33431316": {
"title": "Transthoracic mediastinal ultrasound in childhood tuberculosis: A review.",
"authors": "Ruby LC, Heuvelings CC, Grobusch MP, et al.",
"journal": "Paediatr Respir Rev",
"year": "2022",
"doi": "10.1016/j.prrv.2020.11.002"
},
"26376315": {
"title": "Clinical Predictors of Culture-confirmed Pulmonary Tuberculosis in Children in a High Tuberculosis and HIV Prevalence Area.",
"authors": "Frigati L, Maskew M, Workman L, et al.",
"journal": "Pediatr Infect Dis J",
"year": "2015",
"doi": "10.1097/INF.0000000000000792"
},
"36621123": {
"title": "A systematic review and meta-analysis of computed tomography in the diagnosis of pediatric foreign body aspiration.",
"authors": "Azzi JL, Seo C, McInnis G, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2023",
"doi": "10.1016/j.ijporl.2022.111429"
},
"22018977": {
"title": "Diagnostic value of various investigations in children with suspected foreign body aspiration: review.",
"authors": "Hitter A, Hullo E, Durand C, et al.",
"journal": "Eur Ann Otorhinolaryngol Head Neck Dis",
"year": "2011",
"doi": "10.1016/j.anorl.2010.12.011"
},
"27071446": {
"title": "Predictors of Foreign Body Aspiration in Children.",
"authors": "Sink JR, Kitsko DJ, Georg MW, et al.",
"journal": "Otolaryngol Head Neck Surg",
"year": "2016",
"doi": "10.1177/0194599816644410"
},
"33341304": {
"title": "Lung Ultrasound, a Better Choice for Neonatal Pneumothorax: A Systematic Review and Meta-analysis.",
"authors": "Fei Q, Lin Y, Yuan TM.",
"journal": "Ultrasound Med Biol",
"year": "2021",
"doi": "10.1016/j.ultrasmedbio.2020.11.011"
},
"29361279": {
"title": "Initial primary spontaneous pneumothorax in children and adolescents: Operate or wait?",
"authors": "Soler LM, Raymond SL, Larson SD, et al.",
"journal": "J Pediatr Surg",
"year": "2018",
"doi": "10.1016/j.jpedsurg.2017.12.014"
},
"37130765": {
"title": "Evaluation and Management of Primary Spontaneous Pneumothorax in Adolescents and Young Adults: A Systematic Review From the APSA Outcomes & Evidence-Based Practice Committee.",
"authors": "Speck KE, Kulaylat AN, Baerg JE, et al.",
"journal": "J Pediatr Surg",
"year": "2023",
"doi": "10.1016/j.jpedsurg.2023.03.018"
},
"36717970": {
"title": "Can lung ultrasound score accurately predict surfactant replacement? A systematic review and meta-analysis of diagnostic test studies.",
"authors": "Capasso L, Pacella D, Migliaro F, et al.",
"journal": "Pediatr Pulmonol",
"year": "2023",
"doi": "10.1002/ppul.26337"
},
"26836942": {
"title": "Lung Ultrasonography to Diagnose Transient Tachypnea of the Newborn.",
"authors": "Liu J, Chen XX, Li XW, et al.",
"journal": "Chest",
"year": "2016",
"doi": "10.1016/j.chest.2015.12.024"
},
"30731475": {
"title": "A Multicenter Lung Ultrasound Study on Transient Tachypnea of the Neonate.",
"authors": "Raimondi F, Yousef N, Rodriguez Fanjul J, et al.",
"journal": "Neonatology",
"year": "2019",
"doi": "10.1159/000495911"
},
"30995069": {
"title": "The Diagnosis of Bronchopulmonary Dysplasia in Very Preterm Infants. An Evidence-based Approach.",
"authors": "Jensen EA, Dysart K, Gantz MG, et al.",
"journal": "Am J Respir Crit Care Med",
"year": "2019",
"doi": "10.1164/rccm.201812-2348OC"
},
"34788582": {
"title": "Meta-Analysis of Lung Ultrasound Scores for Early Prediction of Bronchopulmonary Dysplasia.",
"authors": "Pezza L, Alonso-Ojembarrena A, Elsayed Y, et al.",
"journal": "Ann Am Thorac Soc",
"year": "2022",
"doi": "10.1513/AnnalsATS.202107-822OC"
},
"32799061": {
"title": "Lung imaging in bronchopulmonary dysplasia: a systematic review.",
"authors": "Vanhaverbeke K, Van Eyck A, Van Hoorenbeeck K, et al.",
"journal": "Respir Med",
"year": "2020",
"doi": "10.1016/j.rmed.2020.106101"
},
"37897957": {
"title": "Chest computed tomography in severe bronchopulmonary dysplasia: Comparing quantitative scoring methods.",
"authors": "Fontijn S, Balink SJA, Bonte M, et al.",
"journal": "Eur J Radiol",
"year": "2023",
"doi": "10.1016/j.ejrad.2023.111168"
},
"28589256": {
"title": "Treatment of congenital pulmonary airway malformations: a systematic review from the APSA outcomes and evidence based practice committee.",
"authors": "Downard CD, Calkins CM, Williams RF, et al.",
"journal": "Pediatr Surg Int",
"year": "2017",
"doi": "10.1007/s00383-017-4098-z"
},
"29632964": {
"title": "Symptom development in originally asymptomatic CPAM diagnosed prenatally: a systematic review.",
"authors": "Kantor N, Wayne C, Nasr A.",
"journal": "Pediatr Surg Int",
"year": "2018",
"doi": "10.1007/s00383-018-4264-y"
},
"37989646": {
"title": "No Pathogenic DICER1 Gene Variants in a Cohort Study of 28 Children With Congenital Pulmonary Airway Malformation.",
"authors": "Bakhuizen JJ, Postema FAM, van Rijn RR, et al.",
"journal": "J Pediatr Surg",
"year": "2024",
"doi": "10.1016/j.jpedsurg.2023.10.031"
},
"32224324": {
"title": "Computed tomography features can distinguish type 4 congenital pulmonary airway malformation from other cystic congenital pulmonary airway malformations.",
"authors": "Wu H, Tian J, Li H, et al.",
"journal": "Eur J Radiol",
"year": "2020",
"doi": "10.1016/j.ejrad.2020.108964"
},
"34340172": {
"title": "Refining diagnostic criteria for paediatric bronchiectasis using low-dose CT scan.",
"authors": "Wu J, Bracken J, Lam A, et al.",
"journal": "Respir Med",
"year": "2021",
"doi": "10.1016/j.rmed.2021.106547"
},
"21458737": {
"title": "Diagnosing and preventing chronic suppurative lung disease (CSLD) and bronchiectasis.",
"authors": "Chang AB, Byrnes CA, Everard ML.",
"journal": "Paediatr Respir Rev",
"year": "2011",
"doi": "10.1016/j.prrv.2010.10.008"
},
"26307756": {
"title": "Non Cystic Fibrosis Bronchiectasis.",
"authors": "Gupta AK, Lodha R, Kabra SK.",
"journal": "Indian J Pediatr",
"year": "2015",
"doi": "10.1007/s12098-015-1866-4"
},
"30215382": {
"title": "Bronchiectasis in children: diagnosis and treatment.",
"authors": "Chang AB, Bush A, Grimwood K.",
"journal": "Lancet",
"year": "2018",
"doi": "10.1016/S0140-6736(18)31554-X"
}
}
});
