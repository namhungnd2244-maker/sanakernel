// Report templates, batch 6: bones and joints, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 6,
"prepared": "2026-12-27",
"exams": [
{
"id": "xr-survey",
"mod": "xr",
"name": [
"SKELETAL SURVEY",
"CHỤP XƯƠNG TOÀN THÂN"
],
"lines": [
[
"technique",
[
"Skeletal survey to the ACR and SPR standard: skull, spine, chest with obliques, pelvis, and each long bone, hand and foot in separate views.",
"Chụp xương toàn thân theo tiêu chuẩn ACR và SPR: sọ, cột sống, ngực có phim chếch, khung chậu, từng xương dài, bàn tay và bàn chân chụp riêng."
]
],
[
"skull",
[
"Skull: no fracture.",
"Sọ: không vỡ xương."
]
],
[
"ribs",
[
"Ribs: no fracture, no callus.",
"Xương sườn: không gãy, không có can xương."
]
],
[
"metaphyses",
[
"Metaphyses of the long bones: no corner or bucket-handle fracture.",
"Hành xương các xương dài: không có gãy góc hay gãy hình quai xô."
]
],
[
"shafts",
[
"Long bone shafts: no fracture, no periosteal reaction.",
"Thân xương dài: không gãy, không phản ứng màng xương."
]
],
[
"spine",
[
"Spine, hands and feet: no fracture.",
"Cột sống, bàn tay, bàn chân: không gãy."
]
],
[
"density",
[
"Bone density normal for age; no sign of rickets or bone disease.",
"Mật độ xương bình thường theo tuổi; không có dấu hiệu còi xương hay bệnh xương."
]
]
],
"end": [
[
"No fracture seen on the skeletal survey.",
"Không thấy gãy xương trên phim chụp xương toàn thân."
]
]
},
{
"id": "us-synovial",
"mod": "us",
"name": [
"JOINT ULTRASOUND",
"SIÊU ÂM KHỚP"
],
"lines": [
[
"joint",
[
"{side} {level}: no effusion.",
"{level} {side}: không tràn dịch."
]
],
[
"synovium",
[
"Synovium not thickened, no power Doppler signal.",
"Màng hoạt dịch không dày, không có tín hiệu Doppler năng lượng."
]
],
[
"cartilage",
[
"Cartilage of normal thickness; bone surface smooth.",
"Sụn độ dày bình thường; bề mặt xương nhẵn."
]
],
[
"tendons",
[
"Tendons, entheses and surrounding soft tissues normal.",
"Gân, điểm bám gân và mô mềm xung quanh bình thường."
]
]
],
"end": [
[
"No effusion or synovitis in the {side} {level}.",
"Không tràn dịch hay viêm màng hoạt dịch {level} {side}."
]
]
}
],
"conditions": [
{
"id": "ddh",
"region": "msk",
"urgent": 2,
"name": [
"Developmental dysplasia of the hip",
"Loạn sản phát triển khớp háng"
],
"also": "loạn sản khớp háng; trật khớp háng bẩm sinh; siêu âm khớp háng Graf; góc alpha; đai Pavlik; DDH",
"fig": "developmental dysplasia hip ultrasound",
"variants": [
{
"id": "g2a",
"exam": "us-hip",
"name": [
"Graf IIa, immature",
"Graf IIa, chưa trưởng thành"
],
"set": {
"right": [
"Right hip: adequate bony roof with a rounded rim, alpha angle {a}°, beta angle {b}°; femoral head coverage {pct}%.",
"Háng phải: mái xương đủ, bờ ổ cối tròn, góc alpha {a}°, góc beta {b}°; độ che phủ chỏm {pct}%."
],
"left": [
"Left hip: {good bony roof, sharp rim, alpha angle {a2}°, beta angle {b2}° (type I)|adequate bony roof, rounded rim, alpha angle {a2}°, beta angle {b2}° (type IIa)}.",
"Háng trái: {mái xương tốt, bờ sắc, góc alpha {a2}°, góc beta {b2}° (típ I)|mái xương đủ, bờ tròn, góc alpha {a2}°, góc beta {b2}° (típ IIa)}."
]
},
"drop": [],
"end": [
[
"Right hip Graf type IIa (physiologically immature, under 3 months), left hip {type I|type IIa}. Repeat ultrasound at {time}.",
"Háng phải Graf típ IIa (chưa trưởng thành sinh lý, dưới 3 tháng), háng trái {típ I|típ IIa}. Siêu âm lại lúc {time}."
]
]
},
{
"id": "g2b",
"exam": "us-hip",
"name": [
"Graf IIb, IIc or D",
"Graf IIb, IIc hoặc D"
],
"set": {
"right": [
"Right hip: deficient bony roof, rounded rim, alpha angle {a}°, beta angle {b}°; {cartilage roof still covering the head (IIc)|cartilage roof pushed up (type D)|age over 3 months (IIb)}.",
"Háng phải: mái xương thiếu, bờ tròn, góc alpha {a}°, góc beta {b}°; {mái sụn còn che chỏm (IIc)|mái sụn bị đẩy lên (típ D)|trẻ trên 3 tháng (IIb)}."
],
"left": [
"Left hip: good bony roof, sharp rim, alpha angle {a2}°, beta angle {b2}° (type I).",
"Háng trái: mái xương tốt, bờ sắc, góc alpha {a2}°, góc beta {b2}° (típ I)."
],
"stress": [
"{Unstable, the head moves out of the socket on stress|Stable during the stress manoeuvre}.",
"{Mất vững, chỏm trượt khỏi ổ cối khi làm nghiệm pháp|Vững khi làm nghiệm pháp}."
]
},
"drop": [],
"end": [
[
"Right hip Graf type {IIc|D|IIb}{, unstable|, stable}. Refer to the paediatric orthopaedic team for an abduction brace.",
"Háng phải Graf típ {IIc|D|IIb}{, mất vững|, vững}. Chuyển chuyên khoa chỉnh hình nhi để mang nẹp dạng."
]
]
},
{
"id": "g34",
"exam": "us-hip",
"name": [
"Graf III or IV, dislocated",
"Graf III hoặc IV, trật khớp"
],
"set": {
"right": [
"Right hip: poor bony roof, flat rim, alpha angle {a}°; femoral head {displaced upwards with the cartilage roof pushed up (III)|out of the socket with the labrum caught between head and socket (IV)}.",
"Háng phải: mái xương kém, bờ phẳng, góc alpha {a}°; chỏm {lệch lên trên, mái sụn bị đẩy lên (III)|nằm ngoài ổ cối, sụn viền kẹt giữa chỏm và ổ cối (IV)}."
],
"left": [
"Left hip: good bony roof, sharp rim, alpha angle {a2}°, beta angle {b2}° (type I).",
"Háng trái: mái xương tốt, bờ sắc, góc alpha {a2}°, góc beta {b2}° (típ I)."
],
"stress": [
"Femoral head {cannot be reduced|reduces with gentle pressure}.",
"Chỏm {không nắn vào được|vào ổ cối khi ấn nhẹ}."
]
},
"drop": [],
"end": [
[
"Dislocated right hip, Graf type {III|IV}. Urgent paediatric orthopaedic referral.",
"Trật khớp háng phải, Graf típ {III|IV}. Chuyển chỉnh hình nhi sớm."
]
]
},
{
"id": "harness",
"exam": "us-hip",
"name": [
"Check in an abduction harness",
"Kiểm tra khi đang mang đai dạng"
],
"set": {
"right": [
"Right hip in the harness: femoral head {centred in the socket|still posterior to the socket}, alpha angle {a}°, {improved from|unchanged from} {date}.",
"Háng phải khi mang đai: chỏm {nằm giữa ổ cối|vẫn lệch sau ổ cối}, góc alpha {a}°, {cải thiện so với|không đổi so với} ngày {date}."
],
"left": [
"Left hip: alpha angle {a2}°, head centred.",
"Háng trái: góc alpha {a2}°, chỏm nằm giữa."
]
},
"drop": [
"stress"
],
"end": [
[
"Right hip {reduced and improving in the harness|not reduced in the harness: tell the orthopaedic team, as harness treatment may need to change}.",
"Háng phải {đã vào ổ cối và đang cải thiện khi mang đai|chưa vào ổ cối khi mang đai: báo nhóm chỉnh hình vì có thể cần đổi phương pháp}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Breech presentation, a family history, a clicking or unstable hip on examination, limited abduction or unequal skin folds; most hips at birth are scanned around 4 to 6 weeks.",
"Ngôi mông, tiền sử gia đình, khám háng có tiếng kêu hoặc mất vững, hạn chế dạng hoặc nếp da không cân xứng; phần lớn được siêu âm lúc khoảng 4 đến 6 tuần."
]
},
{
"kind": "next",
"text": [
"Ultrasound is the test of choice under 4 months and to follow a baby in an abduction device.",
"Siêu âm là xét nghiệm được chọn dưới 4 tháng và để theo dõi trẻ mang dụng cụ dạng háng."
],
"ref": "40728539",
"quote": "Ultrasound is the imaging modality of choice in evaluating DDH in patients less than 4 months of age and is also used to evaluate infants undergoing treatment with an abduction device to monitor therapy response."
},
{
"kind": "epi",
"text": [
"Breech and a family history are the main risk factors before 3 months.",
"Ngôi mông và tiền sử gia đình là các yếu tố nguy cơ chính trước 3 tháng."
],
"ref": "39853978",
"quote": "family history and breech presentation were associated with a significant increase in the risk of sonography-verified DDH in infants younger than 3 months"
},
{
"kind": "cut",
"text": [
"Graf: type I alpha 60° or more; IIa 50 to 59° under 3 months; IIb the same after 3 months; IIc 43 to 49°; D beta over 77°; III and IV dislocated.",
"Graf: típ I alpha từ 60° trở lên; IIa 50 đến 59° dưới 3 tháng; IIb như IIa nhưng sau 3 tháng; IIc 43 đến 49°; D beta trên 77°; III và IV trật khớp."
]
},
{
"kind": "next",
"text": [
"Screening at about one month allows some hip maturity while catching dysplasia early.",
"Tầm soát lúc khoảng một tháng tuổi cho phép khớp háng trưởng thành phần nào mà vẫn phát hiện sớm."
],
"ref": "39539433",
"quote": "Performing an US screening at one month of age seems appropriate as it allows for some hip maturity and early detection, thereby increasing the chances of a favorable outcome."
},
{
"kind": "epi",
"text": [
"There is no consensus in Europe on the best screening approach.",
"Chưa có đồng thuận ở châu Âu về cách tầm soát tốt nhất."
],
"ref": "38255410",
"quote": "There is no consensus on the optimal DDH detection approach in Europe."
},
{
"kind": "trap",
"text": [
"Measure on the standard plane (straight iliac line, tip of the labrum and lower ilium seen); a tilted plane changes the alpha angle by several degrees.",
"Đo trên mặt cắt chuẩn (đường xương cánh chậu thẳng, thấy đỉnh sụn viền và bờ dưới xương chậu); mặt cắt nghiêng làm sai lệch góc alpha vài độ."
]
},
{
"kind": "ddx",
"text": [
"Neuromuscular or syndromic hips, septic arthritis of the newborn, proximal femoral focal deficiency.",
"Háng do bệnh thần kinh cơ hoặc hội chứng, viêm khớp nhiễm khuẩn sơ sinh, thiểu sản khu trú đầu trên xương đùi."
]
}
],
"see": [
"37879719"
]
},
{
"id": "hip-effusion",
"region": "msk",
"urgent": 3,
"name": [
"Painful hip: transient synovitis or septic arthritis",
"Đau khớp háng: viêm màng hoạt dịch thoáng qua hay viêm khớp nhiễm khuẩn"
],
"also": "viêm màng hoạt dịch thoáng qua; viêm khớp nhiễm khuẩn; tràn dịch khớp háng; tiêu chuẩn Kocher; đi khập khiễng",
"fig": "hip effusion septic arthritis children",
"variants": [
{
"id": "simple",
"exam": "us-joint",
"name": [
"Small, clear effusion",
"Tràn dịch ít, trong"
],
"set": {
"joint": [
"{side} hip: anechoic effusion, anterior recess {thick} mm against {thick2} mm on the other side.",
"Khớp háng {side}: tràn dịch trống âm, ngách trước {thick} mm so với {thick2} mm bên đối diện."
],
"synovium": [
"Synovium not thickened, no increased flow.",
"Màng hoạt dịch không dày, không tăng tưới máu."
]
},
"drop": [],
"end": [
[
"Small simple effusion in the {side} hip. In a well child this fits transient synovitis; ultrasound cannot exclude infection.",
"Tràn dịch đơn thuần ít khớp háng {side}. Ở trẻ khỏe phù hợp viêm màng hoạt dịch thoáng qua; siêu âm không loại trừ nhiễm khuẩn."
]
]
},
{
"id": "septic",
"exam": "us-joint",
"name": [
"Suspicious for infection",
"Nghi nhiễm khuẩn"
],
"set": {
"joint": [
"{side} hip: {echogenic|large} effusion, anterior recess {thick} mm, {with debris|with septa}.",
"Khớp háng {side}: tràn dịch {có hồi âm|lượng nhiều}, ngách trước {thick} mm, {có cặn|có vách}."
],
"synovium": [
"Synovium thickened with increased flow.",
"Màng hoạt dịch dày, tăng tưới máu."
],
"soft": [
"{Oedema of the surrounding muscles|Surrounding muscles normal}.",
"{Phù các cơ xung quanh|Các cơ xung quanh bình thường}."
]
},
"drop": [],
"end": [
[
"Effusion in the {side} hip with features raising concern for septic arthritis. Urgent aspiration by the orthopaedic team.",
"Tràn dịch khớp háng {side} có đặc điểm nghi viêm khớp nhiễm khuẩn. Đề nghị chỉnh hình chọc hút khẩn."
]
]
},
{
"id": "mri",
"exam": "mr-msk",
"name": [
"MRI: septic arthritis against transient synovitis",
"Cộng hưởng từ: viêm khớp nhiễm khuẩn hay viêm màng hoạt dịch thoáng qua"
],
"set": {
"technique": [
"T1, fluid-sensitive and post-contrast fat-suppressed sequences of both hips and pelvis.",
"T1, chuỗi xung nhạy dịch và xóa mỡ sau tiêm thuốc hai khớp háng và khung chậu."
],
"joint": [
"{Right|Left} hip effusion with synovial enhancement. {No effusion in the other hip|Small effusion in the other hip too}.",
"Tràn dịch khớp háng {phải|trái}, màng hoạt dịch ngấm thuốc. {Khớp háng bên kia không có dịch|Khớp háng bên kia cũng có ít dịch}."
],
"marrow": [
"{Bone marrow oedema of the femoral head and neck|Normal marrow signal}.",
"{Phù tủy xương chỏm và cổ xương đùi|Tín hiệu tủy xương bình thường}."
],
"soft": [
"{Oedema and enhancement of the surrounding muscles{, with an abscess {size} mm| without abscess}|Surrounding muscles normal}.",
"{Phù và ngấm thuốc các cơ xung quanh{, có áp xe {size} mm|, không có áp xe}|Các cơ xung quanh bình thường}."
]
},
"drop": [],
"end": [
[
"{Marrow and soft tissue changes favour septic arthritis with osteomyelitis of the {right|left} hip|Effusion without marrow change, favouring transient synovitis}.",
"{Thay đổi tủy xương và mô mềm nghiêng về viêm khớp nhiễm khuẩn kèm viêm xương tủy háng {phải|trái}|Tràn dịch không kèm thay đổi tủy xương, nghiêng về viêm màng hoạt dịch thoáng qua}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A limp or refusal to walk; fever, refusal to bear weight, a high CRP or ESR and a high white count raise the chance of septic arthritis (Kocher criteria).",
"Đi khập khiễng hoặc không chịu đi; sốt, không chịu chịu lực, CRP hoặc tốc độ lắng máu cao và bạch cầu tăng làm tăng khả năng viêm khớp nhiễm khuẩn (tiêu chuẩn Kocher)."
]
},
{
"kind": "epi",
"text": [
"Septic arthritis is a surgical emergency.",
"Viêm khớp nhiễm khuẩn là cấp cứu ngoại khoa."
],
"ref": "39233979",
"quote": "Pediatric septic arthritis (SA), an intra-articular infection in children, is considered a surgical emergency."
},
{
"kind": "trap",
"text": [
"Imaging does not replace joint aspiration as the reference test.",
"Hình ảnh không thay thế chọc hút khớp làm tiêu chuẩn tham chiếu."
],
"ref": "39233979",
"quote": "it should not replace arthrocentesis as the diagnostic gold standard"
},
{
"kind": "cut",
"text": [
"With all five modified Kocher criteria, every hip was septic; a raised CRP was the strongest single predictor.",
"Khi có đủ năm tiêu chuẩn Kocher cải tiến, mọi trường hợp đều là nhiễm khuẩn; CRP tăng là yếu tố dự báo mạnh nhất."
],
"ref": "35800650",
"quote": "For hips, 5/5 criteria produced a 100% positive predictive value for septic arthritis."
},
{
"kind": "epi",
"text": [
"The Caird algorithm separated septic arthritis from transient synovitis better than Kocher (AUC 0.84 against 0.75).",
"Thuật toán Caird phân biệt viêm khớp nhiễm khuẩn với viêm màng hoạt dịch thoáng qua tốt hơn Kocher (AUC 0,84 so với 0,75)."
],
"ref": "34995263",
"quote": "Both algorithms were most discriminative in comparing SA to TS in all joints (AUC: 0.84 Caird and 0.75 Kocher)."
},
{
"kind": "cut",
"text": [
"Bone marrow change on MRI was 70% sensitive and almost 100% specific for septic arthritis.",
"Thay đổi tủy xương trên cộng hưởng từ có độ nhạy 70% và độ đặc hiệu gần 100% cho viêm khớp nhiễm khuẩn."
],
"ref": "36061257",
"quote": "Bone marrow changes had pooled sensitivity and specificity of 70 % (95 % CI, 26.8-93.7 %) and 99.9 % (95 % CI, 28.7-100 %) respectively."
},
{
"kind": "ddx",
"text": [
"An effusion in the other, painless hip and normal marrow favour transient synovitis.",
"Có dịch ở khớp háng bên kia không đau và tủy xương bình thường nghiêng về viêm màng hoạt dịch thoáng qua."
],
"ref": "17019590",
"quote": "The statistically significant MR findings in transient synovitis are contralateral (asymptomatic) joint effusions and the absence of SI abnormalities of the bone marrow."
},
{
"kind": "next",
"text": [
"Compare with the other hip on every scan; an anterior recess over 5 mm or 2 mm more than the other side counts as an effusion.",
"So sánh với khớp háng bên kia mỗi lần siêu âm; ngách trước trên 5 mm hoặc dày hơn bên kia 2 mm được xem là có tràn dịch."
]
},
{
"kind": "ddx",
"text": [
"Perthes disease, slipped epiphysis, osteomyelitis of the pelvis or femur, psoas abscess, leukaemia, juvenile arthritis.",
"Bệnh Perthes, trượt chỏm xương đùi, viêm xương tủy khung chậu hoặc xương đùi, áp xe cơ thắt lưng chậu, bạch cầu cấp, viêm khớp thiếu niên."
]
}
],
"see": []
},
{
"id": "perthes",
"region": "msk",
"urgent": 2,
"name": [
"Legg-Calvé-Perthes disease",
"Bệnh Legg-Calvé-Perthes"
],
"also": "bệnh Perthes; hoại tử vô mạch chỏm xương đùi trẻ em; Legg-Calvé-Perthes; cột trụ ngoài; tưới máu chỏm",
"fig": "Perthes disease MRI",
"variants": [
{
"id": "xr",
"exam": "xr-hip",
"name": [
"Radiographs",
"X quang"
],
"set": {
"femoral": [
"{Right|Left} femoral epiphysis {small and dense with a subchondral fracture line (crescent sign)|fragmented, the lateral pillar {more than 50%|less than 50%} of its height kept|reossifying}. Other femoral head round and normal.",
"Chỏm xương đùi {phải|trái} {nhỏ và đặc, có đường gãy dưới sụn (dấu liềm)|phân mảnh, cột trụ ngoài còn {trên 50%|dưới 50%} chiều cao|đang cốt hóa lại}. Chỏm bên kia tròn, bình thường."
],
"physis": [
"Femoral neck {widened with metaphyseal cysts|of normal width}.",
"Cổ xương đùi {rộng, có nang hành xương|độ rộng bình thường}."
]
},
"drop": [],
"end": [
[
"Perthes disease of the {right|left} hip, {early (dense) stage|fragmentation stage|reossification stage}.",
"Bệnh Perthes khớp háng {phải|trái}, giai đoạn {sớm (đặc xương)|phân mảnh|cốt hóa lại}."
]
]
},
{
"id": "mri",
"exam": "mr-msk",
"name": [
"Perfusion MRI",
"Cộng hưởng từ tưới máu"
],
"set": {
"technique": [
"T1, fluid-sensitive and dynamic contrast-enhanced fat-suppressed subtraction sequences of both hips.",
"T1, chuỗi xung nhạy dịch và chuỗi động học sau tiêm xóa mỡ có trừ ảnh hai khớp háng."
],
"marrow": [
"{Right|Left} femoral epiphysis: no enhancement in about {pct}% of its volume, {including|sparing} the lateral third; {revascularisation starting at the edges|no revascularisation yet}.",
"Chỏm xương đùi {phải|trái}: không ngấm thuốc khoảng {pct}% thể tích, {bao gồm|không bao gồm} một phần ba ngoài; {bắt đầu tái tưới máu từ ngoại vi|chưa tái tưới máu}."
],
"joint": [
"{Small effusion and synovitis|No effusion}. {Femoral head extruding laterally|Femoral head contained}.",
"{Ít dịch và viêm màng hoạt dịch|Không có dịch}. {Chỏm trồi ra ngoài|Chỏm nằm trong ổ cối}."
]
},
"drop": [],
"end": [
[
"Perthes disease of the {right|left} hip with about {pct}% of the epiphysis not perfused.",
"Bệnh Perthes khớp háng {phải|trái}, khoảng {pct}% chỏm không được tưới máu."
]
]
},
{
"id": "early-normal",
"exam": "xr-hip",
"name": [
"Early disease, radiographs still normal",
"Bệnh giai đoạn sớm, X quang còn bình thường"
],
"set": {
"femoral": [
"Femoral heads round and symmetrical; {slight widening of the {right|left} medial joint space|no asymmetry}.",
"Chỏm xương đùi tròn, cân xứng; {khe khớp trong bên {phải|trái} hơi rộng|không thấy bất cân xứng}."
]
},
"drop": [],
"end": [
[
"No definite sign of Perthes disease on radiographs. With continued hip pain, MRI is more sensitive at this stage.",
"Chưa thấy dấu hiệu rõ của bệnh Perthes trên X quang. Nếu vẫn đau háng, cộng hưởng từ nhạy hơn ở giai đoạn này."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A boy aged 4 to 8 with a limp and pain in the groin, thigh or knee for weeks; limited internal rotation and abduction.",
"Bé trai 4 đến 8 tuổi đi khập khiễng, đau bẹn, đùi hoặc gối nhiều tuần; hạn chế xoay trong và dạng háng."
]
},
{
"kind": "cut",
"text": [
"Early perfusion MRI predicted later lateral pillar involvement.",
"Cộng hưởng từ tưới máu sớm dự báo tổn thương cột trụ ngoài về sau."
],
"ref": "25031369",
"quote": "Perfusion MRI measurements of the total epiphysis and its lateral third obtained at the early stages of Legg-Calvé-Perthes disease were predictive of lateral pillar involvement at the mid-fragmentation stage of the disease."
},
{
"kind": "cut",
"text": [
"Revascularisation proceeds in a horseshoe pattern from the posterior, lateral and medial edges.",
"Tái tưới máu diễn ra theo hình móng ngựa từ bờ sau, ngoài và trong."
],
"ref": "27852906",
"quote": "Revascularization of the necrotic femoral head increased over time in a horseshoe pattern, starting from the posterior, lateral, and medial aspects of the femoral epiphysis."
},
{
"kind": "next",
"text": [
"A visual estimate of hypoperfusion is accurate enough for treatment decisions.",
"Ước lượng bằng mắt vùng giảm tưới máu đủ chính xác để quyết định điều trị."
],
"ref": "34411045",
"quote": "We recommend using visual estimation as a clinically applicable method to make treatment decisions, and its accuracy is comparable to HipVasc software analysis."
},
{
"kind": "trap",
"text": [
"About half of children needed sedation or anaesthesia for perfusion MRI.",
"Khoảng một nửa số trẻ cần an thần hoặc gây mê để chụp cộng hưởng từ tưới máu."
],
"ref": "24590346",
"quote": "pMRI is a safe and feasible imaging technique for LCPD. Almost half of our patients required either sedation or general anesthesia to complete the study."
},
{
"kind": "ddx",
"text": [
"Bilateral symmetric change suggests Meyer dysplasia, multiple epiphyseal dysplasia or hypothyroidism; also steroid or sickle cell necrosis, septic arthritis, Gaucher disease.",
"Thay đổi hai bên đối xứng gợi ý loạn sản Meyer, loạn sản nhiều đầu xương hoặc suy giáp; ngoài ra hoại tử do corticoid hoặc hồng cầu liềm, viêm khớp nhiễm khuẩn, bệnh Gaucher."
]
}
],
"see": []
},
{
"id": "scfe",
"region": "msk",
"urgent": 3,
"name": [
"Slipped capital femoral epiphysis",
"Trượt chỏm xương đùi"
],
"also": "trượt chỏm xương đùi; trượt đầu trên xương đùi; đường Klein; trượt chỏm trước; dấu sáng quanh gai; SCFE",
"fig": "slipped capital femoral epiphysis radiograph",
"variants": [
{
"id": "slip",
"exam": "xr-hip",
"name": [
"Slip on radiographs",
"Trượt chỏm trên X quang"
],
"set": {
"physis": [
"{Right|Left} proximal femoral physis widened and irregular; Klein line {passes above the epiphysis|barely touches the epiphysis}; on the frog-leg view the epiphysis is displaced posteriorly, {mild|moderate|severe} slip (slip angle {size}°).",
"Sụn tiếp hợp đầu trên xương đùi {phải|trái} rộng, bờ không đều; đường Klein {đi phía trên chỏm|chỉ chạm nhẹ chỏm}; trên phim tư thế ếch chỏm lệch ra sau, trượt {nhẹ|vừa|nặng} (góc trượt {size}°)."
],
"femoral": [
"Femoral heads within the acetabula. Other hip: {normal physis|physis also widened}.",
"Chỏm xương đùi nằm trong ổ cối. Háng bên kia: {sụn tiếp hợp bình thường|sụn tiếp hợp cũng rộng}."
]
},
"drop": [],
"end": [
[
"{Mild|Moderate|Severe} slipped capital femoral epiphysis of the {right|left} hip. Non-weight-bearing and urgent orthopaedic referral.",
"Trượt chỏm xương đùi {nhẹ|vừa|nặng} bên {phải|trái}. Không chịu lực và chuyển chỉnh hình khẩn."
]
]
},
{
"id": "early",
"exam": "xr-hip",
"name": [
"Early sign: peritubercle lucency",
"Dấu hiệu sớm: vùng sáng quanh gai"
],
"set": {
"physis": [
"Lucency around the lateral tubercle of the {right|left} proximal femoral physis; Klein line still crosses the epiphysis.",
"Vùng sáng quanh gai ngoài sụn tiếp hợp đầu trên xương đùi {phải|trái}; đường Klein vẫn cắt qua chỏm."
]
},
"drop": [],
"end": [
[
"Peritubercle lucency suggesting an early slip of the {right|left} femoral epiphysis. MRI or close orthopaedic follow-up advised.",
"Vùng sáng quanh gai gợi ý trượt chỏm sớm bên {phải|trái}. Đề nghị cộng hưởng từ hoặc theo dõi sát tại chỉnh hình."
]
]
},
{
"id": "preslip",
"exam": "mr-msk",
"name": [
"MRI of the other hip (pre-slip)",
"Cộng hưởng từ háng bên kia (trước trượt)"
],
"set": {
"technique": [
"Coronal T1 and fluid-sensitive sequences of both hips.",
"T1 và chuỗi xung nhạy dịch mặt phẳng đứng ngang hai khớp háng."
],
"physis": [
"{Right|Left} proximal femoral physis: {widened with oedema on both sides of the physis, without displacement (pre-slip)|normal width and signal}.",
"Sụn tiếp hợp đầu trên xương đùi {phải|trái}: {rộng, phù hai bên sụn tiếp hợp, chưa di lệch (trước trượt)|độ rộng và tín hiệu bình thường}."
],
"joint": [
"{Small effusion|No effusion}.",
"{Ít dịch khớp|Không có dịch khớp}."
]
},
"drop": [],
"end": [
[
"{Pre-slip changes|No pre-slip change} in the {right|left} hip.",
"{Có thay đổi trước trượt|Không có thay đổi trước trượt} ở háng {phải|trái}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An adolescent, often overweight, with hip, thigh or knee pain and a limp; knee pain alone can hide a hip problem.",
"Trẻ vị thành niên, thường thừa cân, đau háng, đùi hoặc gối, đi khập khiễng; đau gối đơn thuần có thể che lấp bệnh ở háng."
]
},
{
"kind": "epi",
"text": [
"It is the most common hip disorder in adolescents.",
"Đây là bệnh khớp háng thường gặp nhất ở tuổi vị thành niên."
],
"ref": "28671425",
"quote": "is the most common hip disorder in adolescents, occurring in 10.8 per 100,000 children"
},
{
"kind": "next",
"text": [
"Patients should stop weight-bearing and see an orthopaedic surgeon urgently.",
"Bệnh nhân cần ngưng chịu lực và khám chỉnh hình khẩn."
],
"ref": "41118186",
"quote": "patients should be immediately placed into non-weight-bearing status and urgently referred to an orthopedic surgeon for surgical fixation"
},
{
"kind": "cut",
"text": [
"The peritubercle lucency sign was 94% accurate and 97% sensitive against MRI.",
"Dấu sáng quanh gai có độ chính xác 94% và độ nhạy 97% so với cộng hưởng từ."
],
"ref": "31977443",
"quote": "The overall accuracy of the peritubercle lucency sign on radiographs was 94% (95% CI 91 to 96), sensitivity was 97% (95% CI 95 to 99)"
},
{
"kind": "epi",
"text": [
"About 15% later slipped on the other side; MRI showed pre-slip in two thirds of them.",
"Khoảng 15% về sau trượt bên còn lại; cộng hưởng từ thấy dấu trước trượt ở hai phần ba số này."
],
"ref": "30294369",
"quote": "MRI findings consistent with 'pre-slip' were present in 66.7% of patients who developed a sequential SCFE."
},
{
"kind": "trap",
"text": [
"MRI is most accurate early but cannot predict a slip on the other side.",
"Cộng hưởng từ chính xác nhất ở giai đoạn sớm nhưng không dự báo được trượt bên kia."
],
"ref": "38617959",
"quote": "MRI is the most accurate modality to diagnose SCFE at early stage. Nevertheless, it cannot be used to predict the risk of contralateral SCFE."
},
{
"kind": "trap",
"text": [
"Always take a frog-leg or lateral view: a mild slip can look normal on the frontal view.",
"Luôn chụp phim tư thế ếch hoặc nghiêng: trượt nhẹ có thể trông bình thường trên phim thẳng."
],
"ref": "29707055",
"quote": "Sensitivity of SCFE-diagnosis was high among radiologists and orthopaedic surgeons (88% to 100% for both specialties), but lower for paediatricians (24% to 76%)."
},
{
"kind": "ddx",
"text": [
"Perthes disease, stress fracture of the femoral neck, septic arthritis, renal osteodystrophy or hypothyroidism (atypical age, both sides).",
"Bệnh Perthes, gãy mỏi cổ xương đùi, viêm khớp nhiễm khuẩn, loạn dưỡng xương do thận hoặc suy giáp (tuổi không điển hình, hai bên)."
]
}
],
"see": []
},
{
"id": "osteomyelitis-mr",
"region": "msk",
"urgent": 2,
"name": [
"Bone and joint infection on MRI and ultrasound",
"Nhiễm trùng xương khớp trên cộng hưởng từ và siêu âm"
],
"also": "viêm xương tủy cấp; áp xe dưới màng xương; Kingella; viêm xương tủy đa ổ tái phát mạn tính; CRMO; viêm xương không do vi khuẩn",
"fig": "osteomyelitis MRI children",
"variants": [
{
"id": "osteomyelitis",
"exam": "mr-msk",
"name": [
"Acute osteomyelitis",
"Viêm xương tủy cấp"
],
"set": {
"technique": [
"T1, fluid-sensitive and post-contrast fat-suppressed sequences of the {side} {level}.",
"T1, chuỗi xung nhạy dịch và xóa mỡ sau tiêm thuốc vùng {level} {side}."
],
"marrow": [
"Marrow oedema of the {metaphysis|metaphysis and epiphysis} of the {level}, low on T1, over {size} mm{, with a non-enhancing intraosseous abscess {size2} mm|, without intraosseous abscess}.",
"Phù tủy xương {hành xương|hành xương và đầu xương} {level}, giảm tín hiệu T1, dài {size} mm{, có áp xe trong xương không ngấm thuốc {size2} mm|, không có áp xe trong xương}."
],
"soft": [
"{Subperiosteal abscess {size3} mm lifting the periosteum|Periosteal and soft tissue oedema without abscess}.",
"{Áp xe dưới màng xương {size3} mm đội màng xương lên|Phù màng xương và mô mềm, không có áp xe}."
],
"joint": [
"{No joint effusion|Effusion in the adjacent joint, possible septic arthritis}.",
"{Không tràn dịch khớp|Tràn dịch khớp kế cận, có thể viêm khớp nhiễm khuẩn}."
]
},
"drop": [],
"end": [
[
"Acute osteomyelitis of the {side} {level}{, with a subperiosteal abscess for drainage| without abscess}.",
"Viêm xương tủy cấp {level} {side}{, có áp xe dưới màng xương cần dẫn lưu|, chưa có áp xe}."
]
]
},
{
"id": "tumour",
"exam": "mr-msk",
"name": [
"Malignant bone tumour",
"U xương ác tính"
],
"set": {
"technique": [
"T1, fluid-sensitive and post-contrast fat-suppressed sequences of the whole {side} {level}, including the joints above and below.",
"T1, chuỗi xung nhạy dịch và xóa mỡ sau tiêm thuốc toàn bộ {level} {side}, gồm khớp trên và dưới."
],
"marrow": [
"Marrow-replacing mass in the {metaphysis|diaphysis} of the {level}, {size} mm long, low on T1; {no skip lesion|skip lesion {size2} mm in the same bone}.",
"Khối thay thế tủy xương ở {hành xương|thân xương} {level}, dài {size} mm, giảm tín hiệu T1; {không có tổn thương nhảy cóc|có tổn thương nhảy cóc {size2} mm cùng xương}."
],
"physis": [
"Physis {crossed by tumour into the epiphysis|not crossed}.",
"Sụn tiếp hợp {bị u vượt qua vào đầu xương|chưa bị vượt qua}."
],
"soft": [
"Soft tissue mass {size3} mm; neurovascular bundle {separated by fat|in contact with the tumour}.",
"Khối mô mềm {size3} mm; bó mạch thần kinh {còn lớp mỡ ngăn cách|tiếp xúc với u}."
]
},
"drop": [],
"end": [
[
"Aggressive bone tumour of the {side} {level}, likely {osteosarcoma|Ewing sarcoma}. Refer to the bone tumour team before biopsy; chest CT for staging.",
"U xương dạng ác tính {level} {side}, nghĩ nhiều {sarcoma xương|sarcoma Ewing}. Chuyển nhóm u xương trước khi sinh thiết; chụp cắt lớp vi tính ngực để đánh giá giai đoạn."
]
]
},
{
"id": "subperiosteal",
"exam": "us-soft",
"name": [
"Ultrasound: subperiosteal abscess",
"Siêu âm: áp xe dưới màng xương"
],
"set": {
"mass": [
"Fluid collection {size} mm deep between the cortex and the lifted periosteum along the {side} {level}; {echogenic with debris|anechoic}.",
"Ổ dịch dày {size} mm giữa vỏ xương và màng xương bị đội lên dọc {level} {side}; {có hồi âm, có cặn|trống âm}."
],
"flow": [
"Increased flow in the periosteum and surrounding soft tissue.",
"Tăng tưới máu màng xương và mô mềm xung quanh."
]
},
"drop": [],
"end": [
[
"Subperiosteal collection along the {side} {level}, in keeping with osteomyelitis with a subperiosteal abscess. MRI for the extent if needed.",
"Ổ dịch dưới màng xương dọc {level} {side}, phù hợp viêm xương tủy có áp xe dưới màng xương. Chụp cộng hưởng từ đánh giá lan rộng nếu cần."
]
]
},
{
"id": "crmo",
"exam": "mr-msk",
"name": [
"Chronic recurrent multifocal osteomyelitis",
"Viêm xương tủy đa ổ tái phát mạn tính"
],
"set": {
"technique": [
"Whole-body coronal STIR and T1, with targeted views of the painful sites.",
"STIR và T1 toàn thân mặt phẳng đứng ngang, kèm khảo sát đích vùng đau."
],
"marrow": [
"Marrow oedema in {count} sites: {distal femoral and proximal tibial metaphyses|clavicle|vertebral bodies}, several without symptoms; no abscess.",
"Phù tủy xương ở {count} vị trí: {hành xương đầu dưới xương đùi và đầu trên xương chày|xương đòn|thân đốt sống}, vài ổ không triệu chứng; không có áp xe."
]
},
"drop": [
"physis",
"joint"
],
"end": [
[
"Multifocal marrow oedema in keeping with chronic recurrent multifocal osteomyelitis.",
"Phù tủy xương đa ổ phù hợp viêm xương tủy đa ổ tái phát mạn tính."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Fever with bone pain, a limp or refusal to use a limb; Kingella kingae in children under 4.",
"Sốt kèm đau xương, đi khập khiễng hoặc không chịu dùng chi; Kingella kingae ở trẻ dưới 4 tuổi."
]
},
{
"kind": "epi",
"text": [
"Kingella kingae is now the most common pathogen in children under four.",
"Kingella kingae hiện là tác nhân thường gặp nhất ở trẻ dưới bốn tuổi."
],
"ref": "28607765",
"quote": "Kingella kingae is increasingly identified through polymerase chain reaction and is now recognised as the commonest pathogen in children aged under four years."
},
{
"kind": "cut",
"text": [
"Key MRI signs: non-enhancing foci in the marrow, the penumbra sign, fat globules and soft tissue abscess.",
"Dấu hiệu chính trên cộng hưởng từ: ổ không ngấm thuốc trong tủy, dấu vùng tranh tối tranh sáng, giọt mỡ và áp xe mô mềm."
],
"ref": "36724804",
"quote": "Non-enhancing foci within the medullary bone, the penumbra sign, intra- or extramedullary fat globules, and surrounding soft tissue inflammation or abscesses are among key MRI findings."
},
{
"kind": "next",
"text": [
"Imaging finds abscesses that may need drainage.",
"Hình ảnh giúp phát hiện áp xe có thể cần dẫn lưu."
],
"ref": "31093724",
"quote": "Imaging helps detect any associated intraosseous or subperiosteal abscesses, which may require orthopedic drainage."
},
{
"kind": "trap",
"text": [
"Infection can separate the epiphysis from the metaphysis and look like a fracture.",
"Nhiễm trùng có thể làm tách đầu xương khỏi hành xương và giống gãy xương."
],
"ref": "31093724",
"quote": "All of the cases had a large subperiosteal fluid collection with marked separation of the epiphysis from the metaphysis."
},
{
"kind": "next",
"text": [
"MRI is the most sensitive test for chronic non-bacterial osteomyelitis and the reference for follow-up.",
"Cộng hưởng từ nhạy nhất với viêm xương không do vi khuẩn mạn tính và là chuẩn để theo dõi."
],
"ref": "30031498",
"quote": "MRI is more sensitive for detecting CNO and is considered the gold standard for monitoring the disease."
},
{
"kind": "cut",
"text": [
"Whole-body MRI shows silent lesions in CRMO, mostly in the femoral and tibial metaphyses.",
"Cộng hưởng từ toàn thân phát hiện ổ không triệu chứng trong CRMO, chủ yếu ở hành xương đùi và chày."
],
"ref": "36072576",
"quote": "CRMO is a polymorphic disorder in which whole-body MRI is beneficial to demonstrate subclinical edema."
},
{
"kind": "ddx",
"text": [
"Ewing sarcoma and leukaemia can mimic infection; also stress reaction, Langerhans cell histiocytosis and bone infarct in sickle cell disease.",
"Sarcoma Ewing và bạch cầu cấp có thể giống nhiễm trùng; ngoài ra phản ứng do quá tải, mô bào Langerhans và nhồi máu xương trong bệnh hồng cầu liềm."
]
},
{
"kind": "next",
"text": [
"A bone tumour needs a biopsy and chest CT for lung nodules.",
"U xương cần sinh thiết và chụp cắt lớp vi tính ngực tìm nốt phổi."
],
"ref": "36481668",
"quote": "requires pathological evaluation of a bone biopsy specimen for definitive diagnosis and CT imaging of the chest should be performed to identify lung nodules"
}
],
"see": []
},
{
"id": "fracture",
"region": "trauma",
"urgent": 2,
"name": [
"Fractures in children",
"Gãy xương ở trẻ em"
],
"also": "gãy xương trẻ em; gãy phình vỏ; gãy cành tươi; gãy trên lồi cầu xương cánh tay; dấu đệm mỡ; gãy xương của trẻ tập đi; gãy ẩn",
"fig": "supracondylar fracture children radiograph",
"variants": [
{
"id": "torus",
"exam": "xr-bone",
"name": [
"Buckle or greenstick",
"Gãy phình vỏ hoặc cành tươi"
],
"set": {
"bone": [
"{side} {level}: {buckling of the dorsal cortex of the distal radial metaphysis, without a fracture line through the opposite cortex (buckle)|break of one cortex with bowing of the other (greenstick), angulation {size}°}.",
"{level} {side}: {phình vỏ xương mặt mu hành xương đầu dưới xương quay, không có đường gãy qua vỏ đối diện (gãy phình vỏ)|gãy một bên vỏ, bên kia cong (gãy cành tươi), gập góc {size}°}."
],
"soft": [
"Mild soft tissue swelling over the fracture.",
"Sưng nhẹ mô mềm quanh ổ gãy."
]
},
"drop": [],
"end": [
[
"{Buckle fracture of the distal radius, a stable injury|Greenstick fracture of the {side} {level}}.",
"{Gãy phình vỏ đầu dưới xương quay, tổn thương vững|Gãy cành tươi {level} {side}}."
]
]
},
{
"id": "supracondylar",
"exam": "xr-bone",
"name": [
"Supracondylar fracture of the humerus",
"Gãy trên lồi cầu xương cánh tay"
],
"set": {
"bone": [
"{side} elbow: supracondylar fracture of the humerus, Gartland {I, undisplaced|II, posterior angulation with the posterior cortex intact|III, completely displaced}. Anterior humeral line {crosses the middle third of the capitellum|passes in front of the capitellum}.",
"Khuỷu {side}: gãy trên lồi cầu xương cánh tay, Gartland {I, không di lệch|II, gập góc ra sau, vỏ sau còn liên tục|III, di lệch hoàn toàn}. Đường trước xương cánh tay {đi qua 1/3 giữa chỏm con|đi phía trước chỏm con}."
],
"joint": [
"Raised anterior and posterior fat pads.",
"Đệm mỡ trước và sau bị đẩy lên."
],
"soft": [
"Soft tissue swelling around the elbow.",
"Sưng mô mềm quanh khuỷu."
]
},
"drop": [],
"end": [
[
"Supracondylar fracture of the {side} humerus, Gartland {I|II|III}. Check pulses and nerves; orthopaedic review.",
"Gãy trên lồi cầu xương cánh tay {side}, Gartland {I|II|III}. Kiểm tra mạch và thần kinh; hội chẩn chỉnh hình."
]
]
},
{
"id": "salter",
"exam": "xr-bone",
"name": [
"Growth plate injury",
"Tổn thương sụn tiếp hợp"
],
"set": {
"physis": [
"{side} {level}: Salter-Harris type {II, through the physis with a metaphyseal fragment|I, widening of the physis without a fracture line|III, through the physis and epiphysis into the joint|IV, across metaphysis, physis and epiphysis}.",
"{level} {side}: Salter-Harris típ {II, qua sụn tiếp hợp kèm mảnh hành xương|I, giãn rộng sụn tiếp hợp, không thấy đường gãy|III, qua sụn tiếp hợp và đầu xương vào khớp|IV, qua hành xương, sụn tiếp hợp và đầu xương}."
],
"bone": [
"{side} {level}: displacement {size} mm.",
"{level} {side}: di lệch {size} mm."
],
"soft": [
"Soft tissue swelling over the physis.",
"Sưng mô mềm quanh sụn tiếp hợp."
]
},
"drop": [],
"end": [
[
"Salter-Harris type {II|I|III|IV} fracture of the {side} {level}.",
"Gãy Salter-Harris típ {II|I|III|IV} {level} {side}."
]
]
},
{
"id": "toddler",
"exam": "xr-bone",
"name": [
"Toddler fracture",
"Gãy xương của trẻ tập đi"
],
"set": {
"bone": [
"{side} tibia: {faint oblique or spiral line in the distal shaft, undisplaced, fibula intact|no fracture line seen}.",
"Xương chày {side}: {đường mảnh chéo hoặc xoắn ở 1/3 dưới thân xương, không di lệch, xương mác nguyên vẹn|không thấy đường gãy}."
]
},
"drop": [],
"end": [
[
"{Toddler fracture of the distal {side} tibia|No fracture seen; a toddler fracture is often invisible at first, and a repeat radiograph in 7 to 10 days can show it}.",
"{Gãy xương của trẻ tập đi đầu dưới xương chày {side}|Chưa thấy đường gãy; gãy xương của trẻ tập đi thường không thấy lúc đầu, chụp lại sau 7 đến 10 ngày có thể phát hiện}."
]
]
},
{
"id": "occult",
"exam": "xr-bone",
"name": [
"Occult elbow fracture",
"Gãy ẩn vùng khuỷu"
],
"set": {
"bone": [
"{side} elbow: no visible fracture line.",
"Khuỷu {side}: không thấy đường gãy."
],
"joint": [
"Raised posterior fat pad, displaced anterior fat pad (sail sign).",
"Đệm mỡ sau hiện rõ, đệm mỡ trước bị đẩy lên (dấu cánh buồm)."
],
"soft": [
"Soft tissue swelling around the elbow.",
"Sưng mô mềm quanh khuỷu."
]
},
"drop": [],
"end": [
[
"Elbow joint effusion without a visible fracture, so an occult fracture is likely, most often supracondylar. Treat as a fracture and repeat radiographs in 7 to 10 days if symptoms persist.",
"Tràn dịch khớp khuỷu không thấy đường gãy, nhiều khả năng gãy ẩn, hay gặp nhất là trên lồi cầu. Xử trí như gãy xương và chụp lại sau 7 đến 10 ngày nếu còn triệu chứng."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A fall on an outstretched hand, a twisting injury, a toddler who suddenly stops walking; the history should match the injury and the child's age.",
"Ngã chống tay, chấn thương xoắn vặn, trẻ tập đi đột ngột không chịu đi; bệnh sử phải phù hợp với tổn thương và tuổi trẻ."
]
},
{
"kind": "epi",
"text": [
"Supracondylar fractures are the most common elbow fracture in children.",
"Gãy trên lồi cầu là gãy vùng khuỷu thường gặp nhất ở trẻ."
],
"ref": "24378825",
"quote": "Supracondylar humerus fractures are the most common elbow fractures in children."
},
{
"kind": "cut",
"text": [
"With a positive fat pad sign, an occult fracture was found in about 45% of children.",
"Khi có dấu đệm mỡ, gãy ẩn được phát hiện ở khoảng 45% trẻ."
],
"ref": "36326720",
"quote": "The occult fracture rate was 44.6% in pediatric elbow injuries with a positive fat pad sign."
},
{
"kind": "next",
"text": [
"On ultrasound, a positive fat pad sign points to a fracture and calls for radiographs.",
"Trên siêu âm, dấu đệm mỡ dương tính gợi ý gãy xương và cần chụp X quang."
],
"ref": "26293601",
"quote": "A positive fat pad sign (SOFA+) is indicative of a fracture and radiographic diagnostics are necessary (sensitivity 97 % and specificity 91 %)."
},
{
"kind": "epi",
"text": [
"Most childhood wrist fractures are stable buckle fractures.",
"Phần lớn gãy vùng cổ tay ở trẻ là gãy phình vỏ vững."
],
"ref": "30566764",
"quote": "Wrist fractures, involving the distal radius, are the most common fractures in children. Most are buckle fractures, which are stable fractures, unlike greenstick and other usually displaced fractures."
},
{
"kind": "next",
"text": [
"A soft bandage or removable splint is enough for a buckle fracture.",
"Băng mềm hoặc nẹp tháo được là đủ cho gãy phình vỏ."
],
"ref": "39251716",
"quote": "soft bandage or removable wrist splint seem to be optimal first-line treatment of distal forearm torus fracture"
},
{
"kind": "cut",
"text": [
"A toddler fracture is an undisplaced spiral fracture of the distal tibial shaft with an intact fibula; first radiographs are often normal.",
"Gãy xương của trẻ tập đi là gãy xoắn không di lệch 1/3 dưới thân xương chày, xương mác nguyên vẹn; phim đầu thường bình thường."
],
"ref": "32817067",
"quote": "It is defined as a minimally displaced or undisplaced spiral fracture, usually affecting the distal shaft of the tibia, with an intact fibula."
},
{
"kind": "trap",
"text": [
"The toddler fracture is diagnosed mostly on history and examination, as first radiographs are often negative.",
"Gãy xương của trẻ tập đi chủ yếu chẩn đoán dựa vào bệnh sử và thăm khám, vì phim đầu thường âm tính."
],
"ref": "34986580",
"quote": "diagnosis is primarily made through history and physical examination, as radiographs are often negative at initial presentation."
},
{
"kind": "trap",
"text": [
"Ossification centres of the elbow (CRITOE order) and normal growth plates mimic fractures; compare with the other side if unsure.",
"Các trung tâm cốt hóa vùng khuỷu (thứ tự CRITOE) và sụn tiếp hợp bình thường dễ nhầm với gãy; so sánh với bên lành khi không chắc."
]
},
{
"kind": "ddx",
"text": [
"A fracture in a child who is not yet walking, a metaphyseal corner fracture or rib fractures suggest abuse; pathological fracture through a cyst or tumour.",
"Gãy xương ở trẻ chưa biết đi, gãy góc hành xương hoặc gãy xương sườn gợi ý bạo hành; gãy bệnh lý qua nang hoặc u xương."
]
}
],
"see": []
},
{
"id": "physeal-injury",
"region": "trauma",
"urgent": 2,
"name": [
"Growth plate injury and growth arrest",
"Tổn thương sụn tiếp hợp và ngừng phát triển"
],
"also": "tổn thương sụn tiếp hợp; Salter-Harris; cầu xương qua sụn tiếp hợp; đóng sụn tiếp hợp sớm; chênh lệch chiều dài chi",
"fig": "physeal bar MRI children",
"variants": [
{
"id": "mri-bar",
"exam": "mr-msk",
"name": [
"MRI: physeal bar",
"Cộng hưởng từ: cầu xương qua sụn tiếp hợp"
],
"set": {
"technique": [
"T1, fluid-sensitive and 3D fat-suppressed gradient-echo sequences of the {side} {level}.",
"T1, chuỗi xung nhạy dịch và chuỗi gradient-echo 3D xóa mỡ vùng {level} {side}."
],
"physis": [
"Bony bridge across the {central|peripheral} physis of the {level}, about {pct}% of the physeal area; {Park-Harris growth arrest line tethered towards the bar|growth arrest line parallel to the physis}.",
"Cầu xương qua phần {trung tâm|ngoại vi} sụn tiếp hợp {level}, khoảng {pct}% diện tích sụn; {đường ngừng phát triển Park-Harris bị kéo về phía cầu xương|đường ngừng phát triển song song với sụn tiếp hợp}."
]
},
"drop": [],
"end": [
[
"{Central|Peripheral} physeal bar of the {side} {level} involving about {pct}% of the physis.",
"Cầu xương {trung tâm|ngoại vi} qua sụn tiếp hợp {level} {side}, chiếm khoảng {pct}% sụn."
]
]
},
{
"id": "follow-up",
"exam": "xr-bone",
"name": [
"Follow-up radiograph after a physeal fracture",
"X quang theo dõi sau gãy qua sụn tiếp hợp"
],
"set": {
"physis": [
"{side} {level}: {growth arrest line parallel to the physis, growth continuing normally|growth arrest line converging on part of the physis, suggesting a bar}.",
"{level} {side}: {đường ngừng phát triển song song với sụn tiếp hợp, xương phát triển bình thường|đường ngừng phát triển hội tụ về một phần sụn tiếp hợp, gợi ý cầu xương}."
],
"bone": [
"{side} {level}: fracture healed.",
"{level} {side}: ổ gãy đã liền."
]
},
"drop": [],
"end": [
[
"{No sign of growth disturbance|Possible physeal bar: MRI advised}.",
"{Chưa có dấu hiệu rối loạn phát triển|Có thể có cầu xương qua sụn tiếp hợp: đề nghị chụp cộng hưởng từ}."
]
]
},
{
"id": "stress",
"exam": "mr-msk",
"name": [
"Overuse injury of the physis",
"Tổn thương sụn tiếp hợp do quá tải"
],
"set": {
"physis": [
"{Distal radial|Proximal humeral|Proximal tibial} physis widened and irregular, with oedema in the adjacent metaphysis.",
"Sụn tiếp hợp {đầu dưới xương quay|đầu trên xương cánh tay|đầu trên xương chày} rộng, không đều, phù hành xương kế cận."
]
},
"drop": [],
"end": [
[
"Chronic physeal stress injury of the {distal radius (gymnast wrist)|proximal humerus (little league shoulder)|proximal tibia}. Rest from the sport.",
"Tổn thương sụn tiếp hợp mạn do quá tải {đầu dưới xương quay (cổ tay vận động viên thể dục dụng cụ)|đầu trên xương cánh tay (vai cầu thủ bóng chày nhỏ)|đầu trên xương chày}. Nghỉ tập môn thể thao đó."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A fracture through a growth plate, most often the distal radius, distal tibia or distal femur; later a limb that grows short or angled.",
"Gãy qua sụn tiếp hợp, hay gặp nhất ở đầu dưới xương quay, đầu dưới xương chày hoặc đầu dưới xương đùi; về sau chi ngắn hoặc lệch trục."
]
},
{
"kind": "epi",
"text": [
"Physeal fractures make up 15 to 20% of childhood fractures.",
"Gãy qua sụn tiếp hợp chiếm 15 đến 20% gãy xương ở trẻ."
],
"ref": "37345369",
"quote": "Physeal fractures represent 15-20% of all pediatric fractures and may lead to premature physeal closure (PPC)."
},
{
"kind": "epi",
"text": [
"One in ten children with a lower limb physeal fracture developed early closure with a length or angle difference.",
"Một trên mười trẻ gãy qua sụn tiếp hợp chi dưới bị đóng sụn sớm gây chênh chiều dài hoặc lệch trục."
],
"ref": "37345369",
"quote": "10% of children with physeal fractures developed PPC that led to LLD or AD."
},
{
"kind": "next",
"text": [
"All significant growth disturbances appeared within 2 years, so follow-up should last at least 2 years.",
"Mọi rối loạn phát triển đáng kể đều xuất hiện trong 2 năm, nên theo dõi ít nhất 2 năm."
],
"ref": "37054395",
"quote": "All CSGDs occurred within 2 years of injury, indicating that these injuries should be followed for a period of at least 2 years."
},
{
"kind": "cut",
"text": [
"The distal femoral physis gives 70% of femoral growth, so arrest there matters most.",
"Sụn tiếp hợp đầu dưới xương đùi đóng góp 70% sự phát triển xương đùi, nên ngừng phát triển ở đây quan trọng nhất."
],
"ref": "37449728",
"quote": "Premature physeal closure (PPC) is a common and concerning complication to distal femoral fractures as the distal growth plate accounts for 70% of the growth of the femur."
},
{
"kind": "trap",
"text": [
"Salter-Harris injuries, bars, arrest lines and focal periphyseal oedema each have typical images; periphyseal oedema near physiological closure is normal.",
"Tổn thương Salter-Harris, cầu xương, đường ngừng phát triển và phù khu trú quanh sụn đều có hình ảnh đặc trưng; phù quanh sụn lúc sắp đóng sinh lý là bình thường."
],
"ref": "29409076",
"quote": "Salter-Harris injuries, physeal bars, growth arrest lines, rickets, and focal periphyseal edema zones are common conditions with recognizable radiologic presentations."
},
{
"kind": "ddx",
"text": [
"Physiological closure (starts centrally in the distal tibia), rickets (widening of all physes), infection or tumour crossing the physis.",
"Đóng sụn sinh lý (bắt đầu ở trung tâm đầu dưới xương chày), còi xương (giãn tất cả sụn tiếp hợp), nhiễm trùng hoặc u vượt qua sụn."
]
}
],
"see": []
},
{
"id": "abuse-skeletal",
"region": "trauma",
"urgent": 3,
"name": [
"Skeletal survey for suspected physical abuse",
"Chụp xương toàn thân khi nghi bạo hành thể chất"
],
"also": "bạo hành trẻ em; chụp xương toàn thân; gãy hành xương kinh điển; gãy góc; gãy xương sườn sau; chụp lại sau 2 tuần",
"fig": "skeletal survey child abuse",
"variants": [
{
"id": "positive",
"exam": "xr-survey",
"name": [
"Fractures suggesting abuse",
"Gãy xương gợi ý bạo hành"
],
"set": {
"ribs": [
"{Healing fractures of the posterior {right|left|both} ribs {count} with callus|No rib fracture}.",
"{Gãy xương sườn sau {phải|trái|hai bên} số {count} đang liền, có can xương|Không gãy xương sườn}."
],
"metaphyses": [
"{Corner or bucket-handle fractures of the {distal femoral|proximal tibial|distal tibial} metaphyses|No metaphyseal fracture}.",
"{Gãy góc hoặc gãy hình quai xô hành xương {đầu dưới xương đùi|đầu trên xương chày|đầu dưới xương chày}|Không gãy hành xương}."
],
"shafts": [
"{Spiral fracture of the {right|left} {femur|humerus} with periosteal reaction|No long bone shaft fracture}.",
"{Gãy xoắn xương {đùi|cánh tay} {phải|trái} có phản ứng màng xương|Không gãy thân xương dài}."
]
},
"drop": [],
"end": [
[
"Multiple fractures {of different ages |}without an explanation in the history, including fractures with a high specificity for abuse. Inform the child protection team; a follow-up survey in 2 weeks is advised.",
"Nhiều ổ gãy {ở các giai đoạn liền khác nhau |}không được bệnh sử giải thích, gồm các ổ gãy có độ đặc hiệu cao cho bạo hành. Báo nhóm bảo vệ trẻ em; đề nghị chụp lại sau 2 tuần."
]
]
},
{
"id": "negative",
"exam": "xr-survey",
"name": [
"Initial survey, no fracture",
"Chụp lần đầu, không thấy gãy"
],
"set": {
"technique": [
"Skeletal survey to the ACR and SPR standard, {count} views, for concern about physical abuse.",
"Chụp xương toàn thân theo tiêu chuẩn ACR và SPR, {count} phim, vì nghi bạo hành thể chất."
]
},
"drop": [],
"end": [
[
"No fracture on the initial skeletal survey. A follow-up survey in about 2 weeks is advised while the concern remains, as early fractures can be invisible.",
"Không thấy gãy xương trên lần chụp đầu. Đề nghị chụp lại sau khoảng 2 tuần nếu vẫn còn nghi ngờ, vì gãy xương mới có thể chưa thấy được."
]
]
},
{
"id": "follow-up",
"exam": "xr-survey",
"name": [
"Follow-up survey at 2 weeks",
"Chụp lại sau 2 tuần"
],
"set": {
"technique": [
"Follow-up skeletal survey, limited views without the skull and pelvis, {time} after the first.",
"Chụp xương toàn thân lại, giới hạn, không chụp sọ và khung chậu, {time} sau lần đầu."
],
"ribs": [
"{New callus on the {right|left} posterior rib {count}, not seen on {date}|No new finding in the ribs}.",
"{Can xương mới ở xương sườn sau {phải|trái} số {count}, chưa thấy trên phim ngày {date}|Không có phát hiện mới ở xương sườn}."
],
"metaphyses": [
"{Healing of the metaphyseal lesion seen before|No new metaphyseal lesion}.",
"{Tổn thương hành xương trước đây đang liền|Không có tổn thương hành xương mới}."
]
},
"drop": [],
"end": [
[
"{Follow-up survey shows a fracture not seen on the first study|No new fracture on the follow-up survey}.",
"{Lần chụp lại phát hiện ổ gãy chưa thấy ở lần đầu|Không có ổ gãy mới trên lần chụp lại}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child under 2 with a fracture or bruising that the history does not explain, a fracture before walking age, or abusive head trauma.",
"Trẻ dưới 2 tuổi có gãy xương hoặc bầm tím mà bệnh sử không giải thích được, gãy xương khi chưa biết đi, hoặc chấn thương đầu do bạo hành."
]
},
{
"kind": "next",
"text": [
"A skeletal survey is recommended for every child under 24 months with suspected abuse, and a follow-up survey 2 weeks later.",
"Khuyến cáo chụp xương toàn thân cho mọi trẻ dưới 24 tháng nghi bị bạo hành, và chụp lại sau 2 tuần."
],
"ref": "35720876",
"quote": "The American Academy of Pediatrics recommends initial SS for all children younger than 24 months old who are suspected victims of abuse and a follow-up skeletal survey (FUSS) 2 weeks later."
},
{
"kind": "epi",
"text": [
"The follow-up survey added information in nearly half of children.",
"Lần chụp lại bổ sung thông tin ở gần một nửa số trẻ."
],
"ref": "16315349",
"quote": "The follow-up skeletal survey yielded additional information in 22 of 48 patients (46%)."
},
{
"kind": "cut",
"text": [
"Classic metaphyseal lesions were often multiple and mostly at the knees and ankles.",
"Gãy hành xương kinh điển thường nhiều ổ và chủ yếu ở gối và cổ chân."
],
"ref": "30961986",
"quote": "Over 65% had multiple CMLs. Knees and ankles were predominantly involved (64%)."
},
{
"kind": "cut",
"text": [
"Without a major accident, rib fractures in an infant most likely mean abuse.",
"Khi không có tai nạn đáng kể, gãy xương sườn ở nhũ nhi nhiều khả năng do bạo hành."
],
"ref": "17725233",
"quote": "In the absence of a history of a significant accidental event, the most likely diagnosis in an infant with rib fractures is non-accidental injury."
},
{
"kind": "trap",
"text": [
"Do not date fractures more precisely than the healing stages allow, and report what is seen rather than who caused it.",
"Không định tuổi ổ gãy chính xác hơn mức các giai đoạn liền xương cho phép, và mô tả hình ảnh thay vì kết luận ai gây ra."
]
},
{
"kind": "ddx",
"text": [
"Birth injury (clavicle, humerus, in the first weeks), osteogenesis imperfecta, rickets, Menkes disease, normal metaphyseal variants, physiological periosteal reaction in young infants.",
"Chấn thương do sinh (xương đòn, xương cánh tay, trong vài tuần đầu), tạo xương bất toàn, còi xương, bệnh Menkes, biến thể hành xương bình thường, phản ứng màng xương sinh lý ở nhũ nhi nhỏ."
]
}
],
"see": []
},
{
"id": "rickets",
"region": "msk",
"urgent": 1,
"name": [
"Rickets",
"Còi xương"
],
"also": "còi xương; còi xương dinh dưỡng; thiếu vitamin D; giãn sụn tiếp hợp; chuỗi hạt sườn; còi xương giảm phosphat",
"fig": "rickets radiograph",
"variants": [
{
"id": "active",
"exam": "xr-bone",
"name": [
"Active rickets",
"Còi xương đang hoạt động"
],
"set": {
"physis": [
"Physes of the {wrists|knees|wrists and knees} widened; metaphyses frayed, cupped and splayed.",
"Sụn tiếp hợp vùng {cổ tay|gối|cổ tay và gối} giãn rộng; hành xương tua rua, lõm hình chén và loe rộng."
],
"density": [
"Generalised low bone density with coarse trabeculae{; bowing of the legs|; no bowing}.",
"Giảm mật độ xương toàn thể, bè xương thô{; cong chân|; không cong chân}."
],
"bone": [
"{side} {level}: {no fracture|insufficiency fracture}.",
"{level} {side}: {không gãy xương|gãy xương do suy yếu}."
]
},
"drop": [],
"end": [
[
"Active rickets. Correlate with calcium, phosphate, alkaline phosphatase, PTH and vitamin D.",
"Còi xương đang hoạt động. Đối chiếu calci, phosphat, phosphatase kiềm, PTH và vitamin D."
]
]
},
{
"id": "healing",
"exam": "xr-bone",
"name": [
"Healing rickets",
"Còi xương đang hồi phục"
],
"set": {
"physis": [
"Dense provisional zone of calcification reappearing at the {wrists|knees}; physes {narrowing|still slightly wide}.",
"Vùng cốt hóa tạm thời đặc xuất hiện trở lại ở {cổ tay|gối}; sụn tiếp hợp {đang hẹp lại|còn hơi rộng}."
],
"density": [
"Bone density improving compared with {date}.",
"Mật độ xương cải thiện so với ngày {date}."
]
},
"drop": [],
"end": [
[
"Healing rickets on treatment.",
"Còi xương đang hồi phục khi điều trị."
]
]
},
{
"id": "normal",
"exam": "xr-bone",
"name": [
"Suspected rickets, normal radiograph",
"Nghi còi xương, X quang bình thường"
],
"set": {
"bone": [
"{side} {level}: wrist or knee view for rickets; no fracture.",
"{level} {side}: phim cổ tay hoặc gối tầm soát còi xương; không gãy xương."
]
},
"drop": [],
"end": [
[
"No radiographic sign of active rickets.",
"Không có dấu hiệu còi xương hoạt động trên X quang."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant or toddler with delayed walking, bowed legs, swollen wrists, a rachitic rosary or poor growth; breastfeeding without vitamin D, little sunlight or a restricted diet.",
"Nhũ nhi hoặc trẻ nhỏ chậm biết đi, chân cong, cổ tay to, chuỗi hạt sườn hoặc chậm lớn; bú mẹ không bổ sung vitamin D, ít ánh nắng hoặc chế độ ăn hạn chế."
]
},
{
"kind": "cut",
"text": [
"Rickets is confirmed by its typical radiographic changes after the clinical examination.",
"Còi xương được xác định bằng thay đổi X quang đặc trưng sau khám lâm sàng."
],
"ref": "39506343",
"quote": "Children with suspected rickets should initially be examined for distinctive skeletal deformities. The diagnosis of rickets should be confirmed with characteristic radiographic abnormalities."
},
{
"kind": "trap",
"text": [
"Radiographs are less helpful in adolescents whose growth plates are closing.",
"X quang ít giá trị ở trẻ vị thành niên có sụn tiếp hợp sắp đóng."
],
"ref": "26365554",
"quote": "the confirmation of the presence of active rickets in suspected infants and children is dependent on radiographic findings, although these may be less helpful in adolescents whose growth plates might be closed or nearly so"
},
{
"kind": "next",
"text": [
"A global consensus sets the diagnostic criteria and management of nutritional rickets.",
"Đồng thuận toàn cầu đưa ra tiêu chuẩn chẩn đoán và xử trí còi xương dinh dưỡng."
],
"ref": "26745253",
"quote": "This consensus document defines nutritional rickets and its diagnostic criteria and describes the clinical management of rickets and osteomalacia."
},
{
"kind": "cut",
"text": [
"The wrist (distal ulna) and knee are the best sites, as they grow fastest.",
"Cổ tay (đầu dưới xương trụ) và gối là vị trí tốt nhất để chụp vì phát triển nhanh nhất."
]
},
{
"kind": "ddx",
"text": [
"Hypophosphataemic rickets (no response to vitamin D, normal PTH), renal osteodystrophy, hypophosphatasia, metaphyseal dysplasia, and abuse (metaphyseal lesions without generalised change).",
"Còi xương giảm phosphat (không đáp ứng vitamin D, PTH bình thường), loạn dưỡng xương do thận, giảm phosphatase, loạn sản hành xương, và bạo hành (tổn thương hành xương không kèm thay đổi toàn thể)."
]
}
],
"see": []
},
{
"id": "bone-lesion",
"region": "msk",
"urgent": 2,
"name": [
"Bone lesion on radiographs",
"Tổn thương xương trên X quang"
],
"also": "tổn thương xương; u xơ không cốt hóa; nang xương đơn độc; nang xương phình mạch; u dạng xương; dấu mảnh rơi; phản ứng màng xương",
"fig": "bone lesion children radiograph",
"variants": [
{
"id": "osteomyelitis",
"exam": "xr-bone",
"name": [
"Osteomyelitis",
"Viêm xương tủy"
],
"set": {
"density": [
"{Ill-defined lucency in the metaphysis of the {level}, {size} mm, with a lamellated periosteal reaction|No bone change yet}.",
"{Vùng thấu quang bờ không rõ ở hành xương {level}, {size} mm, kèm phản ứng màng xương dạng lớp|Chưa thấy thay đổi xương}."
],
"soft": [
"Deep soft tissue swelling with loss of fat planes.",
"Sưng mô mềm sâu, mất các lớp mỡ."
]
},
"drop": [],
"end": [
[
"{Lytic metaphyseal lesion with periosteal reaction in keeping with osteomyelitis|Soft tissue swelling only; radiographs are often normal for the first 10 to 14 days, so MRI if infection is suspected}.",
"{Tổn thương tiêu xương hành xương kèm phản ứng màng xương phù hợp viêm xương tủy|Chỉ có sưng mô mềm; X quang thường bình thường trong 10 đến 14 ngày đầu, nên chụp cộng hưởng từ nếu nghi nhiễm trùng}."
]
]
},
{
"id": "rickets",
"exam": "xr-bone",
"name": [
"Rickets",
"Còi xương"
],
"set": {
"physis": [
"Physes widened, metaphyses frayed and cupped.",
"Sụn tiếp hợp giãn rộng, hành xương tua rua và lõm hình chén."
],
"density": [
"Generalised low bone density.",
"Giảm mật độ xương toàn thể."
]
},
"drop": [],
"end": [
[
"Changes of active rickets.",
"Hình ảnh còi xương đang hoạt động."
]
]
},
{
"id": "benign",
"exam": "xr-bone",
"name": [
"Benign-looking lesion",
"Tổn thương dạng lành tính"
],
"set": {
"density": [
"Well-defined lucent lesion {size} mm in the {metaphysis|diaphysis} of the {level} with a {thin sclerotic|narrow} margin, no cortical breach, no periosteal reaction, no soft tissue mass.",
"Tổn thương thấu quang bờ rõ {size} mm ở {hành xương|thân xương} {level}, viền {xơ đặc mảnh|chuyển tiếp hẹp}, không phá vỏ, không phản ứng màng xương, không khối mô mềm."
]
},
"drop": [],
"end": [
[
"Benign-looking bone lesion of the {level}; no further imaging if typical and painless.",
"Tổn thương xương dạng lành tính ở {level}; không cần chụp thêm nếu điển hình và không đau."
]
]
},
{
"id": "aggressive",
"exam": "xr-bone",
"name": [
"Aggressive lesion",
"Tổn thương dạng tấn công"
],
"set": {
"density": [
"{Permeative|Moth-eaten} destruction of the {metaphysis|diaphysis} of the {level} with a wide zone of transition; {sunburst|onion-skin|Codman triangle} periosteal reaction; {sclerotic tumour bone|no matrix}.",
"Hủy xương dạng {thấm|gặm nhấm} ở {hành xương|thân xương} {level}, vùng chuyển tiếp rộng; phản ứng màng xương {hình tia mặt trời|vỏ hành|tam giác Codman}; {có chất nền xương đặc|không có chất nền}."
],
"soft": [
"Soft tissue mass {size} mm.",
"Khối mô mềm {size} mm."
]
},
"drop": [],
"end": [
[
"Aggressive bone lesion of the {level}, suspicious for a malignant tumour {(osteosarcoma)|(Ewing sarcoma)}. MRI of the whole bone and referral to the bone tumour team.",
"Tổn thương xương dạng tấn công ở {level}, nghi u ác tính {(sarcoma xương)|(sarcoma Ewing)}. Đề nghị cộng hưởng từ toàn bộ xương và chuyển nhóm u xương."
]
]
},
{
"id": "nof",
"exam": "xr-bone",
"name": [
"Non-ossifying fibroma",
"U xơ không cốt hóa"
],
"set": {
"density": [
"Eccentric, multiloculated lucent lesion {size} mm in the metaphysis of the {level}, based on the cortex, with a scalloped sclerotic margin{; partly filled in by sclerosis|; no sclerosis}.",
"Tổn thương thấu quang nhiều thùy lệch tâm {size} mm ở hành xương {level}, bám vào vỏ xương, viền xơ đặc hình vỏ sò{; đang xơ hóa lấp đầy một phần|; chưa xơ hóa}."
]
},
"drop": [],
"end": [
[
"Non-ossifying fibroma of the {level}, a 'do not touch' lesion. {No follow-up needed|Lesion large (over half the bone width), with a fracture risk}.",
"U xơ không cốt hóa {level}, tổn thương 'không cần can thiệp'. {Không cần theo dõi|Tổn thương lớn (trên nửa bề ngang xương), có nguy cơ gãy}."
]
]
},
{
"id": "ubc",
"exam": "xr-bone",
"name": [
"Unicameral bone cyst",
"Nang xương đơn độc"
],
"set": {
"density": [
"Central lucent lesion {size} mm in the metaphysis of the {proximal humerus|proximal femur}, thinning the cortex{, with a pathological fracture and a fragment lying in the dependent part of the cyst (fallen fragment)|, no fracture}.",
"Tổn thương thấu quang trung tâm {size} mm ở hành xương {đầu trên xương cánh tay|đầu trên xương đùi}, làm mỏng vỏ xương{, có gãy bệnh lý và mảnh xương rơi xuống phần thấp của nang (dấu mảnh rơi)|, không gãy}."
]
},
"drop": [],
"end": [
[
"Unicameral bone cyst{ with a pathological fracture|, no fracture}.",
"Nang xương đơn độc{, có gãy bệnh lý|, không gãy}."
]
]
},
{
"id": "abc",
"exam": "mr-msk",
"name": [
"Aneurysmal bone cyst on MRI",
"Nang xương phình mạch trên cộng hưởng từ"
],
"set": {
"technique": [
"T1, fluid-sensitive (STIR or fat-suppressed T2) sequences of the {side} {level}{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, chuỗi nhạy dịch (STIR hoặc T2 xóa mỡ) vùng {level} {side}{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"marrow": [
"Expansile multiloculated lesion {size} mm in the {metaphysis|posterior elements of the spine} with many fluid-fluid levels and enhancing thin septa; {no solid nodular part|a solid enhancing part {size2} mm}.",
"Tổn thương nhiều thùy giãn nở {size} mm ở {hành xương|cung sau cột sống}, nhiều mức dịch - dịch, vách mảnh ngấm thuốc; {không có phần đặc dạng nốt|có phần đặc ngấm thuốc {size2} mm}."
]
},
"drop": [],
"end": [
[
"Aneurysmal bone cyst{.|; the solid part needs biopsy to exclude telangiectatic osteosarcoma.}",
"Nang xương phình mạch{.|; phần đặc cần sinh thiết để loại trừ sarcoma xương thể giãn mạch.}"
]
]
},
{
"id": "osteoid",
"exam": "xr-bone",
"name": [
"Osteoid osteoma",
"U dạng xương"
],
"set": {
"density": [
"Thick cortical sclerosis of the {level} around a small lucent nidus {size} mm{ with central calcification|, no central calcification}.",
"Dày xơ đặc vỏ xương {level} quanh ổ trung tâm thấu quang nhỏ {size} mm{, có vôi hóa trung tâm|, không vôi hóa trung tâm}."
]
},
"drop": [],
"end": [
[
"Findings suggesting osteoid osteoma of the {level}. Thin-section CT confirms the nidus and guides radiofrequency ablation.",
"Hình ảnh gợi ý u dạng xương ở {level}. Cắt lớp vi tính lát mỏng xác định ổ trung tâm và hướng dẫn đốt sóng cao tần."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Found by chance on a radiograph, after a fracture through weakened bone, or with pain: night pain relieved by aspirin or NSAIDs suggests osteoid osteoma.",
"Phát hiện tình cờ trên X quang, sau gãy xương qua vùng xương yếu, hoặc khi đau: đau đêm giảm khi dùng aspirin hoặc thuốc kháng viêm gợi ý u dạng xương."
]
},
{
"kind": "epi",
"text": [
"Non-ossifying fibroma is common in children: an eccentric lytic lesion in the metaphysis of a long bone.",
"U xơ không cốt hóa thường gặp ở trẻ: tổn thương tiêu xương lệch tâm ở hành xương dài."
],
"ref": "19711155",
"quote": "Non-ossifying fibroma of bone (NOF) is a common entity, more frequently found in male children and consisting of a solitary eccentric, lytic expanded lesion in the metaphysis of a long bone."
},
{
"kind": "epi",
"text": [
"The unicameral (simple) cyst is the most common bone cyst, often found after a fracture.",
"Nang xương đơn độc là loại nang xương thường gặp nhất, hay phát hiện sau gãy xương."
],
"ref": "30709971",
"quote": "The most common bone cyst is unicameral 1-chamber bone cyst, also known as simple bone cyst."
},
{
"kind": "cut",
"text": [
"An expansile lytic lesion with fluid-fluid levels is the most common look of an aneurysmal bone cyst.",
"Tổn thương tiêu xương giãn nở có mức dịch - dịch là hình ảnh thường gặp nhất của nang xương phình mạch."
],
"ref": "35941207",
"quote": "The imaging appearance of ABC is variable; however, a lytic and expansile lesion with fluid-fluid levels is the most common presentation."
},
{
"kind": "trap",
"text": [
"Telangiectatic osteosarcoma can look like an aneurysmal bone cyst, so biopsy before treatment.",
"Sarcoma xương thể giãn mạch có thể giống nang xương phình mạch, nên sinh thiết trước điều trị."
],
"ref": "35941207",
"quote": "The main differential diagnosis of an ABC in the pediatric population is unicameral bone cyst (UBC) and telangiectatic osteosarcoma, therefore a biopsy is recommended before treatment."
},
{
"kind": "next",
"text": [
"CT-guided radiofrequency ablation is the treatment of choice for osteoid osteoma.",
"Đốt sóng cao tần dưới hướng dẫn cắt lớp vi tính là điều trị được chọn cho u dạng xương."
],
"ref": "32520586",
"quote": "With advancement in cross-sectional imaging and radiofrequency ablation (RFA) technology, CT-guided RFA has emerged as the treatment of choice for the osteoid osteoma."
},
{
"kind": "next",
"text": [
"In children, the electrode was placed in the centre of the nidus every time, and the procedure was safe.",
"Ở trẻ em, điện cực được đặt vào trung tâm ổ mọi trường hợp và thủ thuật an toàn."
],
"ref": "34515814",
"quote": "The present study demonstrates that percutaneous CT-guided radiofrequency ablation constitutes a safe and effective technique for osteoid osteoma treatment in children."
},
{
"kind": "epi",
"text": [
"Osteosarcoma is the most common primary malignant bone tumour.",
"Sarcoma xương là u ác tính nguyên phát thường gặp nhất của xương."
],
"ref": "36481668",
"quote": "Osteosarcoma is the most common primary malignant tumour of the bone. Osteosarcoma incidence is bimodal, peaking at 18 and 60 years of age"
},
{
"kind": "ddx",
"text": [
"Langerhans cell histiocytosis (punched-out lesion, any age), fibrous dysplasia (ground glass), enchondroma, Brodie abscess (tract to the physis), leukaemia (metaphyseal lucent bands).",
"Mô bào Langerhans (tổn thương như đục lỗ), loạn sản xơ (kính mờ), u sụn trong tủy, áp xe Brodie (có đường hầm tới sụn tiếp hợp), bạch cầu cấp (dải thấu quang hành xương)."
]
}
],
"see": []
},
{
"id": "bone-sarcoma",
"region": "msk",
"urgent": 3,
"name": [
"Bone sarcoma: osteosarcoma and Ewing sarcoma",
"Sarcoma xương: sarcoma xương và sarcoma Ewing"
],
"also": "sarcoma xương; ung thư xương; sarcoma Ewing; tổn thương nhảy cóc; đánh giá giai đoạn; cộng hưởng từ toàn thân",
"fig": "osteosarcoma MRI staging",
"variants": [
{
"id": "osteosarcoma",
"exam": "mr-msk",
"name": [
"Osteosarcoma: local staging",
"Sarcoma xương: giai đoạn tại chỗ"
],
"set": {
"technique": [
"T1 of the whole {level} with both joints, fluid-sensitive and post-contrast fat-suppressed sequences of the tumour.",
"T1 toàn bộ {level} gồm cả hai khớp, chuỗi xung nhạy dịch và xóa mỡ sau tiêm thuốc vùng u."
],
"marrow": [
"Tumour in the {distal femoral|proximal tibial|proximal humeral} metaphysis, {size} mm of marrow involvement measured from the {joint line|physis} on T1; {no skip lesion|skip lesion {size2} mm in the same bone}.",
"U ở hành xương {đầu dưới xương đùi|đầu trên xương chày|đầu trên xương cánh tay}, tủy bị xâm lấn {size} mm tính từ {mặt khớp|sụn tiếp hợp} trên T1; {không có tổn thương nhảy cóc|có tổn thương nhảy cóc {size2} mm cùng xương}."
],
"physis": [
"Tumour {crosses the physis into the epiphysis|stops at the physis}.",
"U {vượt sụn tiếp hợp vào đầu xương|dừng ở sụn tiếp hợp}."
],
"joint": [
"{No joint involvement|Tumour reaching the joint, with effusion}.",
"{Không xâm lấn khớp|U lan vào khớp, có tràn dịch}."
],
"soft": [
"Soft tissue mass {size3} mm; neurovascular bundle {separated by fat|abutted|encased}.",
"Khối mô mềm {size3} mm; bó mạch thần kinh {còn lớp mỡ ngăn cách|tiếp giáp|bị bao quanh}."
]
},
"drop": [],
"end": [
[
"Osteosarcoma of the {distal femur|proximal tibia|proximal humerus}, {without|with} a skip lesion. Chest CT and whole-body staging advised.",
"Sarcoma xương {đầu dưới xương đùi|đầu trên xương chày|đầu trên xương cánh tay}, {không có|có} tổn thương nhảy cóc. Đề nghị chụp cắt lớp vi tính ngực và đánh giá giai đoạn toàn thân."
]
]
},
{
"id": "ewing",
"exam": "mr-msk",
"name": [
"Ewing sarcoma",
"Sarcoma Ewing"
],
"set": {
"technique": [
"T1 of the whole {level}, fluid-sensitive and post-contrast fat-suppressed sequences.",
"T1 toàn bộ {level}, chuỗi xung nhạy dịch và xóa mỡ sau tiêm thuốc."
],
"marrow": [
"Marrow-replacing tumour of the {femoral diaphysis|pelvis|fibula|rib}, {size} mm long, with little cortical destruction.",
"U thay thế tủy xương ở {thân xương đùi|khung chậu|xương mác|xương sườn}, dài {size} mm, ít phá hủy vỏ xương."
],
"soft": [
"Large soft tissue mass {size2} mm wrapping the bone.",
"Khối mô mềm lớn {size2} mm bao quanh xương."
]
},
"drop": [],
"end": [
[
"Findings suggesting Ewing sarcoma of the {femur|pelvis|fibula|rib}. Biopsy at the treating centre; whole-body MRI or PET for staging.",
"Hình ảnh gợi ý sarcoma Ewing ở {xương đùi|khung chậu|xương mác|xương sườn}. Sinh thiết tại trung tâm điều trị; cộng hưởng từ toàn thân hoặc PET đánh giá giai đoạn."
]
]
},
{
"id": "response",
"exam": "mr-msk",
"name": [
"Response after chemotherapy",
"Đáp ứng sau hóa trị"
],
"set": {
"marrow": [
"Tumour in the {level} {smaller than|similar to|larger than} on {date}; {soft tissue component reduced|soft tissue component unchanged}.",
"U ở {level} {nhỏ hơn|tương tự|lớn hơn} so với ngày {date}; {phần mô mềm giảm|phần mô mềm không đổi}."
]
},
"drop": [],
"end": [
[
"{Partial response|Stable disease|Progression} after chemotherapy.",
"{Đáp ứng một phần|Bệnh ổn định|Bệnh tiến triển} sau hóa trị."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An adolescent with bone pain, often at night, or a swelling around the knee; pain blamed on sport delays the diagnosis.",
"Trẻ vị thành niên đau xương, thường về đêm, hoặc sưng quanh gối; đau bị cho là do thể thao làm chậm chẩn đoán."
]
},
{
"kind": "epi",
"text": [
"Osteosarcoma mostly affects patients under 20, in the metaphysis around the knee.",
"Sarcoma xương chủ yếu gặp ở người dưới 20 tuổi, ở hành xương quanh gối."
],
"ref": "24932027",
"quote": "It predominantly affects patients younger than 20 years and mainly occurs in the long bones of the extremities, the most common being the metaphyseal area around the knee."
},
{
"kind": "next",
"text": [
"MRI shows spread into the soft tissue, marrow, joint, skip lesions and neurovascular structures.",
"Cộng hưởng từ cho thấy lan vào mô mềm, tủy xương, khớp, tổn thương nhảy cóc và bó mạch thần kinh."
],
"ref": "24932027",
"quote": "Magnetic resonance imaging (MRI) of the lesion delineates its extent into the soft tissues, the medullary canal, the joint, skip lesions and the proximity of the tumor to the neurovascular structures."
},
{
"kind": "cut",
"text": [
"Skip metastases were found in 7.5% of high-grade osteosarcomas and 4.5% of Ewing sarcomas on whole-bone MRI.",
"Tổn thương nhảy cóc gặp ở 7,5% sarcoma xương độ cao và 4,5% sarcoma Ewing trên cộng hưởng từ toàn bộ xương."
],
"ref": "31919587",
"quote": "the overall incidence of skip metastases was 6.5%, occurring in 15 (7.5%) high-grade osteosarcomas, 3 (4.5%) Ewing sarcoma"
},
{
"kind": "trap",
"text": [
"An enchondroma or a nodule of marrow hyperplasia can mimic a skip lesion.",
"U sụn trong tủy hoặc nốt tăng sản tủy có thể giống tổn thương nhảy cóc."
],
"ref": "31919587",
"quote": "A false positive MRI diagnosis of skip metastasis was made in 4 cases, 3 enchondromata and one focal nodular marrow hyperplasia."
},
{
"kind": "next",
"text": [
"CT shows the bone matrix best; bone scan and PET/CT find distant metastases.",
"Cắt lớp vi tính đánh giá chất nền xương tốt nhất; xạ hình xương và PET/CT phát hiện di căn xa."
],
"ref": "40002194",
"quote": "CT is the preferred modality for evaluating the bone matrix, while bone scans and PET/CT are effective for detecting distant metastases."
},
{
"kind": "next",
"text": [
"Whole-body MRI is more sensitive than bone scan for metastases in Ewing sarcoma, except in the skull vault.",
"Cộng hưởng từ toàn thân nhạy hơn xạ hình xương trong phát hiện di căn sarcoma Ewing, trừ vòm sọ."
],
"ref": "30915559",
"quote": "WB-MRI is more sensitive than bone scintigraphy in detecting skeletal metastases in ES of bone, with the exception of skull vault metastases."
},
{
"kind": "ddx",
"text": [
"Osteomyelitis (can look identical, especially against Ewing), Langerhans cell histiocytosis, stress fracture with callus, lymphoma, metastatic neuroblastoma.",
"Viêm xương tủy (có thể giống hệt, nhất là với sarcoma Ewing), mô bào Langerhans, gãy mỏi có can xương, lymphoma, di căn u nguyên bào thần kinh."
]
},
{
"kind": "trap",
"text": [
"Do not biopsy before the treating team plans it: a poorly placed tract can prevent limb-saving surgery.",
"Không sinh thiết trước khi nhóm điều trị lên kế hoạch: đường sinh thiết đặt sai có thể làm mất cơ hội phẫu thuật bảo tồn chi."
]
}
],
"see": []
},
{
"id": "jia",
"region": "msk",
"urgent": 1,
"name": [
"Juvenile idiopathic arthritis",
"Viêm khớp tự phát thiếu niên"
],
"also": "viêm khớp tự phát thiếu niên; viêm khớp thiếu niên; viêm màng hoạt dịch; JIA; JAMRIS; tràn dịch khớp gối",
"fig": "juvenile idiopathic arthritis knee MRI",
"variants": [
{
"id": "us-synovitis",
"exam": "us-synovial",
"name": [
"Ultrasound: synovitis",
"Siêu âm: viêm màng hoạt dịch"
],
"set": {
"joint": [
"{side} {level}: effusion {thick} mm in the {suprapatellar|anterior|dorsal} recess.",
"{level} {side}: tràn dịch {thick} mm ở ngách {trên bánh chè|trước|mu}."
],
"synovium": [
"Synovium thickened to {size} mm with {grade 2 to 3|grade 1|no} power Doppler signal.",
"Màng hoạt dịch dày {size} mm, tín hiệu Doppler năng lượng {độ 2 đến 3|độ 1|không có}."
],
"cartilage": [
"{Cartilage thinned, bone surface irregular|Cartilage of normal thickness, bone surface smooth}.",
"{Sụn mỏng, bề mặt xương không đều|Sụn độ dày bình thường, bề mặt xương nhẵn}."
]
},
"drop": [],
"end": [
[
"Active synovitis of the {side} {level}.",
"Viêm màng hoạt dịch đang hoạt động {level} {side}."
]
]
},
{
"id": "mri",
"exam": "mr-msk",
"name": [
"MRI of the knee",
"Cộng hưởng từ khớp gối"
],
"set": {
"technique": [
"T1, fluid-sensitive, diffusion-weighted and post-contrast fat-suppressed sequences of the {side} knee.",
"T1, chuỗi xung nhạy dịch, khuếch tán và xóa mỡ sau tiêm thuốc khớp gối {side}."
],
"joint": [
"Effusion with synovial thickening up to {size} mm that enhances{; synovium restricted on diffusion|; no restricted diffusion}. {Cartilage loss of the {femoral condyles|patella}|Cartilage preserved}.",
"Tràn dịch, màng hoạt dịch dày đến {size} mm có ngấm thuốc{; màng hoạt dịch hạn chế khuếch tán|; không hạn chế khuếch tán}. {Mất sụn {lồi cầu đùi|xương bánh chè}|Sụn còn nguyên}."
],
"marrow": [
"{Bone marrow oedema of the {femoral condyle|tibial plateau}|No marrow oedema}. {Subchondral erosions|No erosion}.",
"{Phù tủy xương {lồi cầu đùi|mâm chày}|Không phù tủy xương}. {Bào mòn dưới sụn|Không bào mòn}."
],
"physis": [
"Epiphyses {enlarged (overgrowth)|normal in size}.",
"Đầu xương {to (phát triển quá mức)|kích thước bình thường}."
]
},
"drop": [],
"end": [
[
"Active synovitis of the {side} knee{, with bone marrow oedema and erosions| without structural damage}.",
"Viêm màng hoạt dịch đang hoạt động khớp gối {side}{, kèm phù tủy xương và bào mòn|, chưa có tổn thương cấu trúc}."
]
]
},
{
"id": "remission",
"exam": "us-synovial",
"name": [
"Follow-up, no active synovitis",
"Theo dõi, không còn viêm màng hoạt dịch hoạt động"
],
"set": {
"joint": [
"{side} {level}: {no effusion|trace of fluid, {thick} mm}.",
"{level} {side}: {không tràn dịch|ít dịch, {thick} mm}."
]
},
"drop": [],
"end": [
[
"No active synovitis in the {side} {level}.",
"Không còn viêm màng hoạt dịch hoạt động {level} {side}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Joint swelling for more than 6 weeks in a child under 16, morning stiffness, a limp; the eye needs regular checks for uveitis.",
"Sưng khớp trên 6 tuần ở trẻ dưới 16 tuổi, cứng khớp buổi sáng, đi khập khiễng; cần khám mắt định kỳ tìm viêm màng bồ đào."
]
},
{
"kind": "next",
"text": [
"MRI and ultrasound find synovitis better than radiographs and increasingly guide treatment.",
"Cộng hưởng từ và siêu âm phát hiện viêm màng hoạt dịch tốt hơn X quang và ngày càng định hướng điều trị."
],
"ref": "33843776",
"quote": "Owing to their higher sensitivity for detecting synovitis, magnetic resonance imaging and ultrasonography are increasingly being used to guide clinical management of various forms of arthritis, especially juvenile idiopathic arthritis."
},
{
"kind": "epi",
"text": [
"The knee is the joint most often affected.",
"Khớp gối là khớp bị ảnh hưởng nhiều nhất."
],
"ref": "29766248",
"quote": "In this paper we discuss imaging of the knee, the clinically most commonly affected joint in JIA."
},
{
"kind": "next",
"text": [
"The JAMRIS knee MRI score is well validated for follow-up.",
"Thang điểm JAMRIS trên cộng hưởng từ khớp gối đã được kiểm chứng tốt để theo dõi."
],
"ref": "29766248",
"quote": "The validation processes of MRI as an imaging biomarker for clinical trials in the JIA knee are at an advanced stage, with important data available on the feasibility, reliability and validity of the Juvenile Arthritis MRI Scoring system."
},
{
"kind": "cut",
"text": [
"Diffusion-weighted MRI may replace contrast for showing synovial inflammation.",
"Cộng hưởng từ khuếch tán có thể thay thế tiêm thuốc để đánh giá viêm màng hoạt dịch."
],
"ref": "32154774",
"quote": "The results indicate that DWI could replace contrast-enhanced MRI for imaging of synovial inflammation in this patient group."
},
{
"kind": "cut",
"text": [
"The OMERACT paediatric ultrasound synovitis score is reliable in the five joints most often affected.",
"Thang điểm siêu âm viêm màng hoạt dịch OMERACT cho trẻ em đáng tin cậy ở năm khớp hay bị nhất."
],
"ref": "33374013",
"quote": "This is the first study establishing the reliability of the OMERACT paediatric US synovitis definitions and scoring system in the five most commonly affected joints in JIA."
},
{
"kind": "trap",
"text": [
"Normal epiphyseal cartilage and physiological fluid in children can look like synovitis; compare with the other side.",
"Sụn đầu xương bình thường và dịch sinh lý ở trẻ có thể giống viêm màng hoạt dịch; so sánh với bên lành."
]
},
{
"kind": "ddx",
"text": [
"Septic arthritis, reactive arthritis, Lyme arthritis, haemophilic arthropathy (haemosiderin), pigmented villonodular synovitis, leukaemia, venous malformation of the knee.",
"Viêm khớp nhiễm khuẩn, viêm khớp phản ứng, viêm khớp Lyme, bệnh khớp do hemophilia (hemosiderin), viêm màng hoạt dịch nhung mao sắc tố, bạch cầu cấp, dị dạng tĩnh mạch khớp gối."
]
}
],
"see": []
},
{
"id": "knee-ocd",
"region": "msk",
"urgent": 1,
"name": [
"Osteochondritis dissecans and Osgood-Schlatter disease",
"Viêm xương sụn bóc tách và bệnh Osgood-Schlatter"
],
"also": "viêm xương sụn bóc tách; OCD; bệnh Osgood-Schlatter; viêm mỏm chày trước; đau gối trẻ vị thành niên",
"fig": "juvenile osteochondritis dissecans MRI",
"variants": [
{
"id": "ocd-stable",
"exam": "mr-msk",
"name": [
"Osteochondritis dissecans, stable",
"Viêm xương sụn bóc tách, vững"
],
"set": {
"technique": [
"Proton density and T2 fat-suppressed and T1 sequences of the {side} knee.",
"Chuỗi xung đậm độ proton, T2 xóa mỡ và T1 khớp gối {side}."
],
"marrow": [
"Osteochondral lesion {size} × {size2} mm of the {lateral part of the medial femoral condyle|lateral femoral condyle}, open physes; {no fluid-bright line behind the fragment|thin high-signal line behind the fragment without cysts}.",
"Tổn thương xương sụn {size} × {size2} mm ở {phần ngoài lồi cầu trong xương đùi|lồi cầu ngoài xương đùi}, sụn tiếp hợp còn mở; {không có đường tín hiệu dịch sau mảnh|có đường tăng tín hiệu mảnh sau mảnh, không có nang}."
],
"joint": [
"Overlying cartilage intact. No loose body.",
"Sụn phủ còn nguyên. Không có dị vật khớp."
]
},
"drop": [],
"end": [
[
"Juvenile osteochondritis dissecans of the {medial|lateral} femoral condyle, with no MRI sign of instability.",
"Viêm xương sụn bóc tách thể thiếu niên lồi cầu {trong|ngoài} xương đùi, không có dấu hiệu mất vững trên cộng hưởng từ."
]
]
},
{
"id": "ocd-unstable",
"exam": "mr-msk",
"name": [
"Osteochondritis dissecans, unstable",
"Viêm xương sụn bóc tách, mất vững"
],
"set": {
"marrow": [
"Osteochondral lesion {size} mm of the {medial|lateral} femoral condyle with {a second outer rim of low signal and a fluid-bright line|cysts {size2} mm beneath the fragment|a breach of the overlying cartilage}.",
"Tổn thương xương sụn {size} mm lồi cầu {trong|ngoài} xương đùi kèm {viền giảm tín hiệu thứ hai bên ngoài và đường tín hiệu dịch|nang {size2} mm dưới mảnh|rách sụn phủ}."
],
"joint": [
"{Fragment in place|Loose body {size3} mm in the {suprapatellar recess|notch}}.",
"{Mảnh còn tại chỗ|Dị vật khớp {size3} mm ở {túi trên bánh chè|hõm liên lồi cầu}}."
]
},
"drop": [],
"end": [
[
"Osteochondritis dissecans of the {medial|lateral} femoral condyle with signs of instability. Orthopaedic review; arthroscopy decides stability.",
"Viêm xương sụn bóc tách lồi cầu {trong|ngoài} xương đùi có dấu hiệu mất vững. Hội chẩn chỉnh hình; nội soi khớp quyết định độ vững."
]
]
},
{
"id": "osgood",
"exam": "xr-bone",
"name": [
"Osgood-Schlatter disease",
"Bệnh Osgood-Schlatter"
],
"set": {
"bone": [
"{side} knee, lateral view: {fragmented tibial tubercle apophysis|ossicle in the distal patellar tendon}.",
"Gối {side}, phim nghiêng: {mỏm chày trước phân mảnh|mảnh xương trong đầu dưới gân bánh chè}."
],
"soft": [
"Swelling of the soft tissue in front of the tubercle and thickening of the distal patellar tendon.",
"Sưng mô mềm trước lồi củ chày và dày đầu dưới gân bánh chè."
]
},
"drop": [],
"end": [
[
"Osgood-Schlatter disease of the {side} knee.",
"Bệnh Osgood-Schlatter gối {side}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An active adolescent with knee pain on exercise; Osgood-Schlatter gives a tender lump below the knee, osteochondritis dissecans pain and sometimes locking.",
"Trẻ vị thành niên hoạt động nhiều, đau gối khi vận động; Osgood-Schlatter có cục đau dưới gối, viêm xương sụn bóc tách gây đau và đôi khi kẹt khớp."
]
},
{
"kind": "trap",
"text": [
"MRI instability criteria made for adults were only 11% specific in juvenile lesions.",
"Tiêu chuẩn mất vững trên cộng hưởng từ của người lớn chỉ đặc hiệu 11% ở tổn thương thể thiếu niên."
],
"ref": "18552309",
"quote": "When used together, the criteria were 100% sensitive and 11% specific for instability in juvenile OCD lesions and 100% sensitive and 100% specific for instability in adult OCD lesions."
},
{
"kind": "cut",
"text": [
"With two or more signs, MRI specificity for instability rose to 92%.",
"Khi có từ hai dấu hiệu trở lên, độ đặc hiệu của cộng hưởng từ cho mất vững tăng lên 92%."
],
"ref": "20970949",
"quote": "When 2 or more criteria were present, the specificity of MRI to classify lesion instability improved to 92%."
},
{
"kind": "next",
"text": [
"MRI alone should not decide stability in juvenile lesions.",
"Không nên chỉ dựa vào cộng hưởng từ để quyết định độ vững ở tổn thương thể thiếu niên."
],
"ref": "20970949",
"quote": "MRI should not be used in isolation to determine lesion instability in young patients with juvenile OCD."
},
{
"kind": "epi",
"text": [
"Osgood-Schlatter disease affects up to 10% of adolescents.",
"Bệnh Osgood-Schlatter gặp ở tới 10% trẻ vị thành niên."
],
"ref": "33744766",
"quote": "Osgood-Schlatter disease (OSD) is a sport- and growth-associated knee pathology with locally painful alterations around the tibial tuberosity apophysis. Up to 10% of adolescents are affected by OSD."
},
{
"kind": "epi",
"text": [
"Most cases settle by themselves at skeletal maturity.",
"Phần lớn trường hợp tự khỏi khi xương trưởng thành."
],
"ref": "28593576",
"quote": "OSD, also known as apophysitis of the tibial tubercle, is a common disease with most cases resolving spontaneously with skeletal maturity."
},
{
"kind": "ddx",
"text": [
"Normal irregular ossification of the posterior femoral condyles in young children (no marrow oedema), Sinding-Larsen-Johansson at the lower pole of the patella, stress fracture, tumour.",
"Cốt hóa không đều sinh lý ở phần sau lồi cầu đùi trẻ nhỏ (không phù tủy), Sinding-Larsen-Johansson ở cực dưới xương bánh chè, gãy mỏi, u."
]
}
],
"see": []
},
{
"id": "soft-tissue",
"region": "msk",
"urgent": 1,
"name": [
"Superficial lump: haemangioma, malformation, abscess, foreign body",
"Khối nông: u máu, dị dạng, áp xe, dị vật"
],
"also": "u máu trẻ em; dị dạng tĩnh mạch; viêm mô tế bào; áp xe mô mềm; dị vật mô mềm; siêu âm mô mềm",
"fig": "infantile hemangioma ultrasound",
"variants": [
{
"id": "haemangioma",
"exam": "us-soft",
"name": [
"Infantile haemangioma",
"U máu trẻ em"
],
"set": {
"mass": [
"Well-defined solid {hyperechoic|hypoechoic} mass {size} × {size2} mm in the {subcutaneous fat|dermis and subcutaneous fat}, without calcification.",
"Khối đặc bờ rõ {tăng âm|giảm âm} {size} × {size2} mm ở {mô mỡ dưới da|trung bì và mô mỡ dưới da}, không vôi hóa."
],
"flow": [
"High vessel density with arterial and venous flow{; low-resistance arterial flow|; flow pattern not measured}.",
"Mật độ mạch máu cao, có dòng chảy động mạch và tĩnh mạch{; dòng chảy động mạch kháng lực thấp|; chưa đo phổ dòng chảy}."
],
"skin": [
"Skin at {level} {red and raised|bluish|normal}.",
"Da tại {level} {đỏ và gồ|xanh tím|bình thường}."
]
},
"drop": [],
"end": [
[
"Infantile haemangioma, {proliferating|involuting}. Correlate with age and growth.",
"U máu trẻ em giai đoạn {tăng sinh|thoái triển}. Đối chiếu tuổi và tốc độ lớn."
]
]
},
{
"id": "venous",
"exam": "us-soft",
"name": [
"Venous malformation",
"Dị dạng tĩnh mạch"
],
"set": {
"mass": [
"Compressible {hypoechoic|heterogeneous} lesion {size} mm with tubular spaces{ and echogenic phleboliths with shadowing|, no phlebolith}, {in the subcutaneous fat|extending into the muscle}.",
"Tổn thương {giảm âm|không đồng nhất} đè xẹp được {size} mm, gồm các khoang dạng ống{, có sỏi tĩnh mạch tăng âm kèm bóng lưng|, không có sỏi tĩnh mạch}, {ở mô mỡ dưới da|lan vào cơ}."
],
"flow": [
"Slow venous flow, seen on compression and release; no arterial flow.",
"Dòng chảy tĩnh mạch chậm, thấy khi ép và thả; không có dòng chảy động mạch."
],
"skin": [
"Skin at {level}: {bluish|normal}.",
"Da tại {level}: {xanh tím|bình thường}."
]
},
"drop": [],
"end": [
[
"Venous malformation{, limited to the subcutaneous fat|, extending into the muscle}. MRI to show the full extent if treatment is planned.",
"Dị dạng tĩnh mạch{, giới hạn ở mô mỡ dưới da|, lan vào cơ}. Chụp cộng hưởng từ đánh giá toàn bộ lan rộng nếu dự định điều trị."
]
]
},
{
"id": "abscess",
"exam": "us-soft",
"name": [
"Cellulitis and abscess",
"Viêm mô tế bào và áp xe"
],
"set": {
"skin": [
"Skin and subcutaneous fat at {level} thickened and echogenic with a {cobblestone pattern of fluid|diffuse oedema}.",
"Da và mô mỡ dưới da tại {level} dày, tăng âm, {dịch xen kẽ dạng lát đá|phù lan tỏa}."
],
"mass": [
"{Fluid collection {size} × {size2} mm, {size3} mm deep, with debris and swirling on compression|No drainable collection}.",
"{Ổ dịch {size} × {size2} mm, sâu {size3} mm, có cặn và chuyển động xoáy khi ép|Không có ổ dịch dẫn lưu được}."
],
"flow": [
"Increased flow around the {collection|area}.",
"Tăng tưới máu quanh {ổ dịch|vùng tổn thương}."
]
},
"drop": [],
"end": [
[
"{Soft tissue abscess at {level}, {size} mm, suitable for drainage|Cellulitis without abscess at {level}}.",
"{Áp xe mô mềm tại {level}, {size} mm, có thể dẫn lưu|Viêm mô tế bào chưa có áp xe tại {level}}."
]
]
},
{
"id": "foreign-body",
"exam": "us-soft",
"name": [
"Retained foreign body",
"Dị vật còn sót"
],
"set": {
"mass": [
"Linear echogenic foreign body {size} mm at {level}, {size2} mm under the skin, {with posterior shadowing|with reverberation}{, surrounded by a hypoechoic halo of reaction or granulation|, no surrounding halo}.",
"Dị vật dạng đường tăng âm {size} mm tại {level}, cách da {size2} mm, {có bóng lưng|có xảo ảnh dội lại}{, quanh có viền giảm âm do phản ứng hoặc mô hạt|, không có viền xung quanh}."
],
"muscle": [
"{Lies in the subcutaneous fat|Lies next to a tendon, {size3} mm from it}.",
"{Nằm trong mô mỡ dưới da|Nằm cạnh gân, cách {size3} mm}."
]
},
"drop": [],
"end": [
[
"Retained foreign body at {level}, {size} mm long, {size2} mm deep. The skin can be marked for removal.",
"Dị vật còn sót tại {level}, dài {size} mm, sâu {size2} mm. Có thể đánh dấu trên da để lấy ra."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A lump growing in the first weeks of life (haemangioma), a soft bluish lump that swells with crying (venous malformation), a hot tender swelling (abscess), or pain after a splinter or glass injury.",
"Khối lớn dần trong vài tuần đầu đời (u máu), khối mềm xanh tím to lên khi khóc (dị dạng tĩnh mạch), vùng sưng nóng đau (áp xe), hoặc đau sau khi bị dằm hay mảnh kính đâm."
]
},
{
"kind": "epi",
"text": [
"Infantile haemangiomas occur in up to 5% of infants and are the most common benign tumour of infancy.",
"U máu trẻ em gặp ở tới 5% nhũ nhi, là u lành thường gặp nhất ở trẻ nhỏ."
],
"ref": "30584062",
"quote": "Infantile hemangiomas (IHs) occur in as many as 5% of infants, making them the most common benign tumor of infancy."
},
{
"kind": "next",
"text": [
"Most are small, self-resolving and need no treatment.",
"Phần lớn nhỏ, tự thoái triển và không cần điều trị."
],
"ref": "30584062",
"quote": "Most IHs are small, innocuous, self-resolving, and require no treatment."
},
{
"kind": "cut",
"text": [
"Bedside ultrasound found abscesses with about 90% sensitivity and 80% specificity in children.",
"Siêu âm tại giường phát hiện áp xe ở trẻ với độ nhạy khoảng 90% và độ đặc hiệu 80%."
],
"ref": "34379709",
"quote": "POCUS is useful in identifying abscesses in paediatric patients with SSTI in emergency department, especially when PE is equivocal and outperforms PE alone."
},
{
"kind": "trap",
"text": [
"Accuracy improves with experience: about 29 scans were needed to reach 90%.",
"Độ chính xác tăng theo kinh nghiệm: cần khoảng 29 lần siêu âm để đạt 90%."
],
"ref": "40776413",
"quote": "POCUS accuracy for detecting pediatric SSTIs improved with experience, with a mean of 29 scans required to reach 90% accuracy."
},
{
"kind": "cut",
"text": [
"Every foreign body is echogenic, often with shadowing or reverberation, and ultrasound shows all materials, unlike radiographs.",
"Mọi dị vật đều tăng âm, thường kèm bóng lưng hoặc xảo ảnh dội lại, và siêu âm thấy được mọi chất liệu, khác với X quang."
],
"ref": "32469630",
"quote": "Although the US features are dependent on the foreign body type and shape, all foreign bodies are echogenic and frequently demonstrate posterior shadowing or reverberation artifact."
},
{
"kind": "trap",
"text": [
"Very small plant thorns can be missed: one study found only 5% of cactus thorns.",
"Gai thực vật rất nhỏ có thể bị bỏ sót: một nghiên cứu chỉ phát hiện 5% gai xương rồng."
],
"ref": "34567296",
"quote": "The sensitivity of ultrasonography in the detection of the cactus thorn was 5%, whereas it ranged between 82.5 and 100% for other objects."
},
{
"kind": "ddx",
"text": [
"Haemangioma against kaposiform haemangioendothelioma (platelets low), arteriovenous malformation (no solid mass, high flow) and soft tissue sarcoma; abscess against a necrotic lymph node or an infected cyst.",
"U máu phân biệt với u nội mô mạch máu dạng Kaposi (tiểu cầu giảm), dị dạng động tĩnh mạch (không có khối đặc, dòng chảy cao) và sarcoma mô mềm; áp xe phân biệt với hạch hoại tử hoặc nang nhiễm trùng."
]
}
],
"see": []
}
],
"refs": {
"40728539": {
"title": "Developmental dysplasia of the hip: ultrasound evaluation.",
"authors": "Krauss J, Straus Takahashi M, et al.",
"journal": "Pediatr Radiol",
"year": "2025",
"doi": "10.1007/s00247-025-06334-y"
},
"39539433": {
"title": "Universal ultrasound screening and early treatment of developmental dysplasia of the hip: a critical review.",
"authors": "Alassaf N",
"journal": "J Med Life",
"year": "2024",
"doi": "10.25122/jml-2024-0251"
},
"39853978": {
"title": "Risk Factors for Developmental Dysplasia of the Hip Before 3 Months of Age: A Meta-Analysis.",
"authors": "Tirta M, Rahbek O, et al.",
"journal": "JAMA Netw Open",
"year": "2025",
"doi": "10.1001/jamanetworkopen.2024.56153"
},
"38255410": {
"title": "Screening of Developmental Dysplasia of the Hip in Europe: A Systematic Review.",
"authors": "Krysta W, Dudek P, et al.",
"journal": "Children (Basel)",
"year": "2024",
"doi": "10.3390/children11010097"
},
"17019590": {
"title": "MR imaging of transient synovitis: differentiation from septic arthritis.",
"authors": "Yang WJ, Im SA, et al.",
"journal": "Pediatr Radiol",
"year": "2006",
"doi": "10.1007/s00247-006-0289-9"
},
"36061257": {
"title": "Usefulness of MRI findings in differentiating between septic arthritis and transient synovitis of hip joint in children: A systematic review and meta-analysis.",
"authors": "Adam M, Ibrahim B, et al.",
"journal": "Eur J Radiol Open",
"year": "2022",
"doi": "10.1016/j.ejro.2022.100439"
},
"35800650": {
"title": "The modified Kocher criteria for septic hip: Does it apply to the knee?",
"authors": "Bisht RU, Burns JD, et al.",
"journal": "J Child Orthop",
"year": "2022",
"doi": "10.1177/18632521221106383"
},
"34995263": {
"title": "Novel Uses of Traditional Algorithms for Septic Arthritis.",
"authors": "Nickel AJ, Bretscher BS, et al.",
"journal": "J Pediatr Orthop",
"year": "2022",
"doi": "10.1097/BPO.0000000000002024"
},
"36724804": {
"title": "Imaging Osteomyelitis: An Update.",
"authors": "Aydingoz U",
"journal": "Rofo",
"year": "2023",
"doi": "10.1055/a-1949-7641"
},
"31093724": {
"title": "Physeal separation in pediatric osteomyelitis.",
"authors": "Wyers MR, Samet JD, et al.",
"journal": "Pediatr Radiol",
"year": "2019",
"doi": "10.1007/s00247-019-04410-8"
},
"28607765": {
"title": "Paediatric bone and joint infection.",
"authors": "Iliadis AD, Ramachandran M",
"journal": "EFORT Open Rev",
"year": "2017",
"doi": "10.1302/2058-5241.2.160027"
},
"30031498": {
"title": "Chronic Nonbacterial Osteomyelitis and Chronic Recurrent Multifocal Osteomyelitis in Children.",
"authors": "Zhao Y, Ferguson PJ",
"journal": "Pediatr Clin North Am",
"year": "2018",
"doi": "10.1016/j.pcl.2018.04.003"
},
"36072576": {
"title": "Chronic recurrent multifocal osteomyelitis. A narrative and pictorial review.",
"authors": "Sergi CM, Miller E, et al.",
"journal": "Front Immunol",
"year": "2022",
"doi": "10.3389/fimmu.2022.959575"
},
"25031369": {
"title": "Perfusion MRI in Early Stage of Legg-Calvé-Perthes Disease to Predict Lateral Pillar Involvement: A Preliminary Study.",
"authors": "Kim HK, Wiesman KD, et al.",
"journal": "J Bone Joint Surg Am",
"year": "2014",
"doi": "10.2106/JBJS.M.01221"
},
"27852906": {
"title": "Assessment of Femoral Head Revascularization in Legg-Calvé-Perthes Disease Using Serial Perfusion MRI.",
"authors": "Kim HK, Burgess J, et al.",
"journal": "J Bone Joint Surg Am",
"year": "2016",
"doi": "10.2106/JBJS.15.01477"
},
"34411045": {
"title": "Reliability and Validity of Visual Estimation of Femoral Head Hypoperfusion on Perfusion MRI in Legg-Calve-Perthes Disease.",
"authors": "Chong DY, Schrader T, et al.",
"journal": "J Pediatr Orthop",
"year": "2021",
"doi": "10.1097/BPO.0000000000001945"
},
"24590346": {
"title": "Feasibility and safety of perfusion MRI for Legg-Calvé-Perthes disease.",
"authors": "Sankar WN, Thomas S, et al.",
"journal": "J Pediatr Orthop",
"year": "2014",
"doi": "10.1097/BPO.0000000000000179"
},
"38617959": {
"title": "Novelties in slipped capital femoral epiphysis imaging: A narrative review.",
"authors": "De Angelis R, Aparisi Gomez MP, et al.",
"journal": "Heliyon",
"year": "2024",
"doi": "10.1016/j.heliyon.2024.e28734"
},
"29707055": {
"title": "Diagnosing slipped capital femoral epiphysis amongst various medical specialists.",
"authors": "Lam A, Boenerjous SA, et al.",
"journal": "J Child Orthop",
"year": "2018",
"doi": "10.1302/1863-2548.12.170200"
},
"30294369": {
"title": "MRI in idiopathic, stable, slipped capital femoral epiphysis: evaluation of contralateral pre-slip.",
"authors": "Balch Samora J, Adler B, et al.",
"journal": "J Child Orthop",
"year": "2018",
"doi": "10.1302/1863-2548.12.170204"
},
"31977443": {
"title": "What Is the Accuracy and Reliability of the Peritubercle Lucency Sign on Radiographs for Early Diagnosis of Slipped Capital Femoral Epiphysis Compared With MRI as the Gold Standard?",
"authors": "Maranho DA, Bixby SD, et al.",
"journal": "Clin Orthop Relat Res",
"year": "2020",
"doi": "10.1097/CORR.0000000000001136"
},
"36326720": {
"title": "Occult Fractures in Children with a Radiographic Fat Pad Sign of the Elbow: A Meta-Analysis of 10 Published Studies.",
"authors": "Kappelhof B, Roorda BL, et al.",
"journal": "JBJS Rev",
"year": "2022",
"doi": "10.2106/JBJS.RVW.22.00114"
},
"26293601": {
"title": "[Sonographic fracture diagnostics].",
"authors": "Eckert K, Ackermann O",
"journal": "Radiologe",
"year": "2015",
"doi": "10.1007/s00117-015-0003-8"
},
"32817067": {
"title": "Fifteen-minute consultation: The toddler's fracture.",
"authors": "Wijtzes N, Jacob H, et al.",
"journal": "Arch Dis Child Educ Pract Ed",
"year": "2021",
"doi": "10.1136/archdischild-2020-319758"
},
"34986580": {
"title": "The Toddler's Fracture.",
"authors": "Wang Y, Doyle M, et al.",
"journal": "Pediatr Emerg Care",
"year": "2022",
"doi": "10.1097/PEC.0000000000002600"
},
"30566764": {
"title": "Interventions for treating wrist fractures in children.",
"authors": "Handoll HH, Elliott J, et al.",
"journal": "Cochrane Database Syst Rev",
"year": "2018",
"doi": "10.1002/14651858.CD012470.pub2"
},
"29409076": {
"title": "The Primary Physis.",
"authors": "Brian JM, Choi DH, et al.",
"journal": "Semin Musculoskelet Radiol",
"year": "2018",
"doi": "10.1055/s-0037-1608002"
},
"37345369": {
"title": "The incidence of physeal fractures in the lower limb and the frequency of premature physeal closure: a cohort study of 236 patients.",
"authors": "Cant DALW, Faergemann C",
"journal": "Acta Orthop",
"year": "2023",
"doi": "10.2340/17453674.2023.13429"
},
"37054395": {
"title": "Epidemiology of Physeal Fractures and Clinically Significant Growth Disturbances Affecting the Distal Tibia, Proximal Tibia, and Distal Femur: A Retrospective Cohort Study.",
"authors": "Yamamura MK, Carry PM, et al.",
"journal": "J Am Acad Orthop Surg",
"year": "2023",
"doi": "10.5435/JAAOS-D-22-00303"
},
"37449728": {
"title": "Epidemiology and risk factors for premature physeal closure in distal femur fractures.",
"authors": "Koivisto ST, Laaksonen T, et al.",
"journal": "Acta Orthop",
"year": "2023",
"doi": "10.2340/17453674.2023.13654"
},
"16315349": {
"title": "Utility of follow-up skeletal surveys in suspected child physical abuse evaluations.",
"authors": "Zimmerman S, Makoroff K, et al.",
"journal": "Child Abuse Negl",
"year": "2005",
"doi": "10.1016/j.chiabu.2004.08.012"
},
"35720876": {
"title": "Improving Follow-Up Skeletal Survey Completion in Children with Suspected Nonaccidental Trauma.",
"authors": "Ashraf IJ, Faivus Ackley D, et al.",
"journal": "Pediatr Qual Saf",
"year": "2022",
"doi": "10.1097/pq9.0000000000000567"
},
"30961986": {
"title": "Classic Metaphyseal Lesions among Victims of Abuse.",
"authors": "Adamsbaum C, De Boissieu P, et al.",
"journal": "J Pediatr",
"year": "2019",
"doi": "10.1016/j.jpeds.2019.02.013"
},
"17725233": {
"title": "Rib fractures in infancy: establishing the mechanisms of cause from the injuries--a literature review.",
"authors": "Worn MJ, Jones MD",
"journal": "Med Sci Law",
"year": "2007",
"doi": "10.1258/rsmmsl.47.3.200"
},
"26745253": {
"title": "Global Consensus Recommendations on Prevention and Management of Nutritional Rickets.",
"authors": "Munns CF, Shaw N, et al.",
"journal": "J Clin Endocrinol Metab",
"year": "2016",
"doi": "10.1210/jc.2015-2175"
},
"39506343": {
"title": "Diagnostic approach to rickets: an Endocrine Society of Bengal (ESB) consensus statement.",
"authors": "Roy A, Chowdhury AS, et al.",
"journal": "Ann Pediatr Endocrinol Metab",
"year": "2024",
"doi": "10.6065/apem.2448044.022"
},
"26365554": {
"title": "Screening for nutritional rickets in a community.",
"authors": "Pettifor JM",
"journal": "J Steroid Biochem Mol Biol",
"year": "2016",
"doi": "10.1016/j.jsbmb.2015.09.008"
},
"33843776": {
"title": "Role of Imaging in Childhood Arthritis.",
"authors": "Jana M, Mittal D, et al.",
"journal": "J Clin Rheumatol",
"year": "2022",
"doi": "10.1097/RHU.0000000000001735"
},
"29766248": {
"title": "Imaging of the knee in juvenile idiopathic arthritis.",
"authors": "Hemke R, Tzaribachev N, et al.",
"journal": "Pediatr Radiol",
"year": "2018",
"doi": "10.1007/s00247-017-4015-6"
},
"32154774": {
"title": "Juvenile Idiopathic Arthritis: Diffusion-weighted MRI in the Assessment of Arthritis in the Knee.",
"authors": "Barendregt AM, Mazzoli V, et al.",
"journal": "Radiology",
"year": "2020",
"doi": "10.1148/radiol.2020191685"
},
"33374013": {
"title": "Application of the OMERACT synovitis ultrasound scoring system in juvenile idiopathic arthritis: a multicenter reliability exercise.",
"authors": "Rossi-Semerano L, Breton S, et al.",
"journal": "Rheumatology (Oxford)",
"year": "2021",
"doi": "10.1093/rheumatology/keaa804"
},
"19711155": {
"title": "Non-ossifying fibroma, fibrous cortical defect and Jaffe-Campanacci syndrome: a biologic and clinical review.",
"authors": "Mankin HJ, Trahan CA, et al.",
"journal": "Chir Organi Mov",
"year": "2009",
"doi": "10.1007/s12306-009-0016-4"
},
"30709971": {
"title": "Understanding Unicameral and Aneurysmal Bone Cysts.",
"authors": "Rosenblatt J, Koder A",
"journal": "Pediatr Rev",
"year": "2019",
"doi": "10.1542/pir.2015-0128"
},
"35941207": {
"title": "Update on aneurysmal bone cyst: pathophysiology, histology, imaging and treatment.",
"authors": "Restrepo R, Zahrah D, et al.",
"journal": "Pediatr Radiol",
"year": "2022",
"doi": "10.1007/s00247-022-05396-6"
},
"32520586": {
"title": "CT-guided radiofrequency ablation of osteoid osteoma: established concepts and new ideas.",
"authors": "Singh DK, Katyan A, et al.",
"journal": "Br J Radiol",
"year": "2020",
"doi": "10.1259/bjr.20200266"
},
"34515814": {
"title": "Computed tomography guided radiofrequency ablation of osteoid osteoma in children: a single center's experience.",
"authors": "Filippiadis D, Stefanou D, et al.",
"journal": "Skeletal Radiol",
"year": "2022",
"doi": "10.1007/s00256-021-03904-7"
},
"24932027": {
"title": "Classification, imaging, biopsy and staging of osteosarcoma.",
"authors": "Kundu ZS",
"journal": "Indian J Orthop",
"year": "2014",
"doi": "10.4103/0019-5413.132491"
},
"31919587": {
"title": "The incidence of skip metastases on whole bone MRI in high-grade bone sarcomas.",
"authors": "Saifuddin A, Sharif B, et al.",
"journal": "Skeletal Radiol",
"year": "2020",
"doi": "10.1007/s00256-019-03369-9"
},
"30915559": {
"title": "Whole-body MRI vs bone scintigraphy in the staging of Ewing sarcoma of bone: a 12-year single-institution review.",
"authors": "Kalus S, Saifuddin A",
"journal": "Eur Radiol",
"year": "2019",
"doi": "10.1007/s00330-019-06132-9"
},
"40002194": {
"title": "Multimodal Imaging of Osteosarcoma: From First Diagnosis to Radiomics.",
"authors": "Cè M, Cellina M, et al.",
"journal": "Cancers (Basel)",
"year": "2025",
"doi": "10.3390/cancers17040599"
},
"18552309": {
"title": "Juvenile versus adult osteochondritis dissecans of the knee: appropriate MR imaging criteria for instability.",
"authors": "Kijowski R, Blankenbaker DG, et al.",
"journal": "Radiology",
"year": "2008",
"doi": "10.1148/radiol.2482071234"
},
"20970949": {
"title": "Correlation of magnetic resonance imaging to arthroscopic findings of stability in juvenile osteochondritis dissecans.",
"authors": "Heywood CS, Benke MT, et al.",
"journal": "Arthroscopy",
"year": "2011",
"doi": "10.1016/j.arthro.2010.07.009"
},
"28593576": {
"title": "Treatment of Osgood-Schlatter disease: review of the literature.",
"authors": "Circi E, Atalay Y, et al.",
"journal": "Musculoskelet Surg",
"year": "2017",
"doi": "10.1007/s12306-017-0479-7"
},
"33744766": {
"title": "A systematic review on conservative treatment options for OSGOOD-Schlatter disease.",
"authors": "Neuhaus C, Appenzeller-Herzog C, et al.",
"journal": "Phys Ther Sport",
"year": "2021",
"doi": "10.1016/j.ptsp.2021.03.002"
},
"34379709": {
"title": "Role of point-of-care ultrasound (POCUS) in the diagnosis of an abscess in paediatric skin and soft tissue infections: a systematic review and meta-analysis.",
"authors": "Wu J, Ge L, et al.",
"journal": "Med Ultrason",
"year": "2022",
"doi": "10.11152/mu-3166"
},
"40776413": {
"title": "Learning Curve for Point-of-Care Ultrasonography for Pediatric Skin and Soft Tissue Infections.",
"authors": "Neal JT, Miller AF, et al.",
"journal": "Pediatr Emerg Care",
"year": "2025",
"doi": "10.1097/PEC.0000000000003467"
},
"32469630": {
"title": "US-guided Localization and Removal of Soft-Tissue Foreign Bodies.",
"authors": "Del Cura JL, Aza I, et al.",
"journal": "Radiographics",
"year": "2020",
"doi": "10.1148/rg.2020200001"
},
"34567296": {
"title": "Ultrasonography in soft-tissue foreign-body detection: a phantom study.",
"authors": "Tok S, Kadioglu E",
"journal": "Pol J Radiol",
"year": "2021",
"doi": "10.5114/pjr.2021.108879"
}
}
});
