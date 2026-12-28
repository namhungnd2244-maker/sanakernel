// Report templates, batch 3: kidney, urinary tract and genital organs, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 3,
"prepared": "2026-12-27",
"exams": [
{
"id": "fl-vcug",
"mod": "fl",
"name": [
"VOIDING CYSTOURETHROGRAM",
"CHỤP BÀNG QUANG NIỆU ĐẠO NGƯỢC DÒNG KHI ĐI TIỂU"
],
"lines": [
[
"technique",
[
"Bladder catheterised with a {fr} Fr feeding tube under aseptic conditions, water-soluble contrast by gravity, bladder filled to {vol} ml, pulsed fluoroscopy with last-image hold. Fluoroscopy time {time} seconds.",
"Đặt ống thông bàng quang cỡ {fr} Fr vô khuẩn, thuốc cản quang tan trong nước chảy theo trọng lực, làm đầy bàng quang {vol} ml, chiếu tia ngắt quãng, lưu hình cuối. Thời gian chiếu {time} giây."
]
],
[
"bladder",
[
"Bladder: smooth wall, normal shape and capacity, no diverticulum, no ureterocele.",
"Bàng quang: thành nhẵn, hình dạng và dung tích bình thường, không có túi thừa, không có nang niệu quản."
]
],
[
"right",
[
"Right side: no vesicoureteral reflux during filling or voiding.",
"Bên phải: không có trào ngược bàng quang - niệu quản khi làm đầy và khi đi tiểu."
]
],
[
"left",
[
"Left side: no vesicoureteral reflux during filling or voiding.",
"Bên trái: không có trào ngược bàng quang - niệu quản khi làm đầy và khi đi tiểu."
]
],
[
"urethra",
[
"Urethra during voiding: normal calibre and course, no valve, no stricture.",
"Niệu đạo khi đi tiểu: khẩu kính và đường đi bình thường, không có van, không hẹp."
]
],
[
"residual",
[
"The bladder empties completely after voiding.",
"Bàng quang thoát hết thuốc sau khi đi tiểu."
]
]
],
"end": [
[
"No vesicoureteral reflux. Normal bladder and urethra.",
"Không có trào ngược bàng quang - niệu quản. Bàng quang và niệu đạo bình thường."
]
]
},
{
"id": "us-cevus",
"mod": "us",
"name": [
"CONTRAST-ENHANCED VOIDING UROSONOGRAPHY",
"SIÊU ÂM BÀNG QUANG NIỆU QUẢN CÓ CHẤT TƯƠNG PHẢN"
],
"lines": [
[
"technique",
[
"Bladder catheterised, ultrasound contrast diluted in saline, bladder filled to {vol} ml. Kidneys and retrovesical ureters scanned with contrast-specific imaging during filling and voiding.",
"Đặt ống thông bàng quang, chất tương phản siêu âm pha nước muối sinh lý, làm đầy bàng quang {vol} ml. Khảo sát hai thận và niệu quản sau bàng quang bằng chế độ tương phản trong thì làm đầy và khi đi tiểu."
]
],
[
"bladder",
[
"Bladder: smooth wall, no ureterocele, no diverticulum.",
"Bàng quang: thành nhẵn, không có nang niệu quản, không có túi thừa."
]
],
[
"right",
[
"Right: no microbubbles in the ureter or the collecting system.",
"Bên phải: không có vi bọt trong niệu quản hay hệ thống đài bể thận."
]
],
[
"left",
[
"Left: no microbubbles in the ureter or the collecting system.",
"Bên trái: không có vi bọt trong niệu quản hay hệ thống đài bể thận."
]
],
[
"urethra",
[
"Urethra scanned through the perineum during voiding: normal calibre.",
"Niệu đạo khảo sát qua tầng sinh môn khi đi tiểu: khẩu kính bình thường."
]
]
],
"end": [
[
"No vesicoureteral reflux on contrast-enhanced voiding urosonography.",
"Không có trào ngược bàng quang - niệu quản trên siêu âm có chất tương phản."
]
]
}
],
"labels": {
"fr": [
"Catheter size, Fr",
"Cỡ ống thông, Fr"
],
"vr": [
"Volume ratio",
"Tỉ số thể tích"
],
"pv": [
"Peak reflux velocity, cm/s",
"Vận tốc dòng trào ngược, cm/s"
],
"grade": [
"Grade",
"Độ"
],
"pct": [
"Percentage, %",
"Tỉ lệ, %"
]
},
"conditions": [
{
"id": "uti",
"region": "urinary",
"urgent": 2,
"name": [
"Urinary tract infection and pyelonephritis",
"Nhiễm khuẩn tiết niệu và viêm thận bể thận"
],
"also": "nhiễm khuẩn tiết niệu; viêm thận bể thận; áp xe thận; viêm bàng quang; sẹo thận; UTI; pyelonephritis; DMSA",
"fig": "pyelonephritis children ultrasound",
"variants": [
{
"id": "pyelo",
"exam": "us-urinary",
"name": [
"Acute pyelonephritis",
"Viêm thận bể thận cấp"
],
"set": {
"right": [
"{side} kidney: length {len} mm, {enlarged|of normal size}, {a wedge-shaped hyperechoic|a hypoechoic} area at the {upper pole|mid portion|lower pole} with reduced flow on colour Doppler, loss of corticomedullary differentiation there. Urothelium of the renal pelvis thickened to {thick} mm.",
"Thận {side}: dài {len} mm, {to|kích thước bình thường}, có vùng {tăng âm hình chêm|giảm âm} ở {cực trên|phần giữa|cực dưới}, giảm tưới máu trên Doppler màu, mất phân biệt vỏ tủy tại vùng này. Niêm mạc bể thận dày {thick} mm."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
]
},
"drop": [],
"end": [
[
"Signs of acute pyelonephritis of the {side} kidney, {upper pole|mid portion|lower pole}, without abscess or obstruction.",
"Hình ảnh viêm thận bể thận cấp thận {side}, vùng {cực trên|phần giữa|cực dưới}, chưa thấy áp xe hay tắc nghẽn."
]
]
},
{
"id": "abscess",
"exam": "us-urinary",
"name": [
"Renal abscess",
"Áp xe thận"
],
"set": {
"right": [
"{side} kidney: length {len} mm, rounded {hypoechoic|complex} collection {size} mm in the {upper pole|mid portion|lower pole}, with a thick wall, debris, no internal flow and hyperaemia around it.",
"Thận {side}: dài {len} mm, ổ tụ dịch {giảm âm|hỗn hợp âm} hình tròn {size} mm ở {cực trên|phần giữa|cực dưới}, thành dày, có cặn, không có dòng chảy bên trong, tăng tưới máu xung quanh."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
],
"other": [
"{No perinephric collection|Perinephric collection extending from the abscess}.",
"{Không có tụ dịch quanh thận|Có tụ dịch quanh thận lan từ ổ áp xe}."
]
},
"drop": [],
"end": [
[
"Renal abscess of {size} mm in the {side} kidney. Antibiotics; drainage may be considered for an abscess over about 3 cm or one that does not respond.",
"Áp xe thận {side} kích thước {size} mm. Kháng sinh; cân nhắc dẫn lưu khi ổ áp xe lớn trên khoảng 3 cm hoặc không đáp ứng điều trị."
]
]
},
{
"id": "cystitis",
"exam": "us-urinary",
"name": [
"Cystitis",
"Viêm bàng quang"
],
"set": {
"bladder": [
"Bladder wall diffusely thickened to {thick} mm (distended bladder), {with echogenic debris|clear content}, hyperaemic.",
"Thành bàng quang dày lan tỏa {thick} mm (khi bàng quang căng), {có cặn lắng tăng âm|dịch trong}, tăng tưới máu."
]
},
"drop": [],
"end": [
[
"Diffuse bladder wall thickening consistent with cystitis. Kidneys and ureters normal.",
"Dày thành bàng quang lan tỏa, phù hợp viêm bàng quang. Thận và niệu quản bình thường."
]
]
},
{
"id": "normal-after",
"exam": "us-urinary",
"name": [
"Normal scan after a first febrile UTI",
"Siêu âm bình thường sau đợt nhiễm khuẩn tiết niệu có sốt đầu tiên"
],
"set": {
"right": [
"Right kidney: length {len} mm, normal parenchyma, no dilatation, no scar.",
"Thận phải: dài {len} mm, nhu mô bình thường, không giãn, không có sẹo."
],
"left": [
"Left kidney: length {len2} mm, normal parenchyma, no dilatation, no scar.",
"Thận trái: dài {len2} mm, nhu mô bình thường, không giãn, không có sẹo."
]
},
"drop": [],
"end": [
[
"Normal kidneys and bladder after a first febrile urinary tract infection. A normal ultrasound does not exclude vesicoureteral reflux.",
"Thận và bàng quang bình thường sau đợt nhiễm khuẩn tiết niệu có sốt đầu tiên. Siêu âm bình thường không loại trừ trào ngược bàng quang - niệu quản."
]
]
},
{
"id": "scar",
"exam": "us-urinary",
"name": [
"Scarring after pyelonephritis",
"Sẹo thận sau viêm thận bể thận"
],
"set": {
"right": [
"{side} kidney: length {len} mm, {smaller than expected for age|of normal length}, cortical thinning with a notch at the {upper pole|lower pole} over a blunted calyx.",
"Thận {side}: dài {len} mm, {nhỏ hơn so với tuổi|chiều dài bình thường}, vỏ thận mỏng, có khuyết bờ ở {cực trên|cực dưới} tương ứng đài thận tù."
],
"left": [
"{opp} kidney: length {len2} mm, {normal|with compensatory growth}.",
"Thận {opp}: dài {len2} mm, {bình thường|phì đại bù trừ}."
]
},
"drop": [],
"end": [
[
"Focal cortical scarring of the {side} kidney. DMSA scintigraphy confirms scars and measures differential function.",
"Sẹo vỏ thận khu trú thận {side}. Xạ hình DMSA giúp xác định sẹo và đo chức năng thận từng bên."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Fever without a source in an infant, or fever with flank pain, dysuria and a positive urine culture.",
"Sốt không rõ ổ ở trẻ nhũ nhi, hoặc sốt kèm đau hông lưng, tiểu buốt và cấy nước tiểu dương tính."
]
},
{
"kind": "epi",
"text": [
"After a first infection in infants, ultrasound was abnormal in about 1 in 9, more often under 3 months of age or with germs other than E. coli.",
"Sau đợt nhiễm khuẩn đầu tiên ở trẻ nhũ nhi, siêu âm bất thường ở khoảng 1/9 trẻ, thường hơn ở trẻ dưới 3 tháng hoặc do vi khuẩn không phải E. coli."
],
"ref": "30017745",
"quote": "Altered renal ultrasound was found in 35 cases (11.4%; 95% CI 8.3-15.5)"
},
{
"kind": "trap",
"text": [
"A normal ultrasound does not exclude vesicoureteral reflux.",
"Siêu âm bình thường không loại trừ trào ngược bàng quang - niệu quản."
],
"ref": "25817157",
"quote": "Renal ultrasound is not reliable for predicting voiding cystourethrogram findings such as vesicoureteral reflux."
},
{
"kind": "cut",
"text": [
"Contrast-enhanced ultrasound detects pyelonephritis with an accuracy of about 80 to 85% against DMSA and CT, without radiation.",
"Siêu âm có chất tương phản phát hiện viêm thận bể thận với độ chính xác khoảng 80 đến 85% so với DMSA và cắt lớp, không dùng tia xạ."
],
"ref": "32612243",
"quote": "The diagnostic accuracy of CEUS for the diagnosis of acute pyelonephritis was 80.3% and 84.6% compared to the DMSA scan and CT, respectively."
},
{
"kind": "next",
"text": [
"No imaging pathway after a first febrile infection is ideal: guidelines trade the number of reflux cases found against cost and radiation.",
"Không có quy trình hình ảnh nào sau nhiễm khuẩn có sốt đầu tiên là lý tưởng: các hướng dẫn đánh đổi giữa số ca trào ngược phát hiện được với chi phí và tia xạ."
],
"ref": "23439905",
"quote": "There is no ideal diagnostic protocol following a first febrile urinary tract infection."
},
{
"kind": "next",
"text": [
"Guidelines differ on which children need a voiding study after infection.",
"Các hướng dẫn khác nhau về việc trẻ nào cần chụp bàng quang ngược dòng sau nhiễm khuẩn."
],
"ref": "37252727",
"quote": "clinical practice guideline recommendations vary"
},
{
"kind": "ddx",
"text": [
"Renal tumour or haematoma for a focal lesion, reflux nephropathy, xanthogranulomatous pyelonephritis, appendicitis or a pelvic abscess for flank pain.",
"U thận hoặc tụ máu khi có tổn thương khu trú, bệnh thận do trào ngược, viêm thận bể thận u hạt vàng, viêm ruột thừa hoặc áp xe tiểu khung khi đau hông lưng."
]
}
],
"see": []
},
{
"id": "vur",
"region": "urinary",
"urgent": 2,
"name": [
"Vesicoureteral reflux",
"Trào ngược bàng quang - niệu quản"
],
"also": "trào ngược bàng quang niệu quản; VUR; chụp bàng quang ngược dòng; VCUG; MCU; ceVUS; độ trào ngược",
"fig": "vesicoureteral reflux voiding cystourethrogram",
"variants": [
{
"id": "low",
"exam": "fl-vcug",
"name": [
"Low-grade reflux",
"Trào ngược độ thấp"
],
"set": {
"right": [
"{side} side: reflux during {filling|voiding} {into the ureter only, not reaching the pelvis|into the ureter, pelvis and calyces without dilatation}, starting at a bladder volume of {vol2} ml.",
"Bên {side}: trào ngược khi {làm đầy|đi tiểu} {chỉ vào niệu quản, chưa tới bể thận|lên niệu quản, bể thận và đài thận, không giãn}, xuất hiện khi bàng quang có {vol2} ml."
],
"left": [
"{opp} side: no reflux.",
"Bên {opp}: không có trào ngược."
]
},
"drop": [],
"end": [
[
"{side} vesicoureteral reflux, grade {grade} of 5 (international grading). Bladder volume at onset {vol2} ml.",
"Trào ngược bàng quang - niệu quản bên {side}, độ {grade}/5 theo phân độ quốc tế. Thể tích bàng quang khi bắt đầu trào ngược {vol2} ml."
]
]
},
{
"id": "high",
"exam": "fl-vcug",
"name": [
"High-grade reflux",
"Trào ngược độ cao"
],
"set": {
"right": [
"{side} side: reflux during {filling|voiding}, starting at {vol2} ml, with {moderate dilatation and blunting of the fornices|tortuous ureter, marked dilatation and loss of papillary impressions}. {Intrarenal reflux|No intrarenal reflux}.",
"Bên {side}: trào ngược khi {làm đầy|đi tiểu}, xuất hiện khi bàng quang có {vol2} ml, {giãn vừa, tù các góc đài|niệu quản ngoằn ngoèo, giãn nhiều, mất ấn nhú}. {Có|Không có} trào ngược trong nhu mô thận."
],
"left": [
"{opp} side: {no reflux|reflux grade {grade2} of 5}.",
"Bên {opp}: {không có trào ngược|trào ngược độ {grade2}/5}."
],
"residual": [
"{Complete emptying|Post-void residual with refluxed contrast returning to the bladder}.",
"{Thoát hết thuốc|Còn nước tiểu tồn lưu do thuốc trào ngược chảy lại vào bàng quang}."
]
},
"drop": [],
"end": [
[
"High-grade {side} vesicoureteral reflux, grade {grade} of 5, starting at {vol2} ml. Paediatric urology consultation advised.",
"Trào ngược bàng quang - niệu quản bên {side} độ cao, độ {grade}/5, xuất hiện khi bàng quang có {vol2} ml. Đề nghị khám niệu nhi."
]
]
},
{
"id": "cevus",
"exam": "us-cevus",
"name": [
"Reflux on contrast ultrasound",
"Trào ngược trên siêu âm có chất tương phản"
],
"set": {
"right": [
"{side}: microbubbles {in the distal ureter|in the ureter and the pelvis without dilatation|in a dilated pelvis and calyces} during {filling|voiding}.",
"Bên {side}: có vi bọt {trong niệu quản đoạn xa|trong niệu quản và bể thận, không giãn|trong bể thận và đài thận giãn} khi {làm đầy|đi tiểu}."
],
"left": [
"{opp}: no microbubbles in the ureter or the collecting system.",
"Bên {opp}: không có vi bọt trong niệu quản hay hệ thống đài bể thận."
]
},
"drop": [],
"end": [
[
"{side} vesicoureteral reflux on contrast-enhanced voiding urosonography, grade {grade} of 5.",
"Trào ngược bàng quang - niệu quản bên {side} trên siêu âm có chất tương phản, độ {grade}/5."
]
]
},
{
"id": "normal",
"exam": "fl-vcug",
"name": [
"No reflux, with bladder volume recorded",
"Không trào ngược, có ghi thể tích bàng quang"
],
"set": {
"technique": [
"Bladder catheterised with a {fr} Fr feeding tube, filled by gravity to {vol} ml, which is {above|below} the expected capacity for age, {one|two} filling cycles, pulsed fluoroscopy. Fluoroscopy time {time} seconds.",
"Đặt ống thông bàng quang cỡ {fr} Fr, làm đầy theo trọng lực đến {vol} ml, {trên|dưới} dung tích dự kiến theo tuổi, {một|hai} chu kỳ làm đầy, chiếu tia ngắt quãng. Thời gian chiếu {time} giây."
]
},
"drop": [],
"end": [
[
"No vesicoureteral reflux up to a bladder volume of {vol} ml. Normal urethra.",
"Không có trào ngược bàng quang - niệu quản đến thể tích bàng quang {vol} ml. Niệu đạo bình thường."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Febrile urinary tract infections, especially recurrent ones; antenatal dilatation; a sibling with reflux.",
"Nhiễm khuẩn tiết niệu có sốt, nhất là tái phát; giãn đường tiết niệu trước sinh; anh chị em có trào ngược."
]
},
{
"kind": "next",
"text": [
"A standard protocol for the voiding study is recommended so that results can be compared; grading follows the International Reflux Study.",
"Nên dùng quy trình chuẩn khi chụp bàng quang ngược dòng để so sánh được kết quả; phân độ theo Nghiên cứu Trào ngược Quốc tế."
],
"ref": "27940792",
"quote": "Current protocols for performing and interpreting a VCUG are based on the International Reflux Study in 1985."
},
{
"kind": "trap",
"text": [
"Readers cannot judge the timing of reflux reliably from the images: record the bladder volume at the onset of reflux.",
"Người đọc không đánh giá tin cậy được thời điểm trào ngược từ hình ảnh: hãy ghi thể tích bàng quang lúc bắt đầu trào ngược."
],
"ref": "32185448",
"quote": "recommending the routine recording of bladder volume at the onset of VUR as a standard component of all VCUGs"
},
{
"kind": "cut",
"text": [
"Against the voiding cystourethrogram, contrast ultrasound had a sensitivity of 75 to 86% and a specificity of 79 to 91%; reflux is intermittent, so the two can disagree.",
"So với chụp bàng quang ngược dòng, siêu âm có chất tương phản có độ nhạy 75 đến 86% và độ đặc hiệu 79 đến 91%; trào ngược xảy ra từng lúc nên hai phương pháp có thể không khớp."
],
"ref": "36333198",
"quote": "Sensitivity and specificity of ceVUS for VUR detection were identical for both raters: right kidney 75%/90.9%; left kidney 85.7%/78.9%"
},
{
"kind": "next",
"text": [
"Contrast-enhanced voiding urosonography is a safe, radiation-free way to detect and grade reflux and to see the urethra.",
"Siêu âm bàng quang niệu quản có chất tương phản là phương pháp an toàn, không tia xạ để phát hiện, phân độ trào ngược và khảo sát niệu đạo."
],
"ref": "33787945",
"quote": "Contrast-enhanced voiding urosonography (ceVUS) is a well-established, sensitive and safe ultrasound (US) modality for detecting and grading vesicoureteral reflux (VUR) and urethral imaging in children."
},
{
"kind": "ddx",
"text": [
"Posterior urethral valves and neurogenic bladder cause secondary reflux; look at the urethra and the bladder wall. A paraureteral diverticulum can mimic reflux.",
"Van niệu đạo sau và bàng quang thần kinh gây trào ngược thứ phát; cần khảo sát niệu đạo và thành bàng quang. Túi thừa cạnh lỗ niệu quản có thể giống trào ngược."
]
}
],
"see": []
},
{
"id": "hydronephrosis",
"region": "urinary",
"urgent": 2,
"name": [
"Hydronephrosis and urinary tract dilation (UTD)",
"Thận ứ nước, giãn đường tiết niệu (UTD)"
],
"also": "giãn bể thận; hẹp khúc nối; UPJ; niệu quản to; megaureter; ứ mủ thận; UTD",
"fig": "hydronephrosis children ultrasound",
"variants": [
{
"id": "p1",
"exam": "us-urinary",
"name": [
"UTD P1, low risk",
"UTD P1, nguy cơ thấp"
],
"set": {
"right": [
"{side} kidney: length {len} mm, renal pelvis {ap} mm (anteroposterior), central calyces {dilated|not dilated}, peripheral calyces not dilated, parenchyma of normal thickness and echogenicity.",
"Thận {side}: dài {len} mm, đường kính trước sau bể thận {ap} mm, đài trung tâm {giãn|không giãn}, đài ngoại vi không giãn, nhu mô dày và hồi âm bình thường."
],
"left": [
"{opp} kidney: length {len2} mm, no dilatation.",
"Thận {opp}: dài {len2} mm, không giãn."
]
},
"drop": [],
"end": [
[
"{side} urinary tract dilation, UTD P1. Follow-up ultrasound in 1 to 6 months.",
"Giãn đường tiết niệu {side}, UTD P1. Đề nghị siêu âm lại sau 1 đến 6 tháng."
]
]
},
{
"id": "p2",
"exam": "us-urinary",
"name": [
"UTD P2, intermediate risk",
"UTD P2, nguy cơ trung bình"
],
"set": {
"right": [
"{side} kidney: length {len} mm, renal pelvis {ap} mm, peripheral calyces dilated, parenchyma of normal thickness and echogenicity.",
"Thận {side}: dài {len} mm, đường kính trước sau bể thận {ap} mm, đài ngoại vi giãn, nhu mô dày và hồi âm bình thường."
],
"left": [
"{opp} kidney: length {len2} mm, no dilatation.",
"Thận {opp}: dài {len2} mm, không giãn."
],
"ureters": [
"Ureter {not dilated|dilated, {d} mm}.",
"Niệu quản {không giãn|giãn, {d} mm}."
]
},
"drop": [],
"end": [
[
"{side} urinary tract dilation, UTD P2. Follow-up ultrasound in 1 to 3 months; further tests to be decided by the urologist.",
"Giãn đường tiết niệu {side}, UTD P2. Đề nghị siêu âm lại sau 1 đến 3 tháng; khảo sát thêm theo bác sĩ niệu nhi."
]
]
},
{
"id": "p3",
"exam": "us-urinary",
"name": [
"UTD P3, high risk",
"UTD P3, nguy cơ cao"
],
"set": {
"right": [
"{side} kidney: length {len} mm, renal pelvis {ap} mm, all calyces dilated, parenchyma {thinned to {thick} mm|echogenic|with cortical cysts}.",
"Thận {side}: dài {len} mm, đường kính trước sau bể thận {ap} mm, giãn toàn bộ đài thận, nhu mô {mỏng còn {thick} mm|tăng âm|có nang vỏ}."
],
"left": [
"{opp} kidney: length {len2} mm, no dilatation.",
"Thận {opp}: dài {len2} mm, không giãn."
],
"ureters": [
"Ureter {not dilated|dilated, {d} mm}.",
"Niệu quản {không giãn|giãn, {d} mm}."
],
"bladder": [
"Bladder: wall {thick2} mm, {no ureterocele|ureterocele}.",
"Bàng quang: thành {thick2} mm, {không có|có} nang niệu quản."
]
},
"drop": [],
"end": [
[
"{side} urinary tract dilation, UTD P3. Early paediatric urology consultation advised.",
"Giãn đường tiết niệu {side}, UTD P3. Đề nghị khám niệu nhi sớm."
]
]
},
{
"id": "upj",
"exam": "us-urinary",
"name": [
"Ureteropelvic junction obstruction",
"Hẹp khúc nối bể thận - niệu quản"
],
"set": {
"right": [
"{side} kidney: length {len} mm, large renal pelvis {ap} mm ending abruptly at the ureteropelvic junction, dilated calyces, parenchyma {thick} mm. {No crossing vessel seen|Possible crossing vessel at the junction}.",
"Thận {side}: dài {len} mm, bể thận giãn lớn {ap} mm, dừng đột ngột tại khúc nối, các đài giãn, nhu mô dày {thick} mm. {Không thấy mạch máu bắt chéo|Có thể có mạch máu bắt chéo tại khúc nối}."
],
"left": [
"{opp} kidney: length {len2} mm, no dilatation.",
"Thận {opp}: dài {len2} mm, không giãn."
],
"ureters": [
"Ureters not dilated.",
"Niệu quản hai bên không giãn."
]
},
"drop": [],
"end": [
[
"{side} hydronephrosis, probably from ureteropelvic junction obstruction. Diuretic renography (MAG3) and paediatric urology consultation advised.",
"Thận {side} ứ nước, nghĩ nhiều do hẹp khúc nối bể thận - niệu quản. Đề nghị xạ hình thận lợi tiểu (MAG3) và khám niệu nhi."
]
]
},
{
"id": "megaureter",
"exam": "us-urinary",
"name": [
"Primary megaureter",
"Niệu quản to nguyên phát"
],
"set": {
"right": [
"{side} kidney: length {len} mm, renal pelvis {ap} mm, calyces {dilated|not dilated}.",
"Thận {side}: dài {len} mm, bể thận {ap} mm, đài thận {giãn|không giãn}."
],
"left": [
"{opp} kidney: length {len2} mm, no dilatation.",
"Thận {opp}: dài {len2} mm, không giãn."
],
"ureters": [
"{side} ureter dilated along its whole length, {d} mm behind the bladder, tapering at the vesicoureteric junction, with {active|weak} peristalsis.",
"Niệu quản {side} giãn toàn bộ, đường kính {d} mm sau bàng quang, thuôn nhỏ tại chỗ nối niệu quản - bàng quang, nhu động {mạnh|yếu}."
],
"bladder": [
"Bladder: thin wall, no ureterocele.",
"Bàng quang: thành mỏng, không có nang niệu quản."
]
},
"drop": [],
"end": [
[
"{side} megaureter, {d} mm behind the bladder. A voiding study separates refluxing from obstructed megaureter; diuretic renography if not refluxing.",
"Niệu quản to bên {side}, {d} mm sau bàng quang. Chụp bàng quang ngược dòng để phân biệt thể trào ngược và thể tắc nghẽn; xạ hình thận lợi tiểu nếu không trào ngược."
]
]
},
{
"id": "pyonephrosis",
"exam": "us-urinary",
"name": [
"Infected obstructed kidney (pyonephrosis)",
"Ứ mủ thận"
],
"set": {
"right": [
"{side} kidney: length {len} mm, dilated pelvis {ap} mm and calyces filled with {mobile echogenic debris|a fluid-debris level}, thickened urothelium.",
"Thận {side}: dài {len} mm, bể thận giãn {ap} mm và đài thận chứa {cặn tăng âm di động|mức dịch - cặn}, niêm mạc dày."
],
"left": [
"{opp} kidney: length {len2} mm, no dilatation.",
"Thận {opp}: dài {len2} mm, không giãn."
]
},
"drop": [],
"end": [
[
"Obstructed {side} kidney with infected content (pyonephrosis). Urgent decompression to be discussed with the urologist.",
"Thận {side} tắc nghẽn, dịch nhiễm khuẩn (ứ mủ thận). Đề nghị bàn với bác sĩ niệu về giải áp khẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Often known before birth; later infection, flank pain, a mass or haematuria after minor trauma.",
"Thường đã biết trước sinh; về sau có thể nhiễm khuẩn, đau hông lưng, sờ thấy khối hoặc tiểu máu sau chấn thương nhẹ."
]
},
{
"kind": "epi",
"text": [
"Dilatation is seen in 1 to 2% of fetuses.",
"Giãn đường tiết niệu gặp ở 1 đến 2% thai nhi."
],
"ref": "25435247",
"quote": "Urinary tract (UT) dilation is sonographically identified in 1-2% of fetuses"
},
{
"kind": "cut",
"text": [
"Over 48 hours of age: P1 pelvis 10 to under 15 mm or central calyces; P2 15 mm or more, peripheral calyces or ureter; P3 abnormal parenchyma or bladder. A pelvis over 20 mm strongly predicted an obstructive renogram.",
"Sau 48 giờ tuổi: P1 bể thận 10 đến dưới 15 mm hoặc giãn đài trung tâm; P2 từ 15 mm, giãn đài ngoại vi hoặc niệu quản; P3 bất thường nhu mô hoặc bàng quang. Bể thận trên 20 mm dự báo mạnh xạ hình tắc nghẽn."
],
"ref": "29797216",
"quote": "An APD of greater than 20 mm had 15.8 times (95% CI 5.72-43.69) higher likelihood of having obstruction MAG3 findings."
},
{
"kind": "ddx",
"text": [
"Ureteropelvic junction obstruction is the most common cause of antenatal hydronephrosis; also reflux, megaureter, duplex kidney with ureterocele, posterior urethral valves, multicystic dysplastic kidney.",
"Hẹp khúc nối là nguyên nhân hay gặp nhất của thận ứ nước trước sinh; ngoài ra trào ngược, niệu quản to, thận đôi có nang niệu quản, van niệu đạo sau, thận đa nang loạn sản."
],
"ref": "33470672",
"quote": "Ureteropelvic junction obstruction (UPJO) is the most common cause of prenatally diagnosed hydronephrosis."
},
{
"kind": "trap",
"text": [
"In a resolving primary megaureter the distal ureter is the last to shrink; persistent distal dilatation alone does not mean failure.",
"Khi niệu quản to nguyên phát đang cải thiện, đoạn xa là đoạn thu nhỏ sau cùng; còn giãn đoạn xa đơn thuần chưa phải là thất bại."
],
"ref": "37776954",
"quote": "Distal ureteric dilatation takes up to 10 months longer to resolve compared to that of proximal and mid-ureteric segments, as well as that of the renal pelvis."
},
{
"kind": "trap",
"text": [
"Measure the pelvis in the transverse plane inside the renal outline, with a well hydrated child and an empty bladder; a full bladder can enlarge it.",
"Đo bể thận trên mặt cắt ngang trong bờ thận, trẻ đủ nước và bàng quang đã đi tiểu; bàng quang căng có thể làm bể thận to hơn."
]
},
{
"kind": "next",
"text": [
"Renal ultrasound and diuretic MAG3 renography are the tests for suspected junction obstruction; most cases are followed without surgery.",
"Siêu âm thận và xạ hình MAG3 lợi tiểu là các khảo sát cho nghi hẹp khúc nối; phần lớn được theo dõi không cần phẫu thuật."
],
"ref": "28723527",
"quote": "Renal US and diuretic radioisotope renography with choice of technetium99m mercaptocetyltriglycine are invaluable imaging modalities for the detection of UPJO."
}
],
"see": []
},
{
"id": "puv",
"region": "urinary",
"urgent": 3,
"name": [
"Posterior urethral valves",
"Van niệu đạo sau"
],
"also": "van niệu đạo sau; dấu lỗ khóa; bàng quang chống đối; tắc nghẽn đường ra bàng quang; PUV; keyhole sign",
"fig": "posterior urethral valve",
"variants": [
{
"id": "typical",
"exam": "us-urinary",
"name": [
"Newborn boy, ultrasound",
"Trẻ trai sơ sinh, siêu âm"
],
"set": {
"right": [
"Right kidney: length {len} mm, {dilated pelvis {ap} mm and calyces|echogenic parenchyma with small cortical cysts}.",
"Thận phải: dài {len} mm, {giãn bể thận {ap} mm và đài thận|nhu mô tăng âm, có nang nhỏ ở vỏ}."
],
"left": [
"Left kidney: length {len2} mm, {dilated pelvis and calyces|echogenic parenchyma}.",
"Thận trái: dài {len2} mm, {giãn bể thận và đài thận|nhu mô tăng âm}."
],
"ureters": [
"Both ureters dilated, up to {d} mm.",
"Niệu quản hai bên giãn, tới {d} mm."
],
"bladder": [
"Bladder wall thickened to {thick} mm and trabeculated, {with|without} diverticula. Dilated posterior urethra on perineal scanning (keyhole sign).",
"Thành bàng quang dày {thick} mm, có bè cơ, {có|không có} túi thừa. Niệu đạo sau giãn khi siêu âm qua tầng sinh môn (dấu lỗ khóa)."
]
},
"drop": [],
"end": [
[
"Bilateral hydroureteronephrosis with a thick-walled bladder and dilated posterior urethra, suggesting posterior urethral valves. Urgent bladder drainage, voiding cystourethrogram and paediatric urology consultation.",
"Giãn niệu quản - thận hai bên, thành bàng quang dày, niệu đạo sau giãn, gợi ý van niệu đạo sau. Đề nghị dẫn lưu bàng quang khẩn, chụp bàng quang niệu đạo ngược dòng và hội chẩn niệu nhi."
]
]
},
{
"id": "vcug",
"exam": "fl-vcug",
"name": [
"Voiding cystourethrogram",
"Chụp bàng quang niệu đạo ngược dòng"
],
"set": {
"bladder": [
"Bladder: trabeculated wall {with|without} diverticula, elongated shape.",
"Bàng quang: thành có bè cơ, {có|không có} túi thừa, hình dạng thuôn dài."
],
"urethra": [
"Posterior urethra dilated and elongated, with an abrupt change of calibre at the level of the valves and a thin stream below. Bladder neck {prominent|normal}.",
"Niệu đạo sau giãn và dài, thay đổi khẩu kính đột ngột tại vị trí van, dòng thuốc phía dưới mảnh. Cổ bàng quang {nhô cao|bình thường}."
],
"right": [
"Right side: {no reflux|reflux grade {grade} of 5}.",
"Bên phải: {không có trào ngược|trào ngược độ {grade}/5}."
],
"left": [
"Left side: {no reflux|reflux grade {grade2} of 5}.",
"Bên trái: {không có trào ngược|trào ngược độ {grade2}/5}."
],
"residual": [
"Large post-void residual.",
"Nước tiểu tồn lưu nhiều sau khi đi tiểu."
]
},
"drop": [],
"end": [
[
"Posterior urethral valves. Paediatric urology consultation for valve ablation.",
"Van niệu đạo sau. Đề nghị hội chẩn niệu nhi để cắt van."
]
]
},
{
"id": "after",
"exam": "fl-vcug",
"name": [
"After valve ablation",
"Sau cắt van"
],
"set": {
"urethra": [
"Posterior urethra {now of near normal calibre|still dilated, residual valve tissue suspected}, no stricture of the anterior urethra.",
"Niệu đạo sau {đã gần bình thường|vẫn còn giãn, nghi còn sót van}, niệu đạo trước không hẹp."
],
"bladder": [
"Bladder wall {still trabeculated|smoother than before}.",
"Thành bàng quang {vẫn còn bè cơ|đã nhẵn hơn trước}."
]
},
"drop": [],
"end": [
[
"After ablation of posterior urethral valves: {no residual obstruction|possible residual valve}.",
"Sau cắt van niệu đạo sau: {không còn tắc nghẽn|có thể còn sót van}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Antenatal bilateral hydronephrosis with a thick bladder, or a newborn boy with a weak stream, a palpable bladder, urinary infection or poor kidney function.",
"Thận ứ nước hai bên trước sinh kèm bàng quang dày, hoặc trẻ trai sơ sinh tiểu yếu, cầu bàng quang, nhiễm khuẩn tiết niệu hoặc suy thận."
]
},
{
"kind": "epi",
"text": [
"Posterior urethral valves are a significant cause of illness, death and ongoing renal damage in children.",
"Van niệu đạo sau là nguyên nhân quan trọng gây bệnh tật, tử vong và tổn thương thận kéo dài ở trẻ em."
],
"ref": "21822988",
"quote": "Posterior urethral valve (PUV) is a significant cause of morbidity, mortality and ongoing renal damage in children."
},
{
"kind": "cut",
"text": [
"A thick bladder wall and a dilated posterior urethra (keyhole sign) suggest posterior urethral valves; prenatal ultrasound cannot predict renal function with confidence.",
"Thành bàng quang dày và niệu đạo sau giãn (dấu lỗ khóa) gợi ý van niệu đạo sau; siêu âm trước sinh không dự báo chắc chắn được chức năng thận."
],
"ref": "24524801",
"quote": "Thick bladder walls and a dilated posterior urethra (keyhole sign) are suggestive of posterior urethral valves."
},
{
"kind": "ddx",
"text": [
"Urethral atresia or stenosis, prune belly syndrome, and in a girl a cloacal anomaly can look the same before birth.",
"Teo hoặc hẹp niệu đạo, hội chứng bụng quả mận, và ở bé gái là dị tật ổ nhớp có thể có hình ảnh giống trước sinh."
],
"ref": "32978001",
"quote": "Although the most common underlying diagnosis is posterior urethral valves, the prenatal appearance may be similar with urethral atresia or stenosis, the Prune-Belly Syndrome, or even a cloacal anomaly in a female."
},
{
"kind": "trap",
"text": [
"Neonatal echogenic kidneys, cysts or bilateral reflux did not predict renal failure by 3 years of age; avoid stating a prognosis from the scan alone.",
"Thận tăng âm, nang hay trào ngược hai bên ở thời kỳ sơ sinh không dự báo suy thận lúc 3 tuổi; tránh đưa tiên lượng chỉ dựa vào siêu âm."
],
"ref": "27401742",
"quote": "Presence of cortical hyperechogenicity, cystic changes or bilateral reflux cannot be considered prognostic of renal failure by the age of 3 years."
},
{
"kind": "next",
"text": [
"The nadir creatinine predicts kidney and bladder outcome; boys with a high nadir need early bladder assessment.",
"Creatinin thấp nhất dự báo kết cục thận và bàng quang; trẻ có creatinin thấp nhất cao cần đánh giá bàng quang sớm."
],
"ref": "35184944",
"quote": "Boys with high nadir creatinine could benefit from early bladder function evaluation and management."
}
],
"see": []
},
{
"id": "duplex",
"region": "urinary",
"urgent": 1,
"name": [
"Duplex kidney, ureterocele and ectopic ureter",
"Thận niệu quản đôi, nang niệu quản và niệu quản lạc chỗ"
],
"also": "thận đôi; niệu quản đôi; nang niệu quản; niệu quản lạc chỗ; Weigert-Meyer; hoa huệ rủ; duplex kidney; ureterocele",
"fig": "duplex kidney ureterocele",
"variants": [
{
"id": "ureterocele",
"exam": "us-urinary",
"name": [
"Obstructed upper pole with ureterocele",
"Cực trên tắc nghẽn kèm nang niệu quản"
],
"set": {
"right": [
"{side} kidney: length {len} mm, duplex, with two separate sinus echoes. Upper pole moiety dilated, pelvis {ap} mm, parenchyma {thick} mm. Lower pole moiety {not dilated|dilated}.",
"Thận {side}: dài {len} mm, thận đôi, hai xoang thận tách biệt. Cực trên giãn, bể thận {ap} mm, nhu mô dày {thick} mm. Cực dưới {không giãn|giãn}."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
],
"ureters": [
"Upper pole ureter dilated, {d} mm, down to the bladder.",
"Niệu quản cực trên giãn {d} mm, xuống tới bàng quang."
],
"bladder": [
"Thin-walled cystic structure {size} mm in the bladder at the {side} ureteric orifice (ureterocele).",
"Cấu trúc nang thành mỏng {size} mm trong bàng quang tại lỗ niệu quản {side} (nang niệu quản)."
]
},
"drop": [],
"end": [
[
"{side} duplex kidney with an obstructed upper pole and an ureterocele. Voiding study for lower pole reflux and paediatric urology consultation advised.",
"Thận đôi bên {side}, cực trên tắc nghẽn kèm nang niệu quản. Đề nghị chụp bàng quang ngược dòng tìm trào ngược cực dưới và khám niệu nhi."
]
]
},
{
"id": "simple",
"exam": "us-urinary",
"name": [
"Uncomplicated duplex kidney",
"Thận đôi không biến chứng"
],
"set": {
"right": [
"{side} kidney: length {len} mm, larger than the other, with a band of parenchyma dividing two sinus echoes. Neither moiety dilated.",
"Thận {side}: dài {len} mm, lớn hơn bên đối diện, có dải nhu mô chia hai xoang thận. Không cực nào giãn."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
]
},
"drop": [],
"end": [
[
"{side} duplex kidney without dilatation. No further imaging needed without symptoms.",
"Thận đôi bên {side}, không giãn. Không cần khảo sát thêm nếu không có triệu chứng."
]
]
},
{
"id": "ectopic",
"exam": "us-urinary",
"name": [
"Ectopic ureter in a girl who is always wet",
"Niệu quản lạc chỗ ở bé gái són tiểu liên tục"
],
"set": {
"right": [
"{side} kidney: length {len} mm, {a small dysplastic upper pole with a dilated collecting system|no clear duplication on ultrasound}.",
"Thận {side}: dài {len} mm, {cực trên nhỏ, loạn sản, hệ đài bể giãn|chưa thấy rõ thận đôi trên siêu âm}."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
],
"ureters": [
"{A dilated ureter runs below the bladder neck towards the {urethra|vagina}|No dilated ureter seen}.",
"{Niệu quản giãn đi xuống dưới cổ bàng quang về phía {niệu đạo|âm đạo}|Không thấy niệu quản giãn}."
]
},
"drop": [],
"end": [
[
"{Findings suggesting an ectopic ureter from the {side} upper pole|No ectopic ureter seen; ultrasound does not exclude it}. MR urography is the test of choice.",
"{Hình ảnh gợi ý niệu quản lạc chỗ từ cực trên thận {side}|Chưa thấy niệu quản lạc chỗ; siêu âm không loại trừ}. Cộng hưởng từ hệ tiết niệu là khảo sát được lựa chọn."
]
]
},
{
"id": "reflux-lower",
"exam": "fl-vcug",
"name": [
"Reflux into the lower pole",
"Trào ngược vào cực dưới"
],
"set": {
"right": [
"{side} side: reflux into the lower pole moiety only, with a drooping-lily appearance of the calyces displaced by the upper pole, grade {grade} of 5.",
"Bên {side}: trào ngược chỉ vào cực dưới, các đài thận bị cực trên đẩy lệch tạo hình hoa huệ rủ, độ {grade}/5."
],
"bladder": [
"{Filling defect of an ureterocele at the {side} trigone|No ureterocele}.",
"{Hình khuyết của nang niệu quản ở vùng tam giác bên {side}|Không có nang niệu quản}."
],
"left": [
"{opp} side: no reflux.",
"Bên {opp}: không có trào ngược."
]
},
"drop": [],
"end": [
[
"{side} duplex kidney with reflux into the lower pole, grade {grade} of 5.",
"Thận đôi bên {side}, trào ngược vào cực dưới độ {grade}/5."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Often found before birth; later urinary infection, or a girl who dribbles all the time despite normal voiding.",
"Thường phát hiện trước sinh; về sau nhiễm khuẩn tiết niệu, hoặc bé gái són tiểu liên tục dù đi tiểu bình thường."
]
},
{
"kind": "epi",
"text": [
"Duplex kidneys occur in about 0.8% of people.",
"Thận đôi gặp ở khoảng 0,8% dân số."
],
"ref": "11746148",
"quote": "Duplex kidneys occur in 0.8% of the general population"
},
{
"kind": "epi",
"text": [
"About half of children investigated for a duplex kidney had complications: an obstructed upper pole with ureterocele and reflux into the lower pole are the usual pattern.",
"Khoảng một nửa trẻ được khảo sát vì thận đôi có biến chứng: cực trên tắc nghẽn kèm nang niệu quản và trào ngược cực dưới là kiểu thường gặp."
],
"ref": "25708100",
"quote": "The most common complications were upper moiety obstruction associated with a ureterocele and lower moiety vesicoureteric reflux."
},
{
"kind": "epi",
"text": [
"In duplex systems found before birth, an ureterocele was seen in most and about a third needed surgery.",
"Ở thận đôi phát hiện trước sinh, đa số có nang niệu quản và khoảng một phần ba cần phẫu thuật."
],
"ref": "31834636",
"quote": "After birth, VUR and UTI presented in 51.3% and 21.7% of children respectively, while 33.6% required surgery."
},
{
"kind": "cut",
"text": [
"MR urography should be the first choice to show or exclude an ectopic ureter in a girl who is incontinent.",
"Cộng hưởng từ hệ tiết niệu nên là lựa chọn đầu tiên để phát hiện hoặc loại trừ niệu quản lạc chỗ ở bé gái són tiểu."
],
"ref": "24535117",
"quote": "In incontinent girls, MR urography should be the method of choice for depicting or ruling out ectopic ureter."
},
{
"kind": "next",
"text": [
"Functional MR urography helps when the anatomy is complex or the function of each pole is needed.",
"Cộng hưởng từ hệ tiết niệu chức năng hữu ích khi giải phẫu phức tạp hoặc cần đánh giá chức năng từng cực."
],
"ref": "24183522",
"quote": "Magnetic resonance urography is the study of choice when upper urinary tract anatomy is complex or when functional evaluation is needed."
},
{
"kind": "ddx",
"text": [
"A cystic upper pole may be segmental multicystic dysplasia rather than an obstructed moiety; also upper pole renal cyst, adrenal haemorrhage, bladder diverticulum for an ureterocele.",
"Cực trên dạng nang có thể là loạn sản đa nang từng phần thay vì cực trên tắc nghẽn; ngoài ra nang thận cực trên, xuất huyết thượng thận, túi thừa bàng quang (giống nang niệu quản)."
],
"ref": "26277536",
"quote": "Segmental MCDK was classified as typical when it was localized to the upper pole of a duplex collecting system, and otherwise as atypical."
},
{
"kind": "next",
"text": [
"Surgery is usually needed once there are symptoms.",
"Thường cần phẫu thuật khi đã có triệu chứng."
],
"ref": "11746148",
"quote": "Surgical management is usually required once symptoms occur."
}
],
"see": []
},
{
"id": "mcdk",
"region": "urinary",
"urgent": 1,
"name": [
"Multicystic dysplastic kidney and other cystic kidney diseases",
"Thận đa nang loạn sản và các bệnh thận dạng nang khác"
],
"also": "thận đa nang loạn sản; MCDK; thận đa nang di truyền lặn; ARPKD; thận đa nang di truyền trội; ADPKD; nang thận đơn độc; bệnh thận dạng nang",
"fig": "multicystic dysplastic kidney",
"variants": [
{
"id": "typical",
"exam": "us-urinary",
"name": [
"Multicystic dysplastic kidney",
"Thận đa nang loạn sản"
],
"set": {
"right": [
"{side} kidney replaced by multiple non-communicating cysts of different sizes, the largest {size} mm, little or no parenchyma between them, no renal sinus. Length {len} mm.",
"Thận {side} được thay bằng nhiều nang không thông nhau, kích thước khác nhau, nang lớn nhất {size} mm, ít hoặc không có nhu mô xen giữa, không thấy xoang thận. Dài {len} mm."
],
"left": [
"{opp} kidney: length {len2} mm, {normal|enlarged by compensation|dilated, reflux to be excluded}.",
"Thận {opp}: dài {len2} mm, {bình thường|phì đại bù trừ|giãn, cần loại trừ trào ngược}."
]
},
"drop": [],
"end": [
[
"{side} multicystic dysplastic kidney. Follow the size and the other kidney; a voiding study if the other kidney or ureter is dilated.",
"Thận đa nang loạn sản bên {side}. Theo dõi kích thước và thận đối diện; chụp bàng quang ngược dòng nếu thận hoặc niệu quản đối diện giãn."
]
]
},
{
"id": "involuting",
"exam": "us-urinary",
"name": [
"Involuting on follow-up",
"Đang thoái triển khi theo dõi"
],
"set": {
"right": [
"{side} multicystic kidney now {len} mm long, compared with {size} mm on {time}, fewer and smaller cysts.",
"Thận đa nang loạn sản {side} nay dài {len} mm, so với {size} mm lúc {time}, số nang ít hơn và nhỏ hơn."
],
"left": [
"{opp} kidney: length {len2} mm, compensatory growth, no dilatation.",
"Thận {opp}: dài {len2} mm, phì đại bù trừ, không giãn."
]
},
"drop": [],
"end": [
[
"Involuting {side} multicystic dysplastic kidney, {pct}% shorter than before. Normal compensating {opp} kidney.",
"Thận đa nang loạn sản {side} đang thoái triển, ngắn hơn {pct}% so với trước. Thận {opp} phì đại bù trừ bình thường."
]
]
},
{
"id": "arpkd",
"exam": "us-urinary",
"name": [
"Autosomal recessive polycystic kidney disease",
"Thận đa nang di truyền lặn (ARPKD)"
],
"set": {
"right": [
"Right kidney: length {len} mm, above the expected range for age, diffusely echogenic with loss of corticomedullary differentiation and {tiny cysts|a peripheral hypoechoic rim}.",
"Thận phải: dài {len} mm, lớn hơn giới hạn theo tuổi, tăng âm lan tỏa, mất phân biệt vỏ tủy, có {các nang rất nhỏ|viền giảm âm ngoại vi}."
],
"left": [
"Left kidney: length {len2} mm, same appearance.",
"Thận trái: dài {len2} mm, hình ảnh tương tự."
],
"other": [
"Liver: {coarse echotexture, dilated intrahepatic ducts|normal echotexture on grey scale}. Spleen {size} mm. Adrenal glands unremarkable.",
"Gan: {nhu mô thô, đường mật trong gan giãn|nhu mô bình thường trên thang xám}. Lách {size} mm. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"Large echogenic kidneys, suggesting autosomal recessive polycystic kidney disease. Liver assessment for fibrosis and portal hypertension, and genetic testing advised.",
"Hai thận to, tăng âm, gợi ý thận đa nang di truyền lặn. Đề nghị đánh giá xơ gan và tăng áp cửa, và xét nghiệm di truyền."
]
]
},
{
"id": "adpkd",
"exam": "us-urinary",
"name": [
"Autosomal dominant polycystic kidney disease",
"Thận đa nang di truyền trội (ADPKD)"
],
"set": {
"right": [
"Right kidney: length {len} mm, {count} cysts, the largest {size} mm, normal parenchyma between them.",
"Thận phải: dài {len} mm, có {count} nang, nang lớn nhất {size} mm, nhu mô xen giữa bình thường."
],
"left": [
"Left kidney: length {len2} mm, {count2} cysts.",
"Thận trái: dài {len2} mm, có {count2} nang."
],
"other": [
"{No liver cysts|Small liver cysts}. Adrenal glands unremarkable.",
"{Không có nang gan|Có nang gan nhỏ}. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"Bilateral renal cysts in a child with a family history, consistent with autosomal dominant polycystic kidney disease. Blood pressure check and nephrology follow-up.",
"Nang thận hai bên ở trẻ có tiền sử gia đình, phù hợp thận đa nang di truyền trội. Đề nghị đo huyết áp và theo dõi thận nhi."
]
]
},
{
"id": "simple-cyst",
"exam": "us-urinary",
"name": [
"Single simple cyst",
"Nang thận đơn độc"
],
"set": {
"right": [
"{side} kidney: length {len} mm, single round anechoic cyst {size} mm in the {upper pole|mid portion|lower pole}, thin wall, no septum, no flow.",
"Thận {side}: dài {len} mm, một nang tròn, trống âm {size} mm ở {cực trên|phần giữa|cực dưới}, thành mỏng, không vách, không có dòng chảy."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
]
},
"drop": [],
"end": [
[
"Simple cyst of {size} mm in the {side} kidney. Follow-up ultrasound advised, since simple cysts are uncommon in children and can be the first sign of a cystic kidney disease.",
"Nang thận đơn giản {size} mm ở thận {side}. Đề nghị siêu âm theo dõi, vì nang đơn độc ít gặp ở trẻ và có thể là dấu hiệu đầu tiên của bệnh thận dạng nang."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Usually seen before birth. Large echogenic kidneys in a newborn, a family history of cysts, high blood pressure or a cyst found by chance.",
"Thường phát hiện trước sinh. Thận to tăng âm ở trẻ sơ sinh, tiền sử gia đình có nang thận, tăng huyết áp hoặc nang phát hiện tình cờ."
]
},
{
"kind": "next",
"text": [
"Ultrasound is the method of choice for kidney cysts in children; in ARPKD the abdomen must be scanned for portal hypertension.",
"Siêu âm là phương pháp lựa chọn cho nang thận ở trẻ; trong thận đa nang di truyền lặn cần khảo sát bụng tìm tăng áp cửa."
],
"ref": "30599104",
"quote": "In patients with ARPKD or other ciliopathies, abdominal US is needed for diagnosis and screening of portal hypertension."
},
{
"kind": "epi",
"text": [
"In a unilateral multicystic kidney, the other kidney is abnormal in a quarter to a third of children, half of them with reflux.",
"Ở thận đa nang loạn sản một bên, thận đối diện bất thường ở một phần tư đến một phần ba trẻ, một nửa trong số đó là trào ngược."
],
"ref": "33459097",
"quote": "An anomaly of the contralateral kidney was detected in 25% of cases."
},
{
"kind": "cut",
"text": [
"A loss of 20% or more in length over the first 6 months predicted spontaneous involution.",
"Chiều dài giảm từ 20% trở lên trong 6 tháng đầu dự báo thận sẽ tự thoái triển."
],
"ref": "31987520",
"quote": "If the MCDK reduced in cranio-caudal interpolar length by 20% or more between the first postnatal USS and the next one 6 months later, then it was very likely to involute spontaneously."
},
{
"kind": "trap",
"text": [
"Grey-scale ultrasound misses liver fibrosis in ARPKD; ADPKD may give liver cysts without fibrosis.",
"Siêu âm thang xám bỏ sót xơ gan trong thận đa nang di truyền lặn; thận đa nang di truyền trội có thể có nang gan nhưng không xơ."
],
"ref": "21279811",
"quote": "Conventional ultrasound revealed evidence of liver fibrosis in only four of seven ARPKD patients (57%) compared with 100% detection by FS."
},
{
"kind": "cut",
"text": [
"In ARPKD, liver shear-wave speed of 1.56 m/s or more in the left lobe separated patients from controls.",
"Trong thận đa nang di truyền lặn, vận tốc sóng biến dạng của gan từ 1,56 m/s ở thùy trái phân biệt được bệnh nhân với người bình thường."
],
"ref": "30902421",
"quote": "At a proposed SWS cut-off value of 1.56 m/s, the left liver lobe had the highest sensitivity (92%) and specificity (96%) for distinguishing participants with ARPKD from controls"
},
{
"kind": "trap",
"text": [
"Adult imaging classes for ADPKD underestimate the disease in children; use paediatric references.",
"Phân loại hình ảnh của người lớn cho thận đa nang di truyền trội đánh giá thấp bệnh ở trẻ; nên dùng tham chiếu dành cho trẻ em."
],
"ref": "36800517",
"quote": "Applying the adult Mayo classification in children younger than 15 years strongly underestimated ADPKD severity, even with correction for height."
},
{
"kind": "ddx",
"text": [
"Hydronephrosis (the cysts connect to a central pelvis), cystic Wilms tumour or cystic nephroma, glomerulocystic kidney, HNF1B disease, tuberous sclerosis.",
"Thận ứ nước (các nang thông với bể thận trung tâm), u Wilms dạng nang hoặc u nang thận, thận nang cầu thận, bệnh HNF1B, xơ cứng củ."
]
}
],
"see": [
"33252759"
]
},
{
"id": "stones-kidney",
"region": "urinary",
"urgent": 2,
"name": [
"Urinary stones and nephrocalcinosis",
"Sỏi tiết niệu và vôi hóa thận"
],
"also": "sỏi thận; sỏi niệu quản; vôi hóa tủy thận; nephrocalcinosis; twinkling; urolithiasis",
"fig": "urolithiasis children ultrasound",
"variants": [
{
"id": "stone",
"exam": "us-urinary",
"name": [
"Kidney stone",
"Sỏi thận"
],
"set": {
"right": [
"{side} kidney: length {len} mm, echogenic focus {size} mm in the {upper|middle|lower} calyx {with|without} acoustic shadowing{, with twinkling on colour Doppler|, without twinkling}. {No dilatation|Calyx dilated above the stone}.",
"Thận {side}: dài {len} mm, nốt tăng âm {size} mm ở đài {trên|giữa|dưới} {có|không có} bóng lưng{, có dấu lấp lánh trên Doppler màu|, không có dấu lấp lánh}. {Không giãn|Đài thận phía trên sỏi giãn}."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
]
},
"drop": [],
"end": [
[
"Stone of {size} mm in the {side} kidney, {upper|middle|lower} calyx. Metabolic work-up after the acute episode advised.",
"Sỏi {size} mm thận {side}, đài {trên|giữa|dưới}. Đề nghị khảo sát chuyển hóa sau đợt cấp."
]
]
},
{
"id": "ureteric",
"exam": "us-urinary",
"name": [
"Ureteric stone with obstruction",
"Sỏi niệu quản gây tắc"
],
"set": {
"right": [
"{side} kidney: length {len} mm, pelvis {ap} mm, calyces dilated.",
"Thận {side}: dài {len} mm, bể thận {ap} mm, các đài giãn."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
],
"ureters": [
"{side} ureter dilated to {d} mm down to a shadowing stone of {size} mm at the {pelviureteric junction|crossing of the iliac vessels|vesicoureteric junction}. {Ureteric jet absent on that side|Ureteric jet present but weaker}.",
"Niệu quản {side} giãn {d} mm tới viên sỏi có bóng lưng {size} mm tại {khúc nối bể thận - niệu quản|chỗ bắt chéo mạch chậu|chỗ nối niệu quản - bàng quang}. {Mất|Còn nhưng yếu} dòng phụt niệu quản bên đó."
]
},
"drop": [],
"end": [
[
"Obstructing stone of {size} mm in the {side} ureter at the {pelviureteric junction|crossing of the iliac vessels|vesicoureteric junction}. Urology consultation; low-dose CT only if ultrasound leaves the question open.",
"Sỏi {size} mm gây tắc niệu quản {side} tại {khúc nối bể thận - niệu quản|chỗ bắt chéo mạch chậu|chỗ nối niệu quản - bàng quang}. Đề nghị hội chẩn niệu; chỉ chụp cắt lớp liều thấp khi siêu âm chưa trả lời được."
]
]
},
{
"id": "nephrocalcinosis",
"exam": "us-urinary",
"name": [
"Medullary nephrocalcinosis",
"Vôi hóa tủy thận"
],
"set": {
"right": [
"Right kidney: length {len} mm, echogenic medullary pyramids, {rim only|diffuse|with shadowing}.",
"Thận phải: dài {len} mm, tháp tủy tăng âm, {chỉ ở viền|lan tỏa|có bóng lưng}."
],
"left": [
"Left kidney: length {len2} mm, same appearance.",
"Thận trái: dài {len2} mm, hình ảnh tương tự."
]
},
"drop": [],
"end": [
[
"Bilateral medullary nephrocalcinosis, grade {grade}. Ask about furosemide, vitamin D and prematurity; calcium and metabolic work-up advised.",
"Vôi hóa tủy thận hai bên, độ {grade}. Hỏi tiền sử dùng furosemid, vitamin D và sinh non; đề nghị xét nghiệm canxi và chuyển hóa."
]
]
},
{
"id": "twinkle-only",
"exam": "us-urinary",
"name": [
"Twinkling without a clear stone",
"Có dấu lấp lánh nhưng không thấy rõ sỏi"
],
"set": {
"right": [
"{side} kidney: length {len} mm, twinkling artefact at the {upper|lower} pole on colour Doppler without a shadowing focus on grey scale. No dilatation.",
"Thận {side}: dài {len} mm, dấu lấp lánh trên Doppler màu ở cực {trên|dưới}, không thấy nốt có bóng lưng trên thang xám. Không giãn."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
]
},
"drop": [],
"end": [
[
"Twinkling artefact in the {side} kidney without a definite stone. Twinkling alone gives false positives; follow-up ultrasound rather than CT if there are no symptoms.",
"Dấu lấp lánh ở thận {side}, chưa thấy sỏi chắc chắn. Dấu lấp lánh đơn thuần có thể dương tính giả; siêu âm theo dõi thay vì chụp cắt lớp nếu không có triệu chứng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Flank pain or haematuria; in small children, irritability, vomiting or urinary infection. Ask about diet, fluids, drugs and family history.",
"Đau hông lưng hoặc tiểu máu; ở trẻ nhỏ có thể quấy khóc, nôn hoặc nhiễm khuẩn tiết niệu. Hỏi chế độ ăn, lượng nước, thuốc đang dùng và tiền sử gia đình."
]
},
{
"kind": "epi",
"text": [
"Stones in children have become much more common in the last two decades and often recur.",
"Sỏi ở trẻ em tăng nhiều trong hai thập niên qua và hay tái phát."
],
"ref": "36833086",
"quote": "The prevalence of pediatric nephrolithiasis has increased dramatically in the past two decades"
},
{
"kind": "next",
"text": [
"Ultrasound should be the first test; low-dose CT is rarely needed. Look for metabolic causes once the episode is over.",
"Siêu âm nên là khảo sát đầu tiên; hiếm khi cần cắt lớp liều thấp. Tìm nguyên nhân chuyển hóa sau đợt cấp."
],
"ref": "32068597",
"quote": "Ultrasound should be the initial diagnostic imaging performed in pediatric patients while low-dose computed tomography is rarely necessary for management."
},
{
"kind": "cut",
"text": [
"Twinkling found only about half of the stones seen on CT and many twinkling spots were not stones.",
"Dấu lấp lánh chỉ phát hiện khoảng một nửa số sỏi thấy trên cắt lớp, và nhiều điểm lấp lánh không phải sỏi."
],
"ref": "21460031",
"quote": "The overall sensitivity of twinkling artifact for the detection of specific individual renal calculi observed at CT was 55% (95% confidence interval: 0.47, 0.64)."
},
{
"kind": "trap",
"text": [
"After endoscopic treatment of reflux, the injected implant often twinkles at the ureteric orifice and can be mistaken for a stone.",
"Sau tiêm điều trị trào ngược qua nội soi, khối chất tiêm thường cho dấu lấp lánh ở lỗ niệu quản và dễ nhầm với sỏi."
],
"ref": "34244059",
"quote": "As the twinkling artifact is a sensitive imaging sign for the detection of ureteral calculi the risk of misinterpretation and mistreatment is given."
},
{
"kind": "ddx",
"text": [
"Vascular calcification, calcified papillary necrosis, Tamm-Horsfall protein deposits in a newborn (transient echogenic pyramids), medullary sponge kidney.",
"Vôi hóa mạch máu, hoại tử nhú vôi hóa, lắng đọng protein Tamm-Horsfall ở trẻ sơ sinh (tháp tủy tăng âm thoáng qua), thận xốp tủy."
]
}
],
"see": []
},
{
"id": "nephrotic",
"region": "urinary",
"urgent": 2,
"name": [
"Nephrotic syndrome",
"Hội chứng thận hư"
],
"also": "hội chứng thận hư; huyết khối tĩnh mạch thận; sinh thiết thận; phù; cổ trướng; nephrotic syndrome",
"fig": "nephrotic syndrome renal vein thrombosis",
"variants": [
{
"id": "typical",
"exam": "us-urinary",
"name": [
"Kidneys at presentation",
"Thận lúc khởi phát"
],
"set": {
"right": [
"Right kidney: length {len} mm, {within|above} the expected range for age, cortical echogenicity {normal|increased}, corticomedullary differentiation preserved.",
"Thận phải: dài {len} mm, {trong|trên} giới hạn theo tuổi, vỏ thận hồi âm {bình thường|tăng}, còn phân biệt vỏ tủy."
],
"left": [
"Left kidney: length {len2} mm, same appearance.",
"Thận trái: dài {len2} mm, hình ảnh tương tự."
],
"other": [
"{Small|Moderate|Large} ascites. {No pleural effusion|Pleural effusions at the bases}. Renal veins patent. Adrenal glands unremarkable.",
"Dịch ổ bụng lượng {ít|vừa|nhiều}. {Không tràn dịch màng phổi|Tràn dịch màng phổi hai đáy}. Tĩnh mạch thận thông. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"{Normal-sized|Large} kidneys{ with normal echogenicity| with increased cortical echogenicity} and ascites, in keeping with nephrotic syndrome. These findings do not predict the response to steroids.",
"Hai thận {kích thước bình thường|to}{, hồi âm bình thường|, vỏ thận tăng âm}, có dịch ổ bụng, phù hợp hội chứng thận hư. Các dấu hiệu này không dự báo đáp ứng corticoid."
]
]
},
{
"id": "rvt",
"exam": "us-urinary",
"name": [
"Renal vein thrombosis",
"Huyết khối tĩnh mạch thận"
],
"set": {
"right": [
"{side} kidney: length {len} mm, enlarged and swollen, {loss of corticomedullary differentiation|echogenic streaks along the interlobular veins}. Echogenic thrombus in the {side} renal vein{, extending into the inferior vena cava| without extension}; no venous flow; arterial diastolic flow {reversed|reduced}.",
"Thận {side}: dài {len} mm, to và phù nề, {mất phân biệt vỏ tủy|các vệt tăng âm dọc tĩnh mạch gian tiểu thùy}. Huyết khối tăng âm trong tĩnh mạch thận {side}{, lan vào tĩnh mạch chủ dưới|, chưa lan rộng}; không có dòng chảy tĩnh mạch; dòng tâm trương động mạch {đảo ngược|giảm}."
],
"left": [
"{opp} kidney: length {len2} mm, renal vein patent.",
"Thận {opp}: dài {len2} mm, tĩnh mạch thận thông."
]
},
"drop": [],
"end": [
[
"{side} renal vein thrombosis in a child with nephrotic syndrome. Urgent discussion of anticoagulation with the treating team.",
"Huyết khối tĩnh mạch thận {side} ở trẻ hội chứng thận hư. Đề nghị bàn khẩn với nhóm điều trị về dùng thuốc chống đông."
]
]
},
{
"id": "biopsy",
"exam": "us-urinary",
"name": [
"Check after renal biopsy",
"Kiểm tra sau sinh thiết thận"
],
"set": {
"right": [
"{side} kidney biopsied at the lower pole: {no perirenal haematoma|perirenal haematoma {size} mm|subcapsular haematoma {size} mm}. {No arteriovenous fistula on colour Doppler|Focal turbulent flow, arteriovenous fistula suspected}.",
"Thận {side} đã sinh thiết ở cực dưới: {không có tụ máu quanh thận|tụ máu quanh thận {size} mm|tụ máu dưới bao {size} mm}. {Không thấy rò động tĩnh mạch trên Doppler màu|Có dòng chảy rối khu trú, nghi rò động tĩnh mạch}."
],
"bladder": [
"Bladder: {clear urine|echogenic clot}.",
"Bàng quang: {nước tiểu trong|có máu cục tăng âm}."
],
"left": [
"{opp} kidney: length {len2} mm, normal.",
"Thận {opp}: dài {len2} mm, bình thường."
]
},
"drop": [],
"end": [
[
"After renal biopsy: {no complication|perirenal haematoma, clinical and haemoglobin monitoring advised|suspected arteriovenous fistula}.",
"Sau sinh thiết thận: {không có biến chứng|tụ máu quanh thận, đề nghị theo dõi lâm sàng và hemoglobin|nghi rò động tĩnh mạch}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Oedema, heavy proteinuria and low albumin, usually in a child of 1 to 10 years. Imaging is for complications or before a biopsy.",
"Phù, đạm niệu nhiều, albumin máu thấp, thường ở trẻ 1 đến 10 tuổi. Chẩn đoán hình ảnh để tìm biến chứng hoặc trước sinh thiết."
]
},
{
"kind": "trap",
"text": [
"Increased echogenicity and large kidneys are common at onset and did not predict steroid resistance.",
"Thận tăng âm và to thường gặp lúc khởi phát và không dự báo kháng corticoid."
],
"ref": "37792077",
"quote": "Steroid resistance was not associated with either nephromegaly or abnormal echogenicity."
},
{
"kind": "epi",
"text": [
"Venous thrombosis affects about 3% of children with nephrotic syndrome; flank pain or visible haematuria should prompt a look at the renal veins.",
"Huyết khối tĩnh mạch gặp ở khoảng 3% trẻ hội chứng thận hư; đau hông lưng hoặc tiểu máu đại thể cần khảo sát tĩnh mạch thận."
],
"ref": "23812352",
"quote": "Symptoms of VTE include venous catheter dysfunction, unilateral extremity symptoms, respiratory compromise, flank pain, and gross hematuria."
},
{
"kind": "next",
"text": [
"A biopsy is usually not needed in a child of 1 to 10 years with typical disease and full remission on steroids.",
"Thường không cần sinh thiết ở trẻ 1 đến 10 tuổi có bệnh điển hình và lui bệnh hoàn toàn với corticoid."
],
"ref": "29169714",
"quote": "Renal biopsy is usually not indicated in a child aged 1-10 years with typical symptoms and a complete remission with corticosteroids."
},
{
"kind": "next",
"text": [
"After a biopsy, a perirenal haematoma needing transfusion is the most common major complication.",
"Sau sinh thiết, tụ máu quanh thận cần truyền máu là biến chứng nặng hay gặp nhất."
],
"ref": "31728747",
"quote": "Perirenal hematoma needing blood transfusion is the most common major complication for children undergoing renal biopsy."
},
{
"kind": "ddx",
"text": [
"Acute glomerulonephritis, lupus nephritis, congenital nephrotic syndrome in the first year, protein-losing enteropathy and heart failure for oedema.",
"Viêm cầu thận cấp, viêm thận lupus, hội chứng thận hư bẩm sinh ở năm đầu, bệnh ruột mất đạm và suy tim (khi phù)."
]
}
],
"see": []
},
{
"id": "undescended",
"region": "genital",
"urgent": 1,
"name": [
"Undescended testis",
"Tinh hoàn ẩn"
],
"also": "tinh hoàn ẩn; tinh hoàn không xuống bìu; tinh hoàn di động; tinh hoàn trong ống bẹn; cryptorchidism",
"fig": "undescended testis inguinal",
"variants": [
{
"id": "inguinal",
"exam": "us-scrotum",
"name": [
"Testis in the inguinal canal",
"Tinh hoàn trong ống bẹn"
],
"set": {
"testis": [
"{side} testis not in the scrotum, found in the {inguinal canal|superficial inguinal pouch, at the external ring}, {size} mm, {homogeneous|smaller and slightly heterogeneous}. {opp} testis in the scrotum, {size2} mm.",
"Tinh hoàn {side} không ở trong bìu, nằm {trong ống bẹn|ở túi bẹn nông, ngay lỗ bẹn ngoài}, kích thước {size} mm, nhu mô {đồng nhất|nhỏ hơn, hơi không đồng nhất}. Tinh hoàn {opp} trong bìu, kích thước {size2} mm."
],
"flow": [
"Flow present in both testes.",
"Cả hai tinh hoàn có dòng chảy."
]
},
"drop": [],
"end": [
[
"{side} undescended testis in the {inguinal canal|superficial inguinal pouch}. Paediatric surgical referral; orchidopexy is recommended in the first 18 months.",
"Tinh hoàn {side} ẩn ở {ống bẹn|túi bẹn nông}. Đề nghị khám ngoại nhi; khuyến cáo hạ tinh hoàn trong 18 tháng đầu."
]
]
},
{
"id": "notseen",
"exam": "us-scrotum",
"name": [
"Testis not found on ultrasound",
"Không thấy tinh hoàn trên siêu âm"
],
"set": {
"testis": [
"{side} testis not seen in the scrotum or the inguinal canal. {opp} testis in the scrotum, {size2} mm, {normal|larger than expected for age}.",
"Không thấy tinh hoàn {side} trong bìu và ống bẹn. Tinh hoàn {opp} trong bìu, kích thước {size2} mm, {bình thường|lớn hơn so với tuổi}."
],
"canal": [
"{side} inguinal canal empty.",
"Ống bẹn {side} không thấy tinh hoàn."
],
"flow": [
"Colour Doppler: normal flow in the {opp} testis.",
"Doppler màu: tinh hoàn {opp} có dòng chảy bình thường."
]
},
"drop": [],
"end": [
[
"{side} testis not found on ultrasound. This does not exclude an abdominal testis: laparoscopy is the reference test.",
"Không thấy tinh hoàn {side} trên siêu âm. Điều này không loại trừ tinh hoàn trong ổ bụng: nội soi ổ bụng là xét nghiệm tham chiếu."
]
]
},
{
"id": "retractile",
"exam": "us-scrotum",
"name": [
"Retractile testis",
"Tinh hoàn di động"
],
"set": {
"testis": [
"{side} testis moves between the upper scrotum and the external inguinal ring, {size} mm, same size and echotexture as the {opp} testis.",
"Tinh hoàn {side} di chuyển giữa phần trên bìu và lỗ bẹn ngoài, kích thước {size} mm, tương đương tinh hoàn {opp} về kích thước và cấu trúc."
]
},
"drop": [],
"end": [
[
"Retractile {side} testis of normal size. Yearly clinical follow-up, since it can become undescended.",
"Tinh hoàn {side} di động, kích thước bình thường. Theo dõi lâm sàng hằng năm vì có thể trở thành tinh hoàn ẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An empty scrotum noticed at birth or later; ask whether the testis was ever seen in the scrotum.",
"Bìu rỗng phát hiện lúc sinh hoặc về sau; hỏi đã từng thấy tinh hoàn trong bìu chưa."
]
},
{
"kind": "epi",
"text": [
"Undescended testis affects about 3.5% of newborn boys.",
"Tinh hoàn ẩn gặp ở khoảng 3,5% trẻ trai sơ sinh."
],
"ref": "27631723",
"quote": "affects 3.5% of male newborns"
},
{
"kind": "next",
"text": [
"Imaging is not recommended before referral, which should happen by 6 months of age.",
"Không khuyến cáo chẩn đoán hình ảnh trước khi chuyển khám chuyên khoa, nên chuyển trước 6 tháng tuổi."
],
"ref": "24857650",
"quote": "Imaging for cryptorchidism is not recommended prior to referral, which should occur by 6 months of age."
},
{
"kind": "cut",
"text": [
"Ultrasound finds a non-palpable testis in less than half of cases and cannot rule out an abdominal testis.",
"Siêu âm tìm được tinh hoàn không sờ thấy ở chưa tới một nửa trường hợp và không loại trừ được tinh hoàn trong ổ bụng."
],
"ref": "21149435",
"quote": "Ultrasound does not reliably localize nonpalpable testes and does not rule out an intraabdominal testis."
},
{
"kind": "next",
"text": [
"Laparoscopy finds a non-palpable testis with near certainty; ultrasound is useful with ambiguous genitalia or hypospadias, to look for Müllerian structures.",
"Nội soi ổ bụng tìm tinh hoàn không sờ thấy gần như chắc chắn; siêu âm hữu ích khi có bất thường sinh dục hoặc lỗ tiểu thấp, để tìm cấu trúc Müller."
],
"ref": "22152893",
"quote": "Children with ambiguous genitalia or hypospadias and undescended testes should have ultrasound evaluation to detect the presence of müllerian structures."
},
{
"kind": "ddx",
"text": [
"Retractile testis, acquired (ascending) testis, vanished testis after perinatal torsion, disorders of sex development when both are missing.",
"Tinh hoàn di động, tinh hoàn ẩn mắc phải (đi lên), tinh hoàn biến mất sau xoắn chu sinh, rối loạn phát triển giới tính khi không sờ thấy cả hai bên."
],
"ref": "38495791",
"quote": "While congenital cryptorchidism entails a risk to fertility and warrants early intervention, both retractile testes and acquired cryptorchidism also pose risks to fertility potential"
},
{
"kind": "next",
"text": [
"Orchidopexy is advised by 18 months of age.",
"Khuyến cáo hạ tinh hoàn trước 18 tháng tuổi."
],
"ref": "27631723",
"quote": "Recent guideline recommendations advocate orchiopexy by 18 months of age"
}
],
"see": []
},
{
"id": "ovarian-torsion",
"region": "genital",
"urgent": 3,
"name": [
"Ovarian torsion",
"Xoắn buồng trứng"
],
"also": "xoắn buồng trứng; xoắn phần phụ; đau hạ vị cấp; nang nước buồng trứng; dấu xoáy; adnexal torsion",
"fig": "ovarian torsion",
"variants": [
{
"id": "acute",
"exam": "us-pelvis",
"name": [
"Torsion without a mass",
"Xoắn không kèm khối"
],
"set": {
"right": [
"{side} ovary enlarged, volume {vol} ml, {vr} times the other ovary, with peripheral follicles and an echogenic oedematous stroma, displaced towards the midline. Twisted pedicle {seen as a whirlpool|not clearly seen}. Flow {absent|reduced|present}.",
"Buồng trứng {side} to, thể tích {vol} ml, gấp {vr} lần bên đối diện, các nang noãn đẩy ra ngoại vi, mô đệm phù nề tăng âm, bị kéo vào đường giữa. Cuống xoắn {có dấu xoáy|chưa thấy rõ}. Tưới máu {mất|giảm|còn}."
],
"left": [
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
],
"fluid": [
"{Small|Moderate} free fluid in the pelvis.",
"Dịch tự do tiểu khung lượng {ít|vừa}."
]
},
"drop": [],
"end": [
[
"Signs of {side} ovarian torsion. Preserved flow does not exclude torsion. Urgent gynaecological or surgical consultation.",
"Hình ảnh xoắn buồng trứng {side}. Còn tưới máu không loại trừ xoắn. Đề nghị hội chẩn phụ khoa hoặc ngoại khoa cấp cứu."
]
]
},
{
"id": "mass",
"exam": "us-pelvis",
"name": [
"Torsion of an ovary with a mass",
"Xoắn buồng trứng có khối"
],
"set": {
"right": [
"{side} adnexa: enlarged ovary with {a simple cyst|a mature teratoma with fat and calcification|a haemorrhagic cyst} of {size} mm, displaced into the midline above the bladder, with a twisted pedicle.",
"Phần phụ {side}: buồng trứng to kèm {nang đơn giản|u quái trưởng thành có mỡ và vôi hóa|nang xuất huyết} kích thước {size} mm, bị kéo vào đường giữa trên bàng quang, cuống xoắn."
],
"left": [
"{opp} ovary: volume {vol2} ml, normal.",
"Buồng trứng {opp}: thể tích {vol2} ml, bình thường."
],
"mass": [
"The mass is the lead point of the torsion.",
"Khối là điểm khởi phát gây xoắn."
],
"fluid": [
"Free fluid in the pelvis.",
"Có dịch tự do tiểu khung."
]
},
"drop": [],
"end": [
[
"{side} adnexal torsion on a {cyst|teratoma|haemorrhagic cyst} of {size} mm. Urgent surgery; detorsion and preservation of the ovary are recommended.",
"Xoắn phần phụ {side} trên nền {nang|u quái|nang xuất huyết} {size} mm. Đề nghị phẫu thuật cấp cứu; khuyến cáo tháo xoắn và bảo tồn buồng trứng."
]
]
},
{
"id": "negative",
"exam": "us-pelvis",
"name": [
"No sign of torsion",
"Không có dấu hiệu xoắn"
],
"set": {
"right": [
"Right ovary: volume {vol} ml, normal follicles, flow present.",
"Buồng trứng phải: thể tích {vol} ml, nang noãn bình thường, có dòng chảy."
],
"left": [
"Left ovary: volume {vol2} ml, normal follicles, flow present.",
"Buồng trứng trái: thể tích {vol2} ml, nang noãn bình thường, có dòng chảy."
]
},
"drop": [],
"end": [
[
"Ovaries of similar size, volume ratio below 2.5, no sign of torsion at the time of the examination. The appendix should be looked for if pain persists.",
"Hai buồng trứng kích thước tương đương, tỉ số thể tích dưới 2,5, chưa thấy dấu hiệu xoắn tại thời điểm khảo sát. Cần khảo sát ruột thừa nếu còn đau."
]
]
},
{
"id": "notseen",
"exam": "us-pelvis",
"name": [
"Ovaries not seen, bladder empty",
"Không thấy buồng trứng, bàng quang rỗng"
],
"set": {
"right": [
"Right ovary not seen with an empty bladder; no adnexal mass or enlarged ovary.",
"Không thấy buồng trứng phải khi bàng quang rỗng; không có khối phần phụ hay buồng trứng to."
],
"left": [
"Left ovary not seen; no adnexal mass or enlarged ovary.",
"Không thấy buồng trứng trái; không có khối phần phụ hay buồng trứng to."
]
},
"drop": [],
"end": [
[
"Ovaries not seen with an empty bladder, no enlarged ovary or mass. A torsed ovary is usually large enough to be seen; repeat with a full bladder if the suspicion remains.",
"Không thấy buồng trứng khi bàng quang rỗng, không có buồng trứng to hay khối. Buồng trứng xoắn thường đủ lớn để quan sát; siêu âm lại khi bàng quang đầy nếu còn nghi ngờ."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Sudden lower abdominal pain with vomiting in a girl, often intermittent; in a premenarchal girl the ovary is often normal before it twists.",
"Bé gái đau hạ vị đột ngột kèm nôn, thường từng cơn; ở trẻ chưa hành kinh, buồng trứng thường bình thường trước khi xoắn."
]
},
{
"kind": "cut",
"text": [
"In girls without a mass, an ovary more than 2.5 times the volume of the other one was the best single predictor of torsion.",
"Ở bé gái không có khối, buồng trứng có thể tích lớn hơn 2,5 lần bên đối diện là dấu hiệu dự báo xoắn tốt nhất."
],
"ref": "33121739",
"quote": "a cutoff value of >2.5 demonstrated the best diagnostic accuracy of any predictive variable (sensitivity 100%, specificity 94%, AUC 0.991, p < 0.001)"
},
{
"kind": "trap",
"text": [
"No single sign is enough; combine flow, follicles, the volume of both ovaries and a mass.",
"Không dấu hiệu đơn lẻ nào là đủ; cần kết hợp tưới máu, nang noãn, thể tích hai buồng trứng và khối."
],
"ref": "31970456",
"quote": "Using any single variable to identify torsion provided only modest detection performance"
},
{
"kind": "trap",
"text": [
"Doppler flow alone should not decide management.",
"Không nên chỉ dựa vào tín hiệu Doppler để quyết định xử trí."
],
"ref": "31348225",
"quote": "Doppler flow alone should not guide clinical decision making."
},
{
"kind": "cut",
"text": [
"With an empty bladder, a torsed ovary was usually still seen; when neither ovary is seen, torsion is unlikely.",
"Khi bàng quang rỗng, buồng trứng xoắn thường vẫn quan sát được; khi không thấy cả hai buồng trứng thì ít khả năng xoắn."
],
"ref": "31289908",
"quote": "In eight of the nine girls who had surgically proven adnexal torsion, the torted ovary was identified with a non-distended bladder."
},
{
"kind": "ddx",
"text": [
"Appendicitis, haemorrhagic or ruptured cyst, ectopic pregnancy in a teenager, pelvic inflammatory disease, torsion of a paratubal cyst or the fallopian tube.",
"Viêm ruột thừa, nang xuất huyết hoặc vỡ nang, thai ngoài tử cung ở trẻ vị thành niên, viêm vùng chậu, xoắn nang cạnh vòi hoặc xoắn vòi trứng."
]
},
{
"kind": "next",
"text": [
"Current recommendations strongly support conserving the ovary.",
"Khuyến cáo hiện nay ủng hộ mạnh việc bảo tồn buồng trứng."
],
"ref": "15846564",
"quote": "Current recommendations of treatment strongly support ovary conservation"
}
],
"see": []
},
{
"id": "varicocele",
"region": "genital",
"urgent": 1,
"name": [
"Varicocele",
"Giãn tĩnh mạch thừng tinh"
],
"also": "giãn tĩnh mạch thừng tinh; đám rối tĩnh mạch hình dây leo; trào ngược Valsalva; teo tinh hoàn; varicocele",
"fig": "varicocele adolescent",
"variants": [
{
"id": "grade",
"exam": "us-scrotum",
"name": [
"Clinical varicocele",
"Giãn tĩnh mạch thừng tinh trên lâm sàng"
],
"set": {
"cord": [
"{side} pampiniform plexus: {count} veins, the largest {d} mm at rest, with reflux on Valsalva lasting more than 1 second, peak reflux velocity {pv} cm/s.",
"Đám rối tĩnh mạch hình dây leo {side}: {count} tĩnh mạch, lớn nhất {d} mm lúc nghỉ, có trào ngược khi Valsalva kéo dài trên 1 giây, vận tốc dòng trào ngược {pv} cm/s."
],
"testis": [
"Testicular volumes: right {vol} ml, left {vol2} ml, difference {pct}%. Homogeneous echotexture.",
"Thể tích tinh hoàn: phải {vol} ml, trái {vol2} ml, chênh lệch {pct}%. Nhu mô đồng nhất."
]
},
"drop": [],
"end": [
[
"{side} varicocele with reflux on Valsalva; testicular volume difference {pct}%.",
"Giãn tĩnh mạch thừng tinh {side}, có trào ngược khi Valsalva; chênh lệch thể tích tinh hoàn {pct}%."
]
]
},
{
"id": "subclinical",
"exam": "us-scrotum",
"name": [
"Subclinical varicocele",
"Giãn tĩnh mạch dưới lâm sàng"
],
"set": {
"cord": [
"{side} pampiniform plexus: {count} veins over 2.5 mm, the largest {d} mm, {with brief|without} reflux on Valsalva; not palpable on examination.",
"Đám rối tĩnh mạch {side}: {count} tĩnh mạch trên 2,5 mm, lớn nhất {d} mm, {có trào ngược ngắn|không có trào ngược} khi Valsalva; khám không sờ thấy."
],
"testis": [
"Testicular volumes: right {vol} ml, left {vol2} ml, difference {pct}%.",
"Thể tích tinh hoàn: phải {vol} ml, trái {vol2} ml, chênh lệch {pct}%."
]
},
"drop": [],
"end": [
[
"Subclinical {side} varicocele. These rarely progress; clinical follow-up.",
"Giãn tĩnh mạch thừng tinh {side} dưới lâm sàng. Ít khi tiến triển; theo dõi lâm sàng."
]
]
},
{
"id": "right",
"exam": "us-scrotum",
"name": [
"Right-sided or non-reducing varicocele",
"Giãn tĩnh mạch bên phải hoặc không xẹp khi nằm"
],
"set": {
"cord": [
"{Right-sided|Bilateral} dilated pampiniform veins up to {d} mm that do not collapse when lying down.",
"Tĩnh mạch đám rối {bên phải|hai bên} giãn tới {d} mm, không xẹp khi nằm."
]
},
"drop": [],
"end": [
[
"Right-sided or non-reducing varicocele. Abdominal ultrasound advised to exclude a retroperitoneal mass or venous compression.",
"Giãn tĩnh mạch thừng tinh bên phải hoặc không xẹp khi nằm. Đề nghị siêu âm bụng để loại trừ khối sau phúc mạc hoặc chèn ép tĩnh mạch."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A painless soft swelling above the testis, usually on the left, in an adolescent; sometimes a dull ache after standing.",
"Khối mềm không đau phía trên tinh hoàn, thường bên trái, ở tuổi dậy thì; đôi khi tức nặng sau khi đứng lâu."
]
},
{
"kind": "epi",
"text": [
"Varicocele is found in about 15% of boys and becomes more frequent as puberty begins.",
"Giãn tĩnh mạch thừng tinh gặp ở khoảng 15% trẻ trai và tăng dần khi bắt đầu dậy thì."
],
"ref": "31500355",
"quote": "Pediatric varicocele has an overall prevalence of 15%, being more frequent as puberty begins."
},
{
"kind": "cut",
"text": [
"A volume difference of 20% or more together with a peak reflux velocity of 38 cm/s or more made catch-up growth unlikely.",
"Chênh lệch thể tích từ 20% kèm vận tốc trào ngược từ 38 cm/s làm tinh hoàn khó bắt kịp tăng trưởng."
],
"ref": "20022048",
"quote": "when patients have a peak retrograde flow of 38 cm per second or greater on duplex Doppler ultrasound in association with 20% or greater asymmetry spontaneous catch-up growth is unlikely to occur."
},
{
"kind": "cut",
"text": [
"Subclinical varicocele: two or more veins over 2.5 mm on ultrasound without a palpable varicocele; these rarely progressed.",
"Giãn tĩnh mạch dưới lâm sàng: từ hai tĩnh mạch trên 2,5 mm trên siêu âm, khám không sờ thấy; hiếm khi tiến triển."
],
"ref": "33885004",
"quote": "Subclinical varicocele was defined as dilation of the pampiniform venous plexus on US involving ≥2 vessels with diameter >2.5 mm, without clinical varicocele on physical examination or prior inguinal surgery."
},
{
"kind": "trap",
"text": [
"Repeat measurements of the same testis differed by 20% in a quarter to a third of cases; one measurement should not decide surgery.",
"Đo lại cùng một tinh hoàn chênh 20% ở một phần tư đến một phần ba trường hợp; không nên quyết định phẫu thuật chỉ dựa trên một lần đo."
],
"ref": "31104998",
"quote": "Caution should be exercised in basing operative decisions and scientific studies on limited measurements of TV."
},
{
"kind": "trap",
"text": [
"One in five healthy adolescents has a smaller left testis that reaches a treatment threshold.",
"Cứ năm trẻ vị thành niên khỏe mạnh có một trẻ có tinh hoàn trái nhỏ hơn đến mức chạm ngưỡng điều trị."
],
"ref": "29461677",
"quote": "One out of five adolescents had a smaller left testis and met one of the threshold values currently used in varicocoele management."
},
{
"kind": "next",
"text": [
"Treatment of an adolescent varicocele is for a smaller testis or abnormal sperm.",
"Điều trị giãn tĩnh mạch thừng tinh ở tuổi vị thành niên khi tinh hoàn nhỏ đi hoặc tinh dịch đồ bất thường."
],
"ref": "31500355",
"quote": "the treatment of adolescent varicocele is indicated in the case of decreased testicular volume or sperm abnormalities"
},
{
"kind": "ddx",
"text": [
"Inguinal hernia, hydrocele of the cord, spermatocele, lymphatic malformation; a right or non-reducing varicocele may come from a mass compressing the vein.",
"Thoát vị bẹn, nang nước thừng tinh, nang tinh dịch, dị dạng bạch mạch; giãn tĩnh mạch bên phải hoặc không xẹp có thể do khối chèn ép tĩnh mạch."
]
}
],
"see": []
},
{
"id": "appendix-testis",
"region": "genital",
"urgent": 2,
"name": [
"Torsion of the appendix testis",
"Xoắn phần phụ tinh hoàn"
],
"also": "xoắn phần phụ tinh hoàn; xoắn mẩu phụ; dấu chấm xanh; blue dot; đau bìu cấp; appendix testis",
"fig": "torsion appendix testis",
"variants": [
{
"id": "acute",
"exam": "us-scrotum",
"name": [
"Acute torsion of an appendage",
"Xoắn phần phụ cấp"
],
"set": {
"epididymis": [
"At the upper pole of the {side} testis, between the testis and the epididymal head, a round {hypoechoic|heterogeneous|hyperechoic} nodule {size} mm without flow, with hyperaemia around it. Epididymal head {of normal size|slightly enlarged}.",
"Ở cực trên tinh hoàn {side}, giữa tinh hoàn và đầu mào tinh, có nốt tròn {giảm âm|không đồng nhất|tăng âm} {size} mm, không có dòng chảy, tăng tưới máu xung quanh. Đầu mào tinh {không to|to nhẹ}."
],
"fluid": [
"Small reactive hydrocele, scrotal wall slightly thickened on the {side} side.",
"Ít dịch màng tinh hoàn phản ứng, da bìu {side} dày nhẹ."
]
},
"drop": [],
"end": [
[
"Torsion of a testicular or epididymal appendage on the {side}. The testis itself is normal, with normal flow. Pain relief and rest.",
"Xoắn phần phụ tinh hoàn hoặc mào tinh bên {side}. Tinh hoàn bình thường, tưới máu bình thường. Giảm đau và nghỉ ngơi."
]
]
},
{
"id": "late",
"exam": "us-scrotum",
"name": [
"Late, calcified appendage",
"Muộn, phần phụ vôi hóa"
],
"set": {
"epididymis": [
"At the upper pole of the {side} testis, a small calcified nodule {size} mm with shadowing, no hyperaemia. Epididymis normal.",
"Ở cực trên tinh hoàn {side}, nốt vôi hóa nhỏ {size} mm có bóng lưng, không tăng tưới máu. Mào tinh hoàn bình thường."
],
"fluid": [
"{No hydrocele|A free calcified body in a small hydrocele (scrotal pearl)}.",
"{Không có tràn dịch màng tinh hoàn|Có vật thể vôi hóa tự do trong ít dịch màng tinh hoàn (ngọc trai bìu)}."
]
},
"drop": [],
"end": [
[
"Calcified appendage of the {side} testis, consistent with an old torsion. No treatment needed.",
"Phần phụ tinh hoàn {side} vôi hóa, phù hợp xoắn cũ. Không cần điều trị."
]
]
},
{
"id": "equivocal",
"exam": "us-scrotum",
"name": [
"Hyperaemic epididymis, appendage not seen",
"Mào tinh tăng tưới máu, không thấy phần phụ"
],
"set": {
"epididymis": [
"{side} epididymal head enlarged and hyperaemic; no separate avascular nodule seen.",
"Đầu mào tinh {side} to, tăng tưới máu; không thấy nốt vô mạch riêng biệt."
],
"testis": [
"Both testes normal in size and echotexture.",
"Hai tinh hoàn kích thước và cấu trúc bình thường."
]
},
"drop": [],
"end": [
[
"Hyperaemic {side} epididymal head with a normal testis: torsion of an appendage or epididymitis. Testicular flow is normal; follow-up if pain persists.",
"Đầu mào tinh {side} tăng tưới máu, tinh hoàn bình thường: xoắn phần phụ hoặc viêm mào tinh. Tưới máu tinh hoàn bình thường; theo dõi nếu còn đau."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Scrotal pain in a boy of 7 to 12 years, more gradual than testicular torsion, tender at the upper pole; sometimes a blue dot through the skin.",
"Đau bìu ở trẻ trai 7 đến 12 tuổi, tăng dần hơn so với xoắn tinh hoàn, đau khu trú cực trên; đôi khi thấy chấm xanh qua da."
]
},
{
"kind": "ddx",
"text": [
"Torsion of an appendage was the most common cause of the acute scrotum in one series, ahead of epididymitis and testicular torsion; a blue dot and a tender upper pole point to it.",
"Trong một nghiên cứu, xoắn phần phụ là nguyên nhân hay gặp nhất của bìu cấp, trước viêm mào tinh và xoắn tinh hoàn; dấu chấm xanh và đau cực trên gợi ý chẩn đoán."
],
"ref": "23735611",
"quote": "Of the 241 boys, 163 (70%) had AT, 44 (18.5%) had epididymitis, 31 (13.3%) had testicular torsion, and 3 (1.3%) had idiopathic scrotal edema."
},
{
"kind": "cut",
"text": [
"On ultrasound the torsed appendage is a round or oval avascular nodule with hyperaemia around it; the blue dot is often absent.",
"Trên siêu âm, phần phụ xoắn là nốt tròn hoặc bầu dục vô mạch, tăng tưới máu xung quanh; dấu chấm xanh thường không có."
],
"ref": "25704247",
"quote": "color Doppler US demonstrated a round or oval avascular lesion with heterogeneous echotexture (n = 18), posterior enhancement (n = 13), and hyperemia of the surrounding structures (n = 15)."
},
{
"kind": "cut",
"text": [
"Dysuria, a blue dot and a tender epididymis best separate torsion of an appendage from epididymitis.",
"Tiểu buốt, dấu chấm xanh và mào tinh đau là các dấu hiệu phân biệt tốt nhất xoắn phần phụ với viêm mào tinh."
],
"ref": "23735611",
"quote": "the presence of dysuria, a positive blue dot sign, and a painful epididymis are the best factors for distinguishing AT and epididymitis."
},
{
"kind": "trap",
"text": [
"Always check flow in both testes with the same settings and follow the cord: testicular torsion must be excluded first.",
"Luôn kiểm tra tưới máu hai tinh hoàn với cùng thông số và theo dõi thừng tinh: phải loại trừ xoắn tinh hoàn trước tiên."
]
},
{
"kind": "next",
"text": [
"Treatment is rest and pain relief; surgery only for doubt about testicular torsion or pain that does not settle.",
"Điều trị là nghỉ ngơi và giảm đau; chỉ phẫu thuật khi còn nghi xoắn tinh hoàn hoặc đau không giảm."
]
}
],
"see": [
"33277134"
]
},
{
"id": "epididymitis",
"region": "genital",
"urgent": 2,
"name": [
"Epididymitis and epididymo-orchitis",
"Viêm mào tinh và viêm mào tinh - tinh hoàn"
],
"also": "viêm mào tinh; viêm tinh hoàn; viêm mào tinh hoàn; áp xe tinh hoàn; quai bị; epididymitis; orchitis",
"fig": "epididymitis",
"variants": [
{
"id": "simple",
"exam": "us-scrotum",
"name": [
"Epididymitis",
"Viêm mào tinh"
],
"set": {
"epididymis": [
"{side} epididymis enlarged, {head|head and body|whole epididymis} {size} mm, {hypoechoic|heterogeneous}, with markedly increased flow.",
"Mào tinh {side} to, {đầu|đầu và thân|toàn bộ mào tinh} {size} mm, {giảm âm|không đồng nhất}, tăng tưới máu rõ."
],
"fluid": [
"Reactive hydrocele and thickened scrotal wall on the {side} side.",
"Tràn dịch màng tinh hoàn phản ứng và da bìu {side} dày."
]
},
"drop": [],
"end": [
[
"{side} epididymitis; the testis is spared, with normal flow.",
"Viêm mào tinh {side}; tinh hoàn không tổn thương, tưới máu bình thường."
]
]
},
{
"id": "orchitis",
"exam": "us-scrotum",
"name": [
"Epididymo-orchitis",
"Viêm mào tinh - tinh hoàn"
],
"set": {
"testis": [
"{side} testis enlarged, {size} mm, heterogeneous, {with|without} striated hypoechoic areas. {opp} testis normal.",
"Tinh hoàn {side} to, kích thước {size} mm, không đồng nhất, {có|không có} các dải giảm âm. Tinh hoàn {opp} bình thường."
],
"flow": [
"Colour Doppler: markedly increased flow in the {side} testis and epididymis, normal flow on the {opp} side.",
"Doppler màu: tăng tưới máu rõ tinh hoàn và mào tinh {side}, tưới máu bình thường bên {opp}."
],
"epididymis": [
"{side} epididymis enlarged and hyperaemic.",
"Mào tinh {side} to, tăng tưới máu."
],
"fluid": [
"Reactive hydrocele, thickened scrotal wall.",
"Tràn dịch màng tinh hoàn phản ứng, da bìu dày."
]
},
"drop": [],
"end": [
[
"{side} epididymo-orchitis, without abscess.",
"Viêm mào tinh - tinh hoàn {side}, chưa có áp xe."
]
]
},
{
"id": "abscess",
"exam": "us-scrotum",
"name": [
"Abscess",
"Áp xe"
],
"set": {
"testis": [
"{side} testis: {intratesticular|epididymal} collection {size} mm with debris, no internal flow, hyperaemic rim. Surrounding parenchyma {perfused|with areas of absent flow}.",
"Tinh hoàn {side}: ổ tụ dịch {trong tinh hoàn|ở mào tinh} {size} mm có cặn, không có dòng chảy bên trong, viền tăng tưới máu. Nhu mô xung quanh {còn tưới máu|có vùng mất tưới máu}."
],
"epididymis": [
"{side} epididymis enlarged and hyperaemic.",
"Mào tinh {side} to, tăng tưới máu."
],
"fluid": [
"Complex hydrocele with septa.",
"Tràn dịch màng tinh hoàn có vách, có hồi âm."
],
"flow": [
"Colour Doppler: increased flow around the collection on the {side} side, normal flow in the {opp} testis.",
"Doppler màu: tăng tưới máu quanh ổ tụ dịch bên {side}, tinh hoàn {opp} có dòng chảy bình thường."
]
},
"drop": [],
"end": [
[
"{side} epididymo-orchitis with an abscess of {size} mm{ without infarction|, and areas of testicular infarction}. Urological consultation.",
"Viêm mào tinh - tinh hoàn {side} có áp xe {size} mm{, chưa có nhồi máu|, kèm vùng nhồi máu tinh hoàn}. Đề nghị hội chẩn niệu khoa."
]
]
},
{
"id": "prepubertal",
"exam": "us-scrotum",
"name": [
"Prepubertal boy, first episode",
"Trẻ trai trước dậy thì, đợt đầu"
],
"set": {
"epididymis": [
"{side} epididymal head enlarged to {size} mm and hyperaemic. Testis normal.",
"Đầu mào tinh {side} to {size} mm, tăng tưới máu. Tinh hoàn bình thường."
]
},
"drop": [],
"end": [
[
"{side} epididymitis in a prepubertal boy, testis spared. Urinalysis is enough after a first episode; the urinary tract is imaged if it recurs or the urine is infected.",
"Viêm mào tinh {side} ở trẻ trước dậy thì, tinh hoàn không tổn thương. Sau đợt đầu chỉ cần xét nghiệm nước tiểu; khảo sát hệ tiết niệu khi tái phát hoặc nước tiểu nhiễm khuẩn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Scrotal pain and swelling over hours to days, sometimes dysuria or fever; mumps in an unvaccinated child.",
"Đau và sưng bìu tăng dần trong vài giờ đến vài ngày, có thể tiểu buốt hoặc sốt; quai bị ở trẻ chưa tiêm phòng."
]
},
{
"kind": "epi",
"text": [
"Reflux of urine into the ejaculatory ducts is thought to be the most common cause of epididymitis under 14 years of age.",
"Trào ngược nước tiểu vào ống phóng tinh được cho là nguyên nhân hay gặp nhất của viêm mào tinh ở trẻ dưới 14 tuổi."
],
"ref": "27929243",
"quote": "reflux of urine into the ejaculatory ducts is considered the most common cause of epididymitis in children younger than 14 years"
},
{
"kind": "next",
"text": [
"Urinalysis and urine culture are advised in every child with epididymitis.",
"Khuyến cáo xét nghiệm và cấy nước tiểu ở mọi trẻ viêm mào tinh."
],
"ref": "7609173",
"quote": "Urinalysis and urine culture are recommended in all children with epididymitis"
},
{
"kind": "next",
"text": [
"After a first episode, a full urinary tract ultrasound found no malformation; urinalysis is enough.",
"Sau đợt đầu, siêu âm toàn bộ hệ tiết niệu không phát hiện dị tật nào; xét nghiệm nước tiểu là đủ."
],
"ref": "35143594",
"quote": "No genitourinary malformation was detected (0%)."
},
{
"kind": "next",
"text": [
"In prepubertal boys a bacterial cause or an anatomical anomaly is rare; imaging and bladder studies are kept for recurrent cases.",
"Ở trẻ trước dậy thì, hiếm khi do vi khuẩn hay dị tật giải phẫu; chỉ khảo sát hình ảnh và chức năng bàng quang khi tái phát."
],
"ref": "24780779",
"quote": "Urodynamic studies and renal tract ultrasonography have been advocated for those with recurrent epididymitis."
},
{
"kind": "trap",
"text": [
"Hyperaemia may follow detorsion of a twisted testis; when the story is sudden, follow the cord for a whirlpool.",
"Tăng tưới máu có thể xuất hiện sau khi tinh hoàn xoắn tự tháo; khi khởi phát đột ngột, cần theo dõi thừng tinh tìm dấu xoáy."
]
},
{
"kind": "ddx",
"text": [
"Testicular torsion, torsion of an appendage, IgA vasculitis of the scrotum, idiopathic scrotal oedema, incarcerated hernia, testicular tumour.",
"Xoắn tinh hoàn, xoắn phần phụ, viêm mạch IgA ở bìu, phù bìu vô căn, thoát vị bẹn nghẹt, u tinh hoàn."
]
}
],
"see": []
}
],
"refs": {
"32068597": {
"title": "Evaluation of a child with suspected nephrolithiasis.",
"authors": "Reusz GS, Hosszu A, Kis E.",
"journal": "Curr Opin Pediatr",
"year": "2020",
"doi": "10.1097/MOP.0000000000000880"
},
"21460031": {
"title": "Sonographic twinkling artifact for renal calculus detection: correlation with CT.",
"authors": "Dillman JR, Kappil M, Weadock WJ, et al.",
"journal": "Radiology",
"year": "2011",
"doi": "10.1148/radiol.11102128"
},
"34244059": {
"title": "The color Doppler twinkling artifact of implants after endoscopic treatment of vesicoureteral reflux in children: A common finding with high potential for misdiagnosis.",
"authors": "Steinborn M, Kehrer L, Kabs C, et al.",
"journal": "J Pediatr Urol",
"year": "2021",
"doi": "10.1016/j.jpurol.2021.06.015"
},
"37792077": {
"title": "Utility of kidney ultrasonography during initial evaluation of pediatric nephrotic syndrome.",
"authors": "Chawla JS, Angelo JR, Braun MC.",
"journal": "Pediatr Nephrol",
"year": "2024",
"doi": "10.1007/s00467-023-06166-8"
},
"23812352": {
"title": "Venous thromboembolism in pediatric nephrotic syndrome.",
"authors": "Kerlin BA, Haworth K, Smoyer WE.",
"journal": "Pediatr Nephrol",
"year": "2014",
"doi": "10.1007/s00467-013-2525-5"
},
"29169714": {
"title": "[Idiopathic nephrotic syndrome].",
"authors": "Boyer O, Baudouin V, Bérard E, et al.",
"journal": "Arch Pediatr",
"year": "2017",
"doi": "10.1016/j.arcped.2017.09.022"
},
"31728747": {
"title": "Risk factors for complications of percutaneous ultrasound-guided renal biopsy in children.",
"authors": "Ding JJ, Lin SH, Huang JL, et al.",
"journal": "Pediatr Nephrol",
"year": "2020",
"doi": "10.1007/s00467-019-04367-8"
},
"21149435": {
"title": "Diagnostic performance of ultrasound in nonpalpable cryptorchidism: a systematic review and meta-analysis.",
"authors": "Tasian GE, Copp HL.",
"journal": "Pediatrics",
"year": "2011",
"doi": "10.1542/peds.2010-1800"
},
"24857650": {
"title": "Evaluation and treatment of cryptorchidism: AUA guideline.",
"authors": "Kolon TF, Herndon CD, Baker LA, et al.",
"journal": "J Urol",
"year": "2014",
"doi": "10.1016/j.juro.2014.05.005"
},
"22152893": {
"title": "Diagnostic imaging in cryptorchidism: utility, indications, and effectiveness.",
"authors": "Tasian GE, Copp HL, Baskin LS.",
"journal": "J Pediatr Surg",
"year": "2011",
"doi": "10.1016/j.jpedsurg.2011.08.008"
},
"38495791": {
"title": "Surgical treatment of cryptorchidism: current insights and future directions.",
"authors": "Pakkasjärvi N, Taskinen S.",
"journal": "Front Endocrinol (Lausanne)",
"year": "2024",
"doi": "10.3389/fendo.2024.1327957"
},
"33121739": {
"title": "Ovarian volume ratio is a reliable predictor of ovarian torsion in girls without an adnexal mass.",
"authors": "Hartman SJ, Prieto JM, Naheedy JH, et al.",
"journal": "J Pediatr Surg",
"year": "2021",
"doi": "10.1016/j.jpedsurg.2020.09.031"
},
"31970456": {
"title": "Ovarian torsion: developing a machine-learned algorithm for diagnosis.",
"authors": "Otjen JP, Stanescu AL, Alessio AM, et al.",
"journal": "Pediatr Radiol",
"year": "2020",
"doi": "10.1007/s00247-019-04601-3"
},
"31348225": {
"title": "Adnexal Torsion in Adolescents: ACOG Committee Opinion No, 783.",
"authors": "American College of Obstetricians and Gynecologists' Committee on Adolescent Health Care.",
"journal": "Obstet Gynecol",
"year": "2019",
"doi": "10.1097/AOG.0000000000003373"
},
"31289908": {
"title": "Non-visualization of the ovaries on pediatric transabdominal ultrasound with a non-distended bladder: Can adnexal torsion be excluded?",
"authors": "Shapira-Zaltsberg G, Fleming NA, Karwowska A, et al.",
"journal": "Pediatr Radiol",
"year": "2019",
"doi": "10.1007/s00247-019-04460-y"
},
"20022048": {
"title": "Testicular asymmetry and adolescent varicoceles managed expectantly.",
"authors": "Poon SA, Gjertson CK, Mercado MA, et al.",
"journal": "J Urol",
"year": "2010",
"doi": "10.1016/j.juro.2009.10.028"
},
"33885004": {
"title": "Clinical outcome of pediatric and young adult subclinical varicoceles: a single-institution experience.",
"authors": "Cho PS, Yu RN, Chow JS, et al.",
"journal": "Asian J Androl",
"year": "2021",
"doi": "10.4103/aja.aja_22_21"
},
"31104998": {
"title": "Surprising interobserver and intra-observer variability in pediatric testicular ultrasound volumes.",
"authors": "Welliver C, Cardona-Grau D, Elebyjian L, et al.",
"journal": "J Pediatr Urol",
"year": "2019",
"doi": "10.1016/j.jpurol.2019.04.016"
},
"29461677": {
"title": "Testicular asymmetry in healthy adolescent boys.",
"authors": "Vaganée D, Daems F, Aerts W, et al.",
"journal": "BJU Int",
"year": "2018",
"doi": "10.1111/bju.14174"
},
"23735611": {
"title": "Differentiation of epididymitis and appendix testis torsion by clinical and ultrasound signs in children.",
"authors": "Boettcher M, Bergholz R, Krebs TF, et al.",
"journal": "Urology",
"year": "2013",
"doi": "10.1016/j.urology.2013.04.004"
},
"25704247": {
"title": "Sonographic appearances of torsion of the appendix testis and appendix epididymis in children.",
"authors": "Lev M, Ramon J, Mor Y, et al.",
"journal": "J Clin Ultrasound",
"year": "2015",
"doi": "10.1002/jcu.22265"
},
"35143594": {
"title": "How useful is a complete urinary tract ultrasound in orchiepididymitis?",
"authors": "Aeschimann E, Sanchez O, Birraux J, et al.",
"journal": "PLoS One",
"year": "2022",
"doi": "10.1371/journal.pone.0263934"
},
"24780779": {
"title": "The aetiology and current management of prepubertal epididymitis.",
"authors": "Gkentzis A, Lee L.",
"journal": "Ann R Coll Surg Engl",
"year": "2014",
"doi": "10.1308/003588414X13814021679311"
},
"30017745": {
"title": "[Diagnostic efficiency of renal ultrasound after the first urine infection in infants].",
"authors": "Faura Morros A, Cuaresma González A, et al.",
"journal": "An Pediatr (Engl Ed)",
"year": "2019",
"doi": "10.1016/j.anpedi.2018.06.007"
},
"25817157": {
"title": "Imaging after urinary tract infection in older children and adolescents.",
"authors": "Kurtz MP, Chow JS, et al.",
"journal": "J Urol",
"year": "2015",
"doi": "10.1016/j.juro.2014.10.119"
},
"23439905": {
"title": "Different guidelines for imaging after first UTI in febrile infants: yield, cost, and radiation.",
"authors": "La Scola C, De Mutiis C, et al.",
"journal": "Pediatrics",
"year": "2013",
"doi": "10.1542/peds.2012-0164"
},
"32612243": {
"title": "Diagnostic performance of contrast-enhanced ultrasound for acute pyelonephritis in children.",
"authors": "Jung HJ, Choi MH, et al.",
"journal": "Sci Rep",
"year": "2020",
"doi": "10.1038/s41598-020-67713-z"
},
"36333198": {
"title": "Accuracy of contrast-enhanced voiding urosonography using Optison™ for diagnosis of vesicoureteral reflux in children.",
"authors": "Paltiel HJ, Barnewolt CE, et al.",
"journal": "J Pediatr Urol",
"year": "2023",
"doi": "10.1016/j.jpurol.2022.10.008"
},
"33787945": {
"title": "Contrast-enhanced voiding urosonography, part 1: vesicoureteral reflux evaluation.",
"authors": "Ntoulia A, Aguirre Pascual E, et al.",
"journal": "Pediatr Radiol",
"year": "2021",
"doi": "10.1007/s00247-020-04906-8"
},
"32185448": {
"title": "Accuracy of subjective vesicoureteral reflux timing assessment: supporting new voiding cystourethrogram guidelines.",
"authors": "Ji D, Ridley DE, et al.",
"journal": "Pediatr Radiol",
"year": "2020",
"doi": "10.1007/s00247-020-04637-w"
},
"27940792": {
"title": "Establishing a Standard Protocol for the Voiding Cystourethrography.",
"authors": "Frimberger D, Mercado-Deane MG, et al.",
"journal": "Pediatrics",
"year": "2016",
"doi": "10.1542/peds.2016-2590"
},
"29797216": {
"title": "Diuretic renography in hydronephrosis: a retrospective single-center study.",
"authors": "Kandur Y, Salan A, et al.",
"journal": "Int Urol Nephrol",
"year": "2018",
"doi": "10.1007/s11255-018-1893-y"
},
"28723527": {
"title": "Imaging for Vesicoureteral Reflux and Ureteropelvic Junction Obstruction.",
"authors": "Silay MS, Spinoit AF, et al.",
"journal": "Eur Urol Focus",
"year": "2016",
"doi": "10.1016/j.euf.2016.03.015"
},
"37776954": {
"title": "Non-refluxing Primary Megaureter in Children Resolves From Proximal to Distal.",
"authors": "Randhawa H, Jones C, et al.",
"journal": "Urology",
"year": "2023",
"doi": "10.1016/j.urology.2023.09.005"
},
"33470672": {
"title": "Ureteropelvic junction obstruction: diagnosis and management.",
"authors": "Vemulakonda VM.",
"journal": "Curr Opin Pediatr",
"year": "2021",
"doi": "10.1097/MOP.0000000000000994"
},
"32978001": {
"title": "Fetal bladder outflow obstruction: Interventions, outcomes and management uncertainties.",
"authors": "Farrugia MK.",
"journal": "Early Hum Dev",
"year": "2020",
"doi": "10.1016/j.earlhumdev.2020.105189"
},
"24524801": {
"title": "Ultrasound diagnosis of fetal renal abnormalities.",
"authors": "Dias T, Sairam S, et al.",
"journal": "Best Pract Res Clin Obstet Gynaecol",
"year": "2014",
"doi": "10.1016/j.bpobgyn.2014.01.009"
},
"27401742": {
"title": "Posterior urethral valves: are neonatal imaging findings predictive of renal function during early childhood?",
"authors": "Hochart V, Lahoche A, et al.",
"journal": "Pediatr Radiol",
"year": "2016",
"doi": "10.1007/s00247-016-3634-7"
},
"35184944": {
"title": "Nadir creatinine predicts long-term bladder function in boys with posterior urethral valves.",
"authors": "Delefortrie T, Ferdynus C, et al.",
"journal": "J Pediatr Urol",
"year": "2022",
"doi": "10.1016/j.jpurol.2022.01.017"
},
"25708100": {
"title": "Duplex kidney: not just a drooping lily.",
"authors": "Doery AJ, Ang E, et al.",
"journal": "J Med Imaging Radiat Oncol",
"year": "2015",
"doi": "10.1111/1754-9485.12285"
},
"31834636": {
"title": "Prenatal imaging features and postnatal outcomes of isolated fetal duplex renal collecting system: A systematic review and meta-analysis.",
"authors": "Bascietto F, Khalil A, et al.",
"journal": "Prenat Diagn",
"year": "2020",
"doi": "10.1002/pd.5622"
},
"24535117": {
"title": "Utility of MR urography in children suspected of having ectopic ureter.",
"authors": "Figueroa VH, Chavhan GB, et al.",
"journal": "Pediatr Radiol",
"year": "2014",
"doi": "10.1007/s00247-014-2905-4"
},
"24183522": {
"title": "Magnetic resonance urography in evaluation of duplicated renal collecting systems.",
"authors": "Adeb M, Darge K, et al.",
"journal": "Magn Reson Imaging Clin N Am",
"year": "2013",
"doi": "10.1016/j.mric.2013.04.002"
},
"26277536": {
"title": "Conservative Management of Segmental Multicystic Dysplastic Kidney in Children.",
"authors": "Han JH, Lee YS, et al.",
"journal": "Urology",
"year": "2015",
"doi": "10.1016/j.urology.2015.07.031"
},
"30599104": {
"title": "Imaging of Kidney Cysts and Cystic Kidney Diseases in Children: An International Working Group Consensus Statement.",
"authors": "Gimpel C, Avni EF, et al.",
"journal": "Radiology",
"year": "2019",
"doi": "10.1148/radiol.2018181243"
},
"21279811": {
"title": "Liver fibrosis in recessive multicystic kidney diseases: transient elastography for early detection.",
"authors": "Kummer S, Sagir A, et al.",
"journal": "Pediatr Nephrol",
"year": "2011",
"doi": "10.1007/s00467-011-1771-7"
},
"30902421": {
"title": "Ultrasound Elastography to Quantify Liver Disease Severity in Autosomal Recessive Polycystic Kidney Disease.",
"authors": "Hartung EA, Wen J, et al.",
"journal": "J Pediatr",
"year": "2019",
"doi": "10.1016/j.jpeds.2019.01.055"
},
"33459097": {
"title": "Prenatal diagnosis and outcome of unilateral multicystic kidney.",
"authors": "Turkyilmaz G, Cetin B, et al.",
"journal": "J Obstet Gynaecol",
"year": "2021",
"doi": "10.1080/01443615.2020.1845631"
},
"31987520": {
"title": "Multicystic dysplastic kidney - treat each case on its merits.",
"authors": "Faruque A, Narayanan S, et al.",
"journal": "J Pediatr Surg",
"year": "2020",
"doi": "10.1016/j.jpedsurg.2019.12.008"
},
"36800517": {
"title": "Risk Severity Model for Pediatric Autosomal Dominant Polycystic Kidney Disease Using 3D Ultrasound Volumetry.",
"authors": "Breysem L, De Keyzer F, et al.",
"journal": "Clin J Am Soc Nephrol",
"year": "2023",
"doi": "10.2215/CJN.0000000000000122"
}
}
});
