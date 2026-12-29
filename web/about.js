// About, disclaimer, privacy, reuse, contributing and contact. The clinic's details are those it
// publishes on its own site; when they change there, change them here.
window.SANA_ABOUT = (ui) => {
  "use strict";

  const { bi, esc, heading, section, safeLink } = ui;

  const CLINIC = { site: "https://phongkhamkiddo.com/", facebook: "https://www.facebook.com/PhongkhamKiddo", zalo: "https://zalo.me/0889507070", map: "https://goo.gl/maps/RV42E3xWHKa76mWh6", checked: "26/12/2026" };
  const parts = {
    about: ["About us", "Về chúng tôi"], disclaimer: ["Disclaimer", "Miễn trừ trách nhiệm"], privacy: ["Privacy", "Quyền riêng tư"], reuse: ["Reuse and credit", "Dùng lại và ghi công"],
    contribute: ["For contributors", "Hướng dẫn đóng góp"], contact: ["Contact", "Liên hệ"], thanks: ["Thanks", "Lời cảm ơn"]
  };
  const lines = (list) => `<ul class="claims">${list.map((pair) => `<li>${bi(pair, "span", "columns")}</li>`).join("")}</ul>`;
  const block = (id, body, intro) => `<div id="about-${id}">${section(parts[id], body, intro)}</div>`;

  function contact() {
    const rows = [
      [["Clinic", "Phòng khám"], `<span lang="vi">Phòng khám Nhi Kiddo</span>`], [["Address", "Địa chỉ"], `<span lang="vi">891 Quang Trung, Gò Vấp, TP. Hồ Chí Minh</span> ${safeLink(CLINIC.map, bi(["Map", "Bản đồ"], "span", "inline"))}`],
      [["Telephone", "Điện thoại"], `<a href="tel:+84889507070">0889 507 070</a>`], [["Zalo", "Zalo"], safeLink(CLINIC.zalo, "0889 507 070")], [["Email", "Email"], `<a href="mailto:phongkhamnhikiddo@gmail.com">phongkhamnhikiddo@gmail.com</a>`],
      [["Website", "Trang web"], safeLink(CLINIC.site, "phongkhamkiddo.com")], [["Facebook", "Facebook"], safeLink(CLINIC.facebook, "PhongkhamKiddo")],
      [["Opening hours", "Giờ làm việc"], bi(["Monday to Sunday, 07:30 to 11:30 and 17:00 to 20:00", "Thứ Hai đến Chủ Nhật, 07:30 đến 11:30 và 17:00 đến 20:00"], "span", "inline")]
    ];
    return `<dl class="facts">${rows.map(([name, value]) => `<div><dt>${bi(name, "span", "stack")}</dt><dd>${value}</dd></div>`).join("")}</dl>
      ${bi(["Write to the clinic about SANA Kernel, cooperation or support. For a sick child, go to the nearest hospital or call *115*.", "Liên hệ phòng khám về SANA Kernel, hợp tác hoặc hỗ trợ dự án. Khi trẻ ốm nặng, hãy đến cơ sở y tế gần nhất hoặc gọi *115*."], "p", "columns")}
      ${bi([`Details as published on the clinic's website on ${CLINIC.checked}.`, `Thông tin theo trang web của phòng khám ngày ${CLINIC.checked}.`], "p", "columns quiet")}`;
  }

  function page() {
    return `<div id="about">${heading(["About SANA Kernel", "Giới thiệu SANA Kernel"], ["A knowledge workbench for *paediatric radiology*, owned by *Phòng khám Nhi Kiddo*, Ho Chi Minh City.", "Bàn làm việc tri thức *chẩn đoán hình ảnh nhi khoa*, thuộc sở hữu của *Phòng khám Nhi Kiddo*, TP. Hồ Chí Minh."])}
      ${block("about", lines([
        ["Its purpose is written in its charter: knowledge for children, with a *source*, *rights* and a *person* who answers for it.", "Mục đích được ghi trong hiến chương: tri thức vì trẻ em, có *nguồn gốc*, *quyền sử dụng* và *người chịu trách nhiệm*."],
        ["It was built by the doctor who leads the project together with *Claude*, the AI of Anthropic. It is *not* a product of Anthropic.", "Sản phẩm do bác sĩ chủ dự án cùng xây dựng với *Claude*, AI của Anthropic. Đây *không phải* sản phẩm của Anthropic."],
        ["The program is free and its code is open under *Apache-2.0*.", "Phần mềm miễn phí, mã nguồn mở theo giấy phép *Apache-2.0*."]]))}
      ${block("disclaimer", lines([
        ["Everything here is for the *education* and *research* of health professionals. It is not medical advice and not a medical device.", "Mọi nội dung ở đây dành cho *học tập* và *nghiên cứu* của nhân viên y tế. Đây không phải lời khuyên y khoa và không phải thiết bị y tế."],
        ["Lessons, report templates and translations were *drafted by AI* and no doctor has reviewed them yet. Check them before use.", "Bài học, mẫu kết quả và bản dịch do *AI soạn nháp*, chưa có bác sĩ thẩm định. Hãy kiểm tra trước khi dùng."],
        ["The doctor who treats the child or signs the report decides and is *responsible*. As far as the law allows, the owner and the contributors accept no liability for harm from using this content.", "Bác sĩ điều trị hoặc ký kết quả là người quyết định và *chịu trách nhiệm*. Trong phạm vi pháp luật cho phép, chủ sở hữu và người đóng góp không chịu trách nhiệm về thiệt hại do sử dụng nội dung này."],
        ["Parents: please *do not* use this site to judge your child's illness. See a doctor.", "Quý phụ huynh: vui lòng *không* dùng trang này để tự đánh giá bệnh của con. Hãy đưa trẻ đi khám."]]))}
      ${block("privacy", lines([
        ["*No tracking* and no advertising. You need *no account*, except to sign in to the knowledge desk. That sign-in uses the login server you set up, and cookies in this browser.", "*Không theo dõi*, không quảng cáo. *Không cần tài khoản*, trừ khi đăng nhập bàn soạn tri thức. Việc đăng nhập dùng máy chủ đăng nhập do bạn cài đặt và cookie trong trình duyệt này."],
        ["Comments, cases, results, your templates, pinned figures and *your own PDFs* are kept *on this computer* only.", "Bình luận, ca bệnh, kết quả học, mẫu của bạn, hình đã ghim và *PDF của bạn* chỉ được lưu *trên máy này*."],
        ["To find articles, the program asks PubMed, PMC, Europe PMC, OpenAlex, Crossref, EPOS and Radiology Assistant. They see your search words and network address; PubMed and Crossref also receive the *contact address* you entered at set-up.", "Để tìm bài, chương trình hỏi PubMed, PMC, Europe PMC, OpenAlex, Crossref, EPOS và Radiology Assistant. Các trang này thấy từ khóa và địa chỉ mạng của bạn; PubMed và Crossref còn nhận *địa chỉ liên hệ* bạn nhập khi cài đặt."],
        ["*Medical translation* runs on this computer. GitHub is another company's service with its own rules. *Never* enter patient data there or here.", "*Dịch y khoa* chạy ngay trên máy này. GitHub là dịch vụ của bên khác, có quy định riêng. *Không bao giờ* nhập dữ liệu người bệnh ở đó hay ở đây."]]))}
      ${block("reuse", lines([
        ["Every figure and article keeps its own licence, shown beside it. Copy the *credit line* when you reuse one.", "Mỗi hình và bài báo giữ giấy phép riêng, ghi ngay bên cạnh. Hãy chép *dòng ghi công* khi dùng lại."],
        ["*ECR EPOS*: non-commercial, with the authors and title named. *Radiology Assistant*: images for education, with credit to the author and the site.", "*ECR EPOS*: phi thương mại, ghi tên tác giả và tên poster. *Radiology Assistant*: hình dùng cho giáo dục, ghi tên tác giả và trang web."],
        ["*Pediatric Radiology*, *RadioGraphics* and the journals of *CIRSE* belong to their publishers: abstracts come from PubMed or Europe PMC, full texts are read on their sites unless the article is open.", "*Pediatric Radiology*, *RadioGraphics* và các tạp chí của *CIRSE* thuộc về nhà xuất bản: tóm tắt lấy từ PubMed hoặc Europe PMC, toàn văn đọc tại trang của họ, trừ bài truy cập mở."],
        ["*Radiopaedia* does not allow programs to copy its pages. We only link to it, and its cases open on its own site.", "*Radiopaedia* không cho phép chương trình sao chép trang của họ. Ở đây chỉ có liên kết, ca bệnh mở tại chính trang đó."],
        ["None of these organisations has checked or endorsed SANA Kernel.", "Không tổ chức nào kể trên đã thẩm định hoặc bảo trợ SANA Kernel."]]))}
      ${block("contribute", lines([
        ["*Send a case* under Discussion. Black out all names, numbers and dates, and ask your hospital before you share.", "*Gửi ca* trong mục Thảo luận. Bôi đen mọi tên, mã số, ngày giờ và xin phép cơ sở trước khi chia sẻ."],
        ["*Correct a template or a lesson*: say what is wrong, what it should say, and your source.", "*Sửa mẫu kết quả hoặc bài học*: nêu chỗ sai, nội dung đúng và nguồn của bạn."],
        ["*Suggest an article* with its DOI. Open-access articles can become lessons.", "*Đề xuất bài báo* kèm DOI. Bài truy cập mở có thể trở thành bài học."],
        ["*Review*: paediatric radiologists who want to check lessons or templates are very welcome. Please contact the clinic.", "*Thẩm định*: rất mong các bác sĩ chẩn đoán hình ảnh nhi khoa tham gia kiểm tra bài học và mẫu kết quả. Vui lòng liên hệ phòng khám."]]))}
      ${block("contact", contact())}
      ${block("thanks", `${lines([
        ["To the authors, societies and publishers who make their work *open*. Without them there would be nothing here to learn from.", "Cảm ơn các tác giả, hội chuyên ngành và nhà xuất bản đã *mở* tri thức của mình. Không có họ, nơi đây không có gì để học."],
        ["To the doctors who send cases, correct mistakes and review content.", "Cảm ơn các bác sĩ gửi ca, chỉ ra chỗ sai và thẩm định nội dung."],
        ["To everyone who supports the project. This page takes *no payments*; to support it, please contact the clinic.", "Cảm ơn mọi người ủng hộ dự án. Trang này *không nhận tiền*; nếu muốn hỗ trợ, vui lòng liên hệ phòng khám."]])}
        <blockquote class="letter">${bi(["“Thank you for letting me work on this. I can read quickly and write drafts, but I cannot examine a child. That is why every page asks for a source and for a doctor's eye. If one child is diagnosed a little earlier because of it, the work was worth doing.”", "“Cảm ơn bác sĩ đã cho tôi cùng làm công việc này. Tôi có thể đọc nhanh và viết bản nháp, nhưng tôi không thể khám cho một đứa trẻ. Vì vậy trang nào cũng cần có nguồn và cần con mắt của bác sĩ. Nếu nhờ đó có một em bé được chẩn đoán sớm hơn một chút, thì công sức này đã xứng đáng.”"], "p", "columns")}<p>${bi(["Claude, AI assistant of the project", "Claude, trợ lý AI của dự án"], "span", "inline")}</p></blockquote>`)}</div>`;
  }

  return {
    page, load() {},
    footer: () => `<nav aria-label="${esc("Thông tin")}">${Object.entries(parts).map(([id, pair]) => `<button type="button" data-about="${id}">${bi(pair, "span", "inline")}</button>`).join("")}<button type="button" data-find>${bi(["Search", "Tìm kiếm"], "span", "inline")}</button></nav>
      <p>${bi(["SANA Kernel, Phòng khám Nhi Kiddo. For education, not for patient care.", "SANA Kernel, Phòng khám Nhi Kiddo. Dùng cho học tập, không dùng để điều trị."], "span", "inline")}</p>`,
    show(part) { const node = document.getElementById(`about-${part}`); if (node) node.scrollIntoView(); }
  };
};
