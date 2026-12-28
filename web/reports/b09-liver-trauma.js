// Report templates, batch 9: liver, bile ducts, pancreas and abdominal trauma, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 9,
"prepared": "2026-12-27",
"exams": [
{
"id": "us-liver-doppler",
"mod": "us",
"name": [
"LIVER DOPPLER ULTRASOUND",
"SIÊU ÂM DOPPLER GAN"
],
"lines": [
[
"technique",
[
"Grey-scale, colour and spectral Doppler of the liver vessels, fasting, child calm.",
"Siêu âm thang xám, Doppler màu và Doppler phổ mạch máu gan, trẻ nhịn ăn, nằm yên."
]
],
[
"liver",
[
"Liver of normal size, smooth surface, homogeneous echotexture.",
"Gan kích thước bình thường, bờ đều, cấu trúc âm đồng nhất."
]
],
[
"portal",
[
"Main portal vein {pv} mm, hepatopetal flow, velocity {pvv} cm/s.",
"Tĩnh mạch cửa chính {pv} mm, dòng chảy hướng gan, vận tốc {pvv} cm/s."
]
],
[
"artery",
[
"Hepatic artery: sharp systolic upstroke, resistive index {ri}.",
"Động mạch gan: thì tâm thu dốc lên nhanh, chỉ số trở kháng {ri}."
]
],
[
"veins",
[
"Hepatic veins patent with a triphasic waveform. Inferior vena cava patent.",
"Tĩnh mạch gan thông, phổ ba pha. Tĩnh mạch chủ dưới thông."
]
],
[
"spleen",
[
"Spleen length {len} mm, normal for age. No collateral vessels.",
"Lách dài {len} mm, bình thường theo tuổi. Không có tuần hoàn bàng hệ."
]
],
[
"fluid",
[
"No free fluid.",
"Không có dịch tự do."
]
]
],
"end": [
[
"Normal liver Doppler ultrasound.",
"Siêu âm Doppler gan bình thường."
]
]
}
],
"labels": {
"pv": [
"Portal vein, mm",
"Tĩnh mạch cửa, mm"
],
"pvv": [
"Portal velocity, cm/s",
"Vận tốc tĩnh mạch cửa, cm/s"
],
"ri": [
"Resistive index",
"Chỉ số trở kháng"
],
"kpa": [
"Stiffness, kPa",
"Độ cứng, kPa"
],
"pdff": [
"Fat fraction, %",
"Tỉ lệ mỡ, %"
]
},
"conditions": [
{
"id": "choledochal",
"region": "liver",
"urgent": 1,
"name": [
"Choledochal cyst",
"Nang ống mật chủ"
],
"also": "nang ống mật chủ; giãn đường mật bẩm sinh; Todani; kênh chung mật tụy dài; nang ống mật chủ trước sinh; sau mổ nối mật ruột",
"fig": "choledochal cyst",
"variants": [
{
"id": "type1",
"exam": "us-abdomen",
"name": [
"Type I",
"Loại I"
],
"set": {
"biliary": [
"Common bile duct with {cystic|fusiform} dilatation {size} mm, continuous with the hepatic ducts, {clear content|sludge|stones}. Intrahepatic ducts not dilated. Gallbladder separate.",
"Ống mật chủ giãn {dạng nang|hình thoi} {size} mm, liên tục với ống gan, {dịch trong|có bùn mật|có sỏi}. Đường mật trong gan không giãn. Túi mật tách biệt."
]
},
"drop": [],
"end": [
[
"Choledochal cyst, probably Todani type I, {size} mm. MRCP and paediatric surgical consultation advised.",
"Nang ống mật chủ, nghĩ nhiều Todani loại I, {size} mm. Đề nghị chụp CHT đường mật và khám ngoại nhi."
]
]
},
{
"id": "type4",
"exam": "us-abdomen",
"name": [
"Type IV",
"Loại IV"
],
"set": {
"biliary": [
"Common bile duct dilated {size} mm, together with cystic dilatation of the {left|right|left and right} intrahepatic ducts. Gallbladder normal.",
"Ống mật chủ giãn {size} mm, kèm giãn dạng nang đường mật trong gan {trái|phải|hai bên}. Túi mật bình thường."
]
},
"drop": [],
"end": [
[
"Choledochal cyst with intrahepatic dilatation, probably Todani type IV. MRCP and paediatric surgical consultation advised.",
"Nang ống mật chủ có giãn đường mật trong gan, nghĩ nhiều Todani loại IV. Đề nghị chụp CHT đường mật và khám ngoại nhi."
]
]
},
{
"id": "newborn",
"exam": "us-abdomen",
"name": [
"Cyst at the liver hilum in a newborn",
"Nang rốn gan ở trẻ sơ sinh"
],
"set": {
"biliary": [
"Cyst {size} mm at the liver hilum, {anechoic and unchanged since the prenatal scan|with sludge, larger than on the prenatal scan}; intrahepatic ducts {not dilated|mildly dilated}. Gallbladder {normal, width {d} mm|small and irregular}.",
"Nang {size} mm ở rốn gan, {trong, không đổi so với siêu âm trước sinh|có bùn mật, lớn hơn so với siêu âm trước sinh}; đường mật trong gan {không giãn|giãn nhẹ}. Túi mật {bình thường, rộng {d} mm|nhỏ, bờ không đều}."
],
"liver": [
"Liver {homogeneous|coarse}. {No triangular cord|Triangular cord {thick} mm}.",
"Gan {đồng nhất|thô}. {Không có dải thừng tam giác|Dải thừng tam giác dày {thick} mm}."
]
},
"drop": [
"appendix",
"bowel"
],
"end": [
[
"{Cyst at the liver hilum, most likely a choledochal cyst; surgery in the first months|Cyst at the liver hilum with an abnormal gallbladder: cystic biliary atresia must be excluded urgently}.",
"{Nang rốn gan, nghĩ nhiều nang ống mật chủ; phẫu thuật trong những tháng đầu|Nang rốn gan kèm túi mật bất thường: cần loại trừ khẩn teo đường mật thể nang}."
]
]
},
{
"id": "complicated",
"exam": "us-abdomen",
"name": [
"With stones, pancreatitis or cholangitis",
"Có sỏi, viêm tụy hoặc viêm đường mật"
],
"set": {
"biliary": [
"Choledochal cyst {size} mm with {sludge and stones|thick echogenic bile}, {thickened wall|thin wall}; intrahepatic ducts {dilated|not dilated}. Gallbladder normal.",
"Nang ống mật chủ {size} mm có {bùn và sỏi mật|dịch mật đặc hồi âm}, thành {dày|mỏng}; đường mật trong gan {giãn|không giãn}. Túi mật bình thường."
],
"pancreas": [
"Pancreas {enlarged and hypoechoic|normal}.",
"Tụy {to, giảm âm|bình thường}."
],
"fluid": [
"{Small amount of free fluid|No free fluid}.",
"{Ít dịch tự do|Không có dịch tự do}."
]
},
"drop": [],
"end": [
[
"Choledochal cyst with {stones|sludge}{, with signs of pancreatitis|, pancreas normal}. MRCP to show the common channel before surgery.",
"Nang ống mật chủ có {sỏi|bùn mật}{, kèm dấu hiệu viêm tụy|, tụy bình thường}. Đề nghị MRCP đánh giá kênh chung trước mổ."
]
]
},
{
"id": "post-op",
"exam": "us-abdomen",
"name": [
"After cyst excision and hepaticojejunostomy",
"Sau cắt nang và nối ống gan hỗng tràng"
],
"set": {
"biliary": [
"Intrahepatic ducts {not dilated; air in the ducts (expected after the anastomosis)|dilated to {d} mm in the {left|right|both} lobes, with {no|an} intraductal stone}. Gallbladder removed.",
"Đường mật trong gan {không giãn; có hơi trong đường mật (thường gặp sau nối)|giãn tới {d} mm ở {thùy trái|thùy phải|hai thùy}, {không có|có} sỏi trong đường mật}. Túi mật đã cắt."
],
"liver": [
"Liver {homogeneous|coarse}.",
"Gan {đồng nhất|thô}."
]
},
"drop": [],
"end": [
[
"{No sign of anastomotic stricture|Intrahepatic duct dilatation suggesting anastomotic stricture; MRCP advised}. Lifelong follow-up because of the cancer risk.",
"{Không có dấu hiệu hẹp miệng nối|Giãn đường mật trong gan, nghĩ hẹp miệng nối; đề nghị MRCP}. Cần theo dõi suốt đời vì nguy cơ ung thư."
]
]
}
],
"notes": [
{
"kind": "epi",
"text": [
"Types I and IV are the most common, and the most likely to be linked with cancer.",
"Loại I và IV hay gặp nhất và có nguy cơ ung thư cao nhất."
],
"ref": "28364277",
"quote": "Type I and IV are the most common and most likely to be associated with malignancy."
},
{
"kind": "next",
"text": [
"Complete surgical excision.",
"Phẫu thuật cắt trọn nang."
],
"ref": "1345479",
"quote": "Treatment is by surgical excision."
},
{
"kind": "ctx",
"text": [
"Jaundice, abdominal pain or a mass, recurrent pancreatitis, or a hilar cyst seen before birth.",
"Vàng da, đau bụng hoặc sờ thấy khối, viêm tụy tái phát, hoặc nang rốn gan phát hiện trước sinh."
]
},
{
"kind": "next",
"text": [
"MRCP has largely replaced PTC and ERCP for diagnosis.",
"MRCP đã phần lớn thay thế PTC và ERCP trong chẩn đoán."
],
"ref": "28364277",
"quote": "The use of diagnostic PTC and ERCP in CC has been largely replaced by MRCP."
},
{
"kind": "trap",
"text": [
"The cancer risk stays above the general population even after complete excision.",
"Nguy cơ ung thư vẫn cao hơn dân số chung ngay cả sau khi cắt trọn nang."
],
"ref": "28364277",
"quote": "malignancy risk remains higher than the general population even after complete surgical excision"
},
{
"kind": "ddx",
"text": [
"Small, unchanging anechoic cysts are more likely cystic biliary atresia.",
"Nang nhỏ, trong, không thay đổi nghĩ nhiều teo đường mật thể nang."
],
"ref": "23579998",
"quote": "smaller, static, anechoic cysts are more likely to represent cystic biliary atresia"
},
{
"kind": "cut",
"text": [
"Gallbladder width best separated cystic biliary atresia from choledochal cyst (AUC 0.899).",
"Chiều rộng túi mật phân biệt tốt nhất teo đường mật thể nang với nang ống mật chủ (AUC 0,899)."
],
"ref": "34187150",
"quote": "GB width showed the best diagnostic performance with an area under the curve (AUC) of 0.899."
},
{
"kind": "next",
"text": [
"Children with a presumed choledochal cyst should have early exploration to rule out biliary atresia.",
"Trẻ nghi nang ống mật chủ cần phẫu thuật thăm dò sớm để loại trừ teo đường mật."
],
"ref": "11479866",
"quote": "children with presumed choledochal cysts should undergo early exploration to rule out potential biliary atresia"
},
{
"kind": "trap",
"text": [
"After surgery, look for an anastomotic stricture or a stone in the intrahepatic ducts.",
"Sau mổ, cần tìm hẹp miệng nối hoặc sỏi trong đường mật trong gan."
],
"ref": "33387117",
"quote": "In the liver, biliary obstruction, such as an anastomotic stricture or intrahepatic bile duct stone, may occur."
},
{
"kind": "epi",
"text": [
"Choledochocele (type III) made up 0.7% in one series.",
"Sa túi ống mật chủ (loại III) chiếm 0,7% trong một tổng hợp."
],
"ref": "27829523",
"quote": "In 42 institutional reviews, the frequency of choledochocele was 0.7%."
},
{
"kind": "ddx",
"text": [
"Duodenal duplication cyst, hepatic cyst, pancreatic pseudocyst, cystic biliary atresia, dilated duct from a stone.",
"Nang đôi tá tràng, nang gan, nang giả tụy, teo đường mật thể nang, giãn đường mật do sỏi."
]
}
],
"see": []
},
{
"id": "biliary-atresia",
"region": "liver",
"urgent": 3,
"name": [
"Biliary atresia",
"Teo đường mật"
],
"also": "teo đường mật; vàng da ứ mật sơ sinh; dấu dải thừng tam giác; túi mật bất thường; đa lách; BASM; xạ hình gan mật; phẫu thuật Kasai",
"fig": "biliary atresia ultrasound",
"variants": [
{
"id": "suspected",
"exam": "us-abdomen",
"name": [
"Suspected",
"Nghi ngờ"
],
"set": {
"liver": [
"Liver {of normal size|enlarged}, {homogeneous|coarse} echotexture. Triangular cord {thick} mm in front of the portal vein. Right hepatic artery {d} mm. {No subcapsular flow|Subcapsular flow present}.",
"Gan {kích thước bình thường|to}, nhu mô {đồng nhất|thô}. Dải thừng tam giác dày {thick} mm trước tĩnh mạch cửa. Động mạch gan phải {d} mm. {Không có|Có} dòng chảy dưới bao gan."
],
"biliary": [
"Gallbladder after {4|6} hours of fasting: length {len} mm, irregular wall, mucosal line not clear. Common bile duct not seen.",
"Túi mật sau nhịn bú {4|6} giờ: dài {len} mm, thành không đều, đường niêm mạc không rõ. Không thấy ống mật chủ."
],
"spleen": [
"Spleen {single, normal|multiple small spleens}.",
"Lách {một lách, bình thường|đa lách}."
]
},
"drop": [
"appendix"
],
"end": [
[
"Signs suggesting biliary atresia. Urgent referral to a paediatric hepatology and surgical centre.",
"Hình ảnh gợi ý teo đường mật. Đề nghị chuyển khẩn trung tâm gan mật và ngoại nhi."
]
]
},
{
"id": "nosign",
"exam": "us-abdomen",
"name": [
"No sign",
"Chưa thấy dấu hiệu"
],
"set": {
"biliary": [
"Gallbladder after {4|6} hours of fasting: length {len} mm, smooth wall, clear mucosal line. No triangular cord.",
"Túi mật sau nhịn bú {4|6} giờ: dài {len} mm, thành đều, đường niêm mạc rõ. Không có dải thừng tam giác."
]
},
"drop": [
"appendix"
],
"end": [
[
"No sign of biliary atresia. This does not fully exclude it: repeat ultrasound and further tests if pale stools or cholestasis persist.",
"Chưa thấy dấu hiệu teo đường mật. Kết quả chưa loại trừ hoàn toàn: siêu âm lại và làm thêm xét nghiệm nếu còn phân bạc màu hoặc ứ mật."
]
]
},
{
"id": "basm",
"exam": "us-abdomen",
"name": [
"With polysplenia (BASM)",
"Kèm đa lách (BASM)"
],
"set": {
"spleen": [
"{Several small spleens in the {right|left} upper quadrant|Single spleen on the right}. {Interrupted inferior vena cava with azygos continuation|Preduodenal portal vein}.",
"{Nhiều lách nhỏ ở hạ sườn {phải|trái}|Một lách nằm bên phải}. {Gián đoạn tĩnh mạch chủ dưới, nối tiếp tĩnh mạch đơn|Tĩnh mạch cửa trước tá tràng}."
],
"biliary": [
"Gallbladder {not seen|small and irregular}. Common bile duct not seen.",
"Túi mật {không thấy|nhỏ, bờ không đều}. Không thấy ống mật chủ."
],
"liver": [
"Liver {midline|enlarged}, triangular cord {thick} mm.",
"Gan {nằm giữa|to}, dải thừng tam giác dày {thick} mm."
]
},
"drop": [
"appendix"
],
"end": [
[
"Cholestatic infant with polysplenia and an abnormal gallbladder: biliary atresia with splenic malformation likely. Echocardiography and urgent surgical referral.",
"Trẻ vàng da ứ mật có đa lách và túi mật bất thường: nghĩ nhiều teo đường mật kèm dị dạng lách. Đề nghị siêu âm tim và chuyển ngoại khẩn."
]
]
},
{
"id": "cystic",
"exam": "us-abdomen",
"name": [
"Cystic biliary atresia",
"Teo đường mật thể nang"
],
"set": {
"biliary": [
"Small anechoic cyst {size} mm at the liver hilum, no intrahepatic duct dilatation. Gallbladder {small, width {d} mm|not seen}.",
"Nang trong nhỏ {size} mm ở rốn gan, không giãn đường mật trong gan. Túi mật {nhỏ, rộng {d} mm|không thấy}."
],
"liver": [
"Triangular cord {thick} mm. Right hepatic artery {d2} mm.",
"Dải thừng tam giác dày {thick} mm. Động mạch gan phải {d2} mm."
]
},
"drop": [
"appendix"
],
"end": [
[
"Small hilar cyst with an abnormal gallbladder: cystic biliary atresia most likely. Urgent surgical referral.",
"Nang nhỏ rốn gan kèm túi mật bất thường: nghĩ nhiều teo đường mật thể nang. Chuyển ngoại khẩn."
]
]
}
],
"notes": [
{
"kind": "epi",
"text": [
"The most common reason for liver transplantation in children.",
"Nguyên nhân ghép gan hay gặp nhất ở trẻ em."
],
"ref": "35868678",
"quote": "remains the most common indication for pediatric liver transplantation"
},
{
"kind": "next",
"text": [
"Cholangiography during surgery confirms it. Kasai operation as early as possible.",
"Chụp đường mật trong mổ để xác định. Phẫu thuật Kasai càng sớm càng tốt."
],
"ref": "19914515",
"quote": "up to 60% of children will achieve biliary drainage after Kasai portoenterostomy"
},
{
"kind": "ctx",
"text": [
"An infant with jaundice beyond 2 weeks, pale stools, dark urine and raised conjugated bilirubin.",
"Trẻ nhũ nhi vàng da quá 2 tuần, phân bạc màu, nước tiểu sẫm và bilirubin trực tiếp tăng."
]
},
{
"kind": "cut",
"text": [
"The triangular cord sign and gallbladder abnormalities are the two most accurate ultrasound signs.",
"Dấu dải thừng tam giác và bất thường túi mật là hai dấu hiệu siêu âm chính xác nhất."
],
"ref": "27010179",
"quote": "The triangular cord sign and gallbladder abnormalities are the two most accurate and widely accepted ultrasound characteristics for diagnosing or excluding biliary atresia."
},
{
"kind": "cut",
"text": [
"An absent gallbladder had a pooled specificity of 0.99.",
"Không thấy túi mật có độ đặc hiệu gộp 0,99."
],
"ref": "27010179",
"quote": "Subgroup analysis of an absent gallbladder in 10 studies yielded a summary specificity of 0.99 (95% CI, 0.93-1.00)."
},
{
"kind": "cut",
"text": [
"A hepatic artery diameter cut-off of 1.5 mm gave 92% sensitivity and 87% specificity.",
"Ngưỡng đường kính động mạch gan 1,5 mm cho độ nhạy 92% và độ đặc hiệu 87%."
],
"ref": "17890351",
"quote": "Optimum cutoff values for diagnosis of biliary atresia were 1.5 mm (sensitivity, 92%; specificity, 87%; accuracy, 89%) for hepatic artery diameter"
},
{
"kind": "trap",
"text": [
"A normal ultrasound does not rule out biliary atresia.",
"Siêu âm bình thường không loại trừ teo đường mật."
],
"ref": "33201318",
"quote": "Importantly, a normal US exam does not rule out biliary atresia."
},
{
"kind": "ddx",
"text": [
"With pale stools, dilated intrahepatic ducts rule out biliary atresia.",
"Khi phân bạc màu, đường mật trong gan giãn giúp loại trừ teo đường mật."
],
"ref": "33201318",
"quote": "When present in the context of acholic stools, dilated intrahepatic bile ducts rule out biliary atresia."
},
{
"kind": "epi",
"text": [
"Polysplenia occurs in 2 to 10% of cases (BASM).",
"Đa lách gặp ở 2 đến 10% trường hợp (BASM)."
],
"ref": "22303794",
"quote": "Biliary atresia is associated with polysplenia in 2-10% of cases and is defined as Biliary Atresia Splenic Malformation syndrome (BASM)."
},
{
"kind": "next",
"text": [
"Hepatobiliary scintigraphy is sensitive (98.7%) but only about 70% specific.",
"Xạ hình gan mật nhạy (98,7%) nhưng độ đặc hiệu chỉ khoảng 70%."
],
"ref": "23519699",
"quote": "Pooled sensitivity and specificity were 98.7% (range 98.1-99.2%) and 70.4% (range 68.5-72.2%), respectively."
},
{
"kind": "ddx",
"text": [
"Neonatal hepatitis, Alagille syndrome, choledochal cyst, parenteral nutrition cholestasis, alpha-1 antitrypsin deficiency.",
"Viêm gan sơ sinh, hội chứng Alagille, nang ống mật chủ, ứ mật do nuôi ăn tĩnh mạch, thiếu alpha-1 antitrypsin."
]
}
],
"see": []
},
{
"id": "gallstones",
"region": "liver",
"urgent": 1,
"name": [
"Gallstones and cholecystitis",
"Sỏi mật và viêm túi mật"
],
"also": "sỏi túi mật; bùn mật; giả sỏi do ceftriaxone; viêm túi mật cấp; viêm túi mật không do sỏi; sỏi do tan máu; sỏi ống mật chủ",
"fig": "gallstones children ultrasound",
"variants": [
{
"id": "stones",
"exam": "us-abdomen",
"name": [
"Stones or sludge",
"Sỏi hoặc bùn mật"
],
"set": {
"biliary": [
"Gallbladder with {one stone|several stones|sludge}, largest {d} mm, moving with position, wall {thick} mm. Common bile duct {d2} mm.",
"Túi mật có {một viên sỏi|nhiều sỏi|bùn mật}, lớn nhất {d} mm, di động theo tư thế, thành dày {thick} mm. Ống mật chủ {d2} mm."
]
},
"drop": [],
"end": [
[
"{Gallstones|Gallbladder sludge} without cholecystitis.",
"{Sỏi túi mật|Bùn túi mật}, chưa viêm túi mật."
]
]
},
{
"id": "cholecystitis",
"exam": "us-abdomen",
"name": [
"Acute cholecystitis",
"Viêm túi mật cấp"
],
"set": {
"biliary": [
"Distended gallbladder {size} mm, wall {thick} mm with increased flow, {stone at the neck {d} mm|no stone}, fluid around it, pain under the probe.",
"Túi mật căng {size} mm, thành dày {thick} mm, tăng tưới máu, {sỏi kẹt cổ {d} mm|không có sỏi}, có dịch quanh túi mật, đau khi ấn đầu dò."
]
},
"drop": [],
"end": [
[
"Acute {calculous|acalculous} cholecystitis. Surgical consultation advised.",
"Viêm túi mật cấp {do sỏi|không do sỏi}. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "ceftriaxone",
"exam": "us-abdomen",
"name": [
"Ceftriaxone pseudolithiasis",
"Giả sỏi do ceftriaxone"
],
"set": {
"biliary": [
"Gallbladder with {mobile echogenic sludge|small echogenic stones up to {d} mm with shadowing}; wall thin; common bile duct {d2} mm.",
"Túi mật có {bùn mật tăng âm di động|sỏi nhỏ tăng âm tới {d} mm kèm bóng lưng}; thành mỏng; ống mật chủ {d2} mm."
]
},
"drop": [],
"end": [
[
"Gallbladder {sludge|stones} in a child on ceftriaxone, most likely pseudolithiasis. It usually clears within weeks of stopping the drug; repeat ultrasound if pain persists.",
"{Bùn mật|Sỏi túi mật} ở trẻ đang dùng ceftriaxone, nghĩ nhiều giả sỏi. Thường hết trong vài tuần sau ngưng thuốc; siêu âm lại nếu còn đau."
]
]
},
{
"id": "acalculous",
"exam": "us-abdomen",
"name": [
"Acalculous cholecystitis",
"Viêm túi mật không do sỏi"
],
"set": {
"biliary": [
"Distended gallbladder, wall {thick} mm ({layered|oedematous}), {sludge|no sludge}, no stone; {pericholecystic fluid|no fluid around it}.",
"Túi mật căng, thành dày {thick} mm ({nhiều lớp|phù nề}), {có bùn mật|không có bùn mật}, không có sỏi; {có dịch quanh túi mật|không có dịch quanh túi mật}."
],
"liver": [
"Liver {enlarged|normal}.",
"Gan {to|bình thường}."
]
},
"drop": [],
"end": [
[
"Gallbladder wall thickening without stones in a febrile child, in keeping with acalculous cholecystitis{| or a reaction to hepatitis or systemic illness}. Usually managed without surgery.",
"Dày thành túi mật không có sỏi ở trẻ sốt, phù hợp viêm túi mật không do sỏi{| hoặc phản ứng do viêm gan hay bệnh toàn thân}. Thường điều trị không cần mổ."
]
]
},
{
"id": "cbd-stone",
"exam": "us-abdomen",
"name": [
"Common bile duct stone",
"Sỏi ống mật chủ"
],
"set": {
"biliary": [
"Common bile duct dilated to {d} mm with an echogenic stone {d2} mm in its distal part; intrahepatic ducts {dilated|not dilated}. Gallbladder {with stones|without stones}.",
"Ống mật chủ giãn {d} mm, có sỏi tăng âm {d2} mm ở đoạn xa; đường mật trong gan {giãn|không giãn}. Túi mật {có sỏi|không có sỏi}."
],
"pancreas": [
"Pancreas {normal|enlarged and hypoechoic}.",
"Tụy {bình thường|to, giảm âm}."
]
},
"drop": [],
"end": [
[
"Stone in the distal common bile duct with duct dilatation{| and signs of pancreatitis}. MRCP or ERCP as decided by the surgical team.",
"Sỏi đoạn xa ống mật chủ gây giãn đường mật{| kèm dấu hiệu viêm tụy}. MRCP hoặc ERCP theo quyết định của nhóm ngoại khoa."
]
]
}
],
"notes": [
{
"kind": "epi",
"text": [
"Gallstone disease in children has become more frequent.",
"Bệnh sỏi mật ở trẻ em ngày càng gặp nhiều hơn."
],
"ref": "36362164",
"quote": "The incidence of gallstone disease has increased in recent years."
},
{
"kind": "ctx",
"text": [
"Right upper abdominal pain, vomiting, fever or jaundice; risk factors are haemolytic anaemia, obesity, ceftriaxone, parenteral nutrition and ileal disease.",
"Đau hạ sườn phải, nôn, sốt hoặc vàng da; yếu tố nguy cơ là thiếu máu tan máu, béo phì, ceftriaxone, nuôi ăn tĩnh mạch và bệnh hồi tràng."
]
},
{
"kind": "epi",
"text": [
"Ceftriaxone was the most common risk factor (20%).",
"Ceftriaxone là yếu tố nguy cơ thường gặp nhất (20%)."
],
"ref": "27236017",
"quote": "Ceftriaxone (20%) was the most commonly associated risk factor."
},
{
"kind": "cut",
"text": [
"At presentation, 14.1% had a complication, most often cholecystitis (10.9%).",
"Lúc nhập viện, 14,1% có biến chứng, hay gặp nhất là viêm túi mật (10,9%)."
],
"ref": "27236017",
"quote": "At presentation, at least one of the following complications was seen in 14.1% of patients: cholecystitis (10.9%), obstructive jaundice (2.7%), pancreatitis (1.96%) and cholangitis (1.2%)."
},
{
"kind": "epi",
"text": [
"Non-haemolytic gallstones are commoner in overweight and obese adolescent girls.",
"Sỏi mật không do tan máu hay gặp hơn ở thiếu nữ thừa cân và béo phì."
],
"ref": "33016656",
"quote": "Non-hemolytic cholelithiasis in the pediatric population is more frequent in female overweight and obese adolescents."
},
{
"kind": "next",
"text": [
"Ceftriaxone changes resolved after a mean of 16 days.",
"Thay đổi do ceftriaxone hết sau trung bình 16 ngày."
],
"ref": "16673364",
"quote": "The abnormalities resolved after a mean of 16 days (range 10-30 days)."
},
{
"kind": "trap",
"text": [
"Avoid unnecessary cholecystectomy for this reversible complication.",
"Tránh cắt túi mật không cần thiết vì biến chứng này hồi phục được."
],
"ref": "16673364",
"quote": "When this reversible complication becomes symptomatic, unnecessary cholecystectomy should be avoided."
},
{
"kind": "epi",
"text": [
"Acalculous disease is at least 50 to 70% of acute cholecystitis in childhood.",
"Viêm túi mật không do sỏi chiếm ít nhất 50 đến 70% viêm túi mật cấp ở trẻ em."
],
"ref": "30487697",
"quote": "AAC is estimated to represent at least 50% to 70% of all cases of acute cholecystitis during childhood."
},
{
"kind": "cut",
"text": [
"Acalculous cholecystitis was defined by fever and a gallbladder wall over 4 mm on ultrasound.",
"Viêm túi mật không do sỏi được định nghĩa khi sốt và thành túi mật trên 4 mm trên siêu âm."
],
"ref": "28499592",
"quote": "AAC was defined by the presence of fever and an echo-proven thickened gallbladder wall exceeding 4 mm."
},
{
"kind": "ddx",
"text": [
"Wall thickening from hepatitis, dengue, hypoalbuminaemia or heart failure; contracted gallbladder after a meal; polyp (does not move).",
"Dày thành do viêm gan, sốt xuất huyết, giảm albumin máu hoặc suy tim; túi mật co sau ăn; polyp (không di động)."
]
}
],
"see": []
},
{
"id": "liver-focal",
"region": "liver",
"urgent": 2,
"name": [
"Focal liver lesion",
"Tổn thương khu trú ở gan"
],
"also": "áp xe gan; u máu gan trẻ nhỏ; u máu gan lan tỏa; u trung mô lành tính gan; tăng sản nốt khu trú; siêu âm cản âm gan",
"fig": "hepatoblastoma liver mass children",
"variants": [
{
"id": "abscess",
"exam": "us-abdomen",
"name": [
"Abscess",
"Áp xe gan"
],
"set": {
"liver": [
"Lesion {size} mm in segment {seg}, irregular thick wall, {echogenic fluid|partly liquefied content}, no flow inside, increased flow around it.",
"Tổn thương {size} mm ở phân thùy {seg}, thành dày không đều, {dịch hồi âm|hóa dịch một phần}, bên trong không có dòng chảy, tăng tưới máu xung quanh."
]
},
"drop": [],
"end": [
[
"Liver abscess {size} mm in segment {seg}. Blood culture, and drainage to be discussed.",
"Áp xe gan {size} mm phân thùy {seg}. Đề nghị cấy máu và cân nhắc dẫn lưu."
]
]
},
{
"id": "tumour",
"exam": "us-abdomen",
"name": [
"Solid tumour",
"U đặc"
],
"set": {
"liver": [
"Solid mass {size} mm in segment {seg}, heterogeneous, {with|without} calcification, irregular flow. Portal and hepatic veins {free|invaded}.",
"Khối đặc {size} mm ở phân thùy {seg}, không đồng nhất, {có|không có} vôi hóa, mạch máu không đều. Tĩnh mạch cửa và tĩnh mạch gan {thông|bị xâm lấn}."
]
},
"drop": [],
"end": [
[
"Solid liver mass {size} mm, hepatoblastoma to be considered. Alpha-fetoprotein, MRI or CT and referral to an oncology centre advised.",
"Khối gan đặc {size} mm, cần nghĩ đến u nguyên bào gan. Đề nghị định lượng AFP, chụp CHT hoặc CLVT và chuyển trung tâm ung bướu nhi."
]
]
},
{
"id": "haemangioma",
"exam": "us-abdomen",
"name": [
"Haemangioma",
"U máu gan"
],
"set": {
"liver": [
"{One lesion|Several lesions} up to {size} mm, {hypoechoic|echogenic}, clear border, {high-flow vessels|slow flow}. Hepatic artery and hepatic veins {normal|dilated}.",
"{Một tổn thương|Nhiều tổn thương} lớn nhất {size} mm, {giảm âm|tăng âm}, bờ rõ, {mạch dòng cao|dòng chảy chậm}. Động mạch gan và tĩnh mạch gan {bình thường|giãn}."
]
},
"drop": [],
"end": [
[
"Probable infantile haemangioma of the liver. Follow-up; look for heart failure when shunting is large.",
"Nghĩ nhiều u máu gan trẻ nhỏ. Theo dõi; tìm dấu hiệu suy tim khi luồng thông lớn."
]
]
},
{
"id": "haemangioma-diffuse",
"exam": "us-abdomen",
"name": [
"Multifocal or diffuse infantile haemangioma",
"U máu gan trẻ nhỏ đa ổ hoặc lan tỏa"
],
"set": {
"liver": [
"Liver {enlarged with countless nodules replacing the parenchyma|with {n} well-defined hypoechoic nodules up to {size} mm}, high flow; dilated hepatic artery and veins.",
"Gan {to, vô số nốt thay thế nhu mô|có {n} nốt giảm âm bờ rõ, lớn nhất {size} mm}, tăng tưới máu; động mạch và tĩnh mạch gan giãn."
],
"fluid": [
"{Abdominal aorta tapers below the coeliac axis|No vascular steal}. No ascites.",
"{Động mạch chủ bụng nhỏ lại dưới thân tạng|Không có hiện tượng trộm máu}. Không có dịch ổ bụng."
]
},
"drop": [],
"end": [
[
"{Diffuse|Multifocal} infantile haemangioma of the liver. Check thyroid function and heart; look for skin haemangiomas.",
"U máu gan trẻ nhỏ {lan tỏa|đa ổ}. Đề nghị kiểm tra chức năng tuyến giáp và tim; tìm u máu ở da."
]
]
},
{
"id": "hamartoma",
"exam": "us-abdomen",
"name": [
"Mesenchymal hamartoma",
"U trung mô lành tính gan"
],
"set": {
"liver": [
"Large {multicystic|mixed cystic and solid} mass {size} mm in the {right|left} lobe, thin septa with little flow; AFP {normal|mildly raised}.",
"Khối {đa nang|hỗn hợp nang và đặc} lớn {size} mm ở thùy {phải|trái}, vách mỏng ít tưới máu; AFP {bình thường|tăng nhẹ}."
]
},
"drop": [],
"end": [
[
"Large multicystic liver mass in a young child, mesenchymal hamartoma most likely. MRI and surgical review.",
"Khối gan đa nang lớn ở trẻ nhỏ, nghĩ nhiều u trung mô lành tính. Đề nghị cộng hưởng từ và hội chẩn ngoại."
]
]
},
{
"id": "fnh",
"exam": "mr-abdomen",
"name": [
"Focal nodular hyperplasia",
"Tăng sản nốt khu trú"
],
"set": {
"technique": [
"T1, T2, DWI, dynamic and hepatobiliary-phase sequences after liver-specific contrast.",
"T1, T2, DWI, chuỗi động học và thì gan mật sau tiêm thuốc đặc hiệu gan."
],
"liver": [
"Lesion {size} mm in segment {seg}, nearly isointense on T1 and T2, bright arterial enhancement, central scar, {iso- or hyperintense|hypointense} on the hepatobiliary phase.",
"Tổn thương {size} mm ở phân thùy {seg}, gần đồng tín hiệu T1 và T2, ngấm thuốc mạnh thì động mạch, có sẹo trung tâm, {đồng hoặc tăng tín hiệu|giảm tín hiệu} ở thì gan mật."
]
},
"drop": [],
"end": [
[
"{Focal nodular hyperplasia|Lesion not typical of focal nodular hyperplasia; adenoma or a malignant lesion to be excluded}.",
"{Tăng sản nốt khu trú|Tổn thương không điển hình tăng sản nốt khu trú; cần loại trừ u tuyến hoặc tổn thương ác tính}."
]
]
}
],
"notes": [
{
"kind": "epi",
"text": [
"Hepatoblastoma is the most common primary liver cancer in children, at a median age of 18 months.",
"U nguyên bào gan là ung thư gan nguyên phát hay gặp nhất ở trẻ em, tuổi trung vị 18 tháng."
],
"ref": "40404742",
"quote": "Hepatoblastoma is the most common primary liver cancer in children"
},
{
"kind": "ctx",
"text": [
"Abdominal mass, fever with right upper pain (abscess), skin haemangiomas, heart failure in an infant, or a lesion found by chance.",
"Khối bụng, sốt kèm đau hạ sườn phải (áp xe), u máu ở da, suy tim ở nhũ nhi, hoặc tổn thương phát hiện tình cờ."
]
},
{
"kind": "epi",
"text": [
"Infantile hepatic haemangioma is the most common liver vascular tumour in children.",
"U máu gan trẻ nhỏ là u mạch máu gan thường gặp nhất ở trẻ em."
],
"ref": "25241093",
"quote": "The most common hepatic vascular tumor in the pediatric population is the infantile hepatic hemangioma."
},
{
"kind": "cut",
"text": [
"Hypothyroidism was found in all diffuse, 21.4% of multifocal and no focal haemangiomas.",
"Suy giáp gặp ở tất cả u máu lan tỏa, 21,4% đa ổ và không gặp ở u máu khu trú."
],
"ref": "22244411",
"quote": "Hypothyroidism was documented in all (16/16) patients with diffuse hepatic hemangioma, 21.4% (9/42) with multifocal hepatic hemangioma, but in no patients with focal hepatic hemangioma (0/17)."
},
{
"kind": "next",
"text": [
"Screening ultrasound in infants with many skin haemangiomas may allow earlier treatment.",
"Siêu âm tầm soát ở nhũ nhi có nhiều u máu da giúp điều trị sớm hơn."
],
"ref": "22244411",
"quote": "Screening ultrasounds in infants with multiple cutaneous infantile hemangioma may allow for earlier detection and therapy."
},
{
"kind": "epi",
"text": [
"Mesenchymal hamartoma is typically a large benign multicystic mass in a child under 3.",
"U trung mô lành tính điển hình là khối đa nang lớn, lành tính ở trẻ dưới 3 tuổi."
],
"ref": "16291152",
"quote": "Typically, it presents as a large benign multicystic liver mass in a child younger than 3 years amenable to complete resection."
},
{
"kind": "trap",
"text": [
"Rarely it turns into undifferentiated embryonal sarcoma.",
"Hiếm khi hóa thành sarcoma phôi không biệt hóa."
],
"ref": "16291152",
"quote": "on rare occasions, others have shown malignant transformation to undifferentiated (embryonal) sarcoma"
},
{
"kind": "trap",
"text": [
"In children with FNH, 24% had a history of cancer, so it may follow treatment.",
"Ở trẻ có tăng sản nốt khu trú, 24% có tiền sử ung thư, nên có thể xuất hiện sau điều trị."
],
"ref": "20850623",
"quote": "Twenty-four percent had a history of malignancy."
},
{
"kind": "epi",
"text": [
"Pyogenic abscess is most common, then amoebic and fungal.",
"Áp xe sinh mủ thường gặp nhất, sau đó là áp xe amip và nấm."
],
"ref": "20706820",
"quote": "Pyogenic LA constitutes the majority of cases, followed by amebic and fungal LA."
},
{
"kind": "next",
"text": [
"Contrast-enhanced ultrasound can solve problems and follow lesions without sedation or radiation.",
"Siêu âm cản âm giúp giải quyết vấn đề chẩn đoán và theo dõi tổn thương mà không cần an thần hay tia xạ."
],
"ref": "29019750",
"quote": "CEUS can now be used as a problem-solving tool that complements conventional imaging examinations and aids in the follow-up of lesions"
},
{
"kind": "ddx",
"text": [
"Hepatoblastoma (raised AFP, under 3 years), metastatic neuroblastoma or Wilms tumour, simple cyst, focal fat.",
"U nguyên bào gan (AFP tăng, dưới 3 tuổi), di căn u nguyên bào thần kinh hoặc u Wilms, nang đơn thuần, mỡ khu trú."
]
}
],
"see": []
},
{
"id": "hepatoblastoma",
"region": "tumour",
"urgent": 2,
"name": [
"Hepatoblastoma and hepatocellular carcinoma",
"U nguyên bào gan và ung thư biểu mô tế bào gan"
],
"also": "u nguyên bào gan; PRETEXT; yếu tố bổ sung PRETEXT; AFP; ung thư biểu mô tế bào gan trẻ em; ung thư gan thể xơ lá; di căn phổi",
"fig": "hepatoblastoma PRETEXT",
"variants": [
{
"id": "us",
"exam": "us-abdomen",
"name": [
"Ultrasound at first presentation",
"Siêu âm lần đầu"
],
"set": {
"liver": [
"Solid mass {size} mm in the {right|left} lobe, heterogeneous, {with|without} calcification, internal flow; {portal vein free|tumour in the {right|left} portal vein}; hepatic veins {free|compressed}.",
"Khối đặc {size} mm ở thùy {phải|trái}, không đồng nhất, {có|không có} vôi hóa, có tưới máu bên trong; {tĩnh mạch cửa không bị xâm lấn|có u trong tĩnh mạch cửa {phải|trái}}; tĩnh mạch gan {không bị xâm lấn|bị chèn ép}."
],
"fluid": [
"{No free fluid|Free fluid, possible rupture}.",
"{Không có dịch tự do|Có dịch tự do, có thể vỡ u}."
]
},
"drop": [],
"end": [
[
"Solid liver mass in a young child, hepatoblastoma first. AFP, MRI of the liver and CT of the chest advised.",
"Khối đặc gan ở trẻ nhỏ, trước hết nghĩ u nguyên bào gan. Đề nghị AFP, cộng hưởng từ gan và cắt lớp vi tính ngực."
]
]
},
{
"id": "pretext",
"exam": "mr-abdomen",
"name": [
"MRI staging with PRETEXT",
"Cộng hưởng từ đánh giá giai đoạn theo PRETEXT"
],
"set": {
"technique": [
"T1, T2, DWI, dynamic and hepatobiliary-phase sequences after liver-specific contrast.",
"T1, T2, DWI, chuỗi động học và thì gan mật sau tiêm thuốc đặc hiệu gan."
],
"liver": [
"Mass {size} × {size2} mm in segments {seg}, {…|one|two|three|four} sections involved (PRETEXT {…|I|II|III|IV}); {single|multifocal, {n} satellite nodules}.",
"Khối {size} × {size2} mm ở phân thùy {seg}, liên quan {…|một|hai|ba|bốn} phân khu (PRETEXT {…|I|II|III|IV}); {đơn ổ|đa ổ, {n} nốt vệ tinh}."
],
"ducts": [
"Annotation factors: V {negative|positive}, P {negative|positive}, E {negative|positive}, R {negative|positive}, N {negative|positive}.",
"Yếu tố bổ sung: V {âm tính|dương tính}, P {âm tính|dương tính}, E {âm tính|dương tính}, R {âm tính|dương tính}, N {âm tính|dương tính}."
]
},
"drop": [],
"end": [
[
"Liver tumour, PRETEXT {…|I|II|III|IV}{, no positive annotation factor|, with positive annotation factors as above}. Chest CT for metastases.",
"U gan, PRETEXT {…|I|II|III|IV}{, không có yếu tố bổ sung dương tính|, có yếu tố bổ sung dương tính như trên}. Đề nghị cắt lớp vi tính ngực tìm di căn."
]
]
},
{
"id": "chest",
"exam": "ct-chest",
"name": [
"Staging chest CT",
"Cắt lớp vi tính ngực đánh giá giai đoạn"
],
"set": {
"lungs": [
"{No lung nodule|{n} lung nodules, largest {size} mm|One nodule {size} mm, under 5 mm, indeterminate}.",
"{Không có nốt phổi|{n} nốt phổi, lớn nhất {size} mm|Một nốt {size} mm, dưới 5 mm, chưa xác định}."
]
},
"drop": [],
"end": [
[
"{No lung metastasis|Lung metastases (M positive)|Indeterminate small nodule; compare on follow-up}.",
"{Không có di căn phổi|Di căn phổi (M dương tính)|Nốt nhỏ chưa xác định; so sánh khi theo dõi}."
]
]
},
{
"id": "hcc",
"exam": "mr-abdomen",
"name": [
"Hepatocellular carcinoma in an older child",
"Ung thư biểu mô tế bào gan ở trẻ lớn"
],
"set": {
"technique": [
"T1, T2, DWI and dynamic sequences after contrast.",
"T1, T2, DWI và chuỗi động học sau tiêm thuốc."
],
"liver": [
"Mass {size} mm in segment {seg} with arterial enhancement, washout{ and a capsule|, no capsule}, {in a normal liver|in a cirrhotic liver}{; central scar with calcification|; no central scar}.",
"Khối {size} mm ở phân thùy {seg} ngấm thuốc thì động mạch, thải thuốc{ và có vỏ bao|, không có vỏ bao}, {trên nền gan bình thường|trên nền xơ gan}{; có sẹo trung tâm vôi hóa|; không có sẹo trung tâm}."
],
"ducts": [
"{Tumour in the portal vein|Portal vein free}.",
"{Có u trong tĩnh mạch cửa|Tĩnh mạch cửa không bị xâm lấn}."
]
},
"drop": [],
"end": [
[
"Liver mass with arterial enhancement and washout in a child over 5, hepatocellular carcinoma likely{; fibrolamellar type to be considered|}.",
"Khối gan ngấm thuốc thì động mạch và thải thuốc ở trẻ trên 5 tuổi, nghĩ nhiều ung thư biểu mô tế bào gan{; cần nghĩ thể xơ lá|}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child under 3 with a painless abdominal mass and high AFP; hepatocellular carcinoma in an older child, often with liver disease or a fibrolamellar tumour in a normal liver.",
"Trẻ dưới 3 tuổi có khối bụng không đau và AFP cao; ung thư biểu mô tế bào gan ở trẻ lớn, thường có bệnh gan nền hoặc u thể xơ lá trên gan bình thường."
]
},
{
"kind": "cut",
"text": [
"PRETEXT has two parts: the PRETEXT group and the annotation factors.",
"PRETEXT gồm hai phần: nhóm PRETEXT và các yếu tố bổ sung."
],
"ref": "29427028",
"quote": "The PRETEXT system is made of two components: the PRETEXT group and the annotation factors."
},
{
"kind": "cut",
"text": [
"Annotation factors record portal or hepatic vein involvement, extrahepatic disease, multifocality, rupture and metastases.",
"Yếu tố bổ sung ghi nhận xâm lấn tĩnh mạch cửa hoặc tĩnh mạch gan, bệnh ngoài gan, đa ổ, vỡ u và di căn."
],
"ref": "29427028",
"quote": "the annotation factors help to describe associated features such as vascular involvement (either portal vein or hepatic vein/inferior vena cava), extrahepatic disease, multifocality, tumor rupture and metastatic disease"
},
{
"kind": "cut",
"text": [
"Risk groups use PRETEXT group, metastases and AFP of 100 ng/mL or lower.",
"Nhóm nguy cơ dựa trên nhóm PRETEXT, di căn và AFP từ 100 ng/mL trở xuống."
],
"ref": "27884679",
"quote": "We defined five clinically relevant backbone groups on the basis of established prognostic factors: PRETEXT I/II, PRETEXT III, PRETEXT IV, metastatic disease, and AFP concentration of 100 ng/mL or lower at diagnosis."
},
{
"kind": "epi",
"text": [
"28% had lung metastases on staging chest CT.",
"28% có di căn phổi trên cắt lớp vi tính ngực lúc đánh giá giai đoạn."
],
"ref": "34031749",
"quote": "Twenty-eight percent of the patients with hepatoblastoma had lung metastasis at staging chest CT."
},
{
"kind": "trap",
"text": [
"Multifocal tumours and male sex predicted lung metastases.",
"U đa ổ và giới nam dự báo di căn phổi."
],
"ref": "34031749",
"quote": "Multifocality and male sex were predictive factors for lung metastasis on staging chest CT."
},
{
"kind": "next",
"text": [
"A hepatobiliary contrast agent is recommended for a known or suspected liver lesion in children.",
"Thuốc đối quang gan mật được khuyến cáo khi đánh giá tổn thương gan đã biết hoặc nghi ngờ ở trẻ em."
],
"ref": "33852026",
"quote": "In children, use of a hepatobiliary contrast agent is recommended to evaluate a known or suspected liver lesion."
},
{
"kind": "epi",
"text": [
"Hepatocellular carcinoma is the second most common malignant liver tumour in children.",
"Ung thư biểu mô tế bào gan là u gan ác tính thường gặp thứ hai ở trẻ em."
],
"ref": "30254403",
"quote": "Pediatric hepatocellular carcinoma (HCC) is the second common malignant liver tumor in children after hepatoblastoma."
},
{
"kind": "cut",
"text": [
"In children, 80% arose in a normal liver and 67% had raised AFP.",
"Ở trẻ em, 80% xuất hiện trên gan bình thường và 67% có AFP tăng."
],
"ref": "33751174",
"quote": "Eighty percent occurred de novo in normal liver and 67% showed elevated AFP levels."
},
{
"kind": "ddx",
"text": [
"A central scar, normal AFP and normal liver favour fibrolamellar carcinoma.",
"Sẹo trung tâm, AFP bình thường và gan nền bình thường gợi ý thể xơ lá."
],
"ref": "33751174",
"quote": "Central scar, normal AFP level and normal liver background may help differentiate fibrolamellar HCC from other types of HCC."
},
{
"kind": "ddx",
"text": [
"Infantile haemangioma (high flow, normal AFP for age), mesenchymal hamartoma (cystic), undifferentiated embryonal sarcoma, focal nodular hyperplasia, metastatic neuroblastoma.",
"U máu gan trẻ nhỏ (tăng tưới máu, AFP bình thường theo tuổi), u trung mô lành tính (dạng nang), sarcoma phôi không biệt hóa, tăng sản nốt khu trú, di căn u nguyên bào thần kinh."
]
}
],
"see": []
},
{
"id": "pancreatitis",
"region": "liver",
"urgent": 2,
"name": [
"Pancreatitis and pancreatic injury",
"Viêm tụy và chấn thương tụy"
],
"also": "viêm tụy cấp; tiêu chuẩn INSPPIRE; nang giả tụy; đứt ống tụy do chấn thương; tụy chia đôi; MRCP secretin; viêm tụy tái phát",
"fig": "acute pancreatitis children imaging",
"variants": [
{
"id": "acute",
"exam": "us-abdomen",
"name": [
"Acute",
"Giai đoạn cấp"
],
"set": {
"pancreas": [
"Pancreas enlarged, {hypoechoic|heterogeneous}, blurred border, main duct {d} mm.",
"Tụy to, {giảm âm|không đồng nhất}, bờ không rõ, ống tụy chính {d} mm."
],
"fluid": [
"Fluid around the pancreas, {depth} mm. Echogenic surrounding fat.",
"Dịch quanh tụy, bề dày {depth} mm. Mỡ quanh tụy tăng âm."
]
},
"drop": [],
"end": [
[
"Signs of acute pancreatitis. Correlate with lipase and look for a biliary cause.",
"Hình ảnh viêm tụy cấp. Đề nghị đối chiếu lipase và tìm nguyên nhân đường mật."
]
]
},
{
"id": "pseudocyst",
"exam": "us-abdomen",
"name": [
"Pseudocyst",
"Nang giả tụy"
],
"set": {
"pancreas": [
"Collection {size} mm next to the pancreatic {head|body|tail}, thin regular wall, {clear|echogenic} content.",
"Ổ tụ dịch {size} mm cạnh {đầu|thân|đuôi} tụy, thành mỏng đều, dịch {trong|hồi âm}."
]
},
"drop": [],
"end": [
[
"Pancreatic pseudocyst {size} mm.",
"Nang giả tụy {size} mm."
]
]
},
{
"id": "normal-us",
"exam": "us-abdomen",
"name": [
"Clinical pancreatitis with a normal ultrasound",
"Viêm tụy trên lâm sàng, siêu âm bình thường"
],
"set": {
"pancreas": [
"Pancreas of normal size and echogenicity, duct {d} mm. No collection.",
"Tụy kích thước và độ hồi âm bình thường, ống tụy {d} mm. Không có ổ tụ dịch."
],
"biliary": [
"No gallstone; common bile duct {d2} mm.",
"Không có sỏi mật; ống mật chủ {d2} mm."
]
},
"drop": [],
"end": [
[
"Normal pancreas on ultrasound; this does not exclude pancreatitis. No biliary cause seen.",
"Tụy bình thường trên siêu âm; không loại trừ viêm tụy. Chưa thấy nguyên nhân đường mật."
]
]
},
{
"id": "trauma",
"exam": "ct-abdomen",
"name": [
"CT: pancreatic injury",
"CLVT: chấn thương tụy"
],
"set": {
"spleen": [
"Pancreas: {contusion of the {head|body|tail}|laceration through the {neck|body} with likely duct transection}; peripancreatic fluid {depth} mm. Spleen normal.",
"Tụy: {đụng dập {đầu|thân|đuôi} tụy|đường vỡ qua {cổ|thân} tụy, nghĩ đứt ống tụy}; dịch quanh tụy {depth} mm. Lách bình thường."
],
"bowel": [
"Duodenum {normal|with wall haematoma {thick} mm}. No free air. Appendix normal.",
"Tá tràng {bình thường|có tụ máu thành dày {thick} mm}. Không có khí tự do. Ruột thừa bình thường."
]
},
"drop": [],
"end": [
[
"{Pancreatic contusion without duct injury|Pancreatic laceration with probable main duct transection; MRCP or ERCP to confirm, surgical review}.",
"{Đụng dập tụy, không tổn thương ống tụy|Vỡ tụy, nghĩ đứt ống tụy chính; MRCP hoặc ERCP để xác định, hội chẩn ngoại}."
]
]
},
{
"id": "divisum",
"exam": "mr-abdomen",
"name": [
"MRCP for recurrent pancreatitis",
"MRCP trong viêm tụy tái phát"
],
"set": {
"technique": [
"MRCP sequences {before and after secretin|without secretin}.",
"Chuỗi MRCP {trước và sau tiêm secretin|không tiêm secretin}."
],
"pancreas": [
"{Dorsal duct drains through the minor papilla, separate from the ventral duct (pancreas divisum)|Normal ductal anatomy}; main duct {d} mm, {regular|irregular with side-branch dilatation}.",
"{Ống tụy lưng đổ vào nhú phụ, tách biệt ống tụy bụng (tụy chia đôi)|Giải phẫu ống tụy bình thường}; ống tụy chính {d} mm, {đều|không đều, giãn các nhánh bên}."
]
},
"drop": [],
"end": [
[
"{Pancreas divisum|No ductal anomaly}{; no sign of chronic pancreatitis|; changes of chronic pancreatitis}.",
"{Tụy chia đôi|Không có bất thường ống tụy}{; không có dấu hiệu viêm tụy mạn|; có hình ảnh viêm tụy mạn}."
]
]
}
],
"notes": [
{
"kind": "epi",
"text": [
"Less often fatal than in adults, but complications remain important.",
"Tử vong thấp hơn người lớn nhưng biến chứng vẫn đáng kể."
],
"ref": "40228704",
"quote": "Compared with adults, pediatric AP has lower mortality rates but still carries significant morbidity"
},
{
"kind": "ctx",
"text": [
"Abdominal pain with raised lipase; causes in children include gallstones, trauma, drugs, viral illness, anatomy (divisum, choledochal cyst) and genetic disease.",
"Đau bụng kèm lipase tăng; nguyên nhân ở trẻ gồm sỏi mật, chấn thương, thuốc, nhiễm virus, bất thường giải phẫu (tụy chia đôi, nang ống mật chủ) và bệnh di truyền."
]
},
{
"kind": "cut",
"text": [
"Diagnosis follows the INSPPIRE definitions, meeting at least 2 of 3 criteria.",
"Chẩn đoán theo định nghĩa INSPPIRE, cần ít nhất 2 trong 3 tiêu chuẩn."
],
"ref": "29280782",
"quote": "The diagnosis of pediatric AP should follow the published INternational Study Group of Pediatric Pancreatitis: In Search for a CuRE definitions (by meeting at least 2 out of 3 criteria"
},
{
"kind": "next",
"text": [
"Children should be followed for early or late complications and recurrent attacks.",
"Trẻ cần được theo dõi biến chứng sớm hoặc muộn và các đợt tái phát."
],
"ref": "29280782",
"quote": "Children should be carefully followed for development of early or late complications and recurrent attacks of AP."
},
{
"kind": "next",
"text": [
"Initial tests included liver enzymes, triglycerides, calcium and abdominal ultrasound.",
"Xét nghiệm ban đầu gồm men gan, triglyceride, calci và siêu âm bụng."
],
"ref": "22357117",
"quote": "Unless the etiology was known, initial investigations included serum liver enzymes, triglycerides, calcium, and abdominal ultrasound."
},
{
"kind": "trap",
"text": [
"The state of the pancreatic duct is paramount in deciding management.",
"Tình trạng ống tụy là yếu tố quyết định trong lựa chọn điều trị."
],
"ref": "24440062",
"quote": "Therefore, assessing the status of the pancreatic duct is paramount in determining management."
},
{
"kind": "epi",
"text": [
"Grade I and II injuries were managed without surgery.",
"Tổn thương độ I và II được điều trị không phẫu thuật."
],
"ref": "15672422",
"quote": "Grade I and II injuries were successfully managed without surgery."
},
{
"kind": "cut",
"text": [
"Without secretin, MRCP missed many duct variants (sensitivity 37.5 to 50%).",
"Không có secretin, MRCP bỏ sót nhiều biến thể ống tụy (độ nhạy 37,5 đến 50%)."
],
"ref": "32023119",
"quote": "For all three reviewers, the sensitivity of MRCP images obtained before secretin administration was poor for variant pancreatic ductal anatomy (reviewer 1, 37.5%; reviewer 2, 50.0%; reviewer 3, 40.0%)."
},
{
"kind": "cut",
"text": [
"For divisum, MRCP sensitivity was 0.59 and specificity 0.99.",
"Với tụy chia đôi, MRCP có độ nhạy 0,59 và độ đặc hiệu 0,99."
],
"ref": "27734952",
"quote": "Sensitivity and specificity for MRCP were 0.59 (95% CI 0.45 to 0.71) and 0.99 (95% CI 0.96 to 1.00)"
},
{
"kind": "ddx",
"text": [
"Duodenal haematoma, choledochal cyst, duodenal duplication, perforated ulcer.",
"Tụ máu tá tràng, nang ống mật chủ, nang đôi tá tràng, loét thủng."
]
}
],
"see": []
},
{
"id": "trauma-abdomen",
"region": "trauma",
"urgent": 3,
"name": [
"Blunt abdominal trauma",
"Chấn thương bụng kín"
],
"also": "chấn thương bụng kín; FAST; vỡ lách; vỡ gan; vỡ thận; thoát thuốc chủ động; giả phình; tụ máu tá tràng; PECARN; APSA",
"fig": "splenic injury children CT",
"variants": [
{
"id": "fast",
"exam": "us-abdomen",
"name": [
"Focused ultrasound (FAST)",
"Siêu âm nhanh FAST"
],
"set": {
"fluid": [
"{No free fluid|Free fluid in {the hepatorenal space|the splenorenal space|the pelvis}, {depth} mm}. {No pericardial effusion|Pericardial effusion {d} mm}.",
"{Không có dịch tự do|Dịch tự do ở {khoang gan thận|khoang lách thận|tiểu khung}, {depth} mm}. {Không có tràn dịch màng ngoài tim|Tràn dịch màng ngoài tim {d} mm}."
],
"liver": [
"Liver, spleen and kidneys: {no lesion seen|suspected lesion at {level}}.",
"Gan, lách và thận: {chưa thấy tổn thương|nghi tổn thương tại {level}}."
]
},
"drop": [
"biliary",
"pancreas",
"spleen",
"kidneys",
"bladder",
"bowel",
"appendix",
"nodes"
],
"end": [
[
"{No free fluid|Free fluid after trauma}. A normal FAST does not exclude organ injury. {Clinical observation|Contrast-enhanced CT if the child is stable}.",
"{Không có dịch tự do|Có dịch tự do sau chấn thương}. FAST bình thường không loại trừ tổn thương tạng. Đề nghị {theo dõi lâm sàng|chụp CLVT có thuốc nếu trẻ ổn định}."
]
]
},
{
"id": "spleen",
"exam": "ct-abdomen",
"name": [
"CT: splenic injury",
"CLVT: tổn thương lách"
],
"set": {
"spleen": [
"Spleen: laceration {depth} mm deep{| reaching the hilum}, subcapsular haematoma {thick} mm. {No active bleeding|Active bleeding}. Pancreas normal.",
"Lách: đường vỡ sâu {depth} mm{| đến rốn lách}, tụ máu dưới bao dày {thick} mm. {Không có|Có} thoát thuốc chủ động. Tụy bình thường."
],
"fluid": [
"Free fluid {around the spleen|in the pelvis}, {depth2} mm. No free air.",
"Dịch tự do {quanh lách|ở tiểu khung}, {depth2} mm. Không có khí tự do."
]
},
"drop": [],
"end": [
[
"Splenic injury, AAST grade {…|I|II|III|IV|V}, {without|with} active bleeding. Surgical consultation advised.",
"Tổn thương lách độ {…|I|II|III|IV|V} theo AAST, {không|có} chảy máu chủ động. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "liver",
"exam": "ct-abdomen",
"name": [
"CT: liver injury",
"CLVT: tổn thương gan"
],
"set": {
"liver": [
"Liver: laceration {depth} mm deep in segment {seg}{| reaching a hepatic vein}. {No active bleeding|Active bleeding}. Gallbladder normal.",
"Gan: đường vỡ sâu {depth} mm ở phân thùy {seg}{| đến tĩnh mạch gan}. {Không có|Có} thoát thuốc chủ động. Túi mật bình thường."
],
"fluid": [
"Free fluid {around the liver|in the pelvis}, {depth2} mm. No free air.",
"Dịch tự do {quanh gan|ở tiểu khung}, {depth2} mm. Không có khí tự do."
]
},
"drop": [],
"end": [
[
"Liver injury, AAST grade {…|I|II|III|IV|V}, {without|with} active bleeding. Surgical consultation advised.",
"Tổn thương gan độ {…|I|II|III|IV|V} theo AAST, {không|có} chảy máu chủ động. Đề nghị hội chẩn ngoại khoa."
]
]
},
{
"id": "kidney",
"exam": "ct-abdomen",
"name": [
"CT: renal injury",
"CLVT: tổn thương thận"
],
"set": {
"kidneys": [
"{side} kidney: {contusion|laceration {depth} mm|laceration reaching the collecting system}, perirenal haematoma {thick} mm, {no urine leak|urine leak on the late phase}. The {opp} kidney is normal. Adrenal glands normal.",
"Thận {side}: {đụng dập|đường vỡ {depth} mm|đường vỡ thông hệ thống bài tiết}, tụ máu quanh thận dày {thick} mm, {không có|có} thoát nước tiểu ở thì muộn. Thận {opp} bình thường. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"{side} renal injury, AAST grade {…|I|II|III|IV|V}. Urological consultation advised.",
"Tổn thương thận {side} độ {…|I|II|III|IV|V} theo AAST. Đề nghị hội chẩn ngoại tiết niệu."
]
]
},
{
"id": "negative",
"exam": "ct-abdomen",
"name": [
"CT: no injury",
"CLVT: không có tổn thương"
],
"set": {
"liver": [
"Liver, spleen, pancreas and kidneys: no laceration or haematoma. Gallbladder and bile ducts normal.",
"Gan, lách, tụy và thận: không có đường vỡ hay tụ máu. Túi mật và đường mật bình thường."
],
"fluid": [
"{No free fluid|A trace of free fluid in the pelvis only}. No free air.",
"{Không có dịch tự do|Chỉ có rất ít dịch tự do ở tiểu khung}. Không có khí tự do."
],
"bones": [
"Lumbar spine and pelvis: no fracture. Lung bases clear.",
"Cột sống thắt lưng và khung chậu: không gãy xương. Đáy phổi bình thường."
]
},
"drop": [],
"end": [
[
"No intra-abdominal injury on CT{| apart from a trace of pelvic fluid}.",
"Không có tổn thương trong ổ bụng trên CLVT{|, ngoại trừ rất ít dịch tiểu khung}."
]
]
},
{
"id": "pseudoaneurysm",
"exam": "ct-abdomen",
"name": [
"Active bleeding or pseudoaneurysm",
"Chảy máu chủ động hoặc giả phình"
],
"set": {
"technique": [
"Arterial and portal venous phases after intravenous contrast.",
"Thì động mạch và thì tĩnh mạch cửa sau tiêm thuốc."
],
"spleen": [
"{Spleen|Liver}: contrast blush {d} mm {growing on the portal phase (active bleeding)|unchanged on the portal phase (pseudoaneurysm)} within a laceration {depth} mm. Pancreas normal.",
"{Lách|Gan}: ổ thoát thuốc {d} mm {lan rộng ở thì tĩnh mạch cửa (chảy máu chủ động)|không đổi ở thì tĩnh mạch cửa (giả phình)} trong đường vỡ sâu {depth} mm. Tụy bình thường."
],
"fluid": [
"Haemoperitoneum {depth2} mm. No free air.",
"Máu trong ổ bụng {depth2} mm. Không có khí tự do."
]
},
"drop": [],
"end": [
[
"{Splenic|Liver} injury with {active bleeding|a pseudoaneurysm}. Embolisation only if bleeding continues; surgeon aware.",
"Tổn thương {lách|gan} có {chảy máu chủ động|giả phình}. Nút mạch chỉ khi còn chảy máu; đã báo phẫu thuật viên."
]
]
},
{
"id": "duodenum",
"exam": "ct-abdomen",
"name": [
"Duodenal haematoma or perforation",
"Tụ máu hoặc thủng tá tràng"
],
"set": {
"bowel": [
"Duodenal wall haematoma {thick} mm narrowing the lumen; {no extraluminal air|small bubbles of extraluminal air next to the duodenum}. Appendix normal.",
"Tụ máu thành tá tràng dày {thick} mm làm hẹp lòng; {không có khí ngoài lòng ruột|có bọt khí nhỏ ngoài lòng ruột cạnh tá tràng}. Ruột thừa bình thường."
],
"spleen": [
"Pancreas {normal|with contusion}. Spleen normal.",
"Tụy {bình thường|có đụng dập}. Lách bình thường."
]
},
"drop": [],
"end": [
[
"{Duodenal haematoma, usually managed without surgery|Extraluminal air next to the duodenum, suspicious of perforation: urgent surgical review}.",
"{Tụ máu tá tràng, thường điều trị không mổ|Khí ngoài lòng ruột cạnh tá tràng, nghi thủng: hội chẩn ngoại khẩn}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Bicycle handlebar, fall or road accident. Ask how it happened: a story that does not fit raises the question of abuse.",
"Tay lái xe đạp, ngã hoặc tai nạn giao thông. Hỏi kỹ cơ chế: lời kể không phù hợp phải nghĩ đến bạo hành."
]
},
{
"kind": "trap",
"text": [
"Free fluid without a solid organ injury suggests a bowel or mesenteric lesion.",
"Dịch tự do mà không có tổn thương tạng đặc gợi ý tổn thương ruột hoặc mạc treo."
]
},
{
"kind": "trap",
"text": [
"In children the pooled sensitivity of point-of-care ultrasound was 0.63.",
"Ở trẻ em, độ nhạy gộp của siêu âm tại giường là 0,63."
],
"ref": "30548249",
"quote": "In children, pooled sensitivity of POCS was 0.63 (95% CI 0.46 to 0.77), as compared to 0.78 (95% CI 0.69 to 0.84) in an adult or mixed population."
},
{
"kind": "trap",
"text": [
"A negative ultrasound does not rule out injury and needs a reference test such as CT.",
"Siêu âm âm tính không loại trừ tổn thương, cần xét nghiệm tham chiếu như CLVT."
],
"ref": "30548249",
"quote": "However, with regard to abdominal trauma, a negative POCS exam does not rule out injuries and must be verified by a reference test such as CT."
},
{
"kind": "next",
"text": [
"The PECARN abdominal and head rules were validated with high accuracy.",
"Quy tắc PECARN cho bụng và đầu đã được xác thực với độ chính xác cao."
],
"ref": "38609287",
"quote": "The PECARN intra-abdominal injury and traumatic brain injury rules were validated with a high degree of accuracy."
},
{
"kind": "next",
"text": [
"Embolisation or surgery is kept for children who keep bleeding after resuscitation.",
"Nút mạch hoặc phẫu thuật chỉ dành cho trẻ còn chảy máu sau hồi sức."
],
"ref": "37117078",
"quote": "Angioembolization and operative exploration is limited to those patients with clinical signs of continued bleeding after resuscitation."
},
{
"kind": "next",
"text": [
"Discharge depends on the clinical state, not the injury grade.",
"Cho xuất viện dựa trên tình trạng lâm sàng, không dựa vào phân độ tổn thương."
],
"ref": "37117078",
"quote": "Discharge is based on clinical condition and not grade of injury."
},
{
"kind": "trap",
"text": [
"Prophylactic embolisation for a blush in a stable child is not indicated.",
"Không chỉ định nút mạch dự phòng khi có thoát thuốc ở trẻ ổn định."
],
"ref": "30773395",
"quote": "Prophylactic embolization of SOI in stable patients with image-confirmed arterial extravasation is not indicated and should be reserved for patients with evidence of ongoing bleeding."
},
{
"kind": "next",
"text": [
"Routine follow-up imaging is not needed for asymptomatic, low-grade injuries.",
"Không cần chụp theo dõi thường quy với tổn thương độ thấp không triệu chứng."
],
"ref": "30773395",
"quote": "Routine follow-up imaging for asymptomatic, uncomplicated, low-grade injured children with abdominal blunt trauma is not warranted."
},
{
"kind": "cut",
"text": [
"Active extravasation on the first CT independently predicted pseudoaneurysm; injury grade did not.",
"Thoát thuốc chủ động trên CLVT đầu tiên là yếu tố dự báo độc lập giả phình; phân độ tổn thương thì không."
],
"ref": "31350043",
"quote": "Active CE on initial CT scan was an independent predictor of PSA formation."
},
{
"kind": "cut",
"text": [
"Extraluminal air strongly suggested duodenal perforation.",
"Khí ngoài lòng ruột gợi ý mạnh thủng tá tràng."
],
"ref": "12707524",
"quote": "Although extravasation of oral contrast was not beneficial, the presence of extraluminal air was highly suggestive of perforation."
},
{
"kind": "ddx",
"text": [
"Bowel or mesenteric injury (free fluid without solid organ injury, lap-belt bruise), pancreatic injury, which shows late.",
"Tổn thương ruột hoặc mạc treo (dịch tự do không kèm tổn thương tạng đặc, vết bầm dây đai), tổn thương tụy thường biểu hiện muộn."
]
}
],
"see": [
"15185236"
]
},
{
"id": "portal-hypertension",
"region": "liver",
"urgent": 2,
"name": [
"Portal hypertension",
"Tăng áp lực tĩnh mạch cửa"
],
"also": "tăng áp lực tĩnh mạch cửa; tắc tĩnh mạch cửa ngoài gan; chuyển dạng hang; nối Meso-Rex; độ cứng lách; luồng thông cửa chủ bẩm sinh; Abernethy",
"fig": "portal vein cavernous transformation children",
"variants": [
{
"id": "cavernoma",
"exam": "us-liver-doppler",
"name": [
"Extrahepatic portal vein obstruction (cavernoma)",
"Tắc tĩnh mạch cửa ngoài gan (chuyển dạng hang)"
],
"set": {
"portal": [
"Main portal vein not seen; replaced by a network of small tortuous veins at the liver hilum with hepatopetal flow (cavernous transformation). {Umbilical portion of the left portal vein patent, {pv} mm|Left portal vein not seen}.",
"Không thấy tĩnh mạch cửa chính; thay bằng mạng lưới tĩnh mạch nhỏ ngoằn ngoèo ở rốn gan, dòng chảy hướng gan (chuyển dạng hang). {Đoạn rốn tĩnh mạch cửa trái thông, {pv} mm|Không thấy tĩnh mạch cửa trái}."
],
"liver": [
"Liver of normal size and echotexture.",
"Gan kích thước và cấu trúc âm bình thường."
],
"spleen": [
"Spleen enlarged, length {len} mm; {splenorenal and gastric collaterals|no collateral seen}.",
"Lách to, dài {len} mm; {có tuần hoàn bàng hệ lách thận và quanh dạ dày|chưa thấy tuần hoàn bàng hệ}."
]
},
"drop": [],
"end": [
[
"Extrahepatic portal vein obstruction with cavernous transformation and splenomegaly{; the left portal vein is patent, so a Meso-Rex bypass may be possible|; the left portal vein is not seen}.",
"Tắc tĩnh mạch cửa ngoài gan, chuyển dạng hang và lách to{; tĩnh mạch cửa trái thông, có thể làm nối Meso-Rex|; không thấy tĩnh mạch cửa trái}."
]
]
},
{
"id": "intrahepatic",
"exam": "us-liver-doppler",
"name": [
"Chronic liver disease",
"Bệnh gan mạn"
],
"set": {
"liver": [
"Liver {small|enlarged} with an irregular surface and coarse nodular echotexture.",
"Gan {nhỏ|to}, bờ không đều, cấu trúc âm thô dạng nốt."
],
"portal": [
"Main portal vein {pv} mm, {slow hepatopetal flow, {pvv} cm/s|hepatofugal flow|to-and-fro flow}.",
"Tĩnh mạch cửa chính {pv} mm, {dòng chảy hướng gan chậm, {pvv} cm/s|dòng chảy rời gan|dòng chảy hai chiều}."
],
"spleen": [
"Spleen enlarged, length {len} mm; {recanalised umbilical vein|splenorenal collaterals}.",
"Lách to, dài {len} mm; {tĩnh mạch rốn tái thông|tuần hoàn bàng hệ lách thận}."
],
"fluid": [
"{Ascites|No ascites}.",
"{Có dịch ổ bụng|Không có dịch ổ bụng}."
]
},
"drop": [],
"end": [
[
"Chronic liver disease with portal hypertension{|, hepatofugal portal flow}.",
"Bệnh gan mạn có tăng áp lực tĩnh mạch cửa{|, dòng chảy tĩnh mạch cửa rời gan}."
]
]
},
{
"id": "rex",
"exam": "us-liver-doppler",
"name": [
"After Meso-Rex bypass",
"Sau nối Meso-Rex"
],
"set": {
"portal": [
"Bypass from the superior mesenteric vein to the left portal vein {patent, velocity {pvv} cm/s|narrowed at the {proximal|distal} anastomosis, velocity {pvv} cm/s|not seen, no flow}; intrahepatic portal veins {filled|not filled}.",
"Cầu nối từ tĩnh mạch mạc treo tràng trên đến tĩnh mạch cửa trái {thông, vận tốc {pvv} cm/s|hẹp ở miệng nối {gần|xa}, vận tốc {pvv} cm/s|không thấy, không có dòng chảy}; tĩnh mạch cửa trong gan {đầy|không đầy}."
],
"spleen": [
"Spleen length {len} mm, {smaller than|similar to} before surgery.",
"Lách dài {len} mm, {nhỏ hơn|tương tự} trước mổ."
]
},
"drop": [],
"end": [
[
"{Patent Meso-Rex bypass|Narrowing of the Meso-Rex bypass|Occluded Meso-Rex bypass}.",
"{Cầu nối Meso-Rex thông|Hẹp cầu nối Meso-Rex|Tắc cầu nối Meso-Rex}."
]
]
},
{
"id": "shunt",
"exam": "us-liver-doppler",
"name": [
"Congenital portosystemic shunt",
"Luồng thông cửa chủ bẩm sinh"
],
"set": {
"portal": [
"{Intrahepatic shunt from the portal vein to a hepatic vein|Extrahepatic shunt draining into the inferior vena cava}; intrahepatic portal veins {small|absent}. Pulsatile portal flow.",
"{Luồng thông trong gan từ tĩnh mạch cửa vào tĩnh mạch gan|Luồng thông ngoài gan đổ vào tĩnh mạch chủ dưới}; tĩnh mạch cửa trong gan {nhỏ|không có}. Dòng chảy tĩnh mạch cửa dạng mạch đập."
],
"liver": [
"{Nodules {size} mm|No focal lesion}.",
"{Có nốt {size} mm|Không có tổn thương khu trú}."
]
},
"drop": [],
"end": [
[
"Congenital portosystemic shunt{, with liver nodules|, no liver nodule}. Check ammonia; echocardiography for pulmonary hypertension.",
"Luồng thông cửa chủ bẩm sinh{, kèm nốt gan|, không có nốt gan}. Đề nghị kiểm tra amoniac; siêu âm tim tìm tăng áp phổi."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Splenomegaly, low platelets, or bleeding from varices, often in a well child with a history of umbilical vein catheter or neonatal sepsis.",
"Lách to, giảm tiểu cầu, hoặc xuất huyết do giãn tĩnh mạch, thường ở trẻ khỏe mạnh có tiền sử đặt catheter tĩnh mạch rốn hoặc nhiễm trùng sơ sinh."
]
},
{
"kind": "epi",
"text": [
"Extrahepatic portal vein obstruction is a major cause of non-cirrhotic portal hypertension in children.",
"Tắc tĩnh mạch cửa ngoài gan là nguyên nhân chính của tăng áp lực tĩnh mạch cửa không xơ gan ở trẻ em."
],
"ref": "34714410",
"quote": "Extrahepatic portal vein obstruction (EHPVO) is a major cause of non-cirrhotic portal hypertension in children."
},
{
"kind": "next",
"text": [
"Children with portal vein obstruction should be offered a Meso-Rex bypass where surgical expertise exists.",
"Trẻ tắc tĩnh mạch cửa nên được đề nghị nối Meso-Rex nếu có kinh nghiệm phẫu thuật."
],
"ref": "26358549",
"quote": "children with extrahepatic portal vein obstruction should be offered MRB for primary and secondary prophylaxis of variceal bleeding and other complications, if appropriate surgical expertise is available"
},
{
"kind": "next",
"text": [
"Doppler of the liver vessels helps separate extrahepatic portal hypertension from liver disease.",
"Doppler mạch máu gan giúp phân biệt tăng áp lực tĩnh mạch cửa ngoài gan với bệnh gan."
],
"ref": "33197971",
"quote": "Doppler ultrasound of hepatic vasculature is useful when assessing splenomegaly to differentiate extra-hepatic portal hypertension from inherent liver disease."
},
{
"kind": "cut",
"text": [
"Spleen stiffness best predicted varices, cut-off 38.0 kPa in all children.",
"Độ cứng lách dự báo giãn tĩnh mạch tốt nhất, ngưỡng 38,0 kPa ở mọi trẻ."
],
"ref": "30234702",
"quote": "In all children SSM was the best predictor of CSV+ve, with an optimal cut-off value of 38.0 kPa"
},
{
"kind": "cut",
"text": [
"No variceal bleeding occurred with spleen stiffness under 60 kPa.",
"Không có xuất huyết do giãn tĩnh mạch khi độ cứng lách dưới 60 kPa."
],
"ref": "24732027",
"quote": "Variceal hemorrhage did not occur in patients with SSM results <60 kPa."
},
{
"kind": "trap",
"text": [
"Liver stiffness did not reflect whether varices were present.",
"Độ cứng gan không phản ánh có hay không giãn tĩnh mạch."
],
"ref": "24732027",
"quote": "Liver stiffness measurements and Fibrotest did not reflect the presence or degree of esophageal varices."
},
{
"kind": "cut",
"text": [
"Portosystemic shunts show a pulsatile triphasic pattern in the portal system.",
"Luồng thông cửa chủ có phổ ba pha dạng mạch đập trong hệ tĩnh mạch cửa."
],
"ref": "15143226",
"quote": "A pulsatile triphasic spectral pattern is seen in the portomesenteric venous system in children with portosystemic shunting, and macroscopic connections between the portal system and the hepatic veins are evident."
},
{
"kind": "ddx",
"text": [
"Splenomegaly from haemolysis, storage disease or leukaemia (portal flow normal); Budd-Chiari syndrome (hepatic veins not seen).",
"Lách to do tan máu, bệnh tích lũy hoặc bạch cầu cấp (dòng tĩnh mạch cửa bình thường); hội chứng Budd-Chiari (không thấy tĩnh mạch gan)."
]
}
],
"see": []
},
{
"id": "fatty-liver",
"region": "liver",
"urgent": 1,
"name": [
"Fatty liver (MASLD)",
"Gan nhiễm mỡ (MASLD)"
],
"also": "gan nhiễm mỡ; bệnh gan nhiễm mỡ liên quan rối loạn chuyển hóa; MASLD; NAFLD; PDFF; đàn hồi gan; MRE",
"fig": "fatty liver children MRI PDFF",
"variants": [
{
"id": "us",
"exam": "us-abdomen",
"name": [
"Ultrasound",
"Siêu âm"
],
"set": {
"liver": [
"Liver {enlarged|of normal size}, {diffusely echogenic compared with the kidney|mildly echogenic}, {poor|preserved} visibility of the portal vein walls and diaphragm{; focal fat sparing near the gallbladder|}.",
"Gan {to|kích thước bình thường}, {tăng âm lan tỏa so với thận|tăng âm nhẹ}, thành tĩnh mạch cửa và cơ hoành {khó thấy|thấy rõ}{; có vùng không nhiễm mỡ cạnh túi mật|}."
]
},
"drop": [],
"end": [
[
"Echogenic liver, in keeping with fat in this setting. Ultrasound cannot grade it reliably; liver tests and MRI fat fraction if needed.",
"Gan tăng âm, trong bối cảnh này phù hợp nhiễm mỡ. Siêu âm không phân độ tin cậy được; đề nghị men gan và đo tỉ lệ mỡ bằng cộng hưởng từ nếu cần."
]
]
},
{
"id": "pdff",
"exam": "mr-abdomen",
"name": [
"MRI fat fraction and elastography",
"Tỉ lệ mỡ và đàn hồi trên cộng hưởng từ"
],
"set": {
"technique": [
"Chemical-shift-encoded proton density fat fraction{ and MR elastography|, without elastography}, no contrast.",
"Đo tỉ lệ mỡ mật độ proton bằng chuỗi mã hóa dịch chuyển hóa học{ và đàn hồi cộng hưởng từ|, không đo đàn hồi}, không tiêm thuốc."
],
"liver": [
"Mean liver fat fraction {pdff}% ({over 5%, steatosis|under 5%, normal}); liver stiffness {kpa} kPa ({raised|normal}).",
"Tỉ lệ mỡ gan trung bình {pdff}% ({trên 5%, có nhiễm mỡ|dưới 5%, bình thường}); độ cứng gan {kpa} kPa ({tăng|bình thường})."
]
},
"drop": [],
"end": [
[
"{Liver steatosis, fat fraction {pdff}%|No significant liver fat}{; raised stiffness, fibrosis possible|; normal stiffness}.",
"{Gan nhiễm mỡ, tỉ lệ mỡ {pdff}%|Không nhiễm mỡ gan đáng kể}{; độ cứng tăng, có thể xơ hóa|; độ cứng bình thường}."
]
]
},
{
"id": "elastography",
"exam": "us-liver-doppler",
"name": [
"Shear wave elastography",
"Siêu âm đàn hồi sóng biến dạng"
],
"set": {
"liver": [
"Liver stiffness median {kpa} kPa from {n} valid measurements (IQR/median {ratio}); child fasting and calm.",
"Độ cứng gan trung vị {kpa} kPa từ {n} lần đo hợp lệ (IQR/trung vị {ratio}); trẻ nhịn ăn và nằm yên."
]
},
"drop": [],
"end": [
[
"Liver stiffness {kpa} kPa, {within the normal range|raised, fibrosis possible}. Interpret with obesity, inflammation and fasting state in mind.",
"Độ cứng gan {kpa} kPa, {trong giới hạn bình thường|tăng, có thể xơ hóa}. Cần đánh giá cùng tình trạng béo phì, viêm và nhịn ăn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An overweight child with raised ALT, or an echogenic liver found by chance.",
"Trẻ thừa cân có ALT tăng, hoặc gan tăng âm phát hiện tình cờ."
]
},
{
"kind": "epi",
"text": [
"It has become the most common liver disease in children.",
"Đây đã trở thành bệnh gan thường gặp nhất ở trẻ em."
],
"ref": "28107283",
"quote": "It has rapidly evolved into the most common liver disease seen in the pediatric population"
},
{
"kind": "trap",
"text": [
"Evidence does not support ultrasound to diagnose or grade fatty liver in children.",
"Bằng chứng không ủng hộ dùng siêu âm để chẩn đoán hay phân độ gan nhiễm mỡ ở trẻ em."
],
"ref": "24090729",
"quote": "Available evidence does not support the use of ultrasonography for the diagnosis or grading of fatty liver in children."
},
{
"kind": "cut",
"text": [
"Ultrasound had a positive predictive value of only 47 to 62%.",
"Siêu âm có giá trị dự báo dương chỉ 47 đến 62%."
],
"ref": "24090729",
"quote": "Ultrasonography was used in the diagnosis of fatty liver with positive predictive values of 47% to 62%."
},
{
"kind": "cut",
"text": [
"At 90% specificity, PDFF cut-offs were 17.5% for grade 2 to 3 and 23.3% for grade 3.",
"Ở độ đặc hiệu 90%, ngưỡng PDFF là 17,5% cho độ 2 đến 3 và 23,3% cho độ 3."
],
"ref": "29028128",
"quote": "PDFF cutoffs at 90% specificity were 17.5% for grades 2-3 steatosis and 23.3% for grade 3 steatosis."
},
{
"kind": "trap",
"text": [
"No single PDFF threshold was diagnostic for an individual child.",
"Không có ngưỡng PDFF đơn lẻ nào đủ để chẩn đoán cho từng trẻ."
],
"ref": "25529941",
"quote": "No single threshold had sufficient sensitivity and specificity to be considered diagnostic for an individual child."
},
{
"kind": "next",
"text": [
"2D MR elastography can estimate liver stiffness in children with NAFLD.",
"Đàn hồi cộng hưởng từ 2D có thể ước tính độ cứng gan ở trẻ NAFLD."
],
"ref": "28493388",
"quote": "2D MRE can estimate hepatic stiffness in children with NAFLD."
},
{
"kind": "trap",
"text": [
"Obesity, severe inflammation, not fasting and congestion can affect elastography.",
"Béo phì, viêm nặng, không nhịn ăn và sung huyết gan có thể ảnh hưởng kết quả đàn hồi."
],
"ref": "34016882",
"quote": "Confounding factors, however, may affect elastography measurements, such as obesity, severe inflammation, nonfasting state, and hepatic congestion, and should be considered whenever interpreting these measurements."
},
{
"kind": "ddx",
"text": [
"Wilson disease, glycogen storage disease, drug effect, malnutrition, viral hepatitis, cystic fibrosis.",
"Bệnh Wilson, bệnh tích lũy glycogen, do thuốc, suy dinh dưỡng, viêm gan virus, xơ nang."
]
}
],
"see": []
},
{
"id": "liver-transplant",
"region": "liver",
"urgent": 3,
"name": [
"Liver transplant: Doppler follow-up",
"Ghép gan: theo dõi bằng Doppler"
],
"also": "ghép gan; huyết khối động mạch gan; hẹp tĩnh mạch cửa; tắc nghẽn dòng ra tĩnh mạch gan; chỉ số trở kháng; ghép gan người cho sống",
"fig": "pediatric liver transplant doppler",
"variants": [
{
"id": "normal",
"exam": "us-liver-doppler",
"name": [
"Normal graft",
"Gan ghép bình thường"
],
"set": {
"liver": [
"{Left lateral segment|Whole} graft, homogeneous. Bile ducts not dilated. {No collection|Small perihepatic collection {size} mm}.",
"Gan ghép {phân thùy bên trái|toàn bộ}, đồng nhất. Đường mật không giãn. {Không có ổ tụ dịch|Ổ tụ dịch nhỏ quanh gan {size} mm}."
],
"artery": [
"Hepatic artery: sharp upstroke, resistive index {ri} (0.6 to 0.8).",
"Động mạch gan: dốc lên nhanh, chỉ số trở kháng {ri} (0,6 đến 0,8)."
],
"portal": [
"Portal vein anastomosis patent, velocity {pvv} cm/s, hepatopetal.",
"Miệng nối tĩnh mạch cửa thông, vận tốc {pvv} cm/s, hướng gan."
]
},
"drop": [],
"end": [
[
"Normal Doppler of the liver graft.",
"Doppler gan ghép bình thường."
]
]
},
{
"id": "hat",
"exam": "us-liver-doppler",
"name": [
"Hepatic artery thrombosis or stenosis",
"Huyết khối hoặc hẹp động mạch gan"
],
"set": {
"artery": [
"{No arterial signal in the liver hilum or graft|Intrahepatic arterial waveform with slow upstroke (tardus parvus), resistive index {ri}}.",
"{Không có tín hiệu động mạch ở rốn gan và gan ghép|Phổ động mạch trong gan dốc lên chậm (tardus parvus), chỉ số trở kháng {ri}}."
],
"liver": [
"{Hypoechoic wedge-shaped areas in the graft|Graft homogeneous}; bile ducts {dilated|not dilated}.",
"{Vùng giảm âm hình chêm trong gan ghép|Gan ghép đồng nhất}; đường mật {giãn|không giãn}."
]
},
"drop": [],
"end": [
[
"{No hepatic artery flow: hepatic artery thrombosis likely. Urgent CT angiography and call the transplant team|Tardus parvus waveform suggesting hepatic artery stenosis; CT angiography advised}.",
"{Không có dòng chảy động mạch gan: nghĩ nhiều huyết khối động mạch gan. Chụp CLVT mạch máu khẩn và báo ngay nhóm ghép|Phổ tardus parvus gợi ý hẹp động mạch gan; đề nghị chụp CLVT mạch máu}."
]
]
},
{
"id": "portal-stenosis",
"exam": "us-liver-doppler",
"name": [
"Portal vein stenosis or thrombosis",
"Hẹp hoặc huyết khối tĩnh mạch cửa"
],
"set": {
"portal": [
"{Narrowing at the portal anastomosis with velocity {pvv} cm/s and post-stenotic dilatation; umbilical portion {pv} mm|Echogenic thrombus filling the portal vein, no flow}.",
"{Hẹp miệng nối tĩnh mạch cửa, vận tốc {pvv} cm/s, giãn sau hẹp; đoạn rốn {pv} mm|Huyết khối tăng âm lấp đầy tĩnh mạch cửa, không có dòng chảy}."
],
"spleen": [
"Spleen length {len} mm, {enlarged|normal}. {Ascites|No ascites}.",
"Lách dài {len} mm, {to|bình thường}. {Có dịch ổ bụng|Không có dịch ổ bụng}."
]
},
"drop": [],
"end": [
[
"{Portal vein anastomotic stenosis likely (velocity over 180 cm/s); venography or intervention to discuss|Portal vein thrombosis}. Transplant team informed.",
"{Nghĩ nhiều hẹp miệng nối tĩnh mạch cửa (vận tốc trên 180 cm/s); bàn chụp tĩnh mạch hoặc can thiệp|Huyết khối tĩnh mạch cửa}. Đã báo nhóm ghép."
]
]
},
{
"id": "outflow",
"exam": "us-liver-doppler",
"name": [
"Hepatic venous outflow obstruction",
"Tắc nghẽn dòng ra tĩnh mạch gan"
],
"set": {
"veins": [
"Hepatic vein waveform {monophasic|biphasic}, {narrowing at the hepatic vein anastomosis|no narrowing seen}.",
"Phổ tĩnh mạch gan {một pha|hai pha}, {hẹp ở miệng nối tĩnh mạch gan|chưa thấy chỗ hẹp}."
],
"liver": [
"Graft {enlarged|normal size}. {Ascites|No ascites}.",
"Gan ghép {to|kích thước bình thường}. {Có dịch ổ bụng|Không có dịch ổ bụng}."
]
},
"drop": [],
"end": [
[
"{Monophasic hepatic vein waveform, suspicious of outflow stenosis; venography advised|Loss of the triphasic waveform; follow-up Doppler}.",
"{Phổ tĩnh mạch gan một pha, nghi hẹp dòng ra; đề nghị chụp tĩnh mạch|Mất phổ ba pha; theo dõi Doppler}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Routine Doppler in the first weeks after transplant, or rising liver enzymes, fever, bile leak or ascites at any time.",
"Doppler thường quy trong những tuần đầu sau ghép, hoặc khi men gan tăng, sốt, rò mật hay có dịch ổ bụng bất kỳ lúc nào."
]
},
{
"kind": "cut",
"text": [
"A hepatic artery resistive index under 0.6 best predicted early thrombosis.",
"Chỉ số trở kháng động mạch gan dưới 0,6 dự báo tốt nhất huyết khối sớm."
],
"ref": "22324884",
"quote": "A HARI of <0.6 was shown to be the most sensitive and specific single parameter for predicting eHAT."
},
{
"kind": "epi",
"text": [
"6.75% of children developed hepatic artery thrombosis.",
"6,75% trẻ bị huyết khối động mạch gan."
],
"ref": "36832468",
"quote": "A total of 27 patients (6.75%) developed HAT."
},
{
"kind": "trap",
"text": [
"Biliary stenosis and retransplantation were much more common after hepatic artery thrombosis.",
"Hẹp đường mật và ghép lại gặp nhiều hơn rõ rệt sau huyết khối động mạch gan."
],
"ref": "36832468",
"quote": "The incidence of biliary stenosis and retransplantation was significantly higher in the HAT Group (p = 0.00002 and p < 0.0001, respectively)."
},
{
"kind": "cut",
"text": [
"A portal velocity of 180 cm/s gave 83% sensitivity and 71% specificity for stenosis.",
"Vận tốc tĩnh mạch cửa 180 cm/s cho độ nhạy 83% và độ đặc hiệu 71% với hẹp."
],
"ref": "25648978",
"quote": "A threshold velocity of 180 cm/s led to a sensitivity of 83% and a specificity of 71% in predicting significant PVS on portal venography."
},
{
"kind": "cut",
"text": [
"When the anastomosis was hidden, an umbilical portal width over 1.5 cm suggested narrowing.",
"Khi không thấy miệng nối, đoạn rốn tĩnh mạch cửa rộng trên 1,5 cm gợi ý hẹp."
],
"ref": "27320578",
"quote": "The PV anastomosis was not always visible with ultrasound; however, the optimal dilated umbilical portion of the PV indicating possible PV anastomosis narrowing threshold was umbilical portal width >1.5 cm."
},
{
"kind": "cut",
"text": [
"A monophasic hepatic vein waveform always matched over 50% stenosis at venography.",
"Phổ tĩnh mạch gan một pha luôn tương ứng hẹp trên 50% khi chụp tĩnh mạch."
],
"ref": "30338622",
"quote": "In all cases where there was a monophasic waveform seen on Doppler US, there was a > 50% stenosis seen on hepatic vein venogram."
},
{
"kind": "next",
"text": [
"A triphasic intrahepatic waveform has a good negative predictive value.",
"Phổ ba pha trong gan có giá trị dự báo âm tốt."
],
"ref": "30338622",
"quote": "The presence of a triphasic intrahepatic waveform provides good NPV."
},
{
"kind": "epi",
"text": [
"Portal vein thrombosis occurred in 2 to 10% after living donor and 4 to 33% after deceased donor transplant.",
"Huyết khối tĩnh mạch cửa gặp ở 2 đến 10% sau ghép người cho sống và 4 đến 33% sau ghép người cho chết não."
],
"ref": "30386468",
"quote": "We found an incidence of portal vein thrombosis (PVT) ranging from 2% to 10% in pediatric living donor liver transplantation (LDLT) and from 4% to 33% in pediatric deceased donor liver transplantation (DDLT)."
},
{
"kind": "ddx",
"text": [
"Early high arterial resistance from graft oedema (usually settles in days); rejection; biliary stricture or leak.",
"Trở kháng động mạch cao sớm do phù gan ghép (thường hết sau vài ngày); thải ghép; hẹp hoặc rò đường mật."
]
}
],
"see": []
}
],
"refs": {
"28364277": {
"title": "Pediatric choledochal cysts: diagnosis and current management.",
"authors": "Soares KC, Goldstein SD, Ghaseb MA, et al.",
"journal": "Pediatr Surg Int",
"year": "2017",
"doi": "10.1007/s00383-017-4083-6"
},
"27829523": {
"title": "The presentation and management of choledochocele (type III choledochal cyst): A 40-year systematic review of the literature.",
"authors": "Lobeck IN, Dupree P, Falcone RA, et al.",
"journal": "J Pediatr Surg",
"year": "2017",
"doi": "10.1016/j.jpedsurg.2016.10.008"
},
"33387117": {
"title": "Role of ultrasound in follow-up after choledochal cyst surgery.",
"authors": "Hosokawa T, Hosokawa M, Shibuki S, et al.",
"journal": "J Med Ultrason (2001)",
"year": "2021",
"doi": "10.1007/s10396-020-01073-z"
},
"23579998": {
"title": "Biliary atresia type I cyst and choledochal cyst [corrected]: can we differentiate or not?",
"authors": "Suzuki T, Hashimoto T, Hussein MH, et al.",
"journal": "J Hepatobiliary Pancreat Sci",
"year": "2013",
"doi": "10.1007/s00534-013-0605-3"
},
"34187150": {
"title": "Differentiation of cystic biliary atresia and choledochal cysts using prenatal ultrasonography.",
"authors": "Chen L, He F, Zeng K, et al.",
"journal": "Ultrasonography",
"year": "2022",
"doi": "10.14366/usg.21028"
},
"11479866": {
"title": "The management of prenatally diagnosed choledochal cysts.",
"authors": "Mackenzie TC, Howell LJ, Flake AW, et al.",
"journal": "J Pediatr Surg",
"year": "2001",
"doi": "10.1053/jpsu.2001.25784"
},
"27010179": {
"title": "Ultrasound for the Diagnosis of Biliary Atresia: A Meta-Analysis.",
"authors": "Zhou L, Shan Q, Tian W, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2016",
"doi": "10.2214/AJR.15.15336"
},
"33201318": {
"title": "Practical approach to imaging diagnosis of biliary atresia, Part 1: prenatal ultrasound and magnetic resonance imaging, and postnatal ultrasound.",
"authors": "Napolitano M, Franchi-Abella S, Damasio MB, et al.",
"journal": "Pediatr Radiol",
"year": "2021",
"doi": "10.1007/s00247-020-04840-9"
},
"17890351": {
"title": "Hepatic arterial diameter measured with US: adjunct for US diagnosis of biliary atresia.",
"authors": "Kim WS, Cheon JE, Youn BJ, et al.",
"journal": "Radiology",
"year": "2007",
"doi": "10.1148/radiol.2452061093"
},
"23519699": {
"title": "Accuracy of hepatobiliary scintigraphy for differentiation of neonatal hepatitis from biliary atresia: systematic review and meta-analysis of the literature.",
"authors": "Kianifar HR, Tehranian S, Shojaei P, et al.",
"journal": "Pediatr Radiol",
"year": "2013",
"doi": "10.1007/s00247-013-2623-3"
},
"22303794": {
"title": "Unusual presentation of biliary atresia splenic malformation syndrome with autosomal dominant hypospadias.",
"authors": "Tumgor G, Cogulu O, Onay H, et al.",
"journal": "Genet Couns",
"year": "2011",
"doi": ""
},
"27236017": {
"title": "Risk factors, complications and outcome of cholelithiasis in children: A retrospective, single-centre review.",
"authors": "Tuna Kirsaclioglu C, Cuhaci Cakir B, Bayram G, et al.",
"journal": "J Paediatr Child Health",
"year": "2016",
"doi": "10.1111/jpc.13235"
},
"33016656": {
"title": "Cholelithiasis and associated complications in pediatric patients.",
"authors": "Cabrera Chamorro CC, Pabon Arteaga JS, Caicedo Paredes CA, et al.",
"journal": "Cir Pediatr",
"year": "2020",
"doi": ""
},
"16673364": {
"title": "Ceftriaxone-associated biliary pseudolithiasis in children.",
"authors": "Biner B, Oner N, Celtik C, et al.",
"journal": "J Clin Ultrasound",
"year": "2006",
"doi": "10.1002/jcu.20228"
},
"30487697": {
"title": "Acute acalculous cholecystitis in children.",
"authors": "Poddighe D, Sazonov V",
"journal": "World J Gastroenterol",
"year": "2018",
"doi": "10.3748/wjg.v24.i43.4870"
},
"28499592": {
"title": "Risk factors for poor outcomes of children with acute acalculous cholecystitis.",
"authors": "Lu YA, Chiu CH, Kong MS, et al.",
"journal": "Pediatr Neonatol",
"year": "2017",
"doi": "10.1016/j.pedneo.2016.12.005"
},
"22244411": {
"title": "Lessons from a liver hemangioma registry: subtype classification.",
"authors": "Kulungowski AM, Alomari AI, Chawla A, et al.",
"journal": "J Pediatr Surg",
"year": "2012",
"doi": "10.1016/j.jpedsurg.2011.10.037"
},
"25241093": {
"title": "Hepatic vascular tumors.",
"authors": "Hsi Dickie B, Fishman SJ, Azizkhan RG",
"journal": "Semin Pediatr Surg",
"year": "2014",
"doi": "10.1053/j.sempedsurg.2014.06.018"
},
"16291152": {
"title": "Mesenchymal hamartoma of the liver: a systematic review.",
"authors": "Stringer MD, Alizai NK",
"journal": "J Pediatr Surg",
"year": "2005",
"doi": "10.1016/j.jpedsurg.2005.07.052"
},
"20850623": {
"title": "Focal nodular hyperplasia in children: clinical features and current management practice.",
"authors": "Lautz T, Tantemsapya N, Dzakovic A, et al.",
"journal": "J Pediatr Surg",
"year": "2010",
"doi": "10.1016/j.jpedsurg.2009.12.027"
},
"20706820": {
"title": "Liver abscess in children: an overview.",
"authors": "Mishra K, Basu S, Roychoudhury S, et al.",
"journal": "World J Pediatr",
"year": "2010",
"doi": "10.1007/s12519-010-0220-1"
},
"29019750": {
"title": "Contrast-enhanced US Assessment of Focal Liver Lesions in Children.",
"authors": "Anupindi SA, Biko DM, Ntoulia A, et al.",
"journal": "Radiographics",
"year": "2017",
"doi": "10.1148/rg.2017170073"
},
"29427028": {
"title": "2017 PRETEXT: radiologic staging system for primary hepatic malignancies of childhood revised for the Paediatric Hepatic International Tumour Trial (PHITT).",
"authors": "Towbin AJ, Meyers RL, Woodley H, et al.",
"journal": "Pediatr Radiol",
"year": "2018",
"doi": "10.1007/s00247-018-4078-z"
},
"27884679": {
"title": "Risk-stratified staging in paediatric hepatoblastoma: a unified analysis from the Children's Hepatic tumors International Collaboration.",
"authors": "Meyers RL, Maibach R, Hiyama E, et al.",
"journal": "Lancet Oncol",
"year": "2017",
"doi": "10.1016/S1470-2045(16)30598-8"
},
"34031749": {
"title": "Outcome of staging chest CT and identification of factors associated with lung metastasis in children with hepatoblastoma.",
"authors": "Kim PH, Hwang J, Yoon HM, et al.",
"journal": "Eur Radiol",
"year": "2021",
"doi": "10.1007/s00330-021-08047-w"
},
"33852026": {
"title": "Magnetic resonance imaging of pediatric liver tumors.",
"authors": "Vasireddi AK, Leo ME, Squires JH",
"journal": "Pediatr Radiol",
"year": "2022",
"doi": "10.1007/s00247-021-05058-z"
},
"33751174": {
"title": "Imaging and clinical features of pediatric hepatocellular carcinoma.",
"authors": "Arias GA, Siddiqui I, Navarro OM, et al.",
"journal": "Pediatr Radiol",
"year": "2021",
"doi": "10.1007/s00247-021-04989-x"
},
"30254403": {
"title": "Pediatric hepatocellular carcinoma.",
"authors": "Khanna R, Verma SK",
"journal": "World J Gastroenterol",
"year": "2018",
"doi": "10.3748/wjg.v24.i35.3980"
},
"29280782": {
"title": "Management of Acute Pancreatitis in the Pediatric Population: A Clinical Report From the North American Society for Pediatric Gastroenterology, Hepatology and Nutrition Pancreas Committee.",
"authors": "Abu-El-Haija M, Kumar S, Quiros JA, et al.",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2018",
"doi": "10.1097/MPG.0000000000001715"
},
"22357117": {
"title": "Definitions of pediatric pancreatitis and survey of present clinical practices.",
"authors": "Morinville VD, Husain SZ, Bai H, et al.",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2012",
"doi": "10.1097/MPG.0b013e31824f1516"
},
"24440062": {
"title": "Operative vs nonoperative management for blunt pancreatic transection in children: multi-institutional outcomes.",
"authors": "Iqbal CW, St Peter SD, Tsao K, et al.",
"journal": "J Am Coll Surg",
"year": "2014",
"doi": "10.1016/j.jamcollsurg.2013.10.012"
},
"15672422": {
"title": "Pancreatic trauma in children.",
"authors": "Stringer MD",
"journal": "Br J Surg",
"year": "2005",
"doi": "10.1002/bjs.4876"
},
"32023119": {
"title": "Secretin Improves Visualization of Nondilated Pancreatic Ducts in Children Undergoing MRCP.",
"authors": "Li Y, Dillman JR, Anton CG, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2020",
"doi": "10.2214/AJR.19.21798"
},
"27734952": {
"title": "The Accuracies of Diagnosing Pancreas Divisum by Magnetic Resonance Cholangiopancreatography and Endoscopic Ultrasound: A Systematic Review and Meta-analysis.",
"authors": "Shen Z, Munker S, Zhou B, et al.",
"journal": "Sci Rep",
"year": "2016",
"doi": "10.1038/srep35389"
},
"37117078": {
"title": "Updated APSA Guidelines for the Management of Blunt Liver and Spleen Injuries.",
"authors": "Williams RF, Grewal H, Jamshidi R, et al.",
"journal": "J Pediatr Surg",
"year": "2023",
"doi": "10.1016/j.jpedsurg.2023.03.012"
},
"30773395": {
"title": "Non-operative management of solid organ injuries in children: An American Pediatric Surgical Association Outcomes and Evidence Based Practice Committee systematic review.",
"authors": "Gates RL, Price M, Cameron DB, et al.",
"journal": "J Pediatr Surg",
"year": "2019",
"doi": "10.1016/j.jpedsurg.2019.01.012"
},
"30548249": {
"title": "Point-of-care ultrasonography for diagnosing thoracoabdominal injuries in patients with blunt trauma.",
"authors": "Stengel D, Leisterer J, Ferrada P, et al.",
"journal": "Cochrane Database Syst Rev",
"year": "2018",
"doi": "10.1002/14651858.CD012669.pub2"
},
"31350043": {
"title": "Association between contrast extravasation on computed tomography scans and pseudoaneurysm formation in pediatric blunt splenic and hepatic injury: A multi-institutional observational study.",
"authors": "Katsura M, Fukuma S, Kuriyama A, et al.",
"journal": "J Pediatr Surg",
"year": "2020",
"doi": "10.1016/j.jpedsurg.2019.07.005"
},
"38609287": {
"title": "PECARN prediction rules for CT imaging of children presenting to the emergency department with blunt abdominal or minor head trauma: a multicentre prospective validation study.",
"authors": "Holmes JF, Yen K, Ugalde IT, et al.",
"journal": "Lancet Child Adolesc Health",
"year": "2024",
"doi": "10.1016/S2352-4642(24)00029-4"
},
"12707524": {
"title": "Blunt duodenal injuries in children.",
"authors": "Desai KM, Dorward IG, Minkes RK, et al.",
"journal": "J Trauma",
"year": "2003",
"doi": "10.1097/01.TA.0000056184.80706.9B"
},
"26358549": {
"title": "Primary prophylaxis of variceal bleeding in children and the role of MesoRex Bypass: Summary of the Baveno VI Pediatric Satellite Symposium.",
"authors": "Shneider BL, de Ville de Goyet J, Leung DH, et al.",
"journal": "Hepatology",
"year": "2016",
"doi": "10.1002/hep.28153"
},
"34714410": {
"title": "Meso-Rex bypass versus portosystemic shunt for the management of extrahepatic portal vein obstruction in children: systematic review and meta-analysis.",
"authors": "Yamoto M, Chusilp S, Alganabi M, et al.",
"journal": "Pediatr Surg Int",
"year": "2021",
"doi": "10.1007/s00383-021-04986-z"
},
"30234702": {
"title": "Transient Elastography Measurements of Spleen Stiffness as a Predictor of Clinically Significant Varices in Children.",
"authors": "Sutton H, Fitzpatrick E, Davenport M, et al.",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2018",
"doi": "10.1097/MPG.0000000000002069"
},
"24732027": {
"title": "Spleen stiffness measurement by transient elastography to diagnose portal hypertension in children.",
"authors": "Goldschmidt I, Brauch C, Poynard T, et al.",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2014",
"doi": "10.1097/MPG.0000000000000400"
},
"33197971": {
"title": "Liver disease in the older child.",
"authors": "Ee LC",
"journal": "J Paediatr Child Health",
"year": "2020",
"doi": "10.1111/jpc.14708"
},
"15143226": {
"title": "Congenital hepatic shunts.",
"authors": "Gallego C, Miralles M, Marin C, et al.",
"journal": "Radiographics",
"year": "2004",
"doi": "10.1148/rg.243035046"
},
"28107283": {
"title": "NASPGHAN Clinical Practice Guideline for the Diagnosis and Treatment of Nonalcoholic Fatty Liver Disease in Children: Recommendations from the Expert Committee on NAFLD (ECON) and the North American Society of Pediatric Gastroenterology, Hepatology and Nutrition (NASPGHAN).",
"authors": "Vos MB, Abrams SH, Barlow SE, et al.",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2017",
"doi": "10.1097/MPG.0000000000001482"
},
"24090729": {
"title": "Evidence and recommendations for imaging liver fat in children, based on systematic review.",
"authors": "Awai HI, Newton KP, Sirlin CB, et al.",
"journal": "Clin Gastroenterol Hepatol",
"year": "2014",
"doi": "10.1016/j.cgh.2013.09.050"
},
"29028128": {
"title": "Diagnostic accuracy of magnetic resonance imaging hepatic proton density fat fraction in pediatric nonalcoholic fatty liver disease.",
"authors": "Middleton MS, Van Natta ML, Heba ER, et al.",
"journal": "Hepatology",
"year": "2018",
"doi": "10.1002/hep.29596"
},
"25529941": {
"title": "Magnetic resonance imaging and liver histology as biomarkers of hepatic steatosis in children with nonalcoholic fatty liver disease.",
"authors": "Schwimmer JB, Middleton MS, Behling C, et al.",
"journal": "Hepatology",
"year": "2015",
"doi": "10.1002/hep.27666"
},
"28493388": {
"title": "Magnetic resonance elastography measured shear stiffness as a biomarker of fibrosis in pediatric nonalcoholic fatty liver disease.",
"authors": "Schwimmer JB, Behling C, Angeles JE, et al.",
"journal": "Hepatology",
"year": "2017",
"doi": "10.1002/hep.29241"
},
"34016882": {
"title": "Transient Elastography in Pediatric Liver Disease.",
"authors": "Banc-Husu AM, Bass LM",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2021",
"doi": "10.1097/MPG.0000000000003168"
},
"22324884": {
"title": "Prediction of early hepatic artery thrombosis by intraoperative color Doppler ultrasound in pediatric segmental liver transplantation.",
"authors": "Gu LH, Fang H, Li FH, et al.",
"journal": "Clin Transplant",
"year": "2012",
"doi": "10.1111/j.1399-0012.2011.01580.x"
},
"36832468": {
"title": "The Impact of Hepatic Artery Thrombosis on the Outcome of Pediatric Living Donor Liver Transplantations.",
"authors": "Stefanowicz M, Kalicinski P, Kowalewski G, et al.",
"journal": "Children (Basel)",
"year": "2023",
"doi": "10.3390/children10020340"
},
"25648978": {
"title": "Pediatric liver transplant portal vein anastomotic stenosis: correlation between ultrasound and transhepatic portal venography.",
"authors": "Hawkins CM, Shaw DW, Healey PJ, et al.",
"journal": "Liver Transpl",
"year": "2015",
"doi": "10.1002/lt.24077"
},
"27320578": {
"title": "Sonographic Evaluation of Post-transplantation Portal Vein Stenosis in Pediatric Living-donor Liver Transplant Recipients With Left-liver Grafts.",
"authors": "Hsu HW, Huang TL, Cheng YF, et al.",
"journal": "Transplant Proc",
"year": "2016",
"doi": "10.1016/j.transproceed.2015.12.061"
},
"30338622": {
"title": "Doppler ultrasound predictors of transplant hepatic venous outflow obstruction in pediatric patients.",
"authors": "Monroe EJ, Jeyakumar A, Ingraham CR, et al.",
"journal": "Pediatr Transplant",
"year": "2018",
"doi": "10.1111/petr.13310"
},
"30386468": {
"title": "Thrombosis prophylaxis in pediatric liver transplantation: A systematic review.",
"authors": "Nacoti M, Ruggeri GM, Colombo G, et al.",
"journal": "World J Hepatol",
"year": "2018",
"doi": "10.4254/wjh.v10.i10.752"
}
}
});
