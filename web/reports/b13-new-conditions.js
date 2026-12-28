// Report templates, batch 13: conditions that had no template, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 13,
"prepared": "2026-12-27",
"exams": [
{
"id": "xr-spine",
"mod": "xr",
"name": [
"FULL SPINE RADIOGRAPH (STANDING)",
"X-QUANG TOÀN BỘ CỘT SỐNG (TƯ THẾ ĐỨNG)"
],
"lines": [
[
"technique",
[
"Standing posteroanterior{ and lateral|, frontal only} full spine radiograph, {low-dose|microdose} protocol.",
"X quang toàn bộ cột sống tư thế đứng, chụp sau trước{ và nghiêng|, chỉ phim thẳng}, quy trình {liều thấp|liều rất thấp}."
]
],
[
"curve",
[
"No lateral curve over 10 degrees. Shoulders and pelvis level.",
"Không có đường cong sang bên trên 10 độ. Hai vai và khung chậu cân bằng."
]
],
[
"vertebrae",
[
"Vertebrae normal in shape, no segmentation anomaly, no wedge vertebra.",
"Đốt sống hình dạng bình thường, không bất thường phân đốt, không đốt sống hình chêm."
]
],
[
"maturity",
[
"Iliac apophysis: Risser {grade}. Triradiate cartilage {open|closed}.",
"Mấu chậu: Risser {grade}. Sụn chữ Y {còn mở|đã đóng}."
]
],
[
"sagittal",
[
"Normal thoracic kyphosis and lumbar lordosis.",
"Gù ngực và ưỡn thắt lưng bình thường."
]
]
],
"end": [
[
"No scoliosis.",
"Không có vẹo cột sống."
]
]
},
{
"id": "xr-hand",
"mod": "xr",
"name": [
"LEFT HAND AND WRIST RADIOGRAPH FOR BONE AGE",
"X-QUANG BÀN TAY VÀ CỔ TAY TRÁI ĐÁNH GIÁ TUỔI XƯƠNG"
],
"lines": [
[
"technique",
[
"Posteroanterior view of the left hand and wrist. Chronological age {age}.",
"Phim sau trước bàn tay và cổ tay trái. Tuổi thực {age}."
]
],
[
"boneage",
[
"Bone age {ba} by the Greulich and Pyle atlas{|, checked with automated software}.",
"Tuổi xương {ba} theo atlas Greulich và Pyle{|, đối chiếu phần mềm tự động}."
]
],
[
"compare",
[
"Bone age within 2 standard deviations of chronological age.",
"Tuổi xương nằm trong 2 độ lệch chuẩn so với tuổi thực."
]
],
[
"bones",
[
"No bone lesion; growth plates normal.",
"Không có tổn thương xương; sụn tiếp hợp bình thường."
]
]
],
"end": [
[
"Bone age in keeping with chronological age.",
"Tuổi xương phù hợp tuổi thực."
]
]
},
{
"id": "mr-chest",
"mod": "mr",
"name": [
"CHEST MRI (NO RADIATION)",
"CỘNG HƯỞNG TỪ NGỰC (KHÔNG TIA XẠ)"
],
"lines": [
[
"technique",
[
"Chest MRI with T2, T1 and perfusion sequences, free breathing.",
"Cộng hưởng từ ngực với chuỗi T2, T1 và tưới máu, thở tự do."
]
],
[
"airway",
[
"Airways: no wall thickening, no bronchiectasis, no mucus plugging.",
"Đường thở: không dày thành, không giãn phế quản, không có nút nhầy."
]
],
[
"lungs",
[
"Lungs: no consolidation; perfusion homogeneous.",
"Nhu mô phổi: không đông đặc; tưới máu đồng nhất."
]
],
[
"pleura",
[
"No pleural effusion. Mediastinum normal.",
"Không tràn dịch màng phổi. Trung thất bình thường."
]
]
],
"end": [
[
"Normal chest MRI.",
"Cộng hưởng từ ngực bình thường."
]
]
},
{
"id": "us-venous",
"mod": "us",
"name": [
"VENOUS DOPPLER ULTRASOUND",
"SIÊU ÂM DOPPLER TĨNH MẠCH"
],
"lines": [
[
"technique",
[
"Compression and colour Doppler ultrasound of the {side} {upper|lower} limb veins.",
"Siêu âm ép và Doppler màu tĩnh mạch chi {trên|dưới} {side}."
]
],
[
"deep",
[
"Deep veins fully compressible, with spontaneous phasic flow and normal augmentation.",
"Tĩnh mạch sâu ép xẹp hoàn toàn, dòng chảy tự nhiên theo hô hấp và tăng khi bóp cơ bình thường."
]
],
[
"superficial",
[
"Superficial veins patent.",
"Tĩnh mạch nông thông."
]
],
[
"central",
[
"Central venous flow phasic with respiration, no sign of central obstruction.",
"Dòng tĩnh mạch trung tâm thay đổi theo hô hấp, không có dấu hiệu tắc trung tâm."
]
]
],
"end": [
[
"No deep vein thrombosis.",
"Không có huyết khối tĩnh mạch sâu."
]
]
}
],
"labels": {
"cobb": [
"Cobb angle, degrees",
"Góc Cobb, độ"
],
"ba": [
"Bone age",
"Tuổi xương"
],
"age": [
"Age",
"Tuổi"
],
"ul": [
"Uterine length, mm",
"Chiều dài tử cung, mm"
],
"ov": [
"Ovarian volume, ml",
"Thể tích buồng trứng, ml"
],
"ccw": [
"Craniocortical width, mm",
"Khoảng sọ vỏ, mm"
]
},
"conditions": [
{
"id": "scoliosis",
"region": "msk",
"urgent": 1,
"name": [
"Scoliosis",
"Vẹo cột sống"
],
"also": "vẹo cột sống; vẹo cột sống vô căn tuổi thiếu niên; góc Cobb; Risser; vẹo cột sống bẩm sinh; nẹp chỉnh hình; EOS liều thấp",
"fig": "adolescent idiopathic scoliosis Cobb angle",
"variants": [
{
"id": "idiopathic",
"exam": "xr-spine",
"name": [
"Adolescent idiopathic scoliosis",
"Vẹo cột sống vô căn tuổi thiếu niên"
],
"set": {
"curve": [
"{Right thoracic|Right thoracic and left lumbar|Left lumbar} curve, Cobb angle {cobb} degrees from {level} to {level2}, apex at {level3}, with vertebral rotation.",
"Đường cong {ngực phải|ngực phải và thắt lưng trái|thắt lưng trái}, góc Cobb {cobb} độ từ {level} đến {level2}, đỉnh tại {level3}, có xoay đốt sống."
],
"maturity": [
"Iliac apophysis: Risser {grade}. Triradiate cartilage {open|closed}.",
"Mấu chậu: Risser {grade}. Sụn chữ Y {còn mở|đã đóng}."
]
},
"drop": [],
"end": [
[
"Idiopathic scoliosis, Cobb angle {cobb} degrees, Risser {grade}. {Under 25 degrees: radiograph in 4 to 6 months|25 to 40 degrees in a growing child: discuss bracing|Over 45 to 50 degrees: discuss surgery}.",
"Vẹo cột sống vô căn, góc Cobb {cobb} độ, Risser {grade}. {Dưới 25 độ: chụp lại sau 4 đến 6 tháng|25 đến 40 độ ở trẻ còn tăng trưởng: bàn đeo nẹp|Trên 45 đến 50 độ: bàn phẫu thuật}."
]
]
},
{
"id": "atypical",
"exam": "xr-spine",
"name": [
"Atypical curve",
"Đường cong không điển hình"
],
"set": {
"curve": [
"{Left thoracic|Short sharp|Rapidly progressive} curve, Cobb angle {cobb} degrees, apex at {level}.",
"Đường cong {ngực trái|ngắn, gập góc|tiến triển nhanh}, góc Cobb {cobb} độ, đỉnh tại {level}."
],
"vertebrae": [
"{No vertebral anomaly|Widened interpedicular distance at {level2}}.",
"{Không có bất thường đốt sống|Khoảng cách giữa hai cuống rộng tại {level2}}."
]
},
"drop": [],
"end": [
[
"Atypical scoliosis{|, with widened interpedicular distance}. MRI of the whole spine to look for a syrinx, Chiari malformation or tumour.",
"Vẹo cột sống không điển hình{|, kèm rộng khoảng cách giữa hai cuống}. Đề nghị cộng hưởng từ toàn bộ cột sống tìm rỗng tủy, dị dạng Chiari hoặc u."
]
]
},
{
"id": "congenital",
"exam": "xr-spine",
"name": [
"Congenital scoliosis",
"Vẹo cột sống bẩm sinh"
],
"set": {
"vertebrae": [
"{Hemivertebra|Butterfly vertebra|Unsegmented bar} at {level}{; rib anomalies on the same side|; ribs normal}.",
"{Nửa đốt sống|Đốt sống hình cánh bướm|Thanh không phân đốt} tại {level}{; bất thường xương sườn cùng bên|; xương sườn bình thường}."
],
"curve": [
"Curve of {cobb} degrees centred on the anomaly.",
"Đường cong {cobb} độ quanh vị trí bất thường."
]
},
"drop": [],
"end": [
[
"Congenital scoliosis from a vertebral segmentation anomaly at {level}. MRI of the spine, kidney ultrasound and echocardiography advised.",
"Vẹo cột sống bẩm sinh do bất thường phân đốt tại {level}. Đề nghị cộng hưởng từ cột sống, siêu âm thận và siêu âm tim."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Shoulder or waist asymmetry, a rib hump on forward bending, or follow-up of a known curve.",
"Hai vai hoặc eo không cân, gồ sườn khi cúi, hoặc theo dõi đường cong đã biết."
]
},
{
"kind": "cut",
"text": [
"Scoliosis is a lateral curve over 10 degrees with vertebral rotation.",
"Vẹo cột sống là đường cong sang bên trên 10 độ kèm xoay đốt sống."
],
"ref": "11456428",
"quote": "It is defined as a lateral curvature of the spine greater than 10 degrees accompanied by vertebral rotation."
},
{
"kind": "trap",
"text": [
"Severe pain, a left thoracic curve or abnormal neurology point to a secondary cause.",
"Đau nhiều, đường cong ngực trái hoặc khám thần kinh bất thường gợi ý nguyên nhân thứ phát."
],
"ref": "11456428",
"quote": "Severe pain, a left thoracic curve or an abnormal neurologic examination are red flags that point to a secondary cause for spinal deformity."
},
{
"kind": "epi",
"text": [
"Bracing succeeded in 72% against 48% with observation.",
"Đeo nẹp thành công 72% so với 48% khi chỉ theo dõi."
],
"ref": "24047455",
"quote": "the rate of treatment success was 72% after bracing, as compared with 48% after observation"
},
{
"kind": "cut",
"text": [
"Treatment failure was progression to 50 degrees or more.",
"Thất bại điều trị là đường cong tiến triển tới 50 độ hoặc hơn."
],
"ref": "24047455",
"quote": "The primary outcomes were curve progression to 50 degrees or more (treatment failure) and skeletal maturity without this degree of curve progression (treatment success)."
},
{
"kind": "next",
"text": [
"The microdose protocol gives 45 times less radiation than conventional radiography.",
"Quy trình liều rất thấp cho liều xạ thấp hơn 45 lần so với X quang thường quy."
],
"ref": "29399226",
"quote": "The radiation of the microdose protocol is 45 times less than that of the conventional radiography."
},
{
"kind": "next",
"text": [
"Routine MRI seems warranted under 10 years, in boys, or with a left thoracic or right lumbar curve.",
"Nên chụp cộng hưởng từ thường quy khi dưới 10 tuổi, ở bé trai, hoặc đường cong ngực trái hay thắt lưng phải."
],
"ref": "27121616",
"quote": "Thus a routine MRI evaluation appears warranted for those \"presumed idiopathic\" scoliosis patients if aged less than 10 years, being male or having left thoracic or right lumbar curve."
},
{
"kind": "epi",
"text": [
"Intramedullary abnormalities caused about 9.5% of adolescent scoliosis.",
"Bất thường trong tủy gây khoảng 9,5% vẹo cột sống tuổi thiếu niên."
],
"ref": "32209088",
"quote": "In adolescent scoliosis patients, the incidence of scoliosis caused by intramedullary abnormalities was approximately 9.5%."
},
{
"kind": "ddx",
"text": [
"Postural curve from leg length difference (pelvis tilted), muscle spasm from a painful lesion such as osteoid osteoma, neuromuscular scoliosis (long C-shaped curve), syndromic causes.",
"Đường cong tư thế do chênh lệch chiều dài chân (khung chậu nghiêng), co cơ do tổn thương gây đau như u xương dạng xương, vẹo cột sống thần kinh cơ (đường cong dài hình chữ C), nguyên nhân hội chứng."
]
}
],
"see": []
},
{
"id": "bone-age",
"region": "msk",
"urgent": 1,
"name": [
"Bone age",
"Tuổi xương"
],
"also": "tuổi xương; Greulich Pyle; tuổi xương chậm; tuổi xương nhanh; chậm tăng trưởng; dậy thì sớm; BoneXpert",
"fig": "bone age Greulich Pyle",
"variants": [
{
"id": "normal",
"exam": "xr-hand",
"name": [
"Bone age normal for age",
"Tuổi xương phù hợp tuổi"
],
"set": {
"compare": [
"Bone age within 2 standard deviations of chronological age (difference {d} months).",
"Tuổi xương nằm trong 2 độ lệch chuẩn so với tuổi thực (chênh {d} tháng)."
]
},
"drop": [],
"end": [
[
"Bone age in keeping with chronological age.",
"Tuổi xương phù hợp tuổi thực."
]
]
},
{
"id": "delayed",
"exam": "xr-hand",
"name": [
"Delayed bone age",
"Tuổi xương chậm"
],
"set": {
"compare": [
"Bone age {d} months behind chronological age, more than 2 standard deviations.",
"Tuổi xương chậm hơn tuổi thực {d} tháng, quá 2 độ lệch chuẩn."
]
},
"drop": [],
"end": [
[
"Delayed bone age. Interpret with growth and endocrine findings (constitutional delay, hypothyroidism, growth hormone deficiency, chronic illness).",
"Tuổi xương chậm. Đánh giá cùng tăng trưởng và nội tiết (chậm phát triển thể tạng, suy giáp, thiếu hormone tăng trưởng, bệnh mạn tính)."
]
]
},
{
"id": "advanced",
"exam": "xr-hand",
"name": [
"Advanced bone age",
"Tuổi xương nhanh"
],
"set": {
"compare": [
"Bone age {d} months ahead of chronological age, more than 2 standard deviations.",
"Tuổi xương nhanh hơn tuổi thực {d} tháng, quá 2 độ lệch chuẩn."
]
},
"drop": [],
"end": [
[
"Advanced bone age. Interpret with puberty status (precocious puberty, adrenal causes, obesity).",
"Tuổi xương nhanh. Đánh giá cùng tình trạng dậy thì (dậy thì sớm, nguyên nhân thượng thận, béo phì)."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Short or tall stature, early or late puberty, or monitoring of hormone treatment.",
"Thấp hoặc cao bất thường, dậy thì sớm hoặc muộn, hoặc theo dõi điều trị hormone."
]
},
{
"kind": "trap",
"text": [
"Greulich and Pyle and Tanner-Whitehouse readings vary within and between observers.",
"Đọc theo Greulich và Pyle hay Tanner-Whitehouse có sai khác giữa các lần và giữa người đọc."
],
"ref": "36123410",
"quote": "Traditional methods of bone age assessment, namely Greulich and Pyle (GP) and Tanner-Whitehouse (TW), have intra- and interobserver variations."
},
{
"kind": "cut",
"text": [
"Manual readers differed by a standard deviation of about 0.5 years.",
"Người đọc thủ công chênh nhau khoảng 0,5 năm (độ lệch chuẩn)."
],
"ref": "36123410",
"quote": "The standard deviations (SDs) of rating among the four manual raters were 0.52 years, 0.52 years and 0.47 years for GP, TW2 and TW3 methods, respectively."
},
{
"kind": "next",
"text": [
"A deep-learning model estimated bone age as accurately as an expert radiologist.",
"Mô hình học sâu ước tính tuổi xương chính xác tương đương bác sĩ điện quang giàu kinh nghiệm."
],
"ref": "29095675",
"quote": "A deep-learning convolutional neural network model can estimate skeletal maturity with accuracy similar to that of an expert radiologist and to that of existing automated models."
},
{
"kind": "trap",
"text": [
"Automated methods may underestimate very delayed or advanced bone age.",
"Phương pháp tự động có thể ước tính thấp tuổi xương chậm hoặc nhanh rõ."
],
"ref": "25787071",
"quote": "Possible underestimation of retarded or accelerated bone age should be taken into account."
},
{
"kind": "cut",
"text": [
"Manual and BoneXpert bone age agreed closely (ICC 0.982).",
"Tuổi xương thủ công và BoneXpert rất tương đồng (ICC 0,982)."
],
"ref": "40356794",
"quote": "The ICC between Manual BA and BoneXpert BA was 0.982."
},
{
"kind": "ddx",
"text": [
"Skeletal dysplasia or rickets can make the atlas unreliable; check the bones for other findings.",
"Loạn sản xương hoặc còi xương có thể làm atlas kém tin cậy; cần xem xương có bất thường khác không."
]
}
],
"see": []
},
{
"id": "precocious-puberty",
"region": "genital",
"urgent": 1,
"name": [
"Pelvic ultrasound in early puberty",
"Siêu âm tiểu khung trong dậy thì sớm"
],
"also": "dậy thì sớm trung ương; phát triển tuyến vú sớm đơn độc; thể tích buồng trứng; chiều dài tử cung; đường nội mạc",
"fig": "central precocious puberty pelvic ultrasound",
"variants": [
{
"id": "prepubertal",
"exam": "us-pelvis",
"name": [
"Prepubertal appearance",
"Hình ảnh trước dậy thì"
],
"set": {
"uterus": [
"Uterus tubular, length {ul} mm, fundus not larger than the cervix, no endometrial echo.",
"Tử cung hình ống, dài {ul} mm, đáy không lớn hơn cổ, không thấy đường nội mạc."
],
"right": [
"Right ovary {ov} ml, a few small follicles.",
"Buồng trứng phải {ov} ml, vài nang noãn nhỏ."
],
"left": [
"Left ovary {ov2} ml, a few small follicles.",
"Buồng trứng trái {ov2} ml, vài nang noãn nhỏ."
]
},
"drop": [],
"end": [
[
"Prepubertal uterus and ovaries. This does not rule out early central puberty.",
"Tử cung và buồng trứng trước dậy thì. Không loại trừ dậy thì sớm trung ương."
]
]
},
{
"id": "pubertal",
"exam": "us-pelvis",
"name": [
"Pubertal appearance",
"Hình ảnh dậy thì"
],
"set": {
"uterus": [
"Uterus pear-shaped, length {ul} mm, fundus larger than the cervix, {endometrial echo visible|no endometrial echo}.",
"Tử cung hình quả lê, dài {ul} mm, đáy lớn hơn cổ, {thấy đường nội mạc|không thấy đường nội mạc}."
],
"right": [
"Right ovary {ov} ml with {n} follicles up to {d} mm.",
"Buồng trứng phải {ov} ml có {n} nang noãn tới {d} mm."
],
"left": [
"Left ovary {ov2} ml.",
"Buồng trứng trái {ov2} ml."
]
},
"drop": [],
"end": [
[
"Pubertal uterus and ovaries, in keeping with central precocious puberty in this setting.",
"Tử cung và buồng trứng ở giai đoạn dậy thì, trong bối cảnh này phù hợp dậy thì sớm trung ương."
]
]
},
{
"id": "ovarian-cyst",
"exam": "us-pelvis",
"name": [
"Ovarian cyst with early bleeding",
"Nang buồng trứng kèm ra máu sớm"
],
"set": {
"right": [
"{Right|Left} ovary: follicular cyst {size} mm.",
"Buồng trứng {phải|trái}: nang noãn {size} mm."
],
"uterus": [
"Uterus {pubertal in shape with endometrial echo|prepubertal}.",
"Tử cung {hình dạng dậy thì, có đường nội mạc|trước dậy thì}."
]
},
"drop": [],
"end": [
[
"Autonomous follicular cyst, a cause of peripheral precocious puberty. Hormone tests; McCune-Albright syndrome if recurrent.",
"Nang noãn tự chủ, nguyên nhân dậy thì sớm ngoại biên. Đề nghị xét nghiệm hormone; nghĩ hội chứng McCune-Albright nếu tái diễn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A girl under 8 with breast development or vaginal bleeding.",
"Bé gái dưới 8 tuổi phát triển tuyến vú hoặc ra máu âm đạo."
]
},
{
"kind": "cut",
"text": [
"Best cut-offs were uterine length 4.0 cm, uterine volume 3.0 cm3 and ovarian volume 1.0 cm3.",
"Ngưỡng tốt nhất là chiều dài tử cung 4,0 cm, thể tích tử cung 3,0 cm3 và thể tích buồng trứng 1,0 cm3."
],
"ref": "12418765",
"quote": "The best cutoff points were uterine length of 4.0 cm, uterine area of 4.5 cm2, uterine volume of 3.0 cm3, and ovarian volume of 1.0 cm3."
},
{
"kind": "cut",
"text": [
"Six or more follicles up to 10 mm may suggest central puberty under 8 years.",
"Từ sáu nang noãn đến 10 mm trở lên có thể gợi ý dậy thì trung ương ở trẻ dưới 8 tuổi."
],
"ref": "12418765",
"quote": "the presence of 6 or more follicles up to 10 mm in diameter may suggest central precocious puberty in girls younger than 8 years"
},
{
"kind": "ddx",
"text": [
"Uterine length best separated central puberty from premature thelarche.",
"Chiều dài tử cung phân biệt tốt nhất dậy thì trung ương với phát triển tuyến vú sớm đơn độc."
],
"ref": "18951545",
"quote": "Uterine length was the best parameter for distinguishing between patients with central precocious puberty and patients with premature thelarche"
},
{
"kind": "cut",
"text": [
"A midline endometrial echo and uterine length above the 97th centile best showed true puberty.",
"Đường nội mạc giữa và chiều dài tử cung trên bách phân vị 97 cho thấy dậy thì thật rõ nhất."
],
"ref": "7633151",
"quote": "The ultrasound findings that best discriminated early or precocious puberty from other forms of sexual precocity were the presence of a midline endometrial echo, and a uterine length above the 97th centile for age."
},
{
"kind": "trap",
"text": [
"A normal pelvic ultrasound did not rule out precocious puberty.",
"Siêu âm tiểu khung bình thường không loại trừ dậy thì sớm."
],
"ref": "7633151",
"quote": "An entirely normal pelvic ultrasound at presentation did not rule out the possibility of precocious puberty."
},
{
"kind": "trap",
"text": [
"Pelvic ultrasound adds no useful information in girls aged 8 to 10.",
"Siêu âm tiểu khung không cho thêm thông tin hữu ích ở bé gái 8 đến 10 tuổi."
],
"ref": "23124596",
"quote": "It provides no valuable information for this diagnosis in girls of 8-10 years of age."
},
{
"kind": "next",
"text": [
"Correlate with LH after stimulation and bone age; brain MRI when central puberty is confirmed, above all in young girls and boys.",
"Đối chiếu LH sau kích thích và tuổi xương; chụp cộng hưởng từ não khi xác định dậy thì trung ương, nhất là bé gái nhỏ tuổi và bé trai."
]
}
],
"see": []
},
{
"id": "orbital-cellulitis",
"region": "head",
"urgent": 3,
"name": [
"Periorbital and orbital cellulitis",
"Viêm mô tế bào quanh hốc mắt và hốc mắt"
],
"also": "viêm mô tế bào hốc mắt; viêm mô tế bào trước vách; áp xe dưới màng xương; viêm xoang sàng; lồi mắt",
"fig": "orbital cellulitis subperiosteal abscess CT children",
"variants": [
{
"id": "preseptal",
"exam": "ct-brain",
"name": [
"Preseptal cellulitis",
"Viêm mô tế bào trước vách"
],
"set": {
"technique": [
"CT of the orbits and sinuses after contrast, low-dose protocol.",
"CLVT hốc mắt và xoang sau tiêm thuốc, quy trình liều thấp."
],
"parenchyma": [
"{Right|Left} eyelid and periorbital soft tissue swelling in front of the orbital septum; orbital fat, muscles and globe normal. {Ethmoid sinusitis|Sinuses clear}.",
"Sưng nề mi và mô mềm quanh hốc mắt {phải|trái} phía trước vách hốc mắt; mỡ hốc mắt, cơ vận nhãn và nhãn cầu bình thường. {Viêm xoang sàng|Các xoang thông thoáng}."
]
},
"drop": [],
"end": [
[
"Preseptal cellulitis, no orbital involvement.",
"Viêm mô tế bào trước vách, chưa tổn thương hốc mắt."
]
]
},
{
"id": "spa",
"exam": "ct-brain",
"name": [
"Subperiosteal abscess",
"Áp xe dưới màng xương"
],
"set": {
"technique": [
"CT of the orbits and sinuses after contrast.",
"CLVT hốc mắt và xoang sau tiêm thuốc."
],
"parenchyma": [
"Rim-enhancing lentiform collection {size} × {size2} mm along the {medial|superior} wall of the {right|left} orbit, next to opacified ethmoid cells; medial rectus displaced; proptosis {d} mm. Brain parenchyma otherwise normal.",
"Ổ tụ dịch hình thấu kính ngấm thuốc viền {size} × {size2} mm dọc thành {trong|trên} hốc mắt {phải|trái}, cạnh các tế bào sàng mờ; cơ thẳng trong bị đẩy; lồi mắt {d} mm. Phần còn lại của nhu mô não bình thường."
],
"bone": [
"{Collection reaches the orbital apex|Orbital apex spared}. Cavernous sinus {normal|asymmetric}.",
"{Ổ tụ dịch tới đỉnh hốc mắt|Đỉnh hốc mắt không tổn thương}. Xoang hang {bình thường|không cân xứng}."
]
},
"drop": [],
"end": [
[
"Subperiosteal orbital abscess {size} mm from ethmoid sinusitis{, reaching the apex|, apex spared}. Ophthalmology and ENT review; surgery is more likely with large abscesses.",
"Áp xe dưới màng xương hốc mắt {size} mm do viêm xoang sàng{, tới đỉnh hốc mắt|, đỉnh hốc mắt không tổn thương}. Hội chẩn mắt và tai mũi họng; khả năng phải mổ cao hơn với áp xe lớn."
]
]
},
{
"id": "orbital",
"exam": "ct-brain",
"name": [
"Orbital cellulitis without abscess",
"Viêm mô tế bào hốc mắt chưa có áp xe"
],
"set": {
"parenchyma": [
"Stranding of the {right|left} intraconal and extraconal fat, thickened medial rectus, no drainable collection; proptosis {d} mm. Brain parenchyma otherwise normal.",
"Thâm nhiễm mỡ trong và ngoài chóp cơ hốc mắt {phải|trái}, cơ thẳng trong dày, không có ổ tụ dịch dẫn lưu được; lồi mắt {d} mm. Phần còn lại của nhu mô não bình thường."
]
},
"drop": [],
"end": [
[
"Orbital cellulitis without abscess. Intravenous antibiotics; repeat imaging if vision worsens or no improvement in 48 hours.",
"Viêm mô tế bào hốc mắt chưa có áp xe. Kháng sinh tĩnh mạch; chụp lại nếu thị lực giảm hoặc không cải thiện sau 48 giờ."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Swollen red eyelid with fever; pain on eye movement, proptosis, double vision or reduced vision point to orbital involvement.",
"Mi mắt sưng đỏ kèm sốt; đau khi liếc, lồi mắt, nhìn đôi hoặc giảm thị lực gợi ý tổn thương hốc mắt."
]
},
{
"kind": "cut",
"text": [
"Diplopia, ophthalmoplegia and proptosis occurred only in orbital cellulitis.",
"Nhìn đôi, liệt vận nhãn và lồi mắt chỉ gặp trong viêm mô tế bào hốc mắt."
],
"ref": "34636796",
"quote": "Diplopia, ophthalmoplegia and proptosis were only present in orbital cellulitis (P < 0.001)."
},
{
"kind": "epi",
"text": [
"Abscesses were found in 70.6%, mostly medial subperiosteal.",
"Áp xe gặp ở 70,6%, phần lớn dưới màng xương thành trong."
],
"ref": "34636796",
"quote": "Abscesses were revealed in 70.6% of cases, especially medial subperiosteal abscesses (58.8%)."
},
{
"kind": "cut",
"text": [
"Large abscesses were 13 times more likely to need surgery.",
"Áp xe lớn có khả năng cần mổ cao gấp 13 lần."
],
"ref": "33813099",
"quote": "Those with large abscesses at our volume threshold were 13 times more likely to require surgery than those with small abscesses"
},
{
"kind": "trap",
"text": [
"Abscesses needing surgery lay closer to the orbital apex.",
"Áp xe cần mổ nằm gần đỉnh hốc mắt hơn."
],
"ref": "33813099",
"quote": "Patients that required surgery had an abscess closer to the orbital apex with the majority, 25 (61.0%), being the most proximal to the apex, p = .004."
},
{
"kind": "next",
"text": [
"Most small subperiosteal abscesses in younger children respond to medical treatment.",
"Phần lớn áp xe dưới màng xương nhỏ ở trẻ nhỏ đáp ứng điều trị nội khoa."
],
"ref": "19467413",
"quote": "The majority of small SPAs as diagnosed on CT scans in younger children can be successfully treated medically."
},
{
"kind": "cut",
"text": [
"All abscesses over 500 mm3 or 5% of orbital volume were operated on.",
"Mọi áp xe trên 500 mm3 hoặc 5% thể tích hốc mắt đều được mổ."
],
"ref": "25529362",
"quote": "All patients with an abscess volume >500mm(3) or >5% of orbital volume were operated on"
},
{
"kind": "ddx",
"text": [
"Allergic or insect-bite swelling (no fever, no sinusitis), dacryocystitis, orbital tumour such as rhabdomyosarcoma or metastatic neuroblastoma, idiopathic orbital inflammation.",
"Sưng do dị ứng hoặc côn trùng đốt (không sốt, không viêm xoang), viêm túi lệ, u hốc mắt như sarcoma cơ vân hoặc di căn u nguyên bào thần kinh, viêm hốc mắt vô căn."
]
}
],
"see": []
},
{
"id": "deep-neck-infection",
"region": "neck",
"urgent": 3,
"name": [
"Retropharyngeal and deep neck infection",
"Nhiễm trùng thành sau họng và khoang cổ sâu"
],
"also": "áp xe thành sau họng; viêm hạch sau họng; áp xe quanh amidan; nhiễm trùng khoang cổ sâu; dày mô mềm trước cột sống",
"fig": "retropharyngeal abscess children CT",
"variants": [
{
"id": "xr",
"exam": "xr-neck",
"name": [
"Lateral neck radiograph",
"X quang cổ nghiêng"
],
"set": {
"prevertebral": [
"Prevertebral soft tissue {widened to {d} mm at C2|widened, more than the width of the C2 vertebral body|normal for age}{|; neck held in flexion, repeat in extension}.",
"Mô mềm trước cột sống {dày {d} mm ngang C2|dày, hơn chiều rộng thân đốt C2|bình thường theo tuổi}{|; cổ ở tư thế gập, cần chụp lại tư thế ngửa}."
]
},
"drop": [],
"end": [
[
"Widened prevertebral soft tissue, suspicious of a retropharyngeal infection. Contrast CT of the neck if the airway allows.",
"Dày mô mềm trước cột sống, nghi nhiễm trùng thành sau họng. Chụp CLVT cổ có thuốc nếu đường thở cho phép."
]
]
},
{
"id": "lymphadenitis",
"exam": "ct-neck",
"name": [
"Suppurative retropharyngeal node",
"Hạch sau họng hóa mủ"
],
"set": {
"spaces": [
"Low-attenuation focus {size} mm in a {right|left} lateral retropharyngeal node, volume about {vol} ml, {thin|thick} enhancing rim; retropharyngeal oedema without a collection across the midline.",
"Ổ giảm tỷ trọng {size} mm trong hạch sau họng bên {phải|trái}, thể tích khoảng {vol} ml, viền ngấm thuốc {mỏng|dày}; phù nề thành sau họng, không có ổ tụ dịch vượt đường giữa."
],
"airway": [
"Airway {patent|narrowed}.",
"Đường thở {thông|hẹp}."
]
},
"drop": [],
"end": [
[
"Suppurative retropharyngeal lymphadenitis, small. Often treated with antibiotics alone; follow clinically.",
"Viêm hạch sau họng hóa mủ, kích thước nhỏ. Thường điều trị kháng sinh đơn thuần; theo dõi lâm sàng."
]
]
},
{
"id": "abscess",
"exam": "ct-neck",
"name": [
"Retropharyngeal abscess",
"Áp xe thành sau họng"
],
"set": {
"spaces": [
"Rim-enhancing collection {size} × {size2} mm in the retropharyngeal space{|, extending into the mediastinum}; mass effect on the airway.",
"Ổ tụ dịch ngấm thuốc viền {size} × {size2} mm ở khoang sau họng{|, lan xuống trung thất}; chèn ép đường thở."
],
"vessels": [
"Internal jugular vein {patent|thrombosed}; carotid artery {normal|narrowed}.",
"Tĩnh mạch cảnh trong {thông|có huyết khối}; động mạch cảnh {bình thường|hẹp}."
]
},
"drop": [],
"end": [
[
"Retropharyngeal abscess {size} mm{| with mediastinal extension}. ENT review for drainage; airway at risk.",
"Áp xe thành sau họng {size} mm{|, lan xuống trung thất}. Hội chẩn tai mũi họng để dẫn lưu; nguy cơ tắc đường thở."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child under 5 with fever, neck pain or stiffness, refusal to move the neck, drooling or noisy breathing.",
"Trẻ dưới 5 tuổi sốt, đau hoặc cứng cổ, không chịu xoay cổ, chảy nước bọt hoặc thở rít."
]
},
{
"kind": "epi",
"text": [
"Retropharyngeal abscess is uncommon but potentially lethal, above all under age 5.",
"Áp xe thành sau họng ít gặp nhưng có thể gây tử vong, nhất là ở trẻ dưới 5 tuổi."
],
"ref": "9231089",
"quote": "Retropharyngeal abscesses are uncommon but potentially lethal infections, especially in the paediatric population under the age of five years."
},
{
"kind": "next",
"text": [
"A widened prevertebral space on the lateral neck film was the key diagnostic tool.",
"Mô mềm trước cột sống dày trên phim cổ nghiêng là công cụ chẩn đoán quan trọng nhất."
],
"ref": "9231089",
"quote": "A lateral neck film showing widening of the prevertebral space was the most important diagnostic tool"
},
{
"kind": "trap",
"text": [
"Overall CT accuracy for deep neck infection was 63%.",
"Độ chính xác chung của CLVT trong nhiễm trùng cổ sâu là 63%."
],
"ref": "12761699",
"quote": "The overall accuracy of CT in DNI was 63%."
},
{
"kind": "trap",
"text": [
"Rim enhancement and abscess size did not correlate with surgical drainage.",
"Viền ngấm thuốc và kích thước áp xe không tương quan với việc phải dẫn lưu."
],
"ref": "18082900",
"quote": "We found no significant correlation between prevertebral soft tissue thickness, abscess dimensions or enhancement on CT scan, and surgical drainage."
},
{
"kind": "cut",
"text": [
"Low-attenuation foci averaged 1.2 cm3 in children treated medically and 4.4 cm3 where pus was found.",
"Ổ giảm tỷ trọng trung bình 1,2 cm3 ở trẻ điều trị nội và 4,4 cm3 khi có mủ."
],
"ref": "17275536",
"quote": "Average volume of the low-attenuation focus in the medical treatment group was 1.2 cm3."
},
{
"kind": "next",
"text": [
"CT can find children likely to do well with antibiotics alone.",
"CLVT giúp tìm trẻ có khả năng đáp ứng với kháng sinh đơn thuần."
],
"ref": "17275536",
"quote": "CT can identify patients with retropharyngeal infections who have a high likelihood of being successfully treated with antibiotics alone."
},
{
"kind": "ddx",
"text": [
"Retropharyngeal oedema without a collection (Kawasaki disease, early infection), lymphatic malformation, prevertebral haematoma after trauma, apparent widening from neck flexion or expiration on the radiograph.",
"Phù nề thành sau họng không có ổ tụ (bệnh Kawasaki, nhiễm trùng sớm), dị dạng bạch huyết, tụ máu trước cột sống sau chấn thương, dày giả do gập cổ hoặc thở ra khi chụp."
]
}
],
"see": []
},
{
"id": "iga-vasculitis",
"region": "gi",
"urgent": 2,
"name": [
"IgA vasculitis (Henoch-Schönlein purpura): bowel",
"Viêm mạch IgA (Henoch-Schönlein): ruột"
],
"also": "viêm mạch IgA; ban xuất huyết Henoch-Schönlein; HSP; dày thành ruột; lồng ruột hồi hồi tràng; tụ máu thành ruột",
"fig": "Henoch-Schonlein purpura bowel ultrasound",
"variants": [
{
"id": "bowel",
"exam": "us-bowel",
"name": [
"Bowel wall thickening",
"Dày thành ruột"
],
"set": {
"small": [
"{Jejunal|Ileal|Duodenal} wall thickened to {thick} mm over {len} mm, {hypoechoic|with an echogenic submucosa}, {increased|reduced} flow; {reduced|normal} peristalsis.",
"Thành {hỗng tràng|hồi tràng|tá tràng} dày {thick} mm trên đoạn dài {len} mm, {giảm âm|lớp dưới niêm mạc tăng âm}, tưới máu {tăng|giảm}; nhu động {giảm|bình thường}."
],
"fluid": [
"{Small amount of free fluid|No free fluid}.",
"{Ít dịch tự do|Không có dịch tự do}."
]
},
"drop": [],
"end": [
[
"Segmental small-bowel wall thickening, in keeping with IgA vasculitis in a child with purpura.",
"Dày thành ruột non từng đoạn, phù hợp viêm mạch IgA ở trẻ có ban xuất huyết."
]
]
},
{
"id": "intussusception",
"exam": "us-bowel",
"name": [
"Ileo-ileal intussusception",
"Lồng ruột hồi hồi tràng"
],
"set": {
"small": [
"Small-bowel intussusception {d} mm in the {mid abdomen|left abdomen}, length {len} mm, with a thickened haematoma-like lead point; {flow preserved|reduced flow}.",
"Lồng ruột non {d} mm ở {giữa bụng|bụng trái}, dài {len} mm, điểm khởi phát là đoạn thành dày giống tụ máu; {còn tưới máu|tưới máu giảm}."
],
"colon": [
"Colon normal; no ileocolic intussusception.",
"Đại tràng bình thường; không có lồng hồi đại tràng."
]
},
"drop": [],
"end": [
[
"Ileo-ileal intussusception from bowel wall haematoma in IgA vasculitis. Not suited to enema reduction; surgical review.",
"Lồng hồi hồi tràng do tụ máu thành ruột trong viêm mạch IgA. Không phù hợp tháo lồng bằng thụt; hội chẩn ngoại khoa."
]
]
},
{
"id": "scrotum",
"exam": "us-scrotum",
"name": [
"Scrotal involvement",
"Tổn thương bìu"
],
"set": {
"epididymis": [
"{side} epididymis and scrotal wall thickened, increased flow.",
"Mào tinh và thành bìu {side} dày, tăng tưới máu."
],
"testis": [
"Both testes normal with symmetric flow.",
"Hai tinh hoàn bình thường, tưới máu cân xứng."
]
},
"drop": [],
"end": [
[
"Scrotal swelling from IgA vasculitis; testicular flow normal, no torsion.",
"Sưng bìu do viêm mạch IgA; tưới máu tinh hoàn bình thường, không xoắn."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Palpable purpura on the legs and buttocks, joint pain, colicky abdominal pain or blood in the stool.",
"Ban xuất huyết sờ thấy ở chân và mông, đau khớp, đau bụng từng cơn hoặc đi ngoài ra máu."
]
},
{
"kind": "cut",
"text": [
"Ultrasound showed bowel wall thickening of 0.4 to 1.1 cm in all patients.",
"Siêu âm thấy dày thành ruột 0,4 đến 1,1 cm ở mọi bệnh nhân."
],
"ref": "8013195",
"quote": "Ultrasound detected thickened bowel wall in all 15 patients (0.4-1.1 cm), free peritoneal fluid in 10, ileus of affected loops in five, and bowel dilatation in eight."
},
{
"kind": "next",
"text": [
"Ultrasound is the imaging modality of choice for bowel involvement.",
"Siêu âm là phương tiện hình ảnh được chọn khi tổn thương ruột."
],
"ref": "8013195",
"quote": "We conclude that ultrasound is the imaging modality of choice in evaluating the bowel manifestations of Henoch-Schonlein purpura."
},
{
"kind": "trap",
"text": [
"Plain radiographs are not recommended unless perforation is suspected.",
"Không khuyến cáo chụp X quang bụng trừ khi nghi thủng."
],
"ref": "8013195",
"quote": "Routine abdominal radiographs are not recommended, unless perforation is clinically suspected."
},
{
"kind": "cut",
"text": [
"Ultrasound found every surgical complication: ileo-ileal intussusception and perforation.",
"Siêu âm phát hiện mọi biến chứng ngoại khoa: lồng hồi hồi tràng và thủng."
],
"ref": "1594303",
"quote": "It always detected surgical complication: ileo-ileal intussusception (3 cases), perforation (1 case)."
},
{
"kind": "epi",
"text": [
"Gastrointestinal involvement occurred in 53.1%, and renal involvement in 21.5%.",
"Tổn thương tiêu hóa gặp ở 53,1%, tổn thương thận ở 21,5%."
],
"ref": "40310537",
"quote": "GIS involvement was observed in 422 (53.1%) patients, of whom 333 (78.9%) had mild GIS involvement and 89 (21.1%) had severe GIS involvement."
},
{
"kind": "trap",
"text": [
"Intussusception and serious bowel involvement were linked with severe renal disease.",
"Lồng ruột và tổn thương ruột nặng liên quan với tổn thương thận nặng."
],
"ref": "30734116",
"quote": "Intussusception, relapse, and serious GIS involvement requiring hospitalization and steroid treatment were highly associated with severe renal involvement."
},
{
"kind": "ddx",
"text": [
"Infectious enteritis, Crohn disease (terminal ileum, chronic), ileocolic intussusception from other causes, haemolytic uraemic syndrome (colitis), testicular torsion when the scrotum is swollen.",
"Viêm ruột nhiễm trùng, bệnh Crohn (hồi tràng tận, mạn tính), lồng hồi đại tràng do nguyên nhân khác, hội chứng tan máu tăng urê (viêm đại tràng), xoắn tinh hoàn khi bìu sưng."
]
}
],
"see": []
},
{
"id": "cystic-kidney",
"region": "urinary",
"urgent": 1,
"name": [
"Cystic kidney disease",
"Bệnh thận đa nang và bệnh thận dạng nang"
],
"also": "bệnh thận đa nang lặn ARPKD; bệnh thận đa nang trội ADPKD; HNF1B; thận to tăng âm; xơ gan bẩm sinh; nang thận ở trẻ em",
"fig": "autosomal recessive polycystic kidney disease ultrasound",
"variants": [
{
"id": "arpkd",
"exam": "us-urinary",
"name": [
"Autosomal recessive polycystic kidney disease",
"Bệnh thận đa nang di truyền lặn"
],
"set": {
"right": [
"Right kidney enlarged, length {len} mm ({z} SD above the mean for age), diffusely echogenic with loss of corticomedullary differentiation, {tiny cysts and dilated tubules|a few cysts up to {size} mm}.",
"Thận phải to, dài {len} mm ({z} độ lệch chuẩn trên trung bình theo tuổi), tăng âm lan tỏa, mất phân biệt vỏ tủy, {nang rất nhỏ và ống thận giãn|vài nang tới {size} mm}."
],
"left": [
"Left kidney enlarged, length {len2} mm, same appearance.",
"Thận trái to, dài {len2} mm, hình ảnh tương tự."
],
"other": [
"Liver {echogenic with dilated bile ducts (hepatic fibrosis)|normal}; spleen {enlarged|normal}. Adrenal glands unremarkable.",
"Gan {tăng âm, giãn đường mật (xơ gan bẩm sinh)|bình thường}; lách {to|bình thường}. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"Bilateral enlarged echogenic kidneys, in keeping with autosomal recessive polycystic kidney disease{|, with signs of hepatic fibrosis}. Screen for portal hypertension.",
"Hai thận to tăng âm, phù hợp bệnh thận đa nang di truyền lặn{|, có dấu hiệu xơ gan}. Tầm soát tăng áp lực tĩnh mạch cửa."
]
]
},
{
"id": "adpkd",
"exam": "us-urinary",
"name": [
"Autosomal dominant polycystic kidney disease",
"Bệnh thận đa nang di truyền trội"
],
"set": {
"right": [
"Right kidney length {len} mm with {n} cysts up to {size} mm.",
"Thận phải dài {len} mm có {n} nang tới {size} mm."
],
"left": [
"Left kidney length {len2} mm with {n2} cysts up to {size2} mm.",
"Thận trái dài {len2} mm có {n2} nang tới {size2} mm."
],
"other": [
"{No liver cyst|Liver cysts}. Parenchyma between the cysts normal. Adrenal glands unremarkable.",
"{Không có nang gan|Có nang gan}. Nhu mô giữa các nang bình thường. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"Bilateral renal cysts, in keeping with autosomal dominant polycystic kidney disease given the family history. Blood pressure check.",
"Nang thận hai bên, phù hợp bệnh thận đa nang di truyền trội theo tiền sử gia đình. Kiểm tra huyết áp."
]
]
},
{
"id": "hnf1b",
"exam": "us-urinary",
"name": [
"Echogenic kidneys with cysts (HNF1B or other)",
"Thận tăng âm kèm nang (HNF1B hoặc khác)"
],
"set": {
"right": [
"Right kidney {normal size|small}, echogenic, with {n} cortical cysts up to {size} mm.",
"Thận phải {kích thước bình thường|nhỏ}, tăng âm, có {n} nang vỏ thận tới {size} mm."
],
"left": [
"Left kidney similar{|, with a single cyst}.",
"Thận trái tương tự{|, có một nang}."
],
"other": [
"Pancreas {normal|small}. Adrenal glands unremarkable.",
"Tụy {bình thường|nhỏ}. Tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"Echogenic kidneys with cortical cysts. HNF1B nephropathy to be considered; genetic testing and check magnesium and glucose.",
"Thận tăng âm kèm nang vỏ. Cần nghĩ bệnh thận HNF1B; đề nghị xét nghiệm gen và kiểm tra magie, đường máu."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Enlarged echogenic kidneys before birth, a child with a family history of polycystic kidneys, high blood pressure or kidney cysts found by chance.",
"Thận to tăng âm trước sinh, trẻ có tiền sử gia đình bệnh thận đa nang, tăng huyết áp hoặc nang thận phát hiện tình cờ."
]
},
{
"kind": "epi",
"text": [
"In children, more kidney cysts come from genetic diseases than in adults.",
"Ở trẻ em, nang thận do bệnh di truyền chiếm tỉ lệ lớn hơn ở người lớn."
],
"ref": "30599104",
"quote": "In children, as opposed to adults, a larger proportion of kidney cysts are due to genetic diseases (eg, HNF1B nephropathy, various ciliopathies, and tuberous sclerosis complex), and fewer patients have simple cysts or acquired cystic kidney disease."
},
{
"kind": "next",
"text": [
"Ultrasound is the method of choice, with selected indications for MRI and contrast ultrasound.",
"Siêu âm là phương pháp được chọn, cộng hưởng từ và siêu âm cản âm dùng cho chỉ định chọn lọc."
],
"ref": "30599104",
"quote": "US is the method of choice when assessing pediatric kidney cysts, with selected indications for MRI and contrast-enhanced US."
},
{
"kind": "next",
"text": [
"In ARPKD, abdominal ultrasound is needed to screen for portal hypertension.",
"Trong ARPKD, cần siêu âm bụng để tầm soát tăng áp lực tĩnh mạch cửa."
],
"ref": "30599104",
"quote": "In patients with ARPKD or other ciliopathies, abdominal US is needed for diagnosis and screening of portal hypertension."
},
{
"kind": "epi",
"text": [
"ARPKD comes with congenital hepatic fibrosis, which can lead to portal hypertension.",
"ARPKD đi kèm xơ gan bẩm sinh, có thể dẫn đến tăng áp lực tĩnh mạch cửa."
],
"ref": "25113295",
"quote": "Most notably, ARPKD patients have congenital hepatic fibrosis, which can lead to portal hypertension, requiring close follow-up by pediatric gastroenterologists."
},
{
"kind": "epi",
"text": [
"In children with ADPKD, 44% had at least one cyst on ultrasound.",
"Ở trẻ ADPKD, 44% có ít nhất một nang trên siêu âm."
],
"ref": "8011974",
"quote": "In 44% of all children, at least one cyst was found on ultrasound at a mean age of 8.7 yr."
},
{
"kind": "ddx",
"text": [
"A key step with enlarged echogenic kidneys is telling ARPKD from ADPKD.",
"Bước quan trọng khi thận to tăng âm là phân biệt ARPKD với ADPKD."
],
"ref": "21046169",
"quote": "Therefore, a major distinction in the differential diagnosis of enlarge echogenic kidneys is delineating ARPKD from ADPKD."
},
{
"kind": "next",
"text": [
"Ultrasound of parents over 40 often settles the diagnosis.",
"Siêu âm cha mẹ trên 40 tuổi thường giúp xác định chẩn đoán."
],
"ref": "21046169",
"quote": "Differences in ultrasound characteristics, the presence or absence of associated extrarenal abnormalities, and the screening of the parents >40 years of age usually allow the clinician to make an accurate diagnosis."
},
{
"kind": "trap",
"text": [
"Echogenic kidneys are also seen in nephrotic syndrome, acute kidney injury and some normal newborns; a multicystic dysplastic kidney has non-communicating cysts and no normal parenchyma.",
"Thận tăng âm còn gặp trong hội chứng thận hư, tổn thương thận cấp và một số trẻ sơ sinh bình thường; thận đa nang loạn sản có các nang không thông nhau và không còn nhu mô bình thường."
]
}
],
"see": []
},
{
"id": "csvt",
"region": "neuro",
"urgent": 3,
"name": [
"Cerebral sinovenous thrombosis",
"Huyết khối xoang tĩnh mạch não"
],
"also": "huyết khối xoang tĩnh mạch não; huyết khối xoang sigma; nhồi máu tĩnh mạch; viêm xương chũm biến chứng; chụp tĩnh mạch cộng hưởng từ",
"fig": "cerebral sinovenous thrombosis children",
"variants": [
{
"id": "ct",
"exam": "ct-brain",
"name": [
"CT: dense sinus",
"CLVT: xoang tăng tỷ trọng"
],
"set": {
"technique": [
"{Before and after contrast|Without contrast}, paediatric low-dose protocol.",
"Chụp {trước và sau tiêm thuốc cản quang|không tiêm thuốc}, quy trình liều thấp cho trẻ em."
],
"parenchyma": [
"{No parenchymal abnormality|Hypodense area {size} mm in the {right|left} {temporal|parietal} lobe, not in an arterial territory}.",
"{Nhu mô não bình thường|Vùng giảm tỷ trọng {size} mm thùy {thái dương|đỉnh} {phải|trái}, không theo vùng cấp máu động mạch}."
],
"bleed": [
"Hyperdense {superior sagittal|right transverse and sigmoid|left transverse and sigmoid|straight} sinus{; empty delta sign after contrast|, no contrast given}. No intracranial haemorrhage.",
"Xoang {dọc trên|ngang và sigma phải|ngang và sigma trái|thẳng} tăng tỷ trọng{; dấu tam giác rỗng sau tiêm thuốc|, không tiêm thuốc}. Không có xuất huyết nội sọ."
],
"bone": [
"{Opacified mastoid air cells on the same side|Mastoids clear}.",
"{Tế bào chũm cùng bên mờ|Xương chũm thông thoáng}."
]
},
"drop": [],
"end": [
[
"Findings suspicious of sinovenous thrombosis of the {superior sagittal|right transverse and sigmoid|left transverse and sigmoid|straight} sinus. CT or MR venography to confirm.",
"Hình ảnh nghi huyết khối xoang tĩnh mạch {dọc trên|ngang và sigma phải|ngang và sigma trái|thẳng}. Chụp tĩnh mạch CLVT hoặc cộng hưởng từ để xác định."
]
]
},
{
"id": "mrv",
"exam": "mr-brain",
"name": [
"MRI with venography",
"Cộng hưởng từ và chụp tĩnh mạch"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI, susceptibility-weighted imaging and contrast-enhanced MR venography.",
"T1, T2, FLAIR, DWI, chuỗi nhạy từ và chụp tĩnh mạch cộng hưởng từ có tiêm thuốc."
],
"vessels": [
"Filling defect and loss of flow in the {superior sagittal|transverse and sigmoid|straight} sinus{ extending into the internal jugular vein|, jugular vein patent}.",
"Hình khuyết và mất dòng chảy ở xoang {dọc trên|ngang và sigma|thẳng}{, lan vào tĩnh mạch cảnh trong|, tĩnh mạch cảnh thông}."
],
"cortex": [
"{Venous infarct {size} mm with {haemorrhage|no haemorrhage}|No parenchymal injury}.",
"{Nhồi máu tĩnh mạch {size} mm {có chảy máu|không chảy máu}|Không tổn thương nhu mô}."
]
},
"drop": [],
"end": [
[
"Cerebral sinovenous thrombosis of the {superior sagittal|transverse and sigmoid|straight} sinus{, with venous infarction|, no parenchymal injury}.",
"Huyết khối xoang tĩnh mạch {dọc trên|ngang và sigma|thẳng}{, kèm nhồi máu tĩnh mạch|, không tổn thương nhu mô}."
]
]
},
{
"id": "follow-up",
"exam": "mr-brain",
"name": [
"Follow-up after treatment",
"Theo dõi sau điều trị"
],
"set": {
"vessels": [
"The {superior sagittal|transverse and sigmoid|straight} sinus is {fully recanalised|partly recanalised|still occluded} compared with {date}.",
"Xoang {dọc trên|ngang và sigma|thẳng} {đã tái thông hoàn toàn|tái thông một phần|vẫn tắc} so với ngày {date}."
]
},
"drop": [],
"end": [
[
"{Complete|Partial|No} recanalisation of the thrombosed sinus.",
"Xoang huyết khối {tái thông hoàn toàn|tái thông một phần|chưa tái thông}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Headache, vomiting, seizures, reduced consciousness or papilloedema; risk factors are mastoiditis, dehydration, nephrotic syndrome, cancer treatment and the newborn period.",
"Đau đầu, nôn, co giật, giảm ý thức hoặc phù gai thị; yếu tố nguy cơ là viêm xương chũm, mất nước, hội chứng thận hư, điều trị ung thư và giai đoạn sơ sinh."
]
},
{
"kind": "epi",
"text": [
"Incidence is about 0.6 per 100,000 a year, and 30 to 50% occur in newborns.",
"Tỉ lệ mắc khoảng 0,6 trên 100.000 mỗi năm, 30 đến 50% ở trẻ sơ sinh."
],
"ref": "28798906",
"quote": "The incidence is estimated at 0.6/100,000/year, with 30-50% occurring in newborns."
},
{
"kind": "epi",
"text": [
"In children, head and neck infections such as mastoiditis are the commonest cause.",
"Ở trẻ em, nhiễm trùng vùng đầu cổ như viêm xương chũm là nguyên nhân thường gặp nhất."
],
"ref": "28798906",
"quote": "In childhood CSVT, acute infections of the head and neck such as mastoiditis are most common, followed by chronic underlying diseases such as nephrotic syndrome, cancer, and inflammatory bowel disease."
},
{
"kind": "cut",
"text": [
"Venous infarcts occurred in 41%.",
"Nhồi máu tĩnh mạch gặp ở 41%."
],
"ref": "11496852",
"quote": "Venous infarcts occurred in 41 percent of the children."
},
{
"kind": "cut",
"text": [
"Seizures at onset and venous infarcts predicted a poor neurological outcome.",
"Co giật lúc khởi phát và nhồi máu tĩnh mạch dự báo kết cục thần kinh xấu."
],
"ref": "11496852",
"quote": "Predictors of adverse neurologic outcomes were seizures at presentation and venous infarcts."
},
{
"kind": "trap",
"text": [
"The diagnosis is still often missed.",
"Chẩn đoán vẫn thường bị bỏ sót."
],
"ref": "12802944",
"quote": "Sinus thrombosis in children is increasingly recognized; however, the diagnosis is still frequently missed."
},
{
"kind": "next",
"text": [
"Follow-up imaging showed recanalisation in 92% of otogenic cases.",
"Chụp theo dõi thấy tái thông ở 92% trường hợp có nguồn gốc từ tai."
],
"ref": "36254655",
"quote": "Follow-up imaging revealed recanalisation in 92% of cases."
},
{
"kind": "ddx",
"text": [
"Normal sinus asymmetry or hypoplasia, arachnoid granulations (round, CSF signal), slow flow on time-of-flight MRV; a high haematocrit in newborns makes sinuses look dense on CT.",
"Xoang không cân xứng hoặc thiểu sản bình thường, hạt màng nhện (tròn, tín hiệu dịch não tủy), dòng chậm trên chuỗi time-of-flight; hematocrit cao ở trẻ sơ sinh làm xoang tăng tỷ trọng trên CLVT."
]
}
],
"see": []
},
{
"id": "bess",
"region": "neuro",
"urgent": 1,
"name": [
"Benign enlargement of the subarachnoid spaces",
"Giãn lành tính khoang dưới nhện"
],
"also": "giãn lành tính khoang dưới nhện; não úng thủy ngoài lành tính; đầu to ở nhũ nhi; khoang sọ vỏ; tụ dịch dưới màng cứng",
"fig": "benign enlargement subarachnoid spaces infants macrocephaly",
"variants": [
{
"id": "typical",
"exam": "us-brain",
"name": [
"Typical benign enlargement",
"Giãn lành tính điển hình"
],
"set": {
"extra": [
"Frontal subarachnoid spaces widened: craniocortical width {ccw} mm, sinocortical width {d} mm, interhemispheric width {d2} mm; cortical veins cross the space.",
"Khoang dưới nhện vùng trán rộng: khoảng sọ vỏ {ccw} mm, khoảng xoang vỏ {d} mm, khe liên bán cầu {d2} mm; tĩnh mạch vỏ não đi xuyên qua khoang."
],
"ventricles": [
"Ventricles {normal|mildly enlarged}.",
"Não thất {bình thường|giãn nhẹ}."
]
},
"drop": [],
"end": [
[
"Benign enlargement of the subarachnoid spaces in a macrocephalic infant. Clinical follow-up of head growth; further imaging is not routinely needed.",
"Giãn lành tính khoang dưới nhện ở nhũ nhi đầu to. Theo dõi vòng đầu trên lâm sàng; thường không cần chụp thêm."
]
]
},
{
"id": "subdural",
"exam": "us-brain",
"name": [
"With a subdural collection",
"Kèm tụ dịch dưới màng cứng"
],
"set": {
"extra": [
"Widened subarachnoid spaces {ccw} mm and a {right|left|bilateral} subdural collection {d} mm that displaces the cortical veins against the brain{|; septations}.",
"Khoang dưới nhện rộng {ccw} mm kèm tụ dịch dưới màng cứng {phải|trái|hai bên} {d} mm đẩy tĩnh mạch vỏ sát vào nhu mô{|; có vách}."
]
},
"drop": [],
"end": [
[
"Subdural collection with enlarged subarachnoid spaces. This can occur with benign enlargement, but abusive head trauma must be considered: MRI, and full assessment as local child protection guidance advises.",
"Tụ dịch dưới màng cứng kèm giãn khoang dưới nhện. Có thể gặp trong giãn lành tính nhưng phải nghĩ đến chấn thương đầu do bạo hành: chụp cộng hưởng từ và đánh giá đầy đủ theo hướng dẫn bảo vệ trẻ em tại chỗ."
]
]
},
{
"id": "hydrocephalus",
"exam": "us-brain",
"name": [
"Ventricular enlargement out of proportion",
"Giãn não thất không tương xứng"
],
"set": {
"ventricles": [
"Lateral ventricles enlarged, ventricular index {d} mm, {third ventricle enlarged|third ventricle normal}, rounded frontal horns.",
"Não thất bên giãn, chỉ số não thất {d} mm, {não thất ba giãn|não thất ba bình thường}, sừng trán tròn."
],
"extra": [
"Subarachnoid spaces {narrow|normal}.",
"Khoang dưới nhện {hẹp|bình thường}."
]
},
"drop": [],
"end": [
[
"Ventricular enlargement, not benign enlargement of the subarachnoid spaces. MRI to look for obstruction.",
"Giãn não thất, không phải giãn lành tính khoang dưới nhện. Đề nghị cộng hưởng từ tìm nguyên nhân tắc."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant with a head circumference crossing centiles, usually 3 to 12 months old and developing normally.",
"Nhũ nhi có vòng đầu tăng vượt bách phân vị, thường 3 đến 12 tháng tuổi, phát triển bình thường."
]
},
{
"kind": "epi",
"text": [
"It is the most common cause of macrocephaly in infancy.",
"Đây là nguyên nhân thường gặp nhất của đầu to ở nhũ nhi."
],
"ref": "30279704",
"quote": "Benign enlargement of subarachnoid space (BESS) in infancy is the most common cause of macrocephaly"
},
{
"kind": "cut",
"text": [
"Upper limits are 3 mm sinocortical, 4 mm craniocortical and 6 mm interhemispheric width.",
"Giới hạn trên là khoảng xoang vỏ 3 mm, sọ vỏ 4 mm và khe liên bán cầu 6 mm."
],
"ref": "1509061",
"quote": "To differentiate normal from pathologically dilated subarachnoid spaces, the following upper limits are proposed on the basis of the 95th percentile: 3 mm for SCW, 4 mm for CCW, and 6 mm for IHW."
},
{
"kind": "next",
"text": [
"With craniocortical or sinocortical width under 10 mm, further imaging is not required.",
"Khi khoảng sọ vỏ hoặc xoang vỏ dưới 10 mm, không cần chụp thêm."
],
"ref": "10898297",
"quote": "Clinical follow-up evaluation is prudent, but additional imaging of these infants is not required."
},
{
"kind": "epi",
"text": [
"Incidental subdural collections were seen in 5.8% of infants with BESS.",
"Tụ dịch dưới màng cứng tình cờ gặp ở 5,8% nhũ nhi giãn khoang dưới nhện."
],
"ref": "26942270",
"quote": "The prevalence of incidental subdural collections among studies with BESS was 18 of 311 (5.8%)."
},
{
"kind": "trap",
"text": [
"Incidental subdural collections with BESS do not necessarily mean abuse.",
"Tụ dịch dưới màng cứng tình cờ kèm giãn khoang dưới nhện không nhất thiết là bạo hành."
],
"ref": "26942270",
"quote": "Incidental subdural collections in the setting of BESS are not necessarily indicative of abusive head injury."
},
{
"kind": "trap",
"text": [
"Without a history of trauma, subdural haemorrhage should raise concern for abuse, above all with bridging vein clots or septations.",
"Khi không có tiền sử chấn thương, chảy máu dưới màng cứng cần nghĩ đến bạo hành, nhất là khi có huyết khối tĩnh mạch cầu nối hoặc có vách."
],
"ref": "36856756",
"quote": "In infants without a history of trauma, subdural haemorrhages should raise the concern for an abusive head injury, particularly when they are associated with bridging vein clotting/rupture or with septations."
},
{
"kind": "ddx",
"text": [
"Communicating hydrocephalus (enlarged ventricles), subdural collections (veins pushed against the brain), cerebral atrophy (small head), glutaric aciduria type 1 (widened Sylvian fissures).",
"Não úng thủy thông (não thất giãn), tụ dịch dưới màng cứng (tĩnh mạch bị đẩy sát nhu mô), teo não (đầu nhỏ), toan glutaric niệu típ 1 (rãnh Sylvius rộng)."
]
}
],
"see": []
},
{
"id": "cystic-fibrosis",
"region": "chest",
"urgent": 1,
"name": [
"Cystic fibrosis: chest",
"Xơ nang: phổi"
],
"also": "xơ nang; giãn phế quản; nút nhầy; bẫy khí; điểm Brody; cộng hưởng từ phổi",
"fig": "cystic fibrosis chest CT children",
"variants": [
{
"id": "ct",
"exam": "ct-chest",
"name": [
"CT: structural lung disease",
"CLVT: tổn thương cấu trúc phổi"
],
"set": {
"technique": [
"Low-dose CT in inspiration{ and expiration|, inspiration only}.",
"CLVT liều thấp thì hít vào{ và thở ra|, chỉ thì hít vào}."
],
"airway": [
"Bronchiectasis {mild|moderate|severe}, mainly in the {upper lobes|whole lungs}; bronchial wall thickening; mucus plugging in {n} lobes.",
"Giãn phế quản {nhẹ|vừa|nặng}, chủ yếu ở {thùy trên|toàn bộ hai phổi}; dày thành phế quản; nút nhầy ở {n} thùy."
],
"lungs": [
"{Mosaic air trapping on expiration|No air trapping}; {tree-in-bud nodules|no consolidation}.",
"{Bẫy khí dạng khảm thì thở ra|Không có bẫy khí}; {nốt dạng chồi cây|không có đông đặc}."
]
},
"drop": [],
"end": [
[
"Cystic fibrosis lung disease with {mild|moderate|severe} bronchiectasis and mucus plugging. Compare scores with previous studies.",
"Bệnh phổi xơ nang, giãn phế quản {nhẹ|vừa|nặng} kèm nút nhầy. So sánh điểm với các lần chụp trước."
]
]
},
{
"id": "xr",
"exam": "xr-chest",
"name": [
"Radiograph",
"X quang"
],
"set": {
"lungs": [
"Hyperinflation with {ring and tram-line shadows in the upper zones|patchy opacities in the {right|left} {upper|lower} lobe}.",
"Phổi căng giãn kèm {hình nhẫn và đường ray ở vùng trên|đám mờ rải rác ở thùy {trên|dưới} {phải|trái}}."
]
},
"drop": [],
"end": [
[
"Changes of cystic fibrosis{|, with a new opacity suggesting an exacerbation}.",
"Hình ảnh xơ nang{|, có đám mờ mới gợi ý đợt cấp}."
]
]
},
{
"id": "mri",
"exam": "mr-chest",
"name": [
"MRI chest as a radiation-free follow-up",
"Cộng hưởng từ ngực theo dõi không tia xạ"
],
"set": {
"technique": [
"Chest MRI with T2, T1 and perfusion sequences, no radiation.",
"Cộng hưởng từ ngực với chuỗi T2, T1 và tưới máu, không có tia xạ."
],
"airway": [
"Bronchial wall thickening and bronchiectasis {unchanged|increased}; mucus plugging {less|more} than on {date}.",
"Dày thành và giãn phế quản {không đổi|tăng}; nút nhầy {ít hơn|nhiều hơn} so với ngày {date}."
],
"lungs": [
"Perfusion defects {in the same areas|in new areas}.",
"Khuyết tưới máu {ở cùng vị trí|ở vị trí mới}."
]
},
"drop": [],
"end": [
[
"Chest MRI: cystic fibrosis lung disease {stable or improved|worse} compared with {date}.",
"Cộng hưởng từ ngực: bệnh phổi xơ nang {ổn định hoặc cải thiện|nặng hơn} so với ngày {date}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Annual or exacerbation imaging in a child with cystic fibrosis.",
"Chụp hằng năm hoặc khi có đợt cấp ở trẻ xơ nang."
]
},
{
"kind": "cut",
"text": [
"CT scores rate bronchiectasis, wall thickening, mucus plugging and air trapping.",
"Điểm CLVT đánh giá giãn phế quản, dày thành, nút nhầy và bẫy khí."
],
"ref": "25164326",
"quote": "These mostly rely on a subjective judgement of the severity and extent of various features of cystic fibrosis lung disease, including bronchiectasis, bronchial wall thickening, mucous plugging and air-trapping."
},
{
"kind": "trap",
"text": [
"The benefits of chest CT must be weighed against radiation.",
"Lợi ích của CLVT ngực phải được cân nhắc với tia xạ."
],
"ref": "25164326",
"quote": "The benefits of chest CT must be weighed against the principal drawback of radiation exposure."
},
{
"kind": "next",
"text": [
"Ultra-low-dose expiratory CT agreed closely with inspiration and could cut dose by up to 75%.",
"CLVT liều cực thấp thì thở ra tương đồng tốt với thì hít vào và có thể giảm liều tới 75%."
],
"ref": "19710003",
"quote": "This would help reduce radiation dose for a single investigation by up to 75%."
},
{
"kind": "epi",
"text": [
"In preschool children, 64% had CF lung disease on the first CT.",
"Ở trẻ trước tuổi đi học, 64% có tổn thương phổi xơ nang trên lần CLVT đầu tiên."
],
"ref": "34961706",
"quote": "One or more findings of CF lung disease was seen on the first CT in 27 (64%) and at 18 months in 30 (75%)."
},
{
"kind": "next",
"text": [
"MRI detects bronchial wall thickening, bronchiectasis, mucus plugging and abnormal perfusion.",
"Cộng hưởng từ phát hiện dày thành phế quản, giãn phế quản, nút nhầy và tưới máu bất thường."
],
"ref": "26390331",
"quote": "MRI is sensitive to detect hallmarks of cystic fibrosis lung disease such as bronchial wall thickening, bronchiectasis, mucus plugging and abnormal lung perfusion."
},
{
"kind": "cut",
"text": [
"Chest MRI was diagnostic in all patients in a multicentre study.",
"Cộng hưởng từ ngực đạt chất lượng chẩn đoán ở mọi bệnh nhân trong một nghiên cứu đa trung tâm."
],
"ref": "29805050",
"quote": "MRI was successfully performed with diagnostic quality in all patients (100%)."
},
{
"kind": "ddx",
"text": [
"Primary ciliary dyskinesia (lower and middle lobes), immune deficiency, recurrent aspiration, allergic bronchopulmonary aspergillosis on top of CF (central bronchiectasis, high-density mucus).",
"Rối loạn vận động lông chuyển nguyên phát (thùy dưới và giữa), suy giảm miễn dịch, hít sặc tái diễn, nấm phổi phế quản dị ứng trên nền xơ nang (giãn phế quản trung tâm, nhầy tăng tỷ trọng)."
]
}
],
"see": []
},
{
"id": "dvt",
"region": "blood",
"urgent": 2,
"name": [
"Deep vein thrombosis",
"Huyết khối tĩnh mạch sâu"
],
"also": "huyết khối tĩnh mạch sâu; huyết khối liên quan catheter; hội chứng May-Thurner; hội chứng Paget-Schroetter; siêu âm ép tĩnh mạch",
"fig": "deep vein thrombosis children ultrasound",
"variants": [
{
"id": "leg",
"exam": "us-venous",
"name": [
"Lower limb thrombosis",
"Huyết khối chi dưới"
],
"set": {
"technique": [
"Compression and colour Doppler ultrasound of the {side} lower limb veins.",
"Siêu âm ép và Doppler màu tĩnh mạch chi dưới {side}."
],
"deep": [
"{side} {common femoral|femoral|popliteal} vein not compressible, filled with {hypoechoic (recent)|echogenic (older)} thrombus from {level} to {level2}; no flow in that segment.",
"Tĩnh mạch {đùi chung|đùi|khoeo} {side} không ép xẹp, chứa huyết khối {giảm âm (mới)|tăng âm (cũ)} từ {level} đến {level2}; mất dòng chảy đoạn này."
],
"central": [
"{Iliac vein flow phasic|Loss of respiratory phasicity in the femoral vein, suggesting iliac obstruction}.",
"{Dòng tĩnh mạch chậu thay đổi theo hô hấp|Mất thay đổi theo hô hấp ở tĩnh mạch đùi, gợi ý tắc tĩnh mạch chậu}."
]
},
"drop": [],
"end": [
[
"Deep vein thrombosis of the {side} {common femoral|femoral|popliteal} vein{|, probably extending into the iliac vein}.",
"Huyết khối tĩnh mạch sâu {đùi chung|đùi|khoeo} {side}{|, nghi lan lên tĩnh mạch chậu}."
]
]
},
{
"id": "catheter",
"exam": "us-venous",
"name": [
"Catheter-related upper limb or neck thrombosis",
"Huyết khối liên quan catheter ở chi trên hoặc cổ"
],
"set": {
"technique": [
"Ultrasound of the {side} upper limb and neck veins around a {PICC|central venous catheter}.",
"Siêu âm tĩnh mạch chi trên và cổ {side} quanh {PICC|catheter tĩnh mạch trung tâm}."
],
"deep": [
"{Thrombus around the catheter in the {side} {internal jugular|subclavian|axillary|brachial} vein, {partly|fully} occluding|No thrombus in the visible veins}.",
"{Huyết khối quanh catheter trong tĩnh mạch {cảnh trong|dưới đòn|nách|cánh tay} {side}, tắc {một phần|hoàn toàn}|Không có huyết khối ở các tĩnh mạch quan sát được}."
],
"central": [
"{Flow in the subclavian and brachiocephalic veins phasic|Monophasic flow, central thrombosis not excluded}.",
"{Dòng tĩnh mạch dưới đòn và thân cánh tay đầu thay đổi theo hô hấp|Dòng một pha, chưa loại trừ huyết khối trung tâm}."
]
},
"drop": [],
"end": [
[
"{Catheter-related thrombosis of the {side} upper limb or neck veins|No thrombus in the visible veins; ultrasound cannot see the central chest veins well, so venography or CT if suspicion stays high}.",
"{Huyết khối liên quan catheter ở tĩnh mạch chi trên hoặc cổ {side}|Không thấy huyết khối ở các tĩnh mạch quan sát được; siêu âm khó thấy tĩnh mạch trung tâm ngực, nên chụp tĩnh mạch hoặc CLVT nếu vẫn nghi ngờ nhiều}."
]
]
},
{
"id": "may-thurner",
"exam": "us-venous",
"name": [
"Left iliofemoral thrombosis in an adolescent",
"Huyết khối chậu đùi trái ở trẻ vị thành niên"
],
"set": {
"technique": [
"Compression and colour Doppler ultrasound of the left lower limb and iliac veins.",
"Siêu âm ép và Doppler màu tĩnh mạch chi dưới và tĩnh mạch chậu trái."
],
"deep": [
"Thrombus in the left common femoral and external iliac veins, extending to {level}.",
"Huyết khối tĩnh mạch đùi chung và chậu ngoài trái, lan tới {level}."
],
"central": [
"Left common iliac vein {narrowed where the right iliac artery crosses it|not well seen}.",
"Tĩnh mạch chậu chung trái {hẹp tại chỗ động mạch chậu phải bắt chéo|quan sát không rõ}."
]
},
"drop": [],
"end": [
[
"Left iliofemoral deep vein thrombosis; May-Thurner compression to be considered. CT or MR venography.",
"Huyết khối tĩnh mạch sâu chậu đùi trái; cần nghĩ hội chứng chèn ép May-Thurner. Đề nghị chụp tĩnh mạch CLVT hoặc cộng hưởng từ."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A swollen painful limb, often with a central line, cancer treatment, recent surgery, immobility or hormonal contraception.",
"Chi sưng đau, thường có catheter trung tâm, đang điều trị ung thư, mới phẫu thuật, bất động hoặc dùng thuốc tránh thai."
]
},
{
"kind": "epi",
"text": [
"Venous thromboembolism in hospitalised children rose by 70%, to 58 per 10,000 admissions.",
"Thuyên tắc huyết khối tĩnh mạch ở trẻ nằm viện tăng 70%, lên 58 trên 10.000 lượt nhập viện."
],
"ref": "19736261",
"quote": "the annual rate of VTE increased by 70%, from 34 to 58 cases per 10,000 hospital admissions (P < .001)."
},
{
"kind": "epi",
"text": [
"Thrombosis in children is mostly related to central lines, in the upper central veins.",
"Huyết khối ở trẻ em phần lớn liên quan catheter trung tâm, ở hệ tĩnh mạch trung tâm phía trên."
],
"ref": "14517750",
"quote": "Venous thromboembolic events (VTE) in children are mostly related to central venous lines (CVL), and are located in the central upper venous system."
},
{
"kind": "trap",
"text": [
"Ultrasound misses central chest vein thrombosis, and venography misses jugular thrombosis.",
"Siêu âm bỏ sót huyết khối tĩnh mạch trung tâm ngực, còn chụp tĩnh mạch bỏ sót huyết khối tĩnh mạch cảnh."
],
"ref": "14517750",
"quote": "In the upper venous system, ultrasound is insensitive for the VTE in the central venous system and venography is not sensitive for jugular VTE."
},
{
"kind": "cut",
"text": [
"Femoral catheters had more thrombosis (27%) than jugular (11%) or subclavian (9%).",
"Catheter tĩnh mạch đùi gây huyết khối nhiều hơn (27%) so với cảnh (11%) hoặc dưới đòn (9%)."
],
"ref": "22703787",
"quote": "Femoral CVCs were associated with greater DVT rates (27%; 42/155) than jugular (11%; 12/111) or subclavian CVCs (9%; 6/64; P < .01)."
},
{
"kind": "ddx",
"text": [
"Consider May-Thurner syndrome in an adolescent with a left leg thrombosis.",
"Cần nghĩ hội chứng May-Thurner ở trẻ vị thành niên bị huyết khối chân trái."
],
"ref": "16365865",
"quote": "Though uncommon, pediatric hematologists should consider May-Thurner syndrome in adolescents who present with a left lower extremity thrombosis."
},
{
"kind": "epi",
"text": [
"Paget-Schroetter syndrome was diagnosed at a median age of 16.3 years.",
"Hội chứng Paget-Schroetter được chẩn đoán ở tuổi trung vị 16,3."
],
"ref": "30528572",
"quote": "Median age at deep vein thrombosis diagnosis and survey completion were 16.3 and 20.4 years, respectively."
},
{
"kind": "next",
"text": [
"Report the extent, whether the thrombus is occlusive, and its relation to any catheter tip; repeat ultrasound guides how long to treat.",
"Ghi rõ phạm vi, huyết khối tắc hoàn toàn hay không, và liên quan với đầu catheter; siêu âm lại giúp quyết định thời gian điều trị."
]
}
],
"see": []
}
],
"refs": {
"11456428": {
"title": "Adolescent idiopathic scoliosis: review and current concepts.",
"authors": "Reamy BV, Slakey JB",
"journal": "Am Fam Physician",
"year": "2001",
"doi": ""
},
"24047455": {
"title": "Effects of bracing in adolescents with idiopathic scoliosis.",
"authors": "Weinstein SL, Dolan LA, Wright JG, Dobbs MB",
"journal": "N Engl J Med",
"year": "2013",
"doi": "10.1056/NEJMoa1307337"
},
"29399226": {
"title": "Imaging in the Diagnosis and Monitoring of Children with Idiopathic Scoliosis.",
"authors": "Ng SY, Bettany-Saltikov J",
"journal": "Open Orthop J",
"year": "2017",
"doi": "10.2174/1874325001711011500"
},
"32209088": {
"title": "An analysis of clinical risk factors for adolescent scoliosis caused by spinal cord abnormalities in China: proposal for a selective whole-spine MRI examination scheme.",
"authors": "Xu W, Zhang X, Zhu Y, et al.",
"journal": "BMC Musculoskelet Disord",
"year": "2020",
"doi": "10.1186/s12891-020-3182-z"
},
"27121616": {
"title": "The prevalence of intraspinal anomalies in infantile and juvenile patients with \"presumed idiopathic\" scoliosis: a MRI-based analysis of 504 patients.",
"authors": "Zhang W, Sha S, Xu L, et al.",
"journal": "BMC Musculoskelet Disord",
"year": "2016",
"doi": "10.1186/s12891-016-1026-7"
},
"36123410": {
"title": "A comparison of bone age assessments using automated and manual methods in children of Indian ethnicity.",
"authors": "Oza C, Khadilkar AV, Mondkar S, et al.",
"journal": "Pediatr Radiol",
"year": "2022",
"doi": "10.1007/s00247-022-05516-2"
},
"25787071": {
"title": "Automated Greulich-Pyle bone age determination in children with chronic kidney disease.",
"authors": "Nusken E, Imschinetzki D, Nusken KD, et al.",
"journal": "Pediatr Nephrol",
"year": "2015",
"doi": "10.1007/s00467-015-3042-5"
},
"29095675": {
"title": "Performance of a Deep-Learning Neural Network Model in Assessing Skeletal Maturity on Pediatric Hand Radiographs.",
"authors": "Larson DB, Chen MC, Lungren MP, et al.",
"journal": "Radiology",
"year": "2018",
"doi": "10.1148/radiol.2017170236"
},
"40356794": {
"title": "Comparison of bone age assessment using manual Greulich and Pyle method versus automated BoneXpert method in South African children.",
"authors": "Minty R, Mahomed N, van Wyk N, et al.",
"journal": "SA J Radiol",
"year": "2025",
"doi": "10.4102/sajr.v29i1.3033"
},
"12418765": {
"title": "Ovarian and uterine findings in pelvic sonography: comparison between prepubertal girls, girls with isolated thelarche, and girls with central precocious puberty.",
"authors": "Herter LD, Golendziner E, Flores JA, et al.",
"journal": "J Ultrasound Med",
"year": "2002",
"doi": "10.7863/jum.2002.21.11.1237"
},
"18951545": {
"title": "Evaluation of pelvic ultrasonography in the diagnosis and differentiation of various forms of sexual precocity in girls.",
"authors": "Badouraki M, Christoforidis A, Economou I, et al.",
"journal": "Ultrasound Obstet Gynecol",
"year": "2008",
"doi": "10.1002/uog.6148"
},
"7633151": {
"title": "Pelvic ultrasound findings in different forms of sexual precocity.",
"authors": "Griffin IJ, Cole TJ, Duncan KA, et al.",
"journal": "Acta Paediatr",
"year": "1995",
"doi": "10.1111/j.1651-2227.1995.tb13691.x"
},
"23124596": {
"title": "Value of pelvic sonography in the diagnosis of various forms of precocious puberty in girls.",
"authors": "Eksioglu AS, Yilmaz S, Cetinkaya S, et al.",
"journal": "J Clin Ultrasound",
"year": "2013",
"doi": "10.1002/jcu.22004"
},
"33813099": {
"title": "Pediatric subperiosteal orbital abscess characterization and prediction of size, location, and management.",
"authors": "McCoy JL, Dixit R, Dohar JE, Tobey ABJ",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2021",
"doi": "10.1016/j.ijporl.2021.110693"
},
"19467413": {
"title": "Management of pediatric orbital cellulitis in patients with radiographic findings of subperiosteal abscess.",
"authors": "Ryan JT, Preciado DA, Bauman N, et al.",
"journal": "Otolaryngol Head Neck Surg",
"year": "2009",
"doi": "10.1016/j.otohns.2009.02.014"
},
"25529362": {
"title": "Subperiosteal orbital abscess: volumetric criteria for surgical drainage.",
"authors": "Tabarino F, Elmaleh-Berges M, Quesnel S, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2015",
"doi": "10.1016/j.ijporl.2014.11.021"
},
"34636796": {
"title": "Preseptal Versus Orbital Cellulitis in Children: An Observational Study.",
"authors": "Miranda-Barrios J, Bravo-Queipo-de-Llano B, Baquero-Artigao F, et al.",
"journal": "Pediatr Infect Dis J",
"year": "2021",
"doi": "10.1097/INF.0000000000003226"
},
"12761699": {
"title": "Accuracy of computerized tomography in deep neck infections in the pediatric population.",
"authors": "Vural C, Gungor A, Comerci S",
"journal": "Am J Otolaryngol",
"year": "2003",
"doi": "10.1016/s0196-0709(03)00008-5"
},
"17275536": {
"title": "Pediatric retropharyngeal lymphadenitis: differentiation from retropharyngeal abscess and treatment implications.",
"authors": "Shefelbine SE, Mancuso AA, Gajewski BJ, et al.",
"journal": "Otolaryngol Head Neck Surg",
"year": "2007",
"doi": "10.1016/j.otohns.2006.03.002"
},
"18082900": {
"title": "Lack of association of CT findings and surgical drainage in pediatric neck abscesses.",
"authors": "Malloy KM, Christenson T, Meyer JS, et al.",
"journal": "Int J Pediatr Otorhinolaryngol",
"year": "2008",
"doi": "10.1016/j.ijporl.2007.10.016"
},
"9231089": {
"title": "Retropharyngeal abscess: a clinical review.",
"authors": "Goldenberg D, Golz A, Joachims HZ",
"journal": "J Laryngol Otol",
"year": "1997",
"doi": "10.1017/s0022215100137879"
},
"8013195": {
"title": "Sonographic evaluation of the abdomen in Henoch-Schonlein purpura.",
"authors": "Connolly B, O'Halpin D",
"journal": "Clin Radiol",
"year": "1994",
"doi": "10.1016/s0009-9260(05)81796-9"
},
"1594303": {
"title": "Evaluation of abdominal pain in Henoch-Schonlein syndrome by high frequency ultrasound.",
"authors": "Couture A, Veyrac C, Baud C, et al.",
"journal": "Pediatr Radiol",
"year": "1992",
"doi": "10.1007/BF02011602"
},
"40310537": {
"title": "Gastrointestinal features of pediatric iga vasculitis and their association with renal complications: an observational study.",
"authors": "Saglam MK, Yildirim S, Erguven M, Sungur MA",
"journal": "Eur J Pediatr",
"year": "2025",
"doi": "10.1007/s00431-025-06157-x"
},
"30734116": {
"title": "The clinical spectrum of Henoch-Schonlein purpura in children: a single-center study.",
"authors": "Karadag SG, Tanatar A, Sonmez HE, et al.",
"journal": "Clin Rheumatol",
"year": "2019",
"doi": "10.1007/s10067-019-04460-1"
},
"30599104": {
"title": "Imaging of Kidney Cysts and Cystic Kidney Diseases in Children: An International Working Group Consensus Statement.",
"authors": "Gimpel C, Avni EF, Breysem L, et al.",
"journal": "Radiology",
"year": "2019",
"doi": "10.1148/radiol.2018181243"
},
"25113295": {
"title": "Autosomal recessive polycystic kidney disease: a hepatorenal fibrocystic disorder with pleiotropic effects.",
"authors": "Hartung EA, Guay-Woodford LM",
"journal": "Pediatrics",
"year": "2014",
"doi": "10.1542/peds.2013-3646"
},
"8011974": {
"title": "The spectrum of autosomal dominant polycystic kidney disease in children.",
"authors": "Fick GM, Duley IT, Johnson AM, et al.",
"journal": "J Am Soc Nephrol",
"year": "1994",
"doi": "10.1681/ASN.V491654"
},
"21046169": {
"title": "Diagnosis and management of childhood polycystic kidney disease.",
"authors": "Sweeney WE, Avner ED",
"journal": "Pediatr Nephrol",
"year": "2011",
"doi": "10.1007/s00467-010-1656-1"
},
"11496852": {
"title": "Cerebral sinovenous thrombosis in children.",
"authors": "deVeber G, Andrew M, Adams C, et al.",
"journal": "N Engl J Med",
"year": "2001",
"doi": "10.1056/NEJM200108093450604"
},
"28798906": {
"title": "Cerebral Sinovenous Thrombosis.",
"authors": "Ichord R",
"journal": "Front Pediatr",
"year": "2017",
"doi": "10.3389/fped.2017.00163"
},
"12802944": {
"title": "Sinovenous thrombosis in children.",
"authors": "Shroff M, deVeber G",
"journal": "Neuroimaging Clin N Am",
"year": "2003",
"doi": "10.1016/s1052-5149(02)00064-3"
},
"36254655": {
"title": "Paediatric otogenic sinus venous thrombosis: the role of Fusobacterium necrophorum.",
"authors": "Yosefof E, Hilly O, Sokolov M, et al.",
"journal": "Acta Otorhinolaryngol Ital",
"year": "2022",
"doi": "10.14639/0392-100X-N1835"
},
"1509061": {
"title": "US measurement of the subarachnoid space in infants: normal values.",
"authors": "Libicher M, Troger J",
"journal": "Radiology",
"year": "1992",
"doi": "10.1148/radiology.184.3.1509061"
},
"10898297": {
"title": "Sonography of extraaxial fluid in neurologically normal infants with head circumference greater than or equal to the 95th percentile for age.",
"authors": "Fessell DP, Frankel DA, Wolfson WP",
"journal": "J Ultrasound Med",
"year": "2000",
"doi": "10.7863/jum.2000.19.7.443"
},
"26942270": {
"title": "Macrocephaly in infancy: benign enlargement of the subarachnoid spaces and subdural collections.",
"authors": "Tucker J, Choudhary AK, Piatt J",
"journal": "J Neurosurg Pediatr",
"year": "2016",
"doi": "10.3171/2015.12.PEDS15600"
},
"36856756": {
"title": "Benign enlargement of the subarachnoid spaces and subdural collections-when to evaluate for abuse.",
"authors": "Raissaki M, Adamsbaum C, Argyropoulou MI, et al.",
"journal": "Pediatr Radiol",
"year": "2023",
"doi": "10.1007/s00247-023-05611-y"
},
"30279704": {
"title": "Benign Enlargement of Subarachnoid Space in Infancy: \"A Review with Emphasis on Diagnostic Work-Up\".",
"authors": "Khosroshahi N, Nikkhah A",
"journal": "Iran J Child Neurol",
"year": "2018",
"doi": ""
},
"25164326": {
"title": "Scoring of chest CT in children with cystic fibrosis: state of the art.",
"authors": "Calder AD, Bush A, Brody AS, Owens CM",
"journal": "Pediatr Radiol",
"year": "2014",
"doi": "10.1007/s00247-013-2867-y"
},
"19710003": {
"title": "Cystic fibrosis: are volumetric ultra-low-dose expiratory CT scans sufficient for monitoring related lung disease?",
"authors": "Loeve M, Lequin MH, de Bruijne M, et al.",
"journal": "Radiology",
"year": "2009",
"doi": "10.1148/radiol.2532090306"
},
"34961706": {
"title": "Structural lung disease in preschool children with cystic fibrosis: An 18 month natural history study.",
"authors": "Brody AS, Huang R, Zhang B, et al.",
"journal": "J Cyst Fibros",
"year": "2022",
"doi": "10.1016/j.jcf.2021.12.009"
},
"29805050": {
"title": "Multicentre standardisation of chest MRI as radiation-free outcome measure of lung disease in young children with cystic fibrosis.",
"authors": "Wielputz MO, von Stackelberg O, Stahl M, et al.",
"journal": "J Cyst Fibros",
"year": "2018",
"doi": "10.1016/j.jcf.2018.05.003"
},
"26390331": {
"title": "Imaging modalities in cystic fibrosis: emerging role of MRI.",
"authors": "Wielputz MO, Mall MA",
"journal": "Curr Opin Pulm Med",
"year": "2015",
"doi": "10.1097/MCP.0000000000000213"
},
"19736261": {
"title": "Dramatic increase in venous thromboembolism in children's hospitals in the United States from 2001 to 2007.",
"authors": "Raffini L, Huang YS, Witmer C, Feudtner C",
"journal": "Pediatrics",
"year": "2009",
"doi": "10.1542/peds.2009-0768"
},
"14517750": {
"title": "Diagnosis of venous thromboembolism in children.",
"authors": "Male C, Kuhle S, Mitchell L",
"journal": "Semin Thromb Hemost",
"year": "2003",
"doi": "10.1055/s-2003-42588"
},
"22703787": {
"title": "Characterization of central venous catheter-associated deep venous thrombosis in infants.",
"authors": "Gray BW, Gonzalez R, Warrier KS, et al.",
"journal": "J Pediatr Surg",
"year": "2012",
"doi": "10.1016/j.jpedsurg.2012.03.043"
},
"16365865": {
"title": "May-Thurner syndrome (iliac vein compression) and thrombosis in adolescents.",
"authors": "Raffini L, Raybagkar D, Cahill AM, et al.",
"journal": "Pediatr Blood Cancer",
"year": "2006",
"doi": "10.1002/pbc.20728"
},
"30528572": {
"title": "Treatment-Related Outcomes in Paget-Schroetter Syndrome-A Cross-Sectional Investigation.",
"authors": "Kumar R, Harsh K, Saini S, et al.",
"journal": "J Pediatr",
"year": "2019",
"doi": "10.1016/j.jpeds.2018.11.018"
}
}
});
