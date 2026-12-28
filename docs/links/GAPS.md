# What is linked and what is missing · Đã liên kết gì, còn thiếu gì

Written by `python -m sana_kernel.links --write` from `web/links.js` and the files it points to. Do not edit by hand.

Do `python -m sana_kernel.links --write` tạo từ `web/links.js` và các tệp liên quan. Không sửa tay.

## Counts · Tổng số

| | Conditions with it · Bệnh đã có | Without · Chưa có |
|---|---|---|
| CME lesson · Bài CME | 25 | 175 |
| Disease history · Lịch sử bệnh | 21 | 179 |
| Normal measurement · Số đo bình thường | 29 | 171 |
| Term · Thuật ngữ | 91 | 109 |
| Look-alike template · Mẫu dễ nhầm | 185 | 15 |
| Quoted evidence in the template · Mẫu có trích dẫn | 200 | 0 |

Lessons written for one condition: 0 of 200. The map holds 383 look-alike links, each with the words of the template that name it.

Bài soạn riêng cho từng bệnh: 0/200. Bản đồ có 383 liên kết bệnh dễ nhầm, mỗi liên kết kèm câu chữ của mẫu làm căn cứ.

Not every condition needs a normal measurement or a history: the dash shows where there is none, not a fault.

Không phải bệnh nào cũng cần số đo bình thường hay lịch sử bệnh: dấu gạch chỉ cho biết chưa có, không phải lỗi.

The reader's own cases and discussions have no field for the condition yet, so nothing can be linked to them.

Ca bệnh và thảo luận do người dùng thêm chưa có trường ghi tên bệnh, nên chưa liên kết được.

## Uncertain links, not shown on any page · Liên kết chưa chắc, không hiện trên trang

