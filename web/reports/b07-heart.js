// Report templates, batch 7: heart, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 7,
"prepared": "2026-12-27",
"exams": [
{
"id": "mr-heart",
"mod": "mr",
"name": [
"CARDIAC MRI",
"CỘNG HƯỞNG TỪ TIM"
],
"lines": [
[
"technique",
[
"Cine SSFP, T2-weighted, T1 and T2 mapping{| and late gadolinium enhancement}{|, with MR angiography of the aorta}.",
"Cine SSFP, T2, bản đồ T1 và T2{| và ngấm thuốc muộn gadolinium}{|, kèm chụp mạch cộng hưởng từ động mạch chủ}."
]
],
[
"ventricles",
[
"Left ventricle: end-diastolic volume {vol} ml/m2, ejection fraction {ef}%. Right ventricle: normal size and function.",
"Thất trái: thể tích cuối tâm trương {vol} ml/m2, phân suất tống máu {ef}%. Thất phải: kích thước và chức năng bình thường."
]
],
[
"myocardium",
[
"Myocardium: normal thickness, no oedema, no late enhancement.",
"Cơ tim: độ dày bình thường, không phù, không ngấm thuốc muộn."
]
],
[
"valves",
[
"Valves: no significant stenosis or regurgitation.",
"Van tim: không hẹp hay hở đáng kể."
]
],
[
"aorta",
[
"Aorta: left arch, normal calibre, no narrowing.",
"Động mạch chủ: quai trái, khẩu kính bình thường, không hẹp."
]
],
[
"pericardium",
[
"No pericardial effusion or thickening.",
"Không tràn dịch hay dày màng ngoài tim."
]
]
],
"end": [
[
"Normal cardiac MRI.",
"Cộng hưởng từ tim bình thường."
]
]
}
],
"conditions": [
{
"id": "vsd",
"region": "heart",
"urgent": 2,
"name": [
"Ventricular septal defect",
"Thông liên thất"
],
"also": "thông liên thất; VSD; thông liên thất phần màng; thông liên thất phần cơ; sa lá van động mạch chủ; tăng áp phổi",
"fig": "ventricular septal defect echocardiography",
"variants": [
{
"id": "small",
"exam": "echo",
"name": [
"Restrictive",
"Lỗ nhỏ, hạn chế"
],
"set": {
"ventricular": [
"{Perimembranous|Muscular {mid|apical|outlet}} ventricular septal defect {size} mm, left-to-right shunt, peak gradient {pg} mmHg (restrictive).",
"Thông liên thất {phần quanh màng|phần cơ {giữa|mỏm|phễu}} {size} mm, luồng thông trái sang phải, chênh áp tối đa {pg} mmHg (hạn chế)."
]
},
"drop": [],
"end": [
[
"Small restrictive {perimembranous|muscular} ventricular septal defect without volume overload. Follow-up; many close by themselves.",
"Thông liên thất {phần quanh màng|phần cơ} nhỏ, hạn chế, không quá tải thể tích. Theo dõi; nhiều lỗ tự đóng."
]
]
},
{
"id": "large",
"exam": "echo",
"name": [
"Large, haemodynamically significant",
"Lỗ lớn, ảnh hưởng huyết động"
],
"set": {
"chambers": [
"Left atrium and left ventricle dilated: LVEDD {lv} mm (Z-score {z}).",
"Nhĩ trái và thất trái giãn: đường kính cuối tâm trương thất trái {lv} mm (Z-score {z})."
],
"ventricular": [
"{Perimembranous|Inlet|Outlet} ventricular septal defect {size} mm, low-gradient {left-to-right|bidirectional} shunt, peak gradient {pg} mmHg.",
"Thông liên thất {phần quanh màng|phần buồng nhận|phần phễu} {size} mm, luồng thông {trái sang phải|hai chiều} chênh áp thấp, chênh áp tối đa {pg} mmHg."
],
"valves": [
"{Mild|No} tricuspid regurgitation; aortic valve {competent|with prolapse of the right coronary cusp into the defect}.",
"Hở van ba lá {nhẹ|không có}; van động mạch chủ {kín|sa lá vành phải vào lỗ thông}."
],
"function": [
"Ejection fraction {ef}%. Estimated right ventricular systolic pressure {size2} mmHg, {raised|near systemic}.",
"Phân suất tống máu {ef}%. Áp lực tâm thu thất phải ước tính {size2} mmHg, {tăng|gần bằng áp lực hệ thống}."
]
},
"drop": [],
"end": [
[
"Large {perimembranous|inlet|outlet} ventricular septal defect with left heart volume overload and pulmonary hypertension. Cardiology and surgical review.",
"Thông liên thất lớn {phần quanh màng|phần buồng nhận|phần phễu}, quá tải thể tích tim trái và tăng áp phổi. Hội chẩn tim mạch và phẫu thuật."
]
]
},
{
"id": "closing",
"exam": "echo",
"name": [
"Muscular defect closing on follow-up",
"Lỗ phần cơ đang đóng khi theo dõi"
],
"set": {
"ventricular": [
"Small muscular ventricular septal defect {size} mm, {smaller than|similar to} on {date}{; trace of flow only|; no flow seen today}.",
"Thông liên thất phần cơ nhỏ {size} mm, {nhỏ hơn|tương tự} so với ngày {date}{; chỉ còn vệt dòng chảy|; hôm nay không còn thấy dòng chảy}."
]
},
"drop": [],
"end": [
[
"Muscular ventricular septal defect {closing|closed}.",
"Thông liên thất phần cơ {đang đóng|đã đóng}."
]
]
},
{
"id": "cusp",
"exam": "echo",
"name": [
"Outlet defect with aortic cusp prolapse",
"Lỗ phần phễu kèm sa lá van động mạch chủ"
],
"set": {
"ventricular": [
"{Subarterial (supracristal)|Perimembranous outlet} ventricular septal defect {size} mm, partly covered by the prolapsing right coronary cusp.",
"Thông liên thất {dưới đại động mạch (trên mào)|quanh màng phần phễu} {size} mm, bị lá vành phải sa xuống che một phần."
],
"valves": [
"{Mild|Moderate|No} aortic regurgitation.",
"Hở van động mạch chủ {nhẹ|vừa|không có}."
]
},
"drop": [],
"end": [
[
"Outlet ventricular septal defect with aortic cusp prolapse and {mild|moderate|no} aortic regurgitation. Surgical referral advised.",
"Thông liên thất phần phễu kèm sa lá van động mạch chủ, hở van động mạch chủ {nhẹ|vừa|không có}. Đề nghị chuyển phẫu thuật."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A murmur found in a newborn or at a check-up; a large defect gives fast breathing, sweating with feeds and poor weight gain from 4 to 8 weeks.",
"Phát hiện âm thổi ở trẻ sơ sinh hoặc khi khám định kỳ; lỗ lớn gây thở nhanh, vã mồ hôi khi bú và chậm tăng cân từ 4 đến 8 tuần."
]
},
{
"kind": "epi",
"text": [
"Most defects found at birth close within a year, muscular ones far more often than perimembranous.",
"Phần lớn lỗ thông phát hiện lúc sinh tự đóng trong một năm, lỗ phần cơ đóng nhiều hơn hẳn lỗ quanh màng."
],
"ref": "38857582",
"quote": "Muscular VSDs showed significantly higher rate of spontaneous closure compared with perimembranous VSDs (86.9% (582/670) vs. 46.9% (25/54), p < 0.001)."
},
{
"kind": "epi",
"text": [
"In a large newborn cohort, 83.5% of defects had closed by one year.",
"Trong một nhóm lớn trẻ sơ sinh, 83,5% lỗ thông đã đóng khi được một tuổi."
],
"ref": "38857582",
"quote": "After 1 year, 83.5% (607 of 727) of all VSDs had closed spontaneously, resulting in a decrease of prevalence from 3.3% at birth to 0.5% in 1-year old children."
},
{
"kind": "cut",
"text": [
"Long-term closure: about half of perimembranous and nearly all muscular defects.",
"Đóng tự nhiên lâu dài: khoảng một nửa lỗ quanh màng và gần như toàn bộ lỗ phần cơ."
],
"ref": "31208700",
"quote": "The SC rate in those with perimembranous VSD and muscular VSD (mVSD) were 51.4% (18 of 35) and 97.2% (70 of 72), respectively."
},
{
"kind": "ddx",
"text": [
"Report size, number and site, as these guide management.",
"Ghi rõ kích thước, số lượng và vị trí, vì quyết định hướng xử trí."
],
"ref": "39618865",
"quote": "The VSDs are classified on the basis of their size, their number, and their location in the ventricular septum."
},
{
"kind": "next",
"text": [
"Surgery is advised for perimembranous, supracristal and inlet defects with problems, and for aortic cusp prolapse.",
"Phẫu thuật được khuyến cáo cho thông liên thất quanh màng, trên mào và buồng nhận có biến chứng, và khi sa lá van động mạch chủ."
],
"ref": "39618865",
"quote": "Surgical closure is advised for perimembranous, supracristal and inlet VSDs, and for deficits involving prolapsed aortic valve leaflets."
},
{
"kind": "trap",
"text": [
"A small muscular defect can be missed without colour Doppler at a low Nyquist limit; sweep the whole septum.",
"Lỗ phần cơ nhỏ dễ bỏ sót nếu không dùng Doppler màu với giới hạn Nyquist thấp; quét toàn bộ vách liên thất."
]
}
],
"see": [
"33327983"
]
},
{
"id": "asd",
"region": "heart",
"urgent": 1,
"name": [
"Atrial septal defect",
"Thông liên nhĩ"
],
"also": "thông liên nhĩ; ASD lỗ thứ phát; thông liên nhĩ thể xoang tĩnh mạch; lỗ bầu dục; bít lỗ thông bằng dụng cụ; hồi lưu tĩnh mạch phổi bất thường",
"fig": "atrial septal defect echocardiography",
"variants": [
{
"id": "secundum",
"exam": "echo",
"name": [
"Secundum defect",
"Lỗ thứ phát"
],
"set": {
"situs": [
"Situs solitus, levocardia. All four pulmonary veins drain to the left atrium.",
"Phủ tạng bình thường, tim bên trái. Bốn tĩnh mạch phổi đổ về nhĩ trái."
],
"atrial": [
"Secundum atrial septal defect {size} mm, left-to-right shunt; rims: aortic {size2} mm, {adequate|deficient} other rims.",
"Thông liên nhĩ lỗ thứ phát {size} mm, luồng thông trái sang phải; gờ: gờ động mạch chủ {size2} mm, các gờ khác {đủ|thiếu}."
],
"chambers": [
"Right atrium and right ventricle {dilated|normal in size}; {paradoxical septal motion|normal septal motion}.",
"Nhĩ phải và thất phải {giãn|kích thước bình thường}; {vách liên thất chuyển động nghịch thường|vách liên thất chuyển động bình thường}."
]
},
"drop": [],
"end": [
[
"Secundum atrial septal defect {size} mm{ with right heart volume overload|, no volume overload}. {Rims suitable for device closure|Rims may not suit a device}.",
"Thông liên nhĩ lỗ thứ phát {size} mm{, quá tải thể tích tim phải|, không quá tải thể tích}. {Gờ phù hợp bít bằng dụng cụ|Gờ có thể không phù hợp dụng cụ}."
]
]
},
{
"id": "pfo",
"exam": "echo",
"name": [
"Patent foramen ovale",
"Còn lỗ bầu dục"
],
"set": {
"atrial": [
"Patent foramen ovale {size} mm with a flap, small left-to-right shunt.",
"Còn lỗ bầu dục {size} mm có vạt, luồng thông nhỏ trái sang phải."
]
},
"drop": [],
"end": [
[
"Patent foramen ovale, a normal finding in infancy.",
"Còn lỗ bầu dục, hình ảnh bình thường ở nhũ nhi."
]
]
},
{
"id": "small-followup",
"exam": "echo",
"name": [
"Small secundum defect in infancy",
"Lỗ thứ phát nhỏ ở nhũ nhi"
],
"set": {
"atrial": [
"Secundum atrial septal defect {size} mm, left-to-right shunt.",
"Thông liên nhĩ lỗ thứ phát {size} mm, luồng thông trái sang phải."
]
},
"drop": [],
"end": [
[
"Small secundum atrial septal defect without volume overload. Repeat echocardiography in 1 to 2 years; many close by themselves.",
"Thông liên nhĩ lỗ thứ phát nhỏ, không quá tải thể tích. Siêu âm tim lại sau 1 đến 2 năm; nhiều lỗ tự đóng."
]
]
},
{
"id": "sinus-venosus",
"exam": "echo",
"name": [
"Superior sinus venosus defect",
"Thông liên nhĩ thể xoang tĩnh mạch trên"
],
"set": {
"situs": [
"Situs solitus, levocardia. {Right upper pulmonary vein draining to the superior vena cava|Pulmonary venous drainage not fully shown}.",
"Phủ tạng bình thường, tim bên trái. {Tĩnh mạch phổi trên phải đổ vào tĩnh mạch chủ trên|Chưa thấy rõ toàn bộ hồi lưu tĩnh mạch phổi}."
],
"atrial": [
"Defect {size} mm at the junction of the superior vena cava and right atrium, above the fossa ovalis; fossa ovalis intact.",
"Lỗ thông {size} mm ở chỗ nối tĩnh mạch chủ trên và nhĩ phải, phía trên hố bầu dục; hố bầu dục nguyên vẹn."
],
"chambers": [
"Right atrium and right ventricle dilated.",
"Nhĩ phải và thất phải giãn."
]
},
"drop": [],
"end": [
[
"Superior sinus venosus atrial septal defect{ with partial anomalous pulmonary venous return|; venous return to be confirmed}. Cardiac MRI or CT for the pulmonary veins.",
"Thông liên nhĩ thể xoang tĩnh mạch trên{, kèm hồi lưu tĩnh mạch phổi bất thường bán phần|; cần xác định hồi lưu tĩnh mạch}. Đề nghị cộng hưởng từ hoặc cắt lớp vi tính tim đánh giá tĩnh mạch phổi."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Often silent in childhood: a soft murmur, fixed split second sound, or right heart enlargement found by chance.",
"Thường không triệu chứng ở trẻ: âm thổi nhẹ, tiếng tim thứ hai tách đôi cố định, hoặc tình cờ thấy tim phải giãn."
]
},
{
"kind": "epi",
"text": [
"Atrial septal defect is one of the most common congenital heart diseases in children.",
"Thông liên nhĩ là một trong những bệnh tim bẩm sinh thường gặp nhất ở trẻ."
],
"ref": "31263827",
"quote": "Atrial septal defect (ASD) is one of the most common congenital heart diseases (CHDs) diagnosed in children."
},
{
"kind": "cut",
"text": [
"No defect over 10 mm closed by itself; most needed closure.",
"Không lỗ nào trên 10 mm tự đóng; phần lớn cần can thiệp."
],
"ref": "17015547",
"quote": "Of atrial septal defects with a diameter of > 10 mm at diagnosis, none closed spontaneously, whereas 77% required surgical or device closure."
},
{
"kind": "epi",
"text": [
"About half of 4 to 5 mm defects closed by themselves.",
"Khoảng một nửa lỗ 4 đến 5 mm tự đóng."
],
"ref": "17015547",
"quote": "Of atrial septal defects with a diameter of 4 to 5 mm at diagnosis, 56% showed spontaneous closure"
},
{
"kind": "next",
"text": [
"A defect that overloads the right heart should be closed in childhood.",
"Lỗ thông gây quá tải tim phải nên được đóng ở tuổi trẻ em."
],
"ref": "14728003",
"quote": "Atrial septal defects that result in right atrial and ventricular volume overload should be closed if diagnosed in children and adolescents."
},
{
"kind": "next",
"text": [
"Device closure is for secundum defects that meet anatomical and size criteria.",
"Bít bằng dụng cụ dành cho lỗ thứ phát đáp ứng tiêu chuẩn giải phẫu và kích thước."
],
"ref": "24725467",
"quote": "Transcatheter closure offers a less invasive alternative for patients with a secundum defect who fulfil anatomical and size criteria."
},
{
"kind": "ddx",
"text": [
"A superior sinus venosus defect comes with partial anomalous pulmonary venous drainage.",
"Thông liên nhĩ thể xoang tĩnh mạch trên đi kèm hồi lưu tĩnh mạch phổi bất thường bán phần."
],
"ref": "37002948",
"quote": "underwent either surgical or transcatheter correction of superior sinus venosus atrial septal defect with partial anomalous pulmonary venous drainage"
},
{
"kind": "trap",
"text": [
"Unexplained right heart dilatation with an intact fossa ovalis: look for a sinus venosus defect or anomalous pulmonary venous return from the suprasternal and subcostal views.",
"Tim phải giãn không rõ nguyên nhân mà hố bầu dục nguyên vẹn: tìm thông liên nhĩ thể xoang tĩnh mạch hoặc hồi lưu tĩnh mạch phổi bất thường từ mặt cắt trên ức và dưới sườn."
]
}
],
"see": []
},
{
"id": "pda",
"region": "heart",
"urgent": 2,
"name": [
"Patent ductus arteriosus",
"Còn ống động mạch"
],
"also": "còn ống động mạch; PDA; ống động mạch có ý nghĩa huyết động; tỉ lệ nhĩ trái/động mạch chủ; dòng chảy ngược tâm trương; trẻ sinh non",
"fig": "patent ductus arteriosus echocardiography",
"variants": [
{
"id": "preterm",
"exam": "echo",
"name": [
"Preterm baby",
"Trẻ sinh non"
],
"set": {
"arch": [
"Left aortic arch. Patent ductus arteriosus {size} mm at the pulmonary end, {left-to-right, pulsatile|left-to-right, unrestrictive|bidirectional} flow; {retrograde|antegrade} diastolic flow in the descending aorta.",
"Quai động mạch chủ trái. Còn ống động mạch {size} mm ở đầu động mạch phổi, dòng chảy {trái sang phải, dạng mạch đập|trái sang phải, không hạn chế|hai chiều}; dòng chảy tâm trương {đảo ngược|xuôi chiều} ở động mạch chủ xuống."
],
"chambers": [
"Left atrium to aortic root ratio {ratio}; left ventricle {dilated|normal}.",
"Tỉ lệ nhĩ trái/gốc động mạch chủ {ratio}; thất trái {giãn|bình thường}."
],
"function": [
"Ejection fraction {ef}%. {Reversed diastolic flow in the coeliac and middle cerebral arteries|Diastolic flow in the coeliac artery forward}.",
"Phân suất tống máu {ef}%. {Dòng chảy tâm trương đảo ngược ở động mạch thân tạng và não giữa|Dòng chảy tâm trương động mạch thân tạng xuôi chiều}."
]
},
"drop": [],
"end": [
[
"{Haemodynamically significant|Small, not significant} patent ductus arteriosus, {size} mm.",
"Còn ống động mạch {có ý nghĩa huyết động|nhỏ, không ý nghĩa huyết động}, {size} mm."
]
]
},
{
"id": "child",
"exam": "echo",
"name": [
"Older child",
"Trẻ lớn"
],
"set": {
"arch": [
"Left aortic arch. Patent ductus arteriosus {size} mm at the pulmonary end, continuous left-to-right flow, peak gradient {pg} mmHg.",
"Quai động mạch chủ trái. Còn ống động mạch {size} mm ở đầu động mạch phổi, dòng chảy liên tục trái sang phải, chênh áp tối đa {pg} mmHg."
],
"chambers": [
"Left atrium and ventricle {dilated|normal in size}: LVEDD {lv} mm (Z-score {z}).",
"Nhĩ trái và thất trái {giãn|kích thước bình thường}: đường kính cuối tâm trương thất trái {lv} mm (Z-score {z})."
]
},
"drop": [],
"end": [
[
"{Moderate|Small} patent ductus arteriosus{ with left heart volume overload|, no volume overload}. Consider transcatheter closure.",
"Còn ống động mạch {vừa|nhỏ}{, quá tải thể tích tim trái|, không quá tải thể tích}. Cân nhắc bít qua ống thông."
]
]
},
{
"id": "closing",
"exam": "echo",
"name": [
"Duct closing after treatment",
"Ống động mạch đang đóng sau điều trị"
],
"set": {
"arch": [
"Ductus arteriosus {narrowed to {size} mm, restrictive high-velocity flow|closed, no flow seen}.",
"Ống động mạch {hẹp còn {size} mm, dòng chảy vận tốc cao hạn chế|đã đóng, không còn dòng chảy}."
],
"chambers": [
"Left atrium to aortic root ratio {ratio}.",
"Tỉ lệ nhĩ trái/gốc động mạch chủ {ratio}."
]
},
"drop": [],
"end": [
[
"Ductus arteriosus {closing|closed} after treatment.",
"Ống động mạch {đang đóng|đã đóng} sau điều trị."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A preterm baby with a bounding pulse, wide pulse pressure, a murmur, worsening ventilation or feed intolerance; in older children a continuous murmur.",
"Trẻ sinh non có mạch nảy mạnh, hiệu áp rộng, âm thổi, tình trạng thở máy xấu đi hoặc không dung nạp sữa; ở trẻ lớn có âm thổi liên tục."
]
},
{
"kind": "cut",
"text": [
"Early markers of a later significant duct: diameter over 1.5 mm, high pulmonary diastolic flow and retrograde aortic diastolic flow.",
"Dấu hiệu sớm dự báo ống động mạch có ý nghĩa: đường kính trên 1,5 mm, dòng chảy tâm trương động mạch phổi cao và dòng chảy tâm trương động mạch chủ đảo ngược."
],
"ref": "25826049",
"quote": "Transductal diameter (>1.5 mm); pulmonary arterial diastolic flow (>25.6 cm/second); presence of retrograde aortic diastolic flow; ductal diameter by body weight (>1.07 mm/kg);"
},
{
"kind": "cut",
"text": [
"The left atrium to aortic root ratio marks a significant duct.",
"Tỉ lệ nhĩ trái/gốc động mạch chủ là dấu hiệu ống động mạch có ý nghĩa huyết động."
],
"ref": "39043208",
"quote": "Left atrium to aortic root ratio (LA/Ao) is an echocardiographic marker of hemodynamically significant patent ductus arteriosus (PDA)."
},
{
"kind": "next",
"text": [
"A significant duct can be found in the first 48 hours, and the left atrial volume index may reflect volume load better.",
"Ống động mạch có ý nghĩa có thể phát hiện trong 48 giờ đầu, và chỉ số thể tích nhĩ trái có thể phản ánh quá tải thể tích tốt hơn."
],
"ref": "21555809",
"quote": "The hsPDA could be detected by echocardiography even in the first 48 hours. The left atrial volume index may be a better indicator of the volume load of the heart."
},
{
"kind": "next",
"text": [
"Early or prophylactic medical closure showed no benefit over watchful waiting.",
"Đóng ống sớm hoặc dự phòng bằng thuốc không cho thấy lợi ích so với theo dõi chờ đợi."
],
"ref": "40288780",
"quote": "indicate the lack of benefits of prophylactic or early (<2 weeks of age) medical closure of PDA as compared with expectant management"
},
{
"kind": "trap",
"text": [
"Do not call a duct significant from its size alone; report shunt direction, left heart load and organ diastolic flow together.",
"Không đánh giá ý nghĩa ống động mạch chỉ dựa vào kích thước; ghi đồng thời hướng luồng thông, quá tải tim trái và dòng chảy tâm trương các cơ quan."
]
},
{
"kind": "ddx",
"text": [
"Aortopulmonary window, coronary fistula, ruptured sinus of Valsalva; right-to-left ductal flow means pulmonary hypertension or duct-dependent circulation.",
"Cửa sổ chủ - phổi, rò động mạch vành, vỡ xoang Valsalva; luồng thông qua ống từ phải sang trái gợi ý tăng áp phổi hoặc tuần hoàn phụ thuộc ống."
]
}
],
"see": []
},
{
"id": "avsd",
"region": "heart",
"urgent": 2,
"name": [
"Atrioventricular septal defect",
"Thông sàn nhĩ thất"
],
"also": "thông sàn nhĩ thất; kênh nhĩ thất chung; thông liên nhĩ lỗ nguyên phát; van nhĩ thất chung; hội chứng Down; Rastelli",
"fig": "atrioventricular septal defect",
"variants": [
{
"id": "complete",
"exam": "echo",
"name": [
"Complete",
"Thể toàn phần"
],
"set": {
"atrial": [
"Primum atrial septal defect {size} mm.",
"Thông liên nhĩ lỗ nguyên phát {size} mm."
],
"ventricular": [
"Inlet ventricular septal defect {size2} mm under a common atrioventricular valve.",
"Thông liên thất phần buồng nhận {size2} mm dưới van nhĩ thất chung."
],
"valves": [
"Common atrioventricular valve, Rastelli type {A|B|C}, {mild|moderate|severe} regurgitation; {balanced|right-dominant|left-dominant} ventricles.",
"Van nhĩ thất chung, Rastelli típ {A|B|C}, hở {nhẹ|vừa|nặng}; hai thất {cân bằng|ưu thế phải|ưu thế trái}."
],
"chambers": [
"Both ventricles dilated.",
"Hai thất giãn."
],
"function": [
"Ejection fraction {ef}%. Estimated right ventricular systolic pressure {size3} mmHg, near systemic.",
"Phân suất tống máu {ef}%. Áp lực tâm thu thất phải ước tính {size3} mmHg, gần bằng áp lực hệ thống."
]
},
"drop": [],
"end": [
[
"Complete atrioventricular septal defect, Rastelli type {A|B|C}, with {mild|moderate|severe} valve regurgitation. Surgery is usually planned at 3 to 6 months.",
"Thông sàn nhĩ thất toàn phần, Rastelli típ {A|B|C}, hở van {nhẹ|vừa|nặng}. Phẫu thuật thường được lên kế hoạch lúc 3 đến 6 tháng."
]
]
},
{
"id": "partial",
"exam": "echo",
"name": [
"Partial (primum defect)",
"Thể bán phần (lỗ nguyên phát)"
],
"set": {
"atrial": [
"Primum atrial septal defect {size} mm, left-to-right shunt.",
"Thông liên nhĩ lỗ nguyên phát {size} mm, luồng thông trái sang phải."
],
"valves": [
"Two separate atrioventricular valve orifices at the same level; cleft of the anterior mitral leaflet with {mild|moderate} regurgitation.",
"Hai lỗ van nhĩ thất riêng biệt nằm cùng mức; khe van hai lá trước kèm hở {nhẹ|vừa}."
],
"chambers": [
"Right atrium and right ventricle dilated.",
"Nhĩ phải và thất phải giãn."
]
},
"drop": [],
"end": [
[
"Partial atrioventricular septal defect (primum defect with cleft mitral valve).",
"Thông sàn nhĩ thất bán phần (lỗ nguyên phát kèm khe van hai lá)."
]
]
},
{
"id": "down-screen",
"exam": "echo",
"name": [
"Down syndrome screening, normal heart",
"Tầm soát tim ở trẻ hội chứng Down, tim bình thường"
],
"set": {
"function": [
"Ejection fraction {ef}%. Tricuspid regurgitation velocity {size} m/s; no septal flattening.",
"Phân suất tống máu {ef}%. Vận tốc hở van ba lá {size} m/s; không dẹt vách liên thất."
]
},
"drop": [],
"end": [
[
"Structurally normal heart; no sign of pulmonary hypertension.",
"Cấu trúc tim bình thường; không có dấu hiệu tăng áp phổi."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Most babies with Down syndrome; breathlessness and poor feeding in the first months, often with pulmonary hypertension.",
"Phần lớn trẻ hội chứng Down; khó thở, bú kém trong những tháng đầu, thường kèm tăng áp phổi."
]
},
{
"kind": "cut",
"text": [
"The lesion combines a primum atrial defect, a common atrioventricular valve and a deficient inlet septum.",
"Tổn thương gồm thông liên nhĩ lỗ nguyên phát, van nhĩ thất chung và thiếu vách phần buồng nhận."
],
"ref": "16722604",
"quote": "is characterised by an ostium primum atrial septal defect, a common atrioventricular valve and a variable deficiency of the ventricular septum inflow"
},
{
"kind": "cut",
"text": [
"Three Rastelli types (A, B and C) describe the bridging leaflet.",
"Ba típ Rastelli (A, B và C) mô tả lá van bắc cầu."
],
"ref": "16722604",
"quote": "3 types of CAVC have been delineated (type A, B and C, according to Rastelli's classification)"
},
{
"kind": "epi",
"text": [
"It is the most common single lesion in children with Down syndrome.",
"Đây là tổn thương đơn lẻ thường gặp nhất ở trẻ hội chứng Down."
],
"ref": "19014001",
"quote": "The most common single defect was an atrioventricular septal defect (AVSD) found in 141 patients (34.2%)"
},
{
"kind": "next",
"text": [
"All babies with Down syndrome should be screened for heart disease and pulmonary hypertension.",
"Mọi trẻ hội chứng Down cần được tầm soát bệnh tim và tăng áp phổi."
],
"ref": "29174996",
"quote": "Proper screening of all infants with Down syndrome for CHD and PH is recommended"
},
{
"kind": "next",
"text": [
"Surgery is recommended between 3 and 6 months of age.",
"Phẫu thuật được khuyến cáo lúc 3 đến 6 tháng tuổi."
],
"ref": "32583199",
"quote": "Surgery is recommended between 3 and 6 months of age."
},
{
"kind": "trap",
"text": [
"Valves at the same level on the four-chamber view are a clue even when the septal defects are small.",
"Hai van nằm cùng mức trên mặt cắt bốn buồng là dấu hiệu gợi ý dù lỗ thông nhỏ."
]
},
{
"kind": "ddx",
"text": [
"Large perimembranous ventricular defect, coronary sinus defect or dilated coronary sinus mimicking a primum defect, isolated cleft mitral valve.",
"Thông liên thất quanh màng lớn, thông liên nhĩ thể xoang vành hoặc xoang vành giãn giống lỗ nguyên phát, khe van hai lá đơn độc."
]
}
],
"see": []
},
{
"id": "cyanotic",
"region": "heart",
"urgent": 3,
"name": [
"Cyanotic heart disease: Fallot, transposition",
"Bệnh tim bẩm sinh tím: tứ chứng Fallot, chuyển vị đại động mạch"
],
"also": "tứ chứng Fallot; chuyển vị đại động mạch; tim bẩm sinh tím; hẹp phễu thất phải; phẫu thuật chuyển gốc động mạch; Rashkind",
"fig": "tetralogy of Fallot echocardiography",
"variants": [
{
"id": "tof",
"exam": "echo",
"name": [
"Tetralogy of Fallot",
"Tứ chứng Fallot"
],
"set": {
"ventricular": [
"Large malaligned perimembranous ventricular septal defect {size} mm with aortic override about {pct}%, right-to-left or bidirectional shunt.",
"Thông liên thất quanh màng lớn lệch trục {size} mm, động mạch chủ cưỡi ngựa khoảng {pct}%, luồng thông phải sang trái hoặc hai chiều."
],
"outflow": [
"Right ventricular outflow obstruction: infundibular {and valvar |}stenosis, peak gradient {pg} mmHg; pulmonary valve annulus {size2} mm (Z-score {z}); branch pulmonary arteries {confluent, of good size|small}.",
"Tắc nghẽn đường ra thất phải: hẹp phễu {và van |}, chênh áp tối đa {pg} mmHg; vòng van động mạch phổi {size2} mm (Z-score {z}); nhánh động mạch phổi {hợp lưu, kích thước tốt|nhỏ}."
],
"chambers": [
"Right ventricular hypertrophy.",
"Phì đại thất phải."
],
"arch": [
"{Right|Left} aortic arch. {No|Small} patent ductus arteriosus.",
"Quai động mạch chủ {phải|trái}. {Không còn ống động mạch|Còn ống động mạch nhỏ}."
],
"coronary": [
"Coronary arteries: {normal origin|a coronary branch crosses the right ventricular outflow}.",
"Động mạch vành: {xuất phát bình thường|có nhánh vành bắt chéo đường ra thất phải}."
],
"valves": [
"Atrioventricular valves normal.",
"Van nhĩ thất bình thường."
]
},
"drop": [],
"end": [
[
"Tetralogy of Fallot with {infundibular and valvar|infundibular} pulmonary stenosis{|; a coronary artery crosses the outflow tract}. Cardiac surgical review.",
"Tứ chứng Fallot với hẹp động mạch phổi {tại phễu và van|tại phễu}{|; có động mạch vành bắt chéo đường ra}. Hội chẩn phẫu thuật tim."
]
]
},
{
"id": "tga",
"exam": "echo",
"name": [
"Transposition of the great arteries",
"Chuyển vị đại động mạch"
],
"set": {
"situs": [
"Situs solitus, levocardia. Concordant atrioventricular and discordant ventriculo-arterial connections: aorta from the right ventricle, anterior and to the right; pulmonary artery from the left ventricle.",
"Phủ tạng bình thường, tim bên trái. Kết nối nhĩ thất phù hợp, thất - đại động mạch bất tương hợp: động mạch chủ xuất phát từ thất phải, ở trước và bên phải; động mạch phổi xuất phát từ thất trái."
],
"atrial": [
"{Restrictive|Unrestrictive} interatrial communication {size} mm{|, after balloon septostomy}.",
"Thông liên nhĩ {hạn chế|không hạn chế} {size} mm{|, sau mở vách liên nhĩ bằng bóng}."
],
"ventricular": [
"{Intact ventricular septum|Ventricular septal defect {size2} mm}.",
"{Vách liên thất nguyên vẹn|Thông liên thất {size2} mm}."
],
"arch": [
"Left aortic arch, no coarctation. Patent ductus arteriosus {size3} mm, bidirectional flow.",
"Quai động mạch chủ trái, không hẹp eo. Còn ống động mạch {size3} mm, dòng chảy hai chiều."
],
"coronary": [
"Coronary pattern: {usual (1LCx-2R)|circumflex from the right coronary artery|single coronary artery|intramural course suspected}.",
"Kiểu động mạch vành: {thông thường (1LCx-2R)|nhánh mũ xuất phát từ động mạch vành phải|một động mạch vành duy nhất|nghi đi trong thành}."
],
"outflow": [
"Left ventricular outflow {free|obstructed}.",
"Đường ra thất trái {thông|tắc nghẽn}."
]
},
"drop": [],
"end": [
[
"Transposition of the great arteries with {intact ventricular septum|ventricular septal defect} and a {restrictive|unrestrictive} atrial communication. Urgent cardiology review; balloon septostomy if the atrial communication is restrictive.",
"Chuyển vị đại động mạch {vách liên thất nguyên vẹn|kèm thông liên thất}, thông liên nhĩ {hạn chế|không hạn chế}. Hội chẩn tim mạch khẩn; mở vách liên nhĩ bằng bóng nếu thông liên nhĩ hạn chế."
]
]
},
{
"id": "tof-repaired",
"exam": "mr-heart",
"name": [
"Repaired Fallot: cardiac MRI",
"Fallot đã mổ: cộng hưởng từ tim"
],
"set": {
"technique": [
"Cine SSFP, phase-contrast flow of the main pulmonary artery, T1 mapping and late gadolinium enhancement.",
"Cine SSFP, đo dòng chảy phase-contrast động mạch phổi chính, bản đồ T1 và ngấm thuốc muộn gadolinium."
],
"ventricles": [
"Right ventricle dilated: end-diastolic volume {vol} ml/m2, ejection fraction {ef}%. Left ventricle ejection fraction {pct}%.",
"Thất phải giãn: thể tích cuối tâm trương {vol} ml/m2, phân suất tống máu {ef}%. Phân suất tống máu thất trái {pct}%."
],
"valves": [
"Pulmonary regurgitant fraction {size}%.",
"Phân suất hở van động mạch phổi {size}%."
],
"myocardium": [
"{Late enhancement of the outflow patch only|Late enhancement of the outflow patch and the right ventricular insertion points}.",
"{Ngấm thuốc muộn chỉ ở miếng vá đường ra|Ngấm thuốc muộn ở miếng vá đường ra và điểm bám thất phải}."
]
},
"drop": [],
"end": [
[
"Repaired tetralogy of Fallot with free pulmonary regurgitation and right ventricular dilatation (end-diastolic volume {vol} ml/m2). Results for the pulmonary valve replacement discussion.",
"Fallot đã mổ, hở van động mạch phổi tự do và giãn thất phải (thể tích cuối tâm trương {vol} ml/m2). Kết quả phục vụ thảo luận thay van động mạch phổi."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Cyanosis at birth or on pulse oximetry screening; transposition gives profound cyanosis in the first hours, Fallot a murmur and cyanotic spells.",
"Tím ngay sau sinh hoặc khi tầm soát bằng đo SpO2; chuyển vị đại động mạch gây tím nặng trong vài giờ đầu, Fallot có âm thổi và cơn tím."
]
},
{
"kind": "epi",
"text": [
"Tetralogy of Fallot occurs in 3 of every 10,000 live births and makes up 7 to 10% of congenital heart malformations.",
"Tứ chứng Fallot gặp 3 trên 10.000 trẻ sinh sống và chiếm 7 đến 10% dị tật tim bẩm sinh."
],
"ref": "19144126",
"quote": "This combination of lesions occurs in 3 of every 10,000 live births, and accounts for 7-10% of all congenital cardiac malformations."
},
{
"kind": "next",
"text": [
"Echocardiography usually gives enough information to plan surgery.",
"Siêu âm tim thường đủ thông tin để lập kế hoạch phẫu thuật."
],
"ref": "19144126",
"quote": "usually provides sufficient information for planning of treatment, which is surgical"
},
{
"kind": "epi",
"text": [
"Prenatal diagnosis of transposition shortened the time to neonatal care and surgery and improved survival.",
"Chẩn đoán trước sinh chuyển vị đại động mạch rút ngắn thời gian tới chăm sóc sơ sinh và phẫu thuật, cải thiện sống còn."
],
"ref": "32622839",
"quote": "Prenatal diagnosis of TGA significantly shortened time intervals from birth to neonatal care and surgery and was associated with improved survival."
},
{
"kind": "cut",
"text": [
"The three-vessel view raised prenatal detection of transposition from 44% to 82%.",
"Mặt cắt ba mạch máu làm tăng tỉ lệ phát hiện trước sinh chuyển vị đại động mạch từ 44% lên 82%."
],
"ref": "30132937",
"quote": "In the period before 2012, 23 of the 52 TGA cases were prenatally detected (44.2%), compared with 42 of the 51 cases (82.4%) after 2012."
},
{
"kind": "trap",
"text": [
"Many conotruncal anomalies are missed on the four-chamber view alone.",
"Nhiều bất thường thân - nón bị bỏ sót nếu chỉ dùng mặt cắt bốn buồng."
],
"ref": "23466189",
"quote": "Many conotruncal anomalies and ductal-dependent lesions may, however, not be detected with the four-chamber view alone and additional planes are needed."
},
{
"kind": "next",
"text": [
"Cardiac MRI is central to planning procedures in congenital heart disease.",
"Cộng hưởng từ tim giữ vai trò trung tâm trong lập kế hoạch thủ thuật ở bệnh tim bẩm sinh."
],
"ref": "23763839",
"quote": "Cardiovascular magnetic resonance (CMR) has taken on an increasingly important role in the diagnostic evaluation and pre-procedural planning for patients with congenital heart disease."
},
{
"kind": "next",
"text": [
"Cardiac CT shows inside and outside the heart, the coronary arteries and vessels in complex disease, at a radiation cost.",
"Cắt lớp vi tính tim cho thấy cấu trúc trong và ngoài tim, động mạch vành và mạch máu trong bệnh phức tạp, đổi lại có tia xạ."
],
"ref": "22196744",
"quote": "Despite radiation exposure, cCT(A) is now commonly used for evaluation of the complex CHD, giving information of both intra-cardiac and extra-cardiac anatomy, coronary arteries, and vascular structures."
},
{
"kind": "ddx",
"text": [
"Pulmonary atresia with ventricular septal defect, double outlet right ventricle, truncus arteriosus, PPHN (structurally normal heart), total anomalous pulmonary venous return.",
"Không lỗ van động mạch phổi kèm thông liên thất, thất phải hai đường ra, thân chung động mạch, tăng áp phổi tồn tại (tim cấu trúc bình thường), hồi lưu tĩnh mạch phổi bất thường toàn phần."
]
}
],
"see": []
},
{
"id": "coarctation",
"region": "heart",
"urgent": 3,
"name": [
"Coarctation of the aorta",
"Hẹp eo động mạch chủ"
],
"also": "hẹp eo động mạch chủ; thiểu sản quai động mạch chủ; gián đoạn quai; van động mạch chủ hai lá; dòng chảy tâm trương kéo dài",
"fig": "coarctation aorta echocardiography children",
"variants": [
{
"id": "typical",
"exam": "echo",
"name": [
"Typical",
"Điển hình"
],
"set": {
"arch": [
"Left aortic arch with discrete narrowing at the isthmus, {size} mm; {transverse arch {size2} mm (Z-score {z})|transverse arch of normal size}. Descending aorta: peak velocity {size3} m/s with diastolic forward flow (diastolic tail).",
"Quai động mạch chủ trái hẹp khu trú tại eo, {size} mm; {quai ngang {size2} mm (Z-score {z})|quai ngang kích thước bình thường}. Động mạch chủ xuống: vận tốc tối đa {size3} m/s, dòng chảy tâm trương kéo dài."
],
"valves": [
"Aortic valve {bicuspid|tricuspid}, {no stenosis|mild stenosis}.",
"Van động mạch chủ {hai lá|ba lá}, {không hẹp|hẹp nhẹ}."
],
"chambers": [
"Left ventricular hypertrophy.",
"Phì đại thất trái."
],
"function": [
"Ejection fraction {ef}%. Abdominal aortic Doppler: {damped, low pulsatility|normal}.",
"Phân suất tống máu {ef}%. Doppler động mạch chủ bụng: {dạng giảm, mạch đập thấp|bình thường}."
]
},
"drop": [],
"end": [
[
"Coarctation of the aorta at the isthmus{ with transverse arch hypoplasia|}, {bicuspid|tricuspid} aortic valve.",
"Hẹp eo động mạch chủ{ kèm thiểu sản quai ngang|}, van động mạch chủ {hai lá|ba lá}."
]
]
},
{
"id": "neonate",
"exam": "echo",
"name": [
"Newborn with a patent duct",
"Sơ sinh còn ống động mạch"
],
"set": {
"arch": [
"Posterior shelf at the isthmus opposite a patent ductus arteriosus {size} mm with {right-to-left|bidirectional} flow; isthmus {size2} mm; transverse arch {size3} mm.",
"Gờ phía sau tại eo, đối diện ống động mạch {size} mm, dòng chảy {phải sang trái|hai chiều}; eo {size2} mm; quai ngang {size3} mm."
],
"function": [
"{Reduced|Normal} left ventricular function, ejection fraction {ef}%.",
"Chức năng thất trái {giảm|bình thường}, phân suất tống máu {ef}%."
]
},
"drop": [],
"end": [
[
"Likely duct-dependent coarctation. Keep the duct open with prostaglandin and repeat echo as the duct closes; urgent cardiology review.",
"Nhiều khả năng hẹp eo phụ thuộc ống động mạch. Duy trì ống bằng prostaglandin và siêu âm lại khi ống đóng; hội chẩn tim mạch khẩn."
]
]
},
{
"id": "follow-up-mri",
"exam": "mr-heart",
"name": [
"After repair: cardiac MRI",
"Sau sửa chữa: cộng hưởng từ tim"
],
"set": {
"technique": [
"Cine SSFP and contrast MR angiography of the aorta, with phase-contrast flow above and below the repair.",
"Cine SSFP và chụp mạch cộng hưởng từ có tiêm thuốc động mạch chủ, kèm đo dòng chảy phase-contrast trên và dưới vị trí sửa."
],
"aorta": [
"Isthmus after {surgical repair|stent} {size} mm against {size2} mm at the diaphragm{|; aneurysm at the repair site}; collateral flow {present|absent}.",
"Eo sau {phẫu thuật|đặt stent} {size} mm so với {size2} mm ngang cơ hoành{|; phình tại vị trí sửa}; {có|không có} tuần hoàn bàng hệ."
],
"ventricles": [
"Left ventricle: end-diastolic volume {vol} ml/m2, ejection fraction {ef}%, {hypertrophy|no hypertrophy}.",
"Thất trái: thể tích cuối tâm trương {vol} ml/m2, phân suất tống máu {ef}%, {phì đại|không phì đại}."
]
},
"drop": [],
"end": [
[
"{Residual|No residual} narrowing after coarctation {repair|stenting}.",
"{Còn hẹp|Không còn hẹp} sau {phẫu thuật|đặt stent} hẹp eo."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A newborn in shock as the duct closes, weak femoral pulses, a blood pressure difference between arm and leg, or hypertension in an older child.",
"Trẻ sơ sinh sốc khi ống động mạch đóng, mạch bẹn yếu, chênh huyết áp tay - chân, hoặc tăng huyết áp ở trẻ lớn."
]
},
{
"kind": "epi",
"text": [
"Coarctation makes up 6 to 8% of congenital heart disease.",
"Hẹp eo chiếm 6 đến 8% bệnh tim bẩm sinh."
],
"ref": "30761242",
"quote": "It accounts for 6-8% of all congenital heart diseases."
},
{
"kind": "cut",
"text": [
"Coarctation sits at the isthmus in 95% of patients.",
"Hẹp eo nằm ở vị trí eo động mạch chủ ở 95% bệnh nhân."
],
"ref": "27132712",
"quote": "Aortic coarctation is a local narrowing of the aortic lumen, which is located at the level of the isthmus in 95% of patients."
},
{
"kind": "cut",
"text": [
"A diastolic velocity over 193 cm/s and a diastolic to systolic ratio over 0.53 predicted severe coarctation.",
"Vận tốc tâm trương trên 193 cm/s và tỉ lệ tâm trương/tâm thu trên 0,53 dự báo hẹp eo nặng."
],
"ref": "16168290",
"quote": "DV >193 cm/s (100% sensitivity, 100% specificity) and diastolic/systolic velocity ratio >0.53 (100% sensitivity, 96% specificity) had high predictive values for severe aortic coarctation"
},
{
"kind": "next",
"text": [
"Echocardiography is the test of choice for diagnosis and serial follow-up of the arch.",
"Siêu âm tim là phương tiện được chọn để chẩn đoán và theo dõi quai động mạch chủ."
],
"ref": "28148317",
"quote": "Echocardiography is the modality of choice for the diagnosis and serial follow-up of aortic arch pathology."
},
{
"kind": "next",
"text": [
"Gated MRI is preferred after treatment.",
"Cộng hưởng từ đồng bộ tim được ưu tiên sau điều trị."
],
"ref": "27132712",
"quote": "Magnetic resonance imaging with cardiac synchronization is the preferred imaging tool in the post-treatment period."
},
{
"kind": "next",
"text": [
"Options include surgery, balloon angioplasty and stent implantation.",
"Lựa chọn điều trị gồm phẫu thuật, nong bóng và đặt stent."
],
"ref": "30761242",
"quote": "various management options like surgical treatment, transcatheter balloon angioplasty and transcatheter stent implantation are available"
},
{
"kind": "next",
"text": [
"Modern cardiac CT is faster and sharper at a lower dose.",
"Cắt lớp vi tính tim hiện đại nhanh hơn, rõ hơn và liều thấp hơn."
],
"ref": "30004804",
"quote": "Technological advances have resulted in marked improvements in spatial and temporal resolution of CCT with a concomitant increase in speed of data acquisition and a decrease in radiation dose."
},
{
"kind": "next",
"text": [
"Cardiac MRI and CT now support echocardiography and often replace catheterisation.",
"Cộng hưởng từ và cắt lớp vi tính tim hiện hỗ trợ siêu âm tim và thường thay thế thông tim."
],
"ref": "38829936",
"quote": "Cardiovascular magnetic resonance (CMR) and computed tomography (CCT) are advanced imaging modalities that recently revolutionized the conventional diagnostic approach to congenital heart diseases (CHD), supporting echocardiography and often replacing cardiac catheterization."
},
{
"kind": "trap",
"text": [
"While the duct is open, the gradient can be low and the narrowing hard to see; repeat after the duct closes.",
"Khi ống động mạch còn mở, chênh áp có thể thấp và khó thấy chỗ hẹp; siêu âm lại sau khi ống đóng."
]
},
{
"kind": "ddx",
"text": [
"Interrupted aortic arch, arch hypoplasia, pseudocoarctation (kinking without a gradient), mid-aortic syndrome.",
"Gián đoạn quai động mạch chủ, thiểu sản quai, giả hẹp eo (gấp khúc không chênh áp), hội chứng hẹp động mạch chủ đoạn giữa."
]
}
],
"see": []
},
{
"id": "pulmonary-stenosis",
"region": "heart",
"urgent": 1,
"name": [
"Valve disease: pulmonary stenosis and bicuspid aortic valve",
"Bệnh van: hẹp van động mạch phổi và van động mạch chủ hai lá"
],
"also": "hẹp van động mạch phổi; nong van bằng bóng; van động mạch chủ hai lá; giãn động mạch chủ lên; hở van động mạch phổi",
"fig": "pulmonary valve stenosis echocardiography",
"variants": [
{
"id": "valve",
"exam": "echo",
"name": [
"Pulmonary valve stenosis",
"Hẹp van động mạch phổi"
],
"set": {
"outflow": [
"Pulmonary valve {thickened and doming|dysplastic}, annulus {size} mm (Z-score {z}); peak gradient {pg} mmHg; post-stenotic dilatation of the main pulmonary artery.",
"Van động mạch phổi {dày và hình vòm|loạn sản}, vòng van {size} mm (Z-score {z}); chênh áp tối đa {pg} mmHg; giãn sau hẹp thân động mạch phổi."
],
"chambers": [
"Right ventricular hypertrophy {present|absent}.",
"{Có|Không} phì đại thất phải."
],
"valves": [
"{Mild|No} pulmonary regurgitation; tricuspid regurgitation velocity {size2} m/s.",
"Hở van động mạch phổi {nhẹ|không có}; vận tốc hở van ba lá {size2} m/s."
]
},
"drop": [],
"end": [
[
"{Severe|Moderate|Mild} pulmonary valve stenosis, peak gradient {pg} mmHg.",
"Hẹp van động mạch phổi {nặng|vừa|nhẹ}, chênh áp tối đa {pg} mmHg."
]
]
},
{
"id": "post-balloon",
"exam": "echo",
"name": [
"After balloon valvuloplasty",
"Sau nong van bằng bóng"
],
"set": {
"outflow": [
"Pulmonary valve after balloon dilatation on {date}: residual peak gradient {pg} mmHg.",
"Van động mạch phổi sau nong bóng ngày {date}: chênh áp tối đa còn lại {pg} mmHg."
],
"valves": [
"{Mild|Moderate|Free} pulmonary regurgitation.",
"Hở van động mạch phổi {nhẹ|vừa|tự do}."
]
},
"drop": [],
"end": [
[
"{Good result after valvuloplasty|Restenosis after valvuloplasty} with {mild|moderate|free} pulmonary regurgitation.",
"{Kết quả tốt sau nong van|Tái hẹp sau nong van}, hở van động mạch phổi {nhẹ|vừa|tự do}."
]
]
},
{
"id": "bav",
"exam": "echo",
"name": [
"Bicuspid aortic valve",
"Van động mạch chủ hai lá"
],
"set": {
"valves": [
"Bicuspid aortic valve, {right-left|right-non} coronary cusp fusion{ with a raphe| without a raphe}; peak gradient {pg} mmHg; {no|mild} aortic regurgitation.",
"Van động mạch chủ hai lá, dính mép {vành phải - vành trái|vành phải - không vành}{ có đường gờ|, không có đường gờ}; chênh áp tối đa {pg} mmHg; {không hở van động mạch chủ|hở van động mạch chủ nhẹ}."
],
"outflow": [
"Ascending aorta {size} mm (Z-score {z}), {normal|dilated}.",
"Động mạch chủ lên {size} mm (Z-score {z}), {bình thường|giãn}."
],
"arch": [
"Left aortic arch, {no coarctation|coarctation as described}.",
"Quai động mạch chủ trái, {không hẹp eo|hẹp eo như mô tả}."
]
},
"drop": [],
"end": [
[
"Bicuspid aortic valve{| with ascending aortic dilatation}, no significant stenosis.",
"Van động mạch chủ hai lá{|, giãn động mạch chủ lên}, không hẹp đáng kể."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A murmur in an otherwise well child; critical pulmonary stenosis in a newborn gives cyanosis.",
"Âm thổi ở trẻ khỏe mạnh; hẹp van động mạch phổi nặng ở sơ sinh gây tím."
]
},
{
"kind": "next",
"text": [
"Balloon valvuloplasty is the treatment of choice for isolated valvar pulmonary stenosis.",
"Nong van bằng bóng là điều trị được chọn cho hẹp van động mạch phổi đơn thuần."
],
"ref": "10159512",
"quote": "is the treatment of choice for the treatment of isolated valvular pulmonary stenosis in the infant, child, and adolescent"
},
{
"kind": "cut",
"text": [
"Valvuloplasty is generally advised for a peak-to-peak gradient over 50 mmHg.",
"Nong van thường được chỉ định khi chênh áp đỉnh - đỉnh trên 50 mmHg."
],
"ref": "17330270",
"quote": "It is generally recommended that the procedure be performed for peak-to-peak gradients in excess of 50 mmHg."
},
{
"kind": "epi",
"text": [
"Restenosis occurs in nearly 10% of children.",
"Tái hẹp gặp ở gần 10% trẻ."
],
"ref": "17330270",
"quote": "However, restenosis, defined as gradient >or=50 mmHg, has been observed in nearly 10% of children."
},
{
"kind": "trap",
"text": [
"Smaller children at the time of balloon dilatation had more pulmonary regurgitation later.",
"Trẻ nhỏ hơn lúc nong van có nhiều hở van động mạch phổi hơn về sau."
],
"ref": "27826708",
"quote": "Patients with lower BSA at the time of BPV were more likely to have greater PR at late follow-up."
},
{
"kind": "epi",
"text": [
"Bicuspid aortic valve is found in about 0.8% of children and in up to 85% of those with coarctation.",
"Van động mạch chủ hai lá gặp ở khoảng 0,8% trẻ em và tới 85% trẻ hẹp eo."
],
"ref": "35885654",
"quote": "Prevalence of isolated BAV in the general pediatric population is about 0.8%, but it has been reported to be as high as 85% in patients with aortic coarctation."
},
{
"kind": "next",
"text": [
"Aortic dilatation was the most common reason to limit sport.",
"Giãn động mạch chủ là lý do thường gặp nhất để hạn chế thể thao."
],
"ref": "32291092",
"quote": "The most likely cause for restriction was aortic dilation (34%). Progression of aortic valve disease occurred in a minority of patients (3%)."
},
{
"kind": "ddx",
"text": [
"Noonan syndrome (dysplastic valve, hypertrophic cardiomyopathy), supravalvar or branch pulmonary stenosis (Williams, Alagille), subaortic membrane.",
"Hội chứng Noonan (van loạn sản, bệnh cơ tim phì đại), hẹp trên van hoặc nhánh động mạch phổi (Williams, Alagille), màng dưới van động mạch chủ."
]
}
],
"see": []
},
{
"id": "kawasaki",
"region": "heart",
"urgent": 3,
"name": [
"Kawasaki disease, coronary arteries",
"Bệnh Kawasaki, động mạch vành"
],
"also": "bệnh Kawasaki; phình động mạch vành; Z-score động mạch vành; phình khổng lồ; viêm mạch",
"fig": "kawasaki disease coronary aneurysm",
"variants": [
{
"id": "coronary",
"exam": "echo",
"name": [
"Coronary assessment",
"Đánh giá động mạch vành"
],
"set": {
"coronary": [
"Coronary arteries: LMCA {lm} mm, LAD {lad} mm, RCA {rca} mm; largest Z-score {z} in the {LAD|RCA|LMCA}; {no aneurysm|dilatation only (Z-score 2 to under 2.5)|small aneurysm (Z-score 2.5 to under 5)}.",
"Động mạch vành: thân chung {lm} mm, LAD {lad} mm, RCA {rca} mm; Z-score lớn nhất {z} ở {LAD|RCA|thân chung}; {không phình|chỉ giãn (Z-score 2 đến dưới 2,5)|phình nhỏ (Z-score 2,5 đến dưới 5)}."
],
"valves": [
"{No|Mild} mitral regurgitation.",
"{Không hở van hai lá|Hở van hai lá nhẹ}."
],
"function": [
"Ejection fraction {ef}%.",
"Phân suất tống máu {ef}%."
],
"pericardium": [
"{No|Small} pericardial effusion.",
"{Không có|Có ít} dịch màng ngoài tim."
]
},
"drop": [],
"end": [
[
"Kawasaki disease: {no coronary involvement|coronary dilatation only|small coronary aneurysm}. Repeat echocardiography at 1 to 2 weeks and 4 to 6 weeks.",
"Bệnh Kawasaki: {không tổn thương động mạch vành|chỉ giãn động mạch vành|phình động mạch vành nhỏ}. Siêu âm tim lại sau 1 đến 2 tuần và 4 đến 6 tuần."
]
]
},
{
"id": "giant",
"exam": "echo",
"name": [
"Medium or giant aneurysm",
"Phình vừa hoặc phình khổng lồ"
],
"set": {
"coronary": [
"{Medium (Z-score 5 to under 10)|Giant (Z-score 10 or more, or 8 mm or more)} aneurysm of the {proximal LAD|proximal RCA|LMCA}, {size} mm (Z-score {z}){, no thrombus seen|, with thrombus}.",
"Phình {vừa (Z-score 5 đến dưới 10)|khổng lồ (Z-score từ 10 hoặc từ 8 mm)} {đoạn gần LAD|đoạn gần RCA|thân chung}, {size} mm (Z-score {z}){, chưa thấy huyết khối|, có huyết khối}."
],
"function": [
"Ejection fraction {ef}%; {no|a} regional wall motion abnormality.",
"Phân suất tống máu {ef}%; {không|có} rối loạn vận động vùng."
]
},
"drop": [],
"end": [
[
"{Medium|Giant} coronary aneurysm in Kawasaki disease. High-risk follow-up: anticoagulation and cardiology review.",
"Phình động mạch vành {vừa|khổng lồ} do Kawasaki. Theo dõi nguy cơ cao: chống đông và hội chẩn tim mạch."
]
]
},
{
"id": "follow-up",
"exam": "echo",
"name": [
"Follow-up at 6 weeks",
"Theo dõi sau 6 tuần"
],
"set": {
"coronary": [
"Coronary arteries: LMCA {lm} mm, LAD {lad} mm, RCA {rca} mm; largest Z-score {z}; {normal|regressing compared with {date}|unchanged}.",
"Động mạch vành: thân chung {lm} mm, LAD {lad} mm, RCA {rca} mm; Z-score lớn nhất {z}; {bình thường|thoái triển so với ngày {date}|không đổi}."
]
},
"drop": [],
"end": [
[
"{Normal coronary arteries at follow-up|Coronary changes regressing|Persistent coronary aneurysm}.",
"{Động mạch vành bình thường khi theo dõi|Tổn thương động mạch vành đang thoái triển|Phình động mạch vành tồn tại}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Fever for 5 days or more with red eyes, red lips, rash, swollen hands and feet and a neck node; incomplete forms are common in infants.",
"Sốt từ 5 ngày kèm mắt đỏ, môi đỏ, phát ban, phù tay chân và hạch cổ; thể không điển hình hay gặp ở nhũ nhi."
]
},
{
"kind": "cut",
"text": [
"Long-term risk is graded by the largest coronary diameter as a Z-score.",
"Nguy cơ lâu dài được phân tầng theo đường kính động mạch vành lớn nhất tính bằng Z-score."
],
"ref": "28356445",
"quote": "Risk stratification for long-term management is based primarily on maximal coronary artery luminal dimensions, normalized as Z scores, and is calibrated to both past and current involvement."
},
{
"kind": "next",
"text": [
"Evolving coronary changes need more frequent scans and stronger antithrombotic treatment.",
"Tổn thương động mạch vành đang tiến triển cần siêu âm thường xuyên hơn và tăng điều trị chống huyết khối."
],
"ref": "28356445",
"quote": "Careful initial management of evolving coronary artery abnormalities is essential, necessitating an increased frequency of assessments and escalation of thromboprophylaxis."
},
{
"kind": "epi",
"text": [
"With large aneurysms, only about half of males were free of coronary events at 10 years.",
"Với phình lớn, chỉ khoảng một nửa trẻ nam không có biến cố mạch vành sau 10 năm."
],
"ref": "29507955",
"quote": "The 10-year event-free survival rate for CE was 100%, 94%, and 52% in men (P < .001) and 100%, 100%, and 75% in women (P < .001) for small, medium, and large CAA, respectively."
},
{
"kind": "cut",
"text": [
"Z-score classification of the internal diameter grades aneurysm severity.",
"Phân loại theo Z-score đường kính trong giúp đánh giá mức độ phình."
],
"ref": "29507955",
"quote": "Classification using the internal diameter z score is useful for assessing the severity of CAA"
},
{
"kind": "next",
"text": [
"In the acute phase, decisions rely on coronary Z-scores from 2D echocardiography.",
"Ở giai đoạn cấp, quyết định dựa trên Z-score động mạch vành đo bằng siêu âm 2D."
],
"ref": "29541613",
"quote": "In the acute phase, clinical decision making for KD relies on the measurements of the coronary z-score obtained by 2-dimensional echocardiography (2DE)."
},
{
"kind": "trap",
"text": [
"Use body-surface-area-adjusted Z-scores and measure inner edge to inner edge, away from branch points.",
"Dùng Z-score hiệu chỉnh theo diện tích da và đo từ bờ trong đến bờ trong, tránh chỗ chia nhánh."
]
},
{
"kind": "ddx",
"text": [
"Multisystem inflammatory syndrome (MIS-C), viral myocarditis, coronary fistula or anomalous origin, other vasculitis.",
"Hội chứng viêm đa hệ thống (MIS-C), viêm cơ tim do virus, rò hoặc xuất phát bất thường động mạch vành, viêm mạch khác."
]
}
],
"see": [
"37762250"
]
},
{
"id": "pericardial",
"region": "heart",
"urgent": 3,
"name": [
"Pericardial effusion and tamponade",
"Tràn dịch màng ngoài tim và chèn ép tim"
],
"also": "tràn dịch màng ngoài tim; chèn ép tim; ép tim cấp; tràn dịch sau mổ tim; viêm màng ngoài tim; chọc dịch màng ngoài tim",
"fig": "pericardial effusion children echocardiography",
"variants": [
{
"id": "effusion",
"exam": "echo",
"name": [
"Effusion",
"Tràn dịch"
],
"set": {
"pericardium": [
"{Small|Moderate|Large} {circumferential|localised} pericardial effusion, {size} mm in diastole {behind the left ventricle|in front of the right ventricle}; {clear fluid|fibrin strands}.",
"Tràn dịch màng ngoài tim {ít|vừa|nhiều} {toàn bộ|khu trú}, dày {size} mm thì tâm trương {sau thất trái|trước thất phải}; {dịch trong|có dải fibrin}."
],
"chambers": [
"No collapse of the right atrium or right ventricle.",
"Không xẹp nhĩ phải hay thất phải."
],
"function": [
"Ejection fraction {ef}%. Inferior vena cava {collapses normally with breathing|dilated without collapse}.",
"Phân suất tống máu {ef}%. Tĩnh mạch chủ dưới {xẹp bình thường theo nhịp thở|giãn, không xẹp}."
]
},
"drop": [],
"end": [
[
"{Small|Moderate|Large} pericardial effusion without signs of tamponade.",
"Tràn dịch màng ngoài tim {ít|vừa|nhiều}, chưa có dấu hiệu chèn ép tim."
]
]
},
{
"id": "tamponade",
"exam": "echo",
"name": [
"Tamponade",
"Chèn ép tim"
],
"set": {
"pericardium": [
"Large circumferential pericardial effusion, {size} mm.",
"Tràn dịch màng ngoài tim nhiều toàn bộ, dày {size} mm."
],
"chambers": [
"Right atrial collapse lasting over a third of the cycle{ and diastolic right ventricular collapse|}; swinging heart.",
"Xẹp nhĩ phải kéo dài trên một phần ba chu chuyển tim{ và xẹp thất phải thì tâm trương|}; tim đong đưa."
],
"function": [
"Left ventricular ejection fraction {ef} %. Inferior vena cava dilated without collapse. Respiratory variation of mitral inflow over {pct}%.",
"Phân suất tống máu thất trái {ef} %. Tĩnh mạch chủ dưới giãn, không xẹp. Dao động theo hô hấp của dòng chảy qua van hai lá trên {pct}%."
]
},
"drop": [],
"end": [
[
"Large pericardial effusion with echocardiographic signs of tamponade. Urgent drainage; inform the treating team now.",
"Tràn dịch màng ngoài tim nhiều có dấu hiệu chèn ép tim trên siêu âm. Cần dẫn lưu khẩn; báo ngay nhóm điều trị."
]
]
},
{
"id": "post-op",
"exam": "echo",
"name": [
"After cardiac surgery",
"Sau phẫu thuật tim"
],
"set": {
"pericardium": [
"{Small|Moderate|Large} {localised|circumferential} pericardial effusion {size} mm, {behind the right atrium|around the right ventricle|behind the left ventricle}, on day {time} after surgery; {more than|similar to|less than} on {date}.",
"Tràn dịch màng ngoài tim {ít|vừa|nhiều} {khu trú|toàn bộ} {size} mm, {sau nhĩ phải|quanh thất phải|sau thất trái}, ngày {time} sau mổ; {nhiều hơn|tương tự|ít hơn} so với ngày {date}."
]
},
"drop": [],
"end": [
[
"Post-operative pericardial effusion, {small|moderate|large}{, increasing|, not increasing}. A localised collection can compress one chamber without the classic signs.",
"Tràn dịch màng ngoài tim sau mổ, {ít|vừa|nhiều}{, đang tăng|, không tăng}. Tràn dịch khu trú có thể chèn một buồng tim mà không có dấu hiệu kinh điển."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"After heart surgery, with a viral illness, tuberculosis, kidney failure, lupus or cancer; tamponade gives fast heart rate, low blood pressure, pulsus paradoxus and raised neck veins.",
"Sau mổ tim, khi nhiễm virus, lao, suy thận, lupus hoặc ung thư; chèn ép tim gây nhịp nhanh, tụt huyết áp, mạch nghịch và tĩnh mạch cổ nổi."
]
},
{
"kind": "cut",
"text": [
"Tamponade assessment: amount and nature of fluid, chamber collapse, respiratory variation, IVC collapse and inflow patterns.",
"Đánh giá chèn ép tim: lượng và tính chất dịch, xẹp buồng tim, dao động theo hô hấp, độ xẹp tĩnh mạch chủ dưới và phổ dòng chảy qua van."
],
"ref": "28484689",
"quote": "(i) quantity and quality of pericardial fluid, (ii) collapse of cardiac chambers, (iii) respiratory variation of the ventricular diameters, (iv) inferior vena cava collapsibility, and (v) flow patterns in atrioventricular valves"
},
{
"kind": "epi",
"text": [
"A quarter of children had an effusion within 6 weeks of surgery, mostly trivial or small.",
"Một phần tư trẻ có tràn dịch trong 6 tuần sau mổ, phần lớn rất ít hoặc ít."
],
"ref": "34086097",
"quote": "Of 203 patients, 52 (26%) had PE within 6 weeks; 42 (81%) were trivial-small and 10 (19%) were moderate-large."
},
{
"kind": "next",
"text": [
"Most effusions, and every case that went on to tamponade, were found within 7 days of surgery.",
"Phần lớn tràn dịch, và mọi trường hợp tiến tới chèn ép tim, được phát hiện trong 7 ngày sau mổ."
],
"ref": "34086097",
"quote": "the majority of PE cases were detected within 7 days post-operatively, including all cases subsequently developing cardiac tamponade"
},
{
"kind": "epi",
"text": [
"Most post-operative effusions appeared within 14 days.",
"Phần lớn tràn dịch sau mổ xuất hiện trong 14 ngày."
],
"ref": "33268139",
"quote": "Postoperative pericardial effusion was detected in 88.3% of cases within the first 14 days after the operation."
},
{
"kind": "trap",
"text": [
"Tamponade is a clinical diagnosis; echo signs support it, and a small fast-forming effusion can cause it.",
"Chèn ép tim là chẩn đoán lâm sàng; dấu hiệu siêu âm hỗ trợ, và tràn dịch ít nhưng hình thành nhanh vẫn có thể gây chèn ép."
]
},
{
"kind": "ddx",
"text": [
"Epicardial fat (anterior, moves with the heart), pleural effusion (behind the descending aorta), thymus, a dilated coronary sinus.",
"Mỡ thượng tâm mạc (phía trước, di động theo tim), tràn dịch màng phổi (sau động mạch chủ xuống), tuyến ức, xoang vành giãn."
]
}
],
"see": [
"36749541"
]
},
{
"id": "pphn",
"region": "heart",
"urgent": 3,
"name": [
"Pulmonary hypertension in the newborn and infant",
"Tăng áp phổi ở sơ sinh và nhũ nhi"
],
"also": "tăng áp phổi tồn tại ở trẻ sơ sinh; PPHN; tăng áp phổi do loạn sản phế quản phổi; dẹt vách liên thất; chỉ số lệch tâm; vận tốc hở van ba lá",
"fig": "persistent pulmonary hypertension newborn echocardiography",
"variants": [
{
"id": "typical",
"exam": "echo",
"name": [
"Persistent pulmonary hypertension of the newborn",
"Tăng áp phổi tồn tại ở trẻ sơ sinh"
],
"set": {
"situs": [
"Situs solitus, levocardia. Normal pulmonary venous return to the left atrium (all veins seen).",
"Phủ tạng bình thường, tim bên trái. Hồi lưu tĩnh mạch phổi về nhĩ trái bình thường (thấy đủ các tĩnh mạch)."
],
"atrial": [
"Patent foramen ovale with {right-to-left|bidirectional} flow.",
"Còn lỗ bầu dục, dòng chảy {phải sang trái|hai chiều}."
],
"arch": [
"Left aortic arch. Patent ductus arteriosus with {right-to-left|bidirectional} flow.",
"Quai động mạch chủ trái. Còn ống động mạch, dòng chảy {phải sang trái|hai chiều}."
],
"function": [
"Tricuspid regurgitation velocity {size} m/s, estimated right ventricular systolic pressure {size2} mmHg; systolic septal flattening, eccentricity index {ratio}. Left ventricular ejection fraction {ef}%.",
"Vận tốc hở van ba lá {size} m/s, áp lực tâm thu thất phải ước tính {size2} mmHg; vách liên thất dẹt thì tâm thu, chỉ số lệch tâm {ratio}. Phân suất tống máu thất trái {ef}%."
],
"chambers": [
"Right ventricle {dilated with reduced function|hypertrophied with preserved function}.",
"Thất phải {giãn, giảm chức năng|phì đại, chức năng còn}."
],
"valves": [
"Moderate tricuspid regurgitation; other valves normal.",
"Hở van ba lá vừa; các van khác bình thường."
]
},
"drop": [],
"end": [
[
"Persistent pulmonary hypertension of the newborn with {right-to-left|bidirectional} shunting at the duct and foramen ovale, in a structurally normal heart.",
"Tăng áp phổi tồn tại ở trẻ sơ sinh, luồng thông {phải sang trái|hai chiều} qua ống động mạch và lỗ bầu dục, tim cấu trúc bình thường."
]
]
},
{
"id": "bpd-ph",
"exam": "echo",
"name": [
"Pulmonary hypertension with bronchopulmonary dysplasia",
"Tăng áp phổi kèm loạn sản phế quản phổi"
],
"set": {
"function": [
"{Tricuspid regurgitation velocity {size} m/s|No measurable tricuspid jet}; {systolic septal flattening, eccentricity index {ratio}|no septal flattening}. Ejection fraction {ef}%.",
"{Vận tốc hở van ba lá {size} m/s|Không đo được dòng hở van ba lá}; {vách liên thất dẹt thì tâm thu, chỉ số lệch tâm {ratio}|không dẹt vách liên thất}. Phân suất tống máu {ef}%."
],
"chambers": [
"Right ventricle {mildly dilated|normal in size}.",
"Thất phải {giãn nhẹ|kích thước bình thường}."
]
},
"drop": [],
"end": [
[
"{Echocardiographic signs of pulmonary hypertension|No echocardiographic sign of pulmonary hypertension} in a former preterm infant with bronchopulmonary dysplasia.",
"{Có dấu hiệu tăng áp phổi trên siêu âm|Không có dấu hiệu tăng áp phổi trên siêu âm} ở trẻ cựu sinh non có loạn sản phế quản phổi."
]
]
},
{
"id": "improving",
"exam": "echo",
"name": [
"Follow-up on treatment",
"Theo dõi khi đang điều trị"
],
"set": {
"atrial": [
"Patent foramen ovale with {left-to-right|bidirectional} flow.",
"Còn lỗ bầu dục, dòng chảy {trái sang phải|hai chiều}."
],
"arch": [
"Left aortic arch. Patent ductus arteriosus with {left-to-right|bidirectional} flow{|, now small}.",
"Quai động mạch chủ trái. Còn ống động mạch, dòng chảy {trái sang phải|hai chiều}{|, nay nhỏ}."
],
"function": [
"Tricuspid regurgitation velocity {size} m/s, {lower than|similar to} on {date}; septum {round in systole|still flattened in systole}. Ejection fraction {ef}%.",
"Vận tốc hở van ba lá {size} m/s, {thấp hơn|tương tự} so với ngày {date}; vách liên thất {tròn thì tâm thu|vẫn dẹt thì tâm thu}. Phân suất tống máu {ef}%."
]
},
"drop": [],
"end": [
[
"Pulmonary pressure {falling, with shunts now left-to-right|still raised}.",
"Áp lực động mạch phổi {đang giảm, luồng thông nay trái sang phải|vẫn còn cao}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A term or near-term newborn after meconium aspiration, sepsis, asphyxia or with a diaphragmatic hernia, with low oxygen levels and a difference between pre- and post-ductal saturation.",
"Trẻ đủ tháng hoặc gần đủ tháng sau hít phân su, nhiễm khuẩn, ngạt hoặc thoát vị hoành, giảm oxy máu và chênh SpO2 trước - sau ống động mạch."
]
},
{
"kind": "cut",
"text": [
"Echo criteria for pulmonary vascular disease: a tricuspid jet over 2.9 m/s, a right ventricular pressure over 35 mmHg from a shunt, or systolic septal flattening.",
"Tiêu chuẩn siêu âm của bệnh mạch máu phổi: vận tốc hở van ba lá trên 2,9 m/s, áp lực thất phải trên 35 mmHg ước tính qua luồng thông, hoặc vách liên thất dẹt thì tâm thu."
],
"ref": "31948712",
"quote": "PVD was considered present by echocardiography if the tricuspid valve regurgitation jet peak velocity was >2.9 m/sec, post-tricuspid valve shunt systolic flow velocity estimated a right ventricular systolic pressure >35 mm Hg, or systolic septal flattening was present."
},
{
"kind": "trap",
"text": [
"Only two thirds of infants at risk had a measurable tricuspid jet, so other signs are needed.",
"Chỉ hai phần ba trẻ có nguy cơ đo được dòng hở van ba lá, nên cần dùng thêm dấu hiệu khác."
],
"ref": "26773570",
"quote": "One hundred forty-three (66%) had an interpretable tricuspid regurgitation jet velocity."
},
{
"kind": "cut",
"text": [
"The end-systolic eccentricity index is the ratio of two left ventricular cavity diameters at mid-ventricle.",
"Chỉ số lệch tâm cuối tâm thu là tỉ lệ hai đường kính buồng thất trái ở giữa thất."
],
"ref": "26773570",
"quote": "Left ventricular end-systolic eccentricity index (EI) was defined as the ratio of the anterior-inferior and septal-posterolateral cavity dimensions at the mid-ventricular level."
},
{
"kind": "next",
"text": [
"Septal flattening angle and eccentricity index correlate well with right ventricular pressure.",
"Góc dẹt vách liên thất và chỉ số lệch tâm tương quan tốt với áp lực thất phải."
],
"ref": "26382928",
"quote": "Septal flattening angle and EIs are quantitative measures of ventricular septal flattening that correlate well with RVSP/SBP"
},
{
"kind": "trap",
"text": [
"Exclude structural heart disease first, above all total anomalous pulmonary venous return, which looks the same clinically.",
"Loại trừ bệnh tim cấu trúc trước, nhất là hồi lưu tĩnh mạch phổi bất thường toàn phần, vốn có biểu hiện lâm sàng giống hệt."
]
},
{
"kind": "ddx",
"text": [
"Total anomalous pulmonary venous return, transposition, hypoplastic left heart, alveolar capillary dysplasia.",
"Hồi lưu tĩnh mạch phổi bất thường toàn phần, chuyển vị đại động mạch, thiểu sản tim trái, loạn sản mao mạch phế nang."
]
}
],
"see": [
"34353582"
]
},
{
"id": "myocarditis",
"region": "heart",
"urgent": 3,
"name": [
"Myocarditis, MIS-C and dilated cardiomyopathy",
"Viêm cơ tim, MIS-C và bệnh cơ tim giãn"
],
"also": "viêm cơ tim; hội chứng viêm đa hệ thống ở trẻ em; MIS-C; bệnh cơ tim giãn; tiêu chuẩn Lake Louise; ngấm thuốc muộn",
"fig": "myocarditis children cardiac MRI",
"variants": [
{
"id": "echo-dcm",
"exam": "echo",
"name": [
"Dilated left ventricle with poor function",
"Thất trái giãn, giảm chức năng"
],
"set": {
"chambers": [
"Left ventricle dilated: LVEDD {lv} mm (Z-score {z}); left atrium dilated.",
"Thất trái giãn: đường kính cuối tâm trương {lv} mm (Z-score {z}); nhĩ trái giãn."
],
"valves": [
"{Moderate|Mild} functional mitral regurgitation.",
"Hở van hai lá chức năng {vừa|nhẹ}."
],
"function": [
"Ejection fraction {ef}%, global hypokinesia; {no|a} left ventricular thrombus.",
"Phân suất tống máu {ef}%, giảm vận động toàn bộ; {không có|có} huyết khối thất trái."
],
"coronary": [
"Normal origin of both coronary arteries from the aorta (anomalous left coronary from the pulmonary artery excluded).",
"Hai động mạch vành xuất phát bình thường từ động mạch chủ (đã loại trừ động mạch vành trái xuất phát từ động mạch phổi)."
]
},
"drop": [],
"end": [
[
"Dilated left ventricle with severely reduced function (ejection fraction {ef}%). Myocarditis or dilated cardiomyopathy; cardiac MRI and cardiology review.",
"Thất trái giãn, chức năng giảm nặng (phân suất tống máu {ef}%). Viêm cơ tim hoặc bệnh cơ tim giãn; đề nghị cộng hưởng từ tim và hội chẩn tim mạch."
]
]
},
{
"id": "mri-myocarditis",
"exam": "mr-heart",
"name": [
"Cardiac MRI: acute myocarditis",
"Cộng hưởng từ tim: viêm cơ tim cấp"
],
"set": {
"technique": [
"Cine SSFP, T2-weighted, T1 and T2 mapping and late gadolinium enhancement.",
"Cine SSFP, T2, bản đồ T1 và T2 và ngấm thuốc muộn gadolinium."
],
"myocardium": [
"Raised native T1 ({size} ms) and T2 ({size2} ms) with myocardial oedema in the {lateral|inferolateral} wall; {subepicardial|mid-wall} late enhancement in a non-ischaemic pattern.",
"Tăng T1 gốc ({size} ms) và T2 ({size2} ms), phù cơ tim thành {bên|dưới bên}; ngấm thuốc muộn {dưới thượng tâm mạc|giữa thành}, kiểu không thiếu máu cục bộ."
],
"ventricles": [
"Left ventricular ejection fraction {ef}%, {preserved|reduced}.",
"Phân suất tống máu thất trái {ef}%, {bảo tồn|giảm}."
],
"pericardium": [
"{Small pericardial effusion|No pericardial effusion}.",
"{Ít dịch màng ngoài tim|Không có dịch màng ngoài tim}."
]
},
"drop": [],
"end": [
[
"Acute myocarditis by the Lake Louise criteria, with {preserved|reduced} left ventricular function.",
"Viêm cơ tim cấp theo tiêu chuẩn Lake Louise, chức năng thất trái {bảo tồn|giảm}."
]
]
},
{
"id": "mis-c",
"exam": "echo",
"name": [
"MIS-C",
"Hội chứng viêm đa hệ thống ở trẻ em"
],
"set": {
"function": [
"Ejection fraction {ef}%, {mildly reduced|normal}.",
"Phân suất tống máu {ef}%, {giảm nhẹ|bình thường}."
],
"coronary": [
"Coronary arteries: LMCA {lm} mm, LAD {lad} mm, RCA {rca} mm; largest Z-score {z}, {normal|dilated}.",
"Động mạch vành: thân chung {lm} mm, LAD {lad} mm, RCA {rca} mm; Z-score lớn nhất {z}, {bình thường|giãn}."
],
"valves": [
"{Mild|No} mitral regurgitation.",
"Hở van hai lá {nhẹ|không có}."
],
"pericardium": [
"{Small|No} pericardial effusion.",
"{Ít|Không có} dịch màng ngoài tim."
]
},
"drop": [],
"end": [
[
"Cardiac involvement in MIS-C: {mildly reduced|normal} left ventricular function, coronary arteries {normal|dilated}. Repeat echo in 1 to 2 weeks.",
"Tổn thương tim trong MIS-C: chức năng thất trái {giảm nhẹ|bình thường}, động mạch vành {bình thường|giãn}. Siêu âm tim lại sau 1 đến 2 tuần."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with chest pain, breathlessness, a fast heart rate out of proportion to fever, or shock after a viral illness; MIS-C follows COVID-19 by 2 to 6 weeks.",
"Trẻ đau ngực, khó thở, nhịp tim nhanh không tương xứng với sốt, hoặc sốc sau nhiễm virus; MIS-C xuất hiện 2 đến 6 tuần sau COVID-19."
]
},
{
"kind": "cut",
"text": [
"In children, the Lake Louise criteria were 86% sensitive and 100% specific for acute myocarditis.",
"Ở trẻ em, tiêu chuẩn Lake Louise có độ nhạy 86% và độ đặc hiệu 100% cho viêm cơ tim cấp."
],
"ref": "34435226",
"quote": "In the total cohort, the Lake Louise criteria achieved a sensitivity of 86% (95% confidence interval [CI]: 72-95%) and a specificity of 100% (95% CI: 79-100%) for the diagnosis of acute myocarditis."
},
{
"kind": "epi",
"text": [
"In MIS-C, half had reduced function and 14% coronary abnormalities on echo.",
"Trong MIS-C, một nửa giảm chức năng tim và 14% có bất thường động mạch vành trên siêu âm."
],
"ref": "33904952",
"quote": "Echocardiography revealed impaired cardiac function in half of cases (51%) and coronary artery abnormalities in 14%."
},
{
"kind": "epi",
"text": [
"Cardiac MRI in MIS-C showed myocardial oedema in 58% and pericardial effusion in 42%.",
"Cộng hưởng từ tim trong MIS-C thấy phù cơ tim ở 58% và tràn dịch màng ngoài tim ở 42%."
],
"ref": "33904952",
"quote": "Cardiac MRI showed myocardial oedema in 58%, pericardial effusion in 42% and decreased left ventricular function in 25%."
},
{
"kind": "cut",
"text": [
"A non-ischaemic late enhancement pattern was seen in about a third.",
"Ngấm thuốc muộn kiểu không thiếu máu cục bộ gặp ở khoảng một phần ba."
],
"ref": "34362141",
"quote": "LGE with a non-ischemic pattern was evident in six out of seventeen patients (35.2%)."
},
{
"kind": "next",
"text": [
"No myocardial scarring was seen in children with normal systolic function at follow-up.",
"Không thấy sẹo cơ tim ở trẻ có chức năng tâm thu bình thường khi theo dõi."
],
"ref": "37691776",
"quote": "CMR does not show any myocardial scarring in children with normal systolic LV function."
},
{
"kind": "epi",
"text": [
"In dilated cardiomyopathy, each unit rise in the LVEDD Z-score raised the risk of death or transplant by about 42%.",
"Trong bệnh cơ tim giãn, mỗi đơn vị tăng Z-score đường kính cuối tâm trương thất trái làm tăng khoảng 42% nguy cơ tử vong hoặc ghép tim."
],
"ref": "33347978",
"quote": "Transplant/mortality likelihood increased by 41.6% and 19.8% for each unit increase in LVEDD and LVESD z scores, respectively"
},
{
"kind": "trap",
"text": [
"Cardiomegaly on a chest radiograph alone predicted heart disease in only 15%, but more often in infants.",
"Bóng tim to trên X quang ngực đơn thuần chỉ dự báo bệnh tim ở 15%, nhưng có giá trị hơn ở nhũ nhi."
],
"ref": "31272753",
"quote": "The PPV of cardiomegaly on CXR alone without any other diagnostic testing in predicting subsequent heart disease was 15%."
},
{
"kind": "ddx",
"text": [
"Anomalous left coronary artery from the pulmonary artery (infant with a dilated left ventricle), tachycardia-induced cardiomyopathy, metabolic or genetic cardiomyopathy, Kawasaki disease.",
"Động mạch vành trái xuất phát từ động mạch phổi (nhũ nhi có thất trái giãn), bệnh cơ tim do nhịp nhanh, bệnh cơ tim chuyển hóa hoặc di truyền, bệnh Kawasaki."
]
}
],
"see": []
},
{
"id": "rhd",
"region": "heart",
"urgent": 2,
"name": [
"Rheumatic heart disease",
"Bệnh tim do thấp"
],
"also": "bệnh tim do thấp; thấp tim; hở van hai lá do thấp; tiêu chuẩn Liên đoàn Tim mạch Thế giới; WHF; tầm soát siêu âm",
"fig": "rheumatic heart disease echocardiography criteria",
"variants": [
{
"id": "definite",
"exam": "echo",
"name": [
"Definite rheumatic heart disease",
"Bệnh tim do thấp xác định"
],
"set": {
"valves": [
"Mitral valve: thickened anterior leaflet ({size} mm), restricted posterior leaflet{, chordal thickening|}; pathological mitral regurgitation, jet {size2} cm in two views, with a holosystolic velocity over 3 m/s. Aortic valve: {normal|pathological regurgitation with thickened cusps}.",
"Van hai lá: lá trước dày ({size} mm), lá sau hạn chế vận động{, dây chằng dày|}; hở van hai lá bệnh lý, dòng hở dài {size2} cm trên hai mặt cắt, vận tốc trên 3 m/s suốt thì tâm thu. Van động mạch chủ: {bình thường|hở bệnh lý kèm lá van dày}."
],
"chambers": [
"Left atrium {normal|dilated}; left ventricle {normal|dilated}.",
"Nhĩ trái {bình thường|giãn}; thất trái {bình thường|giãn}."
]
},
"drop": [],
"end": [
[
"Definite rheumatic heart disease (World Heart Federation criteria) with {mild|moderate|severe} mitral regurgitation. Secondary prophylaxis and cardiology follow-up.",
"Bệnh tim do thấp xác định (tiêu chuẩn WHF), hở van hai lá {nhẹ|vừa|nặng}. Phòng thấp thứ phát và theo dõi tại tim mạch."
]
]
},
{
"id": "borderline",
"exam": "echo",
"name": [
"Borderline rheumatic heart disease",
"Bệnh tim do thấp ranh giới"
],
"set": {
"valves": [
"{Pathological mitral regurgitation without morphological change|Two morphological features of the mitral valve without pathological regurgitation}.",
"{Hở van hai lá bệnh lý nhưng không có thay đổi hình thái|Hai đặc điểm hình thái của van hai lá nhưng không có hở bệnh lý}."
]
},
"drop": [],
"end": [
[
"Borderline rheumatic heart disease (World Heart Federation criteria). Repeat echocardiography in 1 to 2 years.",
"Bệnh tim do thấp ranh giới (tiêu chuẩn WHF). Siêu âm tim lại sau 1 đến 2 năm."
]
]
},
{
"id": "normal-screen",
"exam": "echo",
"name": [
"Screening echo, normal",
"Siêu âm tầm soát, bình thường"
],
"set": {
"valves": [
"Mitral and aortic valves: normal morphology; {trivial physiological mitral regurgitation, jet under 2 cm|no regurgitation}.",
"Van hai lá và van động mạch chủ: hình thái bình thường; {hở van hai lá sinh lý rất nhẹ, dòng hở dưới 2 cm|không hở}."
]
},
"drop": [],
"end": [
[
"No echocardiographic sign of rheumatic heart disease.",
"Không có dấu hiệu bệnh tim do thấp trên siêu âm."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child or adolescent from an area where rheumatic fever is common, after a sore throat, arthritis or chorea, or found on school screening.",
"Trẻ em hoặc vị thành niên sống ở vùng có thấp tim lưu hành, sau viêm họng, viêm khớp hoặc múa giật, hoặc phát hiện qua tầm soát ở trường."
]
},
{
"kind": "cut",
"text": [
"The World Heart Federation criteria define definite, borderline and normal from 2D, continuous-wave and colour Doppler findings.",
"Tiêu chuẩn WHF phân loại xác định, ranh giới và bình thường dựa trên siêu âm 2D, Doppler liên tục và Doppler màu."
],
"ref": "22371105",
"quote": "Three categories are defined on the basis of assessment by 2D, continuous-wave, and color-Doppler echocardiography: 'definite RHD', 'borderline RHD', and 'normal'."
},
{
"kind": "next",
"text": [
"The updated guideline adds an A to D stage and advice on managing early disease.",
"Hướng dẫn cập nhật bổ sung phân giai đoạn A đến D và khuyến cáo xử trí bệnh giai đoạn sớm."
],
"ref": "39254753",
"quote": "These guidelines also present an A-D classification of RHD and provide recommendations for the management of early disease."
},
{
"kind": "epi",
"text": [
"Echo screening finds about ten times more rheumatic heart disease than clinical screening.",
"Tầm soát bằng siêu âm phát hiện bệnh tim do thấp nhiều gấp khoảng mười lần so với khám lâm sàng."
],
"ref": "17671255",
"quote": "Systematic screening with echocardiography, as compared with clinical screening, reveals a much higher prevalence of rheumatic heart disease (approximately 10 times as great)."
},
{
"kind": "epi",
"text": [
"The mitral valve was involved in most cases.",
"Van hai lá bị tổn thương trong phần lớn trường hợp."
],
"ref": "17671255",
"quote": "The mitral valve was involved in the great majority of cases (87.3% in Cambodia and 98.4% in Mozambique)."
},
{
"kind": "next",
"text": [
"Echo screening is far better than listening with a stethoscope.",
"Tầm soát bằng siêu âm tốt hơn hẳn nghe tim bằng ống nghe."
],
"ref": "28163427",
"quote": "Recent studies have examined the utility of echocardiographic screening, which is far superior to auscultation at detecting RHD."
},
{
"kind": "trap",
"text": [
"Trivial central mitral regurgitation is normal in children; measure the jet length in two views and check velocity and duration before calling it pathological.",
"Hở van hai lá rất nhẹ ở trung tâm là bình thường ở trẻ; đo chiều dài dòng hở trên hai mặt cắt và kiểm tra vận tốc, thời gian trước khi gọi là bệnh lý."
]
},
{
"kind": "ddx",
"text": [
"Mitral valve prolapse, congenital mitral anomalies (cleft, parachute), infective endocarditis, functional regurgitation from a dilated ventricle.",
"Sa van hai lá, dị tật van hai lá bẩm sinh (khe, hình dù), viêm nội tâm mạc nhiễm khuẩn, hở chức năng do thất giãn."
]
}
],
"see": []
}
],
"refs": {
"38857582": {
"title": "The Prevalence and Spontaneous Closure of Ventricular Septal Defects the First Year of Life.",
"authors": "Pihl C, Sillesen AS, et al.",
"journal": "Neonatology",
"year": "2024",
"doi": "10.1159/000538810"
},
"31208700": {
"title": "Spontaneous Closure Rates of Ventricular Septal Defects (6,750 Consecutive Neonates).",
"authors": "Zhao QM, Niu C, et al.",
"journal": "Am J Cardiol",
"year": "2019",
"doi": "10.1016/j.amjcard.2019.05.022"
},
"39618865": {
"title": "Diagnosis and Management of Ventricular Septal Defects.",
"authors": "Rao PS",
"journal": "Rev Cardiovasc Med",
"year": "2024",
"doi": "10.31083/j.rcm2511411"
},
"17015547": {
"title": "Predictors of spontaneous closure of isolated secundum atrial septal defect in children: a longitudinal study.",
"authors": "Hanslik A, Pospisil U, et al.",
"journal": "Pediatrics",
"year": "2006",
"doi": "10.1542/peds.2005-3037"
},
"24725467": {
"title": "Atrial septal defects.",
"authors": "Geva T, Martins JD, Wald RM",
"journal": "Lancet",
"year": "2014",
"doi": "10.1016/S0140-6736(13)62145-5"
},
"37002948": {
"title": "Transcatheter versus surgical treatment for isolated superior sinus venosus atrial septal defect.",
"authors": "Brancato F, Stephenson N, et al.",
"journal": "Catheter Cardiovasc Interv",
"year": "2023",
"doi": "10.1002/ccd.30650"
},
"25826049": {
"title": "Early signs that predict later haemodynamically significant patent ductus arteriosus.",
"authors": "Engür D, Deveci M, Türkmen MK",
"journal": "Cardiol Young",
"year": "2016",
"doi": "10.1017/S1047951115000372"
},
"39043208": {
"title": "Echocardiographic evaluation of left atrial volume and comparative analysis to left atrial to aortic root ratio in premature neonates and infants with patent ductus arteriosus.",
"authors": "Karimi MR, Bischoff AR, et al.",
"journal": "Echocardiography",
"year": "2024",
"doi": "10.1111/echo.15890"
},
"21555809": {
"title": "Echocardiographic parameters of patent ductus arteriosus in preterm infants.",
"authors": "Khositseth A, Nuntnarumit P, Chongkongkiat P",
"journal": "Indian Pediatr",
"year": "2011",
"doi": "10.1007/s13312-011-0127-5"
},
"16722604": {
"title": "Complete atrioventricular canal.",
"authors": "Calabrò R, Limongelli G",
"journal": "Orphanet J Rare Dis",
"year": "2006",
"doi": "10.1186/1750-1172-1-8"
},
"19014001": {
"title": "Congenital heart disease in children with Down's syndrome: Turkish experience of 13 years.",
"authors": "Nisli K, Oner N, et al.",
"journal": "Acta Cardiol",
"year": "2008",
"doi": "10.2143/AC.63.5.2033225"
},
"29174996": {
"title": "Infants Born with Down Syndrome: Burden of Disease in the Early Neonatal Period.",
"authors": "Martin T, Smith A, et al.",
"journal": "J Pediatr",
"year": "2018",
"doi": "10.1016/j.jpeds.2017.09.046"
},
"30132937": {
"title": "The effect of the introduction of the three-vessel view on the detection rate of transposition of the great arteries and tetralogy of Fallot.",
"authors": "Everwijn SMP, van Nisselrooij AEL, et al.",
"journal": "Prenat Diagn",
"year": "2018",
"doi": "10.1002/pd.5347"
},
"32622839": {
"title": "Prenatal Diagnosis of Transposition of the Great Arteries Reduces Postnatal Mortality: A Population-Based Study.",
"authors": "Nagata H, Glick L, et al.",
"journal": "Can J Cardiol",
"year": "2020",
"doi": "10.1016/j.cjca.2020.01.010"
},
"23466189": {
"title": "The fetal three-vessel and tracheal view revisited.",
"authors": "Gardiner H, Chaoui R",
"journal": "Semin Fetal Neonatal Med",
"year": "2013",
"doi": "10.1016/j.siny.2013.01.007"
},
"16168290": {
"title": "Doppler echocardiographic profile and indexes in the evaluation of aortic coarctation in patients before and after stenting.",
"authors": "Tan JL, Babu-Narayan SV, et al.",
"journal": "J Am Coll Cardiol",
"year": "2005",
"doi": "10.1016/j.jacc.2005.05.076"
},
"27132712": {
"title": "Multimodality imaging of aortic coarctation: From the fetus to the adolescent.",
"authors": "Gach P, Dabadie A, et al.",
"journal": "Diagn Interv Imaging",
"year": "2016",
"doi": "10.1016/j.diii.2016.03.006"
},
"28148317": {
"title": "Echocardiography of coarctation of the aorta, aortic arch hypoplasia, and arch interruption: strategies for evaluation of the aortic arch.",
"authors": "Goudar SP, Shah SS, Shirali GS",
"journal": "Cardiol Young",
"year": "2016",
"doi": "10.1017/S1047951116001670"
},
"17330270": {
"title": "Percutaneous balloon pulmonary valvuloplasty: state of the art.",
"authors": "Rao PS",
"journal": "Catheter Cardiovasc Interv",
"year": "2007",
"doi": "10.1002/ccd.20982"
},
"27826708": {
"title": "Long-Term Outcomes of Balloon Valvuloplasty for Isolated Pulmonary Valve Stenosis.",
"authors": "Devanagondi R, Peck D, et al.",
"journal": "Pediatr Cardiol",
"year": "2017",
"doi": "10.1007/s00246-016-1506-4"
},
"35885654": {
"title": "Bicuspid Aortic Valve in Children and Adolescents: A Comprehensive Review.",
"authors": "Spaziani G, Girolami F, et al.",
"journal": "Diagnostics (Basel)",
"year": "2022",
"doi": "10.3390/diagnostics12071751"
},
"32291092": {
"title": "Sports Participation and Exercise Restriction in Children with Isolated Bicuspid Aortic Valve.",
"authors": "Baleilevuka-Hart M, Teng BJ, et al.",
"journal": "Am J Cardiol",
"year": "2020",
"doi": "10.1016/j.amjcard.2020.02.039"
},
"28356445": {
"title": "Diagnosis, Treatment, and Long-Term Management of Kawasaki Disease: A Scientific Statement for Health Professionals From the American Heart Association.",
"authors": "McCrindle BW, Rowley AH, et al.",
"journal": "Circulation",
"year": "2017",
"doi": "10.1161/CIR.0000000000000484"
},
"29507955": {
"title": "Association of Severity of Coronary Artery Aneurysms in Patients With Kawasaki Disease and Risk of Later Coronary Events.",
"authors": "Miura M, Kobayashi T, et al.",
"journal": "JAMA Pediatr",
"year": "2018",
"doi": "10.1001/jamapediatrics.2018.0030"
},
"29541613": {
"title": "Recent updates on echocardiography and ultrasound for Kawasaki disease: beyond the coronary artery.",
"authors": "Noto N, Komori A, et al.",
"journal": "Cardiovasc Diagn Ther",
"year": "2018",
"doi": "10.21037/cdt.2017.06.09"
},
"28484689": {
"title": "Echocardiographic Evaluation of Pericardial Effusion and Cardiac Tamponade.",
"authors": "Pérez-Casares A, Cesar S, et al.",
"journal": "Front Pediatr",
"year": "2017",
"doi": "10.3389/fped.2017.00079"
},
"34086097": {
"title": "Echocardiographic Screening for Postoperative Pericardial Effusion in Children.",
"authors": "Galante GJ, Schantz DI, et al.",
"journal": "Pediatr Cardiol",
"year": "2021",
"doi": "10.1007/s00246-021-02637-7"
},
"33268139": {
"title": "Pericardial effusion after pediatric cardiac surgery: A single-center study.",
"authors": "Giordano R, Comentale G, et al.",
"journal": "Heart Lung",
"year": "2021",
"doi": "10.1016/j.hrtlng.2020.10.011"
},
"31948712": {
"title": "Clinical Utility of Echocardiography in Former Preterm Infants with Bronchopulmonary Dysplasia.",
"authors": "Nawaytou H, Steurer MA, et al.",
"journal": "J Am Soc Echocardiogr",
"year": "2020",
"doi": "10.1016/j.echo.2019.10.012"
},
"26773570": {
"title": "Left Ventricular End-Systolic Eccentricity Index for Assessment of Pulmonary Hypertension in Infants.",
"authors": "Abraham S, Weismann CG",
"journal": "Echocardiography",
"year": "2016",
"doi": "10.1111/echo.13171"
},
"26382928": {
"title": "Quantitative Assessment of Ventricular Septal Contour for Estimation of Right Ventricular Pressure.",
"authors": "Watson T, McCracken CE, et al.",
"journal": "Echocardiography",
"year": "2016",
"doi": "10.1111/echo.13080"
},
"33904952": {
"title": "Imaging findings of multisystem inflammatory syndrome in children associated with COVID-19.",
"authors": "Caro-Domínguez P, Navallas M, et al.",
"journal": "Pediatr Radiol",
"year": "2021",
"doi": "10.1007/s00247-021-05065-0"
},
"34362141": {
"title": "Early Echocardiographic and Cardiac MRI Findings in Multisystem Inflammatory Syndrome in Children.",
"authors": "Sirico D, Basso A, et al.",
"journal": "J Clin Med",
"year": "2021",
"doi": "10.3390/jcm10153360"
},
"37691776": {
"title": "Evaluation of late cardiac effects after multisystem inflammatory syndrome in children.",
"authors": "De Wolf R, Zaqout M, et al.",
"journal": "Front Pediatr",
"year": "2023",
"doi": "10.3389/fped.2023.1253608"
},
"34435226": {
"title": "Multiparametric cardiac magnetic resonance imaging in pediatric and adolescent patients with acute myocarditis.",
"authors": "Isaak A, Bischoff LM, et al.",
"journal": "Pediatr Radiol",
"year": "2021",
"doi": "10.1007/s00247-021-05169-7"
},
"33347978": {
"title": "Longitudinal Prediction of Transplant-Free Survival by Echocardiography in Pediatric Dilated Cardiomyopathy.",
"authors": "Ishii R, Steve Fan CP, et al.",
"journal": "Can J Cardiol",
"year": "2021",
"doi": "10.1016/j.cjca.2020.12.010"
},
"22371105": {
"title": "World Heart Federation criteria for echocardiographic diagnosis of rheumatic heart disease--an evidence-based guideline.",
"authors": "Reményi B, Wilson N, et al.",
"journal": "Nat Rev Cardiol",
"year": "2012",
"doi": "10.1038/nrcardio.2012.7"
},
"39254753": {
"title": "Acute rheumatic fever and rheumatic heart disease: updates in diagnosis and treatment.",
"authors": "Rwebembera J, Beaton A",
"journal": "Curr Opin Pediatr",
"year": "2024",
"doi": "10.1097/MOP.0000000000001384"
},
"17671255": {
"title": "Prevalence of rheumatic heart disease detected by echocardiographic screening.",
"authors": "Marijon E, Ou P, et al.",
"journal": "N Engl J Med",
"year": "2007",
"doi": "10.1056/NEJMoa065085"
},
"28163427": {
"title": "Rheumatic heart disease screening: Current concepts and challenges.",
"authors": "Dougherty S, Khorsandi M, Herbst P",
"journal": "Ann Pediatr Cardiol",
"year": "2017",
"doi": "10.4103/0974-2069.197051"
},
"31272753": {
"title": "Cardiomegaly on chest radiographs as a predictor of heart disease in the pediatric population.",
"authors": "Dasgupta S, Kelleman M, et al.",
"journal": "Am J Emerg Med",
"year": "2020",
"doi": "10.1016/j.ajem.2019.06.045"
},
"22196744": {
"title": "Cardiac CT angiography in children with congenital heart disease.",
"authors": "Siripornpitak S, Pornkul R, et al.",
"journal": "Eur J Radiol",
"year": "2013",
"doi": "10.1016/j.ejrad.2011.11.042"
},
"30004804": {
"title": "Computed tomography in paediatric heart disease.",
"authors": "Mortensen KH, Tann O",
"journal": "Br J Radiol",
"year": "2018",
"doi": "10.1259/bjr.20180201"
},
"23763839": {
"title": "Guidelines and protocols for cardiovascular magnetic resonance in children and adults with congenital heart disease: SCMR expert consensus group on congenital heart disease.",
"authors": "Fratz S, Chung T, et al.",
"journal": "J Cardiovasc Magn Reson",
"year": "2013",
"doi": "10.1186/1532-429X-15-51"
},
"38829936": {
"title": "Recommendations for cardiovascular magnetic resonance and computed tomography in congenital heart disease: a consensus paper from the CMR/CCT Working Group of the Italian Society of Pediatric Cardiology and the Italian College of Cardiac Radiology endorsed by the Italian Society of Medical and Interventional Radiology (Part II).",
"authors": "Festa P, Lovato L, et al.",
"journal": "J Cardiovasc Med (Hagerstown)",
"year": "2024",
"doi": "10.2459/JCM.0000000000001628"
}
}
});
