// English-Vietnamese terms used by the interface. The object below is plain JSON:
// tests/test_web_ui.py checks that it covers every value in the kernel's taxonomies.
// The Vietnamese wording was drafted with AI and needs review by a Vietnamese
// pediatric radiologist before it is treated as a reference.
window.SANA_TERMS = {
  "age_groups": {
    "en": "Age groups", "vi": "Nhóm tuổi",
    "terms": [
      ["fetus", "Fetus", "Thai nhi"],
      ["neonate", "Neonate", "Trẻ sơ sinh"],
      ["infant", "Infant", "Trẻ nhũ nhi"],
      ["toddler", "Toddler", "Trẻ tuổi tập đi"],
      ["preschool", "Preschool child", "Trẻ tiền học đường"],
      ["school_age", "School-age child", "Trẻ tuổi học đường"],
      ["adolescent", "Adolescent", "Trẻ vị thành niên"]
    ]
  },
  "modalities": {
    "en": "Imaging modalities", "vi": "Kỹ thuật hình ảnh",
    "terms": [
      ["radiography", "Radiography", "Chụp X-quang"],
      ["fluoroscopy", "Fluoroscopy", "X-quang tăng sáng truyền hình"],
      ["ultrasound", "Ultrasound", "Siêu âm"],
      ["ct", "Computed tomography (CT)", "Cắt lớp vi tính (CLVT)"],
      ["mri", "Magnetic resonance imaging (MRI)", "Cộng hưởng từ (CHT)"],
      ["pet", "Positron emission tomography (PET)", "Chụp cắt lớp phát xạ positron (PET)"],
      ["spect", "Single-photon emission CT (SPECT)", "Chụp cắt lớp phát xạ đơn photon (SPECT)"],
      ["hybrid", "Hybrid imaging", "Ghi hình lai ghép (PET/CT, SPECT/CT, PET/CHT)"],
      ["not_applicable", "Not applicable", "Không áp dụng"],
      ["other", "Other modality", "Kỹ thuật khác"]
    ]
  },
  "anatomy_regions": {
    "en": "Anatomical regions", "vi": "Vùng giải phẫu",
    "terms": [
      ["Airway", "Airway", "Đường thở"],
      ["Chest", "Chest", "Lồng ngực"],
      ["Cardiac", "Cardiac", "Tim"],
      ["Gastrointestinal", "Gastrointestinal", "Tiêu hóa"],
      ["Genitourinary", "Genitourinary", "Tiết niệu – sinh dục"],
      ["Musculoskeletal", "Musculoskeletal", "Cơ xương khớp"],
      ["Brain", "Brain", "Não"],
      ["Spine", "Spine", "Cột sống"],
      ["Head and Neck", "Head and neck", "Đầu – cổ"]
    ]
  },
  "visual_types": {
    "en": "Figure types", "vi": "Loại hình",
    "terms": [
      ["radiograph", "Radiograph", "Phim X-quang"],
      ["ultrasound_image", "Ultrasound image", "Hình siêu âm"],
      ["ct_image", "CT image", "Hình cắt lớp vi tính"],
      ["mri_image", "MR image", "Hình cộng hưởng từ"],
      ["nuclear_medicine_image", "Nuclear medicine image", "Hình y học hạt nhân (xạ hình)"],
      ["fluoroscopy_image", "Fluoroscopic image", "Hình X-quang tăng sáng"],
      ["pathology_image", "Pathology image", "Hình giải phẫu bệnh"],
      ["clinical_photograph", "Clinical photograph", "Ảnh lâm sàng"],
      ["anatomical_illustration", "Anatomical illustration", "Hình minh họa giải phẫu"],
      ["diagram", "Diagram", "Sơ đồ"],
      ["flowchart", "Flowchart", "Lưu đồ"],
      ["algorithm", "Algorithm", "Thuật toán"],
      ["graph", "Graph", "Đồ thị"],
      ["chart", "Chart", "Biểu đồ"],
      ["table", "Table", "Bảng"],
      ["infographic", "Infographic", "Đồ họa thông tin"],
      ["workflow_screenshot", "Workflow screenshot", "Ảnh chụp màn hình quy trình"],
      ["reconstruction", "Reconstruction", "Hình tái tạo"],
      ["other", "Other figure type", "Loại hình khác"]
    ]
  },
  "diagnostic_tasks": {
    "en": "Diagnostic tasks", "vi": "Nhiệm vụ chẩn đoán",
    "terms": [
      ["detection", "Detection", "Phát hiện tổn thương"],
      ["characterization", "Characterization", "Mô tả đặc điểm tổn thương"],
      ["classification", "Classification", "Phân loại"],
      ["differential_diagnosis", "Differential diagnosis", "Chẩn đoán phân biệt"],
      ["staging", "Staging", "Đánh giá giai đoạn"],
      ["measurement", "Measurement", "Đo đạc"],
      ["follow_up", "Follow-up", "Theo dõi"],
      ["procedural_planning", "Procedural planning", "Lập kế hoạch thủ thuật"],
      ["risk_assessment", "Risk assessment", "Đánh giá nguy cơ"],
      ["communication", "Communication", "Trao đổi kết quả"],
      ["education", "Education", "Đào tạo"],
      ["quality_assurance", "Quality assurance", "Đảm bảo chất lượng"]
    ]
  },
  "cross_cutting_domains": {
    "en": "Cross-cutting topics", "vi": "Chủ đề liên chuyên khoa",
    "terms": [
      ["Fetal", "Fetal imaging", "Hình ảnh thai nhi"],
      ["Neonatal", "Neonatal imaging", "Hình ảnh sơ sinh"],
      ["Emergency and Trauma", "Emergency and trauma", "Cấp cứu và chấn thương"],
      ["Oncology", "Oncology", "Ung bướu"],
      ["Vascular and Lymphatic", "Vascular and lymphatic", "Mạch máu và bạch huyết"],
      ["Nuclear Medicine", "Nuclear medicine", "Y học hạt nhân"],
      ["Interventional", "Interventional radiology", "Điện quang can thiệp"],
      ["Breast", "Breast", "Tuyến vú"],
      ["Physics and Technology", "Physics and technology", "Vật lý và công nghệ"],
      ["Contrast and Safety", "Contrast and safety", "Thuốc cản quang, đối quang và an toàn"],
      ["Protocols", "Imaging protocols", "Quy trình kỹ thuật ghi hình"],
      ["Clinical and Diagnostic Reasoning", "Clinical and diagnostic reasoning", "Lập luận lâm sàng và chẩn đoán"]
    ]
  },
  "domains": {
    "en": "Knowledge domains", "vi": "Lĩnh vực tri thức",
    "terms": [
      ["D01", "Pediatric foundations", "Nền tảng nhi khoa"],
      ["D02", "Clinical imaging pathways", "Lộ trình chỉ định hình ảnh lâm sàng"],
      ["D03", "Imaging physics", "Vật lý ghi hình"],
      ["D04", "Modality practice", "Thực hành theo kỹ thuật hình ảnh"],
      ["D05", "Radiation protection", "An toàn bức xạ"],
      ["D06", "Contrast and procedural safety", "An toàn thuốc cản quang, đối quang và thủ thuật"],
      ["D07", "Diagnostic science", "Khoa học chẩn đoán"],
      ["D08", "Quality and safety", "Chất lượng và an toàn"],
      ["D09", "Operations science", "Khoa học vận hành"],
      ["D10", "Imaging informatics", "Tin học hình ảnh y tế"],
      ["D11", "Data and research science", "Khoa học dữ liệu và nghiên cứu"],
      ["D12", "AI and computational imaging", "Trí tuệ nhân tạo và hình ảnh điện toán"],
      ["D13", "Privacy, ethics and child rights", "Quyền riêng tư, y đức và quyền trẻ em"],
      ["D14", "Cybersecurity and resilience", "An ninh mạng và khả năng phục hồi"],
      ["D15", "Regulation and standards", "Pháp quy và tiêu chuẩn"],
      ["D16", "Education and competency", "Đào tạo và năng lực chuyên môn"],
      ["D17", "Health economics and strategy", "Kinh tế y tế và chiến lược"],
      ["D18", "Research translation", "Chuyển giao nghiên cứu vào thực hành"]
    ]
  },
  "governance": {
    "en": "Governance terms", "vi": "Thuật ngữ quản trị tri thức",
    "terms": [
      ["", "Provenance", "Nguồn gốc (truy xuất được)"],
      ["", "Scientific review", "Thẩm định khoa học"],
      ["", "Approval", "Phê duyệt"],
      ["", "Usage rights", "Quyền sử dụng"],
      ["", "Attribution", "Ghi công tác giả"],
      ["", "Original caption", "Chú thích gốc của hình"],
      ["", "Journal ranking", "Xếp hạng tạp chí"],
      ["", "Quartile (Q1–Q4)", "Nhóm tứ phân vị (Q1–Q4)"],
      ["", "Audit trail", "Nhật ký truy vết"],
      ["", "Superseded", "Đã được thay thế"],
      ["", "Retired", "Đã ngừng sử dụng"]
    ]
  }
};
