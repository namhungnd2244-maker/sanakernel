// Report templates, batch 10: interventional radiology and incidental findings, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 10,
"prepared": "2026-12-27",
"exams": [],
"labels": {
"pres": [
"Pressure, mmHg",
"Áp lực, mmHg"
],
"dose": [
"Doses",
"Số liều"
]
},
"conditions": [
{
"id": "ir-intussusception",
"region": "intervention",
"urgent": 3,
"name": [
"Reduction of intussusception",
"Tháo lồng ruột"
],
"also": "tháo lồng bằng hơi; bơm hơi đại tràng; tháo lồng bằng nước",
"fig": "intussusception pneumatic reduction",
"variants": [
{
"id": "success",
"exam": "ir",
"name": [
"Successful",
"Thành công"
],
"set": {
"consent": [
"Ileocolic intussusception confirmed by ultrasound. No peritonitis, no free air, child stable, surgeon informed, venous line in place.",
"Lồng ruột hồi đại tràng đã xác định trên siêu âm. Không viêm phúc mạc, không khí tự do, trẻ ổn định, đã báo phẫu thuật viên, có đường truyền tĩnh mạch."
],
"procedure": [
"{Air|Saline} reduction under {ultrasound|fluoroscopic} guidance, maximum pressure {pres} mmHg, {n} attempts, total {time2} minutes.",
"Tháo lồng bằng {hơi|nước muối} dưới hướng dẫn {siêu âm|màn tăng sáng}, áp lực tối đa {pres} mmHg, {n} lần, tổng thời gian {time2} phút."
],
"result": [
"Intussusception reduced, {air|fluid} passed freely into the ileum. No residual mass on ultrasound.",
"Đã tháo lồng, {hơi|dịch} qua hồi tràng dễ dàng. Siêu âm kiểm tra không còn khối lồng."
],
"anaesthesia": [
"{No sedation|Sedation|General anaesthesia}.",
"{Không an thần|An thần|Gây mê toàn thân}."
]
},
"drop": [],
"end": [
[
"Successful reduction of ileocolic intussusception. Observe, feed again when awake, repeat ultrasound if pain returns.",
"Tháo lồng ruột hồi đại tràng thành công. Theo dõi, cho ăn lại khi tỉnh, siêu âm lại nếu đau trở lại."
]
]
},
{
"id": "failed",
"exam": "ir",
"name": [
"Not reduced or perforated",
"Không tháo được hoặc thủng"
],
"set": {
"procedure": [
"{Air|Saline} reduction under {ultrasound|fluoroscopic} guidance, maximum pressure {pres} mmHg, {n} attempts.",
"Tháo lồng bằng {hơi|nước muối} dưới hướng dẫn {siêu âm|màn tăng sáng}, áp lực tối đa {pres} mmHg, {n} lần."
],
"result": [
"Intussusception stopped at {level}.",
"Khối lồng dừng tại {level}."
],
"complication": [
"{No perforation|Perforation: pressure released at once, abdomen decompressed with a needle at {time}}.",
"{Không thủng ruột|Thủng ruột: đã xả áp ngay, chọc kim giải áp ổ bụng lúc {time}}."
],
"anaesthesia": [
"{No sedation|Sedation|General anaesthesia}.",
"{Không an thần|An thần|Gây mê toàn thân}."
]
},
"drop": [],
"end": [
[
"Reduction {incomplete|stopped because of perforation}. Transfer to surgery at {time}.",
"Tháo lồng {không thành công|phải ngừng do thủng ruột}. Chuyển phẫu thuật lúc {time}."
]
]
},
{
"id": "delayed",
"exam": "ir",
"name": [
"Delayed repeat attempt",
"Tháo lồng lại sau một thời gian chờ"
],
"set": {
"consent": [
"First attempt {time2} minutes ago achieved partial reduction to the {caecum|ileocaecal valve}. Child stable, no peritonitis, surgeon agrees to a delayed attempt.",
"Lần đầu cách {time2} phút, đã đẩy lồng một phần tới {manh tràng|van hồi manh tràng}. Trẻ ổn định, không viêm phúc mạc, phẫu thuật viên đồng ý tháo lồng lại."
],
"procedure": [
"Second {air|saline} enema, maximum pressure {pres} mmHg, {n} attempts.",
"Bơm {hơi|nước muối} lần hai, áp lực tối đa {pres} mmHg, {n} lần."
],
"result": [
"{Intussusception reduced, free reflux into the ileum|Intussusception persists at the ileocaecal valve}.",
"{Đã tháo lồng, thuốc qua hồi tràng dễ dàng|Khối lồng vẫn còn tại van hồi manh tràng}."
]
},
"drop": [],
"end": [
[
"{Successful delayed reduction|Delayed attempt unsuccessful; surgery}.",
"{Tháo lồng lại thành công|Tháo lồng lại không thành công; chuyển phẫu thuật}."
]
]
},
{
"id": "perforation",
"exam": "ir",
"name": [
"Perforation during reduction",
"Thủng ruột khi tháo lồng"
],
"set": {
"procedure": [
"{Air|Saline} reduction under {fluoroscopic|ultrasound} guidance at {pres} mmHg.",
"Tháo lồng bằng {hơi|nước muối} dưới hướng dẫn {màn tăng sáng|siêu âm} ở áp lực {pres} mmHg."
],
"result": [
"Sudden {pneumoperitoneum|free fluid} during the attempt; procedure stopped.",
"Đột ngột {tràn khí phúc mạc|có dịch tự do} khi đang bơm; dừng thủ thuật."
],
"complication": [
"Bowel perforation. {Tension pneumoperitoneum relieved with a needle in the midline|No tension}; airway and circulation supported; surgeon called at once.",
"Thủng ruột. {Đã chọc kim đường giữa giải áp tràn khí phúc mạc áp lực|Không có tràn khí áp lực}; đã hỗ trợ hô hấp và tuần hoàn; báo ngay phẫu thuật viên."
]
},
"drop": [],
"end": [
[
"Perforation during enema reduction. Urgent surgery.",
"Thủng ruột khi tháo lồng. Phẫu thuật khẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Contraindications: peritonitis, free air, shock that does not respond.",
"Chống chỉ định: viêm phúc mạc, khí tự do, sốc chưa đáp ứng điều trị."
]
},
{
"kind": "epi",
"text": [
"Ultrasound-guided saline reduction in infants, meta-analysis: success 80%, recurrence 8%, perforation 2%.",
"Tháo lồng bằng nước dưới siêu âm ở trẻ nhỏ, theo phân tích gộp: thành công 80%, tái phát 8%, thủng 2%."
],
"ref": "42536183",
"quote": "The pooled success rate was 80%, the recurrence rate was 8%, and the perforation rate was 2%."
},
{
"kind": "trap",
"text": [
"Keep a needle ready to release tension air in the abdomen. A swollen valve can look like residual intussusception.",
"Luôn có sẵn kim để giải áp khí ổ bụng. Van hồi manh tràng phù nề có thể giống còn lồng."
]
},
{
"kind": "next",
"text": [
"When the child is stable and part of it moved, a delayed second attempt can be discussed with the surgeon.",
"Khi trẻ ổn định và khối lồng đã di chuyển một phần, có thể bàn với phẫu thuật viên về lần tháo thứ hai sau đó."
]
},
{
"kind": "cut",
"text": [
"Nine pneumatic reductions were needed to prevent one failed reduction.",
"Cần chín lần tháo lồng bằng hơi để tránh một lần thất bại."
],
"ref": "23889959",
"quote": "The number needed to treat to eliminate one failed reduction was nine pneumatic reductions."
},
{
"kind": "trap",
"text": [
"Perforation rates did not differ between air and liquid.",
"Tỉ lệ thủng không khác nhau giữa hơi và dịch."
],
"ref": "23889959",
"quote": "No difference was noted in reported perforations (OR 0.98; 95% CI 0.48-2.03)."
},
{
"kind": "next",
"text": [
"Delayed repeat enemas raise non-operative success and lower bowel resection.",
"Tháo lồng lại sau thời gian chờ làm tăng tỉ lệ thành công không mổ và giảm cắt ruột."
],
"ref": "25746701",
"quote": "Delayed repeat enemas for ileocolic intussusception increase the success of nonoperative reduction, decrease the rate of bowel resection and reduce mean hospital length of stay and costs."
},
{
"kind": "next",
"text": [
"Sedation may raise success without more perforations in selected children.",
"An thần có thể tăng tỉ lệ thành công mà không tăng thủng ở trẻ được chọn lọc."
],
"ref": "38039783",
"quote": "In selected patient groups, sedation can increase the success rate of radiologic enema reduction in children with ileocolic intussusception without evidence of increased risk of perforation."
},
{
"kind": "epi",
"text": [
"Recurrence within 24 hours was 2.2 to 3.9%.",
"Tái phát trong 24 giờ là 2,2 đến 3,9%."
],
"ref": "24935997",
"quote": "Recurrence rates within 24 hours were 3.9% (95% CI: 2.2%-6.7%, I2 = 47.0%) for CE, 3.9% (95% CI: 1.5%-10.1%, I2 = 0.0%) for UGNCE, and 2.2% (95% CI: 0.7%-6.5%, I2 = 59.8%) for FGAE."
},
{
"kind": "next",
"text": [
"Early recurrence is low, so well children may go home.",
"Tái phát sớm thấp, nên trẻ khỏe có thể cho về."
],
"ref": "24935997",
"quote": "The risk of early (within 48 hours) recurrence after enema reduction is low, suggesting outpatient management of well-appearing patients should be considered."
},
{
"kind": "cut",
"text": [
"Paediatric radiologists had similar success with air and liquid.",
"Bác sĩ điện quang nhi có tỉ lệ thành công tương đương với hơi và dịch."
],
"ref": "41180717",
"quote": "pediatric radiologists achieved similar success rates with both techniques."
},
{
"kind": "ddx",
"text": [
"Before reducing: small-bowel intussusception (short, central, often passes by itself) and a lead point such as a Meckel diverticulum, polyp or lymphoma, which favours surgery.",
"Trước khi tháo: lồng ruột non (ngắn, ở giữa bụng, thường tự tháo) và điểm khởi phát như túi thừa Meckel, polyp hoặc lymphoma, khi đó nên phẫu thuật."
]
}
],
"see": []
},
{
"id": "ir-drainage",
"region": "intervention",
"urgent": 2,
"name": [
"Drainage of an abscess or collection",
"Dẫn lưu áp xe, ổ tụ dịch"
],
"also": "dẫn lưu qua da; pigtail; áp xe ruột thừa; áp xe gan",
"fig": "percutaneous abscess drainage children",
"variants": [
{
"id": "drain",
"exam": "ir",
"name": [
"Catheter placed",
"Đặt ống dẫn lưu"
],
"set": {
"procedure": [
"{Transabdominal|Transgluteal|Transrectal|Intercostal} access under {ultrasound|ultrasound and fluoroscopic|CT} guidance. {F} F pigtail catheter placed by the {Seldinger|trocar} technique.",
"Đường vào {qua thành bụng|qua mông|qua trực tràng|qua khoang liên sườn} dưới hướng dẫn {siêu âm|siêu âm và màn tăng sáng|CLVT}. Đặt ống đuôi heo {F} F theo kỹ thuật {Seldinger|trocar}."
],
"result": [
"{vol} ml of {pus|cloudy fluid|clear fluid} drained, sample sent for culture. Residual collection {size} mm. Catheter fixed, connected to gravity drainage.",
"Dẫn lưu {vol} ml {mủ|dịch đục|dịch trong}, đã gửi mẫu cấy. Ổ tụ dịch còn lại {size} mm. Cố định ống, nối dẫn lưu trọng lực."
]
},
"drop": [],
"end": [
[
"Drainage of the {appendiceal|liver|pelvic|psoas} collection with a {F} F catheter. Flush with saline, record the daily output, ultrasound before removal.",
"Dẫn lưu ổ tụ dịch {ruột thừa|gan|tiểu khung|cơ thắt lưng chậu} bằng ống {F} F. Bơm rửa bằng nước muối, ghi lượng dịch mỗi ngày, siêu âm trước khi rút."
]
]
},
{
"id": "aspiration",
"exam": "ir",
"name": [
"Needle aspiration",
"Chọc hút bằng kim"
],
"set": {
"procedure": [
"Aspiration with a {G} G needle under ultrasound guidance.",
"Chọc hút bằng kim {G} G dưới hướng dẫn siêu âm."
],
"result": [
"{vol} ml of {pus|cloudy fluid|clear fluid} removed, sample sent for culture.",
"Hút {vol} ml {mủ|dịch đục|dịch trong}, đã gửi mẫu cấy."
]
},
"drop": [],
"end": [
[
"Aspiration of a collection at {level}, {vol} ml.",
"Chọc hút ổ tụ dịch tại {level}, {vol} ml."
]
]
},
{
"id": "transrectal",
"exam": "ir",
"name": [
"Transrectal drainage of a pelvic abscess",
"Dẫn lưu áp xe tiểu khung qua trực tràng"
],
"set": {
"procedure": [
"Deep pelvic abscess {size} mm behind the bladder, no safe transabdominal window. Transrectal access under {transrectal ultrasound and fluoroscopic|ultrasound} guidance; {F} F catheter placed.",
"Áp xe tiểu khung sâu {size} mm sau bàng quang, không có cửa sổ an toàn qua thành bụng. Đường vào qua trực tràng dưới hướng dẫn {siêu âm qua trực tràng và màn tăng sáng|siêu âm}; đặt ống {F} F."
],
"result": [
"{vol} ml of pus drained, sample sent for culture. Catheter fixed to the buttock.",
"Dẫn lưu {vol} ml mủ, đã gửi mẫu cấy. Cố định ống vào mông."
]
},
"drop": [],
"end": [
[
"Transrectal drainage of a pelvic abscess with a {F} F catheter. Daily output; remove when output is low and the child is well.",
"Dẫn lưu áp xe tiểu khung qua trực tràng bằng ống {F} F. Ghi lượng dịch hằng ngày; rút khi dịch ít và trẻ khỏe."
]
]
},
{
"id": "check",
"exam": "ir",
"name": [
"Catheter check before removal",
"Kiểm tra ống trước khi rút"
],
"set": {
"procedure": [
"Ultrasound {and contrast injection through the catheter|only} on day {n} after drainage.",
"Siêu âm {và bơm thuốc cản quang qua ống|đơn thuần} ngày thứ {n} sau dẫn lưu."
],
"result": [
"{Residual cavity under {size} mm, no fistula; catheter removed|Residual collection {size} mm; catheter repositioned or upsized to {F} F|Fistula to the bowel; catheter left in place}.",
"{Khoang còn lại dưới {size} mm, không rò; đã rút ống|Ổ tụ dịch còn {size} mm; đã chỉnh vị trí hoặc thay ống lớn hơn {F} F|Có rò thông ruột; giữ nguyên ống}."
]
},
"drop": [],
"end": [
[
"{Catheter removed|Catheter adjusted|Catheter kept because of a fistula}.",
"{Đã rút ống|Đã chỉnh ống|Giữ ống vì có rò}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Walled collection, usually over 3 cm, that does not respond to antibiotics.",
"Ổ tụ dịch có vỏ, thường trên 3 cm, không đáp ứng kháng sinh."
]
},
{
"kind": "epi",
"text": [
"Appendicitis is the most frequent reason for abdominal drainage in paediatric intervention.",
"Viêm ruột thừa là lý do thường gặp nhất của dẫn lưu ổ bụng trong can thiệp nhi khoa."
],
"ref": "14767853",
"quote": "the most frequent indication for abdominal drainage encountered in pediatric interventional radiology"
},
{
"kind": "trap",
"text": [
"Check clotting and platelets, and look for bowel on the path with compression.",
"Kiểm tra đông máu, tiểu cầu, và ấn đầu dò để tìm quai ruột trên đường chọc."
]
},
{
"kind": "next",
"text": [
"Remove the catheter when the output is under 10 to 20 ml a day, the child is well and the cavity has closed.",
"Rút ống khi dịch dưới 10 đến 20 ml mỗi ngày, trẻ ổn và ổ tụ dịch đã xẹp."
]
},
{
"kind": "epi",
"text": [
"Percutaneous abscess drainage succeeds in 85 to 90% of children.",
"Dẫn lưu áp xe qua da thành công ở 85 đến 90% trẻ."
],
"ref": "15143225",
"quote": "the frequency of successful treatment with percutaneous abscess drainage in children is 85%-90%, similar to that in adults."
},
{
"kind": "next",
"text": [
"Deep pelvic, subphrenic or epigastric abscesses can be drained by transrectal, transgluteal, intercostal or transhepatic routes.",
"Áp xe sâu ở tiểu khung, dưới hoành hoặc thượng vị có thể dẫn lưu qua trực tràng, qua mông, liên sườn hoặc xuyên gan."
],
"ref": "15143225",
"quote": "Abscesses in locations that are difficult to access, such as those deep in the pelvis, subphrenic regions, or epigastric region, can be drained by using the appropriate approach-transrectal, transgluteal, intercostal, or transhepatic."
},
{
"kind": "cut",
"text": [
"Transrectal drainage was technically successful in 98.6%.",
"Dẫn lưu qua trực tràng thành công về kỹ thuật 98,6%."
],
"ref": "38320598",
"quote": "Technical success was achieved in 68 of 69 TRD procedures (98.6%)."
},
{
"kind": "epi",
"text": [
"The transrectal catheter stayed a median of 4 days.",
"Ống dẫn lưu qua trực tràng lưu trung vị 4 ngày."
],
"ref": "38320598",
"quote": "The TRD catheter dwell time ranged from 0 to 10 days (median, 4.0)."
},
{
"kind": "next",
"text": [
"A standard drainage protocol cut IR procedures from 2.4 to 1.3 per patient.",
"Quy trình dẫn lưu chuẩn giảm số thủ thuật can thiệp từ 2,4 xuống 1,3 lần mỗi bệnh nhân."
],
"ref": "33143877",
"quote": "Following protocol implementation, total number of IR procedures decreased from 2.4 to 1.3 per patient (p = 0.004)."
},
{
"kind": "ddx",
"text": [
"Phlegmon without a liquid cavity (antibiotics only), infected haematoma, bowel loop or fluid-filled bladder mistaken for a collection.",
"Đám quánh chưa hóa lỏng (chỉ cần kháng sinh), tụ máu nhiễm trùng, quai ruột hoặc bàng quang đầy dịch bị nhầm là ổ tụ dịch."
]
}
],
"see": []
},
{
"id": "ir-chestdrain",
"region": "intervention",
"urgent": 2,
"name": [
"Chest drain",
"Dẫn lưu màng phổi"
],
"also": "mủ màng phổi; urokinase; tràn khí",
"fig": "empyema chest drain children fibrinolytic",
"variants": [
{
"id": "drain",
"exam": "ir",
"name": [
"Drain placed",
"Đặt ống dẫn lưu"
],
"set": {
"procedure": [
"Ultrasound-guided puncture in the {side} {midaxillary|posterior axillary} line, intercostal space {n}, above the rib. {F} F catheter by the Seldinger technique.",
"Chọc dưới hướng dẫn siêu âm ở đường nách {giữa|sau} bên {side}, khoang liên sườn {n}, sát bờ trên xương sườn. Đặt ống {F} F theo kỹ thuật Seldinger."
],
"result": [
"{vol} ml of {clear fluid|pus|cloudy fluid|air} drained, samples sent. {No fibrinolytic given|First dose of fibrinolytic given}.",
"Dẫn lưu {vol} ml {dịch trong|mủ|dịch đục|khí}, đã gửi xét nghiệm. {Chưa dùng tiêu sợi huyết|Đã bơm liều tiêu sợi huyết đầu tiên}."
],
"complication": [
"No pneumothorax on the check film.",
"Phim kiểm tra không có tràn khí."
]
},
"drop": [],
"end": [
[
"{side} pleural drain {F} F placed under ultrasound guidance.",
"Đặt dẫn lưu màng phổi {side} {F} F dưới hướng dẫn siêu âm."
]
]
},
{
"id": "urokinase",
"exam": "ir",
"name": [
"Fibrinolytic course for empyema",
"Liệu trình tiêu sợi huyết cho mủ màng phổi"
],
"set": {
"procedure": [
"Septated effusion on ultrasound. Urokinase dose {n} of {dose} through the {F} F drain, clamped for 4 hours, then free drainage.",
"Tràn dịch có vách trên siêu âm. Bơm urokinase liều {n} trong {dose} liều qua ống {F} F, kẹp 4 giờ rồi mở dẫn lưu."
],
"result": [
"Output {vol} ml in 24 hours. Ultrasound: {residual collection reduced|residual loculated collection {size} mm}.",
"Dịch ra {vol} ml trong 24 giờ. Siêu âm: {ổ dịch còn lại giảm|còn ổ dịch khu trú {size} mm}."
]
},
"drop": [],
"end": [
[
"{Good response to fibrinolytics|Residual loculated collection after fibrinolytics; discuss a second drain or surgery}.",
"{Đáp ứng tốt với tiêu sợi huyết|Còn ổ dịch khu trú sau tiêu sợi huyết; bàn đặt ống thứ hai hoặc phẫu thuật}."
]
]
},
{
"id": "pneumothorax",
"exam": "ir",
"name": [
"Drain for pneumothorax",
"Dẫn lưu tràn khí màng phổi"
],
"set": {
"procedure": [
"{side} pneumothorax. {F} F catheter in the {second intercostal space, midclavicular line|fourth or fifth intercostal space, midaxillary line} by the Seldinger technique.",
"Tràn khí màng phổi {side}. Đặt ống {F} F ở {khoang liên sườn 2 đường giữa đòn|khoang liên sườn 4 hoặc 5 đường nách giữa} theo kỹ thuật Seldinger."
],
"result": [
"Air drained, underwater seal bubbling. Lung {re-expanded|partly re-expanded} on the check film.",
"Khí thoát ra, bình dẫn lưu sủi bọt. Phổi {nở hoàn toàn|nở một phần} trên phim kiểm tra."
]
},
"drop": [],
"end": [
[
"{side} pneumothorax drained, lung {re-expanded|partly re-expanded}.",
"Đã dẫn lưu tràn khí màng phổi {side}, phổi {nở hoàn toàn|nở một phần}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Large or complex effusion with breathing difficulty or continuing fever.",
"Tràn dịch nhiều hoặc phức tạp gây khó thở hoặc còn sốt."
]
},
{
"kind": "epi",
"text": [
"Image-guided drainage was successful in 94% of cases in one series.",
"Dẫn lưu dưới hướng dẫn hình ảnh thành công 94% trong một loạt ca."
],
"ref": "7587425",
"quote": "Drainage was successful in 111 cases (94%)."
},
{
"kind": "trap",
"text": [
"Stop drainage for a while after a large volume, to avoid re-expansion oedema.",
"Tạm kẹp ống sau khi ra nhiều dịch để tránh phù phổi do tái nở."
]
},
{
"kind": "next",
"text": [
"Thoracoscopy when drainage and fibrinolytics fail.",
"Nội soi lồng ngực khi dẫn lưu và tiêu sợi huyết thất bại."
]
},
{
"kind": "next",
"text": [
"Drain plus urokinase works as well as thoracoscopic surgery first line for septated effusion.",
"Dẫn lưu kèm urokinase hiệu quả tương đương phẫu thuật nội soi lồng ngực khi điều trị đầu tay tràn dịch có vách."
],
"ref": "25349313",
"quote": "Drainage plus urokinase instillation is as effective as video-assisted thoracoscopic surgery as first-line treatment of septated PPE in children."
},
{
"kind": "epi",
"text": [
"Hospital stay after urokinase or surgery was the same, a median of 6 days.",
"Thời gian nằm viện sau urokinase hay phẫu thuật như nhau, trung vị 6 ngày."
],
"ref": "16675783",
"quote": "No significant difference was found in length of hospital stay after intervention between the two groups: VATS (median [range], 6 [3-16] d) versus urokinase (6 [4-25] d)"
},
{
"kind": "trap",
"text": [
"Re-intervention was less frequent after thoracoscopic surgery.",
"Can thiệp lại ít hơn sau phẫu thuật nội soi lồng ngực."
],
"ref": "31130425",
"quote": "Need for re-intervention was significantly lower in the VATS group (RR 0.55 [CI: 0.34-0.88], p = 0.01; I^2^ = 14.4%; p = 0.3)."
},
{
"kind": "trap",
"text": [
"Ultrasound features did not predict repeat intervention.",
"Đặc điểm siêu âm không dự báo được can thiệp lại."
],
"ref": "35438254",
"quote": "A repeat intervention was not associated with any objective sonographic variable."
},
{
"kind": "epi",
"text": [
"An ultrasound-guided pigtail drain succeeded in 93% after a single drain.",
"Ống đuôi heo dưới hướng dẫn siêu âm thành công 93% sau một lần đặt."
],
"ref": "29951836",
"quote": "Treatment was successful in 93% of patients after a single drain (98.2% success with 2 or 3 drains)."
},
{
"kind": "ddx",
"text": [
"Simple effusion (may need no drain), lung abscess or necrotising pneumonia next to the pleura (do not drain the lung), and diaphragmatic hernia on the left in a newborn.",
"Tràn dịch đơn thuần (có thể không cần dẫn lưu), áp xe phổi hoặc viêm phổi hoại tử sát màng phổi (không dẫn lưu vào phổi), và thoát vị hoành trái ở trẻ sơ sinh."
]
}
],
"see": []
},
{
"id": "ir-sclerotherapy",
"region": "intervention",
"urgent": 1,
"name": [
"Sclerotherapy of a venous or lymphatic malformation",
"Tiêm xơ dị dạng tĩnh mạch, bạch mạch"
],
"also": "sclerotherapy; bleomycin; doxycycline; STS",
"fig": "sclerotherapy venous malformation children",
"variants": [
{
"id": "venous",
"exam": "ir",
"name": [
"Venous malformation",
"Dị dạng tĩnh mạch"
],
"set": {
"procedure": [
"Direct puncture of the malformation at {level} with {n} needles under ultrasound guidance. Contrast injection: drainage type Puig {I|II|III|IV}. {No outflow control|Manual compression|Tourniquet} during injection.",
"Chọc trực tiếp dị dạng tại {level} bằng {n} kim dưới hướng dẫn siêu âm. Bơm thuốc cản quang: dẫn lưu Puig loại {I|II|III|IV}. {Không cần kiểm soát dẫn lưu|Ép bằng tay|Garô} khi bơm thuốc."
],
"result": [
"{Sodium tetradecyl sulfate foam|Polidocanol foam|Bleomycin} {vol} ml injected, within the weight-based limit. No extravasation.",
"Bơm {bọt natri tetradecyl sulfat|bọt polidocanol|bleomycin} {vol} ml, trong giới hạn liều theo cân nặng. Không thoát thuốc ra ngoài."
],
"complication": [
"Skin and distal circulation normal at the end.",
"Cuối thủ thuật, da và tuần hoàn ngoại vi bình thường."
]
},
"drop": [],
"end": [
[
"Sclerotherapy of a venous malformation at {level}, session {n2}. Next review in {4|6|8} weeks.",
"Tiêm xơ dị dạng tĩnh mạch vùng {level}, đợt {n2}. Tái khám sau {4|6|8} tuần."
]
]
},
{
"id": "lymphatic",
"exam": "ir",
"name": [
"Lymphatic malformation",
"Dị dạng bạch mạch"
],
"set": {
"procedure": [
"Puncture of {n} cysts at {level} under ultrasound guidance, {needles|pigtail catheter}. {vol} ml of {clear|bloody} fluid removed.",
"Chọc {n} nang tại {level} dưới hướng dẫn siêu âm, dùng {kim|ống đuôi heo}. Hút {vol} ml dịch {trong|lẫn máu}."
],
"result": [
"{Doxycycline|Bleomycin|Sodium tetradecyl sulfate} {dose} mg injected, within the weight-based limit, dwell time {time2} minutes.",
"Bơm {doxycycline|bleomycin|natri tetradecyl sulfat} {dose} mg, trong giới hạn liều theo cân nặng, lưu {time2} phút."
]
},
"drop": [],
"end": [
[
"Sclerotherapy of a {macrocystic|mixed} lymphatic malformation at {level}, session {n2}.",
"Tiêm xơ dị dạng bạch mạch thể {nang lớn|hỗn hợp} vùng {level}, đợt {n2}."
]
]
},
{
"id": "macrocystic",
"exam": "ir",
"name": [
"Macrocystic lymphatic malformation, doxycycline",
"Dị dạng bạch mạch nang lớn, doxycyclin"
],
"set": {
"procedure": [
"{n} cysts at {level} punctured under ultrasound guidance, {vol} ml of fluid aspirated. Contrast fills the cysts without venous drainage.",
"Chọc {n} nang tại {level} dưới hướng dẫn siêu âm, hút {vol} ml dịch. Thuốc cản quang lấp đầy nang, không dẫn lưu tĩnh mạch."
],
"result": [
"Doxycycline {d} mg injected{; catheter left for repeat doses|; no catheter left}.",
"Bơm doxycyclin {d} mg{; để lại ống để bơm các liều tiếp|; không để lại ống}."
]
},
"drop": [],
"end": [
[
"Sclerotherapy of a macrocystic lymphatic malformation at {level}, session {n2}.",
"Tiêm xơ dị dạng bạch mạch nang lớn vùng {level}, đợt {n2}."
]
]
},
{
"id": "follow-up",
"exam": "us-soft",
"name": [
"Ultrasound after sclerotherapy",
"Siêu âm sau tiêm xơ"
],
"set": {
"mass": [
"Malformation at {level} now {size} mm, {smaller than|similar to} before treatment on {date}; {mostly solid and fibrotic|residual cysts up to {size2} mm}.",
"Dị dạng tại {level} nay {size} mm, {nhỏ hơn|tương tự} trước điều trị ngày {date}; {chủ yếu mô xơ đặc|còn nang tới {size2} mm}."
]
},
"drop": [],
"end": [
[
"{Good response; further session not needed now|Residual cysts; another session can be planned}.",
"{Đáp ứng tốt; hiện chưa cần đợt tiếp|Còn nang; có thể lên kế hoạch đợt tiếp}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Plan it in a multidisciplinary meeting, with MRI and clotting tests.",
"Lập kế hoạch qua hội chẩn đa chuyên khoa, có CHT và xét nghiệm đông máu."
]
},
{
"kind": "epi",
"text": [
"Head and neck lymphatic malformations: complete cure in about half, 53% of macrocystic and 35% of microcystic lesions.",
"Dị dạng bạch mạch đầu cổ: khỏi hoàn toàn khoảng một nửa, 53% ở thể nang lớn và 35% ở thể nang nhỏ."
],
"ref": "31734224",
"quote": "The overall rate of complete cure of any pathologic type of LM after percutaneous sclerotherapy with any agent was 50.5% … Macrocystic lesions had a cure rate of 53.1% compared with cure rates of 35.1% for microcystic lesions"
},
{
"kind": "trap",
"text": [
"Swelling near the airway peaks after hours: plan observation. Look up the dose limit of each drug every time.",
"Sưng nề gần đường thở tăng tối đa sau nhiều giờ: phải lên kế hoạch theo dõi. Luôn tra giới hạn liều của từng thuốc."
]
},
{
"kind": "next",
"text": [
"Pain relief, compression garment for venous lesions, clinical and ultrasound review.",
"Giảm đau, băng ép với tổn thương tĩnh mạch, khám và siêu âm lại."
]
},
{
"kind": "trap",
"text": [
"Permanent morbidity after sclerotherapy was 1.2%, with no deaths.",
"Biến chứng vĩnh viễn sau tiêm xơ là 1,2%, không tử vong."
],
"ref": "31734224",
"quote": "Overall permanent morbidity or mortality was 1.2% (95% confidence interval, 0.4%-2.0%) with no deaths."
},
{
"kind": "epi",
"text": [
"Macrocystic lesions resolved in 95.2%, more than microcystic or mixed lesions.",
"Tổn thương nang lớn hết 95,2%, nhiều hơn thể nang nhỏ hay hỗn hợp."
],
"ref": "25887132",
"quote": "macrocystic lesions were found to have a significantly higher resolution rate (95.2%) than microcystic or mixed lesions (p < 0.05)."
},
{
"kind": "cut",
"text": [
"Doxycycline gave an excellent response in 14 of 16 macrocystic and 4 of 7 microcystic lesions.",
"Doxycyclin cho đáp ứng rất tốt ở 14/16 tổn thương nang lớn và 4/7 nang nhỏ."
],
"ref": "22648390",
"quote": "Clinical follow-up showed excellent response in 14/16 children with macrocystic LMs, 21/27 children with combined LMs and 4/7 children with microcystic LMs."
},
{
"kind": "next",
"text": [
"Bleomycin seemed most effective for pure lymphatic malformations.",
"Bleomycin có vẻ hiệu quả nhất với dị dạng bạch mạch đơn thuần."
],
"ref": "33051716",
"quote": "Bleomycin is the most frequently used agent in this clinic and seemed most effective for pure LMs."
},
{
"kind": "trap",
"text": [
"Complications followed 10% of sessions for head and neck venous malformations.",
"Biến chứng gặp ở 10% số lần tiêm xơ dị dạng tĩnh mạch đầu cổ."
],
"ref": "25731642",
"quote": "Complications occurred in 13 patients (17.3 %) and in 15 sessions (10.0 %); 3 complications required extensive postprocedural treatment and caused permanent morbidity, whereas 12 received conservative treatment."
},
{
"kind": "ddx",
"text": [
"Check the diagnosis before treating: infantile or congenital haemangioma and arteriovenous malformation (fast flow) are not treated with sclerotherapy, and a soft tissue sarcoma can look like a malformation.",
"Xác định chẩn đoán trước khi điều trị: u máu trẻ nhỏ hoặc u máu bẩm sinh và dị dạng động tĩnh mạch (dòng chảy nhanh) không điều trị bằng tiêm xơ, và sarcoma mô mềm có thể giống dị dạng."
]
}
],
"see": []
},
{
"id": "ir-access",
"region": "intervention",
"urgent": 1,
"name": [
"Central venous access, PICC",
"Đặt catheter tĩnh mạch trung tâm, PICC"
],
"also": "đường truyền trung tâm; port",
"fig": "PICC tip position children",
"variants": [
{
"id": "picc",
"exam": "ir",
"name": [
"Catheter placed",
"Đã đặt catheter"
],
"set": {
"procedure": [
"{side} {basilic|cephalic|internal jugular|femoral|great saphenous} vein punctured under ultrasound guidance, first pass {yes|no}. {F} F {single|double}-lumen catheter, {len} cm in the vein.",
"Chọc tĩnh mạch {nền|đầu|cảnh trong|đùi|hiển lớn} {side} dưới hướng dẫn siêu âm, {thành công ngay lần đầu|phải chọc nhiều lần}. Catheter {F} F {một|hai} nòng, chiều dài trong lòng mạch {len} cm."
],
"result": [
"Tip at the {junction of the superior vena cava and right atrium|inferior vena cava above the diaphragm}, confirmed by {fluoroscopy|ultrasound|radiograph}. Free blood return.",
"Đầu catheter ở {chỗ nối tĩnh mạch chủ trên và nhĩ phải|tĩnh mạch chủ dưới trên cơ hoành}, xác nhận bằng {màn tăng sáng|siêu âm|X-quang}. Máu trào ngược tốt."
]
},
"drop": [],
"end": [
[
"{side} central venous catheter in correct position, ready for use.",
"Catheter tĩnh mạch trung tâm {side} đúng vị trí, có thể sử dụng."
]
]
},
{
"id": "neonate",
"exam": "ir",
"name": [
"Neonatal PICC",
"PICC sơ sinh"
],
"set": {
"procedure": [
"{side} {basilic|saphenous|axillary} vein, {1|2} F catheter, {len} cm inserted.",
"Tĩnh mạch {nền|hiển|nách} {side}, catheter {1|2} F, đưa vào {len} cm."
],
"result": [
"Tip {in the superior vena cava outside the heart|in the inferior vena cava above the liver}, checked by {ultrasound|radiograph}.",
"Đầu catheter {ở tĩnh mạch chủ trên, ngoài tim|ở tĩnh mạch chủ dưới trên gan}, kiểm tra bằng {siêu âm|X-quang}."
]
},
"drop": [],
"end": [
[
"Neonatal PICC with the tip outside the heart.",
"PICC sơ sinh, đầu catheter ở ngoài tim."
]
]
},
{
"id": "port",
"exam": "ir",
"name": [
"Implantable port",
"Buồng tiêm truyền dưới da"
],
"set": {
"procedure": [
"{Right|Left} internal jugular vein punctured under ultrasound guidance, tunnel to a port pocket on the {right|left} chest wall. {F} F catheter.",
"Chọc tĩnh mạch cảnh trong {phải|trái} dưới hướng dẫn siêu âm, tạo đường hầm đến túi buồng tiêm ở thành ngực {phải|trái}. Catheter {F} F."
],
"result": [
"Tip at the junction of the superior vena cava and right atrium on fluoroscopy. Port flushes and aspirates well; needle left in place {yes|no}.",
"Đầu catheter ở chỗ nối tĩnh mạch chủ trên và nhĩ phải trên màn tăng sáng. Buồng tiêm bơm và hút tốt; {có|không} để lại kim."
]
},
"drop": [],
"end": [
[
"Implantable port placed, tip in correct position, ready for use.",
"Đã đặt buồng tiêm truyền dưới da, đầu catheter đúng vị trí, có thể sử dụng."
]
]
},
{
"id": "malposition",
"exam": "xr-chest",
"name": [
"Catheter tip check on radiograph",
"Kiểm tra đầu catheter trên X quang"
],
"set": {
"devices": [
"{Central catheter tip projected over the {right atrium|right ventricle}, too deep|Catheter looped in the {neck|arm} veins, tip not central|Tip at the cavoatrial junction}.",
"{Đầu catheter trung tâm chiếu trên {nhĩ phải|thất phải}, quá sâu|Catheter cuộn ở tĩnh mạch {cổ|tay}, đầu không ở trung tâm|Đầu catheter ở chỗ nối tĩnh mạch chủ và nhĩ phải}."
]
},
"drop": [],
"end": [
[
"{Catheter too deep; pull back about {len} cm|Catheter not central; reposition before use|Catheter tip in a good position}.",
"{Catheter quá sâu; rút ra khoảng {len} cm|Catheter không ở trung tâm; chỉnh lại trước khi dùng|Đầu catheter đúng vị trí}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Long treatment, parenteral nutrition, chemotherapy or difficult veins.",
"Điều trị dài ngày, nuôi ăn tĩnh mạch, hóa trị hoặc khó lấy ven."
]
},
{
"kind": "trap",
"text": [
"In a newborn the tip must stay outside the heart: it can perforate and cause tamponade.",
"Ở trẻ sơ sinh, đầu catheter phải nằm ngoài tim: có thể gây thủng và chèn ép tim."
]
},
{
"kind": "next",
"text": [
"Remove it as soon as it is no longer needed.",
"Rút catheter ngay khi không còn cần."
]
},
{
"kind": "trap",
"text": [
"Before tamponade, radiographs showed the tip over the heart in 83%.",
"Trước khi chèn ép tim, X quang cho thấy đầu catheter nằm trên bóng tim ở 83%."
],
"ref": "20713221",
"quote": "Radiographs obtained before diagnosis demonstrated CVC tip to be overlying the cardiac silhouette in 5 patients (83%)."
},
{
"kind": "next",
"text": [
"Think of it in any infant with a central line and sudden breathing difficulty or collapse.",
"Cần nghĩ đến ở mọi nhũ nhi có catheter trung tâm bị khó thở hoặc trụy tuần hoàn đột ngột."
],
"ref": "20713221",
"quote": "This diagnosis should be considered in any infant with a CVC who experiences acute respiratory distress or cardiovascular collapse."
},
{
"kind": "cut",
"text": [
"Point-of-care ultrasound placed the tip more accurately than chest radiographs and found effusion faster.",
"Siêu âm tại giường xác định đầu catheter chính xác hơn X quang ngực và phát hiện tràn dịch nhanh hơn."
],
"ref": "38027292",
"quote": "Compared with chest radiography, point-of-care ultrasound is more accurate for CVC tip positioning and can detect PCE more quickly."
},
{
"kind": "epi",
"text": [
"80% of catheter pericardial effusions appeared within 4 days of insertion.",
"80% tràn dịch màng ngoài tim do catheter xuất hiện trong 4 ngày đầu sau đặt."
],
"ref": "38027292",
"quote": "The incidence of CVC-associated PCE was 0.65%, and 80% of PCE cases occurred within 4 days of CVC."
},
{
"kind": "cut",
"text": [
"Non-central tip positions carried more complications than central ones.",
"Đầu catheter không ở trung tâm có nhiều biến chứng hơn đầu ở trung tâm."
],
"ref": "23549677",
"quote": "In adjusted analysis, all noncentral PICC tip locations-midline (IRR 4.59, 95% CI, 3.69-5.69), midclavicular (2.15; 1.54-2.98), and other (3.26; 1.72-6.15)-compared with central tip location were associated with an increased risk of complications."
},
{
"kind": "epi",
"text": [
"Catheter-related venous thrombosis occurred in 3.2%.",
"Huyết khối tĩnh mạch liên quan catheter gặp ở 3,2%."
],
"ref": "25646197",
"quote": "Thirty-six were complicated by venous thrombosis (3.2%) yielding a rate of 0.3 events per 1000 catheter-days."
},
{
"kind": "epi",
"text": [
"Catheter-related bloodstream infection was the most common port infection (17.0%).",
"Nhiễm khuẩn huyết liên quan catheter là nhiễm trùng buồng tiêm thường gặp nhất (17,0%)."
],
"ref": "35801731",
"quote": "Among the infection factors, catheter-related blood stream infection accounted for the highest proportion in 31 cases (17.0%), and Staphylococcus epidermidis was the most common pathogen."
},
{
"kind": "ddx",
"text": [
"Tip in the azygos vein, a persistent left superior vena cava, or an arterial position (pulsatile flow, wrong course on the radiograph).",
"Đầu catheter vào tĩnh mạch đơn, tĩnh mạch chủ trên trái tồn tại, hoặc nằm trong động mạch (máu chảy theo nhịp đập, hướng đi bất thường trên X quang)."
]
}
],
"see": [
"36220149"
]
},
{
"id": "ir-biopsy",
"region": "intervention",
"urgent": 1,
"name": [
"Image-guided biopsy",
"Sinh thiết dưới hướng dẫn hình ảnh"
],
"also": "sinh thiết gan; sinh thiết thận; sinh thiết u",
"fig": "percutaneous biopsy children ultrasound guided",
"variants": [
{
"id": "biopsy",
"exam": "ir",
"name": [
"Biopsy",
"Sinh thiết"
],
"set": {
"consent": [
"Platelets {plt} G/L, INR {inr}, blood pressure controlled.",
"Tiểu cầu {plt} G/L, INR {inr}, huyết áp ổn định."
],
"procedure": [
"Coaxial {G} G needle into the {liver|{side} kidney|mass at {level}} under ultrasound guidance, {n} cores of {len} mm.",
"Kim đồng trục {G} G vào {gan|thận {side}|khối tại {level}} dưới hướng dẫn siêu âm, lấy {n} mẫu dài {len} mm."
],
"result": [
"Samples sent for histology{| and fresh tissue for molecular tests}. {Track plugged with gelatin|Track not plugged}.",
"Gửi mẫu giải phẫu bệnh{| và mô tươi để xét nghiệm phân tử}. {Có|Không} bít đường chọc bằng gelatin."
],
"complication": [
"Ultrasound after 10 minutes: {no haematoma|haematoma {size} mm}.",
"Siêu âm sau 10 phút: {không có tụ máu|tụ máu {size} mm}."
]
},
"drop": [],
"end": [
[
"Ultrasound-guided biopsy of the {liver|{side} kidney|mass at {level}}. Bed rest and monitoring for {4|6|24} hours.",
"Sinh thiết {gan|thận {side}|khối tại {level}} dưới hướng dẫn siêu âm. Nằm nghỉ và theo dõi {4|6|24} giờ."
]
]
},
{
"id": "liver-tx",
"exam": "ir",
"name": [
"Liver biopsy after transplant",
"Sinh thiết gan sau ghép"
],
"set": {
"consent": [
"Platelets {plt} G/L, INR {inr}. Doppler before: hepatic artery and portal vein patent.",
"Tiểu cầu {plt} G/L, INR {inr}. Doppler trước thủ thuật: động mạch gan và tĩnh mạch cửa thông."
],
"procedure": [
"{G} G coaxial needle into the {left lateral segment graft|right lobe} through a {subxiphoid|intercostal} approach, avoiding the hilum and bile ducts; {n} cores.",
"Kim đồng trục {G} G vào {gan ghép phân thùy bên trái|thùy phải} qua đường {dưới mũi ức|liên sườn}, tránh rốn gan và đường mật; lấy {n} mẫu."
],
"complication": [
"Ultrasound after 10 minutes: {no haematoma or free fluid|small subcapsular haematoma {size} mm}.",
"Siêu âm sau 10 phút: {không tụ máu, không dịch tự do|tụ máu dưới bao nhỏ {size} mm}."
]
},
"drop": [],
"end": [
[
"Ultrasound-guided biopsy of the liver graft. Watch for bleeding and bile leak.",
"Sinh thiết gan ghép dưới hướng dẫn siêu âm. Theo dõi chảy máu và rò mật."
]
]
},
{
"id": "kidney",
"exam": "ir",
"name": [
"Renal biopsy",
"Sinh thiết thận"
],
"set": {
"consent": [
"Platelets {plt} G/L, INR {inr}, blood pressure {controlled|high, treated before the procedure}.",
"Tiểu cầu {plt} G/L, INR {inr}, huyết áp {ổn định|cao, đã điều trị trước thủ thuật}."
],
"procedure": [
"Prone, {G} G automated needle into the lower pole of the {side} kidney under ultrasound guidance, {n} cores; {cortex seen in the samples|samples to be checked by the pathologist}.",
"Nằm sấp, kim tự động {G} G vào cực dưới thận {side} dưới hướng dẫn siêu âm, lấy {n} mẫu; {thấy vỏ thận trong mẫu|chờ nhà giải phẫu bệnh kiểm tra mẫu}."
],
"complication": [
"{No perirenal haematoma|Small perirenal haematoma {size} mm}; no flow abnormality on colour Doppler.",
"{Không tụ máu quanh thận|Tụ máu quanh thận nhỏ {size} mm}; Doppler màu không có bất thường dòng chảy."
]
},
"drop": [],
"end": [
[
"Ultrasound-guided biopsy of the {side} kidney. Bed rest, check urine and blood pressure for 6 hours.",
"Sinh thiết thận {side} dưới hướng dẫn siêu âm. Nằm nghỉ, theo dõi nước tiểu và huyết áp 6 giờ."
]
]
},
{
"id": "bleed",
"exam": "ir",
"name": [
"Bleeding after biopsy",
"Chảy máu sau sinh thiết"
],
"set": {
"result": [
"{Haemoglobin fell by {d} g/dL|Child became pale with tachycardia} {n} hours after biopsy.",
"{Hemoglobin giảm {d} g/dL|Trẻ xanh tái, mạch nhanh} {n} giờ sau sinh thiết."
],
"complication": [
"Ultrasound: {haematoma {size} mm with free fluid|active flow at the biopsy track on Doppler}. {Transfusion given|Angiography arranged}.",
"Siêu âm: {tụ máu {size} mm kèm dịch tự do|có dòng chảy tại đường sinh thiết trên Doppler}. {Đã truyền máu|Đã sắp xếp chụp mạch}."
]
},
"drop": [],
"end": [
[
"Bleeding after biopsy{; angiography and embolisation if bleeding continues|; managed with transfusion and observation}.",
"Chảy máu sau sinh thiết{; chụp mạch và nút mạch nếu còn chảy máu|; điều trị bằng truyền máu và theo dõi}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"The question for the pathologist should be clear before the needle goes in.",
"Cần xác định rõ câu hỏi cho nhà giải phẫu bệnh trước khi chọc kim."
]
},
{
"kind": "epi",
"text": [
"Overall bleeding after image-guided liver biopsy was below 2% in this review.",
"Tỷ lệ chảy máu chung sau sinh thiết gan dưới hướng dẫn hình ảnh dưới 2% trong bài tổng quan này."
],
"ref": "30644369",
"quote": "The overall rate of bleeding was, however, found to be less than 2%."
},
{
"kind": "trap",
"text": [
"For a possible cancer, the treating centre decides on the path of the needle.",
"Khi nghi ung thư, trung tâm điều trị quyết định đường chọc."
]
},
{
"kind": "next",
"text": [
"Fever, pain or a falling blood count: repeat the ultrasound at once.",
"Sốt, đau hoặc tụt huyết sắc tố: siêu âm lại ngay."
]
},
{
"kind": "epi",
"text": [
"After liver biopsy, 3.3% needed transfusion.",
"Sau sinh thiết gan, 3,3% cần truyền máu."
],
"ref": "23799457",
"quote": "Nine (4.2%) experienced a decrease in hemoglobin >2 g/dL, 7 required transfusion (3.3%), and 1 patient died (0.5%)."
},
{
"kind": "trap",
"text": [
"Younger age and lower haematocrit predicted bleeding; number of passes and coagulopathy did not.",
"Tuổi nhỏ và hematocrit thấp dự báo chảy máu; số lần chọc và rối loạn đông máu thì không."
],
"ref": "23799457",
"quote": "Younger age (1.8 vs 84 months, P = 0.05) and lower preprocedural hematocrit (29.3 vs 34.3, P = 0.05) predicted bleeding complications, whereas the number of biopsies, comorbid conditions, and coagulopathy did not."
},
{
"kind": "trap",
"text": [
"19.2% of liver biopsies were insufficient for a final diagnosis.",
"19,2% mẫu sinh thiết gan không đủ để chẩn đoán xác định."
],
"ref": "23799457",
"quote": "Sixty-three (19.2%) biopsies were insufficient for definitive histologic evaluation on initial biopsy in 57 patients."
},
{
"kind": "trap",
"text": [
"Routine ultrasound after biopsy has low sensitivity for bleeding.",
"Siêu âm thường quy sau sinh thiết có độ nhạy thấp với chảy máu."
],
"ref": "32789753",
"quote": "The sensitivity and PPV of post-procedure US in detecting post-procedural hemorrhage are low."
},
{
"kind": "epi",
"text": [
"Major renal biopsy complications: haematoma needing transfusion 2.0%, abscess 0.5%, arteriovenous fistula 0.5%.",
"Biến chứng nặng sau sinh thiết thận: tụ máu cần truyền máu 2,0%, áp xe 0,5%, thông động tĩnh mạch 0,5%."
],
"ref": "31728747",
"quote": "The major complications were perirenal hematoma requiring blood transfusion (4 cases, 2.0%), followed by perirenal abscess (1 case, 0.5%) and arteriovenous fistula (1 case, 0.5%)."
},
{
"kind": "cut",
"text": [
"Core biopsy of paediatric tumours gave a diagnosis in 89.4%, with 2.5% complications.",
"Sinh thiết lõi u trẻ em cho chẩn đoán ở 89,4%, biến chứng 2,5%."
],
"ref": "26589305",
"quote": "Overall, percutaneous core needle biopsy showed a diagnostic yield of 89.4% (95% confidence interval [CI] 85.9-92.2) and an accuracy of 90.9% (CI 87.6-93.6) with a complication rate of 2.5% (CI 1.2-4.6)."
},
{
"kind": "next",
"text": [
"More passes and advanced pathology tests improve the diagnostic yield.",
"Tăng số lần chọc và dùng xét nghiệm giải phẫu bệnh chuyên sâu giúp tăng tỉ lệ chẩn đoán."
],
"ref": "26589305",
"quote": "The use of advanced pathological techniques and an increased number of passes are the two main factors influencing the diagnostic success of biopsies in pediatric tumors."
},
{
"kind": "ddx",
"text": [
"Choose the target: necrotic centre of a tumour gives no diagnosis, so sample the enhancing edge; a vascular lesion such as a haemangioma should not be biopsied blindly.",
"Chọn vị trí: vùng hoại tử trung tâm u không cho chẩn đoán, nên lấy mẫu ở bờ ngấm thuốc; tổn thương mạch máu như u máu không nên sinh thiết mù."
]
}
],
"see": []
},
{
"id": "ir-embolisation",
"region": "intervention",
"urgent": 3,
"name": [
"Embolisation",
"Nút mạch"
],
"also": "nút động mạch phế quản; ho ra máu; chấn thương lách; dị dạng động tĩnh mạch",
"fig": "embolization children angiography",
"variants": [
{
"id": "arterial",
"exam": "ir",
"name": [
"Arterial embolisation",
"Nút động mạch"
],
"set": {
"procedure": [
"{side} femoral artery, {F} F sheath, ultrasound-guided puncture. Angiography of the {bronchial|splenic|hepatic|renal} artery: {hypertrophied vessels with a blush|active bleeding|pseudoaneurysm {d} mm|arteriovenous fistula}.",
"Chọc động mạch đùi {side} dưới siêu âm, ống mở đường {F} F. Chụp động mạch {phế quản|lách|gan|thận}: {mạch phì đại, ngấm thuốc bất thường|đang chảy máu|giả phình {d} mm|thông động tĩnh mạch}."
],
"result": [
"Embolisation with {particles {um} µm|coils|gelatin sponge|glue} through a microcatheter. Final angiogram: abnormal flow stopped, no branch to the spinal cord involved.",
"Nút mạch bằng {hạt {um} µm|coil|gelatin|keo sinh học} qua vi ống thông. Chụp kiểm tra: hết dòng bất thường, không có nhánh nuôi tủy sống liên quan."
],
"complication": [
"Puncture site closed by compression, foot pulses present.",
"Ép tay cầm máu vị trí chọc, mạch bàn chân rõ."
],
"dose": [
"Fluoroscopy time {time} s, dose-area product {dap}, contrast {vol} ml ({mlkg} ml/kg).",
"Thời gian chiếu {time} giây, tích số liều diện tích {dap}, thuốc cản quang {vol} ml ({mlkg} ml/kg)."
]
},
"drop": [],
"end": [
[
"Embolisation of the {bronchial|splenic|hepatic|renal} artery, immediate success.",
"Nút động mạch {phế quản|lách|gan|thận}, thành công ngay."
]
]
},
{
"id": "bronchial",
"exam": "ir",
"name": [
"Bronchial artery embolisation for haemoptysis",
"Nút động mạch phế quản do ho ra máu"
],
"set": {
"consent": [
"Cystic fibrosis with haemoptysis of {vol} ml in 24 hours. CT angiography before the procedure: hypertrophied bronchial arteries on the {right|left|both} side(s).",
"Xơ nang có ho ra máu {vol} ml trong 24 giờ. Chụp CLVT mạch máu trước thủ thuật: động mạch phế quản phì đại bên {phải|trái|hai bên}."
],
"procedure": [
"{side} femoral artery, {F} F sheath. Selective angiography: {n} hypertrophied bronchial arteries with hypervascularity; no spinal artery seen.",
"Động mạch đùi {side}, ống mở đường {F} F. Chụp chọn lọc: {n} động mạch phế quản phì đại tăng sinh mạch; không thấy động mạch tủy sống."
],
"result": [
"Embolisation with particles {um} µm through a microcatheter until stasis.",
"Nút bằng hạt {um} µm qua vi ống thông đến khi ứ đọng."
]
},
"drop": [],
"end": [
[
"Bronchial artery embolisation of {n} vessels for haemoptysis in cystic fibrosis.",
"Nút {n} động mạch phế quản do ho ra máu ở bệnh nhân xơ nang."
]
]
},
{
"id": "jna",
"exam": "ir",
"name": [
"Preoperative embolisation of nasopharyngeal angiofibroma",
"Nút mạch trước mổ u xơ mạch vòm mũi họng"
],
"set": {
"procedure": [
"Angiography of the external carotid arteries: hypervascular tumour fed by the {internal maxillary|ascending pharyngeal} artery{ and branches of the internal carotid|, no internal carotid supply}.",
"Chụp động mạch cảnh ngoài: khối u tăng sinh mạch được nuôi bởi động mạch {hàm trong|hầu lên}{ và nhánh của động mạch cảnh trong|, không có nhánh nuôi từ động mạch cảnh trong}."
],
"result": [
"Feeders embolised with {particles {um} µm|liquid embolic agent}; tumour blush {reduced by most of its volume|partly reduced}.",
"Nút các nhánh nuôi bằng {hạt {um} µm|chất gây tắc dạng lỏng}; vùng ngấm thuốc của u {giảm phần lớn|giảm một phần}."
]
},
"drop": [],
"end": [
[
"Preoperative embolisation of a juvenile nasopharyngeal angiofibroma. Surgery within 24 to 72 hours.",
"Nút mạch trước mổ u xơ mạch vòm mũi họng trẻ vị thành niên. Phẫu thuật trong 24 đến 72 giờ."
]
]
},
{
"id": "splenic",
"exam": "ir",
"name": [
"Splenic artery embolisation after trauma",
"Nút động mạch lách sau chấn thương"
],
"set": {
"consent": [
"Splenic injury with ongoing bleeding despite resuscitation; surgeon agrees.",
"Tổn thương lách còn chảy máu dù đã hồi sức; phẫu thuật viên đồng ý."
],
"procedure": [
"Splenic angiography: {active extravasation from a lower pole branch|pseudoaneurysm {d} mm}.",
"Chụp động mạch lách: {thoát thuốc chủ động từ nhánh cực dưới|giả phình {d} mm}."
],
"result": [
"{Distal|Proximal} embolisation with {coils|gelatin sponge}; spleen still perfused on the final angiogram.",
"Nút {đoạn xa|đoạn gần} bằng {coil|gelatin}; chụp kiểm tra lách vẫn được tưới máu."
]
},
"drop": [],
"end": [
[
"Splenic artery embolisation for continued bleeding; spleen preserved.",
"Nút động mạch lách do còn chảy máu; bảo tồn được lách."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Bleeding that continues in spite of treatment, or a planned vascular lesion.",
"Chảy máu tiếp diễn dù đã điều trị, hoặc tổn thương mạch có kế hoạch."
]
},
{
"kind": "epi",
"text": [
"Bronchial arteries are the source in 90 to 95% of cases of haemoptysis.",
"Động mạch phế quản là nguồn chảy máu ở 90 đến 95% trường hợp ho ra máu."
],
"ref": "39128986",
"quote": "account for 90-95% cases of hemoptysis due to their systemic pressure levels"
},
{
"kind": "trap",
"text": [
"Look for a spinal artery before embolising a bronchial artery. Count contrast and flush volume per kilogram.",
"Tìm động mạch tủy trước khi nút động mạch phế quản. Tính lượng thuốc cản quang và dịch bơm rửa theo cân nặng."
]
},
{
"kind": "next",
"text": [
"Pulses of the limb, temperature and pain every hour at first.",
"Theo dõi mạch chi, nhiệt độ và đau mỗi giờ trong thời gian đầu."
]
},
{
"kind": "epi",
"text": [
"Bronchial arteries cause over 90% of haemoptysis in cystic fibrosis.",
"Động mạch phế quản là nguồn chảy máu ở trên 90% trường hợp ho ra máu trong xơ nang."
],
"ref": "29528824",
"quote": "The bronchial arteries are the culprit vessels in over 90% of cases of hemoptysis."
},
{
"kind": "next",
"text": [
"CT angiography before the procedure helps find the bleeding site and the arteries.",
"Chụp CLVT mạch máu trước thủ thuật giúp xác định vị trí chảy máu và giải phẫu động mạch."
],
"ref": "29528824",
"quote": "Preprocedural noninvasive imaging, specifically computed tomographic angiography, has been repeatedly validated for helping to localize the likely site of bleeding, characterizing pertinent arterial anatomy, and promoting efficient and effective intervention"
},
{
"kind": "cut",
"text": [
"Immediate success of bronchial embolisation was 95%.",
"Tỉ lệ thành công tức thì của nút động mạch phế quản là 95%."
],
"ref": "12091671",
"quote": "The immediate success rate after BAE (ie, no recurrent bleeding within 24 hours) was 95% (36 of 38 BAEs)."
},
{
"kind": "trap",
"text": [
"55% needed more than one embolisation.",
"55% cần nút mạch nhiều hơn một lần."
],
"ref": "12091671",
"quote": "Eleven (55%) patients required more than one BAE, and the median time between first and second embolizations was 4 months (range, 5 days to 61 months)."
},
{
"kind": "trap",
"text": [
"A contrast blush in a stable child with splenic injury does not by itself call for embolisation.",
"Thoát thuốc ở trẻ ổn định bị tổn thương lách tự nó không phải chỉ định nút mạch."
],
"ref": "25827492",
"quote": "Pediatric trauma patients with blunt splenic injuries can be safely managed without SAE and physiologic response and hemodynamic stability should be the primary determinants of appropriate management."
},
{
"kind": "epi",
"text": [
"Splenic embolisation failed in 1.3%.",
"Nút động mạch lách thất bại 1,3%."
],
"ref": "33632588",
"quote": "Average embolization failure was 1.3% (6 failures/456 cases)."
},
{
"kind": "epi",
"text": [
"Embolisation before angiofibroma surgery cut blood loss by a mean of 798 mL.",
"Nút mạch trước mổ u xơ mạch vòm giảm trung bình 798 mL máu mất."
],
"ref": "36789781",
"quote": "This analysis showed a mean reduction in blood loss of 798 mL in the embolized group."
},
{
"kind": "ddx",
"text": [
"In haemoptysis, bleeding may come from non-bronchial systemic arteries or, rarely, pulmonary arteries; in trauma, venous bleeding does not respond to arterial embolisation.",
"Trong ho ra máu, chảy máu có thể từ động mạch hệ thống ngoài phế quản hoặc hiếm khi từ động mạch phổi; trong chấn thương, chảy máu tĩnh mạch không đáp ứng với nút động mạch."
]
}
],
"see": []
},
{
"id": "ir-biliary",
"region": "intervention",
"urgent": 2,
"name": [
"Biliary drainage and dilatation",
"Dẫn lưu và nong đường mật"
],
"also": "PTBD; PTC; hẹp miệng nối sau ghép gan",
"fig": "percutaneous transhepatic biliary drainage children",
"variants": [
{
"id": "ptbd",
"exam": "ir",
"name": [
"Transhepatic drainage",
"Dẫn lưu xuyên gan qua da"
],
"set": {
"procedure": [
"Puncture of a {segment II|segment III|segment VI|segment VII} duct under ultrasound guidance. Cholangiogram: {stricture of the anastomosis|non-anastomotic strictures|stones}, ducts up to {d} mm.",
"Chọc ống mật {hạ phân thùy II|hạ phân thùy III|hạ phân thùy VI|hạ phân thùy VII} dưới hướng dẫn siêu âm. Chụp đường mật: {hẹp miệng nối|hẹp ngoài miệng nối|có sỏi}, đường mật giãn tới {d} mm."
],
"result": [
"{Balloon dilatation to {d2} mm|No dilatation}. {F} F {internal-external|external} catheter placed. Bile {clear|purulent}, sample sent.",
"{Nong bóng tới {d2} mm|Không nong}. Đặt ống {F} F dẫn lưu {trong ngoài|ngoài}. Dịch mật {trong|đục mủ}, đã gửi cấy."
],
"dose": [
"Fluoroscopy time {time} s, dose-area product {dap}.",
"Thời gian chiếu {time} giây, tích số liều diện tích {dap}."
]
},
"drop": [],
"end": [
[
"Percutaneous biliary drainage{| and dilatation of the stricture}. Next cholangiogram in {4|6|8} weeks.",
"Dẫn lưu đường mật qua da{| và nong chỗ hẹp}. Chụp đường mật kiểm tra sau {4|6|8} tuần."
]
]
},
{
"id": "dilatation",
"exam": "ir",
"name": [
"Balloon dilatation series for an anastomotic stricture",
"Nong bóng nhiều đợt hẹp miệng nối mật ruột"
],
"set": {
"procedure": [
"Through the existing {F} F catheter: cholangiogram shows the anastomotic stricture {improved|unchanged}, ducts up to {d} mm. Balloon {d2} mm inflated {n} times.",
"Qua ống {F} F sẵn có: chụp đường mật thấy hẹp miệng nối {cải thiện|không thay đổi}, đường mật giãn tới {d} mm. Bơm bóng {d2} mm {n} lần."
],
"result": [
"{Waist gone, contrast flows freely into the jejunum|Residual waist}. Catheter {exchanged|capped for a trial}.",
"{Hết eo thắt, thuốc xuống hỗng tràng dễ dàng|Còn eo thắt}. Ống dẫn lưu {đã thay|kẹp lại để thử}."
]
},
"drop": [],
"end": [
[
"Dilatation session {n2} of the biliary anastomotic stricture{|, residual narrowing}.",
"Nong đợt {n2} hẹp miệng nối đường mật{|, còn hẹp}."
]
]
},
{
"id": "leak",
"exam": "ir",
"name": [
"Bile leak after transplant",
"Rò mật sau ghép gan"
],
"set": {
"procedure": [
"Bilioma {size} mm at the cut surface drained with a {F} F catheter; cholangiogram shows a leak from the {cut surface|anastomosis}.",
"Ổ tụ dịch mật {size} mm ở diện cắt được dẫn lưu bằng ống {F} F; chụp đường mật thấy rò từ {diện cắt|miệng nối}."
],
"result": [
"{Transhepatic biliary drain placed across the leak|Bilioma drain only}. Bile {clear|infected}, sample sent.",
"{Đặt ống dẫn lưu mật xuyên gan qua chỗ rò|Chỉ dẫn lưu ổ tụ dịch mật}. Dịch mật {trong|nhiễm trùng}, đã gửi cấy."
]
},
"drop": [],
"end": [
[
"Bile leak after liver transplant treated by percutaneous drainage.",
"Rò mật sau ghép gan được điều trị bằng dẫn lưu qua da."
]
]
},
{
"id": "removal",
"exam": "ir",
"name": [
"Final cholangiogram before catheter removal",
"Chụp đường mật trước khi rút ống"
],
"set": {
"procedure": [
"Cholangiogram through the catheter {after a capping trial of {n} days|without a capping trial}: {no significant residual stenosis, normal emptying|residual stenosis}.",
"Chụp đường mật qua ống {sau {n} ngày kẹp ống thử|không kẹp ống thử}: {không còn hẹp đáng kể, đường mật thoát tốt|còn hẹp}."
],
"result": [
"{Catheter removed, track plugged|Catheter kept; further dilatation planned}.",
"{Đã rút ống, bít đường chọc|Giữ ống; lên kế hoạch nong tiếp}."
]
},
"drop": [],
"end": [
[
"{Biliary catheter removed|Residual stenosis; treatment continues}. Follow liver tests.",
"{Đã rút ống dẫn lưu mật|Còn hẹp; tiếp tục điều trị}. Theo dõi men gan."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Cholestasis or cholangitis after liver transplantation or Kasai operation.",
"Ứ mật hoặc viêm đường mật sau ghép gan hoặc sau mổ Kasai."
]
},
{
"kind": "epi",
"text": [
"Strictures follow 13% of paediatric liver transplantations; percutaneous treatment resolves about 78%.",
"Hẹp đường mật gặp ở 13% sau ghép gan trẻ em; điều trị qua da khỏi khoảng 78%."
],
"ref": "40444521",
"quote": "Incidence of BS was 13.1% … Overall efficacy of PTCD to achieve stricture resolution was 78.3%"
},
{
"kind": "trap",
"text": [
"Give antibiotics before the puncture and keep the injection pressure low.",
"Dùng kháng sinh trước khi chọc và bơm thuốc với áp lực thấp."
]
},
{
"kind": "next",
"text": [
"Several sessions are usual before the catheter can come out.",
"Thường cần nhiều đợt trước khi rút được ống."
]
},
{
"kind": "epi",
"text": [
"After percutaneous treatment, 75% had no recurrence of the stricture.",
"Sau điều trị qua da, 75% không tái hẹp."
],
"ref": "26342884",
"quote": "Thirty-nine patients (75%) had no stricture recurrence."
},
{
"kind": "trap",
"text": [
"An ALT above 53 IU/L at discharge predicted recurrence.",
"ALT trên 53 IU/L khi ra viện dự báo tái hẹp."
],
"ref": "26342884",
"quote": "serum alanine aminotransferase level > 53 IU/L at discharge after the initial series of percutaneous biliary interventions was a significant risk factor for recurrent biliary stricture (P = .002)."
},
{
"kind": "next",
"text": [
"The catheter was removed when the cholangiogram showed no significant residual stenosis and normal emptying after at least 6 months.",
"Rút ống khi chụp đường mật không còn hẹp đáng kể và thoát tốt sau ít nhất 6 tháng."
],
"ref": "19543942",
"quote": "The drainage catheter was removed if cholangiogram showed no significant residual stenosis and normal biliary emptying time after a minimum of 6 months."
},
{
"kind": "trap",
"text": [
"Haemobilia occurred in 5.7%.",
"Chảy máu đường mật gặp ở 5,7%."
],
"ref": "19543942",
"quote": "however, 2 patients (5.7%) with hemobilia were noted."
},
{
"kind": "epi",
"text": [
"Bile leak occurred in 8.3% of children, all after living donor transplant.",
"Rò mật gặp ở 8,3% trẻ, tất cả sau ghép gan người cho sống."
],
"ref": "38895799",
"quote": "Nine hundred and thirty-one pediatric liver transplantation (859 LDLT and 72 DDT); 78 (8.3%) patients had BL, all in LDLT."
},
{
"kind": "cut",
"text": [
"Percutaneous treatment of bile leak succeeded in all cases.",
"Điều trị rò mật qua da thành công ở mọi trường hợp."
],
"ref": "37888745",
"quote": "Bile leak treatment was successful in all cases, and no complications occurred."
},
{
"kind": "ddx",
"text": [
"Anastomotic stricture against non-anastomotic strictures from hepatic artery thrombosis (worse outlook), stones, and rejection with normal ducts.",
"Hẹp miệng nối phân biệt với hẹp ngoài miệng nối do huyết khối động mạch gan (tiên lượng xấu hơn), sỏi, và thải ghép với đường mật bình thường."
]
}
],
"see": []
},
{
"id": "ir-oesophagus",
"region": "intervention",
"urgent": 2,
"name": [
"Balloon dilatation of the oesophagus",
"Nong thực quản bằng bóng"
],
"also": "hẹp thực quản; sau mổ teo thực quản; hẹp do kiềm",
"fig": "esophageal stricture balloon dilatation children",
"variants": [
{
"id": "dilatation",
"exam": "ir",
"name": [
"Dilatation",
"Nong"
],
"set": {
"procedure": [
"Stricture at {level}, {len} mm long, narrowest part {d} mm. Guidewire into the stomach. Balloon {d2} mm inflated {n} times for {time2} seconds under fluoroscopy.",
"Chỗ hẹp tại {level}, dài {len} mm, chỗ hẹp nhất {d} mm. Luồn dây dẫn xuống dạ dày. Bơm bóng {d2} mm, {n} lần, mỗi lần {time2} giây dưới màn tăng sáng."
],
"result": [
"Waist of the balloon {disappeared|remained in part}. Lumen after dilatation {d3} mm.",
"Eo thắt trên bóng {mất hoàn toàn|còn một phần}. Khẩu kính sau nong {d3} mm."
],
"complication": [
"Contrast check: no leak.",
"Bơm thuốc kiểm tra: không rò."
],
"dose": [
"Fluoroscopy time {time} s, dose-area product {dap}.",
"Thời gian chiếu {time} giây, tích số liều diện tích {dap}."
]
},
"drop": [],
"end": [
[
"Balloon dilatation of an oesophageal stricture to {d2} mm, no leak. Next session in {2|3|4} weeks.",
"Nong chỗ hẹp thực quản bằng bóng tới {d2} mm, không rò. Đợt sau trong {2|3|4} tuần."
]
]
},
{
"id": "perforation",
"exam": "ir",
"name": [
"Perforation after dilatation",
"Thủng sau nong"
],
"set": {
"complication": [
"Contrast check: {small contained leak into the mediastinum|free leak into the {right|left} pleural space}.",
"Bơm thuốc kiểm tra: {rò nhỏ khu trú vào trung thất|rò tự do vào khoang màng phổi {phải|trái}}."
],
"result": [
"Procedure stopped. Nil by mouth, antibiotics{; no chest drain needed|; chest drain needed}.",
"Dừng thủ thuật. Nhịn ăn, kháng sinh{; không cần dẫn lưu màng phổi|; cần dẫn lưu màng phổi}."
]
},
"drop": [],
"end": [
[
"Oesophageal perforation after dilatation, {contained|free}. Surgical team informed.",
"Thủng thực quản sau nong, {khu trú|tự do}. Đã báo nhóm ngoại khoa."
]
]
},
{
"id": "caustic",
"exam": "ir",
"name": [
"Long caustic stricture",
"Hẹp dài do bỏng hóa chất"
],
"set": {
"procedure": [
"Stricture from {level} over {len} mm, narrowest {d} mm. Balloon {d2} mm.",
"Hẹp từ {level} dài {len} mm, chỗ hẹp nhất {d} mm. Bóng {d2} mm."
],
"result": [
"Lumen after dilatation {d3} mm, {waist persists|waist gone}.",
"Khẩu kính sau nong {d3} mm, {còn eo thắt|hết eo thắt}."
]
},
"drop": [],
"end": [
[
"Dilatation of a long caustic stricture, session {n2}{; refractory, discuss stent or surgery|; good result}.",
"Nong hẹp dài do bỏng hóa chất, đợt {n2}{; hẹp kháng trị, bàn đặt stent hoặc phẫu thuật|; kết quả tốt}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Trouble swallowing after repair of oesophageal atresia, caustic burn or reflux.",
"Nuốt khó sau mổ teo thực quản, bỏng hóa chất hoặc trào ngược."
]
},
{
"kind": "trap",
"text": [
"Increase the balloon in small steps. Pain, fever or air in the neck afterwards: look for a perforation at once.",
"Tăng cỡ bóng từng bước nhỏ. Đau, sốt hoặc tràn khí vùng cổ sau nong: tìm thủng thực quản ngay."
]
},
{
"kind": "next",
"text": [
"Liquids first, soft food the next day when the child is well. Treat reflux.",
"Cho uống trước, hôm sau ăn mềm nếu trẻ ổn. Điều trị trào ngược."
]
},
{
"kind": "epi",
"text": [
"Fluoroscopic balloon dilatation succeeded in 90%; 47% after one session.",
"Nong bóng dưới màn tăng sáng thành công 90%; 47% sau một lần."
],
"ref": "24475793",
"quote": "FBD was successful in 93 patients (90%): 44 (47%) after single dilation and 49 (53%) after multiple dilations."
},
{
"kind": "epi",
"text": [
"Perforation followed 1% of dilatations.",
"Thủng gặp sau 1% số lần nong."
],
"ref": "24475793",
"quote": "Four esophageal perforations (1%) developed after FBD."
},
{
"kind": "cut",
"text": [
"Needing more than 10 dilatations best predicts surgery.",
"Cần trên 10 lần nong là yếu tố dự báo tốt nhất cho phẫu thuật."
],
"ref": "24475793",
"quote": "surgery is best predicted if more than 10 dilations are required."
},
{
"kind": "trap",
"text": [
"Long-gap atresia and anastomotic tension predicted multiple dilatations.",
"Teo thực quản khoảng cách dài và căng miệng nối dự báo phải nong nhiều lần."
],
"ref": "32143903",
"quote": "Long-gap EA and anastomotic tension were risk factors (p < 0.01) for multiple dilatations."
},
{
"kind": "cut",
"text": [
"Refractory means failing to reach 14 mm in the first five sessions at 2-week intervals.",
"Hẹp kháng trị là không đạt 14 mm sau năm lần nong đầu cách nhau 2 tuần."
],
"ref": "32088785",
"quote": "dilatation failed to achieve a diameter of 14 mm during the first five sessions at 2-week intervals (refractory)"
},
{
"kind": "next",
"text": [
"Strictures under 2 cm long, in the middle third, did better.",
"Hẹp dài dưới 2 cm, ở một phần ba giữa, có tiên lượng tốt hơn."
],
"ref": "35184881",
"quote": "The length fewer than 2 cm of the stricture, the location in the middle third of the esophagus and the endoscope passage in the first procedure were factors associated with a better prognosis."
},
{
"kind": "ddx",
"text": [
"Anastomotic or caustic stricture against reflux stricture (treat the reflux too), eosinophilic oesophagitis, congenital stenosis with tracheobronchial remnants (often needs surgery) and extrinsic compression by a vascular ring.",
"Hẹp miệng nối hoặc do bỏng hóa chất phân biệt với hẹp do trào ngược (cần điều trị trào ngược), viêm thực quản tăng bạch cầu ái toan, hẹp bẩm sinh do mô sụn khí phế quản (thường phải mổ) và chèn ép từ ngoài do vòng mạch."
]
}
],
"see": [
"35617475"
]
},
{
"id": "incidental-brain",
"region": "neuro",
"urgent": 1,
"name": [
"Incidental findings on brain MRI",
"Phát hiện tình cờ trên cộng hưởng từ não"
],
"also": "phát hiện tình cờ; nang màng nhện; nang tuyến tùng; Chiari I; hạnh nhân tiểu não thấp; khoang quanh mạch giãn; Virchow-Robin; bể lớn hố sau",
"fig": "incidental findings brain MRI children",
"variants": [
{
"id": "arachnoid",
"exam": "mr-brain",
"name": [
"Arachnoid cyst",
"Nang màng nhện"
],
"set": {
"cortex": [
"Extra-axial cyst {size} mm in the {middle cranial fossa|posterior fossa|suprasellar region|convexity}, CSF signal on all sequences including FLAIR and DWI, {mild|no} mass effect on the adjacent brain.",
"Nang ngoài trục {size} mm ở {hố sọ giữa|hố sau|vùng trên yên|vòm sọ}, tín hiệu dịch não tủy trên mọi chuỗi xung kể cả FLAIR và DWI, {hiệu ứng khối nhẹ|không có hiệu ứng khối} lên nhu mô kế cận."
],
"ventricles": [
"Ventricles {normal|mildly enlarged}.",
"Não thất {bình thường|giãn nhẹ}."
]
},
"drop": [],
"end": [
[
"Arachnoid cyst of the {middle cranial fossa|posterior fossa|suprasellar region|convexity}, {size} mm{|, with mild hydrocephalus}. {Usually no follow-up needed in a child without symptoms|Neurosurgical review}.",
"Nang màng nhện {hố sọ giữa|hố sau|vùng trên yên|vòm sọ} {size} mm{|, kèm giãn não thất nhẹ}. {Thường không cần theo dõi ở trẻ không triệu chứng|Đề nghị hội chẩn phẫu thuật thần kinh}."
]
]
},
{
"id": "pineal",
"exam": "mr-brain",
"name": [
"Pineal cyst",
"Nang tuyến tùng"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"deep": [
"Pineal cyst {size} mm, thin regular wall{ with thin rim enhancement|, no contrast given}, no solid part; aqueduct and tectum normal. Basal ganglia and thalami normal.",
"Nang tuyến tùng {size} mm, thành mỏng đều{, ngấm thuốc viền mảnh|, không tiêm thuốc}, không có phần đặc; cống não và mái trung não bình thường. Nhân nền và đồi thị bình thường."
]
},
"drop": [],
"end": [
[
"Simple pineal cyst {size} mm. Routine follow-up not needed without unusual features or symptoms.",
"Nang tuyến tùng đơn thuần {size} mm. Không cần theo dõi thường quy nếu không có đặc điểm bất thường hay triệu chứng."
]
]
},
{
"id": "chiari",
"exam": "mr-brain",
"name": [
"Low cerebellar tonsils (Chiari I)",
"Hạnh nhân tiểu não thấp (Chiari I)"
],
"set": {
"fossa": [
"Cerebellar tonsils {len} mm below the foramen magnum, {pointed (peg-like)|rounded}; CSF space behind the cerebellum at the foramen magnum {effaced|preserved}.",
"Hạnh nhân tiểu não thấp {len} mm dưới lỗ chẩm, {nhọn (hình chốt)|tròn}; khoang dịch não tủy sau tiểu não tại lỗ chẩm {bị xóa|còn}."
],
"ventricles": [
"{No syrinx in the visible cervical cord|Syrinx in the cervical cord}. Ventricles normal.",
"{Không có rỗng tủy ở đoạn tủy cổ thấy được|Có rỗng tủy ở tủy cổ}. Não thất bình thường."
]
},
"drop": [],
"end": [
[
"Tonsillar descent of {len} mm{, in keeping with Chiari I malformation|, below the 5 mm threshold}. {No syrinx; clinical follow-up|Syrinx: MRI of the whole spine and neurosurgical review}.",
"Hạnh nhân tiểu não thấp {len} mm{, phù hợp dị dạng Chiari I|, dưới ngưỡng 5 mm}. {Không có rỗng tủy; theo dõi lâm sàng|Có rỗng tủy: cộng hưởng từ toàn bộ cột sống và hội chẩn phẫu thuật thần kinh}."
]
]
},
{
"id": "vrs",
"exam": "mr-brain",
"name": [
"Enlarged perivascular spaces",
"Khoang quanh mạch giãn"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"white": [
"{Several|Clusters of} small CSF-like spaces in the {basal ganglia|centrum semiovale|midbrain}, up to {size} mm, no surrounding FLAIR signal, no enhancement. White matter otherwise normal for age.",
"{Vài|Các cụm} khoang nhỏ tín hiệu dịch não tủy ở {nhân nền|trung tâm bầu dục|trung não}, tới {size} mm, không có tăng tín hiệu FLAIR xung quanh, không ngấm thuốc. Phần còn lại của chất trắng bình thường theo tuổi."
]
},
"drop": [],
"end": [
[
"Enlarged perivascular spaces, a normal variant.",
"Khoang quanh mạch giãn, biến thể bình thường."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Brain MRI done for headache, seizures, development or research, where a finding is not related to the question.",
"Cộng hưởng từ não chụp vì đau đầu, co giật, chậm phát triển hoặc nghiên cứu, khi phát hiện không liên quan câu hỏi lâm sàng."
]
},
{
"kind": "epi",
"text": [
"Incidental findings were seen in 16.4% of healthy children, mostly intracranial cysts.",
"Phát hiện tình cờ gặp ở 16,4% trẻ khỏe mạnh, chủ yếu là nang nội sọ."
],
"ref": "31624116",
"quote": "Incidental findings were present in 16.4% (99% CI, 9.8-26.2; Q = 117.5, I^2^= 94.9%) of healthy children, intracranial cysts being the most frequent (10.2%, 99% CI, 3.1-28.5; Q = 306.4, I^2^ = 98.0%)."
},
{
"kind": "epi",
"text": [
"Findings needing follow-up were found in 2.6%.",
"Phát hiện cần theo dõi gặp ở 2,6%."
],
"ref": "31624116",
"quote": "In total, the prevalence of incidental findings needing follow-up was 2.6% (99% CI, 0.5-11.7; Q = 131.2, I^2^ = 95.4%)."
},
{
"kind": "epi",
"text": [
"In a large cohort, 21.1% of children had incidental findings.",
"Trong một nghiên cứu lớn, 21,1% trẻ có phát hiện tình cờ."
],
"ref": "33749724",
"quote": "Of these, 2464 participants (21.1%) had IFs, including 2013 children (17.2%) assigned to category 2, 431 (3.7%) assigned to category 3, and 20 (0.2%) assigned to category 4."
},
{
"kind": "cut",
"text": [
"Arachnoid cysts had a prevalence of 2.6%.",
"Nang màng nhện có tỉ lệ 2,6%."
],
"ref": "20515330",
"quote": "Three hundred nine arachnoid cysts (2.6% prevalence rate) were identified."
},
{
"kind": "next",
"text": [
"No child diagnosed after age 4 had cyst growth, new symptoms or surgery.",
"Không trẻ nào được chẩn đoán sau 4 tuổi có nang lớn thêm, triệu chứng mới hay phải mổ."
],
"ref": "20515330",
"quote": "No patient older than 4 years of age at the time of initial diagnosis had cyst enlargement, demonstrated new symptoms, or underwent surgical treatment."
},
{
"kind": "next",
"text": [
"Routine MRI follow-up of pineal cysts is not necessary without unusual features or symptoms.",
"Không cần chụp cộng hưởng từ theo dõi thường quy nang tuyến tùng nếu không có đặc điểm bất thường hay triệu chứng."
],
"ref": "28942520",
"quote": "Results of this study suggest that routine MRI follow-up of pineal cysts is not necessary in the absence of unusual radiological characteristics or related clinical symptoms."
},
{
"kind": "next",
"text": [
"Children with untreated Chiari I can be followed clinically without regular MRI.",
"Trẻ Chiari I không điều trị có thể theo dõi lâm sàng mà không cần chụp cộng hưởng từ định kỳ."
],
"ref": "25932776",
"quote": "It would be reasonable to follow these children with clinical examinations but without regular surveillance MRI."
},
{
"kind": "trap",
"text": [
"Perivascular spaces are normal findings, even when dilated.",
"Khoang quanh mạch là hình ảnh bình thường, kể cả khi giãn."
],
"ref": "16896908",
"quote": "we conclude that VRS on MR images of healthy individuals are normal findings, even if they are dilated."
},
{
"kind": "ddx",
"text": [
"Epidermoid cyst (restricted diffusion, unlike an arachnoid cyst), cystic tumour (solid part, enhancement), pineal tumour (over 10 to 15 mm, solid, aqueduct compression), dysembryoplastic tumour.",
"Nang thượng bì (hạn chế khuếch tán, khác nang màng nhện), u dạng nang (có phần đặc, ngấm thuốc), u tuyến tùng (trên 10 đến 15 mm, đặc, chèn cống não), u loạn sản phôi."
]
}
],
"see": []
},
{
"id": "incidental-abdomen",
"region": "normal",
"urgent": 1,
"name": [
"Incidental findings on abdominal ultrasound",
"Phát hiện tình cờ trên siêu âm bụng"
],
"also": "phát hiện tình cờ; lách phụ; nang thận đơn độc; polyp túi mật; nang gan; biến thể bình thường",
"fig": "accessory spleen ultrasound",
"variants": [
{
"id": "splenule",
"exam": "us-abdomen",
"name": [
"Accessory spleen",
"Lách phụ"
],
"set": {
"spleen": [
"Spleen of normal size. Round nodule {size} mm at the splenic hilum, same echogenicity as the spleen, with a vessel from the splenic artery.",
"Lách kích thước bình thường. Nốt tròn {size} mm ở rốn lách, cùng độ hồi âm với lách, có mạch máu từ động mạch lách."
]
},
"drop": [],
"end": [
[
"Accessory spleen, a normal variant.",
"Lách phụ, biến thể bình thường."
]
]
},
{
"id": "renal-cyst",
"exam": "us-urinary",
"name": [
"Single renal cyst",
"Nang thận đơn độc"
],
"set": {
"right": [
"{side} kidney: {simple anechoic cyst {size} mm with a thin wall and no septa|cyst {size} mm with a thin septum or fine calcification|complex cyst {size} mm with a thick wall or solid part}.",
"Thận {side}: {nang trong {size} mm, thành mỏng, không vách|nang {size} mm có vách mỏng hoặc vôi hóa mảnh|nang phức tạp {size} mm, thành dày hoặc có phần đặc}."
],
"left": [
"{opp} kidney normal, no cyst.",
"Thận {opp} bình thường, không có nang."
]
},
"drop": [],
"end": [
[
"{Simple renal cyst; ask about a family history of polycystic kidney disease, ultrasound in 1 year|Minimally complex renal cyst; follow-up ultrasound|Complex renal cyst; MRI or contrast-enhanced ultrasound}.",
"{Nang thận đơn thuần; hỏi tiền sử gia đình bệnh thận đa nang, siêu âm lại sau 1 năm|Nang thận phức tạp tối thiểu; siêu âm theo dõi|Nang thận phức tạp; đề nghị cộng hưởng từ hoặc siêu âm cản âm}."
]
]
},
{
"id": "gb-polyp",
"exam": "us-abdomen",
"name": [
"Gallbladder polyp",
"Polyp túi mật"
],
"set": {
"biliary": [
"{One|{n}} echogenic lesion(s) {size} mm attached to the gallbladder wall, not moving with position, no shadowing{; no internal flow|; internal flow}.",
"{Một|{n}} tổn thương tăng âm {size} mm bám thành túi mật, không di động khi đổi tư thế, không có bóng lưng{; không có dòng chảy bên trong|; có dòng chảy bên trong}."
]
},
"drop": [],
"end": [
[
"Gallbladder polyp {size} mm. {Under 10 mm: yearly ultrasound|10 mm or more: surgical review}.",
"Polyp túi mật {size} mm. {Dưới 10 mm: siêu âm mỗi năm|Từ 10 mm trở lên: hội chẩn ngoại khoa}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A finding on an ultrasound done for another reason, such as abdominal pain or urinary infection.",
"Phát hiện trên siêu âm chụp vì lý do khác, như đau bụng hoặc nhiễm trùng tiểu."
]
},
{
"kind": "epi",
"text": [
"Accessory spleens were found in 14.5%, most at the splenic hilum.",
"Lách phụ gặp ở 14,5%, phần lớn ở rốn lách."
],
"ref": "28716661",
"quote": "The overall pooled prevalence of AS was 14.5% (95%CI: 12.4-16.7), while the pooled prevalence of AS in ITP patients was 16.7% (95%CI: 12.1-21.7)."
},
{
"kind": "epi",
"text": [
"The 10-year prevalence of renal cysts in children was 2.2%.",
"Tỉ lệ nang thận trong 10 năm ở trẻ em là 2,2%."
],
"ref": "30958740",
"quote": "In a large cohort of children who underwent abdominal imaging we found a 10-year renal cyst prevalence of 2.2%."
},
{
"kind": "next",
"text": [
"Surveillance is advised for cysts over 15 mm, complex cysts, or a family history of polycystic kidney disease.",
"Khuyến cáo theo dõi nang trên 15 mm, nang phức tạp, hoặc có tiền sử gia đình bệnh thận đa nang."
],
"ref": "30958740",
"quote": "We continue to recommend surveillance for patients with cysts larger than 15 mm, complex cysts, family history of adult polycystic kidney disease or those with concomitant genitourinary anomalies requiring ongoing followup."
},
{
"kind": "trap",
"text": [
"Simple cysts are very rare in children, so exclude ADPKD in a parent.",
"Nang đơn thuần rất hiếm ở trẻ em, nên cần loại trừ bệnh thận đa nang ở cha mẹ."
],
"ref": "32659844",
"quote": "Simple cysts are very rare in children and ADPKD in a parent should be excluded."
},
{
"kind": "cut",
"text": [
"Consider surgery for polyps over 10 mm or with symptoms.",
"Cân nhắc phẫu thuật với polyp trên 10 mm hoặc có triệu chứng."
],
"ref": "28669133",
"quote": "Surgical treatment should be considered in case of lesions larger than 10 mm in size or when they are associated with symptoms."
},
{
"kind": "next",
"text": [
"Small isolated polyps can be followed yearly with ultrasound.",
"Polyp nhỏ đơn độc có thể theo dõi bằng siêu âm mỗi năm."
],
"ref": "28669133",
"quote": "This report confirms appropriate use of a conservative approach with annual clinical and ultrasound follow-up for small-sized and isolated PLG in children given the absence of malignancy and potential vanishing entities."
},
{
"kind": "trap",
"text": [
"A third of polyps grew and a quarter disappeared on follow-up.",
"Một phần ba polyp lớn lên và một phần tư biến mất khi theo dõi."
],
"ref": "35946883",
"quote": "The size of the polyp increased in 5 patients (33.3%) and disappeared in 4 patients (26.6%) in follow-up ultrasound examinations."
},
{
"kind": "ddx",
"text": [
"Accessory spleen against a node or adrenal mass (different echogenicity); renal cyst against calyceal diverticulum or early polycystic kidney disease; gallbladder polyp against sludge ball or stone (moves, shadows).",
"Lách phụ phân biệt với hạch hoặc khối thượng thận (độ hồi âm khác); nang thận với túi thừa đài thận hoặc bệnh thận đa nang giai đoạn sớm; polyp túi mật với cục bùn mật hoặc sỏi (di động, có bóng lưng)."
]
}
],
"see": []
}
],
"refs": {
"23889959": {
"title": "An institutional analysis and systematic review with meta-analysis of pneumatic versus hydrostatic reduction for pediatric intussusception.",
"authors": "Beres AL, Baird R",
"journal": "Surgery",
"year": "2013",
"doi": "10.1016/j.surg.2013.04.036"
},
"25746701": {
"title": "Delayed repeat enemas are safe and cost-effective in the management of pediatric intussusception.",
"authors": "Lautz TB, Thurm CW, Rothstein DH",
"journal": "J Pediatr Surg",
"year": "2015",
"doi": "10.1016/j.jpedsurg.2014.09.002"
},
"38039783": {
"title": "Effects of sedatives on radiologic enema reduction in children with ileocolic intussusception: A systematic review and meta-analysis.",
"authors": "Hailemariam T, Sisay S, Mebratu Y, et al.",
"journal": "Eur J Radiol",
"year": "2024",
"doi": "10.1016/j.ejrad.2023.111237"
},
"41180717": {
"title": "Pneumatic versus liquid enema reduction in the management of pediatric intussusception: an updated systematic review and meta-analysis.",
"authors": "Qafesha RM, Sharabati I, Kashbour M, et al.",
"journal": "Ann Med Surg (Lond)",
"year": "2025",
"doi": "10.1097/MS9.0000000000003754"
},
"24935997": {
"title": "Recurrence rates after intussusception enema reduction: a meta-analysis.",
"authors": "Gray MP, Li SH, Hoffmann RG, et al.",
"journal": "Pediatrics",
"year": "2014",
"doi": "10.1542/peds.2013-3102"
},
"15143225": {
"title": "Percutaneous imaging-guided abdominal and pelvic abscess drainage in children.",
"authors": "Gervais DA, Brown SD, Connolly SA, et al.",
"journal": "Radiographics",
"year": "2004",
"doi": "10.1148/rg.243035107"
},
"38320598": {
"title": "Image-Guided Transrectal Drainage of Pelvic Abscesses in Children.",
"authors": "Santiago J, Surnedi M, Padua HM, et al.",
"journal": "Eur J Pediatr Surg",
"year": "2024",
"doi": "10.1055/s-0044-1779278"
},
"33143877": {
"title": "Outcomes following adoption of a standardized protocol for abscess drain management in pediatric appendicitis.",
"authors": "Eysenbach LM, Caty MG, Christison-Lagay ER, et al.",
"journal": "J Pediatr Surg",
"year": "2021",
"doi": "10.1016/j.jpedsurg.2020.09.050"
},
"16675783": {
"title": "Comparison of urokinase and video-assisted thoracoscopic surgery for treatment of childhood empyema.",
"authors": "Sonnappa S, Cohen G, Owens CM, et al.",
"journal": "Am J Respir Crit Care Med",
"year": "2006",
"doi": "10.1164/rccm.200601-027OC"
},
"25349313": {
"title": "Urokinase versus VATS for treatment of empyema: a randomized multicenter clinical trial.",
"authors": "Marhuenda C, Barceló C, Fuentes I, et al.",
"journal": "Pediatrics",
"year": "2014",
"doi": "10.1542/peds.2013-3935"
},
"31130425": {
"title": "Management of paediatric empyema by video-assisted thoracoscopic surgery (VATS) versus chest drain with fibrinolysis: Systematic review and meta-analysis.",
"authors": "Pacilli M, Nataraja RM",
"journal": "Paediatr Respir Rev",
"year": "2019",
"doi": "10.1016/j.prrv.2018.09.001"
},
"35438254": {
"title": "Pediatric empyema: Are ultrasound characteristics at the time of intervention predictive of reintervention?",
"authors": "Haggie S, Selvadurai H, Gunasekera H, et al.",
"journal": "Pediatr Pulmonol",
"year": "2022",
"doi": "10.1002/ppul.25931"
},
"29951836": {
"title": "Real-time ultrasound-guided pigtail catheter chest drain for complicated parapneumonic effusion and empyema in children - 16-year, single-centre experience of radiologically placed drains.",
"authors": "Lewis MR, Micic TA, Doull IJM, et al.",
"journal": "Pediatr Radiol",
"year": "2018",
"doi": "10.1007/s00247-018-4171-3"
},
"31734224": {
"title": "Sclerotherapy for lymphatic malformations of head and neck: Systematic review and meta-analysis.",
"authors": "De Maria L, De Sanctis P, Balakrishnan K, et al.",
"journal": "J Vasc Surg Venous Lymphat Disord",
"year": "2020",
"doi": "10.1016/j.jvsv.2019.09.007"
},
"33051716": {
"title": "Lymphatic malformations in children: treatment outcomes of sclerotherapy in a large cohort.",
"authors": "Bouwman FCM, Kooijman SS, Verhoeven BH, et al.",
"journal": "Eur J Pediatr",
"year": "2021",
"doi": "10.1007/s00431-020-03811-4"
},
"22648390": {
"title": "Doxycycline sclerotherapy in children with lymphatic malformations: outcomes, complications and clinical efficacy.",
"authors": "Shergill A, John P, Amaral JG",
"journal": "Pediatr Radiol",
"year": "2012",
"doi": "10.1007/s00247-012-2406-2"
},
"25887132": {
"title": "Efficacy of doxycycline and sodium tetradecyl sulfate sclerotherapy in pediatric head and neck lymphatic malformations.",
"authors": "Farnoosh S, Don D, Koempel J, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2015",
"doi": "10.1016/j.ijporl.2015.03.024"
},
"25731642": {
"title": "Complications of sclerotherapy for 75 head and neck venous malformations.",
"authors": "Castrén E, Aronniemi J, Klockars T, et al.",
"journal": "Eur Arch Otorhinolaryngol",
"year": "2016",
"doi": "10.1007/s00405-015-3577-x"
},
"20713221": {
"title": "Pericardial effusion and cardiac tamponade associated with central venous catheters in children: an uncommon but serious and treatable condition.",
"authors": "Weil BR, Ladd AP, Yoder K",
"journal": "J Pediatr Surg",
"year": "2010",
"doi": "10.1016/j.jpedsurg.2009.11.006"
},
"38027292": {
"title": "The advantage of point-of-care ultrasound in central venous catheterization and related pericardial effusion in infants in the NICU.",
"authors": "Zhang Y, Yan A, Liu Y",
"journal": "Front Pediatr",
"year": "2023",
"doi": "10.3389/fped.2023.1228070"
},
"23549677": {
"title": "Risk factors for peripherally inserted central venous catheter complications in children.",
"authors": "Jumani K, Advani S, Reich NG, et al.",
"journal": "JAMA Pediatr",
"year": "2013",
"doi": "10.1001/jamapediatrics.2013.775"
},
"25646197": {
"title": "The incidence of catheter-associated venous thrombosis in noncritically ill children.",
"authors": "Smitherman AB, Alexander T, Connelly M, et al.",
"journal": "Hosp Pediatr",
"year": "2015",
"doi": "10.1542/hpeds.2014-0041"
},
"35801731": {
"title": "Analysis of related complications of totally implantable venous access ports in children's chemotherapy: Single center experience.",
"authors": "Zhang S, Xiao Z, Yang F",
"journal": "Medicine (Baltimore)",
"year": "2022",
"doi": "10.1097/MD.0000000000029899"
},
"23799457": {
"title": "Percutaneous liver biopsy: pathologic diagnosis and complications in children.",
"authors": "Short SS, Papillon S, Hunter CJ, et al.",
"journal": "J Pediatr Gastroenterol Nutr",
"year": "2013",
"doi": "10.1097/MPG.0b013e3182a0e0d8"
},
"32789753": {
"title": "The utility of post-biopsy ultrasonography in detecting complications after percutaneous liver biopsy in children.",
"authors": "Shapira-Zaltsberg G, Connolly B, Temple M, et al.",
"journal": "Pediatr Radiol",
"year": "2020",
"doi": "10.1007/s00247-020-04783-1"
},
"31728747": {
"title": "Risk factors for complications of percutaneous ultrasound-guided renal biopsy in children.",
"authors": "Ding JJ, Lin SH, Huang JL, et al.",
"journal": "Pediatr Nephrol",
"year": "2020",
"doi": "10.1007/s00467-019-04367-8"
},
"26589305": {
"title": "Factors influencing the diagnostic yield and accuracy of image-guided percutaneous needle biopsy of pediatric tumors: single-center audit of a 26-year experience.",
"authors": "Blondiaux E, Laurent M, Audureau E, et al.",
"journal": "Pediatr Radiol",
"year": "2016",
"doi": "10.1007/s00247-015-3484-8"
},
"12091671": {
"title": "Bronchial artery embolization for hemoptysis in young patients with cystic fibrosis.",
"authors": "Barben J, Robertson D, Olinsky A, et al.",
"journal": "Radiology",
"year": "2002",
"doi": "10.1148/radiol.2241010654"
},
"29528824": {
"title": "An Interventionalist's Guide to Hemoptysis in Cystic Fibrosis.",
"authors": "Monroe EJ, Pierce DB, Ingraham CR, et al.",
"journal": "Radiographics",
"year": "2018",
"doi": "10.1148/rg.2018170122"
},
"33632588": {
"title": "Contemporary Management of Pediatric Blunt Splenic Trauma: A National Trauma Databank Analysis.",
"authors": "Shinn K, Gilyard S, Chahine A, et al.",
"journal": "J Vasc Interv Radiol",
"year": "2021",
"doi": "10.1016/j.jvir.2020.11.024"
},
"25827492": {
"title": "Contrast blush in pediatric blunt splenic trauma does not warrant the routine use of angiography and embolization.",
"authors": "Bansal S, Karrer FM, Hansen K, et al.",
"journal": "Am J Surg",
"year": "2015",
"doi": "10.1016/j.amjsurg.2014.09.028"
},
"36789781": {
"title": "Embolization in Juvenile Nasopharyngeal Angiofibroma Surgery: A Systematic Review and Meta-Analysis.",
"authors": "Diaz A, Wang E, Bujnowski D, et al.",
"journal": "Laryngoscope",
"year": "2023",
"doi": "10.1002/lary.30616"
},
"26342884": {
"title": "Long-Term Outcome of Percutaneous Biliary Interventions for Biliary Anastomotic Stricture in Pediatric Patients after Living Donor Liver Transplantation with Roux-en-Y Hepaticojejunostomy.",
"authors": "Imamine R, Shibata T, Yabuta M, et al.",
"journal": "J Vasc Interv Radiol",
"year": "2015",
"doi": "10.1016/j.jvir.2015.07.029"
},
"19543942": {
"title": "Long-term results of percutaneous bilioenteric anastomotic stricture treatment in liver-transplanted children.",
"authors": "Moreira AM, Carnevale FC, Tannuri U, et al.",
"journal": "Cardiovasc Intervent Radiol",
"year": "2010",
"doi": "10.1007/s00270-009-9619-2"
},
"38895799": {
"title": "Treatment Strategies for Bile Leak Following Pediatric Liver Transplantation.",
"authors": "Neto JS, Costa CM, de Assis AM, et al.",
"journal": "Pediatr Transplant",
"year": "2024",
"doi": "10.1111/petr.14814"
},
"37888745": {
"title": "Biliary Leak after Pediatric Liver Transplantation Treated by Percutaneous Transhepatic Biliary Drainage-A Case Series.",
"authors": "Doppler M, Fürnstahl C, Hammer S, et al.",
"journal": "Tomography",
"year": "2023",
"doi": "10.3390/tomography9050153"
},
"24475793": {
"title": "Fluoroscopic balloon dilation of esophageal atresia anastomotic strictures in children and young adults: single-center study of 103 consecutive patients from 1999 to 2011.",
"authors": "Thyoka M, Barnacle A, Chippington S, et al.",
"journal": "Radiology",
"year": "2014",
"doi": "10.1148/radiol.13122184"
},
"32143903": {
"title": "The burden of esophageal dilatations following repair of esophageal atresia.",
"authors": "Campos J, Tan Tanny SP, Kuyruk S, et al.",
"journal": "J Pediatr Surg",
"year": "2020",
"doi": "10.1016/j.jpedsurg.2020.02.018"
},
"32088785": {
"title": "Factors affecting the outcome of endoscopic dilatation in refractory post-corrosive oesophageal stricture in Egyptian children: a single-centre study.",
"authors": "Tarek S, Mohsen N, Abd El-Kareem D, et al.",
"journal": "Esophagus",
"year": "2020",
"doi": "10.1007/s10388-020-00727-8"
},
"35184881": {
"title": "Predictors of clinical response of esophageal dilatations in pediatric population.",
"authors": "Aragón S, Valero J, Padilla L, et al.",
"journal": "J Pediatr Surg",
"year": "2022",
"doi": "10.1016/j.jpedsurg.2022.01.037"
},
"33749724": {
"title": "Rates of Incidental Findings in Brain Magnetic Resonance Imaging in Children.",
"authors": "Li Y, Thompson WK, Reuter C, et al.",
"journal": "JAMA Neurol",
"year": "2021",
"doi": "10.1001/jamaneurol.2021.0306"
},
"20515330": {
"title": "Prevalence and natural history of arachnoid cysts in children.",
"authors": "Al-Holou WN, Yew AY, Boomsaad ZE, et al.",
"journal": "J Neurosurg Pediatr",
"year": "2010",
"doi": "10.3171/2010.2.PEDS09464"
},
"25932776": {
"title": "A prospective natural history study of nonoperatively managed Chiari I malformation: does follow-up MRI surveillance alter surgical decision making?",
"authors": "Whitson WJ, Lane JR, Bauer DF, et al.",
"journal": "J Neurosurg Pediatr",
"year": "2015",
"doi": "10.3171/2014.12.PEDS14301"
},
"31624116": {
"title": "Incidental Brain MRI Findings in Children: A Systematic Review and Meta-Analysis.",
"authors": "Dangouloff-Ros V, Roux CJ, Boulouis G, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "2019",
"doi": "10.3174/ajnr.A6281"
},
"28942520": {
"title": "Follow-up of pineal cysts in children: is it necessary?",
"authors": "Jussila MP, Olsén P, Salokorpi N, et al.",
"journal": "Neuroradiology",
"year": "2017",
"doi": "10.1007/s00234-017-1926-8"
},
"16896908": {
"title": "Virchow-Robin spaces on magnetic resonance images: normative data, their dilatation, and a review of the literature.",
"authors": "Groeschel S, Chong WK, Surtees R, et al.",
"journal": "Neuroradiology",
"year": "2006",
"doi": "10.1007/s00234-006-0112-1"
},
"28716661": {
"title": "The prevalence and morphometry of an accessory spleen: A meta-analysis and systematic review of 22,487 patients.",
"authors": "Vikse J, Sanna B, Henry BM, et al.",
"journal": "Int J Surg",
"year": "2017",
"doi": "10.1016/j.ijsu.2017.07.045"
},
"30958740": {
"title": "The Prevalence, Clinicodemographics, and Outcomes of Incidental and Symptomatic Renal Cysts in a Pediatric Cohort Undergoing Ultrasonography.",
"authors": "O'Kelly F, McAlpine K, Abdeen N, et al.",
"journal": "J Urol",
"year": "2019",
"doi": "10.1097/JU.0000000000000264"
},
"32659844": {
"title": "[Kidney Cysts and Cystic Nephropathies in Children - A Consensus Guideline by 10 German Medical Societies].",
"authors": "Gimpel C, Bergmann C, Brinkert F, et al.",
"journal": "Klin Padiatr",
"year": "2020",
"doi": "10.1055/a-1179-0728"
},
"28669133": {
"title": "Management of Polypoid Gallbladder Lesions in Children: A Multicenter Study.",
"authors": "Ballouhey Q, Binet A, Varlet F, et al.",
"journal": "Eur J Pediatr Surg",
"year": "2018",
"doi": "10.1055/s-0037-1604114"
},
"35946883": {
"title": "Clinical Features and Outcomes of Gallbladder Polyps in Children.",
"authors": "Ferzeliyev O, Oğuz B, Soyer T, et al.",
"journal": "Turk J Gastroenterol",
"year": "2022",
"doi": "10.5152/tjg.2022.21944"
}
}
});
