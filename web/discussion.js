// Discussion: remarks on figures, articles and lessons, and questions. Every figure of a CME lesson
// is here from the start. Remarks are kept by the local server, on this computer.
window.SANA_DISCUSSION = (ui) => {
  "use strict";

  const { bi, esc, notice, heading, section, rule, ask, isLocal, connected, safeLink, station } = ui;
  const cases = window.SANA_CASES({ bi, esc, notice, section, ask, isLocal, redraw: () => { open = null; byId("page-content").innerHTML = page(); window.scrollTo(0, 0); }, openCase: (subject) => about(subject) });

  const byId = (id) => document.getElementById(id);
  const ISSUES = "https://github.com/namhungnd2244-maker/sanakernel/issues/new";
  let subjects = [], figures = [], open = null, asked = 0, loaded = false;

  const kinds = { figure: ["Figure", "Hình ảnh"], document: ["Article", "Bài báo"], cme: ["CME lesson", "Bài CME"], question: ["Question", "Câu hỏi"], case: ["Case", "Ca bệnh"] };

  async function load() {
    const mine = ++asked;
    await connected();
    // Outside the local server only the figures of the lessons that come with the program can be listed.
    if (!isLocal()) figures = ui.lessonFigures();
    else {
      try {
        const response = await ask("discussion");
        if (response.ok) ({ subjects, figures } = await response.json());
        await cases.load();
      } catch { /* The page says below that nothing was read. */ }
    }
    loaded = true;
    // An open subject is not drawn again: somebody may be writing there.
    if (mine === asked && !open) draw();
  }

  const count = (id) => { const found = subjects.find((one) => one.id === id); return found ? found.remarks : 0; };
  const talk = (number) => (number ? bi([`${number} comments`, `${number} bình luận`], "span", "inline") : bi(["No comment yet", "Chưa có bình luận"], "span", "inline"));

  function figureCard(figure, index) {
    return `<li><button type="button" class="shot" data-lesson-figure="${index}" aria-label="${esc(figure.title)}">${isLocal() ? `<img src="${esc(figure.image)}" alt="" loading="lazy" decoding="async">` : `<span>${esc(figure.title.split(". ")[0])}</span>`}</button>
      <p class="kinds">${talk(count(figure.id))}</p>${bi(figure.point, "p", "caption")}<p class="quiet">${bi(["AI draft, not reviewed", "AI soạn nháp, chưa thẩm định"], "span", "inline")}</p><p class="quiet">${bi(figure.lesson, "span", "inline")}</p></li>`;
  }

  function subjectRow(one) {
    return `<li class="ref"><h3 lang="und"><button type="button" class="plain" data-subject="${esc(one.id)}">${esc(one.title)}</button></h3>${one.last_text ? `<p class="said">${esc(one.last_text.slice(0, 260))}</p>` : ""}
      <p class="ref-foot">${bi(kinds[one.kind], "b", "inline")}<span>${talk(one.remarks)}</span><span>${esc((one.last_at || one.opened_at).slice(0, 10))}</span></p></li>`;
  }

  // -- One subject --------------------------------------------------------------------

  function thread() {
    const remarks = open.remarks || [];
    const back = `<button class="back" type="button" data-all-subjects>${bi(["All discussions", "Mọi thảo luận"], "span", "inline")}</button>`;
    return `${back}${open.kind === "case" && cases.current() ? cases.view() : `<div class="talk">${open.image && isLocal() ? `<div class="film"><img src="${esc(open.image)}" alt="${esc(open.title)}"></div>` : ""}
      <div><p class="num-line">${bi(kinds[open.kind], "span", "inline")}</p><h1 class="doc-title" lang="und">${esc(open.title)}</h1>
        ${open.detail ? `<p class="${open.kind === "question" ? "said" : "caption"}" lang="${open.kind === "question" ? "und" : "en"}">${esc(open.detail)}</p>` : ""}
        ${open.credit ? `<p class="quiet" lang="en">${esc(open.credit)}</p>` : ""}${open.link ? `<p class="links">${safeLink(open.link, bi(["Original page", "Trang gốc"], "span", "inline"))}</p>` : ""}</div></div>`}
      ${section(["Comments", "Bình luận"], `${remarks.length ? `<ul class="remarks">${remarks.map((remark) => `<li>${remark.withdrawn_at ? bi(["This comment was withdrawn.", "Bình luận này đã được rút lại."], "p", "columns quiet")
        : `<p class="quiet"><b>${esc(remark.name || "—")}</b> · ${esc(remark.written_at.slice(0, 16).replace("T", " "))}</p><p class="said">${esc(remark.text)}</p><button type="button" class="plain" data-withdraw="${esc(remark.id)}">${bi(["Withdraw", "Rút lại"], "span", "inline")}</button>`}</li>`).join("")}</ul>` : bi(["Nobody has written here yet.", "Chưa có ai viết ở đây."], "p", "columns quiet")}
      ${writeForm()}`)}`;
  }

  function writeForm() {
    return `<form class="tool" id="remark-form"><label for="remark-text">${bi(["Your comment", "Bình luận của bạn"], "span", "inline")}</label><textarea id="remark-text" rows="4" maxlength="3000" required></textarea>
      <label for="remark-name">${bi(["Name to show with it (optional)", "Tên hiển thị kèm (không bắt buộc)"], "span", "inline")}</label><input id="remark-name" type="text" maxlength="80" autocomplete="off">
      ${bi(["*Never* write names, dates of birth or record numbers of patients.", "*Không bao giờ* ghi tên, ngày sinh hay mã hồ sơ của người bệnh."], "p", "columns")}
      <div><button class="button primary" type="submit"${isLocal() ? "" : " disabled"}>${bi(["Post comment", "Gửi bình luận"], "span", "inline")}</button></div><div id="remark-status" role="status">${isLocal() ? "" : bi(["Comments work when SANA Kernel runs on your computer.", "Bình luận hoạt động khi SANA Kernel chạy trên máy của bạn."], "p", "columns quiet")}</div></form>`;
  }

  // -- The page ---------------------------------------------------------------------------

  const talkOf = (ref) => { const found = subjects.find((one) => one.kind === "case" && one.ref === ref); return talk(found ? found.remarks : 0); };
  const list = () => (!loaded ? bi(["Opening.", "Đang mở."], "p", "columns none") : `
      ${section(["Being discussed", "Đang thảo luận"], subjects.length ? `<ul class="refs">${subjects.map(subjectRow).join("")}</ul>` : bi(["Nothing yet. Choose a figure below, press *Discuss* on any article, or ask a question.", "Chưa có gì. Hãy chọn một hình bên dưới, bấm *Thảo luận* ở bài bất kỳ, hoặc đặt câu hỏi."], "p", "columns quiet"))}
      ${cases.overview(talkOf)}
      ${section(["Figures from the CME lessons", "Hình ảnh từ các bài CME"], `<ul class="gallery">${figures.map(figureCard).join("")}</ul>`, ["Every figure of a lesson comes here *by itself*. Open one to comment on it.", "Mọi hình trong bài CME *tự động* có ở đây. Mở hình để bình luận."])}`);

  function page() {
    if (cases.writing()) return `<div id="discussion">${cases.form()}</div>`;
    if (open) return `<div id="discussion">${thread()}</div>`;
    return `<div id="discussion">${heading(["Discussion", "Thảo luận"], ["Talk about *figures*, articles and lessons with your team. Comments are kept *on this computer*.", "Trao đổi về *hình ảnh*, bài báo và bài học cùng đồng nghiệp. Bình luận được lưu *trên máy này*."])}
      <div id="discussion-list">${list()}</div>
      ${section(["Ask a question", "Đặt câu hỏi"], `<form class="tool" id="question-form"><label for="question-title">${bi(["Your question", "Câu hỏi của bạn"], "span", "inline")}</label><input id="question-title" type="text" maxlength="300" autocomplete="off" required>
        <label for="question-text">${bi(["What you already know or have checked", "Những gì bạn đã biết hoặc đã tra cứu"], "span", "inline")}</label><textarea id="question-text" rows="3" maxlength="3000" required></textarea><div><button class="button primary" type="submit"${isLocal() ? "" : " disabled"}>${bi(["Post question", "Gửi câu hỏi"], "span", "inline")}</button></div><div id="question-status" role="status"></div></form>`)}
      ${station.contribute()}
      ${section(["Improve SANA Kernel", "Góp ý cho SANA Kernel"], `<p>${safeLink(`${ISSUES}?title=${encodeURIComponent("Góp ý: ")}&body=${encodeURIComponent("Tôi đang ở trang nào / Which page:\n\nTôi muốn / I would like:\n\nVì sao / Why:\n\n(Trang này công khai. Không ghi thông tin người bệnh. / This page is public. No patient information.)")}`, bi(["Write a suggestion on GitHub", "Viết góp ý trên GitHub"], "span", "inline"))}</p>`, ["Suggestions are read *every day* and used to improve the next version. The page is *public* and needs a GitHub account.", "Góp ý được đọc *mỗi ngày* để cải tiến phiên bản sau. Trang này *công khai* và cần tài khoản GitHub."])}
      ${rule(["Opinions and drafts, not approved knowledge", "Ý kiến và bản nháp, không phải tri thức đã duyệt"], ["What people write here, and the captions *drafted with AI*, are *not reviewed*. Do not use them for a patient's care.", "Ý kiến ở đây và các chú thích do *AI soạn nháp* đều *chưa được thẩm định*. Không dùng để chăm sóc người bệnh."])}</div>`;
  }

  function draw() {
    if (!byId("discussion")) return;
    if (cases.writing()) return;
    if (open || !byId("discussion-list")) byId("page-content").innerHTML = page();
    else byId("discussion-list").innerHTML = list();
  }

  function show(subject) {
    open = subject;
    draw();
    window.scrollTo(0, 0);
  }

  // The server names what it refused in English; the usual reasons are given in both languages.
  const say = (id, pair, detail = "") => { const node = byId(id); if (node) node.innerHTML = notice(pair, { detail }); };
  const refused = (error) => (/seems to contain/.test(error) ? ["*Not posted.* The text seems to contain *personal details*. Remove them and post again.", "*Chưa gửi.* Nội dung có vẻ chứa *thông tin cá nhân*. Hãy xóa đi rồi gửi lại."] : ["*Not posted.* Please check the text.", "*Chưa gửi được.* Hãy kiểm tra lại nội dung."]);

  async function post(body, status) {
    try {
      const response = await ask("discussion/remark", body);
      const result = await response.json();
      if (!response.ok) { say(status, refused(result.error), result.error); return; }
      show(result);
      load();
    } catch { say(status, ["The local server *did not answer*.", "Máy chủ trên máy *không trả lời*."]); }
  }

  async function openSubject(id) {
    const response = await ask(`discussion?id=${encodeURIComponent(id)}`);
    if (response.ok) show(await response.json());
  }

  // Starts a discussion about a case, or about what another page shows.
  async function about(subject) {
    show({ ...subject, remarks: [] });
    if (!isLocal()) return;
    await load();
    const known = subjects.find((one) => (subject.image ? one.image === subject.image : one.kind === subject.kind && one.ref === subject.ref));
    if (known && open && !open.id) openSubject(known.id);
  }

  return {
    page, load, about, openSubject,
    leave() { open = null; cases.leave(); },
    click(target) {
      const at = (name) => target.closest(`[data-${name}]`);
      if (cases.click(target)) return;
      if (at("all-subjects")) { open = null; cases.leave(); draw(); load(); window.scrollTo(0, 0); }
      else if (at("subject")) {
        const one = subjects.find((entry) => entry.id === at("subject").dataset.subject);
        // A case brings its pictures; when it was removed, its comments can still be read.
        if (one.kind === "case") ask(`case?id=${encodeURIComponent(one.ref)}`).then((response) => { if (response.ok) { const link = document.createElement("i"); link.dataset.case = one.ref; cases.click(link); } else openSubject(one.id); });
        else openSubject(one.id);
      }
      else if (at("lesson-figure")) {
        const { id, lesson, point, ...subject } = figures[Number(at("lesson-figure").dataset.lessonFigure)];
        if (count(id)) openSubject(id); else show({ ...subject, remarks: [] });
      } else if (at("withdraw")) ask("discussion/withdraw", { id: at("withdraw").dataset.withdraw }).then(async (response) => { if (response.ok) show(await response.json()); });
      else station.click(target);
    },
    input(field) { cases.input(field); station.input(field); },
    submit(id) {
      if (id === "case-form") cases.create();
      else if (id === "remark-form") post({ ...(open.id ? { subject_id: open.id } : { subject: Object.fromEntries(["kind", "ref", "title", "detail", "image", "link", "credit"].map((name) => [name, open[name] || ""])) }), name: byId("remark-name").value, text: byId("remark-text").value }, "remark-status");
      else if (id === "question-form") post({ subject: { kind: "question", ref: "", title: byId("question-title").value, detail: "", image: "", link: "", credit: "" }, name: "", text: byId("question-text").value }, "question-status");
      else station.submit(id);
    }
  };
};
