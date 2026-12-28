(() => {
  "use strict";

  const root = document.documentElement;
  const byId = (id) => document.getElementById(id);
  const pageContent = byId("page-content");
  const sidebar = byId("sidebar");
  const mobileMenu = byId("mobile-menu");
  const commandDialog = byId("command-dialog");
  const galleryDialog = byId("gallery-dialog");
  const navButtons = Array.from(document.querySelectorAll("[data-view]"));
  const TERMS = window.SANA_TERMS;

  // -- Bilingual text ---------------------------------------------------------
  // Every string is written once as an English-Vietnamese pair. CSS shows one
  // language, or both in aligned columns. *Asterisks* mark key terms: the n-th
  // term on one side is the counterpart of the n-th term on the other.

  const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const rich = (text) => esc(text).replace(/\*(.+?)\*/g, "<b>$1</b>");
  const bi = (pair, tag = "span", cls = "") =>
    `<${tag} class="bi ${cls}${pair[0] === pair[1] ? " same" : ""}"><span lang="en">${rich(pair[0])}</span><span lang="vi">${rich(pair[1])}</span></${tag}>`;

  // The same pair when a part comes from outside: callers pass markup they have escaped.
  const biHtml = (en, vi, tag = "span", cls = "") => `<${tag} class="bi ${cls}"><span lang="en">${en}</span><span lang="vi">${vi}</span></${tag}>`;

  // Feedback under a form: an optional identifier, the message, and an optional detail or aside.
  const notice = (pair, { code = "", detail = "", aside = null } = {}) =>
    (code ? `<code>${esc(code)}</code>` : "") + bi(pair, "p", "columns") + (detail ? `<p class="quiet">${esc(detail)}</p>` : "") +
    (aside ? bi(aside, "p", "columns quiet") : "");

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
    documents: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14",
    cme: "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6",
    about: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01",
    reports: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h3",
    discussion: "M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5",
    timelines: "M6 3v18M10 7h10M10 13h7M10 19h10M4 7h4M4 13h4M4 19h4",
    desk: "M4 20l4-1L19 8l-3-3L5 16zM13 8l3 3M12 20h8",
    evidence: "M6 3h9l4 4v14H6zM9 11h7M9 15h7M9 7h3",
    figures: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15 9h.01",
    rights: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    review: "M4 12l5 5L20 6",
    audit: "M5 5h.01M5 12h.01M5 19h.01M10 5h10M10 12h10M10 19h10",
    governance: "M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z",
    terms: "M4 5h7v15H4zM13 5h7v15h-7M7 9h1M16 9h1"
  };
  const names = {
    overview: ["Overview", "Tổng quan"],
    documents: ["Documents", "Tài liệu"],
    cme: ["CME", "CME"],
    translate: ["Medical translation", "Dịch y khoa"],
    figures: ["Figure library", "Thư viện hình ảnh"],
    reports: ["Report templates", "Mẫu kết quả"],
    discussion: ["Discussion", "Thảo luận"],
    timelines: ["Disease history", "Lịch sử bệnh"],
    desk: ["Knowledge desk", "Bàn soạn tri thức"],
    evidence: ["Scientific evidence", "Bằng chứng khoa học"],
    rights: ["Usage rights", "Quyền sử dụng"],
    review: ["Scientific review", "Thẩm định khoa học"],
    audit: ["Audit trail", "Nhật ký truy vết"],
    governance: ["Governance standard", "Quy chế quản trị"],
    terms: ["Medical terms", "Thuật ngữ y khoa"],
    about: ["About and contact", "Giới thiệu và liên hệ"]
  };
  icons.translate = "M4 5h9M8.500 3v2M11 5c-1 4-3.500 7-7 9M6 8c1 2.500 3 4.500 5.500 5.500M12.500 21l4.200-10L21 21M14 17.500h5.500";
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
    const actions = (lang, library, lesson, history) =>
      `<span lang="${lang}"><button class="button primary" type="button" data-go="documents">${library}</button><button class="button" type="button" data-go="cme">${lesson}</button><button class="button" type="button" data-go="timelines">${history}</button></span>`;
    return `
      <section class="hero with-numbers">
        ${bi(["Knowledge for children. Wisdom for humanity.", "Tri thức vì trẻ em. Trí tuệ vì nhân loại."], "h1")}
        ${bi(["*Children are not small adults.* SANA Kernel keeps pediatric radiology knowledge together with its *source*, its *usage rights* and the *people accountable* for it.", "*Trẻ em không phải là người lớn thu nhỏ.* SANA Kernel lưu giữ tri thức chẩn đoán hình ảnh nhi khoa cùng với *nguồn gốc*, *quyền sử dụng* và *người chịu trách nhiệm*."], "p", "lead")}
        <div class="bi actions">${actions("en", "Open Documents", "Learn with CME", "Disease history")}${actions("vi", "Mở Tài liệu", "Học cùng CME", "Lịch sử bệnh")}</div>
        <figure>${handDrawing()}${bi(["Schematic drawing, not a patient image", "Hình vẽ sơ đồ, không phải ảnh người bệnh"], "figcaption", "stack")}</figure>
        <div class="numbers" id="dashboard-head" aria-live="polite">${bi(["Counting what is here.", "Đang kiểm đếm."], "p", "stack")}</div>
      </section>
      <div id="today"></div>
      <div id="dashboard-body"></div>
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
      ${heading(names.evidence, ["Paste a *link* or *DOI* to read an article's abstract, figures, diagrams and charts, and check them against the *charter*.", "Dán *đường dẫn* hoặc *DOI* để đọc tóm tắt, hình ảnh, sơ đồ, biểu đồ của bài báo và đối chiếu với *hiến chương*."])}
      <form class="tool" id="evidence-form">
        <label for="evidence-query">${bi(["Article link, DOI, PMID or title", "Đường dẫn bài báo, DOI, PMID hoặc tên bài"], "span", "inline")}</label>
        <div class="ask"><input id="evidence-query" name="query" type="search" autocomplete="off" placeholder="10.1007/s00247-023-05604-x"><button class="button primary" type="submit">${bi(["Analyse", "Phân tích"], "span", "inline")}</button></div>
        <div id="evidence-feedback" role="status">${bi(connected
          ? ["The DOI goes to *Crossref*, *PubMed* and the *PMC* open-access collection. No *record* is changed.", "DOI được gửi đến *Crossref*, *PubMed* và kho truy cập mở *PMC*. Không thay đổi *hồ sơ* nào."]
          : ["Preview: *no network request* is sent. Run SANA Kernel on your computer to analyse a new article.", "Bản xem trước: *không gửi yêu cầu* qua mạng. Hãy chạy SANA Kernel trên máy của bạn để phân tích bài mới."], "p", "columns")}</div>
      </form>
      <div id="article-result">${analysis ? analysisView(analysis) : ""}</div>
      ${section(["What must agree between Crossref and PubMed", "Crossref và PubMed phải thống nhất những gì"], rows(comparisons), ["One mismatch is enough to stop the verification.", "Chỉ một điểm không khớp là dừng xác minh."])}
      ${rule(["A real article is not proof of a good journal", "Bài báo có thật không chứng minh tạp chí tốt"], ["A verified DOI or PMID says nothing about *Q1 or Q2*. Journal ranking is a separate check, by a different person.", "DOI hoặc PMID đã xác minh không nói lên *Q1 hay Q2*. Xếp hạng tạp chí là bước kiểm tra riêng, do người khác thực hiện."])}`;
  }

  function recognize(raw) {
    const query = raw.trim();
    const doi = query.replace(/^(https?:\/\/(dx\.)?doi\.org\/|doi:\s*)/i, "");
    const pmid = query.replace(/^pmid:?\s*/i, "");
    if (!query) return { kind: "empty" };
    if (/^(pmcid:?\s*)?PMC\d{1,10}(\.\d+)?$/i.test(query)) return { kind: "pmcid", value: query };
    if (/^10\.\d{4,9}\/\S+$/.test(doi)) return { kind: "doi", value: doi };
    if (/^[1-9]\d{0,7}$/.test(pmid)) return { kind: "pmid", value: pmid };
    // The local server finds the DOI in a link; the page behind the link is not opened.
    if (/^(https?:\/\/|www\.|pmc\.|pubmed\.)\S+$/i.test(query)) return { kind: "link", value: query };
    return { kind: "title", value: query };
  }

  function showRecognition() {
    const found = recognize(byId("evidence-query").value);
    const messages = {
      empty: ["Enter a DOI, a link, a PMID or a title.", "Hãy nhập DOI, đường dẫn, PMID hoặc tên bài báo."],
      link: ["This is a *link*. The article's DOI is looked up from it.", "Đây là *đường dẫn*. DOI của bài sẽ được tìm từ đường dẫn này."],
      pmcid: ["This has the form of a *PMC number*.", "Đây là chuỗi có dạng *mã PMC*."],
      doi: ["This has the form of a *DOI*.", "Đây là chuỗi có dạng *DOI*."],
      pmid: ["This has the form of a *PMID*.", "Đây là chuỗi có dạng *PMID*."],
      title: ["Read as a *title*. A title alone cannot be verified: find the article's *DOI*.", "Được hiểu là *tên bài báo*. Chỉ có tên thì chưa thể xác minh: hãy tìm *DOI* của bài."]
    };
    const sent = ["Preview: *no network request* was sent.", "Bản xem trước: *không gửi yêu cầu* qua mạng."];
    byId("evidence-feedback").innerHTML = notice(messages[found.kind], { code: found.value, aside: found.value && !connected ? sent : null });
    if (!connected) return;
    if (found.kind === "title") findByTitle(found.value);
    else if (found.value) analyse(found.value);
  }

  // -- Reading an article -----------------------------------------------------
  // The local server (sana-web) does the reading. Without it, the page shows one
  // recorded example. Every value below comes from outside, so it is escaped.

  let connected = false;
  let local = false;
  let analysis = window.SANA_EXAMPLE || null;
  let request = 0;

  const ask = (path, body) => fetch(`./api/${path}`, body
    ? { method: "POST", headers: { "X-SANA-Request": "1", "Content-Type": body instanceof Blob ? "application/octet-stream" : "application/json" }, body: body instanceof Blob ? body : JSON.stringify(body) }
    : { headers: { "X-SANA-Request": "1" } });

  async function analyse(doi) {
    const mine = ++request;
    const status = (pair, detail = "") => {
      const node = byId("evidence-feedback");
      if (node) node.innerHTML = notice(pair, { code: doi, detail });
    };
    status(["Reading Crossref, PubMed and PMC. This takes a few seconds.", "Đang đọc Crossref, PubMed và PMC, mất vài giây."]);
    try {
      const response = await ask(`article?doi=${encodeURIComponent(doi)}`);
      const result = await response.json();
      if (mine !== request) return;
      if (!response.ok) {
        status(/no DOI in this link/.test(result.error)
          ? ["There is *no DOI in this link*. Copy the DOI printed near the article's title, or paste the title itself.", "*Không có DOI trong đường dẫn này*. Hãy chép DOI in gần tên bài, hoặc dán chính tên bài."]
          : /redirects are not permitted/.test(result.error)
          ? ["Your *network* sent the request to another address, so nothing was read. This is common on hospital or public Wi-Fi: try another network, or paste the article's *PMC link*.", "*Mạng của bạn* chuyển yêu cầu sang địa chỉ khác nên chưa đọc được gì. Điều này hay gặp ở Wi-Fi bệnh viện hoặc nơi công cộng: hãy thử mạng khác, hoặc dán *đường dẫn PMC* của bài."]
          : /retryable=True|transport failure/.test(result.error)
          ? ["A source is *busy or unreachable*. Try again in a minute.", "Một nguồn đang *bận hoặc không kết nối được*. Hãy thử lại sau một phút."]
          : /status=404/.test(result.error)
          ? ["Crossref has *no article with this DOI*. Check it for a missing character.", "Crossref *không có bài báo nào mang DOI này*. Hãy kiểm tra xem có thiếu ký tự không."]
          : ["This article *could not be read*.", "*Không đọc được* bài báo này."], result.error);
        return;
      }
      analysis = result;
      doi = result.article.doi;
      if (byId("evidence-query")) byId("evidence-query").value = doi;
      status(["Done. Everything below is a *draft* for a person to check.", "Đã xong. Toàn bộ nội dung dưới đây là *bản nháp* cần người kiểm tra."]);
      if (byId("article-result")) byId("article-result").innerHTML = analysisView(result);
    } catch {
      if (mine === request) status(["The local server *did not answer*. Check that sana-web is still running.", "Máy chủ trên máy *không trả lời*. Hãy kiểm tra sana-web còn đang chạy."]);
    }
  }

  // A title proves nothing by itself, so the reader chooses the article.
  async function findByTitle(title) {
    const mine = ++request;
    const node = byId("evidence-feedback");
    try {
      const response = await ask(`find?title=${encodeURIComponent(title)}`);
      const result = await response.json();
      if (mine === request && response.ok) node.innerHTML = candidates(result.found);
    } catch { /* The message about titles stays. */ }
  }

  function candidates(found) {
    if (!found.length) return notice(["Crossref found *no article* with a similar title.", "Crossref *không tìm thấy* bài nào có tên tương tự."]);
    return `${notice(["Which article is it? These titles are the *closest in Crossref*.", "Đó là bài nào? Đây là các tên *gần nhất trong Crossref*."])}
      <ul class="refs">${found.map((item) => `<li class="ref"><button type="button" class="pick" data-article="${esc(item.doi)}">${esc(item.title)}</button><p class="quiet">${esc([item.journal, item.year, item.doi].filter(Boolean).join(" · "))}</p></li>`).join("")}</ul>`;
  }

  async function connect() {
    if (!window.location.protocol.startsWith("http")) return;
    try {
      const response = await ask("status");
      const status = response.ok ? await response.json() : {};
      if (typeof status.ready !== "boolean") return;
      local = true;
      if (!status.ready) {
        byId("preview").innerHTML = bi(["*Article analysis is off.* Start sana-web again with --email and your address.", "*Chức năng phân tích bài báo đang tắt.* Hãy chạy lại sana-web với --email và địa chỉ của bạn."], "p");
        return;
      }
      connected = true;
      if (analysis === window.SANA_EXAMPLE) analysis = null;
      byId("preview").innerHTML = bi(["*Running on this computer.* Article analysis is on, and proposals you send are kept here. Never enter patient data.", "*Đang chạy trên máy này.* Đã bật phân tích bài báo, và đề xuất bạn gửi được lưu tại đây. Không nhập dữ liệu người bệnh."], "p");
      if (currentView === "evidence") setView("evidence", false);
    } catch { /* No local server: stay in preview. */ }
  }

  const term = (group, code) => {
    const found = TERMS[group].terms.find((entry) => entry[0] === code);
    return found ? [found[1], found[2]] : [code, code];
  };
  const safeLink = (url, label) => (/^https:\/\//.test(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>` : "");
  const list = (values) => esc(values.join(", "));
  const fieldNames = { doi: ["DOI", "DOI"], title: ["title", "tên bài"], journal: ["journal", "tạp chí"], year: ["year", "năm xuất bản"] };
  const states = { pass: ["Passed", "Đạt"], fail: ["Problem", "Có vấn đề"], unknown: ["Not confirmed", "Chưa xác nhận"], person: ["Needs a person", "Cần người thực hiện"] };

  function checkRow(name, check, licence) {
    const names = {
      identity: ["Article identity", "Định danh bài báo"], retraction: ["Retraction", "Rút bài"],
      pediatric: ["Pediatric scope", "Phạm vi nhi khoa"], licence: ["Licence", "Giấy phép"],
      journal_ranking: ["Journal ranking", "Xếp hạng tạp chí"], scientific_review: ["Scientific review", "Thẩm định khoa học"]
    };
    const found = list(check.details);
    const differ = (side) => esc(check.details.map((field) => (fieldNames[field] || [field, field])[side]).join(", "));
    const text = {
      identity: { pass: ["Crossref and PubMed describe the same article.", "Crossref và PubMed mô tả cùng một bài báo."], fail: [`Crossref and PubMed disagree on: ${differ(0)}.`, `Crossref và PubMed khác nhau về: ${differ(1)}.`], person: [`Same DOI, title and journal, but the first publication year differs: Crossref ${esc(check.details[0])}, PubMed ${esc(check.details[1])}. This is usually print versus online.`, `Cùng DOI, tên bài và tạp chí nhưng khác năm xuất bản lần đầu: Crossref ${esc(check.details[0])}, PubMed ${esc(check.details[1])}. Thường do khác nhau giữa bản in và bản trực tuyến.`], unknown: check.details.length ? [`Not compared: ${found} could not be read.`, `Chưa đối chiếu: không đọc được ${found}.`] : ["Not found in PubMed, so only Crossref was read.", "Không tìm thấy trong PubMed nên chỉ đọc được Crossref."] },
      retraction: { pass: ["No retraction notice was found.", "Không thấy thông báo rút bài."], fail: ["<b>This article was retracted.</b> Do not use it as evidence.", "<b>Bài báo này đã bị rút.</b> Không dùng làm bằng chứng."], unknown: ["Could not be checked.", "Chưa kiểm tra được."] },
      pediatric: { pass: [`Words found: ${found}.`, `Từ tìm thấy: ${found}.`], unknown: ["No pediatric wording found. Adult findings need a pediatric appraisal first.", "Không thấy nội dung về trẻ em. Kết luận ở người lớn phải được đánh giá nhi khoa trước."] },
      licence: { pass: [`${safeLink(licence.url, esc(licence.name))}. Attribution is required for reuse, and each figure still needs its own rights decision.`, `${safeLink(licence.url, esc(licence.name))}. Khi dùng lại phải ghi công tác giả, và mỗi hình vẫn cần quyết định riêng về quyền sử dụng.`], unknown: ["No open licence was confirmed, so no images are shown.", "Chưa xác nhận được giấy phép mở nên không hiển thị hình."] },
      journal_ranking: { person: ["Not checked here. A journal verifier must confirm it.", "Không kiểm tra ở đây. Người xác minh tạp chí phải xác nhận."] },
      scientific_review: { person: ["No automatic step can replace it.", "Không bước tự động nào thay thế được."] }
    }[name][check.state] || ["", ""];
    return `<li class="row check ${esc(check.state)}">${bi(names[name], "h3")}${biHtml(text[0], text[1], "p")}${bi(states[check.state] || states.unknown, "p", "meta")}</li>`;
  }

  function figureCard(figure, index) {
    const suggested = figure.suggested;
    const label = (group, item) => `<li>${bi(term(group, item.value), "span", "inline")}<small>${list(item.because)}</small></li>`;
    const labels = [
      suggested.visual_type && label("visual_types", suggested.visual_type),
      // An image type such as "MR image" already names its technique.
      suggested.modality && suggested.modality.value !== "not_applicable" && !(suggested.visual_type && /_image$|^radiograph$/.test(suggested.visual_type.value)) && label("modalities", suggested.modality),
      ...["anatomy_regions", "age_groups", "cross_cutting_domains", "diagnostic_tasks"].flatMap((group) => suggested[group].map((item) => label(group, item)))
    ].filter(Boolean).join("");
    const missing = figure.needs_person.map((field) => ({
      visual_type: ["figure type", "loại hình"], modality: ["modality", "kỹ thuật hình ảnh"], anatomy_regions: ["anatomical region", "vùng giải phẫu"],
      age_groups: ["age group", "nhóm tuổi"], diagnostic_tasks: ["diagnostic task", "nhiệm vụ chẩn đoán"]
    }[field] || [field, field]));
    const why = {
      shown: ["Open the image on the article page.", "Mở hình trên trang bài báo."],
      third_party: ["Image not shown: the caption credits *another source*.", "Không hiển thị hình: chú thích ghi *nguồn khác*."],
      no_open_licence: ["Image not shown: *no open licence* was confirmed.", "Không hiển thị hình: chưa xác nhận *giấy phép mở*."],
      table: ["This is a table. Read it on the *article page*.", "Đây là bảng. Hãy đọc trên *trang bài báo*."],
      no_file: ["The collection holds *no image file* for it.", "Kho dữ liệu *không có tệp hình*."]
    }[figure.image_status];
    // In preview a remote image would be a network request, so only the link is offered.
    const image = figure.image_url && (connected || !/^https?:/.test(figure.image_url))
      ? `<img src="${esc(figure.image_url)}" alt="${esc(`${figure.label}. ${figure.caption.slice(0, 160)}`)}" loading="lazy">` : bi(why, "p", "columns");
    return `<article class="figure"><div class="film">${image}</div><div class="reading">
      <h3 lang="en">${esc(figure.label)}</h3>
      <p class="caption" lang="en">${esc(figure.caption)}</p>
      ${labels ? `<ul class="labels">${labels}</ul>` : ""}
      ${missing.length ? biHtml(`<b>A person must add:</b> ${esc(missing.map((m) => m[0]).join(", "))}.`, `<b>Cần người bổ sung:</b> ${esc(missing.map((m) => m[1]).join(", "))}.`, "p", "columns missing") : ""}
      <p class="links">${safeLink(figure.page_url, bi(["Article page", "Trang bài báo"], "span", "inline"))}<button type="button" data-copy="${index}">${bi(["Copy draft record", "Chép bản ghi nháp"], "span", "inline")}</button></p>
    </div></article>`;
  }

  // One source that cannot be reached does not stop the others, but the reader is told.
  function problemNote({ provider, problem }, fullText) {
    const name = esc(provider), hint = provider === "PubMed" && !fullText;
    return `<div class="missing">${biHtml(
      `<b>${name} could not be read</b>, so the article's identity was not compared.${hint ? " To see the figures, paste the article's <b>PMC link</b>." : ""}`,
      `<b>Không đọc được ${name}</b> nên chưa đối chiếu được định danh bài báo.${hint ? " Để xem hình, hãy dán <b>đường dẫn PMC</b> của bài." : ""}`, "p", "columns")}<p class="quiet">${esc(problem)}</p></div>`;
  }

  function analysisView(result) {
    const { article, abstract, checks, licence, figures } = result;
    const tables = figures.filter((figure) => figure.is_table).length;
    const ids = [safeLink(`https://doi.org/${article.doi}`, esc(article.doi)), article.pmid && `PMID ${esc(article.pmid)}`, article.pmcid && esc(article.pmcid)].filter(Boolean).join(" · ");
    const people = article.authors.length > 6 ? `${list(article.authors.slice(0, 6))} et al.` : list(article.authors);
    const read = result.sources.map((source) => esc(source.provider)).join(", ");
    const day = (result.sources[0] ? result.sources[0].retrieved_at : "").slice(0, 10);
    const counts = [`Found in the open full text: figures ${figures.length - tables}, tables ${tables}. Labels come from *words in the captions*, shown under each one. The images themselves were *not interpreted*.`,
      `Tìm thấy trong toàn văn mở: ${figures.length - tables} hình, ${tables} bảng. Nhãn được suy ra từ *các từ trong chú thích*, ghi dưới mỗi nhãn. Bản thân hình ảnh *chưa được diễn giải*.`];
    const none = result.full_text.available
      ? ["The open full text has *no captioned figures*.", "Toàn văn mở *không có hình kèm chú thích*."]
      : ["The full text is *not in the open-access collection*, so its figures cannot be read automatically.", "Toàn văn *không có trong kho truy cập mở* nên không thể tự động đọc hình."];
    return `
      ${result === window.SANA_EXAMPLE ? bi(["Worked example: a real article, recorded earlier.", "Ví dụ minh họa: một bài báo thật, đã ghi lại từ trước."], "p", "columns example") : ""}
      <header class="article"><h2 lang="en">${esc(article.title)}</h2><p>${people}</p><p>${esc(article.journal)}${article.year ? `, ${esc(article.year)}` : ""} · ${ids}</p>
      <p class="ref-foot">${result.pdf ? station.pdfLink(result.pdf) : ""}<button type="button" data-cite>${bi(["Cite it in a new record", "Dùng làm nguồn cho bản ghi mới"], "span", "inline")}</button></p>
      ${(result.problems || []).map((entry) => problemNote(entry, result.full_text.available)).join("")}
      ${biHtml(`Read from ${read} on ${esc(day)}.`, `Đọc từ ${read} ngày ${esc(day)}.`, "p", "columns quiet")}</header>
      ${section(["Charter checks", "Đối chiếu với hiến chương"], `<ul class="rows checks">${Object.entries(checks).map(([name, check]) => checkRow(name, check, licence)).join("")}</ul>`)}
      ${section(["Abstract", "Tóm tắt"], abstract.sections.length
        ? `<div class="abstract" lang="en">${abstract.sections.map((part) => `<p>${part.heading ? `<b>${esc(part.heading)}</b> ` : ""}${esc(part.text)}</p>`).join("")}</div>${biHtml(`Source: ${esc(abstract.source)}, in its original language.`, `Nguồn: ${esc(abstract.source)}, giữ nguyên ngôn ngữ gốc.`, "p", "columns quiet")}`
        : bi(["*No abstract* is available from these sources.", "Các nguồn này *không có tóm tắt*."], "p", "columns"))}
      ${section(["Figures, diagrams and charts", "Hình ảnh, sơ đồ và biểu đồ"], figures.length ? figures.map(figureCard).join("") : bi(none, "p", "columns"), figures.length ? counts : null)}`;
  }

  async function copyDraft(button) {
    const text = JSON.stringify(analysis.figures[Number(button.dataset.copy)].draft, null, 2);
    let done = true;
    try { await navigator.clipboard.writeText(text); } catch { done = false; }
    button.innerHTML = bi(done ? ["Copied", "Đã chép"] : ["Copying was blocked", "Trình duyệt chặn sao chép"], "span", "inline");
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
      ${heading(names.figures, ["Figures from *open* articles, posters and lessons, with their caption, source and licence. For *teaching and study*, not for diagnosis.", "Hình từ các bài báo, poster và bài giảng *mở*, kèm chú thích, nguồn và giấy phép. Dùng để *học tập và giảng dạy*, không dùng để chẩn đoán."])}
      <div class="wide">${gallery.page()}</div>
      ${rule(["Before you reuse a figure", "Trước khi dùng lại một hình"], ["Keep the *credit line* and follow the licence: *NC* excludes commercial use and *ND* excludes changes. Labels come from words in the caption; the images were *not interpreted*.", "Giữ *dòng ghi công* và theo đúng giấy phép: *NC* không cho dùng thương mại, *ND* không cho chỉnh sửa. Nhãn được suy ra từ chú thích; hình ảnh *chưa được diễn giải*."])}
      <details class="more"><summary>${bi(["For people who write figure records: choose the codes", "Dành cho người soạn hồ sơ hình: chọn mã phân loại"], "span", "inline")}</summary>
      ${section(["Classify a figure", "Phân loại một hình"], `<form class="tool classify" id="classify-form"><div>${Object.entries(choiceSource).map(picker).join("")}</div><output id="classify-result">${classification()}</output></form>`, ["Choose the terms and copy the *codes* into the figure's record.", "Chọn thuật ngữ rồi chép các *mã* vào bản ghi của hình."])}
      ${section(["What a figure record holds", "Bản ghi của một hình gồm những gì"], rows(figureParts))}</details>`;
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

  // -- Governance -------------------------------------------------------------

  function governancePage() {
    const { version, date, sections } = window.SANA_GOVERNANCE;
    const kept = { true: ["Enforced by the software", "Phần mềm đã kiểm soát"], part: ["Partly enforced by the software", "Phần mềm kiểm soát một phần"], false: ["Done by people", "Con người thực hiện"] };
    return `
      ${heading(["Knowledge Governance Standard", "Quy chế quản trị tri thức"], ["How people decide what becomes *official knowledge*. This is document D2 of the charter.", "Cách con người quyết định điều gì trở thành *tri thức chính thức*. Đây là tài liệu D2 theo hiến chương."])}
      ${rule([`Draft ${version}, not in force`, `Bản thảo ${version}, chưa có hiệu lực`], [`Written with AI on ${date} as a proposal. It takes effect only when *Owner_A* approves it. The time limits are suggestions to discuss.`, `Soạn với AI ngày ${date} để góp ý. Quy chế chỉ có hiệu lực khi *Owner_A* phê duyệt. Các thời hạn là đề xuất để thảo luận.`])}
      ${sections.map(({ title, rules }) => section(title, rows(rules.map((item) => ({ ...item, meta: kept[item.software] })), "ol", true))).join("")}`;
  }

  // -- Terms ------------------------------------------------------------------

  const fold = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
  let termQuery = "";
  let termGroup = "";

  // Vietnamese terms, longest first, so that "viêm ruột thừa" is read before "ruột".
  const split = (text) => text.normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const dictionary = Object.entries(TERMS).filter(([key]) => key !== "domains").flatMap(([, group]) => group.terms)
    .flatMap(([, en, vi]) => vi.split(/[()]/).flatMap((form) => [split(form), split(form.replace(/^Bệnh /, ""))])
      .map((form) => [form, en.replace(/\s*\(.*?\)/g, "")]))
    .filter(([form]) => form.length).sort((a, b) => b[0].length - a[0].length);
  const fillers = new Set(["o", "cua", "va", "trong", "cho", "voi", "tre", "nhi", "khoa", "benh", "hinh", "anh", "tren", "bang", "la", "co", "khi", "nao"]);

  // The articles are in English. Known Vietnamese terms are replaced; the rest is kept as typed.
  function toEnglish(query) {
    const typed = split(query);
    const accented = typed.some((word) => fold(word) !== word);
    // A word typed with accents must match exactly: "bằng" (by) is not "bảng" (table).
    const same = (word, wanted) => word !== undefined && (word === wanted || (fold(word) === word && word === fold(wanted)));
    const out = [];
    let translated = false;
    for (let i = 0; i < typed.length;) {
      // One short word without accents may be English: "gan" is liver, and also an AI method.
      const known = dictionary.find(([form]) => (form.length > 1 || accented) && form.every((word, k) => same(typed[i + k], word)));
      if (known) {
        out.push(known[1]);
        translated = true;
        i += known[0].length;
      } else {
        // A left-over word with accents is Vietnamese that the glossary does not know.
        if (fold(typed[i]) === typed[i] && !fillers.has(typed[i])) out.push(typed[i]);
        i += 1;
      }
    }
    return translated ? out.join(" ") : "";
  }

  function termHits() {
    const words = fold(termQuery).split(/\s+/).filter(Boolean);
    return Object.entries(TERMS).filter(([key]) => !termGroup || key === termGroup)
      .map(([, group]) => [group, group.terms.filter((term) => words.every((word) => fold(term.join(" ")).includes(word)))])
      .filter(([, hits]) => hits.length);
  }

  function termList() {
    const groups = termHits().map(([group, hits]) => `<section class="block">${bi([group.en, group.vi], "h2", "pair")}<dl class="terms">${hits.map(([code, en, vi]) =>
        `<div><dt lang="en">${esc(en)}</dt><dd lang="vi">${esc(vi)}</dd><dd class="used">${code ? `<code>${esc(code)}</code>` : relations.term(en)}</dd></div>`).join("")}</dl></section>`).join("");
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

  // -- The reader's library and proposals ---------------------------------------

  const station = window.SANA_COMMUNITY({
    bi, biHtml, notice, esc, fold, toEnglish, section, ask,
    isLocal: () => local,
    connected: () => connection,
    refresh: () => { if (currentView === "documents") setView("documents", false); },
    analyse: (doi) => openArticle(doi),
    toDiscussion: () => goTo("discussion"),
    safeLink, relist: () => documents.load()
  });

  // -- What belongs together ---------------------------------------------------

  const relations = window.SANA_RELATED({ bi, esc, templates: () => reports.conditions(), lessons: () => cme.lessons() });

  // -- Knowledge desk ---------------------------------------------------------

  const desk = window.SANA_DESK({
    bi, biHtml, notice, esc, section, heading, rule, ask, TERMS,
    isLocal: () => local,
    connected: () => connection,
    refresh: () => { if (currentView === "desk") setView("desk", false); }
  });

  // -- Dashboard --------------------------------------------------------------

  const dashboard = window.SANA_DASHBOARD({ bi, biHtml, esc, section, ask, station, TERMS, isLocal: () => local, lessons: () => cme.lessons(), templates: () => reports.count() });

  // A figure on the dashboard opens the articles it counted.
  function openFilter(target) {
    const at = (name) => target.closest(`[data-${name}]`);
    const filter = at("filter-kind") ? { kind: at("filter-kind").dataset.filterKind } : at("filter-label") ? { label: at("filter-label").dataset.filterLabel }
      : at("filter-pdf") ? { pdf: true } : at("filter-year") ? { year: Number(at("filter-year").dataset.filterYear) } : at("open-topic") ? { topic: at("open-topic").dataset.openTopic } : at("open-channel") ? { channel: at("open-channel").dataset.openChannel } : null;
    if (!filter) return;
    goTo("documents");
    documents.show(filter);
  }

  // -- Figure library ---------------------------------------------------------


  const gallery = window.SANA_FIGURES({
    bi, biHtml, esc, section, ask, toEnglish, term, TERMS, safeLink,
    isLocal: () => local, connected: () => connection, discuss: (subject) => discuss(subject), read: (key, source) => read(key, source)
  });

  // -- Documents, lessons, discussion -------------------------------------------

  const documents = window.SANA_DOCUMENTS({
    bi, biHtml, esc, fold, toEnglish, heading, rule, section, ask, safeLink, station, gallery, TERMS, relations: () => relations, translate: (text) => { translation.fill(text); goTo("translate"); },
    isLocal: () => local, connected: () => connection, discuss: (subject) => discuss(subject), lessonRequest: (article) => cme.lessonRequest(article)
  });

  const cme = window.SANA_LESSONS({
    bi, biHtml, esc, notice, heading, section, rule, ask, safeLink, gallery, relations: () => relations,
    video: window.SANA_VIDEO({ bi, esc, ask, safeLink }),
    isLocal: () => local, connected: () => connection, discuss: (subject) => discuss(subject)
  });

  const reports = window.SANA_REPORT_PAGE({
    bi, esc, fold, notice, heading, rule, ask, safeLink, gallery, relations: () => relations,
    isLocal: () => local, connected: () => connection
  });

  const timelines = window.SANA_TIMELINES({
    bi, biHtml, esc, heading, section, rule, ask, safeLink, relations: () => relations,
    isLocal: () => local, connected: () => connection
  });

  const aboutUs = window.SANA_ABOUT({ bi, esc, heading, section, safeLink });

  const translation = window.SANA_TRANSLATE({ bi, esc, notice, heading, rule, ask, isLocal: () => local, connected: () => connection });

  const discussion = window.SANA_DISCUSSION({
    bi, esc, notice, heading, section, rule, ask, safeLink, station,
    isLocal: () => local, connected: () => connection, lessonFigures: () => cme.lessonFigures()
  });

  const today = window.SANA_TODAY({
    bi, esc, section, ask, documents, gallery,
    isLocal: () => local, connected: () => connection, lessons: () => cme.lessons(), read: (key, source) => read(key, source),
    openLesson: (id) => { goTo("cme"); cme.show(id); }
  });

  // A page opened from the menu or from another page starts at its beginning.
  function goTo(view, kept = []) {
    setTrail(kept);
    documents.leave();
    cme.leave();
    discussion.leave();
    reports.leave();
    translation.leave();
    setView(view);
  }

  // A link from a lesson, a template or a history opens another page; the way back to it stays on top.
  let trail = [];
  const places = {
    reports: { kind: "report", at: () => reports.at(), back: ["Back to the report template", "Về lại mẫu kết quả"] },
    cme: { kind: "lesson", at: () => cme.at(), back: ["Back to the lesson", "Về lại bài học"] },
    timelines: { kind: "history", at: () => timelines.at(), back: ["Back to the disease history", "Về lại lịch sử bệnh"] }
  };
  const openers = {
    report: ["reports", (name, back) => reports.show(name, back)], lesson: ["cme", (name) => cme.show(name)], history: ["timelines", (name) => timelines.show(name)],
    figures: ["figures", (words) => gallery.search(words)], articles: ["documents", (words) => documents.show({ words })], terms: ["terms", (words) => { termQuery = words; termGroup = ""; }]
  };

  function setTrail(kept) {
    trail = kept;
    byId("trail").innerHTML = "";
    if (trail.length) byId("trail").innerHTML = `<button class="back" type="button" data-way-back>${bi(places[trail[trail.length - 1][0]].back, "span", "inline")}</button>`;
  }

  function follow(link, kept) {
    const cut = link.indexOf(":"), kind = link.slice(0, cut), name = link.slice(cut + 1);
    if (kind === "normals") { reports.measures(); return; }
    const [view, open] = openers[kind], early = ["figures", "terms"].includes(kind);
    const here = places[currentView], from = here && here.at();
    if (early) open(name);
    // Setting the address this way starts no event that would close what is opened next.
    if (view !== currentView) window.history.pushState({ lang: root.dataset.lang, theme: root.dataset.theme }, "", `#${view}`);
    goTo(view, kept || (from && view !== currentView ? [...trail, [currentView, `${here.kind}:${from}`]] : view === currentView ? trail : []));
    if (!early) open(name, Boolean(kept));
  }

  function discuss(subject) {
    goTo("discussion");
    discussion.about(subject);
  }

  function read(key, source) {
    goTo("documents");
    window.history.pushState({ ...window.history.state, doc: key, channel: source || "library" }, "");
    documents.openArticle(key, source || "library");
  }

  function openArticle(doi) {
    goTo("evidence");
    byId("evidence-query").value = doi;
    showRecognition();
  }

  // -- Shell ------------------------------------------------------------------

  const renderers = { overview: overviewPage, documents: documents.page, cme: cme.page, translate: translation.page, figures: figuresPage, reports: reports.page, discussion: discussion.page, timelines: timelines.page, desk: desk.page, evidence: evidencePage, rights: rightsPage, review: reviewPage, audit: auditPage, governance: governancePage, terms: termsPage, about: aboutUs.page };
  const renderPage = (key) => renderers[key]();
  const commandList = () => Object.keys(names).map((view) => `<button type="button" data-go="${view}">${icon(view)}${bi(names[view], "span", "inline")}</button>`).join("");
  let currentView = "";

  function closeMenu() {
    sidebar.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
  }

  function setView(view, syncLocation = true) {
    const key = Object.hasOwn(renderers, view) ? view : "overview";
    const moved = currentView && currentView !== key;
    currentView = key;
    pageContent.innerHTML = renderPage(key);
    pageContent.dataset.page = key;
    station.draw();
    const pages = { documents, cme, discussion, reports, timelines, translate: translation };
    if (Object.hasOwn(pages, key)) pages[key].load();
    if (key === "overview") {
      today.fill();
      dashboard.fill();
    }
    if (key === "figures") gallery.fill();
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

  const remember = () => window.history.replaceState({ ...window.history.state, lang: root.dataset.lang, theme: root.dataset.theme }, "");

  function openCommands() {
    // showModal() throws when the dialog is already open.
    if (!commandDialog.open) commandDialog.showModal();
  }

  navButtons.forEach((button) => { button.innerHTML = icon(button.dataset.view) + bi(names[button.dataset.view], "span", "stack"); });
  byId("command-list").innerHTML = commandList();
  const footer = () => aboutUs.footer();
  byId("foot").innerHTML = footer();

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-go], [data-view]");
    if (link) {
      if (commandDialog.open) commandDialog.close();
      if (galleryDialog.open) galleryDialog.close();
      goTo(link.dataset.go || link.dataset.view);
      return;
    }
    const about = event.target.closest("[data-about]");
    if (about) {
      goTo("about");
      aboutUs.show(about.dataset.about);
      return;
    }
    if (event.target.closest("[data-find]")) {
      window.scrollTo(0, 0);
      byId("global-search").focus();
      return;
    }
    const linked = event.target.closest("[data-link]");
    if (linked) {
      follow(linked.dataset.link);
      return;
    }
    if (event.target.closest("[data-way-back]")) {
      follow(trail[trail.length - 1][1], trail.slice(0, -1));
      return;
    }
    const copy = event.target.closest("[data-copy]");
    if (copy) copyDraft(copy);
    const article = event.target.closest("[data-article]");
    if (article) {
      byId("evidence-query").value = article.dataset.article;
      showRecognition();
    }
    if (event.target.closest("#gallery-dialog")) gallery.click(event.target);
    else if (currentView === "documents") documents.click(event.target);
    else if (currentView === "cme") cme.click(event.target);
    else if (currentView === "discussion") discussion.click(event.target);
    else if (currentView === "reports") reports.click(event.target);
    else if (currentView === "timelines") timelines.click(event.target);
    else if (currentView === "translate") translation.click(event.target);
    else if (currentView === "desk") desk.click(event.target);
    else if (currentView === "figures") gallery.click(event.target);
    else if (currentView === "overview" && !today.click(event.target)) openFilter(event.target);
    if (event.target.closest("[data-cite]") && analysis) {
      desk.use(analysis.article);
      goTo("desk");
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
      // A known term shows its translation; anything else is looked up in the library.
      if (termHits().length) goTo("terms");
      else {
        goTo("documents");
        documents.show({ words: termQuery });
      }
    } else {
      goTo("evidence");
      byId("evidence-query").value = value;
      showRecognition();
    }
  });

  // Delegated: the forms are rendered with their page, after this script has run.
  pageContent.addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.target.id === "evidence-form") showRecognition();
    if (currentView === "cme") cme.submit(event);
    if (currentView === "discussion") discussion.submit(event.target.id);
    if (currentView === "translate") translation.submit();
    if (currentView === "desk") desk.submit(event);
  });

  pageContent.addEventListener("input", (event) => {
    const { id, name, value } = event.target;
    const page = { documents, cme, discussion, reports, translate: translation }[currentView];
    if (page) {
      page.input(event.target, event);
      return;
    }
    if (currentView === "desk") {
      desk.input(event.target);
      return;
    }
    if (currentView === "figures" && gallery.input(event.target)) return;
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
    const requested = window.location.hash.slice(1).replace(/^community$/, "documents");
    const nextView = Object.hasOwn(renderers, requested) ? requested : "overview";
    if (currentView !== nextView) setTrail([]);
    if (window.location.hash.slice(1) !== nextView) setView(nextView);
    else if (currentView !== nextView) setView(nextView, false);
  });

  const saved = window.history.state || {};
  if (["light", "dark"].includes(saved.theme)) root.dataset.theme = saved.theme;
  setLanguage(["vi", "en", "split"].includes(saved.lang) ? saved.lang : "vi");
  const connection = connect();
  setView(window.location.hash.slice(1).replace(/^community$/, "documents"), false);
})();
