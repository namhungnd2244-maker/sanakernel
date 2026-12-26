// Community knowledge station: a reading library by topic, and proposals from readers.
// app.js loads it with the shared helpers. Every value from the library or the inbox
// comes from outside, so it is escaped before it joins the page.
window.SANA_COMMUNITY = (ui) => {
  "use strict";

  const { bi, biHtml, notice, esc, fold, toEnglish, section, rule, heading, refresh, analyse, translateLink, ask, isLocal, connected } = ui;

  const state = { topic: "", part: "", kind: "", words: "", label: "", year: 0, pdf: false, shown: 25, form: "source" };
  let library = null, problem = "", loading = null, done = false, saver = null, proposals = [], approved = [], shelf = null, timer = 0;

  const kinds = {
    guideline: ["Guidelines and consensus", "Khuyến cáo và đồng thuận"],
    synthesis: ["Systematic reviews and meta-analyses", "Tổng quan hệ thống và phân tích gộp"],
    study: ["Original studies", "Nghiên cứu gốc"],
    review: ["Narrative reviews", "Tổng quan tường thuật"],
    case: ["Case reports", "Báo cáo ca bệnh"],
    other: ["Other", "Loại khác"]
  };
  const forms = {
    source: { name: ["Suggest an article", "Đề xuất bài báo"], subject: ["DOI of the article", "DOI của bài báo"], detail: ["Why it belongs here", "Vì sao nên thêm bài này"] },
    correction: { name: ["Report an error", "Báo lỗi"], subject: ["What is wrong", "Nội dung sai"], detail: ["What it should say, and your source", "Nội dung đúng và nguồn của bạn"] },
    term: { name: ["Improve a term", "Góp ý thuật ngữ"], subject: ["Term or title", "Thuật ngữ hoặc tên bài"], detail: ["Better Vietnamese wording, and why", "Cách dịch tốt hơn và lý do"] },
    question: { name: ["Ask a question", "Đặt câu hỏi"], subject: ["Your question", "Câu hỏi của bạn"], detail: ["What you already checked", "Những gì bạn đã tra cứu"] }
  };
  const notices = {
    retracted: ["*Retracted.* Do not use this article as evidence.", "*Đã bị rút.* Không dùng bài này làm bằng chứng."],
    concern: ["The journal has published an *expression of concern* about this article.", "Tạp chí đã đăng *thông báo lo ngại* về bài này."]
  };
  const statuses = { PROPOSED: ["Waiting", "Đang chờ"], ACCEPTED: ["Accepted for work", "Nhận để xử lý"], DECLINED: ["Not taken", "Không nhận"] };

  // -- PDF shelf --------------------------------------------------------------
  // Open-access PDFs. The local server keeps them on this computer; without it, the link
  // goes to the public PMC collection.

  const pdfOf = (item) => shelf && shelf.articles[item.doi ? item.doi.toLowerCase() : `pmid:${item.pmid}`];
  const megabytes = (bytes) => (bytes / 1e6).toFixed(bytes < 1e7 ? 1 : 0);

  function pdfLink(pdf) {
    const link = isLocal() ? `./pdf/${encodeURIComponent(pdf.pmcid)}.pdf` : pdf.url;
    if (!isLocal() && !link.startsWith("https://")) return "";
    const size = pdf.bytes ? ` · ${megabytes(pdf.bytes)} MB` : "";
    return `<a class="pdf" href="${esc(link)}" target="_blank" rel="noopener noreferrer">${bi(["Read PDF", "Đọc PDF"], "span", "inline")}</a>
      <a href="${esc(pdf.licence[1])}" target="_blank" rel="noopener noreferrer">${esc(pdf.licence[0])}</a><span>${esc(size.slice(3))}</span>`;
  }

  function shelfLine() {
    if (!shelf) return "";
    const { found, saved, bytes, activity } = shelf.status;
    const [step, count] = (activity || "").split(" ");
    const steps = {
      licence: [`Checking licences: ${count}.`, `Đang kiểm tra giấy phép: ${count}.`],
      pubmed: [`Asking PubMed about retractions: ${count}.`, `Đang hỏi PubMed về bài bị rút: ${count}.`],
      pdf: [`Saving PDFs: ${count}.`, `Đang lưu PDF: ${count}.`]
    };
    const kept = isLocal()
      ? [`*${found}* articles have an open PDF; ${saved} are saved on this computer (${(bytes / 1e9).toFixed(1)} GB).`, `*${found}* bài có PDF mở; ${saved} bài đã lưu trên máy này (${(bytes / 1e9).toFixed(1)} GB).`]
      : [`*${found}* articles have an open PDF.`, `*${found}* bài có PDF mở.`];
    return bi(kept, "p", "columns") + (steps[step] ? bi(steps[step], "p", "columns quiet") : "");
  }

  async function watchShelf() {
    clearTimeout(timer);
    const response = await ask("shelf");
    if (!response.ok) return;
    shelf = await response.json();
    const line = document.getElementById("shelf-line");
    if (line) line.innerHTML = shelfLine();
    if (shelf.status.activity) timer = setTimeout(() => watchShelf().catch(() => {}), 10000);
  }

  // Search inside the open full texts, a moment after the last key press.
  let asked = 0, pause = 0;
  function searchInside() {
    clearTimeout(pause);
    const mine = ++asked;
    const show = (found) => {
      const node = document.getElementById("inside-results");
      if (node && mine === asked) node.innerHTML = insideResults(found, english);
    };
    const english = toEnglish(state.words);
    const words = english || state.words.trim();
    if (!isLocal() || words.length < 3) {
      show([]);
      return;
    }
    pause = setTimeout(async () => {
      try {
        const response = await ask(`search?q=${encodeURIComponent(words)}`);
        if (response.ok) show((await response.json()).found);
      } catch { /* The list by title stays. */ }
    }, 350);
  }

  function insideResults(found, english) {
    const byKey = new Map(library.items.map((item) => [item.doi ? item.doi.toLowerCase() : `pmid:${item.pmid}`, item]));
    const hits = found.map((hit) => [byKey.get(hit.key), hit.quote]).filter(([item]) => item);
    if (!hits.length) return "";
    const marked = (quote) => esc(quote).replace(/\u0002/g, "<mark>").replace(/\u0003/g, "</mark>");
    return `${bi(["Found inside open articles", "Tìm thấy trong nội dung bài mở"], "h2", "pair")}
      ${bi(english ? [`Best match first. Searched in English for *${english}*.`, `Khớp nhất xếp trước. Đã tìm bằng tiếng Anh: *${english}*.`]
        : ["Best match first. The articles are in *English*.", "Khớp nhất xếp trước. Bài viết bằng *tiếng Anh*."], "p", "columns quiet")}
      <ul class="refs">${hits.map(([item, quote]) => reference(item, `<blockquote lang="en">${marked(quote)}</blockquote>`)).join("")}</ul>`;
  }

  // -- Library ----------------------------------------------------------------

  // Sources arrive ordered by study type, then newest first.
  function prepare(data) {
    data.items.forEach((item) => {
      item.text = fold([item.title, item.vi, item.by, item.in, item.year, item.doi, item.pmid].join(" "));
    });
    data.topics.forEach((topic, index) => {
      topic.items = data.items.filter((item) => item.at.some((place) => place[0] === index));
      topic.count = (kind) => topic.items.filter((item) => item.kind === kind).length;
      topic.index = index;
    });
    return data;
  }

  // Served locally, the library comes from the registry. As a file, from library.js if present.
  function load() {
    loading = loading || read().then(() => {
      done = true;
      refresh();
      return { library, shelf };
    });
    return loading;
  }

  async function read() {
    try {
      await connected();
      if (isLocal()) {
        const response = await ask("library");
        const result = await response.json();
        if (response.ok) library = prepare(result);
        else problem = result.error;
        const inbox = await ask("proposals");
        if (inbox.ok) proposals = (await inbox.json()).proposals;
        const knowledge = await ask("knowledge");
        if (knowledge.ok) approved = (await knowledge.json()).records;
        await watchShelf();
      } else {
        await new Promise((resolve) => {
          const script = document.createElement("script");
          script.src = "./library.js";
          script.onload = script.onerror = resolve;
          document.head.append(script);
        });
        if (window.SANA_LIBRARY) library = prepare(window.SANA_LIBRARY);
        if (library) shelf = library.shelf || null;
        // On claude.ai the page may offer files, once the reader allows it.
        if (library && window.claude && window.claude.use) window.claude.use("downloads").then((found) => {
          saver = found;
          if (saver) refresh();
        }, () => {});
      }
    } catch {
      problem = "sana-web";
    }
  }

  const topicOf = (code) => library.topics.find((topic) => topic.code === code);

  function matching() {
    const words = fold(state.words).split(/\s+/).filter(Boolean);
    const topic = state.topic && topicOf(state.topic);
    return (topic ? topic.items : library.items).filter((item) =>
      (!state.kind || item.kind === state.kind) &&
      (!state.pdf || pdfOf(item)) &&
      (!state.year || item.year === state.year) &&
      (!state.label || [...item.mod, ...item.age, ...item.org].includes(state.label)) &&
      (!topic || state.part === "" || item.at.some((place) => place[0] === topic.index && place[1] === Number(state.part))) &&
      words.every((word) => item.text.includes(word)));
  }

  function reference(item, quote = "") {
    const link = item.doi ? `https://doi.org/${encodeURI(item.doi)}` : item.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(item.pmid)}/` : "";
    const title = link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a>` : esc(item.title);
    const facts = [item.by, item.in, item.year].filter(Boolean).map(esc).join(" · ");
    const labels = [...item.mod, ...item.age].map((code) => library.labels[code] || [code, code]);
    const pdf = pdfOf(item);
    const notice = shelf && notices[shelf.notices[item.pmid]];
    return `<li class="ref"><div class="ref-title"><h3 lang="und">${title}</h3>${item.vi ? `<p lang="vi">${esc(item.vi)}</p>` : ""}</div>
      <p class="quiet">${facts}</p>
      ${quote}${notice ? bi(notice, "p", "columns missing") : ""}
      <p class="ref-foot">${pdf ? pdfLink(pdf) : ""}${bi(kinds[item.kind], "b", "inline")}${labels.map((pair) => bi(pair, "span", "inline")).join("")}
      ${item.doi ? `<button type="button" data-analyse="${esc(item.doi)}">${bi(["Abstract and figures", "Tóm tắt và hình ảnh"], "span", "inline")}</button>` : ""}${translateLink({ pmcid: (pdf && pdf.pmcid) || item.pmc, pmid: item.pmid })}</p></li>`;
  }

  // The full list appears only inside a topic or for a search.
  function results() {
    if (!state.topic && !state.words && !state.pdf && !state.kind && !state.label && !state.year) return "";
    const found = matching();
    if (!found.length) return bi(["No title, author or journal here matches. That does *not* mean no evidence exists.", "Không có tên bài, tác giả hay tạp chí nào khớp. Điều đó *không* có nghĩa là không có bằng chứng."], "p", "columns none");
    const more = found.length - state.shown;
    const chosen = [state.year && [String(state.year), String(state.year)], state.label && library.labels[state.label], !state.topic && state.kind && kinds[state.kind]].filter(Boolean);
    return `${chosen.length ? `<p class="chosen">${chosen.map((pair) => bi(pair, "b", "inline")).join(" · ")} <button type="button" class="plain" data-topic="">${bi(["Show everything", "Xem tất cả"], "span", "inline")}</button></p>` : ""}<div class="list-head">${bi([`${found.length} sources, by study type and then newest first.`, `${found.length} nguồn, xếp theo loại nghiên cứu, mới nhất trước.`], "p", "columns quiet")}
      <button class="button" type="button" data-export>${bi(["Export to Zotero or EndNote", "Xuất sang Zotero hoặc EndNote"], "span", "inline")}</button></div>
      <ul class="refs">${found.slice(0, state.shown).map(reference).join("")}</ul>
      ${more > 0 ? `<button class="button" type="button" data-more>${bi([`Show ${Math.min(more, 25)} more`, `Xem thêm ${Math.min(more, 25)}`], "span", "inline")}</button>` : ""}`;
  }

  // The current list as RIS, which reference managers import.
  function risOf(item) {
    const authors = item.by.split(",").map((name) => name.trim()).filter((name) => name && !/^et al/i.test(name));
    const lines = [["TY", "JOUR"], ["TI", item.title], ...authors.map((name) => ["AU", name]), ["JO", item.in], ["PY", item.year],
      ["DO", item.doi], ["AN", item.pmid && `PMID ${item.pmid}`], ["UR", item.doi ? `https://doi.org/${item.doi}` : ""]];
    return `${lines.filter(([, value]) => value).map(([tag, value]) => `${tag}  - ${String(value).replace(/\s+/g, " ")}`).join("\r\n")}\r\nER  - \r\n`;
  }

  function saveFile(text, name, type) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], { type }));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }

  async function exportList(button) {
    const text = matching().map(risOf).join("\r\n");
    let done = ["Saved as sana-references.ris", "Đã lưu thành sana-references.ris"];
    if (isLocal() || window.location.protocol === "file:") {
      saveFile(text, "sana-references.ris", "application/x-research-info-systems");
    } else {
      // An embedded preview may not save files.
      try {
        await navigator.clipboard.writeText(text);
        done = ["Copied as RIS text", "Đã chép dưới dạng RIS"];
      } catch {
        done = ["The browser blocked copying", "Trình duyệt chặn sao chép"];
      }
    }
    button.innerHTML = bi(done, "span", "inline");
  }

  // -- Topics -----------------------------------------------------------------

  const bar = (value, most) => `<span class="bar" aria-hidden="true"><i data-width="${Math.max(1, Math.round(100 * value / most))}"></i></span>`;

  function directory() {
    const most = Math.max(...library.topics.map((topic) => topic.items.length));
    const branches = Object.entries(library.branches).sort(([a], [b]) => (a < b ? -1 : 1));
    return branches.map(([code, name]) => {
      const topics = library.topics.filter((topic) => topic.branch === code).sort((a, b) => b.items.length - a.items.length);
      return `<section class="branch">${bi(name, "h3", "pair")}<ul class="topics">${topics.map((topic) => `<li><button type="button" data-topic="${esc(topic.code)}">
        ${bi(topic.name, "span", "stack")}${bar(topic.items.length, most)}<b>${topic.items.length}</b>
        ${bi([`${topic.count("guideline")} guidelines`, `${topic.count("guideline")} khuyến cáo`], "small", "inline")}</button></li>`).join("")}</ul></section>`;
    }).join("");
  }

  // What the list lacks. It describes this library, never the whole literature.
  function gaps(topic) {
    const found = [];
    const newest = (kind) => Math.max(0, ...topic.items.filter((item) => item.kind === kind).map((item) => item.year || 0));
    const year = Number(library.read_at.slice(0, 4));
    const age = (code) => topic.items.filter((item) => item.age.includes(code)).length;
    if (!topic.count("guideline")) found.push(["No *guideline or consensus* yet.", "Chưa có *khuyến cáo hoặc đồng thuận* nào."]);
    else if (newest("guideline") <= year - 5) found.push([`The newest *guideline* is from ${newest("guideline")}.`, `*Khuyến cáo* mới nhất là từ năm ${newest("guideline")}.`]);
    if (!topic.count("synthesis")) found.push(["No *systematic review* yet.", "Chưa có *tổng quan hệ thống* nào."]);
    else if (newest("synthesis") <= year - 5) found.push([`The newest *systematic review* is from ${newest("synthesis")}.`, `*Tổng quan hệ thống* mới nhất là từ năm ${newest("synthesis")}.`]);
    if (!age("AGE.NEONATE") && !age("AGE.PRETERM")) found.push(["No source is labelled for *newborns*.", "Chưa có nguồn nào gắn nhãn *trẻ sơ sinh*."]);
    if (!age("AGE.ADOLESCENT")) found.push(["No source is labelled for *adolescents*.", "Chưa có nguồn nào gắn nhãn *trẻ vị thành niên*."]);
    return found;
  }

  function topicView(topic) {
    const most = Math.max(...Object.keys(kinds).map(topic.count));
    const missing = gaps(topic);
    return `<button class="back" type="button" data-topic="">${bi(["All topics", "Tất cả chủ đề"], "span", "inline")}</button>
      ${bi(topic.name, "h1", "pair topic-name")}
      <div class="evidence">${Object.entries(kinds).filter(([kind]) => topic.count(kind)).map(([kind, name]) =>
        `<button type="button" data-kind="${kind}" aria-pressed="${state.kind === kind}">${bi(name, "span", "stack")}${bar(topic.count(kind), most)}<b>${topic.count(kind)}</b></button>`).join("")}</div>
      ${missing.length ? `<aside class="gaps">${bi(["What this list still lacks", "Danh sách này còn thiếu"], "h3", "pair")}${missing.map((pair) => bi(pair, "p", "pair")).join("")}
        <button class="button" type="button" data-form="source">${bi(["Suggest an article", "Đề xuất bài báo"], "span", "inline")}</button></aside>` : ""}
      ${isLocal() ? `<div class="newer"><button class="button" type="button" data-new="${esc(topic.code)}">${bi(["Search PubMed for what is missing", "Tìm trên PubMed những bài còn thiếu"], "span", "inline")}</button><div id="new-results" aria-live="polite"></div></div>` : ""}`;
  }

  // Recent guidelines and systematic reviews that the library does not hold.
  async function searchNewer(code) {
    const say = (pair, detail) => {
      const node = document.getElementById("new-results");
      if (node && state.topic === code) node.innerHTML = notice(pair, { detail });
    };
    say(["Asking PubMed. This takes a few seconds.", "Đang hỏi PubMed, mất vài giây."]);
    try {
      const response = await ask(`new?topic=${encodeURIComponent(code)}`);
      const result = await response.json();
      if (!response.ok) say(["PubMed *could not be asked*.", "*Chưa hỏi được* PubMed."], result.error);
      else if (!result.found.length) say(["Nothing new in the last three years. The library holds *everything this search finds*.", "Không có bài mới trong ba năm gần đây. Thư viện đã có *mọi bài mà lần tìm này thấy*."]);
      else {
        const node = document.getElementById("new-results");
        if (node && state.topic === code) node.innerHTML = newerList(result.found);
      }
    } catch {
      say(["The local server *did not answer*.", "Máy chủ trên máy *không trả lời*."]);
    }
  }

  function newerList(found) {
    return `${bi(["Guidelines and systematic reviews from the last three years that are *not in this library*. Found automatically, *not reviewed*.", "Khuyến cáo và tổng quan hệ thống trong ba năm gần đây *chưa có trong thư viện*. Tìm tự động, *chưa thẩm định*."], "p", "columns")}
      <ul class="refs">${found.map((item) => `<li class="ref"><h3 lang="und"><a href="https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(item.pmid)}/" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a></h3>
        <p class="ref-foot">${bi(kinds[item.kind] || kinds.other, "b", "inline")}<span>${esc([item.in, item.year].filter(Boolean).join(" · "))}</span>
        ${item.doi ? `<button type="button" data-suggest="${esc(item.doi)}">${bi(["Suggest for the library", "Đề xuất vào thư viện"], "span", "inline")}</button><button type="button" data-analyse="${esc(item.doi)}">${bi(["Abstract and figures", "Tóm tắt và hình ảnh"], "span", "inline")}</button>` : ""}</p></li>`).join("")}</ul>`;
  }

  function searchBox(topic) {
    return `<form class="tool" id="library-form">
      <label for="library-query">${bi(["Search titles, authors, journals, in either language", "Tìm theo tên bài, tác giả, tạp chí, bằng tiếng Anh hoặc tiếng Việt"], "span", "inline")}</label>
      <input id="library-query" type="search" autocomplete="off" value="${esc(state.words)}" placeholder="vien ruot thua sieu am">
      ${topic ? `<label for="library-part">${bi(["Part of the topic", "Mục trong chủ đề"], "span", "inline")}</label>
      <select id="library-part"><option value="">${esc("Tất cả · All")}</option>${topic.parts.map((part, i) => `<option value="${i}"${state.part === String(i) ? " selected" : ""}>${esc(part)}</option>`).join("")}</select>` : ""}
      ${shelf ? `<div class="chips"><label><input type="checkbox" id="library-pdf"${state.pdf ? " checked" : ""}>${bi(["Only articles with a PDF", "Chỉ bài có PDF"], "span", "inline")}</label></div><div id="shelf-line">${shelfLine()}</div>` : ""}
    </form>`;
  }

  // -- Approved knowledge -----------------------------------------------------
  // The only content here that people have reviewed and approved. It is kept apart.

  function approvedList() {
    if (!approved.length) return bi(["*None yet.* A record appears here only after three different people have written, reviewed and approved it.", "*Chưa có.* Bản ghi chỉ xuất hiện ở đây sau khi ba người khác nhau đã soạn, thẩm định và phê duyệt."], "p", "columns");
    return `<ul class="refs">${approved.map((record) => `<li class="ref"><h3 lang="und">${esc(record.title)}</h3><p>${esc(record.summary)}</p>
      <ul class="claims">${record.claims.map((claim) => `<li>${esc(claim.text)} <span class="quiet">[${esc((claim.source_ids || []).join(", "))}]</span></li>`).join("")}</ul>
      ${biHtml(`<b>Limits:</b> ${esc(record.limitations.join(" "))}`, `<b>Hạn chế:</b> ${esc(record.limitations.join(" "))}`, "p", "columns quiet")}
      <p class="ref-foot">${biHtml(`<b>Approved by ${esc(record.approval_authority || "")}</b>`, `<b>${esc(record.approval_authority || "")} phê duyệt</b>`, "span", "inline")}
      ${biHtml(`Certainty: ${esc(record.certainty)}`, `Độ chắc chắn: ${esc(record.certainty)}`, "span", "inline")}
      ${biHtml(`Review by ${esc(record.review_due || "")}`, `Xem lại trước ${esc(record.review_due || "")}`, "span", "inline")}<code>${esc(record.id)}</code></p>
      ${record.review_overdue ? bi(["*Overdue for review.* Check newer sources before you rely on it.", "*Đã quá hạn xem lại.* Hãy kiểm tra nguồn mới hơn trước khi sử dụng."], "p", "columns missing") : ""}</li>`).join("")}</ul>`;
  }

  // -- Proposals --------------------------------------------------------------

  function proposalForm() {
    const form = forms[state.form];
    return `<form class="tool" id="proposal-form">
      <div class="chips">${Object.entries(forms).map(([key, value]) => `<label><input type="radio" name="proposal-kind" value="${key}"${key === state.form ? " checked" : ""}>${bi(value.name, "span", "inline")}</label>`).join("")}</div>
      <label for="proposal-subject">${bi(form.subject, "span", "inline")}</label>
      <input id="proposal-subject" type="text" maxlength="300" autocomplete="off" required>
      <label for="proposal-detail">${bi(form.detail, "span", "inline")}</label>
      <textarea id="proposal-detail" rows="4" maxlength="2000" required></textarea>
      <label for="proposal-name">${bi(["Name to show with it (optional)", "Tên hiển thị kèm (không bắt buộc)"], "span", "inline")}</label>
      <input id="proposal-name" type="text" maxlength="80" autocomplete="off">
      ${bi(["*Never* include patient names, dates of birth, record numbers or images.", "*Không bao giờ* ghi tên, ngày sinh, mã hồ sơ hay hình ảnh của người bệnh."], "p", "columns")}
      <div><button class="button primary" type="submit">${bi(isLocal() ? ["Send proposal", "Gửi đề xuất"] : ["Copy proposal", "Chép đề xuất"], "span", "inline")}</button></div>
      <div id="proposal-feedback" role="status"></div>
    </form>`;
  }

  function proposalList() {
    const visible = proposals.filter((entry) => !state.topic || entry.topic === state.topic);
    if (!visible.length) return bi(["No proposals here yet.", "Chưa có đề xuất nào ở đây."], "p", "columns quiet");
    return `<ul class="refs">${visible.map((entry) => `<li class="ref"><h3 lang="und">${esc(entry.subject)}</h3><p class="said">${esc(entry.detail)}</p>
      <p class="ref-foot">${bi((forms[entry.kind] || forms.question).name, "b", "inline")}${bi(statuses[entry.status] || statuses.PROPOSED, "span", "inline")}<span>${esc(entry.name || "—")}</span><span>${esc(entry.received_at.slice(0, 10))}</span></p>
      ${entry.reason ? `<p class="missing">${esc(entry.reason)}</p>` : ""}</li>`).join("")}</ul>`;
  }

  // The server explains a refusal in English; the usual reasons are given in both languages.
  function refusal(error) {
    const found = /contain (an? )?([a-z ]+);/.exec(error);
    const names = { "email address": "địa chỉ email", "phone number": "số điện thoại", "identity number": "số định danh", "full date": "ngày tháng năm đầy đủ", "patient details": "thông tin người bệnh" };
    if (found && names[found[2]]) return [`*Not sent.* The text seems to contain ${found[1] || ""}*${found[2]}*. Remove it and send again.`, `*Chưa gửi.* Nội dung có vẻ chứa *${names[found[2]]}*. Hãy xóa đi rồi gửi lại.`];
    if (/not a DOI/.test(error)) return ["*Not sent.* That is not a *DOI*. It starts with 10, for example 10.1007/s00247-023-05604-x.", "*Chưa gửi.* Đó không phải là *DOI*. DOI bắt đầu bằng 10, ví dụ 10.1007/s00247-023-05604-x."];
    return [`*Not sent.* ${error.replace(/\*/g, "")}`, "*Chưa gửi được.* Hãy kiểm tra lại các ô đã nhập."];
  }

  async function send() {
    const value = (id) => document.getElementById(id).value;
    const proposal = { kind: state.form, topic: state.topic, subject: value("proposal-subject"), detail: value("proposal-detail"), name: value("proposal-name") };
    const say = (pair, detail = "") => {
      const node = document.getElementById("proposal-feedback");
      if (node) node.innerHTML = notice(pair, { detail });
    };
    if (!isLocal()) {
      try {
        await navigator.clipboard.writeText(JSON.stringify(proposal, null, 2));
        say(["Copied. In this preview *nothing is sent or saved*.", "Đã chép. Trong bản xem trước này, *không có gì được gửi hay lưu*."]);
      } catch {
        say(["The browser blocked copying.", "Trình duyệt chặn sao chép."]);
      }
      return;
    }
    try {
      const response = await ask("proposals", proposal);
      const result = await response.json();
      if (!response.ok) {
        say(refusal(result.error));
        return;
      }
      proposals.unshift(result);
      document.getElementById("proposal-form").reset();
      document.querySelector(`[name=proposal-kind][value=${state.form}]`).checked = true;
      document.getElementById("proposal-list").innerHTML = proposalList();
      say(["Received. A *steward* will accept or decline it, with a reason.", "Đã nhận. *Người quản lý tri thức* sẽ nhận hoặc từ chối, kèm lý do."]);
    } catch {
      say(["The local server *did not answer*.", "Máy chủ trên máy *không trả lời*."]);
    }
  }

  // -- Page -------------------------------------------------------------------

  // -- Moving the library between computers -------------------------------------

  function fileChooser(label, look = "") {
    return `<div class="actions"><label class="button ${look} choose">${bi(label, "span", "inline")}<input type="file" id="library-file" accept=".json,.sqlite,.sqlite3,.db"></label>${library ? `<button type="button" class="button" data-save-library>${bi(["Save library file", "Lưu tệp thư viện"], "span", "inline")}</button>` : ""}</div><div id="library-status" role="status"></div>`;
  }

  const libraryStatus = (pair, detail = "") => {
    const node = document.getElementById("library-status");
    if (node) node.innerHTML = notice(pair, { detail });
  };

  async function chooseLibrary(file) {
    libraryStatus(["Reading the file.", "Đang đọc tệp."]);
    try {
      const response = await ask("library", file);
      const result = await response.json();
      if (!response.ok) {
        libraryStatus(["This file is *not a library* SANA can read. Nothing was changed.", "Tệp này *không phải thư viện* mà SANA đọc được. Chưa thay đổi gì."], result.error);
        return;
      }
      Object.assign(state, { topic: "", words: "", kind: "", label: "", year: 0, pdf: false, part: "", shown: 25 });
      loading = null;
      done = false;
      library = null;
      await load();
    } catch {
      libraryStatus(["The local server *did not answer*.", "Máy chủ trên máy *không trả lời*."]);
    }
  }

  // The library as load_library reads it, without what this page added.
  function libraryText() {
    const only = (names, value) => Object.fromEntries(names.map((name) => [name, value[name]]));
    return JSON.stringify({
      ...only(["format", "version", "read_at", "excerpts", "branches", "labels"], library),
      topics: library.topics.map((topic) => only(["code", "branch", "name", "parts"], topic)),
      items: library.items.map((item) => only(["title", "vi", "by", "in", "year", "doi", "pmid", "pmc", "kind", "at", "mod", "age", "org"], item))
    });
  }

  async function saveLibrary() {
    if (!isLocal()) {
      try {
        await saver.save({ filename: "SANA-library.json", data: libraryText() });
        libraryStatus(["Saved as *SANA-library.json*, usually in Downloads. In SANA Kernel on your computer, open this page and choose that file.", "Đã lưu thành *SANA-library.json*, thường nằm trong Downloads. Trong SANA Kernel trên máy, mở trang này và chọn tệp đó."]);
      } catch (error) {
        libraryStatus(["The file was not saved.", "Tệp chưa được lưu."], error && error.code !== "declined" ? error.message : "");
      }
      return;
    }
    const response = await ask("library");
    if (response.ok) saveFile(await response.text(), "SANA-library.json", "application/json");
    libraryStatus(response.ok ? ["Saved as *SANA-library.json*. On the other computer, open this page and choose that file.", "Đã lưu thành *SANA-library.json*. Trên máy kia, mở trang này và chọn tệp đó."] : ["The library could not be saved.", "Không lưu được thư viện."]);
  }

  function page() {
    const head = heading(["Community knowledge station", "Trạm tri thức cộng đồng"], ["Find pediatric imaging literature *by topic*, see what is *missing*, and help fill the gaps.", "Tìm tài liệu chẩn đoán hình ảnh nhi khoa *theo chủ đề*, thấy chỗ *còn thiếu* và cùng bổ sung."]);
    if (!library) {
      load();
      if (!done) return head + bi(["Opening the library.", "Đang mở thư viện."], "p", "columns none");
      return `${head}${section(["The library is not connected", "Chưa kết nối thư viện"], isLocal() ? fileChooser(["Choose library file", "Chọn tệp thư viện"], "primary") : problem ? `<p class="quiet">${esc(problem)}</p>` : "", isLocal()
        ? ["Choose *SANA-library.json*, or the *prki-dev.sqlite* registry of PRKI-NETWORK. It is kept on this computer and opens by itself next time.", "Chọn tệp *SANA-library.json*, hoặc sổ đăng ký *prki-dev.sqlite* của PRKI-NETWORK. Tệp được lưu trên máy này và tự mở ở lần sau."]
        : ["The library opens when SANA Kernel runs on your computer.", "Thư viện mở khi SANA Kernel chạy trên máy của bạn."])}
        ${section(["Contribute", "Đóng góp"], proposalForm())}`;
    }
    const topic = state.topic && topicOf(state.topic);
    return `${topic ? `<div class="block">${topicView(topic)}</div>` : head}
      ${topic || isLocal() || !saver ? "" : section(["Take this library to your computer", "Đưa thư viện này vào máy của bạn"], `<div class="actions"><button type="button" class="button primary" data-save-library>${bi(["Save library file", "Lưu tệp thư viện"], "span", "inline")}</button></div><div id="library-status" role="status"></div>`, ["For SANA Kernel on your own computer. The file holds titles, authors and links; keep it within your *named internal group*.", "Dùng cho SANA Kernel trên máy của bạn. Tệp chứa tên bài, tác giả và đường dẫn; chỉ dùng trong *nhóm nội bộ có tên*."])}
      ${searchBox(topic)}
      <div id="library-results" aria-live="polite">${results()}</div>
      <div id="inside-results" aria-live="polite"></div>
      ${topic || !isLocal() ? "" : section(["Approved knowledge", "Tri thức đã phê duyệt"], approvedList())}
      ${topic ? "" : section(["Topics", "Chủ đề"], directory(), [`${library.items.length} sources from the PRKI-NETWORK registry. The bar shows how many each topic holds.`, `${library.items.length} nguồn từ sổ đăng ký PRKI-NETWORK. Thanh ngang cho biết số nguồn của mỗi chủ đề.`])}
      <div id="contribute">${section(["Contribute", "Đóng góp"], proposalForm(), topic ? [`About: ${topic.name[0]}.`, `Về chủ đề: ${topic.name[1]}.`] : null)}</div>
      ${section(["Proposals from the community", "Đề xuất của cộng đồng"], `<div id="proposal-list">${proposalList()}</div>`, ["Unverified. Accepting a proposal means someone will *work on it*, not that it is *approved knowledge*.", "Chưa được xác minh. Nhận một đề xuất nghĩa là sẽ có người *xử lý*, không phải *tri thức đã phê duyệt*."])}
      ${topic || !isLocal() ? "" : section(["This library on another computer", "Dùng thư viện này trên máy khác"], fileChooser(["Replace with another file", "Thay bằng tệp khác"]), ["The file holds titles, authors and links only. PRKI-NETWORK's rights policy allows it for a *named internal group*, not for the public.", "Tệp chỉ chứa tên bài, tác giả và đường dẫn. Chính sách quyền của PRKI-NETWORK chỉ cho phép dùng trong *nhóm nội bộ có tên*, không công khai."])}
      ${rule(["A reading list, not medical advice", "Danh mục đọc, không phải lời khuyên y khoa"], ["For *imaging professionals*. Topic labels and Vietnamese titles were made *automatically* and have not been reviewed. Open the original before you rely on it.", "Dành cho *người làm chẩn đoán hình ảnh*. Nhãn chủ đề và tên bài tiếng Việt được tạo *tự động*, chưa thẩm định. Hãy mở bản gốc trước khi sử dụng."])}`;
  }

  // Widths are set through the DOM: the content policy refuses inline style attributes.
  function draw() {
    document.querySelectorAll(".bar i").forEach((node) => { node.style.width = `${node.dataset.width}%`; });
  }

  const update = () => { document.getElementById("library-results").innerHTML = results(); };

  function choose(kind) {
    state.form = kind;
    document.querySelector(`[name=proposal-kind][value=${kind}]`).checked = true;
    const labels = document.querySelectorAll("#proposal-form > label");
    labels[0].innerHTML = bi(forms[kind].subject, "span", "inline");
    labels[1].innerHTML = bi(forms[kind].detail, "span", "inline");
  }

  // Opens the library on a topic, a search or one of the dashboard's figures.
  function show({ topic = "", words = "", kind = "", label = "", year = 0, pdf = false }) {
    Object.assign(state, { topic, words, kind, label, year, pdf, part: "", shown: 25 });
    refresh(true);
    if (words) searchInside();
  }

  // The browser's Back button leaves a topic before it leaves the page.
  window.addEventListener("popstate", (event) => {
    const topic = (event.state && event.state.topic) || "";
    if (library && topic !== state.topic) show({ topic });
  });

  return {
    page, draw, pdfLink, show, load, kinds,
    click(target) {
      const topic = target.closest("[data-topic]"), kind = target.closest("[data-kind]"), form = target.closest("[data-form]"), article = target.closest("[data-analyse]");
      if (topic) {
        window.history.pushState({ ...window.history.state, topic: topic.dataset.topic }, "");
        show({ topic: topic.dataset.topic });
      } else if (kind) {
        Object.assign(state, { kind: state.kind === kind.dataset.kind ? "" : kind.dataset.kind, shown: 25 });
        document.querySelectorAll("[data-kind]").forEach((node) => node.setAttribute("aria-pressed", String(node.dataset.kind === state.kind)));
        update();
      } else if (target.closest("[data-export]")) {
        exportList(target.closest("[data-export]"));
      } else if (target.closest("[data-save-library]")) {
        saveLibrary();
      } else if (target.closest("[data-more]")) {
        state.shown += 25;
        update();
      } else if (target.closest("[data-new]")) {
        searchNewer(target.closest("[data-new]").dataset.new);
      } else if (target.closest("[data-suggest]")) {
        choose("source");
        document.getElementById("contribute").scrollIntoView();
        document.getElementById("proposal-subject").value = target.closest("[data-suggest]").dataset.suggest;
        document.getElementById("proposal-detail").focus({ preventScroll: true });
      } else if (form) {
        choose(form.dataset.form);
        document.getElementById("contribute").scrollIntoView();
        document.getElementById("proposal-subject").focus({ preventScroll: true });
      } else if (article) analyse(article.dataset.analyse);
    },
    input({ id, name, value, checked, files }) {
      if (id === "library-file" && files.length) chooseLibrary(files[0]);
      if (id === "library-query") {
        Object.assign(state, { words: value, shown: 25 });
        searchInside();
      }
      else if (id === "library-pdf") Object.assign(state, { pdf: checked, shown: 25 });
      else if (id === "library-part") Object.assign(state, { part: value, shown: 25 });
      else {
        if (name === "proposal-kind") choose(value);
        return;
      }
      update();
    },
    submit(id) { if (id === "proposal-form") send(); }
  };
};