| Template · Mẫu | Points to · Trỏ đến | Why it is not certain · Vì sao chưa chắc |
|---|---|---|
| `germ-cell` | history `peds-retroperitoneal-tumour/germ cell` | The template is about the ovary and the sacrum; the history is about the retroperitoneum.<br>Mẫu nói về buồng trứng và vùng cùng cụt; lịch sử bệnh nói về sau phúc mạc. |
| `germ-cell` | history `peds-mediastinal-tumour/germ cell` | The template is about the ovary and the sacrum; the history is about the mediastinum.<br>Mẫu nói về buồng trứng và vùng cùng cụt; lịch sử bệnh nói về trung thất. |
| `rhabdomyosarcoma` | history `peds-retroperitoneal-tumour/sarcoma` | The history covers sarcoma of the retroperitoneum; the template covers bladder, face and scrotum.<br>Lịch sử bệnh nói về sarcôm sau phúc mạc; mẫu nói về bàng quang, vùng mặt và bìu. |
| `effusion-us` | history `peds-pneumonia` | The history is about pneumonia as a whole; it is not clear that it covers empyema enough.<br>Lịch sử bệnh nói về viêm phổi nói chung; chưa rõ có đủ nội dung về mủ màng phổi. |
| `pvl` | history `peds-ivh-prematurity` | The history is about haemorrhage; white matter injury is a neighbouring disease.<br>Lịch sử bệnh nói về xuất huyết; tổn thương chất trắng là bệnh lân cận. |
| `hip-xr` | history `peds-hip-dysplasia` | Only one of the five reports in this template is dysplasia.<br>Chỉ một trong năm phiếu của mẫu này là loạn sản khớp háng. |
| `lymphoma` | lesson `cme-gi-tumours-1` | The lesson covers lymphoma of the bowel among other tumours.<br>Bài học nói về lymphôm ruột cùng nhiều u khác. |
| `lymphoma` | lesson `cme-oncology-emergencies-1` | The lesson covers emergencies of several cancers; lymphoma is one of them.<br>Bài học nói về cấp cứu của nhiều loại ung thư; lymphôm là một trong số đó. |
| `brain-tumour` | lesson `cme-brainstem-mri-1` | The lesson is about every disease of the brainstem; tumour is one part.<br>Bài học nói về mọi bệnh của thân não; u chỉ là một phần. |
| `csvt` | lesson `cme-term-neonate-brain-us-1` | The lesson is about newborns; the template is about CT and MRI in children.<br>Bài học nói về trẻ sơ sinh; mẫu nói về CLVT và CHT ở trẻ em. |
| `scrotal-trauma` | lesson `cme-testicular-tumours-1` | No template is about testicular tumours; this one only names a tumour that bled.<br>Chưa có mẫu về u tinh hoàn; mẫu này chỉ nhắc đến u chảy máu. |
| `head-trauma` | lesson `cme-birth-trauma-1` | No template is about birth trauma; this one is about accidents.<br>Chưa có mẫu về sang chấn sản khoa; mẫu này nói về tai nạn. |
| `lung-metastases` | lesson `cme-fungal-pneumonia-1` | No template is about fungal lung infection; this one names it as a mimic.<br>Chưa có mẫu về nhiễm nấm phổi; mẫu này nhắc đến như bệnh dễ nhầm. |
| `adenitis` | normals `nodes` | The normal node sizes were measured on CT; the template is an ultrasound report.<br>Kích thước hạch bình thường được đo trên CLVT; mẫu là phiếu siêu âm. |
| `torsion` | normals `testis` | The template gives a size in mm; the normal values are volumes.<br>Mẫu ghi kích thước bằng mm; giá trị bình thường là thể tích. |
| `pvl` | looks `congenital-cmv` | The template says congenital infection; cytomegalovirus is only one of them.<br>Mẫu ghi nhiễm trùng bẩm sinh; cytomegalovirus chỉ là một trong số đó. |
| `adenitis` | looks `tuberculosis` | The template means abdominal tuberculosis; the tuberculosis template is about the lungs.<br>Mẫu nói về lao ổ bụng; mẫu lao hiện có nói về phổi. |
| `ibd` | looks `tuberculosis` | The template means intestinal tuberculosis; the tuberculosis template is about the lungs.<br>Mẫu nói về lao ruột; mẫu lao hiện có nói về phổi. |
| `gastroenteritis` | looks `tuberculosis` | The template means intestinal tuberculosis; the tuberculosis template is about the lungs.<br>Mẫu nói về lao ruột; mẫu lao hiện có nói về phổi. |
| `tuberculosis` | looks `lch` | The template means the lung form; the Langerhans template is about bone.<br>Mẫu nói về thể phổi; mẫu Langerhans nói về xương. |
| `child-ild` | looks `lch` | The template means the lung form; the Langerhans template is about bone.<br>Mẫu nói về thể phổi; mẫu Langerhans nói về xương. |
| `mrcp` | looks `lch` | The template means the bile duct form; the Langerhans template is about bone.<br>Mẫu nói về thể đường mật; mẫu Langerhans nói về xương. |
| `demyelination` | looks `lymphoma` | The template means lymphoma of the brain; the lymphoma template is about the chest and abdomen.<br>Mẫu nói về lymphôm não; mẫu lymphôm nói về ngực và bụng. |
| `fatty-liver` | looks `cystic-fibrosis` | The template means the liver in cystic fibrosis; that template is about the chest.<br>Mẫu nói về gan trong bệnh xơ nang; mẫu xơ nang nói về ngực. |

## Lessons without a template · Bài học chưa có mẫu tương ứng

- `cme-birth-trauma-1`: Mechanical birth trauma in the newborn: scalp, skull, brain, nerves and bones on imaging · Chấn thương cơ học khi sinh ở trẻ sơ sinh: da đầu, hộp sọ, não, thần kinh và xương trên hình ảnh
- `cme-brainstem-mri-1`: The paediatric brainstem on MRI: vascular, demyelinating, metabolic, infectious and tumour patterns · Thân não trẻ em trên MRI: các kiểu mạch máu, mất myelin, chuyển hóa, nhiễm trùng và u
- `cme-gi-tumours-1`: Gastrointestinal tract tumours in children and adolescents: lymphoma, carcinoma, GIST and their mimics · U đường tiêu hóa ở trẻ em và thanh thiếu niên: lymphoma, ung thư biểu mô, GIST và các bệnh giống u
- `cme-testicular-tumours-1`: Testicular tumours in boys: ultrasound patterns, tumour markers and the benign or malignant question · U tinh hoàn ở bé trai: kiểu hình siêu âm, chất chỉ điểm u và câu hỏi lành hay ác tính
- `cme-fungal-pneumonia-1`: Invasive fungal lung infection in children with cancer: CT signs of Candida, Aspergillus and Mucor · Nhiễm nấm phổi xâm lấn ở trẻ ung thư: dấu hiệu CT của Candida, Aspergillus và Mucor

