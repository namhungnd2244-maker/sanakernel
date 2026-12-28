// CME: self-study lessons in the form that UEMS-EACCME describes for e-learning materials.
// Lessons that come with the program are in cme-lessons.js; the reader's own come from the local
// server, which also keeps results and feedback. Nothing here is accredited or gives credit.
window.SANA_LESSONS = (ui) => {
  "use strict";

  const { bi, biHtml, esc, notice, heading, section, rule, ask, isLocal, connected, safeLink, gallery, video } = ui;

  const byId = (id) => document.getElementById(id);
  const PASS = 80;
  let own = [], records = {}, open = null, answers = [], result = null, started = 0, loaded = false;

  const lessons = () => [...(window.SANA_CME || []), ...own];
  const long = (day) => [day, day.split("-").reverse().join("/")];
  const cover = (lesson) => { for (const part of lesson.sections) for (const block of part.blocks) if (block.figure) return block.figure.image; return ""; };
  const link = (doi) => `https://doi.org/${encodeURI(doi)}`;

  async function load() {
    await connected();
    if (isLocal()) {
      try {
        const response = await ask("cme");
        if (response.ok) ({ own, records } = await response.json());
      } catch { /* The lessons that come with the program still open. */ }
    }
    loaded = true;
    if (!open) draw();
  }

  // -- The list ----------------------------------------------------------------------

  function status(lesson) {
    const record = records[lesson.id];
    if (!record) return bi(["Not started", "Chưa học"], "span", "inline");
    const score = Math.round(100 * record.best / record.total);
    return record.passed ? bi([`Passed, best ${score}%`, `Đã đạt, cao nhất ${score}%`], "b", "inline") : bi([`Best ${score}%, pass mark ${PASS}%`, `Cao nhất ${score}%, cần ${PASS}%`], "span", "inline");
  }

  function card(lesson) {
    return `<li class="doc"><button type="button" class="cover" data-lesson="${esc(lesson.id)}" tabindex="-1" aria-hidden="true">${isLocal() ? `<img src="${esc(cover(lesson))}" alt="" loading="lazy" decoding="async">` : "<span>CME</span>"}</button>
      <div><p class="num-line">${bi([`${lesson.minutes} minutes · ${lesson.questions.length} questions`, `${lesson.minutes} phút · ${lesson.questions.length} câu hỏi`], "span", "inline")}</p>
      <h3><button type="button" data-lesson="${esc(lesson.id)}">${bi(lesson.title, "span", "stack")}</button></h3><p class="quiet" lang="en">${esc(lesson.source.authors)} ${esc(lesson.source.journal)}, ${esc(lesson.source.year)}</p>
      <p class="ref-foot">${status(lesson)}${lesson.keywords.slice(0, 4).map((word) => bi(word, "span", "inline")).join("")}${lesson.own ? `${bi(["Added by you", "Bạn đã thêm"], "b", "inline")}<button type="button" data-remove-lesson="${esc(lesson.id)}">${bi(["Remove", "Xóa"], "span", "inline")}</button>` : ""}</p>
      ${lesson.missing && lesson.missing.length ? bi([`*${lesson.missing.length} quotations* were not found in the article. Check them before you teach with this lesson.`, `*${lesson.missing.length} câu trích* không có trong bài báo. Hãy kiểm tra trước khi dùng bài này để giảng.`], "p", "columns missing") : ""}</div></li>`;
  }

  function listing() {
    return `<ul class="docs">${lessons().map(card).join("")}</ul>${loaded ? "" : bi(["Reading your results.", "Đang đọc kết quả của bạn."], "p", "columns quiet")}`;
  }

  function page() {
    if (open) return `<div id="cme">${lessonPage(open)}</div>`;
    return `<div id="cme">${heading(["CME lessons", "Bài học CME"], ["Short lessons built from *open-access* articles: outcomes, figures, questions and feedback, in the form European *CME* reviewers ask for.", "Bài học ngắn soạn từ bài báo *truy cập mở*: mục tiêu, hình ảnh, câu hỏi và phản hồi, theo cấu trúc mà hội đồng *CME* châu Âu yêu cầu."])}
      ${rule(["No CME credit is awarded", "Không cấp tín chỉ CME"], ["These lessons are *not accredited* by EACCME or any other body, and no doctor has reviewed them yet. Your result is a *personal study record*, not a certificate.", "Các bài này *chưa được công nhận* bởi EACCME hay cơ quan nào khác, và chưa có bác sĩ thẩm định. Kết quả là *ghi nhận tự học*, không phải chứng chỉ."])}
      <div id="cme-list">${listing()}</div>
      ${section(["Add a lesson", "Thêm bài học"], `<form class="tool" id="lesson-form"><ol class="sources">${[["Open an *open-access* article under Documents and press *Make a CME lesson*.", "Mở một bài *truy cập mở* trong mục Tài liệu rồi bấm *Soạn bài CME*."], ["Paste into *Claude*. It answers with the lesson.", "Dán vào *Claude*. Claude trả về bài học."], ["Paste the answer here. SANA looks up *every quotation* in the article.", "Dán kết quả vào đây. SANA đối chiếu *từng câu trích* với bài báo."]].map((step) => `<li>${bi(step, "span", "columns")}</li>`).join("")}</ol>
        <label for="lesson-text">${bi(["The lesson from Claude", "Bài học do Claude trả về"], "span", "inline")}</label><textarea id="lesson-text" rows="5" spellcheck="false" required></textarea>
        <div><button class="button primary" type="submit"${isLocal() ? "" : " disabled"}>${bi(["Check and add", "Kiểm tra và thêm"], "span", "inline")}</button></div><div id="lesson-status" role="status"></div></form>`)}</div>`;
  }

  // -- One lesson ----------------------------------------------------------------------

  const quoted = (quote, source) => `<details class="proof"><summary>${bi(["Evidence", "Bằng chứng"], "span", "inline")}</summary><blockquote lang="en">${esc(quote)}</blockquote><p class="quiet" lang="en">${typeof source === "string" ? esc(source) : `${esc(source.authors)} ${esc(source.journal)}, ${esc(source.year)}`}</p></details>`;
  // A quotation is shown with the reference it comes from; a PubMed abstract says so.
  const cited = (lesson, refs) => {
    const first = (refs || [1])[0], ref = lesson.references[first - 1];
    if (first === 1 && lesson.source.kind !== "abstracts") return lesson.source;
    return ref ? `${ref.text}${ref.pmcid ? "" : " (abstract)"}` : lesson.source;
  };
  const level = (ref) => ref.level ? ` ${ref.design ? `${ref.design}, ` : ""}${ref.level}${ref.level_by === "AI" ? " (level assigned by AI)" : ""}.` : "";

  function figures(lesson) {
    const { source } = lesson;
    return lesson.sections.flatMap((part) => part.blocks).filter((block) => block.figure).map(({ figure }) => ({ label: figure.label, caption: figure.caption, image: figure.image, page: figure.page, licence: source.licence, key: source.doi, pmcid: source.pmcid, kind: "", regions: [], ages: [],
      article: { title: source.title, by: source.authors, in: source.journal, year: source.year, doi: source.doi, pmid: source.pmid } }));
  }

  function block(part, lesson, count) {
    if (part.text) return `${bi(part.text, "p", "columns")}${quoted(part.quote, cited(lesson, part.refs))}`;
    if (part.prose) return `<div class="prose">${bi(part.prose, "p", "columns")}<details class="proof"><summary>${bi(["What the sources say", "Nguồn viết gì"], "span", "inline")}</summary>${part.cites.map((one) => `<blockquote lang="en"><b>[${one.ref}]</b> ${esc(one.quote)}</blockquote><p class="quiet" lang="en">${esc(cited(lesson, [one.ref]))}</p>`).join("")}</details></div>`;
    if (part.table) return `<div class="table-wrap"><table class="compare"><caption>${bi(part.table.caption, "span", "stack")}</caption><thead><tr>${part.table.head.map((cell) => `<th scope="col">${bi(cell, "span", "stack")}</th>`).join("")}</tr></thead><tbody>${part.table.rows.map((row) => `<tr>${row.map((cell, place) => place ? `<td>${bi(cell, "span", "stack")}</td>` : `<th scope="row">${bi(cell, "span", "stack")}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    if (part.reason) return `<div class="reasoning">${bi(["Reasoning, not quoted from a source", "Lập luận, không trích từ nguồn"], "b", "stack")}${bi(part.reason, "p", "columns")}</div>`;
    if (part.ask) return `<div class="think">${bi(["Think first", "Suy nghĩ trước"], "b", "stack")}${bi(part.ask, "p", "columns")}<details><summary>${bi(["Show the answer", "Xem lời giải"], "span", "inline")}</summary>${bi(part.answer, "p", "columns")}</details></div>`;
    const index = count.figures++;
    return `<figure><button type="button" class="shot" data-lesson-zoom="${index}" aria-label="${esc(part.figure.label)}">${isLocal() ? `<img src="${esc(part.figure.image)}" alt="" loading="lazy" decoding="async">` : `<span>${esc(part.figure.label)}</span>`}</button>${bi(part.point, "p", "columns")}<figcaption lang="en"><b>${esc(part.figure.label)}</b> ${esc(part.figure.caption)}</figcaption></figure>`;
  }

  function questions(lesson) {
    return `<form id="quiz">${lesson.questions.map((question, number) => `<fieldset class="question"><legend>${biHtml(`${number + 1}. ${esc(question.stem[0])}`, `${number + 1}. ${esc(question.stem[1])}`, "span", "stack")}</legend>${question.options.map((option, place) => {
      const mark = !result ? "" : place === question.answer ? "right" : answers[number] === place ? "wrong" : "";
      return `<label class="${mark}"><input type="radio" name="q${number}" value="${place}"${answers[number] === place ? " checked" : ""}${result ? " disabled" : ""}>${bi(option, "span", "stack")}${mark ? bi(mark === "right" ? ["Right answer", "Đáp án đúng"] : ["Your answer", "Bạn chọn"], "small", "inline") : ""}</label>`;
    }).join("")}${result ? `<div class="why">${bi(question.why, "p", "columns")}${question.reasons ? `<ol class="reasons" type="A">${question.reasons.map((reason, place) => `<li class="${place === question.answer ? "right" : ""}">${bi(reason, "span", "stack")}</li>`).join("")}</ol>` : ""}${quoted(question.quote, cited(lesson, question.refs))}</div>` : ""}</fieldset>`).join("")}
      <div id="quiz-result" role="status">${result ? verdict() : ""}</div>
      <div class="actions"><span>${result ? `<button type="button" class="button" data-again>${bi(["Try again", "Làm lại"], "span", "inline")}</button>` : `<button type="submit" class="button primary">${bi(["Check my answers", "Chấm điểm"], "span", "inline")}</button>`}</span></div></form>`;
  }

  function verdict() {
    const score = Math.round(100 * result.right / result.total);
    return `<div class="verdict ${result.passed ? "pass" : ""}"><strong>${result.right}/${result.total}</strong>${bi(result.passed ? [`*Passed* with ${score}%. The explanations are under each question.`, `*Đạt* với ${score}%. Lời giải nằm dưới từng câu.`] : [`${score}%. The pass mark is *${PASS}%*. Read the explanations, then try again.`, `${score}%. Cần đạt *${PASS}%*. Hãy đọc lời giải rồi làm lại.`], "p", "columns")}</div>`;
  }

  const asks = [["outcomes", ["The lesson met its outcomes", "Bài học đạt các mục tiêu đã nêu"]], ["level", ["The level was right for me", "Mức độ phù hợp với tôi"]], ["useful", ["I will use this in my work", "Tôi sẽ áp dụng vào công việc"]], ["bias", ["The lesson was free of commercial bias", "Bài học không thiên vị thương mại"]]];

  function feedback(lesson) {
    if (!isLocal()) return "";
    if (records[lesson.id] && records[lesson.id].feedback) return bi(["Thank you. Your feedback on this lesson is kept.", "Cảm ơn bạn. Góp ý của bạn cho bài này đã được lưu."], "p", "columns quiet");
    return `<form class="tool" id="lesson-feedback">${asks.map(([name, title]) => `<fieldset><legend>${bi(title, "span", "stack")}</legend><div class="chips">${[1, 2, 3, 4, 5].map((value) => `<label><input type="radio" name="${name}" value="${value}" required>${value}</label>`).join("")}</div></fieldset>`).join("")}
      ${bi(["1 is not at all, 5 is completely.", "1 là hoàn toàn không, 5 là hoàn toàn đồng ý."], "p", "columns quiet")}
      <label for="lesson-comment">${bi(["What should change?", "Bài học nên thay đổi điều gì?"], "span", "inline")}</label><textarea id="lesson-comment" rows="3" maxlength="2000"></textarea><div><button class="button" type="submit">${bi(["Send feedback", "Gửi góp ý"], "span", "inline")}</button></div><div id="feedback-status" role="status"></div></form>`;
  }

  // What the European criteria ask for, and whether this lesson has it. Missing parts are named.
  function readiness(lesson) {
    const blocks = lesson.sections.flatMap((part) => part.blocks);
    const checks = [
      [true, ["Educational need and target audience", "Nhu cầu đào tạo và đối tượng học"]], [lesson.outcomes.length > 1, ["Learning outcomes that can be measured", "Mục tiêu học tập đo được"]],
      [lesson.minutes >= 30 && lesson.minutes <= 180, ["Duration of 30 minutes to 3 hours", "Thời lượng từ 30 phút đến 3 giờ"]], [true, ["Dates of preparation and expiry", "Ngày soạn và ngày hết hạn"]],
      [!(lesson.missing && lesson.missing.length), ["Statements supported by quotations from the article", "Nội dung có câu trích từ bài báo làm căn cứ"]], [blocks.some((part) => part.ask), ["Questions that make the learner think", "Câu hỏi buộc người học suy nghĩ"]],
      [lesson.questions.length * 6 >= lesson.minutes, ["At least 10 test questions per hour, with explanations", "Tối thiểu 10 câu kiểm tra mỗi giờ, có lời giải"]], [true, ["Feedback form with a question on bias", "Phiếu góp ý có câu hỏi về thiên vị"]],
      [true, ["Conflicts of interest and funding declared", "Công bố xung đột lợi ích và tài trợ"]], [true, ["Figures under an open licence, with their source", "Hình có giấy phép mở và ghi rõ nguồn"]],
      [false, ["Level of evidence of each statement", "Mức độ bằng chứng của từng nội dung"]], [false, ["Independent scientific review", "Thẩm định khoa học độc lập"]],
      [Boolean(lesson.responsible), ["Responsible physician with registration number", "Bác sĩ chịu trách nhiệm, có số chứng chỉ hành nghề"]], [false, ["Accreditation by an authorised body", "Công nhận của cơ quan có thẩm quyền"]]
    ];
    return `<ul class="ready">${checks.map(([done, name]) => `<li class="${done ? "done" : ""}">${bi(done ? ["Yes", "Có"] : ["Not yet", "Chưa"], "b", "inline")}${bi(name, "span", "columns")}</li>`).join("")}</ul>`;
  }

  function lessonPage(lesson) {
    const count = { figures: 0 }, { source, disclosure } = lesson;
    const facts = [[["For", "Đối tượng"], bi(lesson.audience, "span", "stack")], [["Why this lesson", "Vì sao có bài này"], bi(lesson.needs, "span", "stack")], [["Time", "Thời lượng"], bi([`${lesson.minutes} minutes, ${lesson.questions.length} questions, pass mark ${PASS}%`, `${lesson.minutes} phút, ${lesson.questions.length} câu hỏi, cần đạt ${PASS}%`], "span", "stack")],
      [["Prepared, valid until", "Ngày soạn, hiệu lực đến"], bi([`${long(lesson.prepared)[0]}, ${long(lesson.expires)[0]}`, `${long(lesson.prepared)[1]}, ${long(lesson.expires)[1]}`], "span", "inline")], [["Source", "Nguồn"], `<span lang="en">${esc(source.authors)} ${esc(source.title)} ${esc(source.journal)}, ${esc(source.year)}.</span> ${safeLink(link(source.doi), esc(source.doi))} · ${safeLink(source.licence[1], esc(source.licence[0]))}`]];
    if (lesson.classifications && lesson.classifications.length) facts.push([["Classifications taught", "Phân loại trong bài"], lesson.classifications.map((one) => `${bi(one.name, "span", "stack")} <span class="quiet" lang="en">${esc(one.version)}. ${esc((lesson.references[one.ref - 1] || {}).text || "")}</span>`).join("<br>")]);
    const parts = [["about", ["About this lesson", "Thông tin bài học"]], ...lesson.sections.map((part, i) => [`step-${i}`, part.title]), ["points", ["Key points", "Điểm cần nhớ"]], ["test", ["Test yourself", "Kiểm tra kiến thức"]], ["opinion", ["Your feedback", "Góp ý của bạn"]], ["disclosures", ["Disclosures and references", "Công bố và tài liệu"]], ["readiness", ["European criteria", "Tiêu chuẩn châu Âu"]], ...(isLocal() ? [["video", ["Make a video", "Tạo video"]]] : [])];
    return `<button class="back" type="button" data-lessons>${bi(["All lessons", "Mọi bài học"], "span", "inline")}</button><div class="poster"><article>
      <p class="num-line">CME · ${esc(lesson.id)}</p><h1 class="doc-title">${bi(lesson.title, "span", "stack")}</h1>
      ${bi(["Draft written with AI, *not reviewed* by a doctor. No CME credit.", "Bản nháp soạn với AI, *chưa có bác sĩ thẩm định*. Không cấp tín chỉ CME."], "p", "columns missing")}
      <section id="about"><dl class="facts">${facts.map(([name, value]) => `<div><dt>${bi(name, "span", "stack")}</dt><dd>${value}</dd></div>`).join("")}</dl>
      ${bi(["After this lesson you will be able to", "Sau bài học này, bạn có thể"], "h2", "stack")}<ol class="sources">${lesson.outcomes.map((outcome) => `<li>${bi(outcome, "span", "columns")}</li>`).join("")}</ol></section>
      ${lesson.sections.some((part) => part.blocks.some((one) => one.prose)) ? `<p class="quiet">${bi(["A number in brackets, like [2], marks a sentence that the reference with that number supports; *What the sources say* shows its words. A sentence without a number is the writer's own reasoning.", "Số trong ngoặc, như [2], đánh dấu câu được tài liệu số đó ủng hộ; mục *Nguồn viết gì* cho xem nguyên văn. Câu không có số là lập luận của người viết."], "span", "columns")}</p>` : ""}
      ${lesson.sections.map((part, i) => `<section id="step-${i}">${bi(part.title, "h2", "stack")}${part.blocks.map((one) => block(one, lesson, count)).join("")}</section>`).join("")}
      <section id="points">${bi(["Key points", "Điểm cần nhớ"], "h2", "stack")}<ul class="claims">${lesson.points.map((point) => `<li>${bi(point, "span", "columns")}</li>`).join("")}</ul></section>
      <section id="test">${bi(["Test yourself", "Kiểm tra kiến thức"], "h2", "stack")}<div id="quiz-box">${questions(lesson)}</div></section>
      <section id="opinion">${bi(["Your feedback", "Góp ý của bạn"], "h2", "stack")}<div id="feedback-box">${feedback(lesson)}</div><p class="links"><button type="button" data-discuss-lesson>${bi(["Discuss this lesson", "Thảo luận bài này"], "span", "inline")}</button></p></section>
      <section id="disclosures">${bi(["Disclosures and references", "Công bố và tài liệu"], "h2", "stack")}<dl class="facts">${[["authors", ["Author", "Người soạn"]], ["conflicts", ["Conflicts of interest", "Xung đột lợi ích"]], ["funding", ["Funding", "Tài trợ"]], ["ai", ["Use of AI", "Sử dụng AI"]]].map(([name, title]) => `<div><dt>${bi(title, "span", "stack")}</dt><dd>${bi(disclosure[name], "span", "stack")}</dd></div>`).join("")}</dl>
        <ol class="sources" lang="en">${lesson.references.map((ref) => `<li>${esc(ref.text)}${esc(level(ref))} ${ref.doi ? safeLink(link(ref.doi), "DOI") : ""}${ref.pmid ? ` ${safeLink(`https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(ref.pmid)}/`, "PubMed")}` : ""}</li>`).join("")}</ol></section>
      <section id="readiness">${bi(["Compared with the European criteria", "So với tiêu chuẩn châu Âu"], "h2", "stack")}${bi(["UEMS-EACCME criteria for *e-learning materials*, 2023. SANA Kernel is independent of UEMS.", "Tiêu chuẩn UEMS-EACCME cho *học liệu trực tuyến*, 2023. SANA Kernel độc lập với UEMS."], "p", "columns quiet")}${readiness(lesson)}</section>
      ${isLocal() ? `<section id="video">${bi(["Make a video for YouTube", "Tạo video cho YouTube"], "h2", "stack")}<div id="video-box">${video.panel(lesson)}</div></section>` : ""}
      </article><nav class="parts" aria-label="${document.documentElement.lang === "en" ? "Sections" : "Các phần của bài"}">${bi(["Sections", "Các phần"], "h2", "stack")}<ul>${parts.map(([id, title]) => `<li><button type="button" data-part="${id}">${bi(title, "span", "inline")}</button></li>`).join("")}</ul></nav></div>`;
  }

  function draw() {
    if (!byId("cme")) return;
    if (open || !byId("cme-list")) byId("page-content").innerHTML = page();
    else byId("cme-list").innerHTML = listing();
  }

  function show(id) {
    video.leave();
    open = lessons().find((lesson) => lesson.id === id) || null;
    answers = [];
    result = null;
    started = Date.now();
    byId("page-content").innerHTML = page();
    window.scrollTo(0, 0);
  }

  async function check() {
    if (answers.filter((answer) => answer !== undefined).length < open.questions.length) {
      byId("quiz-result").innerHTML = bi(["Please answer *every question* first.", "Hãy trả lời *mọi câu hỏi* trước."], "p", "columns missing");
      return;
    }
    const right = open.questions.filter((question, number) => answers[number] === question.answer).length;
    result = { right, total: open.questions.length, passed: right * 100 >= PASS * open.questions.length };
    byId("quiz-box").innerHTML = questions(open);
    byId("quiz-result").scrollIntoView({ block: "center" });
    if (!isLocal()) return;
    try {
      const response = await ask("cme/attempt", { id: open.id, answers, seconds: Math.round((Date.now() - started) / 1000) });
      if (response.ok) load();
    } catch { /* The result on the page stays right; only the record is missing. */ }
  }

  async function sendFeedback(form) {
    const chosen = Object.fromEntries(asks.map(([name]) => [name, Number(new FormData(form).get(name))]));
    const response = await ask("cme/feedback", { id: open.id, answers: chosen, comment: byId("lesson-comment").value });
    if (!response.ok) { byId("feedback-status").innerHTML = notice(["The feedback was *not kept*.", "Góp ý *chưa được lưu*."], { detail: (await response.json()).error }); return; }
    records[open.id] = { best: 0, total: open.questions.length, ...records[open.id], feedback: true };
    byId("feedback-box").innerHTML = feedback(open);
  }

  async function add() {
    const say = (pair, detail = "") => { byId("lesson-status").innerHTML = notice(pair, { detail }); };
    const text = byId("lesson-text").value, start = text.indexOf("{"), end = text.lastIndexOf("}");
    let lesson = null;
    try { lesson = JSON.parse(text.slice(start, end + 1)); } catch { say(["This is *not a complete lesson*. Copy the whole answer from Claude.", "Đây *chưa phải bài học đầy đủ*. Hãy chép toàn bộ câu trả lời của Claude."]); return; }
    say(["Looking up the quotations in the article.", "Đang đối chiếu các câu trích với bài báo."]);
    try {
      const response = await ask("cme/add", { lesson });
      const answer = await response.json();
      if (!response.ok) { say(["The lesson was *not added*. Ask Claude to correct this:", "*Chưa thêm được* bài học. Hãy nhờ Claude sửa điểm này:"], answer.error); return; }
      await load();
      say(answer.missing.length ? [`Added, but *${answer.missing.length} of ${answer.quotes} quotations* are not in the article.`, `Đã thêm, nhưng *${answer.missing.length} trên ${answer.quotes} câu trích* không có trong bài báo.`] : [`Added. All *${answer.quotes} quotations* were found in the article.`, `Đã thêm. Cả *${answer.quotes} câu trích* đều có trong bài báo.`]);
    } catch { say(["The local server *did not answer*.", "Máy chủ trên máy *không trả lời*."]); }
  }

  // Everything Claude needs to write a lesson from one open article.
  function lessonRequest(doc) {
    const today = new Date(), day = (date) => date.toISOString().slice(0, 10);
    const later = new Date(today); later.setFullYear(today.getFullYear() + 2);
    const by = `${doc.authors.slice(0, 3).join(", ")}${doc.authors.length > 3 ? ", et al" : ""}.`;
    const pair = ["English", "Tiếng Việt y khoa"];
    const form = { format: "SANA-CME", version: 1, id: "cme-short-topic-1", minutes: 30, prepared: day(today), expires: day(later), title: pair, audience: pair, keywords: [pair], needs: pair, outcomes: [pair, pair, pair],
      sections: [{ title: pair, blocks: [{ text: pair, refs: [1], quote: "exact sentence copied from the article" }, { figure: { image: "one address from FIGURES", label: "its label", caption: "its caption", page: "its page" }, point: pair }, { ask: pair, answer: pair }] }], points: [pair, pair, pair],
      questions: [{ outcome: 0, stem: pair, options: [pair, pair, pair, pair], answer: 1, why: pair, quote: "exact sentence copied from the article" }],
      source: { doi: doc.doi, pmid: doc.pmid, pmcid: doc.pmcid, title: doc.title, authors: by, journal: doc.journal, year: doc.year, licence: [doc.licence.name, doc.licence.url] }, references: [{ text: `${by} ${doc.title}. ${doc.journal}, ${doc.year}.`, doi: doc.doi, pmid: doc.pmid }],
      disclosure: { authors: ["Drafted by Claude (AI) from the cited open-access article. No person has reviewed it yet.", "Claude (AI) soạn từ bài báo truy cập mở được trích dẫn. Chưa có người thẩm định."], conflicts: pair, funding: pair, ai: pair }, responsible: "" };
    const text = [...doc.abstract.map((part) => part.text), ...doc.sections.flatMap((part) => [`## ${part.title}`, ...part.blocks.map((one) => one.text || (one.list || []).join("\n")).filter(Boolean)])].join("\n");
    const pictures = doc.figures.filter((figure) => figure.image_url && !figure.is_table).map((figure) => ({ image: figure.image_url, label: figure.label, caption: figure.caption, page: figure.page_url }));
    return `Write one self-study lesson for paediatric radiologists from the ARTICLE below. Answer with one JSON object only, in exactly the FORM shown.

Rules:
- Every text is a pair: English first, then natural Vietnamese medical language.
- Use only what the article says. Each statement and each answer needs a "quote": a passage copied word for word from the article (15 to 300 characters).
- 3 to 4 outcomes that start with a measurable verb; 3 to 4 sections; 3 to 6 figures with a teaching point; 2 or 3 "ask" blocks that make the learner think; 3 to 5 key points.
- At least 5 questions for 30 minutes, each with 4 options, one right answer ("answer" counts from 0; vary its place) and the number of the outcome it tests ("outcome" counts from 0).
- "id" is lower-case letters, digits and hyphens, starting with "cme-". Replace every placeholder. Name no patient and no commercial product.

FORM:
${JSON.stringify(form, null, 1)}

FIGURES:
${JSON.stringify(pictures, null, 1)}

ARTICLE:
${text}
`;
  }

  return {
    page, load, lessonRequest, lessons, records: () => records,
    show,
    leave() { video.leave(); open = null; },
    // The figures of the lessons that come with the program, for a page without the local server.
    lessonFigures: () => (window.SANA_CME || []).flatMap((lesson) => lesson.sections.flatMap((part) => part.blocks).filter((one) => one.figure).map(({ figure, point }) => ({
      kind: "figure", ref: lesson.id, id: "", title: `${figure.label}. ${lesson.source.title}`, detail: figure.caption, image: figure.image, link: figure.page, lesson: lesson.title, point,
      credit: `${lesson.source.authors} ${lesson.source.journal} ${lesson.source.year}. ${link(lesson.source.doi)}. ${lesson.source.licence[0]}` }))),
    click(target) {
      const at = (name) => target.closest(`[data-${name}]`);
      if (at("lesson")) show(at("lesson").dataset.lesson);
      else if (at("lessons")) { this.leave(); byId("page-content").innerHTML = page(); window.scrollTo(0, 0); load(); }
      else if (at("part")) byId(at("part").dataset.part).scrollIntoView();
      else if (at("lesson-zoom")) { if (isLocal()) gallery.open(figures(open), Number(at("lesson-zoom").dataset.lessonZoom)); }
      else if (at("again")) { answers = []; result = null; started = Date.now(); byId("quiz-box").innerHTML = questions(open); byId("test").scrollIntoView(); }
      else if (at("discuss-lesson")) ui.discuss({ kind: "cme", ref: open.id, title: open.title[document.documentElement.lang === "en" ? 0 : 1], detail: "", image: "", link: link(open.source.doi), credit: "" });
      else if (at("remove-lesson")) ask("cme/remove", { id: at("remove-lesson").dataset.removeLesson }).then(load);
      else if (open && target.closest("#video-box")) video.click(target, open);
    },
    input({ name, value }) { if (open && /^q\d+$/.test(name)) answers[Number(name.slice(1))] = Number(value); },
    submit(event) {
      if (event.target.id === "quiz") check();
      else if (event.target.id === "lesson-feedback") sendFeedback(event.target);
      else if (event.target.id === "lesson-form") add();
    }
  };
};
