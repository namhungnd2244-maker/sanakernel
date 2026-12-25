(() => {
  "use strict";

  const root = document.documentElement;
  const byId = (id) => document.getElementById(id);
  const pageContent = byId("page-content");
  const sidebar = byId("sidebar");
  const mobileMenu = byId("mobile-menu");
  const commandDialog = byId("command-dialog");
  const navButtons = Array.from(document.querySelectorAll("[data-view]"));
  const TERMS = window.SANA_TERMS;

  // -- Bilingual text ---------------------------------------------------------
  // Every string is written once as an English-Vietnamese pair. CSS shows one
  // language, or both in aligned columns. *Asterisks* mark key terms: the n-th
  // term on one side is the counterpart of the n-th term on the other.

  const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const rich = (text) => esc(text).replace(/\*(.+?)\*/g, "<b>$1</b>");
  const bi = (pair, tag = "span", cls = "") =>
    `<${tag} class="bi ${cls}"><span lang="en">${rich(pair[0])}</span><span lang="vi">${rich(pair[1])}</span></${tag}>`;

  // A row is one idea: optional number, title, explanation, and who or what is behind it.
  const row = ({ mark = "", title, text, meta }) =>
    `<li class="row${mark ? "" : " plain"}">${mark ? `<span class="mark">${mark}</span>` : ""}${bi(title, "h3")}${text ? bi(text, "p") : ""}${meta ? bi(meta, "p", "meta") : ""}</li>`;
  const rows = (items, tag = "ul", numbered = false) =>
    `<${tag} class="rows">${items.map((item, i) => row(numbered ? { ...item, mark: i + 1 } : item)).join("")}</${tag}>`;
  const section = (title, body, intro) =>
    `<section class="block">${bi(title, "h2", "pair")}${intro ? bi(intro, "p", "pair intro") : ""}${body}</section>`;
  const rule = (title, text) => `<aside class="rule">${bi(title, "h2", "pair")}${bi(text, "p", "pair")}</aside>`;
  const heading = (title, text) => `<header class="head">${bi(title, "h1", "pair")}${bi(text, "p", "pair lead")}</header>`;

  const icons = {
    overview: "M4 11l8-7 8 7v9H4zM10 20v-6h4v6",
    evidence: "M6 3h9l4 4v14H6zM9 11h7M9 15h7M9 7h3",
    figures: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15 9h.01",
    rights: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    review: "M4 12l5 5L20 6",
    audit: "M5 5h.01M5 12h.01M5 19h.01M10 5h10M10 12h10M10 19h10",
    terms: "M4 5h7v15H4zM13 5h7v15h-7M7 9h1M16 9h1"
  };
  const names = {
    overview: ["Overview", "Tổng quan"],
    evidence: ["Scientific evidence", "Bằng chứng khoa học"],
    figures: ["Figure library", "Thư viện hình ảnh"],
    rights: ["Usage rights", "Quyền sử dụng"],
    review: ["Scientific review", "Thẩm định khoa học"],
    audit: ["Audit trail", "Nhật ký truy vết"],
    terms: ["Medical terms", "Thuật ngữ y khoa"]
  };
  const icon = (view) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[view]}"/></svg>`;

  // -- Overview ---------------------------------------------------------------

  // A schematic posteroanterior left hand of a growing child: each long bone has a
  // separate epiphysis, and the gap between them is the growth plate.
  function handDrawing() {
    const bones = [], plates = [], caps = [], flesh = [];
    const rad = Math.PI / 180;
    const n = (value) => value.toFixed(1);
    const at = (x, y, angle, body) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${angle})">${body}</g>`;
    const shaft = (L, w) => {
      const m = w * 0.6, h = w * 0.86;
      return `<path d="M${-w} 0C${-w} ${-L * 0.22} ${-m} ${-L * 0.3} ${-m} ${-L * 0.52}S${-h} ${-L * 0.8} ${-h} ${-L + h * 0.7}Q${-h} ${-L} 0 ${-L}T${h} ${-L + h * 0.7}C${h} ${-L * 0.8} ${m} ${-L * 0.72} ${m} ${-L * 0.52}S${w} ${-L * 0.22} ${w} 0Q0 ${w * 0.3} ${-w} 0Z"/>`;
    };
    const plate = (y, w) => `<path d="M${-w * 0.85} ${y}Q0 ${y + 2} ${w * 0.85} ${y}"/>`;
    const chain = (x, y, segments, baseCap) => {
      const points = [[x, y]];
      segments.forEach(([angle, L, w], i) => {
        const up = (d) => { x += d * Math.sin(angle * rad); y -= d * Math.cos(angle * rad); };
        if (i > 0 || baseCap) {
          caps.push(at(x, y, angle, `<ellipse cy="-3" rx="${w * 0.88}" ry="3.6"/>`));
          up(7);
          plates.push(at(x, y, angle, plate(1.5, w)));
          up(3);
        }
        bones.push(at(x, y, angle, shaft(L, w)));
        up(L);
        if (i === 0 && !baseCap) {
          up(3);
          plates.push(at(x, y, angle, plate(0, w * 0.9)));
          up(3);
          caps.push(at(x, y, angle, `<ellipse cy="-5" rx="${w * 0.88}" ry="6"/>`));
          up(11);
        }
        up(4);
        points.push([x, y]);
      });
      flesh.push(`<polyline points="${points.map((p) => p.map(n).join()).join(" ")}"/>`);
    };
    chain(236, 366, [[11, 80, 9], [9, 52, 8.5], [7, 31, 7.5], [6, 20, 6]]);
    chain(209, 360, [[2, 82, 9], [1, 59, 8.5], [0, 37, 7.5], [0, 22, 6]]);
    chain(183, 364, [[-8, 74, 8.5], [-9, 54, 8], [-9, 35, 7], [-8, 21, 6]]);
    chain(159, 374, [[-18, 66, 8], [-20, 42, 7.5], [-20, 25, 6.5], [-20, 18, 5.5]]);
    chain(258, 396, [[44, 48, 10], [35, 34, 9], [28, 24, 7.5]], true);
    const carpals = [[208, 384, 13, 16], [181, 387, 12, 14], [163, 405, 9, 9], [192, 413, 10, 9], [226, 409, 9, 11], [247, 393, 7, 7], [233, 386, 6, 7]]
      .map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`).join("");
    const forearm = `<path d="M196 462Q225 454 254 462C250 500 240 520 240 580H206C206 520 200 500 196 462Z"/><path d="M152 466Q166 460 181 466C178 500 176 520 176 580H156C157 520 155 500 152 466Z"/>`;
    const label = (x, y, anchor, pair) =>
      `<g class="label" text-anchor="${anchor}"><text lang="en" x="${x}" y="${y}">${pair[0].map((t, i) => `<tspan x="${x}" dy="${i ? "1.15em" : 0}">${t}</tspan>`).join("")}</text><text lang="vi" x="${x}" y="${y}">${pair[1].map((t, i) => `<tspan x="${x}" dy="${i ? "1.15em" : 0}">${t}</tspan>`).join("")}</text></g>`;
    return `<svg class="hand" viewBox="0 70 480 500" role="img" aria-label="Schematic hand of a growing child. Hình vẽ sơ đồ bàn tay trẻ đang lớn.">
      <defs><linearGradient id="bone"><stop stop-color="#eef6f5"/><stop offset=".28" stop-color="#9fb4b4"/><stop offset=".72" stop-color="#93a9a9"/><stop offset="1" stop-color="#e4efee"/></linearGradient></defs>
      <g class="flesh">${flesh.join("")}<path d="M150 372L176 300 246 300 262 372 262 430 248 470 240 580H160L156 470 146 420Z"/></g>
      <g class="bones">${bones.join("")}${carpals}${forearm}</g>
      <g class="caps">${caps.join("")}<path d="M199 446Q226 434 252 447 251 455 226 452 201 455 199 446Z"/><ellipse cx="167" cy="452" rx="11" ry="5"/></g>
      <g class="plates">${plates.join("")}<path d="M198 458.5Q225 450 253 458.5M154 462Q167 457 180 462"/></g>
      <g class="leads"><path d="M277 197L318 170"/><path d="M255 450L322 470"/><path d="M152 406L112 418"/></g>
      ${label(324, 158, "start", [["Growth plate"], ["Sụn tiếp hợp"]])}
      ${label(328, 476, "start", [["Epiphysis"], ["Đầu xương"]])}
      ${label(106, 414, "end", [["Carpal", "bones"], ["Xương", "cổ tay"]])}
    </svg>`;
  }

  const lifecycle = [
    { title: ["Draft", "Bản nháp"], text: ["A signed-in contributor adds the record with its sources.", "Người đóng góp đã đăng nhập thêm bản ghi kèm tài liệu nguồn."], meta: ["Contributor", "Người đóng góp"] },
    { title: ["Evidence reviewed", "Đã thẩm định bằng chứng"], text: ["Someone else judges the *evidence* and whether it applies to *children*.", "Một người khác đánh giá *bằng chứng* và khả năng áp dụng cho *trẻ em*."], meta: ["Scientific reviewer", "Người thẩm định khoa học"] },
    { title: ["Approved reference", "Tài liệu tham khảo được phê duyệt"], text: ["A third person approves it for teaching, research and lookup.", "Người thứ ba phê duyệt để dùng trong đào tạo, nghiên cứu và tra cứu."], meta: ["Knowledge approver", "Người phê duyệt tri thức"] },
    { title: ["Clinically approved", "Được phê duyệt lâm sàng"], text: ["Needs a separate *local clinical approval* on file.", "Cần thêm *văn bản phê duyệt lâm sàng tại cơ sở*."], meta: ["Knowledge approver", "Người phê duyệt tri thức"] },
    { title: ["Superseded or retired", "Được thay thế hoặc ngừng sử dụng"], text: ["The old version stays readable, with the reason for the change.", "Phiên bản cũ vẫn đọc được, kèm lý do thay đổi."], meta: ["Steward", "Người quản lý tri thức"] }
  ];

  // Charter article 8.1.
  const charterRules = [
    { title: ["No source, no claim", "Không có nguồn thì không khẳng định"], text: ["Content without traceable *provenance* is never shown as established knowledge.", "Nội dung không truy xuất được *nguồn gốc* không được trình bày như tri thức đã xác lập."] },
    { title: ["No review, no approval label", "Chưa thẩm định thì không ghi nhãn phê duyệt"], text: ["Content without appropriate *review* is never labelled as professionally approved.", "Nội dung chưa được *thẩm định* phù hợp không được gắn nhãn phê duyệt chuyên môn."] },
    { title: ["Adult findings stay adult", "Kết luận ở người lớn không mặc nhiên áp dụng cho trẻ"], text: ["They need a *pediatric appraisal* before anyone applies them to children.", "Phải có *đánh giá nhi khoa* trước khi áp dụng cho trẻ em."] },
    { title: ["AI output is not a diagnosis", "Kết quả của AI không phải là chẩn đoán"], text: ["It is never presented as *confirmed by a clinician*.", "Không được trình bày như chẩn đoán đã được *bác sĩ xác nhận*."] },
    { title: ["Patient data stays within its permission", "Dữ liệu người bệnh chỉ dùng trong phạm vi cho phép"], text: ["Use must match the authorized *purpose*, *permission* and *safeguards*.", "Việc sử dụng phải đúng *mục đích*, *sự cho phép* và *biện pháp bảo vệ* đã được phê duyệt."] },
    { title: ["No single point of failure", "Không phụ thuộc vào một điểm duy nhất"], text: ["Not one *person*, one *vendor* or one closed *file format*.", "Không phụ thuộc vào một *cá nhân*, một *nhà cung cấp* hay một *định dạng* đóng."] }
  ];

  function overviewPage() {
    const actions = (lang, evidence, terms) =>
      `<span lang="${lang}"><button class="button primary" type="button" data-go="evidence">${evidence}</button><button class="button" type="button" data-go="terms">${terms}</button></span>`;
    return `
      <section class="hero">
        ${bi(["Knowledge for children. Wisdom for humanity.", "Tri thức vì trẻ em. Trí tuệ vì nhân loại."], "h1")}
        ${bi(["*Children are not small adults.* SANA Kernel keeps pediatric radiology knowledge together with its *source*, its *usage rights* and the *people accountable* for it.", "*Trẻ em không phải là người lớn thu nhỏ.* SANA Kernel lưu giữ tri thức chẩn đoán hình ảnh nhi khoa cùng với *nguồn gốc*, *quyền sử dụng* và *người chịu trách nhiệm*."], "p", "lead")}
        <div class="bi actions">${actions("en", "Check an article", "Look up a term")}${actions("vi", "Kiểm tra bài báo", "Tra thuật ngữ")}</div>
        <figure>${handDrawing()}${bi(["Schematic drawing, not a patient image", "Hình vẽ sơ đồ, không phải ảnh người bệnh"], "figcaption", "stack")}</figure>
      </section>
      ${section(["How a record becomes official", "Một bản ghi trở thành chính thức như thế nào"], rows(lifecycle, "ol", true).replace("rows", "rows track"), ["Contributor, reviewer and approver must be *three different people*.", "Người đóng góp, người thẩm định và người phê duyệt phải là *ba người khác nhau*."])}
      ${section(["Six rules that cannot be waived", "Sáu quy tắc không được miễn trừ"], rows(charterRules), ["From article 8.1 of the SANA Kernel charter.", "Theo điều 8.1 của Hiến chương SANA Kernel."])}`;
  }

  // -- Evidence ---------------------------------------------------------------

  const comparisons = [
    { title: ["DOI", "DOI"], text: ["Crossref and PubMed must return the *same DOI*.", "Crossref và PubMed phải trả về *cùng một DOI*."] },
    { title: ["PMID", "PMID"], text: ["PubMed must confirm it. A PubMed record *without a DOI* is refused, because Crossref cannot check it.", "PubMed phải xác nhận. Bản ghi PubMed *không có DOI* bị từ chối vì Crossref không thể đối chiếu."] },
    { title: ["Article title", "Tên bài báo"], text: ["Must match after ignoring *formatting*, such as special spaces or a final full stop.", "Phải trùng khớp sau khi bỏ qua khác biệt về *định dạng*, như khoảng trắng đặc biệt hay dấu chấm cuối."] },
    { title: ["Journal", "Tạp chí"], text: ["The Crossref title must match. PubMed may match through a *linked ISSN* instead.", "Tên trên Crossref phải khớp. PubMed có thể khớp qua *ISSN liên kết*."] },
    { title: ["Year", "Năm xuất bản"], text: ["The *first publication year* must agree. Other date differences are kept as a warning.", "*Năm xuất bản lần đầu* phải thống nhất. Khác biệt về ngày khác được lưu thành cảnh báo."] }
  ];

  function evidencePage() {
    return `
      ${heading(names.evidence, ["Confirm which *article* you have before making claims about its journal, figures or usage rights.", "Xác định đúng *bài báo* trước khi kết luận về tạp chí, hình ảnh hoặc quyền sử dụng."])}
      <form class="tool" id="evidence-form">
        <label for="evidence-query">${bi(["DOI, PMID or article title", "DOI, PMID hoặc tên bài báo"], "span", "inline")}</label>
        <div class="ask"><input id="evidence-query" name="query" type="search" autocomplete="off" placeholder="10.1007/s00247-023-05604-x"><button class="button primary" type="submit">${bi(["Recognize", "Nhận dạng"], "span", "inline")}</button></div>
        <div id="evidence-feedback" role="status">${bi(["Recognized on this page only; *no network request* is sent.", "Chỉ nhận dạng ngay trên trang; *không gửi yêu cầu* qua mạng."], "p", "columns")}</div>
      </form>
      ${section(["What must agree between Crossref and PubMed", "Crossref và PubMed phải thống nhất những gì"], rows(comparisons), ["One mismatch is enough to stop the verification.", "Chỉ một điểm không khớp là dừng xác minh."])}
      ${rule(["A real article is not proof of a good journal", "Bài báo có thật không chứng minh tạp chí tốt"], ["A verified DOI or PMID says nothing about *Q1 or Q2*. Journal ranking is a separate check, by a different person.", "DOI hoặc PMID đã xác minh không nói lên *Q1 hay Q2*. Xếp hạng tạp chí là bước kiểm tra riêng, do người khác thực hiện."])}`;
  }

  function recognize(raw) {
    const query = raw.trim();
    const doi = query.replace(/^(https?:\/\/(dx\.)?doi\.org\/|doi:\s*)/i, "");
    const pmid = query.replace(/^pmid:?\s*/i, "");
    if (!query) return { kind: "empty" };
    if (/^10\.\d{4,9}\/\S+$/.test(doi)) return { kind: "doi", value: doi };
    if (/^[1-9]\d{0,7}$/.test(pmid)) return { kind: "pmid", value: pmid };
    return { kind: "title", value: query };
  }

  function showRecognition() {
    const found = recognize(byId("evidence-query").value);
    const messages = {
      empty: ["Enter a DOI, a PMID or a title.", "Hãy nhập DOI, PMID hoặc tên bài báo."],
      doi: ["This has the form of a *DOI*. Crossref would be asked first, then PubMed.", "Đây là chuỗi có dạng *DOI*. Hệ thống sẽ hỏi Crossref trước, sau đó đến PubMed."],
      pmid: ["This has the form of a *PMID*. PubMed would be asked for its DOI, then Crossref would check it.", "Đây là chuỗi có dạng *PMID*. Hệ thống sẽ hỏi PubMed để lấy DOI, sau đó Crossref đối chiếu."],
      title: ["Read as a *title*. A title alone cannot be verified: find the article's DOI or PMID.", "Được hiểu là *tên bài báo*. Chỉ có tên thì chưa thể xác minh: hãy tìm DOI hoặc PMID của bài."]
    };
    const sent = ["Preview: *no network request* was sent.", "Bản xem trước: *không gửi yêu cầu* qua mạng."];
    byId("evidence-feedback").innerHTML =
      `${found.value ? `<code>${esc(found.value)}</code>` : ""}${bi(messages[found.kind], "p", "columns")}${found.value ? bi(sent, "p", "columns quiet") : ""}`;
  }

  // -- Figures ----------------------------------------------------------------

  const choice = { visual_type: "radiograph", modality: "radiography", anatomy_regions: "Musculoskeletal", age_groups: "school_age" };
  const choiceSource = { visual_type: "visual_types", modality: "modalities", anatomy_regions: "anatomy_regions", age_groups: "age_groups" };
  const figureParts = [
    { title: ["The exact figure", "Đúng hình cần dùng"], text: ["*Figure number*, panel and the publisher's own page for it.", "*Số hình*, phần hình và trang gốc của nhà xuất bản."] },
    { title: ["The original caption", "Chú thích gốc"], text: ["Kept word for word. A person must *confirm it* against the publisher's page.", "Giữ nguyên văn. Phải có người *xác nhận* với trang của nhà xuất bản."] },
    { title: ["The pediatric context", "Bối cảnh nhi khoa"], text: ["*Age group*, anatomical region, modality and diagnostic task.", "*Nhóm tuổi*, vùng giải phẫu, kỹ thuật hình ảnh và nhiệm vụ chẩn đoán."] },
    { title: ["SANA's own note", "Ghi chú của SANA"], text: ["Stored *apart from* the original caption, so the two are never confused.", "Lưu *tách biệt* với chú thích gốc để không nhầm lẫn."] },
    { title: ["What is never stored", "Những gì không bao giờ lưu"], text: ["*Patient identifiers*, DICOM data or image pixels. The registry holds descriptions only.", "*Thông tin định danh người bệnh*, dữ liệu DICOM hoặc điểm ảnh. Hệ thống chỉ lưu phần mô tả."] }
  ];

  function classification() {
    const picked = Object.entries(choiceSource).map(([field, group]) => TERMS[group].terms.find((term) => term[0] === choice[field]));
    const record = { visual_type: choice.visual_type, modality: choice.modality, anatomy_regions: [choice.anatomy_regions], age_groups: [choice.age_groups] };
    const line = (side) => picked.map((term) => term[side]).join(" · ");
    return `${bi([line(1), line(2)], "p", "columns result")}<pre>${esc(JSON.stringify(record, null, 2))}</pre>`;
  }

  function figuresPage() {
    const picker = ([field, group]) => `<fieldset><legend>${bi([TERMS[group].en, TERMS[group].vi], "span", "inline")}</legend><div class="chips">${
      TERMS[group].terms.map((term) => `<label><input type="radio" name="${field}" value="${esc(term[0])}"${choice[field] === term[0] ? " checked" : ""}>${bi([term[1], term[2]], "span", "inline")}</label>`).join("")}</div></fieldset>`;
    return `
      ${heading(names.figures, ["Each figure has its own *source*, *caption* and *rights*. Verifying the article does not clear its figures.", "Mỗi hình có *nguồn*, *chú thích* và *quyền sử dụng* riêng. Xác minh bài báo không đồng nghĩa hình được phép dùng."])}
      ${section(["Classify a figure", "Phân loại một hình"], `<form class="tool classify" id="classify-form"><div>${Object.entries(choiceSource).map(picker).join("")}</div><output id="classify-result">${classification()}</output></form>`, ["Choose the terms and copy the *codes* into the figure's record.", "Chọn thuật ngữ rồi chép các *mã* vào bản ghi của hình."])}
      ${section(["What a figure record holds", "Bản ghi của một hình gồm những gì"], rows(figureParts))}`;
  }

  // -- Rights -----------------------------------------------------------------

  const rightsActions = [
    { title: ["Store", "Lưu trữ"], text: ["Keep a copy in the library.", "Giữ một bản sao trong thư viện."] },
    { title: ["Display", "Hiển thị"], text: ["Show the figure to readers, with *attribution* when the terms require it.", "Cho người đọc xem hình, kèm *ghi công tác giả* khi điều khoản yêu cầu."] },
    { title: ["Annotate", "Chú giải"], text: ["Mark up the figure. A changed version also needs *derivative use* to be allowed.", "Đánh dấu trên hình. Bản đã chỉnh sửa còn cần được phép tạo *tác phẩm phái sinh*."] },
    { title: ["Distribute", "Phân phối"], text: ["Pass it to others. *Sublicensing* needs its own written reference.", "Chuyển cho người khác. *Cấp phép lại* cần văn bản tham chiếu riêng."] }
  ];
  const rightsTerms = [
    { title: ["Basis", "Căn cứ"], text: ["A Creative Commons licence, publisher *permission*, public domain or another document.", "Giấy phép Creative Commons, *sự cho phép* của nhà xuất bản, thuộc phạm vi công cộng hoặc văn bản khác."] },
    { title: ["Evidence", "Bằng chứng"], text: ["A secure link and a *digital fingerprint* of the document for every action.", "Đường dẫn an toàn và *mã băm* của tài liệu cho từng hành động."] },
    { title: ["Territory", "Phạm vi lãnh thổ"], text: ["The *countries* where the use is allowed.", "Các *quốc gia* được phép sử dụng."] },
    { title: ["Time", "Thời hạn"], text: ["A start date and, if there is one, an *end date*. Expired rights stop working on their own.", "Ngày bắt đầu và *ngày kết thúc* nếu có. Quyền hết hạn tự động mất hiệu lực."] },
    { title: ["Rights officer", "Người phụ trách bản quyền"], text: ["Must *not* be the person who checked the source or did the scientific review.", "*Không* được là người đã xác minh nguồn hoặc thẩm định khoa học."] }
  ];

  function rightsPage() {
    return `
      ${heading(names.rights, ["Permission belongs to one *figure* and one *action*. A licence name alone is not a decision.", "Quyền gắn với từng *hình* và từng *hành động*. Chỉ có tên giấy phép thì chưa đủ để quyết định."])}
      ${section(["Four actions, four decisions", "Bốn hành động, bốn quyết định"], rows(rightsActions))}
      ${section(["What each decision must state", "Mỗi quyết định phải nêu rõ"], rows(rightsTerms))}
      ${rule(["When in doubt, the answer is no", "Còn nghi ngờ thì không được dùng"], ["Rights that are *missing*, *expired* or *outside their territory* block the use. A revocation is kept in the record and cannot be erased.", "Quyền *thiếu*, *hết hạn* hoặc *ngoài phạm vi lãnh thổ* sẽ chặn việc sử dụng. Việc thu hồi được lưu lại và không thể xóa."])}`;
  }

  // -- Review -----------------------------------------------------------------

  const gates = [
    { title: ["Article identity", "Định danh bài báo"], text: ["*Crossref* and *PubMed* agree on the same article.", "*Crossref* và *PubMed* thống nhất về cùng một bài báo."], meta: ["Source verifier", "Người xác minh nguồn"] },
    { title: ["Figure provenance", "Nguồn gốc hình"], text: ["A person confirms the figure and its *original caption*.", "Có người xác nhận hình và *chú thích gốc*."], meta: ["Source verifier", "Người xác minh nguồn"] },
    { title: ["Journal ranking", "Xếp hạng tạp chí"], text: ["Provider, year, *subject category* and quartile, with a saved copy of the evidence.", "Nguồn xếp hạng, năm, *chuyên ngành* và nhóm tứ phân vị, kèm bản lưu bằng chứng."], meta: ["Journal verifier", "Người xác minh tạp chí"] },
    { title: ["Scientific review", "Thẩm định khoa học"], text: ["The content is judged for *quality* and *limits*, with a written reason.", "Đánh giá *chất lượng* và *giới hạn* của nội dung, có ghi lý do."], meta: ["Scientific reviewer", "Người thẩm định khoa học"] },
    { title: ["Rights decision", "Quyết định về quyền sử dụng"], text: ["Every requested *action* has valid permission for this figure.", "Mỗi *hành động* được yêu cầu đều có quyền hợp lệ cho hình này."], meta: ["Rights officer", "Người phụ trách bản quyền"] },
    { title: ["Final approval", "Phê duyệt cuối cùng"], text: ["One named person takes *responsibility* for publishing it.", "Một người có danh tính rõ ràng chịu *trách nhiệm* công bố."], meta: ["Knowledge approver", "Người phê duyệt tri thức"] }
  ];

  function reviewPage() {
    return `
      ${heading(names.review, ["A figure passes *six gates*, in order. Passing one never counts as passing the next.", "Một hình phải qua *sáu cổng kiểm soát* theo thứ tự. Đạt một cổng không có nghĩa là đạt cổng kế tiếp."])}
      ${section(["The six gates", "Sáu cổng kiểm soát"], rows(gates, "ol", true))}
      ${rule(["AI cannot approve its own work", "AI không được tự phê duyệt"], ["Reviewing or approving a knowledge record needs a *person* who signed in themselves and did not write it.", "Thẩm định hoặc phê duyệt bản ghi tri thức cần một *con người* đăng nhập trực tiếp và không phải là người viết bản ghi đó."])}`;
  }

  // -- Audit ------------------------------------------------------------------

  const auditParts = [
    { title: ["Who", "Ai"], text: ["The verified *account* and the application used, taken from the sign-in and never typed by hand.", "*Tài khoản* đã xác thực và ứng dụng được dùng, lấy từ phiên đăng nhập, không nhập tay."] },
    { title: ["With what authority", "Với thẩm quyền nào"], text: ["The *role* that allowed the action.", "*Vai trò* cho phép thực hiện hành động."] },
    { title: ["What changed", "Thay đổi gì"], text: ["The record, its *version*, and the status before and after.", "Bản ghi, *phiên bản*, trạng thái trước và sau."] },
    { title: ["Why", "Vì sao"], text: ["A written *reason*. A status change without one is refused.", "*Lý do* bằng văn bản. Thay đổi trạng thái không có lý do sẽ bị từ chối."] },
    { title: ["When", "Khi nào"], text: ["The *time* of the action, recorded by the server.", "*Thời điểm* thực hiện, do máy chủ ghi nhận."] },
    { title: ["Proof it was not altered", "Bằng chứng không bị sửa"], text: ["Each knowledge event carries the *fingerprint* of the one before it, so a change to history shows.", "Mỗi sự kiện tri thức mang *mã băm* của sự kiện trước, nên việc sửa lịch sử sẽ bị phát hiện."] }
  ];

  function auditPage() {
    return `
      ${heading(names.audit, ["Every change is tied to a *person*, a *role* and a *reason*, and stays on record.", "Mỗi thay đổi gắn với một *người*, một *vai trò* và một *lý do*, và được lưu vĩnh viễn."])}
      ${section(["What every entry records", "Mỗi mục nhật ký ghi lại"], rows(auditParts))}
      ${rule(["No entries to show yet", "Chưa có mục nào để hiển thị"], ["Entries will come from the *protected server*. This page never makes up people, times or decisions.", "Dữ liệu sẽ lấy từ *máy chủ được bảo vệ*. Trang này không tự tạo ra người, thời gian hay quyết định."])}`;
  }

  // -- Terms ------------------------------------------------------------------

  const fold = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
  let termQuery = "";
  let termGroup = "";

  function termList() {
    const words = fold(termQuery).split(/\s+/).filter(Boolean);
    const groups = Object.entries(TERMS).filter(([key]) => !termGroup || key === termGroup).map(([, group]) => {
      const hits = group.terms.filter((term) => words.every((word) => fold(term.join(" ")).includes(word)));
      return hits.length ? `<section class="block">${bi([group.en, group.vi], "h2", "pair")}<dl class="terms">${hits.map(([code, en, vi]) =>
        `<div><dt lang="en">${esc(en)}</dt><dd lang="vi">${esc(vi)}</dd><dd><code>${esc(code)}</code></dd></div>`).join("")}</dl></section>` : "";
    }).join("");
    return groups || bi([`No term matches “${termQuery}”.`, `Không có thuật ngữ nào khớp với “${termQuery}”.`], "p", "columns none");
  }

  function termsPage() {
    const groups = [["", { en: "All", vi: "Tất cả" }], ...Object.entries(TERMS)];
    return `
      ${heading(names.terms, ["The wording used across SANA Kernel, with the *code* stored in each record.", "Cách dùng từ thống nhất trong SANA Kernel, kèm *mã* lưu trong từng bản ghi."])}
      <form class="tool" id="terms-form">
        <label for="terms-query">${bi(["Search in either language, with or without accents", "Tìm bằng tiếng Anh hoặc tiếng Việt, có dấu hoặc không dấu"], "span", "inline")}</label>
        <input id="terms-query" type="search" autocomplete="off" value="${esc(termQuery)}" placeholder="cong huong tu">
        <div class="chips">${groups.map(([key, group]) => `<label><input type="radio" name="group" value="${key}"${termGroup === key ? " checked" : ""}>${bi([group.en, group.vi], "span", "inline")}</label>`).join("")}</div>
      </form>
      <div id="terms-list" aria-live="polite">${termList()}</div>
      ${rule(["This wording still needs a radiologist", "Cách dịch này cần bác sĩ chẩn đoán hình ảnh duyệt"], ["The Vietnamese terms were *drafted with AI*. Treat them as a proposal until a pediatric radiologist has reviewed them.", "Thuật ngữ tiếng Việt được *soạn với AI*. Hãy xem là đề xuất cho đến khi có bác sĩ chẩn đoán hình ảnh nhi khoa thẩm định."])}`;
  }

  // -- Shell ------------------------------------------------------------------

  const renderers = { overview: overviewPage, evidence: evidencePage, figures: figuresPage, rights: rightsPage, review: reviewPage, audit: auditPage, terms: termsPage };
  let currentView = "";

  function closeMenu() {
    sidebar.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
  }

  function setView(view, syncLocation = true) {
    const key = Object.hasOwn(renderers, view) ? view : "overview";
    const moved = currentView && currentView !== key;
    currentView = key;
    pageContent.innerHTML = renderers[key]();
    pageContent.dataset.page = key;
    byId("breadcrumb-current").innerHTML = bi(names[key], "span", "inline");
    navButtons.forEach((button) => {
      if (button.dataset.view === key) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    closeMenu();
    if (moved) window.scrollTo(0, 0);
    pageContent.focus({ preventScroll: true });
    if (syncLocation && window.location.hash !== `#${key}`) window.location.hash = key;
  }

  // The choice is kept in the history entry, so a reload keeps it without browser storage.
  function setLanguage(lang) {
    root.dataset.lang = lang;
    root.lang = lang === "en" ? "en" : "vi";
    const side = root.lang;
    document.querySelectorAll("[data-set-lang]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.setLang === lang)));
    document.querySelectorAll("[data-aria-en]").forEach((node) => node.setAttribute("aria-label", node.getAttribute(`data-aria-${side}`)));
    document.querySelectorAll("[data-ph-en]").forEach((node) => {
      const text = node.getAttribute(`data-ph-${side}`);
      node.placeholder = text;
      node.setAttribute("aria-label", text);
    });
  }

  const remember = () => window.history.replaceState({ lang: root.dataset.lang, theme: root.dataset.theme }, "");

  function openCommands() {
    // showModal() throws when the dialog is already open.
    if (!commandDialog.open) commandDialog.showModal();
  }

  navButtons.forEach((button) => { button.innerHTML = icon(button.dataset.view) + bi(names[button.dataset.view], "span", "stack"); });
  byId("command-list").innerHTML = Object.keys(names).map((view) => `<button type="button" data-go="${view}">${icon(view)}${bi(names[view], "span", "inline")}</button>`).join("");

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-go], [data-view]");
    if (link) {
      if (commandDialog.open) commandDialog.close();
      setView(link.dataset.go || link.dataset.view);
      return;
    }
    const language = event.target.closest("[data-set-lang]");
    if (language) {
      setLanguage(language.dataset.setLang);
      remember();
    }
  });

  byId("theme-toggle").addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    remember();
  });

  mobileMenu.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    mobileMenu.setAttribute("aria-expanded", String(isOpen));
  });

  // One search box: an identifier goes to the evidence page, anything else to the terms.
  byId("global-search").addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const value = event.currentTarget.value;
    const { kind } = recognize(value);
    if (kind === "empty") return;
    if (kind === "title") {
      termQuery = value.trim();
      termGroup = "";
      setView("terms");
    } else {
      setView("evidence");
      byId("evidence-query").value = value;
      showRecognition();
    }
  });

  // Delegated: the forms are rendered with their page, after this script has run.
  pageContent.addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.target.id === "evidence-form") showRecognition();
  });

  pageContent.addEventListener("input", (event) => {
    const { id, name, value } = event.target;
    if (id === "terms-query") termQuery = value;
    else if (name === "group") termGroup = value;
    else if (Object.hasOwn(choice, name)) {
      choice[name] = value;
      byId("classify-result").innerHTML = classification();
      return;
    } else return;
    byId("terms-list").innerHTML = termList();
  });

  // In side-by-side mode, pointing at a key term marks its counterpart.
  pageContent.addEventListener("pointerover", (event) => {
    pageContent.querySelectorAll("b.match").forEach((node) => node.classList.remove("match"));
    const term = event.target.closest(".bi b");
    if (!term || root.dataset.lang !== "split") return;
    const side = term.closest("[lang]");
    const index = Array.from(side.querySelectorAll("b")).indexOf(term);
    side.parentElement.querySelectorAll(":scope > [lang]").forEach((column) => column.querySelectorAll("b")[index]?.classList.add("match"));
  });

  byId("command-trigger").addEventListener("click", openCommands);
  byId("close-command").addEventListener("click", () => commandDialog.close());
  commandDialog.addEventListener("click", (event) => { if (event.target === commandDialog) commandDialog.close(); });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openCommands();
    }
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("hashchange", () => {
    remember();
    const requested = window.location.hash.slice(1);
    const nextView = Object.hasOwn(renderers, requested) ? requested : "overview";
    if (requested !== nextView) setView(nextView);
    else if (currentView !== nextView) setView(nextView, false);
  });

  const saved = window.history.state || {};
  if (["light", "dark"].includes(saved.theme)) root.dataset.theme = saved.theme;
  setLanguage(["vi", "en", "split"].includes(saved.lang) ? saved.lang : "vi");
  setView(window.location.hash.slice(1), false);
})();