## Each condition · Từng bệnh

CME: ✓ written for this condition · soạn riêng, ~ an older lesson on the subject · bài cũ cùng chủ đề, – none · chưa có.

| Condition · Bệnh | CME | History · Lịch sử | Normal · Số đo | Term · Thuật ngữ | Look-alikes · Dễ nhầm | Quotes · Trích dẫn |
|---|---|---|---|---|---|---|
| `torsion` Xoắn tinh hoàn | ~ | – | – | ✓ | 5 | 10 |
| `appendix-testis` Xoắn phần phụ tinh hoàn | – | – | – | – | 3 | 3 |
| `epididymitis` Viêm mào tinh và viêm mào tinh - tinh hoàn | – | – | – | – | 6 | 4 |
| `undescended` Tinh hoàn ẩn | – | – | ✓ | ✓ | 2 | 6 |
| `hernia` Thoát vị bẹn, tràn dịch màng tinh hoàn, nang thừng tinh | – | – | – | – | 6 | 7 |
| `varicocele` Giãn tĩnh mạch thừng tinh | – | – | ✓ | – | 2 | 6 |
| `ovarian-torsion` Xoắn buồng trứng | – | – | ✓ | ✓ | 3 | 5 |
| `ovarian-cyst` Nang và khối buồng trứng | – | – | ✓ | – | 3 | 9 |
| `hematocolpos` Ứ máu âm đạo do màng trinh không thủng | – | – | – | – | 1 | 8 |
| `appendicitis` Viêm ruột thừa cấp | ~ | ✓ | ✓ | ✓ | 10 | 8 |
| `intussusception` Lồng ruột | ~ | ✓ | – | ✓ | 8 | 8 |
| `pyloric` Hẹp phì đại môn vị | – | ✓ | – | ✓ | 3 | 8 |
| `malrotation` Ruột xoay bất toàn, xoắn trung tràng | – | ✓ | – | ✓ | 6 | 6 |
| `adenitis` Viêm hạch mạc treo, viêm ruột | – | – | – | – | 3 | 8 |
| `choledochal` Nang ống mật chủ | – | ✓ | – | ✓ | 5 | 9 |
| `biliary-atresia` Teo đường mật | ~ | ✓ | ✓ | ✓ | 2 | 9 |
| `gallstones` Sỏi mật và viêm túi mật | – | – | – | ✓ | 2 | 8 |
| `liver-focal` Tổn thương khu trú ở gan | – | – | – | – | 3 | 9 |
| `pancreatitis` Viêm tụy và chấn thương tụy | – | – | – | – | 3 | 8 |
| `nec` Viêm ruột hoại tử sơ sinh | ~ | ✓ | – | ✓ | 2 | 3 |
| `trauma-abdomen` Chấn thương bụng kín | – | – | – | – | 1 | 9 |
| `hydronephrosis` Thận ứ nước, giãn đường tiết niệu (UTD) | – | – | ✓ | ✓ | 4 | 5 |
| `uti` Nhiễm khuẩn tiết niệu và viêm thận bể thận | – | ✓ | ✓ | ✓ | 5 | 5 |
| `stones-kidney` Sỏi tiết niệu và vôi hóa thận | – | – | ✓ | ✓ | – | 4 |
| `duplex` Thận niệu quản đôi, nang niệu quản và niệu quản lạc chỗ | – | – | ✓ | – | 3 | 7 |
| `mcdk` Thận đa nang loạn sản và các bệnh thận dạng nang khác | – | – | ✓ | ✓ | 5 | 6 |
| `renal-tumour` U thận và u thượng thận | – | ✓ | – | ✓ | 7 | 7 |
| `puv` Van niệu đạo sau | – | – | ✓ | ✓ | 3 | 5 |
| `ivh` Xuất huyết mầm và xuất huyết não thất ở trẻ sinh non | ~ | ✓ | – | ✓ | 2 | 4 |
| `pvl` Tổn thương chất trắng ở trẻ sinh non (nhuyễn hóa chất trắng quanh não thất) | ~ | – | – | ✓ | 2 | 4 |
| `dysraphism` Tật nứt đốt sống kín và tủy bám thấp | – | – | – | ✓ | 2 | 6 |
| `ddh` Loạn sản phát triển khớp háng | ~ | ✓ | – | ✓ | 1 | 4 |
| `hip-effusion` Đau khớp háng: viêm màng hoạt dịch thoáng qua hay viêm khớp nhiễm khuẩn | – | – | – | ✓ | 10 | 6 |
| `neck-cyst` Nang và dị dạng bẩm sinh vùng cổ | – | – | – | ✓ | 4 | 6 |
| `neck-nodes` Hạch cổ | – | – | – | ✓ | 5 | 6 |
| `torticollis` Vẹo cổ: u xơ cơ ức đòn chũm và bán trật xoay đội - trục | – | – | – | – | 4 | 6 |
| `thyroid` Tuyến giáp: nhân, viêm, suy giáp bẩm sinh | – | – | ✓ | – | 2 | 7 |
| `soft-tissue` Khối nông: u máu, dị dạng, áp xe, dị vật | ~ | – | – | ✓ | 9 | 6 |
| `effusion-us` Tràn dịch cận viêm phổi và tràn mủ màng phổi | ~ | – | – | ✓ | 6 | 6 |
| `pneumonia` Viêm phổi cộng đồng và biến chứng | ~ | ✓ | – | ✓ | 11 | 6 |
| `bronchiolitis` Viêm tiểu phế quản và nhiễm virus đường hô hấp dưới | – | – | – | ✓ | 4 | 5 |
| `foreign-body` Dị vật đường thở | – | – | – | ✓ | 7 | 4 |
| `pneumothorax` Tràn khí màng phổi | – | – | – | ✓ | 3 | 3 |
| `neonatal-chest` Suy hô hấp sơ sinh | – | – | – | ✓ | 2 | 4 |
| `tuberculosis` Lao phổi | – | – | – | ✓ | 4 | 5 |
| `croup` Đường thở trên: viêm thanh khí quản, viêm nắp thanh môn, áp xe thành sau họng | – | – | – | ✓ | 3 | 9 |
| `obstruction` Tắc ruột, thủng tạng rỗng | – | – | – | ✓ | 5 | 7 |
| `swallowed` Dị vật nuốt: đồng xu, pin cúc áo, nam châm | – | – | – | – | 4 | 8 |
| `fracture` Gãy xương ở trẻ em | ~ | – | – | ✓ | 2 | 7 |
| `hip-xr` Bệnh khớp háng trên X-quang | – | – | – | ✓ | 4 | 9 |
| `bone-lesion` Tổn thương xương trên X quang | ~ | – | – | – | 6 | 7 |
| `contrast-studies` Chụp cản quang: trào ngược, ruột xoay, Hirschsprung | – | ✓ | – | – | – | 9 |
| `head-trauma` Chấn thương đầu do tai nạn | – | – | – | ✓ | 1 | 5 |
| `hydrocephalus` Não úng thủy và kiểm tra van dẫn lưu | ~ | – | – | ✓ | 3 | 4 |
| `brain-tumour` U não | – | – | – | ✓ | 6 | 8 |
| `brain-infection` Nhiễm trùng và viêm não | ~ | – | – | ✓ | 6 | 4 |
| `hie` Bệnh não thiếu oxy - thiếu máu cục bộ ở trẻ đủ tháng | ~ | – | – | ✓ | 4 | 4 |
| `epilepsy` Co giật và động kinh | – | – | – | ✓ | 3 | 4 |
| `spine-mr` Cộng hưởng từ cột sống: tủy bám thấp, nhiễm trùng, chèn ép | – | – | – | ✓ | 3 | 3 |
| `osteomyelitis-mr` Nhiễm trùng xương khớp trên cộng hưởng từ và siêu âm | ~ | – | – | ✓ | 8 | 7 |
| `mrcp` Đường mật và tụy trên CHT | – | ✓ | – | ✓ | 3 | 7 |
| `sinus-mastoid` Biến chứng của viêm xoang và viêm tai | – | – | – | ✓ | 3 | 8 |
| `lung-malformation` Dị dạng phổi bẩm sinh | – | – | – | ✓ | 4 | 6 |
| `vsd` Thông liên thất | – | – | – | – | 1 | 5 |
| `asd` Thông liên nhĩ | – | – | – | – | – | 6 |
| `pda` Còn ống động mạch | – | – | – | – | 1 | 4 |
| `cyanotic` Bệnh tim bẩm sinh tím: tứ chứng Fallot, chuyển vị đại động mạch | – | – | – | ✓ | 2 | 7 |
| `coarctation` Hẹp eo động mạch chủ | – | – | – | ✓ | 2 | 8 |
| `avsd` Thông sàn nhĩ thất | – | – | – | – | 2 | 5 |
| `pulmonary-stenosis` Bệnh van: hẹp van động mạch phổi và van động mạch chủ hai lá | – | – | – | – | 2 | 6 |
| `kawasaki` Bệnh Kawasaki, động mạch vành | ~ | – | – | ✓ | 4 | 5 |
| `pericardial` Tràn dịch màng ngoài tim và chèn ép tim | – | – | – | – | 2 | 4 |
| `pphn` Tăng áp phổi ở sơ sinh và nhũ nhi | – | – | – | – | 3 | 4 |
| `ir-intussusception` Tháo lồng ruột | ~ | ✓ | – | ✓ | 3 | 8 |
| `ir-drainage` Dẫn lưu áp xe, ổ tụ dịch | – | – | – | – | – | 6 |
| `ir-chestdrain` Dẫn lưu màng phổi | – | – | – | – | 3 | 6 |
| `ir-sclerotherapy` Tiêm xơ dị dạng tĩnh mạch, bạch mạch | ~ | – | – | ✓ | 1 | 6 |
| `ir-access` Đặt catheter tĩnh mạch trung tâm, PICC | – | – | – | – | – | 7 |
| `ir-biopsy` Sinh thiết dưới hướng dẫn hình ảnh | – | – | – | – | 1 | 8 |
| `ir-embolisation` Nút mạch | – | – | – | – | – | 8 |
| `ir-biliary` Dẫn lưu và nong đường mật | – | – | – | – | 1 | 7 |
| `ir-oesophagus` Nong thực quản bằng bóng | – | – | – | – | 1 | 6 |
| `hirschsprung` Bệnh Hirschsprung (phình đại tràng bẩm sinh) | – | ✓ | – | ✓ | 4 | 4 |
| `bowel-atresia` Teo tá tràng, teo ruột non, tắc ruột phân su và nút phân su | – | – | – | ✓ | 3 | 5 |
| `anorectal` Dị tật hậu môn - trực tràng | – | – | – | – | 2 | 4 |
| `oesophageal-atresia` Teo thực quản, rò khí - thực quản | – | ✓ | – | – | – | 4 |
| `cdh` Thoát vị hoành bẩm sinh và các tổn thương giống thoát vị | – | – | – | ✓ | 5 | 4 |
| `abdominal-wall` Hở thành bụng, thoát vị cuống rốn và thoát vị rốn | – | – | – | – | 1 | 4 |
| `ibd` Bệnh viêm ruột mạn (IBD) | – | – | – | ✓ | 5 | 4 |
| `meckel` Túi thừa Meckel | – | – | – | ✓ | 7 | 3 |
| `gastroenteritis` Viêm dạ dày ruột, viêm đại tràng nhiễm khuẩn và viêm manh tràng | – | – | – | – | 7 | 4 |
| `constipation` Táo bón chức năng và ứ phân | – | – | – | – | 4 | 4 |
| `reflux` Trào ngược dạ dày - thực quản, thoát vị hoành qua khe thực quản và sau mổ Nissen | – | – | – | – | 4 | 3 |
| `dengue` Sốt xuất huyết Dengue: thoát huyết tương trên siêu âm | – | – | ✓ | – | 2 | 4 |
| `asthma` Cơn hen phế quản | – | – | – | – | 5 | 4 |
| `bpd` Loạn sản phế quản phổi | – | – | – | ✓ | 2 | 4 |
| `bronchiectasis` Giãn phế quản | – | – | – | ✓ | 3 | 5 |
| `vur` Trào ngược bàng quang - niệu quản | – | ✓ | – | ✓ | 3 | 4 |
| `nephrotic` Hội chứng thận hư | – | – | ✓ | – | 1 | 4 |
| `abusive-head-trauma` Chấn thương đầu do bạo hành | – | – | – | ✓ | 2 | 5 |
| `stroke` Nhồi máu não động mạch ở trẻ em | – | – | – | ✓ | 1 | 5 |
| `craniosynostosis` Dính khớp sọ sớm và đầu méo | – | – | – | – | – | 5 |
| `nf1` U xơ thần kinh típ 1 | – | – | – | ✓ | 1 | 4 |
| `headache` Đau đầu | – | – | – | – | 2 | 5 |
| `myelitis` Viêm tủy cấp | – | – | – | – | 2 | 5 |
| `spine-trauma` Chấn thương cột sống ở trẻ em | – | – | – | – | 1 | 5 |
| `salivary` Tuyến nước bọt: viêm tuyến mang tai và sỏi | – | – | – | – | 3 | 5 |
| `perthes` Bệnh Legg-Calvé-Perthes | – | – | – | ✓ | 4 | 4 |
| `scfe` Trượt chỏm xương đùi | – | – | – | ✓ | 2 | 6 |
| `physeal-injury` Tổn thương sụn tiếp hợp và ngừng phát triển | – | – | – | ✓ | 2 | 5 |
| `abuse-skeletal` Chụp xương toàn thân khi nghi bạo hành thể chất | – | – | – | ✓ | 3 | 4 |
| `rickets` Còi xương | – | – | – | ✓ | 5 | 3 |
| `bone-sarcoma` Sarcoma xương: sarcoma xương và sarcoma Ewing | – | – | – | ✓ | 5 | 6 |
| `jia` Viêm khớp tự phát thiếu niên | – | – | – | ✓ | 5 | 5 |
| `knee-ocd` Viêm xương sụn bóc tách và bệnh Osgood-Schlatter | – | – | – | – | 2 | 5 |
| `myocarditis` Viêm cơ tim, MIS-C và bệnh cơ tim giãn | – | – | – | – | 4 | 7 |
| `rhd` Bệnh tim do thấp | – | – | – | – | 1 | 5 |
| `neuroblastoma` U nguyên bào thần kinh: giai đoạn và yếu tố nguy cơ trên hình ảnh | – | ✓ | ✓ | ✓ | 14 | 6 |
| `adrenal-newborn` Khối thượng thận ở trẻ sơ sinh | – | – | – | – | 6 | 5 |
| `mediastinal-mass` Khối trung thất | ~ | ✓ | – | ✓ | 5 | 7 |
| `lymphoma` Lymphoma | – | ✓ | – | ✓ | 11 | 6 |
| `rhabdomyosarcoma` Sarcoma cơ vân | – | – | – | ✓ | 7 | 5 |
| `germ-cell` U tế bào mầm: u quái buồng trứng và u quái cùng cụt | – | – | – | ✓ | 3 | 5 |
| `lch` Bệnh mô bào Langerhans | – | – | – | ✓ | 7 | 8 |
| `leukaemia` Bạch cầu cấp: hình ảnh và biến chứng | – | – | ✓ | ✓ | 10 | 7 |
| `sickle-cell` Bệnh hồng cầu liềm: Doppler xuyên sọ và não | – | – | – | – | 5 | 5 |
| `thalassaemia` Thalassemia: quá tải sắt và tạo máu ngoài tủy | – | – | – | – | – | 7 |
| `haemophilia` Bệnh khớp do hemophilia | – | – | – | – | 3 | 6 |
| `hepatoblastoma` U nguyên bào gan và ung thư biểu mô tế bào gan | – | – | – | ✓ | 2 | 9 |
| `portal-hypertension` Tăng áp lực tĩnh mạch cửa | – | – | ✓ | – | 1 | 7 |
| `fatty-liver` Gan nhiễm mỡ (MASLD) | – | – | ✓ | – | – | 7 |
| `liver-transplant` Ghép gan: theo dõi bằng Doppler | – | – | – | – | 1 | 8 |
| `incidental-brain` Phát hiện tình cờ trên cộng hưởng từ não | – | – | – | ✓ | 2 | 8 |
| `incidental-abdomen` Phát hiện tình cờ trên siêu âm bụng | – | – | – | – | 1 | 7 |
| `scoliosis` Vẹo cột sống | ~ | – | – | ✓ | 1 | 7 |
| `bone-age` Tuổi xương | – | – | – | ✓ | 2 | 5 |
| `precocious-puberty` Siêu âm tiểu khung trong dậy thì sớm | – | – | ✓ | – | – | 6 |
| `orbital-cellulitis` Viêm mô tế bào quanh hốc mắt và hốc mắt | – | – | – | ✓ | 3 | 6 |
| `deep-neck-infection` Nhiễm trùng thành sau họng và khoang cổ sâu | – | – | – | – | 2 | 6 |
| `iga-vasculitis` Viêm mạch IgA (Henoch-Schönlein): ruột | – | – | – | – | 6 | 6 |
| `cystic-kidney` Bệnh thận đa nang và bệnh thận dạng nang | – | – | ✓ | – | 2 | 7 |
| `csvt` Huyết khối xoang tĩnh mạch não | – | – | – | – | 5 | 6 |
| `bess` Giãn lành tính khoang dưới nhện | – | – | – | – | 2 | 6 |
| `cystic-fibrosis` Xơ nang: phổi | – | – | – | ✓ | 2 | 6 |
| `dvt` Huyết khối tĩnh mạch sâu | – | – | – | ✓ | – | 6 |
| `spondylolysis` Khuyết eo đốt sống | – | – | – | – | 1 | 5 |
| `renovascular` Tăng huyết áp do mạch máu thận | – | – | ✓ | – | 3 | 7 |
| `breast-mass` Khối vú ở trẻ em và trẻ vị thành niên | – | – | – | – | – | 6 |
| `skeletal-dysplasia` Loạn sản xương và bệnh tạo xương bất toàn | – | – | – | ✓ | 5 | 6 |
| `spleen` Lách to và tổn thương khu trú ở lách | – | – | ✓ | – | 2 | 6 |
| `retinoblastoma` U nguyên bào võng mạc | – | – | – | ✓ | – | 6 |
| `tarsal-coalition` Dính khối xương cổ chân | – | – | – | – | 2 | 6 |
| `lymphatic-malformation` Dị dạng bạch huyết | ~ | – | – | ✓ | 7 | 6 |
| `brain-malformation` Dị tật não bẩm sinh | – | – | – | – | 2 | 10 |
| `vein-of-galen` Dị dạng phình tĩnh mạch Galen | – | – | – | – | 1 | 7 |
| `pectus-excavatum` Lõm ngực bẩm sinh | – | – | – | – | 1 | 6 |
| `vascular-ring` Vòng mạch và bất thường cung động mạch chủ | – | – | – | ✓ | 7 | 8 |
| `kidney-transplant` Ghép thận ở trẻ em | – | – | – | – | 2 | 8 |
| `neurogenic-bladder` Bàng quang thần kinh | – | – | ✓ | – | 2 | 7 |
| `pyomyositis` Viêm cơ mủ và nhiễm trùng mô mềm sâu | – | – | – | – | 3 | 9 |
| `hearing-loss` Giảm thính lực tiếp nhận: chẩn đoán hình ảnh tai trong | – | – | – | – | 1 | 8 |
| `tuberous-sclerosis` Xơ cứng củ | – | – | – | ✓ | 3 | 7 |
| `demyelination` Xơ cứng rải rác và bệnh kháng thể MOG ở trẻ em | – | – | – | – | 6 | 7 |
| `leukodystrophy` Loạn dưỡng chất trắng và bệnh chất trắng do chuyển hóa | – | – | – | – | 5 | 8 |
| `child-ild` Bệnh phổi kẽ ở nhũ nhi và trẻ em | – | – | – | – | 3 | 7 |
| `pulmonary-embolism` Thuyên tắc phổi | – | – | – | ✓ | 4 | 7 |
| `cardiomyopathy` Bệnh cơ tim ở trẻ em | – | – | – | – | 3 | 7 |
| `knee-injury` Chấn thương gối ở thiếu niên | ~ | – | – | – | 4 | 7 |
| `oesophagus` Bệnh thực quản ở trẻ em | – | – | – | – | 3 | 7 |
| `apophysitis` Viêm điểm cốt hóa và chấn thương do quá tải | – | – | – | – | 3 | 7 |
| `hus` Hội chứng tan máu tăng urê máu | – | – | ✓ | – | 3 | 7 |
| `stomach` Xoắn dạ dày, dị vật bã thức ăn và tắc nghẽn đường ra dạ dày | – | – | – | – | 5 | 7 |
| `duplication-cyst` Nang đôi ống tiêu hóa | ~ | – | – | – | 9 | 7 |
| `omental-infarction` Bệnh giống viêm ruột thừa: nhồi máu mạc nối, viêm túi thừa mạc nối, viêm hạch mạc treo | – | – | ✓ | – | 5 | 7 |
| `pituitary` Tuyến yên và cuống tuyến yên ở trẻ em | – | – | – | – | 1 | 7 |
| `urachus` Di tích ống niệu rốn | – | – | – | – | 2 | 7 |
| `neonatal-rvt` Huyết khối tĩnh mạch thận sơ sinh | – | – | ✓ | – | 7 | 7 |
| `dermatomyositis` Viêm da cơ thiếu niên | – | – | – | – | 1 | 7 |
| `endocarditis` Viêm nội tâm mạc nhiễm khuẩn | – | – | – | – | 1 | 7 |
| `choanal-atresia` Teo lỗ mũi sau và tắc mũi sơ sinh | – | – | – | – | 1 | 7 |
| `dsd` Rối loạn phát triển giới tính | – | – | – | – | 2 | 6 |
| `parasitic` Bệnh nhiễm ký sinh trùng | – | – | – | – | 3 | 7 |
| `hypoglycaemia-kernicterus` Tổn thương não do hạ đường huyết sơ sinh và vàng da nhân | – | – | – | – | 1 | 7 |
| `chylothorax` Tràn dưỡng chấp màng phổi | – | – | – | – | 2 | 6 |
| `tapvr` Bất thường hồi lưu tĩnh mạch phổi toàn phần | – | – | – | – | 4 | 6 |
| `pulmonary-hypertension` Tăng áp phổi ở trẻ em | – | – | – | – | 1 | 6 |
| `hlhs` Hội chứng thiểu sản tim trái và tuần hoàn Fontan | – | – | ✓ | – | 4 | 6 |
| `spinal-cord-tumour` U tủy sống ở trẻ em | – | – | – | – | 3 | 6 |
| `laryngeal-airway` Bệnh thanh quản và hạ thanh môn | – | – | – | – | 3 | 7 |
| `congenital-cmv` Nhiễm cytomegalovirus bẩm sinh | – | – | – | – | 3 | 6 |
| `cerebral-palsy` Bại não | – | – | – | – | 1 | 7 |
| `scrotal-trauma` Chấn thương bìu | – | – | – | – | 4 | 6 |
| `orbital-fracture` Gãy xương hốc mắt ở trẻ em | – | – | – | – | 1 | 6 |
| `cholesteatoma` Cholesteatoma ở trẻ em | – | – | – | – | 2 | 7 |
| `nasal-mass` Khối đường giữa mũi bẩm sinh | – | – | – | – | 3 | 6 |
| `lung-metastases` Nốt phổi ở trẻ có u đặc | – | – | – | ✓ | – | 6 |
| `ptld` Bệnh tăng sinh lympho sau ghép | – | – | ✓ | – | 1 | 6 |
| `aortopathy` Giãn gốc động mạch chủ trong hội chứng Marfan và các bệnh liên quan | – | – | – | – | 2 | 6 |
| `coronary-anomaly` Bất thường động mạch vành | – | – | – | – | 3 | 6 |
| `phaeochromocytoma` U tủy thượng thận và u cận hạch | – | – | – | – | 4 | 6 |
