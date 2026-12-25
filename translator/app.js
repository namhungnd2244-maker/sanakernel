// SANA medical translator: a private page that asks Claude with the reader's own account.
// Text comes from the PubMed connector, a PDF read in this browser, or the clipboard.
// pdf.js and pdf.worker.js beside this file are pdfjs-dist 4.10.38 (legacy build, Apache-2.0).
{
  "use strict";

  const E = window.SANA_ENGINE;
  const byId = (id) => document.getElementById(id);
  const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c]);
  const UNTRANSLATED = new Set(["scraps", "front"]);
  const MAX_PDF = 20 * 1024 * 1024, MAX_PAGES = 40;
  const SANA_TERMS = window.SANA_TERMS.clinical.terms.map(([, en, vi]) => ({ en, vi: vi.charAt(0).toLowerCase() + vi.slice(1), from: "sana" }));
  const use = (name) => (window.claude && window.claude.use ? window.claude.use(name) : Promise.resolve(null));

  // -- Kept in this browser: finished work costs usage, so it is not lost on reload ----

  const store = {
    get(key, other) { try { return JSON.parse(localStorage.getItem(`sana-tr:${key}`)) ?? other; } catch { return other; } },
    set(key, value) {
      for (let tries = 0; tries < 6; tries += 1) {
        try { localStorage.setItem(`sana-tr:${key}`, JSON.stringify(value)); return true; } catch {
          const oldest = shelf.pop();
          if (!oldest || oldest.key === key) return false;
          this.drop(oldest.key);
        }
      }
      return false;
    },
    drop(key) { try { localStorage.removeItem(`sana-tr:${key}`); } catch { /* Nothing was kept. */ } }
  };
  let shelf = store.get("shelf", []);
  let own = store.get("terms", []);
  const settings = store.get("settings", { tier: "complex", review: true, mode: "both" });

  let doc = null, tab = "read", editing = "", running = null, progress = "", sampling;

  function keep() {
    if (!doc || doc.example) return;
    shelf = [{ key: doc.key, title: doc.title }, ...shelf.filter((entry) => entry.key !== doc.key)].slice(0, 12);
    const kept = store.set(doc.key, doc) && store.set("shelf", shelf);
    if (!kept) say("Trình duyệt không lưu được bản dịch. Hãy bấm Lưu tệp trước khi đóng trang.", "", true);
  }

  const message = (text, detail) => (text ? `${esc(text)}${detail ? `<small>${esc(detail)}</small>` : ""}` : "");

  function say(text, detail = "", bad = false) {
    const node = byId("notice");
    node.className = bad ? "bad" : "";
    node.innerHTML = message(text, detail);
  }

  // -- Opening something to translate ---------------------------------------------

  function makeDoc({ key, title, blocks, about = {}, direction = "" }) {
    return { key, title: title || "Văn bản", about, blocks, sections: E.sectionsOf(blocks), direction: direction || (E.isVietnamese(blocks.map((b) => b.text).join(" ").slice(0, 4000)) ? "vi-en" : "en-vi"), done: {}, terms: null, log: [], test: null };
  }

  function show(next) {
    doc = next;
    tab = "read";
    editing = "";
    keep();
    draw();
    const wanted = doc.key.startsWith("PM") ? doc.key : "";
    if (wanted && window.location.hash !== `#${wanted}`) window.history.replaceState(null, "", `#${wanted}`);
  }

  const CONNECTOR = {
    server_not_connected: "Chưa bật kết nối PubMed trong claude.ai (Cài đặt, mục Connectors). Bạn cũng có thể mở PDF hoặc dán văn bản.",
    needs_reauth: "Kết nối PubMed cần đăng nhập lại trong claude.ai.",
    not_granted: "Bạn chưa cho phép trang này dùng PubMed. Bạn vẫn có thể mở PDF hoặc dán văn bản.",
    consent_required: "Bạn chưa cho phép trang này dùng PubMed. Bạn vẫn có thể mở PDF hoặc dán văn bản.",
    response_too_large: "Bài này quá dài để tải qua PubMed. Hãy mở tệp PDF của bài.",
    rate_limited: "PubMed đang bận. Hãy thử lại sau một phút."
  };

  async function pubmed(tool, input) {
    const mcp = await use("mcp");
    if (!mcp) throw { code: "server_not_connected" };
    const result = await mcp.callTool("PubMed", tool, input);
    let value = result.payload;
    if (typeof value === "string") value = JSON.parse(value);
    return value || {};
  }

  async function openArticle({ kind, value }) {
    let pmcid = kind === "pmcid" ? value : "", pmid = kind === "pmid" ? value : "";
    if (!pmcid) {
      const found = ((await pubmed("convert_article_ids", { ids: [value], id_type: kind })).records || [])[0] || {};
      pmcid = found.pmcid || "";
      pmid = String(found.pmid || pmid);
    }
    let article = pmcid ? ((await pubmed("get_full_text_article", { pmc_ids: [pmcid] })).articles || [])[0] : null;
    let part = "full";
    if (!article || !article.full_text) {
      const more = pmid ? ((await pubmed("get_article_metadata", { pmids: [pmid] })).articles || [])[0] : null;
      article = article || more;
      part = "abstract";
      if (more && !article.abstract) article.abstract = more.abstract;
    }
    if (!article || !(article.full_text || article.abstract)) {
      say("PubMed không có nội dung của bài này.", "Hãy mở tệp PDF, hoặc dán phần văn bản cần dịch.", true);
      return;
    }
    const ids = article.identifiers || {};
    const blocks = [
      { id: "t", kind: "heading", text: article.title, top: true },
      ...(article.abstract ? [{ id: "a0", kind: "heading", text: "Abstract", top: true }, ...E.blocksOf(article.abstract, "a").map((block) => (block.kind === "heading" ? { ...block, kind: "label" } : block))] : []),
      ...E.blocksOf(article.full_text || "", "p")
    ];
    show(makeDoc({
      key: pmcid || (pmid ? `PMID${pmid}` : `doc${Date.now()}`), title: article.title, blocks,
      about: { from: "PubMed", part, doi: article.doi || ids.doi || (kind === "doi" ? value : ""), pmid: ids.pmid || pmid, pmcid, journal: (article.journal || {}).title || "" }
    }));
    say(part === "full" ? "" : "PubMed chỉ có tóm tắt của bài này. Muốn dịch toàn văn, hãy mở tệp PDF.");
  }

  let pdfjs = null;
  async function openPdf(file) {
    if (file.size > MAX_PDF) return say(`Tệp nặng ${(file.size / 1048576).toFixed(1)} MB. Giới hạn là 20 MB.`, "", true);
    say("Đang đọc PDF trong trình duyệt của bạn…");
    pdfjs = pdfjs || await import("./pdf.js");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("./pdf.worker.js", document.baseURI).href;
    let pdf;
    try {
      pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false, disableFontFace: true, useSystemFonts: false }).promise;
    } catch (error) {
      return say(error && error.name === "PasswordException" ? "PDF này có mật khẩu nên không đọc được." : "Không đọc được tệp PDF này.", error && error.message, true);
    }
    if (pdf.numPages > MAX_PAGES) return say(`PDF có ${pdf.numPages} trang. Giới hạn là ${MAX_PAGES} trang: hãy tách phần cần dịch.`, "", true);
    const pages = [];
    for (let n = 1; n <= pdf.numPages; n += 1) {
      const page = await pdf.getPage(n), view = page.getViewport({ scale: 1 }), content = await page.getTextContent();
      pages.push({ width: view.width, height: view.height, items: content.items.filter((item) => "str" in item).map((item) => ({ str: item.str, x: item.transform[4], y: item.transform[5], w: item.width, h: Math.hypot(item.transform[2], item.transform[3]) || item.height })) });
    }
    const read = E.pdfBlocks(pages);
    if (read.letters < pdf.numPages * 80) return say("PDF này là ảnh quét, không có lớp chữ để dịch.", "Hãy dùng bản PDF gốc của nhà xuất bản, hoặc dán văn bản.", true);
    const title = read.title || file.name.replace(/\.pdf$/i, "");
    const rest = read.blocks.filter((block) => block.text !== read.title);
    show(makeDoc({ key: `pdf-${file.name}-${file.size}`, title, blocks: read.title ? [{ id: "t", kind: "heading", text: title, top: true }, ...rest] : rest, about: { from: "PDF", file: file.name, pages: pdf.numPages, references: read.references } }));
    say("");
  }

  async function open(raw) {
    const found = E.reference(raw);
    if (found.kind === "empty") return say("Hãy dán đường dẫn, DOI, mã PubMed hoặc đoạn văn bản.");
    if (found.kind === "link") return say("Đường dẫn này không chứa DOI hay mã PubMed, và trang này không mở được trang web khác.", "Hãy dán DOI in gần tên bài, mở tệp PDF, hoặc chép đoạn văn bản cần dịch.", true);
    if (found.kind === "text") {
      show(makeDoc({ key: `text${Date.now()}`, title: found.value.slice(0, 80), blocks: E.blocksOf(found.value), about: { from: "text" } }));
      return say("");
    }
    const kept = shelf.find((entry) => entry.key === (found.kind === "pmid" ? `PMID${found.value}` : found.value)) && store.get(found.kind === "pmid" ? `PMID${found.value}` : found.value, null);
    if (kept) {
      show(kept);
      return say("Đã mở bản dịch bạn đang làm.");
    }
    say("Đang lấy bài từ PubMed…");
    try {
      await openArticle(found);
    } catch (error) {
      say(CONNECTOR[error && error.code] || "Không lấy được bài từ PubMed.", error && (error.message || error.code) || "", true);
    }
  }

  // -- Translating ------------------------------------------------------------------

  const CLAUDE = {
    not_granted: "Bạn chưa cho phép trang này dùng Claude, nên chưa dịch được.",
    sampling_disabled: "Tài khoản này chưa dùng được Claude trong trang.",
    rate_limited: "Đã chạm giới hạn sử dụng Claude. Phần đã dịch được giữ lại; hãy bấm dịch tiếp sau.",
    session_expired: "Phiên đăng nhập đã hết hạn. Hãy tải lại trang.",
    refused: "Claude từ chối dịch phần này.",
    upstream_error: "Kết nối đến Claude bị gián đoạn. Phần đã dịch được giữ lại; hãy bấm dịch tiếp."
  };

  const glossary = () => E.mergeTerms(SANA_TERMS, (doc && doc.terms) || [], own);
  const blockOf = (id) => doc.blocks.find((block) => block.id === id);

  function put(id, text, by = "claude") {
    const block = blockOf(id);
    doc.done[id] = { ...(doc.done[id] || {}), text, by, flags: E.check(block.text, text, glossary(), doc.direction) };
  }

  const problemOf = (id) => `- ${id}: ${E.solid(doc.done[id].flags).map((flag) => `${{ numbers: "missing or changed numbers", citations: "missing citation marks", symbols: "missing symbols", length: flag.detail === "short" ? "text seems to be missing" : "text seems to be added", untranslated: "not translated" }[flag.kind]} ${flag.detail}`).join("; ")}`;

  async function translate(ids) {
    if (running) return;
    const current = doc;
    const blocks = ids.map(blockOf).filter((block) => block && !(current.done[block.id] && current.done[block.id].by === "you"));
    if (!blocks.length) return;
    running = new AbortController();
    const signal = running.signal, options = { signal, modelTier: settings.tier };
    const total = blocks.length;
    let finished = 0;
    const step = (text) => {
      progress = { text, done: Math.round(100 * finished / total) };
      drawProgress();
    };
    say("");
    draw();
    try {
      sampling = sampling || await use("sample");
      if (!sampling) throw { code: "sampling_disabled" };
      if (!current.terms) {
        step("Đang lập bảng thuật ngữ của bài…");
        const list = blocks.length < 3 && blocks.every((block) => block.text.length < 400) ? [] : await sampling.json(E.termsPrompt({ title: current.title, blocks: current.blocks, direction: current.direction }), options);
        current.terms = (Array.isArray(list) ? list : []).filter((term) => term && typeof term.en === "string" && typeof term.vi === "string").slice(0, 40)
          .map((term) => ({ en: term.en.trim(), vi: term.vi.trim(), from: term.sure === false ? "unsure" : "article" }));
      }
      const from = current.direction.slice(0, 2);
      const termsFor = (group) => E.termsIn(group.map((block) => block.text).join("\n"), glossary(), from);
      const ask = async (group, extra = {}) => {
        const wanted = group.map((block) => block.id), taken = new Set();
        const take = ({ text }) => {
          for (const [id, value] of E.readLines(text, wanted)) if (!taken.has(id)) {
            taken.add(id);
            put(id, value);
            drawPair(id);
          }
        };
        const at = current.blocks.indexOf(group[0]);
        const before = at > 0 ? current.blocks[at - 1].text.slice(-300) : "";
        const answer = await sampling(E.translatePrompt({ title: current.title, blocks: group, terms: termsFor(group), direction: current.direction, before, ...extra }), { ...options, onText: take });
        take(answer);
        return group.filter((block) => !taken.has(block.id));
      };
      const work = async (group) => {
        const missed = await ask(group);
        // One more try, for parts left out and for parts that a machine can tell are wrong.
        const wrong = group.filter((block) => !missed.includes(block) && E.solid(current.done[block.id].flags).length);
        if (missed.length + wrong.length) await ask([...missed, ...wrong], { problems: wrong.map((block) => problemOf(block.id)).join("\n") || null });
        if (settings.review) await review(current, group.filter((block) => current.done[block.id] && block.text.length > 40), termsFor(group), options);
        finished += group.length;
        step(`Đã dịch ${finished}/${total} đoạn${settings.review ? ", đã soát lần hai" : ""}.`);
        keep();
      };
      const queue = E.batches(blocks);
      step(`Đang dịch ${total} đoạn, ${queue.length} lượt…`);
      const lane = async () => { while (queue.length && !signal.aborted) await work(queue.shift()); };
      await Promise.all([lane(), lane()]);
      const left = blocks.filter((block) => !current.done[block.id]).length;
      say(left ? `Còn ${left} đoạn chưa dịch được. Hãy bấm dịch tiếp.` : "", "", Boolean(left));
    } catch (error) {
      if (running) running.abort();
      if (!error || error.code !== "cancelled") say(CLAUDE[error && error.code] || "Không dịch được phần này.", error && (error.message || error.code) || "", true);
    } finally {
      running = null;
      progress = "";
      keep();
      draw();
    }
  }

  // The second reading. A correction is taken only if it passes the same checks as the text it replaces.
  async function review(current, group, terms, options) {
    if (!group.length) return;
    const pairs = group.map((block) => ({ id: block.id, source: block.text, target: current.done[block.id].text }));
    let found;
    try {
      found = await sampling.json(E.reviewPrompt({ title: current.title, pairs, terms, direction: current.direction }), options);
    } catch (error) {
      if (error && error.code === "invalid_json") return;
      throw error;
    }
    for (const entry of Array.isArray(found) ? found : []) {
      const block = group.find((candidate) => candidate.id === entry.id);
      if (!block || typeof entry.corrected !== "string" || !entry.corrected.trim() || typeof entry.problem !== "string") continue;
      const before = current.done[block.id];
      const flags = E.check(block.text, entry.corrected.trim(), glossary(), current.direction);
      const taken = E.solid(flags).length <= E.solid(before.flags).length;
      current.log.unshift({ id: block.id, severity: ["critical", "major", "minor"].includes(entry.severity) ? entry.severity : "minor", problem: entry.problem.slice(0, 400), before: before.text, after: entry.corrected.trim(), taken });
      if (taken) put(block.id, entry.corrected.trim());
      current.done[block.id].read = true;
    }
    for (const block of group) current.done[block.id].read = true;
    for (const block of group) drawPair(block.id);
  }

  // -- Drawing ------------------------------------------------------------------------

  const FLAGS = {
    numbers: "Thiếu hoặc sai số", added: "Có số không thấy trong bản gốc", citations: "Thiếu dấu trích dẫn", symbols: "Thiếu ký hiệu", abbreviations: "Không thấy chữ viết tắt", negation: "Xem lại ý phủ định",
    left: "Xem lại bên trái", right: "Xem lại bên phải", bilateral: "Xem lại hai bên", increase: "Xem lại ý tăng", decrease: "Xem lại ý giảm", terms: "Khác thuật ngữ chuẩn", length: "Độ dài bất thường", untranslated: "Chưa dịch"
  };
  const cited = (html) => html.replace(/\^\[([^\]]*)\]\^/g, "<sup>[$1]</sup>");

  function rich(text, side) {
    const [from] = doc.direction.split("-");
    if (side !== "target") return cited(esc(text));
    const to = from === "en" ? "vi" : "en";
    const here = glossary().filter((term) => E.termPattern(term[to], to === "en").test(E.plain(text))).sort((a, b) => b[to].length - a[to].length).slice(0, 30);
    let html = esc(text);
    const marks = [];
    for (const term of here) {
      const pattern = new RegExp(`(?<![\\p{L}\\p{N}])${esc(term[to]).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "giu");
      html = html.replace(pattern, (match) => `\u0001${marks.push(`<span class="term" title="${esc(term[from])}">${match}</span>`) - 1}\u0002`);
    }
    return cited(html.replace(/\u0001(\d+)\u0002/g, (_, i) => marks[Number(i)]));
  }

  const cells = (text, side) => `<div class="scroll"><table>${text.split("\n").map((row) => `<tr>${row.split("\t").map((cell) => `<td>${rich(cell, side)}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const body = (block, text, side) => (block.kind === "table" ? cells(text, side) : rich(text, side));

  function pair(block) {
    if (UNTRANSLATED.has(block.kind)) return `<details class="scraps"><summary>${block.kind === "front" ? "Tác giả, đơn vị và ngày đăng" : "Bảng hoặc hình: hãy xem trong PDF gốc"}</summary><p>${esc(block.text)}</p></details>`;
    const [from, to] = doc.direction.split("-"), done = doc.done[block.id];
    const source = `<div class="${from}" lang="${from}">${body(block, block.text, "source")}</div>`;
    let target;
    if (editing === block.id) target = `<textarea id="edit-text" aria-label="Sửa bản dịch">${esc(done.text)}</textarea><div class="tools"><button data-save="${block.id}">Lưu</button><button data-cancel>Bỏ qua</button></div>`;
    else if (!done) target = `<span class="empty">${running ? "Đang chờ dịch" : "Chưa dịch"}</span>`;
    else {
      const flags = done.ok ? [] : done.flags;
      target = `${body(block, done.text, "target")}<div class="tools">${flags.map((flag) => `<span class="flag">${FLAGS[flag.kind]}${flag.detail && flag.kind !== "length" ? `: ${esc(flag.detail)}` : ""}</span>`).join("")}${
        done.ok ? `<span class="fine">${done.by === "you" ? "Bạn đã sửa và duyệt" : "Bạn đã duyệt"}</span>` : ""}${block.kind === "text" || flags.length ? `<button data-edit="${block.id}">Sửa</button>${done.ok ? "" : `<button data-ok="${block.id}">Duyệt</button>`}` : ""}</div>`;
    }
    const inner = `<div class="${to}" lang="${to}">${target}</div>`;
    return `<div class="pair ${block.kind === "label" ? "heading" : block.kind}" id="b-${block.id}">${source}${inner}</div>`;
  }

  function drawPair(id) {
    const node = byId(`b-${id}`);
    if (node && editing !== id && id !== "t") node.outerHTML = pair(blockOf(id));
    drawTabs();
  }

  const meter = () => (progress ? `${esc(progress.text)}<i></i>` : "");

  function drawProgress() {
    const node = byId("progress");
    if (!node) return;
    node.innerHTML = meter();
    if (progress) node.querySelector("i").style.setProperty("--done", `${progress.done}%`);
  }

  const toSee = () => doc.blocks.filter((block) => doc.done[block.id] && !doc.done[block.id].ok && doc.done[block.id].flags.length);
  const wanted = () => doc.sections.filter((section) => !section.skip).flatMap((section) => section.ids).filter((id) => !UNTRANSLATED.has(blockOf(id).kind));

  function tabs() {
    const count = (n) => (n ? ` (${n})` : "");
    return [["read", "Bản dịch"], ["check", `Cần xem lại${count(toSee().length)}`], ["terms", `Thuật ngữ${count((doc.terms || []).length)}`], ["log", `Đã sửa ở lần soát hai${count(doc.log.filter((entry) => entry.taken).length)}`], ["test", "So với Google Dịch"]]
      .map(([name, label]) => `<button type="button" data-tab="${name}" aria-pressed="${tab === name}">${label}</button>`).join("");
  }

  function drawTabs() {
    const node = byId("tabs");
    if (node) node.innerHTML = tabs();
  }

  function about() {
    const { from, doi, pmid, pmcid, journal, part, file, pages, references } = doc.about;
    const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;
    if (doc.example) return `Ví dụ mở sẵn: tóm tắt của một bài thật (${link("https://doi.org/10.1007/s00247-023-05604-x", "10.1007/s00247-023-05604-x")}, Ponrartana và cộng sự, Pediatric Radiology 2023, ${link("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0")}). Bản dịch do Claude soạn, chưa ai thẩm định.`;
    if (from === "PubMed") return `Theo PubMed${journal ? `, ${esc(journal)}` : ""}: ${[doi && link(`https://doi.org/${doi}`, doi), pmid && `PMID ${esc(pmid)}`, pmcid && link(`https://pmc.ncbi.nlm.nih.gov/articles/${pmcid}/`, pmcid)].filter(Boolean).join(" · ")}. ${part === "full" ? "Có toàn văn." : "Chỉ có tóm tắt."} Hãy xem giấy phép trên trang bài báo trước khi chia sẻ bản dịch.`;
    if (from === "PDF") return `Đọc từ ${esc(file)}, ${pages} trang. ${references ? "Danh mục tài liệu tham khảo không đưa vào bản dịch. " : ""}Thứ tự đoạn được dựng lại từ PDF, hãy đối chiếu với bản gốc. Quyền sử dụng bài này do bạn chịu trách nhiệm.`;
    return "Văn bản bạn đã dán.";
  }

  function reading() {
    return doc.sections.filter((section) => section.ids[0] !== "t" || section.ids.length > 1).map((section) => {
      const blocks = section.ids.filter((id) => id !== "t").map(blockOf), left = blocks.filter((block) => !doc.done[block.id] && !UNTRANSLATED.has(block.kind)).length;
      const head = blocks[0] && blocks[0].kind === "heading" && doc.sections.length > 1;
      return `<section class="part">${head ? "<header>" : ""}${head ? pair(blocks[0]) : ""}${head && left ? `<button type="button" class="button" data-part="${section.id}" ${running ? "disabled" : ""}>${section.skip ? "Dịch cả phần này" : "Dịch phần này"}</button>` : ""}${head ? "</header>" : ""}${blocks.slice(head ? 1 : 0).map(pair).join("")}</section>`;
    }).join("");
  }

  function checking() {
    const list = toSee();
    return `<p class="lead">Máy đối chiếu từng con số, ký hiệu, trích dẫn, chữ viết tắt, thuật ngữ và ý phủ định. <b>Đây là gợi ý để bạn xem lại</b>, không phải lúc nào cũng là lỗi; và không có cờ cũng không bảo đảm đoạn dịch đúng.</p>${list.length ? `<section class="part">${list.map(pair).join("")}</section>` : `<p class="lead">${Object.keys(doc.done).length ? "Không còn đoạn nào bị đánh dấu." : "Chưa có đoạn nào được dịch."}</p>`}`;
  }

  function terming() {
    const label = { article: "Claude đề xuất cho bài này", unsure: "Chưa có thuật ngữ thống nhất, cần bạn quyết định", own: "Thuật ngữ của bạn", sana: "Từ điển SANA" };
    const used = E.termsIn(doc.blocks.map((block) => block.text).join("\n"), glossary(), doc.direction.slice(0, 2));
    return `<p class="lead">Mỗi thuật ngữ được dịch <b>giống nhau trong cả bài</b>. Thuật ngữ bạn sửa được ưu tiên cao nhất và dùng cho mọi bài sau. Có thể nạp danh mục riêng, ví dụ ICD-10 song ngữ của Bộ Y tế, dạng CSV: tiếng Anh, tiếng Việt.</p>
      <div class="row"><label class="button">Nạp danh mục CSV<input id="term-file" type="file" accept=".csv,.tsv,.txt,text/csv"></label>${own.length ? `<button type="button" class="button" data-save-terms>Lưu ${own.length} thuật ngữ của tôi</button>` : ""}</div>
      <ul class="list terms">${used.sort((a, b) => (b.from === "unsure") - (a.from === "unsure") || a.en.localeCompare(b.en)).map((term, i) => `<li><span lang="en">${esc(term.en)}</span><input type="text" id="term-${i}" lang="vi" data-term="${esc(term.en)}" value="${esc(term.vi)}" aria-label="Tiếng Việt cho ${esc(term.en)}"><span class="${term.from === "unsure" ? "flag" : "fine"}">${label[term.from] || ""}</span></li>`).join("") || `<li class="fine">Bảng thuật ngữ được lập khi bạn bắt đầu dịch.</li>`}</ul>`;
  }

  function logging() {
    const names = { critical: "Nghiêm trọng", major: "Lớn", minor: "Nhỏ" };
    return `<p class="lead">Một lượt đọc riêng đối chiếu bản dịch với bản gốc và sửa lỗi nghĩa. Lượt này cũng do Claude thực hiện, nên <b>không thay thế người thẩm định</b>.</p><ul class="list">${doc.log.map((entry, i) => `<li><p><span class="${entry.severity === "minor" ? "fine" : "flag"}">${names[entry.severity]}</span> ${esc(entry.problem)}</p><p class="change"><del>${cited(esc(entry.before))}</del></p><p>${cited(esc(entry.after))}</p><p class="tools">${entry.taken ? `<button type="button" data-undo="${i}">Dùng lại bản trước</button>` : `<span class="fine">Không dùng, vì bản sửa không qua được phần đối chiếu số.</span>`}</p></li>`).join("") || `<li class="fine">${Object.values(doc.done).some((entry) => entry.read) ? "Lượt soát không tìm thấy lỗi nghĩa nào." : "Chưa có đoạn nào được soát lần hai."}</li>`}</ul>`;
  }

  // -- The blind test ------------------------------------------------------------------

  function startTest() {
    const fit = doc.blocks.filter((block) => block.kind === "text" && doc.done[block.id] && doc.done[block.id].by === "claude" && block.text.length > 90 && block.text.length < 900);
    const step = Math.max(1, fit.length / 10);
    const picked = Array.from({ length: Math.min(10, fit.length) }, (_, i) => fit[Math.floor(i * step)]);
    doc.test = { stage: "paste", items: picked.map((block) => ({ id: block.id, ours: doc.done[block.id].text, theirs: "", first: Math.random() < 0.5, choice: "", wrong: [] })), order: [] };
  }

  function testing() {
    const test = doc.test;
    if (!test) return `<p class="lead"><b>Chưa có số liệu nào chứng minh trang này dịch hơn Google Dịch.</b> Phép thử này cho bạn câu trả lời trên chính bài của mình: 10 đoạn, hai bản dịch bị giấu tên và xáo thứ tự, bạn chấm bản nào đúng hơn.</p><p class="lead">Để khách quan, nên nhờ một đồng nghiệp chấm thay bạn.</p><div class="row"><button type="button" class="solid" data-test-start ${doc.blocks.filter((block) => block.kind === "text" && doc.done[block.id] && block.text.length > 90).length < 5 ? "disabled" : ""}>Bắt đầu phép thử</button><span class="fine">Cần ít nhất 5 đoạn đã dịch.</span></div>`;
    const pasted = test.items.filter((item) => item.theirs.trim().length > 20);
    if (test.stage === "paste") return `<p class="lead">Mở từng đoạn trong Google Dịch, chép kết quả rồi dán vào ô. Dán ít nhất 5 đoạn.</p><ul class="list test">${test.items.map((item, i) => {
      const text = blockOf(item.id).text.replace(/\^\[[^\]]*\]\^/g, "");
      const [from, to] = doc.direction.split("-");
      return `<li><p lang="${from}">${esc(text)}</p><p><a href="https://translate.google.com/?sl=${from}&tl=${to}&op=translate&text=${encodeURIComponent(text)}" target="_blank" rel="noopener noreferrer">Mở đoạn ${i + 1} trong Google Dịch</a></p><textarea id="paste-${i}" data-paste="${i}" aria-label="Bản của Google cho đoạn ${i + 1}">${esc(item.theirs)}</textarea></li>`;
    }).join("")}</ul><div class="row"><button type="button" class="solid" data-test-judge ${pasted.length < 5 ? "disabled" : ""}>Chấm ${pasted.length} đoạn</button></div>`;
    const left = test.order.filter((i) => !test.items[i].choice);
    if (left.length) {
      const i = left[0], item = test.items[i];
      const texts = item.first ? [item.ours, item.theirs] : [item.theirs, item.ours];
      return `<p class="lead">Đoạn ${test.order.length - left.length + 1}/${test.order.length}. Đánh dấu bản nào <b>sai nghĩa</b>, rồi chọn bản đúng hơn về y khoa.</p><p style="margin-top:14px" lang="${doc.direction.slice(0, 2)}">${cited(esc(blockOf(item.id).text))}</p>
        <div class="versus">${texts.map((text, side) => `<div><h3>Bản ${side ? "B" : "A"}</h3><p>${esc(text.replace(/\^\[[^\]]*\]\^/g, ""))}</p><p class="options"><label><input type="checkbox" id="wrong-${side}"> Sai nghĩa</label></p></div>`).join("")}</div>
        <div class="row"><button type="button" class="button" data-choose="0">Bản A đúng hơn</button><button type="button" class="button" data-choose="1">Bản B đúng hơn</button><button type="button" class="button" data-choose="2">Ngang nhau</button></div>`;
    }
    const judged = test.order.map((i) => test.items[i]), wins = judged.filter((item) => item.choice === "ours").length, losses = judged.filter((item) => item.choice === "theirs").length;
    const chance = E.signTest(wins, losses), wrong = (who) => judged.filter((item) => item.wrong.includes(who)).length;
    return `<div class="score"><div><strong>${wins}</strong>đoạn SANA đúng hơn</div><div><strong>${losses}</strong>đoạn Google đúng hơn</div><div><strong>${judged.length - wins - losses}</strong>đoạn ngang nhau</div></div>
      <p class="lead">Đoạn bị đánh dấu sai nghĩa: SANA ${wrong("ours")}/${judged.length}, Google ${wrong("theirs")}/${judged.length}. ${wins + losses && chance < 0.05 ? `<b>Chênh lệch này khó do ngẫu nhiên (p = ${chance.toFixed(3)}, kiểm định dấu).</b>` : `<b>Chênh lệch này chưa đủ để kết luận bên nào hơn</b> (p = ${chance.toFixed(2)}, kiểm định dấu). Hãy thử thêm bài khác hoặc thêm người chấm.`} Đây là kết quả của một người chấm trên một bài.</p>
      <div class="row"><button type="button" class="button" data-save-test>Lưu kết quả (CSV)</button><button type="button" class="button" data-test-start>Làm phép thử mới</button></div>`;
  }

  // Every outside value in the page below goes through esc().
  const recent = () => (shelf.length ? `<ul>${shelf.slice(0, 5).map((entry) => `<li><button type="button" data-open="${esc(entry.key)}" title="${esc(entry.title)}">${esc(entry.title)}</button></li>`).join("")}</ul>` : "");

  function draw() {
    const main = byId("main");
    byId("library").innerHTML = recent();
    main.dataset.mode = tab === "read" ? settings.mode : "both";
    main.innerHTML = page();
    drawProgress();
  }

  function page() {
    const left = wanted().filter((id) => !doc.done[id]), abstract = doc.sections.find((section) => /^abstract$/i.test(section.title) && section.ids.some((id) => !doc.done[id]));
    const count = E.batches(left.map(blockOf)).length, started = Object.keys(doc.done).length > 0;
    return `<div class="about"><h2 lang="${doc.direction.slice(0, 2)}">${esc(doc.title)}</h2>${doc.done.t ? `<p class="second" id="b-t" lang="${doc.direction.slice(3)}">${esc(doc.done.t.text)}</p>` : ""}<p>${about()}</p></div>
      ${doc.example ? "" : `<div class="options"><label>Độ kỹ <select id="tier"><option value="complex" ${settings.tier === "complex" ? "selected" : ""}>Chính xác nhất, chậm hơn</option><option value="default" ${settings.tier === "default" ? "selected" : ""}>Nhanh hơn</option></select></label><label><input type="checkbox" id="review" ${settings.review ? "checked" : ""}> Soát lỗi nghĩa lần hai</label><label>Hướng dịch <select id="direction" ${started ? "disabled" : ""}><option value="en-vi" ${doc.direction === "en-vi" ? "selected" : ""}>Anh sang Việt</option><option value="vi-en" ${doc.direction === "vi-en" ? "selected" : ""}>Việt sang Anh</option></select></label></div>`}
      <div class="bar">${running ? `<button type="button" class="button" data-stop>Dừng</button>` : left.length && !doc.example ? `${abstract ? `<button type="button" class="button" data-part="${abstract.id}">Dịch tóm tắt</button>` : ""}<button type="button" class="solid" data-all>${started ? "Dịch tiếp" : "Dịch toàn bài"} (${left.length} đoạn, ${count} lượt)</button>` : ""}
        ${started ? `<button type="button" class="button" data-export>Lưu tệp song ngữ</button>` : ""}
        <div class="seg end" id="mode" role="group" aria-label="Cách hiển thị">${[["both", "Song ngữ"], ["vi", "Tiếng Việt"], ["en", "English"]].map(([mode, label]) => `<button type="button" data-mode-set="${mode}" aria-pressed="${settings.mode === mode}">${label}</button>`).join("")}</div>
        <div class="progress" id="progress" role="status"></div></div>
      ${doc.example ? "" : `<div class="row"><div class="seg" id="tabs" role="group" aria-label="Phần xem">${tabs()}</div></div>`}
      ${{ read: reading, check: checking, terms: terming, log: logging, test: testing }[tab]()}
      <p class="warn"><b>Bản dịch máy, chưa thẩm định.</b> Dùng để đọc hiểu và học tập. Trước khi trích dẫn, giảng dạy hoặc dùng trong lâm sàng, hãy đối chiếu với bản gốc.</p>`;
  }

  // -- Saving --------------------------------------------------------------------------

  async function save(filename, data) {
    const downloads = await use("downloads");
    if (!downloads) {
      try {
        await navigator.clipboard.writeText(data);
        return say("Không lưu tệp được ở đây, nên nội dung đã được chép vào bộ nhớ tạm.");
      } catch {
        return say("Không lưu tệp được ở đây.", "", true);
      }
    }
    try {
      await downloads.save({ filename, data });
      say(`Đã lưu ${filename}.`);
    } catch (error) {
      if (!error || error.code !== "declined") say("Không lưu được tệp.", error && (error.message || error.code) || "", true);
    }
  }

  function exported() {
    const [from, to] = doc.direction.split("-");
    const cell = (block, text) => (block.kind === "table" ? `<table>${text.split("\n").map((row) => `<tr>${row.split("\t").map((value) => `<td>${cited(esc(value))}</td>`).join("")}</tr>`).join("")}</table>` : cited(esc(text)));
    const rows = doc.blocks.filter((block) => doc.done[block.id]).map((block) => `<tr class="${block.kind}"><td lang="${from}">${cell(block, block.text)}</td><td lang="${to}">${cell(block, doc.done[block.id].text)}</td></tr>`).join("\n");
    const checked = Object.values(doc.done).filter((entry) => entry.ok).length;
    return `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>${esc(doc.title)}</title><style>
body{font:15px/1.6 "Be Vietnam Pro","Segoe UI",Arial,sans-serif;max-width:1100px;margin:24px auto;padding:0 20px;color:#111}
h1{font-size:23px;line-height:1.35}p{color:#444}body>table{width:100%;border-collapse:collapse;table-layout:fixed}
body>table>tbody>tr>td{width:50%;padding:9px 14px 9px 0;border-bottom:1px solid #ccc;vertical-align:top}
.heading td,.label td{font-weight:700}td table{font-size:12px;border-collapse:collapse}td table td{padding:2px 6px 2px 0;border-bottom:1px solid #ddd}
tr{break-inside:avoid}</style></head><body>
<h1>${esc(doc.title)}</h1>
<p>${about()}</p>
<p><b>Bản dịch máy (Claude), ngày ${new Date().toLocaleDateString("vi-VN")}. Người đọc đã duyệt ${checked}/${Object.keys(doc.done).length} đoạn.</b> Không dùng cho quyết định lâm sàng. Việc chia sẻ bản dịch phụ thuộc vào giấy phép của bài gốc.</p>
<table><tbody>
${rows}
</tbody></table></body></html>`;
  }

  const safeName = (text) => text.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 60) || "ban-dich";
  const csv = (rows) => `\ufeff${rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, "\"\"").replace(/^([=+@-])/, "'$1")}"`).join(",")).join("\r\n")}`;

  // -- What the reader does ---------------------------------------------------------------

  byId("open-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!running) open(byId("source").value);
  });
  byId("source").addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.currentTarget.value.includes("\n")) {
      event.preventDefault();
      byId("open-form").requestSubmit();
    }
  });
  byId("source").addEventListener("input", (event) => {
    event.currentTarget.style.height = "auto";
    event.currentTarget.style.height = `${Math.min(220, event.currentTarget.scrollHeight + 2)}px`;
  });
  byId("pdf").addEventListener("change", async (event) => {
    const [file] = event.currentTarget.files;
    event.currentTarget.value = "";
    if (file && !running) await openPdf(file).catch((error) => say("Không đọc được tệp PDF này.", error && error.message, true));
  });
  for (const name of ["dragover", "drop"]) document.addEventListener(name, (event) => {
    event.preventDefault();
    const file = name === "drop" && [...event.dataTransfer.files].find((entry) => /\.pdf$/i.test(entry.name));
    if (file && !running) openPdf(file).catch((error) => say("Không đọc được tệp PDF này.", error && error.message, true));
  });

  document.addEventListener("click", (event) => {
    const at = (name) => { const node = event.target.closest(`[data-${name}]`); return node && node.getAttribute(`data-${name}`); };
    if (at("open") !== null) {
      const kept = !running && store.get(at("open"), null);
      if (kept) { show(kept); say(""); }
    } else if (at("part")) translate(doc.sections.find((section) => section.id === at("part")).ids.filter((id) => !doc.done[id] && !UNTRANSLATED.has(blockOf(id).kind)));
    else if (at("all") !== null) translate(wanted().filter((id) => !doc.done[id]));
    else if (at("stop") !== null) { if (running) running.abort(); }
    else if (at("mode-set")) { settings.mode = at("mode-set"); store.set("settings", settings); tab = "read"; draw(); }
    else if (at("tab")) { tab = at("tab"); editing = ""; draw(); }
    else if (at("edit")) { const old = editing; editing = at("edit"); if (old) { const last = old; editing = ""; drawPair(last); editing = at("edit"); } byId(`b-${editing}`).outerHTML = pair(blockOf(editing)); byId("edit-text").focus(); }
    else if (at("cancel") !== null) { const id = editing; editing = ""; drawPair(id); }
    else if (at("save")) {
      const id = at("save"), text = byId("edit-text").value.trim();
      editing = "";
      if (text) { put(id, text, "you"); doc.done[id].ok = true; }
      drawPair(id);
      keep();
    } else if (at("ok")) { doc.done[at("ok")].ok = true; if (tab === "check") draw(); else drawPair(at("ok")); keep(); }
    else if (at("undo") !== null) { const entry = doc.log[Number(at("undo"))]; put(entry.id, entry.before); entry.taken = false; keep(); draw(); }
    else if (at("export") !== null) save(`${safeName(doc.title)}-song-ngu.html`, exported());
    else if (at("save-terms") !== null) save("thuat-ngu-cua-toi.csv", csv([["en", "vi"], ...own.map((term) => [term.en, term.vi])]));
    else if (at("test-start") !== null) { startTest(); keep(); draw(); }
    else if (at("test-judge") !== null) {
      doc.test.stage = "judge";
      doc.test.order = doc.test.items.map((item, i) => (item.theirs.trim().length > 20 ? i : -1)).filter((i) => i >= 0).map((i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
      keep();
      draw();
    } else if (at("choose")) {
      const item = doc.test.items[doc.test.order.find((i) => !doc.test.items[i].choice)], sides = item.first ? ["ours", "theirs"] : ["theirs", "ours"];
      item.wrong = sides.filter((_, side) => byId(`wrong-${side}`).checked);
      item.choice = sides[Number(at("choose"))] || "equal";
      keep();
      draw();
    } else if (at("save-test") !== null) save(`so-sanh-${safeName(doc.title)}.csv`, csv([["source", "sana", "google", "better", "wrong_meaning"], ...doc.test.order.map((i) => doc.test.items[i]).map((item) => [blockOf(item.id).text, item.ours, item.theirs, { ours: "SANA", theirs: "Google", equal: "equal" }[item.choice], item.wrong.map((who) => ({ ours: "SANA", theirs: "Google" })[who]).join(" ")])]));
  });

  document.addEventListener("change", async (event) => {
    const { id, value, checked, dataset, files } = event.target;
    if (id === "tier") settings.tier = value;
    else if (id === "review") settings.review = checked;
    else if (id === "direction") { doc.direction = value; doc.terms = null; draw(); }
    else if (dataset.term) {
      if (!value.trim()) return;
      own = E.mergeTerms(own, [{ en: dataset.term, vi: value, from: "own" }]);
      store.set("terms", own);
      for (const block of doc.blocks) if (doc.done[block.id]) put(block.id, doc.done[block.id].text, doc.done[block.id].by);
      keep();
      say("Đã ghi nhận thuật ngữ. Các đoạn chưa theo thuật ngữ này nằm ở mục Cần xem lại.");
      drawTabs();
    } else if (id === "term-file" && files.length) {
      const terms = E.readTermFile(await files[0].text());
      if (!terms.length) return say("Không đọc được thuật ngữ nào. Mỗi dòng cần: tiếng Anh, tiếng Việt.", "", true);
      own = E.mergeTerms(own, terms);
      const kept = store.set("terms", own);
      say(`Đã nạp ${terms.length} thuật ngữ.`, kept ? "" : "Danh mục quá lớn để lưu lại, nên chỉ dùng được đến khi đóng trang.", !kept);
      draw();
    }
    store.set("settings", settings);
  });
  document.addEventListener("input", (event) => {
    const { paste } = event.target.dataset;
    if (paste === undefined) return;
    doc.test.items[Number(paste)].theirs = event.target.value;
    keep();
    const ready = doc.test.items.filter((item) => item.theirs.trim().length > 20).length, button = document.querySelector("[data-test-judge]");
    button.disabled = ready < 5;
    button.textContent = `Chấm ${ready} đoạn`;
  });

  // -- Start: the last article, the one named in the address, or a worked example ----------------

  const example = () => {
    const blocks = [{ id: "p1", kind: "text", text: "Fetal magnetic resonance imaging (MRI) is an important adjunct modality for the evaluation of fetal abnormalities." }, { id: "p2", kind: "text", text: "Recently, low-field MRI systems at 0.55 Tesla have become available which can produce images on par with 1.5 Tesla systems but with lower power deposition, acoustic noise, and artifact." }, { id: "p3", kind: "text", text: "In this article, we describe a technical innovation using low-field MRI to perform diagnostic quality fetal MRI." }];
    const made = { ...makeDoc({ key: "example", title: "Low-field 0.55 T MRI evaluation of the fetus", blocks, direction: "en-vi" }), example: true };
    const texts = ["Cộng hưởng từ (magnetic resonance imaging, MRI) thai là kỹ thuật hình ảnh bổ trợ quan trọng trong đánh giá các bất thường của thai nhi.", "Gần đây đã có các hệ thống MRI từ trường thấp 0.55 Tesla, cho hình ảnh tương đương hệ thống 1.5 Tesla nhưng với mức lắng đọng năng lượng, tiếng ồn và nhiễu ảnh thấp hơn.", "Trong bài báo này, chúng tôi mô tả một cải tiến kỹ thuật dùng MRI từ trường thấp để chụp MRI thai đạt chất lượng chẩn đoán."];
    blocks.forEach((block, i) => { made.done[block.id] = { text: texts[i], by: "claude", flags: [], ok: false }; });
    return made;
  };

  function start(state) {
    const named = decodeURIComponent(window.location.hash.slice(1));
    const last = (state && state.key && store.get(state.key, null)) || (/^PM(C|ID)\d+$/.test(named) && store.get(named, null)) || (!named && shelf[0] && store.get(shelf[0].key, null));
    doc = last || example();
    draw();
    if (state && state.source) byId("source").value = state.source;
    if (!last && /^PM(C|ID)\d+$/.test(named)) {
      byId("source").value = named.replace(/^PMID/, "PMID ");
      open(named.replace(/^PMID/, "PMID:"));
    }
  }
  window.addEventListener("hashchange", () => {
    const named = window.location.hash.slice(1);
    if (!running && /^PM(C|ID)\d+$/.test(named) && (!doc || doc.key !== named)) open(named.replace(/^PMID/, "PMID:"));
  });

  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ key: doc && !doc.example ? doc.key : "", source: byId("source").value }));
  if (hot && hot.ready) hot.ready(start);
  else start((hot && hot.data) || {});
}
