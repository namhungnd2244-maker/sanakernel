// D2: the SANA Knowledge Governance Standard that charter article 13.2 asks for.
// A draft written with AI. It has no force until Owner_A approves it. "software" says
// whether the kernel enforces the rule: true, "part", or false when it depends on people.
window.SANA_GOVERNANCE = {
  version: "0.1",
  date: "2026-12-25",
  sections: [
    {
      id: "roles", title: ["Roles and approval authority", "Vai trò và thẩm quyền phê duyệt"],
      rules: [
        { software: true, title: ["Contributor", "Người đóng góp"], text: ["Proposes knowledge with its sources. Everything enters as a *draft*.", "Đề xuất tri thức kèm nguồn. Mọi nội dung đều bắt đầu là *bản nháp*."] },
        { software: "part", title: ["Reviewer", "Người thẩm định"], text: ["A *pediatric radiologist*, or an expert in the topic. Checks the evidence, the age range and the limits. Never reviews their own contribution.", "Là *bác sĩ chẩn đoán hình ảnh nhi khoa* hoặc chuyên gia của chủ đề. Kiểm tra bằng chứng, độ tuổi áp dụng và hạn chế. Không thẩm định phần mình đóng góp."] },
        { software: true, title: ["Approver", "Người phê duyệt"], text: ["Approves in the name of a *named body*, such as a department board. Must be a third person.", "Phê duyệt nhân danh một *đơn vị cụ thể*, ví dụ hội đồng khoa. Phải là người thứ ba."] },
        { software: "part", title: ["Knowledge steward", "Người quản lý tri thức"], text: ["Answers for each record during its life: *review dates*, corrections, retirement and community proposals.", "Chịu trách nhiệm về từng bản ghi trong suốt vòng đời: *lịch xem lại*, sửa lỗi, ngừng sử dụng và đề xuất của cộng đồng."] },
        { software: false, title: ["Owner_A", "Owner_A"], text: ["Appoints the people in these roles, in writing, and settles what the *charter* leaves open.", "Bổ nhiệm bằng văn bản người giữ các vai trò này và quyết định những điều *hiến chương* còn để ngỏ."] },
        { software: true, title: ["AI", "AI"], text: ["May search, sort and draft. It holds *no role* and can never review or approve.", "Được tìm, sắp xếp và soạn nháp. AI *không giữ vai trò nào*, không bao giờ được thẩm định hay phê duyệt."] }
      ]
    },
    {
      id: "interests", title: ["Conflicts of interest", "Xung đột lợi ích"],
      rules: [
        { software: false, title: ["Declare first", "Khai báo trước"], text: ["Reviewers and approvers declare *financial, academic and personal* interests once a year, and again when a topic touches one.", "Người thẩm định và phê duyệt khai báo lợi ích *tài chính, học thuật và cá nhân* mỗi năm một lần, và khai lại khi chủ đề có liên quan."] },
        { software: false, title: ["Step aside", "Rút khỏi việc xét duyệt"], text: ["Anyone with an interest in a record *hands it over*. Authors do not review conclusions drawn from their own study.", "Người có lợi ích liên quan đến bản ghi phải *chuyển cho người khác*. Tác giả không thẩm định kết luận rút ra từ nghiên cứu của mình."] },
        { software: false, title: ["Keep it visible", "Công khai"], text: ["Declared interests are *open to all members* and kept with the review.", "Các lợi ích đã khai báo được *mọi thành viên xem được* và lưu cùng hồ sơ thẩm định."] }
      ]
    },
    {
      id: "risk", title: ["High-risk knowledge", "Tri thức có nguy cơ cao"],
      rules: [
        { software: false, title: ["What counts", "Thế nào là nguy cơ cao"], text: ["Content that could harm a child if wrong: *radiation dose, contrast media, sedation, MRI safety, emergencies, suspected abuse*.", "Nội dung có thể gây hại cho trẻ nếu sai: *liều bức xạ, thuốc cản quang, an thần, an toàn MRI, cấp cứu, nghi bạo hành*."] },
        { software: false, title: ["Two reviewers", "Hai người thẩm định"], text: ["Two people review it *independently*. At least one works outside the department that wrote it.", "Hai người thẩm định *độc lập*. Ít nhất một người ngoài khoa đã soạn nội dung."] },
        { software: true, title: ["A deputy", "Người thay thế"], text: ["Critical records name a *deputy* as well as an owner, so that nobody is the only one who knows.", "Bản ghi trọng yếu phải có *người thay thế* bên cạnh người phụ trách, để không ai là người duy nhất nắm rõ."] },
        { software: true, title: ["Clinical use", "Dùng trong lâm sàng"], text: ["Needs a separate *clinical approval* with a reference to the decision of the hospital.", "Cần *phê duyệt lâm sàng* riêng, kèm số quyết định của bệnh viện."] }
      ]
    },
    {
      id: "procedures", title: ["Procedures", "Quy trình"],
      rules: [
        { software: true, title: ["Contribute and review", "Đóng góp và thẩm định"], text: ["Draft, evidence review, approval: *in that order*, each by another person, each with a written reason.", "Bản nháp, thẩm định bằng chứng, phê duyệt: *đúng thứ tự đó*, mỗi bước một người khác, mỗi bước có lý do bằng văn bản."] },
        { software: false, title: ["Disagree", "Khi có ý kiến khác nhau"], text: ["A justified disagreement is *written into the record*, not hidden by a vote.", "Ý kiến khác biệt có căn cứ được *ghi vào bản ghi*, không bị che đi bằng biểu quyết."] },
        { software: false, title: ["Appeal", "Khiếu nại"], text: ["Anyone may appeal within *30 days*. Someone who took no part in the decision answers within 10 working days.", "Ai cũng có thể khiếu nại trong *30 ngày*. Người không tham gia quyết định trước đó trả lời trong 10 ngày làm việc."] },
        { software: false, title: ["Correct", "Sửa lỗi"], text: ["A reported error is acknowledged within *2 working days*. If a child could be harmed, the record is withdrawn first and discussed later.", "Lỗi được báo phải được xác nhận trong *2 ngày làm việc*. Nếu có thể gây hại cho trẻ, bản ghi được rút trước rồi mới bàn sau."] },
        { software: true, title: ["Replace or retire", "Thay thế hoặc ngừng dùng"], text: ["Approved records are *never edited or deleted*. A new version replaces them, and the old one stays readable.", "Bản ghi đã phê duyệt *không bao giờ bị sửa hay xóa*. Phiên bản mới thay thế, bản cũ vẫn đọc được."] }
      ]
    },
    {
      id: "history", title: ["Versions and audit", "Phiên bản và truy vết"],
      rules: [
        { software: true, title: ["Everything is kept", "Lưu lại tất cả"], text: ["Who, in which role, when, why, and what changed. The history is *chained*, so that tampering shows.", "Ai, với vai trò nào, khi nào, vì sao và thay đổi gì. Lịch sử được *nối chuỗi* nên việc sửa trộm sẽ lộ ra."] },
        { software: false, title: ["Checked twice a year", "Kiểm tra hai lần mỗi năm"], text: ["An *auditor* verifies the history, and restores a backup on another computer to prove that it works.", "*Người kiểm toán* xác minh lịch sử và khôi phục thử bản sao lưu trên máy khác để chứng minh dùng được."] }
      ]
    },
    {
      id: "rights", title: ["Rights, privacy and use of data", "Bản quyền, riêng tư và sử dụng dữ liệu"],
      rules: [
        { software: true, title: ["Rights for each figure", "Quyền cho từng hình"], text: ["Storing, showing, annotating and sharing are *separate decisions*. Unknown means no.", "Lưu trữ, hiển thị, chú giải và chia sẻ là *các quyết định riêng*. Chưa rõ nghĩa là không được."] },
        { software: true, title: ["Open PDFs", "PDF mở"], text: ["Kept only under a *Creative Commons licence* confirmed by the article and by the open dataset.", "Chỉ lưu khi có *giấy phép Creative Commons* được cả bài báo và kho dữ liệu mở xác nhận."] },
        { software: "part", title: ["No patient data", "Không có dữ liệu người bệnh"], text: ["The software refuses common identifiers, but *people stay responsible* for what they write or upload.", "Phần mềm từ chối các thông tin định danh thường gặp, nhưng *con người vẫn chịu trách nhiệm* về nội dung mình ghi hoặc tải lên."] },
        { software: false, title: ["No training of AI", "Không dùng để huấn luyện AI"], text: ["Source texts and figures are *not used to train* AI models.", "Văn bản và hình ảnh nguồn *không được dùng để huấn luyện* mô hình AI."] }
      ]
    },
    {
      id: "updates", title: ["Review dates and urgent updates", "Lịch xem lại và cập nhật khẩn"],
      rules: [
        { software: true, title: ["Every record has a date", "Bản ghi nào cũng có hạn"], text: ["No approval without a *review date*. Overdue records are counted and reported.", "Không phê duyệt nếu thiếu *ngày xem lại*. Bản ghi quá hạn được đếm và báo cáo."] },
        { software: false, title: ["How long", "Thời hạn"], text: ["At most *24 months*. High-risk knowledge and AI: at most 12 months.", "Tối đa *24 tháng*. Tri thức nguy cơ cao và AI: tối đa 12 tháng."] },
        { software: false, title: ["At once", "Xem lại ngay"], text: ["When a source is *retracted* or questioned, a new guideline disagrees, a safety alert appears, or a serious error is reported.", "Khi nguồn bị *rút* hoặc bị nghi ngờ, có khuyến cáo mới trái ngược, có cảnh báo an toàn, hoặc có báo cáo lỗi nghiêm trọng."] }
      ]
    }
  ]
};
