// Report templates, batch 16: more conditions that had no template, drafted by AI and not yet reviewed by a doctor.
// Read after report-data.js: a condition or exam here replaces the one with the same id, or is added.
// Quotations are copied from PubMed abstracts; the rest is paraphrased. sana_kernel/reports.py checks the form.
"use strict";
(window.SANA_REPORT_PARTS = window.SANA_REPORT_PARTS || []).push({
"batch": 16,
"prepared": "2026-12-27",
"exams": [
{
"id": "mr-knee",
"mod": "mr",
"name": [
"MRI OF THE KNEE",
"CỘNG HƯỞNG TỪ KHỚP GỐI"
],
"lines": [
[
"technique",
[
"Proton density with and without fat suppression and T1 sequences of the {side} knee in three planes, no contrast.",
"Chuỗi đậm độ proton có và không xóa mỡ, và chuỗi T1 khớp gối {side} ba mặt phẳng, không tiêm thuốc."
]
],
[
"cruciate",
[
"Anterior and posterior cruciate ligaments intact.",
"Dây chằng chéo trước và chéo sau nguyên vẹn."
]
],
[
"menisci",
[
"Medial and lateral menisci: normal shape and signal, no tear.",
"Sụn chêm trong và ngoài: hình dạng và tín hiệu bình thường, không rách."
]
],
[
"collateral",
[
"Collateral ligaments intact.",
"Dây chằng bên nguyên vẹn."
]
],
[
"extensor",
[
"Patella centred in the trochlea; medial patellofemoral ligament, quadriceps and patellar tendons intact.",
"Xương bánh chè nằm giữa ròng rọc; dây chằng bánh chè - đùi trong, gân tứ đầu và gân bánh chè nguyên vẹn."
]
],
[
"cartilage",
[
"Articular cartilage intact.",
"Sụn khớp nguyên vẹn."
]
],
[
"marrow",
[
"Bone marrow: normal signal; growth plates open and normal.",
"Tủy xương: tín hiệu bình thường; sụn tăng trưởng còn mở, bình thường."
]
],
[
"joint",
[
"No joint effusion, no loose body.",
"Không tràn dịch khớp, không có dị vật khớp."
]
]
],
"end": [
[
"No abnormality seen on MRI of the knee.",
"Không thấy bất thường trên cộng hưởng từ khớp gối."
]
]
}
],
"labels": {},
"conditions": [
{
"id": "tuberous-sclerosis",
"region": "neuro",
"urgent": 1,
"name": [
"Tuberous sclerosis complex",
"Xơ cứng củ"
],
"also": "xơ cứng củ; củ vỏ não; nốt dưới màng não thất; u tế bào hình sao khổng lồ dưới màng não thất; SEGA; u cơ mỡ mạch thận; u cơ vân tim",
"fig": "tuberous sclerosis complex MRI SEGA children",
"variants": [
{
"id": "brain",
"exam": "mr-brain",
"name": [
"Brain at diagnosis",
"Não lúc chẩn đoán"
],
"set": {
"cortex": [
"{Multiple|A few} cortical and subcortical tubers in both hemispheres, high T2 and FLAIR signal{, with radial migration lines|}.",
"{Nhiều|Vài} củ vỏ não và dưới vỏ ở hai bán cầu, tăng tín hiệu T2 và FLAIR{, kèm các đường di chuyển hình nan hoa|}."
],
"ventricles": [
"Subependymal nodules along the lateral ventricles{, some calcified|}; none at the foramen of Monro larger than 1 cm; ventricles not dilated.",
"Các nốt dưới màng não thất dọc hai não thất bên{, một số vôi hóa|}; không có nốt nào ở lỗ Monro lớn hơn 1 cm; não thất không giãn."
]
},
"drop": [],
"end": [
[
"Brain findings of tuberous sclerosis complex: cortical tubers and subependymal nodules, no giant cell astrocytoma. Surveillance MRI.",
"Hình ảnh não của xơ cứng củ: củ vỏ não và nốt dưới màng não thất, chưa có u tế bào hình sao khổng lồ. Theo dõi bằng cộng hưởng từ."
]
]
},
{
"id": "sega",
"exam": "mr-brain",
"name": [
"Subependymal giant cell astrocytoma",
"U tế bào hình sao khổng lồ dưới màng não thất"
],
"set": {
"technique": [
"T1, T2, FLAIR and DWI, before and after contrast.",
"Chuỗi T1, T2, FLAIR và DWI, trước và sau tiêm thuốc."
],
"ventricles": [
"Enhancing mass at the {right|left|both} foramen of Monro, {size} × {size2} mm, {grown from {size3} mm|unchanged} since {date}; {lateral ventricles dilated|no hydrocephalus}.",
"Khối ngấm thuốc ở lỗ Monro {phải|trái|hai bên}, {size} × {size2} mm, {tăng từ {size3} mm|không thay đổi} so với ngày {date}; {hai não thất bên giãn|không giãn não thất}."
]
},
"drop": [],
"end": [
[
"Subependymal giant cell astrocytoma, {growing|stable}{, with hydrocephalus|}. Discuss surgery or mTOR inhibitor treatment.",
"U tế bào hình sao khổng lồ dưới màng não thất, {tăng kích thước|ổn định}{, kèm giãn não thất|}. Hội chẩn phẫu thuật hoặc điều trị thuốc ức chế mTOR."
]
]
},
{
"id": "kidney",
"exam": "mr-abdomen",
"name": [
"Kidney surveillance",
"Theo dõi thận"
],
"set": {
"technique": [
"T1 with and without fat suppression, T2 and DWI of the kidneys{, without contrast|, before and after contrast}.",
"Chuỗi T1 có và không xóa mỡ, T2 và DWI hai thận{, không tiêm thuốc|, trước và sau tiêm thuốc}."
],
"spleen": [
"Kidneys: {multiple|a few} cysts; {n} fat-containing angiomyolipomas, largest {size} mm in the {right|left} kidney{, and lipid-poor lesions|}; no renal mass without fat that grows. Spleen and adrenal glands normal.",
"Thận: {nhiều|vài} nang; {n} u cơ mỡ mạch chứa mỡ, lớn nhất {size} mm ở thận {phải|trái}{, kèm tổn thương nghèo mỡ|}; không có khối không chứa mỡ tăng kích thước. Lách và tuyến thượng thận bình thường."
]
},
"drop": [],
"end": [
[
"Renal cysts and angiomyolipomas of tuberous sclerosis complex, largest {size} mm. Treatment is considered when an angiomyolipoma grows beyond about 3 cm.",
"Nang thận và u cơ mỡ mạch của xơ cứng củ, lớn nhất {size} mm. Cân nhắc điều trị khi u cơ mỡ mạch lớn hơn khoảng 3 cm."
]
]
},
{
"id": "heart",
"exam": "echo",
"name": [
"Cardiac rhabdomyomas",
"U cơ vân tim"
],
"set": {
"chambers": [
"{Multiple|Single} echogenic intramural masses in the {ventricular septum|left ventricle|right ventricle}, largest {size} mm.",
"{Nhiều khối|Một khối} tăng âm trong thành tim ở {vách liên thất|thất trái|thất phải}, lớn nhất {size} mm."
],
"outflow": [
"{No outflow tract obstruction|Obstruction of the {left|right} outflow tract, peak gradient {pg} mmHg}.",
"{Không tắc nghẽn đường ra|Tắc nghẽn đường ra thất {trái|phải}, chênh áp tối đa {pg} mmHg}."
]
},
"drop": [],
"end": [
[
"{Multiple cardiac rhabdomyomas, which point to tuberous sclerosis complex|Single cardiac mass, probably a rhabdomyoma}; {no obstruction|with outflow obstruction}. Most regress over the first years.",
"{Nhiều u cơ vân tim, gợi ý xơ cứng củ|Một khối ở tim, nhiều khả năng u cơ vân}; {không tắc nghẽn|có tắc nghẽn đường ra}. Phần lớn thoái triển trong những năm đầu."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"Infantile spasms or other seizures, white skin patches, a cardiac mass on fetal ultrasound, or a known TSC1 or TSC2 variant.",
"Co thắt ở trẻ nhỏ hoặc co giật khác, mảng da giảm sắc tố, khối ở tim trên siêu âm thai, hoặc đã biết biến thể gen TSC1 hay TSC2."
]
},
{
"kind": "cut",
"text": [
"Multiple cortical tubers or radial migration lines now form a major diagnostic criterion.",
"Nhiều củ vỏ não hoặc các đường di chuyển hình nan hoa nay là một tiêu chuẩn chính để chẩn đoán."
],
"ref": "34399110",
"quote": "Only two changes were made to clinical diagnostic criteria reported in 2013: \"multiple cortical tubers and/or radial migration lines\" replaced the more general term \"cortical dysplasias,\" and sclerotic bone lesions were reinstated as a minor criterion."
},
{
"kind": "trap",
"text": [
"Most children had enhancing subependymal nodules, so enhancement alone does not mean a giant cell astrocytoma.",
"Phần lớn trẻ có nốt dưới màng não thất ngấm thuốc, nên ngấm thuốc đơn thuần không có nghĩa là u tế bào hình sao khổng lồ."
],
"ref": "18456692",
"quote": "Thirty-nine of these had subependymal nodules, of whom 24 (59%) had at least one (maximum 11) that showed enhancement with gadolinium."
},
{
"kind": "cut",
"text": [
"Lesions larger than 1 cm all enhanced.",
"Các tổn thương lớn hơn 1 cm đều ngấm thuốc."
],
"ref": "18456692",
"quote": "In seven (17%), the lesion was >1 cm, and all of these lesions showed gadolinium enhancement."
},
{
"kind": "next",
"text": [
"Surgical complications rose sharply above 2 cm, so watch for growth and treat early.",
"Biến chứng phẫu thuật tăng mạnh khi u lớn hơn 2 cm, nên cần theo dõi tăng kích thước và điều trị sớm."
],
"ref": "24507694",
"quote": "Surgery-related complications were reported in 0%, 46%, 83%, 81%, and 67% of patients with tumors <2 cm, between 2 and 3 cm, between 3 and 4 cm, >4 cm, and bilateral subependymal giant cell astrocytomas, respectively"
},
{
"kind": "next",
"text": [
"Screen for giant cell astrocytoma growth throughout childhood.",
"Sàng lọc sự tăng kích thước của u tế bào hình sao khổng lồ suốt thời thơ ấu."
],
"ref": "24507694",
"quote": "Therefore, tuberous sclerosis complex patients should be thoroughly screened for subependymal giant cell astrocytoma growth, and early treatment should be considered in selected patients."
},
{
"kind": "epi",
"text": [
"Kidney cysts were found in 72% and fat-containing angiomyolipomas in 51%.",
"Nang thận gặp ở 72% và u cơ mỡ mạch chứa mỡ ở 51%."
],
"ref": "35292049",
"quote": "Typical TSC findings were present in many patients: kidney cysts (72%), kidney fat-containing angiomyolipomas (51%), kidney lipid-poor angiomyolipomas (27%), liver angiomyolipomas (19%), and lung nodules thought to represent multifocal micronodular pneumocyte hyperplasia (MMPH) (18%)."
},
{
"kind": "epi",
"text": [
"Multiple fetal cardiac masses mean rhabdomyomas and call for a search for tuberous sclerosis.",
"Nhiều khối ở tim thai là u cơ vân và cần tìm xơ cứng củ."
],
"ref": "41123646",
"quote": "Multiple lesions are pathognomonic for rhabdomyomas and prompt evaluation for tuberous sclerosis."
},
{
"kind": "ddx",
"text": [
"Focal cortical dysplasia without TSC, congenital CMV with periventricular calcification, subependymal heterotopia, other intraventricular tumours near the foramen of Monro.",
"Loạn sản vỏ não khu trú không do xơ cứng củ, nhiễm CMV bẩm sinh có vôi hóa quanh não thất, lạc chỗ chất xám dưới màng não thất, các u trong não thất khác gần lỗ Monro."
]
}
],
"see": []
},
{
"id": "demyelination",
"region": "neuro",
"urgent": 2,
"name": [
"Multiple sclerosis and MOG antibody disease in children",
"Xơ cứng rải rác và bệnh kháng thể MOG ở trẻ em"
],
"also": "xơ cứng rải rác; MOGAD; kháng thể MOG; viêm não tủy rải rác cấp; viêm thần kinh thị; bệnh mất myelin; tiêu chuẩn McDonald",
"fig": "pediatric multiple sclerosis MOGAD MRI",
"variants": [
{
"id": "ms",
"exam": "mr-brain",
"name": [
"Pattern suggesting multiple sclerosis",
"Hình ảnh gợi ý xơ cứng rải rác"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI and susceptibility-weighted sequences, before and after contrast.",
"Chuỗi T1, T2, FLAIR, DWI và nhạy từ, trước và sau tiêm thuốc."
],
"white": [
"{n} ovoid T2 and FLAIR lesions, {periventricular, juxtacortical and infratentorial|periventricular and juxtacortical}, some perpendicular to the ventricles; {some low on T1 (black holes)|none low on T1}; {some enhancing and some not|none enhancing}.",
"{n} tổn thương hình bầu dục tăng tín hiệu T2 và FLAIR, {quanh não thất, cạnh vỏ và dưới lều|quanh não thất và cạnh vỏ}, một số vuông góc với não thất; {một số giảm tín hiệu T1 (lỗ đen)|không có tổn thương giảm tín hiệu T1}; {có tổn thương ngấm thuốc và không ngấm thuốc cùng lúc|không có tổn thương ngấm thuốc}."
]
},
"drop": [],
"end": [
[
"Demyelinating lesions {that fulfil|that do not yet fulfil} dissemination in space and time, suggesting multiple sclerosis. Spinal MRI and CSF oligoclonal bands.",
"Tổn thương mất myelin {đáp ứng|chưa đáp ứng} tiêu chuẩn lan tỏa theo không gian và thời gian, gợi ý xơ cứng rải rác. Chụp cộng hưởng từ cột sống và xét nghiệm dải oligoclonal dịch não tủy."
]
]
},
{
"id": "mogad",
"exam": "mr-brain",
"name": [
"Pattern suggesting MOG antibody disease",
"Hình ảnh gợi ý bệnh kháng thể MOG"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"white": [
"Large, fluffy, poorly marginated T2 and FLAIR lesions in the {subcortical white matter|cerebellar peduncles|brainstem} of both hemispheres.",
"Tổn thương tăng tín hiệu T2 và FLAIR lớn, dạng bông, bờ không rõ ở {chất trắng dưới vỏ|cuống tiểu não|thân não} hai bên."
],
"deep": [
"{Thalami and basal ganglia involved|Deep grey matter spared}{; leptomeningeal enhancement|}.",
"{Đồi thị và nhân nền bị tổn thương|Chất xám sâu không bị tổn thương}{; màng mềm ngấm thuốc|}."
]
},
"drop": [],
"end": [
[
"Pattern of acute disseminated encephalomyelitis, as seen in MOG antibody disease. Serum MOG antibody test.",
"Hình ảnh viêm não tủy rải rác cấp, như gặp trong bệnh kháng thể MOG. Xét nghiệm kháng thể MOG huyết thanh."
]
]
},
{
"id": "optic",
"exam": "mr-brain",
"name": [
"Optic neuritis",
"Viêm thần kinh thị"
],
"set": {
"technique": [
"Fat-suppressed T2 and post-contrast T1 of the orbits, with brain sequences.",
"Chuỗi T2 xóa mỡ và T1 sau tiêm thuốc vùng hốc mắt, kèm các chuỗi não."
],
"vessels": [
"{Both|Right|Left} optic nerve(s) swollen with high T2 signal and enhancement over {a long segment, more than half the nerve, with enhancement of the sheath (perineuritis)|a short segment}; chiasm {spared|involved}. Flow voids of the main arteries and venous sinuses preserved.",
"Thần kinh thị {hai bên|phải|trái} sưng, tăng tín hiệu T2 và ngấm thuốc trên {một đoạn dài, hơn nửa chiều dài, kèm ngấm thuốc bao thần kinh (viêm quanh thần kinh)|một đoạn ngắn}; giao thoa thị {không bị tổn thương|bị tổn thương}. Tín hiệu dòng chảy các động mạch chính và xoang tĩnh mạch bình thường."
]
},
"drop": [],
"end": [
[
"{Bilateral long-segment optic neuritis with perineuritis, typical of MOG antibody disease|Optic neuritis on the {right|left}}.",
"{Viêm thần kinh thị hai bên đoạn dài kèm viêm quanh thần kinh, điển hình bệnh kháng thể MOG|Viêm thần kinh thị bên {phải|trái}}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child or teenager with sudden visual loss, weakness, numbness, ataxia or encephalopathy, often after an infection.",
"Trẻ em hoặc thiếu niên mất thị lực đột ngột, yếu, tê, thất điều hoặc bệnh não, thường sau một đợt nhiễm trùng."
]
},
{
"kind": "cut",
"text": [
"Periventricular lesions were commoner in multiple sclerosis than in ADEM.",
"Tổn thương quanh não thất gặp nhiều hơn trong xơ cứng rải rác so với viêm não tủy rải rác cấp."
],
"ref": "19038851",
"quote": "Total lesion number did not differentiate ADEM from MS, but periventricular lesions were more frequent in children with MS."
},
{
"kind": "cut",
"text": [
"Two of three features (no diffuse bilateral pattern, black holes, two or more periventricular lesions) separate MS from ADEM.",
"Có hai trong ba đặc điểm (không có kiểu lan tỏa hai bên, có lỗ đen, từ hai tổn thương quanh não thất) giúp phân biệt xơ cứng rải rác với viêm não tủy rải rác cấp."
],
"ref": "19038851",
"quote": "any two of 1) absence of a diffuse bilateral lesion pattern, 2) presence of black holes, and 3) presence of two or more periventricular lesions"
},
{
"kind": "trap",
"text": [
"The McDonald criteria should not be applied to children with ADEM.",
"Không áp dụng tiêu chuẩn McDonald cho trẻ bị viêm não tủy rải rác cấp."
],
"ref": "30697581",
"quote": "These criteria can also be applied in children aged <12 years without encephalopathy but not in children with ADEM."
},
{
"kind": "epi",
"text": [
"MOG antibody disease usually presents as ADEM, optic neuritis or transverse myelitis.",
"Bệnh kháng thể MOG thường biểu hiện bằng viêm não tủy rải rác cấp, viêm thần kinh thị hoặc viêm tủy ngang."
],
"ref": "36706773",
"quote": "According to our proposed criteria, MOGAD is typically associated with acute disseminated encephalomyelitis, optic neuritis, or transverse myelitis, and is less commonly associated with cerebral cortical encephalitis, brainstem presentations, or cerebellar presentations."
},
{
"kind": "next",
"text": [
"Confirm MOG antibody disease with a cell-based antibody assay.",
"Xác định bệnh kháng thể MOG bằng xét nghiệm kháng thể trên tế bào."
],
"ref": "36706773",
"quote": "MOGAD can present as either a monophasic or relapsing disease course, and MOG-IgG cell-based assays are important for diagnostic accuracy."
},
{
"kind": "cut",
"text": [
"In children, deep grey matter lesions, leptomeningeal enhancement and bilateral optic nerve changes were commoner than in adults.",
"Ở trẻ em, tổn thương chất xám sâu, ngấm thuốc màng mềm và thay đổi thần kinh thị hai bên gặp nhiều hơn người lớn."
],
"ref": "39577549",
"quote": "Abnormal MRI scans showing involvement of deep grey matter, cortico-subcortical, periventricular lesions, leptomeningeal enhancement, H-shaped spinal cord lesions, and bilateral optic nerve abnormalities were more common in paediatric patients compared to adults."
},
{
"kind": "cut",
"text": [
"Bilateral, long-segment optic nerve signal with perineuritis points to MOG optic neuritis.",
"Tín hiệu thần kinh thị hai bên, đoạn dài, kèm viêm quanh thần kinh gợi ý viêm thần kinh thị do MOG."
],
"ref": "38783085",
"quote": "Bilateral involvement, disc swelling clinically and radiologically, and longitudinally extensive optic nerve hyperintensity with associated optic perineuritis on MRI are key characteristics that can help distinguish MOG-ON from optic neuritis due to other aetiologies."
},
{
"kind": "ddx",
"text": [
"Infectious encephalitis, aquaporin-4 neuromyelitis optica, CNS vasculitis, leukodystrophy, mitochondrial disease, lymphoma or haemophagocytic lymphohistiocytosis.",
"Viêm não nhiễm trùng, viêm tủy thị thần kinh do kháng thể aquaporin-4, viêm mạch hệ thần kinh trung ương, loạn dưỡng chất trắng, bệnh ty thể, lymphoma hoặc hội chứng thực bào máu."
]
}
],
"see": []
},
{
"id": "leukodystrophy",
"region": "neuro",
"urgent": 1,
"name": [
"Leukodystrophies and metabolic white matter disease",
"Loạn dưỡng chất trắng và bệnh chất trắng do chuyển hóa"
],
"also": "loạn dưỡng chất trắng; loạn dưỡng chất trắng thượng thận; ALD; loạn dưỡng chất trắng biến sắc; bệnh Alexander; hội chứng Leigh; bệnh ty thể; giảm myelin hóa",
"fig": "leukodystrophy MRI pattern children",
"variants": [
{
"id": "ald",
"exam": "mr-brain",
"name": [
"X-linked adrenoleukodystrophy",
"Loạn dưỡng chất trắng thượng thận liên kết X"
],
"set": {
"technique": [
"T1, T2, FLAIR and DWI, before and after contrast.",
"Chuỗi T1, T2, FLAIR và DWI, trước và sau tiêm thuốc."
],
"white": [
"Symmetric high T2 signal in the {parieto-occipital white matter and splenium|frontal white matter and genu}, with an enhancing leading edge; Loes score {n}.",
"Tăng tín hiệu T2 đối xứng ở {chất trắng đỉnh - chẩm và lồi thể chai|chất trắng trán và gối thể chai}, viền tiến triển ngấm thuốc; điểm Loes {n}."
]
},
"drop": [],
"end": [
[
"Cerebral adrenoleukodystrophy with active (enhancing) disease, Loes score {n}. Urgent referral for transplant assessment.",
"Loạn dưỡng chất trắng thượng thận thể não đang hoạt động (ngấm thuốc), điểm Loes {n}. Chuyển khẩn đánh giá ghép tế bào gốc."
]
]
},
{
"id": "mld",
"exam": "mr-brain",
"name": [
"Metachromatic leukodystrophy",
"Loạn dưỡng chất trắng biến sắc"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"white": [
"Symmetric confluent high T2 signal in the periventricular and deep white matter, posterior more than anterior, with a striped (tigroid) pattern and sparing of the U-fibres; no enhancement.",
"Tăng tín hiệu T2 đối xứng, hợp lưu ở chất trắng quanh não thất và chất trắng sâu, phía sau nhiều hơn phía trước, có dạng vằn (tigroid), không tổn thương sợi chữ U; không ngấm thuốc."
]
},
"drop": [],
"end": [
[
"Symmetric white matter disease suggesting metachromatic leukodystrophy. Arylsulfatase A activity.",
"Bệnh chất trắng đối xứng gợi ý loạn dưỡng chất trắng biến sắc. Đo hoạt tính arylsulfatase A."
]
]
},
{
"id": "alexander",
"exam": "mr-brain",
"name": [
"Alexander disease",
"Bệnh Alexander"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI/ADC and susceptibility-weighted sequences{, before and after contrast|, without contrast}.",
"Các chuỗi xung T1, T2, FLAIR, DWI/ADC và chuỗi nhạy từ{, trước và sau tiêm thuốc đối quang từ|, không tiêm thuốc}."
],
"white": [
"Extensive frontal-predominant white matter change with a periventricular rim that is bright on T1 and dark on T2.",
"Thay đổi chất trắng lan rộng ưu thế thùy trán, kèm viền quanh não thất tăng tín hiệu T1 và giảm tín hiệu T2."
],
"deep": [
"Basal ganglia and thalami abnormal; {brainstem involved|brainstem spared}; {enhancing periventricular and frontal structures|no enhancement}.",
"Nhân nền và đồi thị bất thường; {thân não bị tổn thương|thân não không bị tổn thương}; {ngấm thuốc vùng quanh não thất và thùy trán|không ngấm thuốc}."
]
},
"drop": [],
"end": [
[
"Pattern meeting MRI criteria for Alexander disease. GFAP genetic testing.",
"Hình ảnh đáp ứng tiêu chuẩn cộng hưởng từ của bệnh Alexander. Xét nghiệm gen GFAP."
]
]
},
{
"id": "leigh",
"exam": "mr-brain",
"name": [
"Leigh syndrome",
"Hội chứng Leigh"
],
"set": {
"technique": [
"T1, T2, FLAIR, DWI and MR spectroscopy.",
"Chuỗi T1, T2, FLAIR, DWI và cộng hưởng từ phổ."
],
"deep": [
"Symmetric high T2 signal in the {putamina and caudate nuclei|brainstem and periaqueductal grey|putamina, brainstem and dentate nuclei}{, with restricted diffusion|}.",
"Tăng tín hiệu T2 đối xứng ở {nhân bèo sẫm và nhân đuôi|thân não và chất xám quanh cống não|nhân bèo sẫm, thân não và nhân răng}{, kèm hạn chế khuếch tán|}."
],
"dwi": [
"MR spectroscopy: {lactate doublet at 1.3 ppm|no lactate}.",
"Cộng hưởng từ phổ: {có đỉnh kép lactate ở 1,3 ppm|không có lactate}."
]
},
"drop": [],
"end": [
[
"Symmetric deep grey matter lesions {with lactate|without lactate}, suggesting Leigh syndrome. Metabolic and genetic testing for mitochondrial disease.",
"Tổn thương chất xám sâu đối xứng {có lactate|không có lactate}, gợi ý hội chứng Leigh. Xét nghiệm chuyển hóa và gen bệnh ty thể."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child who loses skills, has worsening gait or behaviour, seizures or a large head; a boy with adrenal insufficiency; or a sibling of an affected child.",
"Trẻ mất kỹ năng đã có, dáng đi hoặc hành vi xấu dần, co giật hoặc đầu to; bé trai suy thượng thận; hoặc anh chị em của trẻ đã mắc bệnh."
]
},
{
"kind": "next",
"text": [
"The pattern of structures involved on MRI is often specific; read it systematically.",
"Kiểu phân bố tổn thương trên cộng hưởng từ thường đặc hiệu; cần đọc có hệ thống."
],
"ref": "19237705",
"quote": "The pattern of brain structures involved, as visualized by MRI, has proven to often have a high diagnostic specificity."
},
{
"kind": "trap",
"text": [
"In hypomyelination the T2 signal is milder than in other white matter disease.",
"Trong giảm myelin hóa, tăng tín hiệu T2 nhẹ hơn các bệnh chất trắng khác."
],
"ref": "19237705",
"quote": "In all types of pathology, the affected white matter is hyperintense on T2-weighted images, but, as a rule, the T2 hyperintensity is less marked in hypomyelination than in other pathologies."
},
{
"kind": "cut",
"text": [
"Cysts, enhancement and calcification narrow the diagnosis further.",
"Nang, ngấm thuốc và vôi hóa giúp thu hẹp chẩn đoán hơn nữa."
],
"ref": "19237705",
"quote": "Additional MRI features, such as white matter rarefaction, the presence of cysts, contrast enhancement, and the presence of calcifications, further narrow the diagnostic possibilities."
},
{
"kind": "epi",
"text": [
"In boys screened before symptoms, 60% already had brain lesions.",
"Ở các bé trai được sàng lọc trước khi có triệu chứng, 60% đã có tổn thương não."
],
"ref": "30902905",
"quote": "Sixty percent of patients (28/47) showed brain lesions (median Loes score of 3.0 points; range 0.5-11)."
},
{
"kind": "cut",
"text": [
"Most boys with cerebral adrenoleukodystrophy showed contrast enhancement.",
"Phần lớn bé trai bị loạn dưỡng chất trắng thượng thận thể não có ngấm thuốc."
],
"ref": "30902905",
"quote": "Seventy-nine percent of patients with CCALD (22/28) had contrast enhancement on first lesional or subsequent MRI."
},
{
"kind": "cut",
"text": [
"Metachromatic leukodystrophy showed posterior-predominant change and no enhancement.",
"Loạn dưỡng chất trắng biến sắc có tổn thương ưu thế phía sau và không ngấm thuốc."
],
"ref": "9127040",
"quote": "A posterior predominance of white matter abnormalities was noted in all cases."
},
{
"kind": "cut",
"text": [
"Four of five MRI criteria are needed to diagnose Alexander disease.",
"Cần bốn trong năm tiêu chuẩn cộng hưởng từ để chẩn đoán bệnh Alexander."
],
"ref": "11237983",
"quote": "Four of the five criteria had to be met for an MR imaging-based diagnosis."
},
{
"kind": "trap",
"text": [
"Symmetric basal ganglia lesions and a lactate peak are not specific to mitochondrial disease.",
"Tổn thương nhân nền đối xứng và đỉnh lactate không đặc hiệu cho bệnh ty thể."
],
"ref": "36813312",
"quote": "findings like symmetric basal ganglia lesions on MRI or a lactate peak on MRS are not specific"
},
{
"kind": "ddx",
"text": [
"Delayed myelination for age, periventricular leukomalacia, ADEM, congenital CMV, hypoxic-ischaemic injury, Canavan or Krabbe disease, vanishing white matter disease.",
"Chậm myelin hóa theo tuổi, nhuyễn hóa chất trắng quanh não thất, viêm não tủy rải rác cấp, nhiễm CMV bẩm sinh, tổn thương thiếu oxy - thiếu máu, bệnh Canavan hoặc Krabbe, bệnh chất trắng biến mất."
]
}
],
"see": []
},
{
"id": "child-ild",
"region": "chest",
"urgent": 1,
"name": [
"Interstitial lung disease in infants and children",
"Bệnh phổi kẽ ở nhũ nhi và trẻ em"
],
"also": "bệnh phổi kẽ trẻ em; chILD; tăng sản tế bào thần kinh nội tiết nhũ nhi; NEHI; rối loạn protein surfactant; ABCA3; tích tụ glycogen kẽ phổi; PIG",
"fig": "childhood interstitial lung disease CT NEHI",
"variants": [
{
"id": "nehi",
"exam": "ct-chest",
"name": [
"Neuroendocrine cell hyperplasia of infancy",
"Tăng sản tế bào thần kinh nội tiết nhũ nhi"
],
"set": {
"technique": [
"Thin-section CT without contrast, {with controlled ventilation|in quiet breathing}, low-dose protocol, with expiratory images.",
"CLVT lát mỏng không tiêm thuốc, {có kiểm soát thông khí|khi thở êm}, quy trình liều thấp, kèm ảnh thì thở ra."
],
"lungs": [
"Geographic ground-glass opacity, most marked in the right middle lobe and lingula{ and parahilar regions|}, with air trapping; no septal thickening or cysts.",
"Kính mờ dạng bản đồ, rõ nhất ở thùy giữa phổi phải và phân thùy lưỡi{ và vùng cạnh rốn phổi|}, kèm bẫy khí; không dày vách liên tiểu thùy hay nang."
]
},
"drop": [],
"end": [
[
"Pattern typical of neuroendocrine cell hyperplasia of infancy.",
"Hình ảnh điển hình của tăng sản tế bào thần kinh nội tiết nhũ nhi."
]
]
},
{
"id": "surfactant",
"exam": "ct-chest",
"name": [
"Surfactant protein disorder",
"Rối loạn protein surfactant"
],
"set": {
"technique": [
"Thin-section CT without contrast, low-dose protocol.",
"CLVT lát mỏng không tiêm thuốc, quy trình liều thấp."
],
"lungs": [
"Diffuse ground-glass opacity with interlobular septal thickening (crazy paving){, and thin-walled cysts|}.",
"Kính mờ lan tỏa kèm dày vách liên tiểu thùy (hình lát đá){, và các nang thành mỏng|}."
],
"bones": [
"{Pectus excavatum|Chest wall normal}.",
"{Lõm ngực|Thành ngực bình thường}."
]
},
"drop": [],
"end": [
[
"Diffuse lung disease suggesting a surfactant protein disorder{, with cysts|}. Genetic testing (SFTPB, SFTPC, ABCA3).",
"Bệnh phổi lan tỏa gợi ý rối loạn protein surfactant{, kèm nang|}. Xét nghiệm gen (SFTPB, SFTPC, ABCA3)."
]
]
},
{
"id": "pig",
"exam": "ct-chest",
"name": [
"Pulmonary interstitial glycogenosis",
"Tích tụ glycogen kẽ phổi"
],
"set": {
"technique": [
"Thin-section CT without contrast, low-dose protocol.",
"CLVT lát mỏng không tiêm thuốc, quy trình liều thấp."
],
"lungs": [
"Ground-glass opacity with {small cysts|septal thickening} in a newborn or young infant.",
"Kính mờ kèm {nang nhỏ|dày vách liên tiểu thùy} ở trẻ sơ sinh hoặc nhũ nhi nhỏ."
],
"mediastinum": [
"{Structural heart disease|Heart normal}; {signs of pulmonary hypertension|no sign of pulmonary hypertension}.",
"{Có bệnh tim cấu trúc|Tim bình thường}; {có dấu hiệu tăng áp phổi|không có dấu hiệu tăng áp phổi}."
]
},
"drop": [],
"end": [
[
"Diffuse lung disease in a young infant, possible pulmonary interstitial glycogenosis{, with heart disease|}. Echocardiography; biopsy if the diagnosis is needed.",
"Bệnh phổi lan tỏa ở nhũ nhi nhỏ, có thể tích tụ glycogen kẽ phổi{, kèm bệnh tim|}. Siêu âm tim; sinh thiết nếu cần chẩn đoán xác định."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An infant with fast breathing, crackles, low oxygen or failure to thrive that persists after common causes are excluded.",
"Nhũ nhi thở nhanh, ran nổ, thiếu oxy hoặc chậm tăng cân kéo dài sau khi đã loại trừ các nguyên nhân thường gặp."
]
},
{
"kind": "next",
"text": [
"Work-up includes echocardiography, controlled-ventilation HRCT, genetic tests and sometimes biopsy.",
"Đánh giá gồm siêu âm tim, CLVT độ phân giải cao có kiểm soát thông khí, xét nghiệm gen và đôi khi sinh thiết."
],
"ref": "23905526",
"quote": "The evaluation may include echocardiography, controlled ventilation high-resolution computed tomography, infant pulmonary function testing, bronchoscopy with bronchoalveolar lavage, genetic testing, and/or lung biopsy."
},
{
"kind": "next",
"text": [
"Refer infants with childhood ILD syndrome to a specialist once common causes are excluded.",
"Chuyển nhũ nhi có hội chứng bệnh phổi kẽ đến chuyên gia sau khi đã loại trừ nguyên nhân thường gặp."
],
"ref": "23905526",
"quote": "After common causes of DLD are excluded, neonates and infants with childhood ILD syndrome should be evaluated by a knowledgeable subspecialist."
},
{
"kind": "cut",
"text": [
"In NEHI, the right middle lobe and lingula were most often involved.",
"Trong NEHI, thùy giữa phổi phải và phân thùy lưỡi hay bị nhất."
],
"ref": "20028928",
"quote": "The right middle lobe and lingula were most commonly involved."
},
{
"kind": "cut",
"text": [
"CT diagnosed NEHI with a sensitivity of at least 78% and a specificity of 100%.",
"CLVT chẩn đoán NEHI với độ nhạy ít nhất 78% và độ đặc hiệu 100%."
],
"ref": "20028928",
"quote": "The sensitivity and specificity of CT in the diagnosis of neuroendocrine cell hyperplasia of infancy were at least 78% and 100%."
},
{
"kind": "cut",
"text": [
"Surfactant protein B deficiency showed diffuse ground glass and marked septal lines.",
"Thiếu protein surfactant B có kính mờ lan tỏa và đường vách rõ."
],
"ref": "11373919",
"quote": "Diffuse ground-glass opacity and markedly prominent interlobular septa suggesting alveolar proteinosis were present on early thin-section chest computed tomographic (CT) images."
},
{
"kind": "cut",
"text": [
"ABCA3 disease often showed ground glass, septal thickening, cysts and pectus excavatum.",
"Bệnh do ABCA3 thường có kính mờ, dày vách, nang và lõm ngực."
],
"ref": "18024538",
"quote": "CT scans commonly revealed ground-glass opacification, septal thickening, parenchymal cysts and pectus excavatum."
},
{
"kind": "epi",
"text": [
"Structural heart disease was present in 63% of infants with interstitial glycogenosis.",
"Bệnh tim cấu trúc gặp ở 63% nhũ nhi tích tụ glycogen kẽ phổi."
],
"ref": "30019520",
"quote": "Structural heart disease was present in 63% of patients."
},
{
"kind": "ddx",
"text": [
"Viral pneumonia or bronchiolitis, aspiration, pulmonary oedema from heart disease, bronchopulmonary dysplasia, Langerhans cell histiocytosis, hypersensitivity pneumonitis.",
"Viêm phổi hoặc viêm tiểu phế quản do virus, hít sặc, phù phổi do bệnh tim, loạn sản phế quản phổi, bệnh mô bào Langerhans, viêm phổi quá mẫn."
]
}
],
"see": []
},
{
"id": "pulmonary-embolism",
"region": "chest",
"urgent": 3,
"name": [
"Pulmonary embolism",
"Thuyên tắc phổi"
],
"also": "thuyên tắc phổi; tắc mạch phổi; nhồi máu phổi; chụp CLVT động mạch phổi; CTPA; huyết khối tĩnh mạch; catheter tĩnh mạch trung tâm",
"fig": "pulmonary embolism children CT pulmonary angiography",
"variants": [
{
"id": "central",
"exam": "ct-chest",
"name": [
"Central or lobar embolism",
"Thuyên tắc trung tâm hoặc thùy"
],
"set": {
"technique": [
"CT pulmonary angiography, bolus timed to the pulmonary artery, paediatric low-dose protocol.",
"Chụp CLVT động mạch phổi, định thời thuốc theo động mạch phổi, quy trình liều thấp cho trẻ em."
],
"mediastinum": [
"Filling defects in the {right|left|both} {main pulmonary artery|lobar pulmonary arteries}, extending to the {lower|upper} lobe branches; right ventricle {dilated, RV/LV ratio {ratio}|not dilated}{, septum bowed to the left|}.",
"Khuyết thuốc trong {động mạch phổi chính|các động mạch phổi thùy} {phải|trái|hai bên}, lan đến các nhánh thùy {dưới|trên}; thất phải {giãn, tỉ lệ thất phải/thất trái {ratio}|không giãn}{, vách liên thất cong sang trái|}."
]
},
"drop": [],
"end": [
[
"{Right|Left|Bilateral} pulmonary embolism{, with right ventricular strain|}. Tell the treating doctor at once.",
"Thuyên tắc phổi {phải|trái|hai bên}{, kèm quá tải thất phải|}. Báo ngay bác sĩ điều trị."
]
]
},
{
"id": "segmental",
"exam": "ct-chest",
"name": [
"Segmental embolism with infarct",
"Thuyên tắc phân thùy kèm nhồi máu"
],
"set": {
"technique": [
"CT pulmonary angiography, paediatric low-dose protocol.",
"Chụp CLVT động mạch phổi, quy trình liều thấp cho trẻ em."
],
"mediastinum": [
"Filling defect in the {anterior|posterior|lateral} segmental artery of the {right|left} {lower|upper} lobe; right ventricle not dilated.",
"Khuyết thuốc ở động mạch phân thùy {trước|sau|bên} thùy {dưới|trên} phổi {phải|trái}; thất phải không giãn."
],
"lungs": [
"{Wedge-shaped peripheral consolidation abutting the pleura in the same segment, in keeping with infarction|No infarct}.",
"{Đông đặc ngoại vi hình chêm sát màng phổi cùng phân thùy, phù hợp nhồi máu phổi|Không có nhồi máu}."
],
"pleura": [
"{Small effusion on the same side|No pleural effusion}.",
"{Tràn dịch màng phổi lượng ít cùng bên|Không tràn dịch màng phổi}."
]
},
"drop": [],
"end": [
[
"Segmental pulmonary embolism{ with a pulmonary infarct|}.",
"Thuyên tắc phổi phân thùy{ kèm nhồi máu phổi|}."
]
]
},
{
"id": "negative",
"exam": "ct-chest",
"name": [
"No embolism",
"Không có thuyên tắc"
],
"set": {
"technique": [
"CT pulmonary angiography, paediatric low-dose protocol; contrast in the pulmonary arteries {adequate to the segmental level|limited beyond the segmental level}.",
"Chụp CLVT động mạch phổi, quy trình liều thấp cho trẻ em; thuốc trong động mạch phổi {đủ đến mức phân thùy|hạn chế sau mức phân thùy}."
],
"lungs": [
"{No consolidation|Consolidation of the {right|left} lower lobe}.",
"{Không có đông đặc|Đông đặc thùy dưới phổi {phải|trái}}."
]
},
"drop": [],
"end": [
[
"No pulmonary embolism to the segmental level{|; pneumonia explains the symptoms}.",
"Không có thuyên tắc phổi đến mức phân thùy{|; viêm phổi giải thích triệu chứng}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A teenager or child with sudden chest pain, breathlessness, low oxygen or a fast heart rate, often with a central line, recent surgery, immobility, oestrogen use or a clotting disorder.",
"Thiếu niên hoặc trẻ em đau ngực đột ngột, khó thở, thiếu oxy hoặc tim nhanh, thường có catheter tĩnh mạch trung tâm, mới phẫu thuật, bất động, dùng estrogen hoặc rối loạn đông máu."
]
},
{
"kind": "epi",
"text": [
"Almost all children with embolism had risk factors, most often immobility, a central line or recent surgery.",
"Hầu hết trẻ bị thuyên tắc phổi có yếu tố nguy cơ, hay gặp nhất là bất động, catheter tĩnh mạch trung tâm hoặc mới phẫu thuật."
],
"ref": "18564359",
"quote": "Risk factors for thromboembolism were present in 54 patients (96.4%); most commonly immobility (58.9%), central venous line (35.7%) and recent surgery (28.6%)."
},
{
"kind": "next",
"text": [
"With no risk factors, a positive CT pulmonary angiogram is unlikely; weigh the indication.",
"Khi không có yếu tố nguy cơ, CLVT động mạch phổi khó có kết quả dương tính; cần cân nhắc chỉ định."
],
"ref": "22106353",
"quote": "It is unlikely for CT pulmonary angiography results to be positive for PE in children with no thromboembolic risk factors."
},
{
"kind": "cut",
"text": [
"Two or more risk factors gave 89% sensitivity and 94% specificity for a positive study.",
"Từ hai yếu tố nguy cơ trở lên cho độ nhạy 89% và độ đặc hiệu 94% với kết quả dương tính."
],
"ref": "22106353",
"quote": "With use of two or more risk factors as the clinical threshold, the sensitivity of a positive PE result was 89% (32 of 36 patients), and the specificity was 94% (180 of 191 patients)."
},
{
"kind": "trap",
"text": [
"The adult Wells score was only 60% specific in children.",
"Thang điểm Wells của người lớn chỉ có độ đặc hiệu 60% ở trẻ em."
],
"ref": "27567411",
"quote": "The Wells criteria demonstrated a sensitivity and specificity of 86% and 60%, respectively."
},
{
"kind": "trap",
"text": [
"Subsegmental arteries were hard to assess in most children.",
"Động mạch dưới phân thùy khó đánh giá ở phần lớn trẻ."
],
"ref": "19380547",
"quote": "All pulmonary CTA studies were technically successful in visualizing arteries to the level of segmental pulmonary arteries, but the evaluation of subsegmental pulmonary arteries was limited in 78 (80%) examinations."
},
{
"kind": "cut",
"text": [
"Wedge-shaped peripheral consolidation should prompt a careful search for embolism.",
"Đông đặc ngoại vi hình chêm cần tìm kỹ thuyên tắc phổi."
],
"ref": "19847415",
"quote": "The identification of a wedge-shaped peripheral consolidation in children should alert radiologists to carefully evaluate for concurrent PE."
},
{
"kind": "next",
"text": [
"Deep vein thrombosis coexisted in more than half, mostly in the legs.",
"Hơn một nửa có kèm huyết khối tĩnh mạch sâu, chủ yếu ở chân."
],
"ref": "18564359",
"quote": "Concurrent deep vein thrombosis was confirmed in 31 patients (55.4%), predominantly lower limb."
},
{
"kind": "ddx",
"text": [
"Mixing artefact from unopacified blood, pneumonia, pleuritis, pneumothorax, myocarditis or pericarditis, chest wall pain.",
"Nhiễu ảnh do trộn máu chưa ngấm thuốc, viêm phổi, viêm màng phổi, tràn khí màng phổi, viêm cơ tim hoặc viêm màng ngoài tim, đau thành ngực."
]
}
],
"see": []
},
{
"id": "cardiomyopathy",
"region": "heart",
"urgent": 2,
"name": [
"Cardiomyopathy in children",
"Bệnh cơ tim ở trẻ em"
],
"also": "bệnh cơ tim giãn; bệnh cơ tim phì đại; bệnh cơ tim hạn chế; cơ tim không đặc; ngấm thuốc muộn; LGE; suy tim trẻ em",
"fig": "pediatric cardiomyopathy cardiac MRI late gadolinium",
"variants": [
{
"id": "dilated",
"exam": "echo",
"name": [
"Dilated cardiomyopathy",
"Bệnh cơ tim giãn"
],
"set": {
"chambers": [
"Left ventricle dilated and globular, LVEDD {lv} mm (Z-score {z}); left atrium dilated.",
"Thất trái giãn, hình cầu, LVEDD {lv} mm (Z-score {z}); nhĩ trái giãn."
],
"valves": [
"{Moderate|Mild} functional mitral regurgitation.",
"Hở van hai lá cơ năng {vừa|nhẹ}."
],
"function": [
"Left ventricular ejection fraction {ef}%, global hypokinesia; {no apical thrombus|apical thrombus {size} mm}.",
"Phân suất tống máu thất trái {ef}%, giảm động toàn bộ; {không có huyết khối mỏm|huyết khối mỏm tim {size} mm}."
]
},
"drop": [],
"end": [
[
"Dilated cardiomyopathy with reduced function, ejection fraction {ef}%{|, with apical thrombus}. Look for a cause (myocarditis, anomalous coronary artery, metabolic or genetic).",
"Bệnh cơ tim giãn, giảm chức năng, phân suất tống máu {ef}%{|, kèm huyết khối mỏm}. Tìm nguyên nhân (viêm cơ tim, bất thường động mạch vành, chuyển hóa hoặc di truyền)."
]
]
},
{
"id": "hypertrophic",
"exam": "echo",
"name": [
"Hypertrophic cardiomyopathy",
"Bệnh cơ tim phì đại"
],
"set": {
"chambers": [
"{Asymmetric septal|Concentric} left ventricular hypertrophy, maximal wall thickness {thick} mm (Z-score {z}) in the {basal septum|mid septum|apex}; cavity small.",
"Phì đại thất trái {không đối xứng ở vách|đồng tâm}, bề dày thành tối đa {thick} mm (Z-score {z}) ở {vách đáy|vách giữa|mỏm}; buồng tim nhỏ."
],
"outflow": [
"{Systolic anterior motion of the mitral valve with left ventricular outflow obstruction, peak gradient {pg} mmHg|No outflow obstruction at rest}.",
"{Di động ra trước thì tâm thu của van hai lá, tắc nghẽn đường ra thất trái, chênh áp tối đa {pg} mmHg|Không tắc nghẽn đường ra lúc nghỉ}."
],
"function": [
"Ejection fraction {ef}%, impaired relaxation.",
"Phân suất tống máu {ef}%, rối loạn thư giãn."
]
},
"drop": [],
"end": [
[
"Hypertrophic cardiomyopathy{, with outflow obstruction|, non-obstructive}. Cardiac MRI and family screening.",
"Bệnh cơ tim phì đại{, có tắc nghẽn đường ra|, không tắc nghẽn}. Chụp cộng hưởng từ tim và sàng lọc gia đình."
]
]
},
{
"id": "lge",
"exam": "mr-heart",
"name": [
"Cardiac MRI with late enhancement",
"Cộng hưởng từ tim có ngấm thuốc muộn"
],
"set": {
"technique": [
"Cine SSFP, T2-weighted, T1 and T2 mapping and late gadolinium enhancement.",
"Cine SSFP, T2, bản đồ T1 và T2, và ngấm gadolinium muộn."
],
"myocardium": [
"{Patchy mid-wall enhancement in the hypertrophied septum and at the right ventricular insertion points, about {pct}% of the left ventricular mass|Linear mid-wall septal enhancement|No late enhancement}; native T1 {raised|normal}.",
"{Ngấm thuốc dạng mảng giữa thành ở vách phì đại và các điểm bám thất phải, khoảng {pct}% khối cơ thất trái|Ngấm thuốc dạng dải giữa thành ở vách|Không ngấm thuốc muộn}; T1 gốc {tăng|bình thường}."
]
},
"drop": [],
"end": [
[
"{Myocardial scar in hypertrophic cardiomyopathy, about {pct}% of the left ventricle|Mid-wall scar as seen in dilated cardiomyopathy|No myocardial scar}. Scar burden adds to sudden death risk assessment.",
"{Sẹo cơ tim trong bệnh cơ tim phì đại, khoảng {pct}% thất trái|Sẹo giữa thành như gặp trong bệnh cơ tim giãn|Không có sẹo cơ tim}. Gánh nặng sẹo góp phần đánh giá nguy cơ đột tử."
]
]
},
{
"id": "lvnc",
"exam": "mr-heart",
"name": [
"Left ventricular non-compaction",
"Cơ tim thất trái không đặc"
],
"set": {
"myocardium": [
"Prominent trabeculation with deep recesses in the {apical and lateral|apical} segments, non-compacted to compacted ratio {ratio} in diastole; {no late enhancement|late enhancement present}.",
"Bè cơ nổi rõ với hốc sâu ở các phân đoạn {mỏm và thành bên|mỏm}, tỉ lệ lớp không đặc/lớp đặc {ratio} thì tâm trương; {không ngấm thuốc muộn|có ngấm thuốc muộn}."
],
"ventricles": [
"Left ventricular end-diastolic volume {vol} ml/m2, ejection fraction {ef}% ({normal|reduced}).",
"Thể tích cuối tâm trương thất trái {vol} ml/m2, phân suất tống máu {ef}% ({bình thường|giảm})."
]
},
"drop": [],
"end": [
[
"Prominent left ventricular trabeculation{ with normal function and no scar, possibly a normal variant| with reduced function, in keeping with non-compaction cardiomyopathy}.",
"Bè cơ thất trái nổi rõ{, chức năng bình thường và không có sẹo, có thể là biến thể bình thường|, giảm chức năng, phù hợp bệnh cơ tim không đặc}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with breathlessness, poor feeding, fainting, palpitations, a murmur, an abnormal ECG, or a relative with cardiomyopathy or sudden death.",
"Trẻ khó thở, bú kém, ngất, hồi hộp, có tiếng thổi, điện tim bất thường, hoặc có người thân bị bệnh cơ tim hay đột tử."
]
},
{
"kind": "epi",
"text": [
"Dilated cardiomyopathy was 51% and hypertrophic 42% of childhood cases.",
"Bệnh cơ tim giãn chiếm 51% và phì đại 42% số ca ở trẻ em."
],
"ref": "12711739",
"quote": "When categorized according to type, dilated cardiomyopathy made up 51 percent of the cases, hypertrophic cardiomyopathy 42 percent, and restrictive or other types 3 percent; 4 percent were unspecified."
},
{
"kind": "epi",
"text": [
"Incidence was far higher in infants under one year.",
"Tỉ lệ mới mắc cao hơn nhiều ở trẻ dưới một tuổi."
],
"ref": "12711739",
"quote": "The incidence was significantly higher among infants younger than 1 year old than among children and adolescents who were 1 to 18 years old (8.34 vs. 0.70 per 100,000, P<0.001)."
},
{
"kind": "trap",
"text": [
"Nearly 40% of children with symptomatic cardiomyopathy need a transplant or die within two years.",
"Gần 40% trẻ bị bệnh cơ tim có triệu chứng phải ghép tim hoặc tử vong trong hai năm."
],
"ref": "31132865",
"quote": "nearly 40% of children who present with symptomatic cardiomyopathy undergo a heart transplantation or die within the first 2 years after diagnosis"
},
{
"kind": "cut",
"text": [
"Late enhancement of 10% or more of the myocardium raised the risk of sudden death.",
"Ngấm thuốc muộn từ 10% khối cơ tim trở lên làm tăng nguy cơ đột tử."
],
"ref": "39320884",
"quote": "Patients with 10% or more LGE, relative to total myocardium, had a higher risk of SCD (unadjusted hazard ratio [HR], 2.19; 95% CI, 1.59-3.02; P < .001)."
},
{
"kind": "cut",
"text": [
"Dilated cardiomyopathy may show linear mid-wall enhancement; hypertrophic shows patchy enhancement and at the insertion points.",
"Bệnh cơ tim giãn có thể ngấm thuốc dạng dải giữa thành; bệnh phì đại ngấm thuốc dạng mảng và ở các điểm bám."
],
"ref": "26718199",
"quote": "Idiopathic dilated cardiomyopathy can have a linear mid-myocardial pattern, while hypertrophic cardiomyopathy can have fine, patchy enhancement in hypertrophied and non-hypertrophied segments as well as right ventricular insertion points."
},
{
"kind": "next",
"text": [
"Any late enhancement carries a poorer prognosis, whatever the cause.",
"Có ngấm thuốc muộn là tiên lượng xấu hơn, bất kể nguyên nhân."
],
"ref": "26718199",
"quote": "Regardless of the etiology, presence of LGE is associated with a poor prognosis."
},
{
"kind": "trap",
"text": [
"Non-compaction criteria were met by many people, so many cases may be normal variants.",
"Nhiều người đáp ứng tiêu chuẩn cơ tim không đặc, nên nhiều trường hợp có thể là biến thể bình thường."
],
"ref": "32997774",
"quote": "However, it does suggest that many of the cases might be normal anatomic variants."
},
{
"kind": "ddx",
"text": [
"Myocarditis, anomalous left coronary artery from the pulmonary artery, athlete's heart, hypertension, storage disease (Pompe, Fabry, Danon), tachycardia-induced cardiomyopathy.",
"Viêm cơ tim, động mạch vành trái xuất phát bất thường từ động mạch phổi, tim vận động viên, tăng huyết áp, bệnh tích tụ (Pompe, Fabry, Danon), bệnh cơ tim do nhịp nhanh."
]
}
],
"see": []
},
{
"id": "knee-injury",
"region": "msk",
"urgent": 1,
"name": [
"Adolescent knee injuries",
"Chấn thương gối ở thiếu niên"
],
"also": "đứt dây chằng chéo trước; bong gai chày; rách sụn chêm; sụn chêm hình đĩa; trật xương bánh chè; dây chằng bánh chè - đùi trong; MPFL; chấn thương thể thao",
"fig": "adolescent knee MRI ACL patellar dislocation",
"variants": [
{
"id": "acl",
"exam": "mr-knee",
"name": [
"Anterior cruciate ligament tear",
"Đứt dây chằng chéo trước"
],
"set": {
"cruciate": [
"Anterior cruciate ligament {completely torn, fibres discontinuous|partly torn} at the {mid substance|femoral attachment}; posterior cruciate ligament intact.",
"Dây chằng chéo trước {đứt hoàn toàn, các sợi mất liên tục|đứt một phần} ở {đoạn giữa|chỗ bám xương đùi}; dây chằng chéo sau nguyên vẹn."
],
"marrow": [
"Bone bruises of the lateral femoral condyle and posterolateral tibial plateau; growth plates open.",
"Đụng dập xương lồi cầu ngoài xương đùi và mâm chày sau ngoài; sụn tăng trưởng còn mở."
],
"menisci": [
"{Tear of the posterior horn of the {lateral|medial} meniscus|Menisci intact}.",
"{Rách sừng sau sụn chêm {ngoài|trong}|Sụn chêm nguyên vẹn}."
],
"joint": [
"Joint effusion{ (haemarthrosis)|}.",
"Tràn dịch khớp{ (tràn máu khớp)|}."
]
},
"drop": [],
"end": [
[
"{Complete|Partial} tear of the anterior cruciate ligament{, with a meniscal tear|}.",
"Đứt dây chằng chéo trước {hoàn toàn|một phần}{, kèm rách sụn chêm|}."
]
]
},
{
"id": "spine",
"exam": "mr-knee",
"name": [
"Tibial spine avulsion",
"Bong gai chày"
],
"set": {
"cruciate": [
"Avulsion of the tibial spine with the anterior cruciate ligament attached, fragment {lifted anteriorly|non-displaced|completely displaced}, {d} mm.",
"Bong gai chày kèm chỗ bám dây chằng chéo trước, mảnh xương {nhấc lên phía trước|không di lệch|di lệch hoàn toàn}, {d} mm."
],
"menisci": [
"{Anterior horn of the {medial|lateral} meniscus trapped under the fragment|No meniscal entrapment}.",
"{Sừng trước sụn chêm {trong|ngoài} bị kẹt dưới mảnh xương|Không có kẹt sụn chêm}."
]
},
"drop": [],
"end": [
[
"Tibial spine avulsion fracture, {type II|type I|type III}{, with meniscal entrapment|}.",
"Gãy bong gai chày, {type II|type I|type III}{, kèm kẹt sụn chêm|}."
]
]
},
{
"id": "patella",
"exam": "mr-knee",
"name": [
"Lateral patellar dislocation",
"Trật xương bánh chè ra ngoài"
],
"set": {
"extensor": [
"Medial patellofemoral ligament torn at the {patellar|femoral} attachment; patella {laterally tilted|centred}{; trochlear dysplasia|; patella alta|}.",
"Dây chằng bánh chè - đùi trong đứt ở chỗ bám {xương bánh chè|xương đùi}; xương bánh chè {nghiêng ra ngoài|nằm giữa}{; loạn sản ròng rọc|; bánh chè cao|}."
],
"marrow": [
"Bone bruises of the medial patella and the lateral femoral condyle.",
"Đụng dập xương mặt trong xương bánh chè và lồi cầu ngoài xương đùi."
],
"cartilage": [
"{Osteochondral fracture of the medial patella, with a loose fragment {size} mm|Cartilage intact}.",
"{Gãy xương sụn mặt trong xương bánh chè, kèm mảnh rời {size} mm|Sụn khớp nguyên vẹn}."
],
"joint": [
"Joint effusion.",
"Tràn dịch khớp."
]
},
"drop": [],
"end": [
[
"Recent lateral patellar dislocation with medial patellofemoral ligament tear{, and an osteochondral fragment|}.",
"Trật xương bánh chè ra ngoài gần đây, đứt dây chằng bánh chè - đùi trong{, kèm mảnh xương sụn|}."
]
]
},
{
"id": "discoid",
"exam": "mr-knee",
"name": [
"Discoid lateral meniscus",
"Sụn chêm ngoài hình đĩa"
],
"set": {
"menisci": [
"Lateral meniscus {disc-shaped, covering the whole lateral plateau (complete)|enlarged, covering part of the plateau (incomplete)} on {n} consecutive sagittal slices{, with a tear|}{, displaced|}.",
"Sụn chêm ngoài {hình đĩa, che toàn bộ mâm chày ngoài (hoàn toàn)|to, che một phần mâm chày (không hoàn toàn)} trên {n} lát cắt dọc liên tiếp{, có rách|}{, di lệch|}."
]
},
"drop": [],
"end": [
[
"{Complete|Incomplete} discoid lateral meniscus{, torn|}.",
"Sụn chêm ngoài hình đĩa {hoàn toàn|không hoàn toàn}{, có rách|}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"An adolescent with a twisting or sports injury, a pop, rapid swelling, giving way, locking, or a kneecap that moved out of place.",
"Thiếu niên chấn thương xoắn vặn hoặc khi chơi thể thao, nghe tiếng bựt, sưng nhanh, khuỵu gối, kẹt khớp hoặc xương bánh chè trật khỏi chỗ."
]
},
{
"kind": "epi",
"text": [
"A meniscal tear was found with 69.3% of acute cruciate tears.",
"Rách sụn chêm gặp ở 69,3% trường hợp đứt dây chằng chéo trước cấp."
],
"ref": "21415686",
"quote": "The prevalence of meniscus tear was 69.3%."
},
{
"kind": "trap",
"text": [
"MRI was only 58.6% sensitive for characterising meniscal tears.",
"Cộng hưởng từ chỉ có độ nhạy 58,6% khi xác định rách sụn chêm."
],
"ref": "21415686",
"quote": "Further, MRI had a sensitivity of 58.6% and a specificity of 91.3% in characterizing meniscus tears."
},
{
"kind": "cut",
"text": [
"Meniscal entrapment was seen in 48% of type III tibial spine fractures.",
"Kẹt sụn chêm gặp ở 48% gãy bong gai chày type III."
],
"ref": "24992346",
"quote": "Forty-eight percent of type III fractures had entrapment, whereas 12% showed meniscal tears."
},
{
"kind": "trap",
"text": [
"Patellar dislocation was not suspected clinically before MRI in 73%.",
"Trật xương bánh chè không được nghi ngờ trên lâm sàng trước khi chụp cộng hưởng từ ở 73%."
],
"ref": "8517287",
"quote": "Patellar dislocation was not clinically suspected before imaging in 19 (73%) of these 26 patients"
},
{
"kind": "cut",
"text": [
"Look for bruises of the patella and lateral condyle and a medial patellofemoral ligament tear.",
"Tìm đụng dập xương bánh chè và lồi cầu ngoài, và đứt dây chằng bánh chè - đùi trong."
],
"ref": "26860094",
"quote": "Associated injuries are bone bruises of the patella and lateral femoral condyle, tears of the medial retinaculum that include the medial patellofemoral ligament (MPFL), tears of the vastus medialis obliquus muscle, injuries of articular cartilage, and intra-articular bodies."
},
{
"kind": "next",
"text": [
"Report predisposing factors: trochlear dysplasia, patellar tilt, patella alta and a lateral tibial tuberosity.",
"Ghi các yếu tố thuận lợi: loạn sản ròng rọc, xương bánh chè nghiêng, bánh chè cao và lồi củ chày lệch ngoài."
],
"ref": "26860094",
"quote": "Many predisposing conditions have been described, including trochlear dysplasia, excessive lateral patellar tilt, patella alta and lateralization of the tibial tuberosity."
},
{
"kind": "epi",
"text": [
"Discoid meniscus is the commonest meniscal variant in children.",
"Sụn chêm hình đĩa là biến thể sụn chêm thường gặp nhất ở trẻ em."
],
"ref": "11880735",
"quote": "The discoid meniscus is the most common abnormal meniscal variant in children."
},
{
"kind": "ddx",
"text": [
"Osteochondritis dissecans, physeal fracture of the distal femur or proximal tibia, Osgood-Schlatter disease, Sinding-Larsen-Johansson syndrome, septic arthritis, tumour.",
"Viêm xương sụn bóc tách, gãy sụn tăng trưởng đầu dưới xương đùi hoặc đầu trên xương chày, bệnh Osgood-Schlatter, hội chứng Sinding-Larsen-Johansson, viêm khớp nhiễm khuẩn, u."
]
}
],
"see": []
},
{
"id": "oesophagus",
"region": "gi",
"urgent": 1,
"name": [
"Oesophageal disorders in children",
"Bệnh thực quản ở trẻ em"
],
"also": "co thắt tâm vị; achalasia; hẹp thực quản do bỏng hóa chất; viêm thực quản tăng bạch cầu ái toan; thoát vị hoành qua khe thực quản; dạ dày trong lồng ngực; khó nuốt",
"fig": "achalasia children barium esophagram",
"variants": [
{
"id": "achalasia",
"exam": "fl-ugi",
"name": [
"Achalasia",
"Co thắt tâm vị (achalasia)"
],
"set": {
"oesophagus": [
"Oesophagus dilated to {d} mm with retained fluid and food; tapering beak-like narrowing at the gastro-oesophageal junction; {absent|weak, non-propulsive} peristalsis.",
"Thực quản giãn {d} mm, ứ đọng dịch và thức ăn; hẹp thon nhọn dạng mỏ chim ở chỗ nối dạ dày - thực quản; nhu động {mất|yếu, không đẩy được}."
],
"junction": [
"Contrast passes into the stomach only in a thin stream; barium column height {len} mm at 1 minute and {len2} mm at 5 minutes on the timed study.",
"Thuốc chỉ qua dạ dày thành dòng mảnh; chiều cao cột barium {len} mm ở phút 1 và {len2} mm ở phút 5 trên chụp định thời."
]
},
"drop": [],
"end": [
[
"Appearances of achalasia. Oesophageal manometry to confirm and classify.",
"Hình ảnh co thắt tâm vị. Đo áp lực thực quản để xác định và phân loại."
]
]
},
{
"id": "eoe",
"exam": "fl-ugi",
"name": [
"Eosinophilic oesophagitis",
"Viêm thực quản tăng bạch cầu ái toan"
],
"set": {
"oesophagus": [
"{Narrow-calibre oesophagus over a long segment|Fixed concentric rings (ringed oesophagus)|Short smooth stricture in the {upper|mid|lower} oesophagus}{, with fine mucosal irregularity|}.",
"{Thực quản khẩu kính nhỏ trên một đoạn dài|Các vòng đồng tâm cố định (thực quản dạng vòng)|Đoạn hẹp ngắn, nhẵn ở thực quản {trên|giữa|dưới}}{, kèm niêm mạc không đều mịn|}."
]
},
"drop": [],
"end": [
[
"{Narrow-calibre oesophagus|Ringed oesophagus|Oesophageal stricture} that may fit eosinophilic oesophagitis. A normal study does not exclude it; endoscopy with biopsy.",
"{Thực quản khẩu kính nhỏ|Thực quản dạng vòng|Hẹp thực quản} có thể phù hợp viêm thực quản tăng bạch cầu ái toan. Kết quả bình thường không loại trừ bệnh; nội soi sinh thiết."
]
]
},
{
"id": "caustic",
"exam": "fl-ugi",
"name": [
"Caustic stricture",
"Hẹp thực quản do bỏng hóa chất"
],
"set": {
"oesophagus": [
"{Long|Short} irregular stricture of the {upper|mid|lower} oesophagus, {len} mm long, narrowest calibre {d} mm, with dilatation above{; no leak|; contrast leak}.",
"Đoạn hẹp không đều {dài|ngắn} ở thực quản {trên|giữa|dưới}, dài {len} mm, khẩu kính hẹp nhất {d} mm, giãn phía trên{; không rò thuốc|; có rò thuốc}."
]
},
"drop": [],
"end": [
[
"Caustic oesophageal stricture{, no perforation|, with a leak}. Plan for dilatation.",
"Hẹp thực quản do bỏng hóa chất{, không thủng|, có rò}. Lên kế hoạch nong."
]
]
},
{
"id": "hiatal",
"exam": "fl-ugi",
"name": [
"Hiatus hernia",
"Thoát vị khe thực quản"
],
"set": {
"junction": [
"{Gastro-oesophageal junction and part of the stomach above the diaphragm (sliding hiatus hernia)|Most of the stomach lying in the chest through a wide hiatus}{, with reflux|}.",
"{Chỗ nối dạ dày - thực quản và một phần dạ dày nằm trên cơ hoành (thoát vị trượt)|Phần lớn dạ dày nằm trong lồng ngực qua khe rộng}{, kèm trào ngược|}."
],
"stomach": [
"Stomach {normally oriented|rotated, with organo-axial volvulus}.",
"Dạ dày {hướng bình thường|xoay, kèm xoắn theo trục cơ quan}."
]
},
"drop": [],
"end": [
[
"{Sliding hiatus hernia|Intrathoracic stomach}{, with reflux|}{|, with volvulus}.",
"{Thoát vị khe thực quản thể trượt|Dạ dày trong lồng ngực}{, kèm trào ngược|}{|, kèm xoắn}."
]
]
}
],
"notes": [
{
"kind": "ctx",
"text": [
"A child with difficulty swallowing, food sticking, vomiting undigested food, weight loss or chest pain; after swallowing a household cleaner or battery acid.",
"Trẻ khó nuốt, thức ăn bị mắc, nôn ra thức ăn chưa tiêu, sụt cân hoặc đau ngực; sau khi nuốt chất tẩy rửa hoặc axit ắc quy."
]
},
{
"kind": "epi",
"text": [
"Achalasia is a failure of the lower sphincter to relax and is rare in children.",
"Co thắt tâm vị là tình trạng cơ thắt dưới không giãn và hiếm gặp ở trẻ em."
],
"ref": "24748917",
"quote": "Achalasia is an esophageal motility disorder characterized by failure of lower esophageal sphincter (LES) relaxation and is rare in children."
},
{
"kind": "next",
"text": [
"Diagnosis rests on barium swallow and manometry.",
"Chẩn đoán dựa vào chụp thực quản barium và đo áp lực thực quản."
],
"ref": "24748917",
"quote": "Definitive diagnosis is made with barium swallow study and esophageal manometry."
},
{
"kind": "cut",
"text": [
"A timed barium study measures emptying and can follow treatment.",
"Chụp barium định thời đo khả năng tháo rỗng và dùng để theo dõi điều trị."
],
"ref": "39317828",
"quote": "TBE can be used to diagnose achalasia and assess treatment response."
},
{
"kind": "trap",
"text": [
"The barium study is often normal in eosinophilic oesophagitis.",
"Chụp barium thường bình thường trong viêm thực quản tăng bạch cầu ái toan."
],
"ref": "27010937",
"quote": "Barium swallow study is frequently normal in pediatric EoE."
},
{
"kind": "cut",
"text": [
"Narrow calibre was the finding that best matched endoscopy.",
"Khẩu kính nhỏ là dấu hiệu tương hợp tốt nhất với nội soi."
],
"ref": "27010937",
"quote": "With the exception of narrow-caliber esophagus, our data show poor correlation between radiologic and endoscopic findings."
},
{
"kind": "epi",
"text": [
"About one in ten children after caustic ingestion developed a stricture.",
"Khoảng một trên mười trẻ sau nuốt chất ăn mòn bị hẹp thực quản."
],
"ref": "36878759",
"quote": "171/1,588 (10.8%) developed esophageal stricture."
},
{
"kind": "trap",
"text": [
"Strictures needed a median of 9 dilations.",
"Đoạn hẹp cần trung vị 9 lần nong."
],
"ref": "36878759",
"quote": "Patients underwent a median of 9 dilations (IQR 3, 20)."
},
{
"kind": "ddx",
"text": [
"Peptic stricture from reflux, anastomotic stricture after atresia repair, vascular ring, oesophageal foreign body, congenital oesophageal stenosis, extrinsic mediastinal mass.",
"Hẹp do trào ngược, hẹp miệng nối sau mổ teo thực quản, vòng mạch, dị vật thực quản, hẹp thực quản bẩm sinh, khối trung thất chèn ép."
]
}
],
"see": []
}
],
"refs": {
"34399110": {
"title": "Updated International Tuberous Sclerosis Complex Diagnostic Criteria and Surveillance and Management Recommendations.",
"authors": "Northrup H, Aronow ME, Bebin EM, et al.",
"journal": "Pediatr Neurol",
"year": "2021",
"doi": "10.1016/j.pediatrneurol.2021.07.011"
},
"18456692": {
"title": "Subependymal nodules, giant cell astrocytomas and the tuberous sclerosis complex: a population-based study.",
"authors": "O'Callaghan FJ, Martyn CN, Renowden S, et al.",
"journal": "Arch Dis Child",
"year": "2008",
"doi": "10.1136/adc.2007.125880"
},
"24507694": {
"title": "Surgical treatment of subependymal giant cell astrocytoma in tuberous sclerosis complex patients.",
"authors": "Kotulska K, Borkowska J, Roszkowski M, et al.",
"journal": "Pediatr Neurol",
"year": "2014",
"doi": "10.1016/j.pediatrneurol.2013.12.004"
},
"35292049": {
"title": "Prevalence of thoracoabdominal imaging findings in tuberous sclerosis complex.",
"authors": "Ritter DM, Fessler BK, Ebrahimi-Fakhari D, et al.",
"journal": "Orphanet J Rare Dis",
"year": "2022",
"doi": "10.1186/s13023-022-02277-x"
},
"41123646": {
"title": "Fetal cardiac masses.",
"authors": "Rathore B, Adamson ME, Berklite LE, et al.",
"journal": "Pediatr Radiol",
"year": "2025",
"doi": "10.1007/s00247-025-06431-y"
},
"19038851": {
"title": "Role of MRI in the differentiation of ADEM from MS in children.",
"authors": "Callen DJ, Shroff MM, Branson HM, et al.",
"journal": "Neurology",
"year": "2009",
"doi": "10.1212/01.wnl.0000338630.20412.45"
},
"30697581": {
"title": "Real-world validation of the 2017 McDonald criteria for pediatric MS.",
"authors": "Wong YYM, de Mol CL, van der Vuurst de Vries RM, et al.",
"journal": "Neurol Neuroimmunol Neuroinflamm",
"year": "2019",
"doi": "10.1212/NXI.0000000000000528"
},
"36706773": {
"title": "Diagnosis of myelin oligodendrocyte glycoprotein antibody-associated disease: International MOGAD Panel proposed criteria.",
"authors": "Banwell B, Bennett JL, Marignier R, et al.",
"journal": "Lancet Neurol",
"year": "2023",
"doi": "10.1016/S1474-4422(22)00431-8"
},
"39577549": {
"title": "MOGAD: A comprehensive review of clinicoradiological features, therapy and outcomes in 4699 patients globally.",
"authors": "Trewin BP, Brilot F, Reddel SW, et al.",
"journal": "Autoimmun Rev",
"year": "2025",
"doi": "10.1016/j.autrev.2024.103693"
},
"38783085": {
"title": "MOG antibody-associated optic neuritis.",
"authors": "Jeyakumar N, Lerch M, Dale RC, et al.",
"journal": "Eye (Lond)",
"year": "2024",
"doi": "10.1038/s41433-024-03108-y"
},
"19237705": {
"title": "Invited article: an MRI-based approach to the diagnosis of white matter disorders.",
"authors": "Schiffmann R, van der Knaap MS",
"journal": "Neurology",
"year": "2009",
"doi": "10.1212/01.wnl.0000343049.00540.c8"
},
"30902905": {
"title": "MRI brain lesions in asymptomatic boys with X-linked adrenoleukodystrophy.",
"authors": "Liberato AP, Mallack EJ, Aziz-Bose R, et al.",
"journal": "Neurology",
"year": "2019",
"doi": "10.1212/WNL.0000000000007294"
},
"11237983": {
"title": "Alexander disease: diagnosis with MR imaging.",
"authors": "van der Knaap MS, Naidu S, Breiter SN, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "2001",
"doi": ""
},
"9127040": {
"title": "MR of childhood metachromatic leukodystrophy.",
"authors": "Kim TS, Kim IO, Kim WS, et al.",
"journal": "AJNR Am J Neuroradiol",
"year": "1997",
"doi": ""
},
"36813312": {
"title": "Neuroimaging in mitochondrial disease.",
"authors": "Distelmaier F, Klopstock T",
"journal": "Handb Clin Neurol",
"year": "2023",
"doi": "10.1016/B978-0-12-821751-1.00016-6"
},
"20028928": {
"title": "Neuroendocrine cell hyperplasia of infancy: diagnosis with high-resolution CT.",
"authors": "Brody AS, Guillerman RP, Hay TC, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2010",
"doi": "10.2214/AJR.09.3385"
},
"23905526": {
"title": "An official American Thoracic Society clinical practice guideline: classification, evaluation, and management of childhood interstitial lung disease in infancy.",
"authors": "Kurland G, Deterding RR, Hagood JS, et al.",
"journal": "Am J Respir Crit Care Med",
"year": "2013",
"doi": "10.1164/rccm.201305-0923ST"
},
"11373919": {
"title": "Congenital surfactant protein B deficiency--emphasis on imaging.",
"authors": "Newman B, Kuhn JP, Kramer SS, et al.",
"journal": "Pediatr Radiol",
"year": "2001",
"doi": "10.1007/s002470100438"
},
"18024538": {
"title": "Clinical, radiological and pathological features of ABCA3 mutations in children.",
"authors": "Doan ML, Guillerman RP, Dishop MK, et al.",
"journal": "Thorax",
"year": "2008",
"doi": "10.1136/thx.2007.083766"
},
"30019520": {
"title": "Pulmonary interstitial glycogenosis: Diagnostic evaluation and clinical course.",
"authors": "Liptzin DR, Baker CD, Darst JR, et al.",
"journal": "Pediatr Pulmonol",
"year": "2018",
"doi": "10.1002/ppul.24123"
},
"22106353": {
"title": "Children suspected of having pulmonary embolism: multidetector CT pulmonary angiography--thromboembolic risk factors and implications for appropriate use.",
"authors": "Lee EY, Tse SK, Zurakowski D, et al.",
"journal": "Radiology",
"year": "2012",
"doi": "10.1148/radiol.11111056"
},
"18564359": {
"title": "Clinical features and outcome of pulmonary embolism in children.",
"authors": "Biss TT, Brandão LR, Kahr WH, et al.",
"journal": "Br J Haematol",
"year": "2008",
"doi": "10.1111/j.1365-2141.2008.07243.x"
},
"27567411": {
"title": "Detection of Pulmonary Embolism in High-Risk Children.",
"authors": "Hennelly KE, Baskin MN, Monuteuax MC, et al.",
"journal": "J Pediatr",
"year": "2016",
"doi": "10.1016/j.jpeds.2016.07.046"
},
"19380547": {
"title": "MDCT pulmonary angiography evaluation of pulmonary embolism in children.",
"authors": "Kritsaneepaiboon S, Lee EY, Zurakowski D, et al.",
"journal": "AJR Am J Roentgenol",
"year": "2009",
"doi": "10.2214/AJR.08.1299"
},
"19847415": {
"title": "Parenchymal and pleural abnormalities in children with and without pulmonary embolism at MDCT pulmonary angiography.",
"authors": "Lee EY, Zurakowski D, Diperna S, et al.",
"journal": "Pediatr Radiol",
"year": "2010",
"doi": "10.1007/s00247-009-1418-z"
},
"12711739": {
"title": "The incidence of pediatric cardiomyopathy in two regions of the United States.",
"authors": "Lipshultz SE, Sleeper LA, Towbin JA, et al.",
"journal": "N Engl J Med",
"year": "2003",
"doi": "10.1056/NEJMoa021715"
},
"31132865": {
"title": "Cardiomyopathy in Children: Classification and Diagnosis: A Scientific Statement From the American Heart Association.",
"authors": "Lipshultz SE, Law YM, Asante-Korang A, et al.",
"journal": "Circulation",
"year": "2019",
"doi": "10.1161/CIR.0000000000000682"
},
"39320884": {
"title": "Myocardial Scarring and Sudden Cardiac Death in Young Patients With Hypertrophic Cardiomyopathy: A Multicenter Cohort Study.",
"authors": "Chan RH, van der Wal L, Liberato G, et al.",
"journal": "JAMA Cardiol",
"year": "2024",
"doi": "10.1001/jamacardio.2024.2824"
},
"26718199": {
"title": "Utility of late gadolinium enhancement in pediatric cardiac MRI.",
"authors": "Etesami M, Gilkeson RC, Rajiah P",
"journal": "Pediatr Radiol",
"year": "2016",
"doi": "10.1007/s00247-015-3526-2"
},
"32997774": {
"title": "Left Ventricular Noncompaction Detected by Cardiac Magnetic Resonance Screening: A Reexamination of Diagnostic Criteria.",
"authors": "Masso AH, Uribe C, Willerson JT, et al.",
"journal": "Tex Heart Inst J",
"year": "2020",
"doi": "10.14503/THIJ-19-7157"
},
"8517287": {
"title": "Transient lateral patellar dislocation: diagnosis with MR imaging.",
"authors": "Kirsch MD, Fitzgerald SW, Friedman H, et al.",
"journal": "AJR Am J Roentgenol",
"year": "1993",
"doi": "10.2214/ajr.161.1.8517287"
},
"26860094": {
"title": "Imaging assessment of patellar instability and its treatment in children and adolescents.",
"authors": "Meyers AB, Laor T, Sharafinski M, et al.",
"journal": "Pediatr Radiol",
"year": "2016",
"doi": "10.1007/s00247-015-3520-8"
},
"21415686": {
"title": "Meniscal pathology associated with acute anterior cruciate ligament tears in patients with open physes.",
"authors": "Samora WP, Palmer R, Klingele KE",
"journal": "J Pediatr Orthop",
"year": "2011",
"doi": "10.1097/BPO.0b013e31820fc6b8"
},
"24992346": {
"title": "Incidence of meniscal injury and chondral pathology in anterior tibial spine fractures of children.",
"authors": "Mitchell JJ, Sjostrom R, Mansour AA, et al.",
"journal": "J Pediatr Orthop",
"year": "2015",
"doi": "10.1097/BPO.0000000000000249"
},
"11880735": {
"title": "Discoid lateral meniscus in children.",
"authors": "Kelly BT, Green DW",
"journal": "Curr Opin Pediatr",
"year": "2002",
"doi": "10.1097/00008480-200202000-00010"
},
"24748917": {
"title": "Childhood achalasia: A comprehensive review of disease, diagnosis and therapeutic management.",
"authors": "Franklin AL, Petrosyan M, Kane TD",
"journal": "World J Gastrointest Endosc",
"year": "2014",
"doi": "10.4253/wjge.v6.i4.105"
},
"39317828": {
"title": "Beyond visualizing the bird beak: esophagram, timed barium esophagram and manometry in achalasia and its 3 subtypes.",
"authors": "Duy L, Clayton S, Morimoto N, et al.",
"journal": "Abdom Radiol (NY)",
"year": "2025",
"doi": "10.1007/s00261-024-04554-8"
},
"27010937": {
"title": "How does esophagus look on barium esophagram in pediatric eosinophilic esophagitis?",
"authors": "Al-Hussaini A, AboZeid A, Hai A",
"journal": "Abdom Radiol (NY)",
"year": "2016",
"doi": "10.1007/s00261-016-0712-0"
},
"36878759": {
"title": "Procedural and Surgical Interventions for Esophageal Stricture Secondary to Caustic Ingestion in Children.",
"authors": "Patterson KN, Beyene TJ, Gil LA, et al.",
"journal": "J Pediatr Surg",
"year": "2023",
"doi": "10.1016/j.jpedsurg.2023.01.048"
}
}
});
