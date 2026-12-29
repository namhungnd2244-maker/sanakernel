// Report templates: a full report for each exam in which a condition replaces the lines it changes.
// Blanks and choices are filled in inside the report itself; the copy is plain text for the PACS.
window.SANA_REPORT_PAGE = (ui) => {
  "use strict";

  const { bi, esc, fold, heading, rule, notice, ask, isLocal, connected, safeLink, gallery, relations } = ui;

  const byId = (id) => document.getElementById(id);
  const sizes = window.SANA_NORMALS_PANEL({ bi, esc, safeLink, usedBy: (measure) => relations().measure(measure) });
  // The files in reports/ come after report-data.js: an exam or condition there replaces the one with the same id.
  const DATA = (window.SANA_REPORT_PARTS || []).reduce((all, part) => {
    const merged = { ...all, exams: [...all.exams], conditions: [...all.conditions], refs: { ...all.refs, ...(part.refs || {}) }, labels: { ...(all.labels || {}), ...(part.labels || {}) } };
    for (const name of ["exams", "conditions"]) for (const item of part[name] || []) {
      const place = merged[name].findIndex((one) => one.id === item.id);
      if (place < 0) merged[name].push(item); else merged[name][place] = item;
    }
    return merged;
  }, window.SANA_REPORTS);
  const exams = Object.fromEntries(DATA.exams.map((exam) => [exam.id, exam]));
  const state = { words: "", mod: "", region: "", chosen: "", only: false, side: "vi", plain: false, values: { side: "right" }, picks: {}, free: null, recheck: false };
  let mine = { own: [], pins: {} }, similar = null, asked = 0, sheet = null, compare = null, own = "", left = null;

  const modalities = { us: ["Ultrasound", "Siêu âm"], echo: ["Echocardiography", "Siêu âm tim"], xr: ["Radiography", "X-quang"], fl: ["Fluoroscopy", "Soi, chụp cản quang"], ct: ["CT", "CLVT"], mr: ["MRI", "CHT"], ir: ["Intervention", "Can thiệp"] };
  const regions = { gi: ["Bowel", "Ống tiêu hóa"], liver: ["Liver, bile ducts, pancreas", "Gan mật tụy"], urinary: ["Kidneys and bladder", "Tiết niệu"], genital: ["Genital organs", "Sinh dục"], chest: ["Chest", "Ngực"], airway: ["Airway", "Đường thở"], heart: ["Heart", "Tim mạch"], neuro: ["Brain and spine", "Thần kinh"], head: ["Sinuses and ear", "Xoang, tai"], neck: ["Neck", "Vùng cổ"], msk: ["Bones, joints, soft tissue", "Xương khớp, phần mềm"], trauma: ["Trauma", "Chấn thương"], tumour: ["Tumours", "U bướu"], blood: ["Blood disorders", "Huyết học"], intervention: ["Interventional radiology", "Điện quang can thiệp"], normal: ["Normal reports", "Phiếu bình thường"] };
  const urgency = { 3: ["Emergency: tell the treating doctor at once", "Cấp cứu: báo ngay bác sĩ điều trị"], 2: ["Needs attention soon", "Cần xử trí sớm"], 1: ["Can be planned", "Có thể theo hẹn"] };
  const noteNames = { ctx: ["Clinical setting", "Bối cảnh lâm sàng"], epi: ["How frequent", "Dịch tễ"], cut: ["Measurements", "Ngưỡng đo"], ddx: ["Also think of", "Chẩn đoán phân biệt"], trap: ["Pitfalls", "Bẫy thường gặp"], next: ["After the conclusion", "Hướng xử trí sau kết luận"] };
  const figureKinds = { us: "ultrasound_image", echo: "ultrasound_image", xr: "radiograph", fl: "fluoroscopy_image", ct: "ct_image", mr: "mri_image" };
  const sides = { right: ["right", "phải"], left: ["left", "trái"] };
  const labels = { size: ["Size, mm", "Kích thước, mm"], d: ["Diameter, mm", "Đường kính, mm"], thick: ["Thickness, mm", "Bề dày, mm"], len: ["Length, mm", "Chiều dài, mm"], depth: ["Depth, mm", "Bề dày dịch, mm"], vol: ["Volume, ml", "Thể tích, ml"], level: ["Level or place", "Vị trí"], ap: ["Renal pelvis, mm", "Bể thận trước sau, mm"], a: ["Alpha angle", "Góc alpha"], b: ["Beta angle", "Góc beta"], ri: ["Resistive index", "Chỉ số kháng"], seg: ["Liver segment", "Phân thùy gan"], time: ["Time", "Thời gian"], ef: ["Ejection fraction, %", "Phân suất tống máu, %"], pg: ["Peak gradient, mmHg", "Chênh áp tối đa, mmHg"] };

  // -- The templates as one list ------------------------------------------------------------

  const normals = DATA.exams.map((exam) => ({ id: `normal-${exam.id}`, region: "normal", urgent: 0, name: exam.name, also: "bình thường normal", fig: "", notes: [], see: [], variants: [{ id: "normal", exam: exam.id, name: ["Normal", "Bình thường"], set: {}, end: exam.end }] }));
  const conditions = [...DATA.conditions, ...normals];
  conditions.forEach((condition) => { condition.text = fold([condition.name.join(" "), condition.also, condition.fig, ...condition.variants.flatMap((variant) => [...variant.name, exams[variant.exam].name[1]])].join(" ")); });

  const find = (chosen) => {
    const [id, part] = chosen.split("/");
    const condition = conditions.find((one) => one.id === id);
    return condition && { condition, variant: condition.variants.find((one) => one.id === part) || condition.variants[0] };
  };

  function matching() {
    const words = fold(state.words).split(/\s+/).filter(Boolean);
    return conditions.filter((condition) => (!state.region || condition.region === state.region) && (!state.mod || condition.variants.some((variant) => exams[variant.exam].mod === state.mod)) && words.every((word) => condition.text.includes(word)));
  }

  // -- Reading a template: {name} is a blank, {a|b} a choice ------------------------------------

  function parse(text) {
    let place = 0;
    const sequence = (inside) => {
      const nodes = [];
      let words = "";
      const flush = () => { if (words) nodes.push(words); words = ""; };
      while (place < text.length) {
        const sign = text[place];
        if (inside && (sign === "|" || sign === "}")) break;
        place += 1;
        if (sign !== "{") { words += sign; continue; }
        flush();
        const options = [];
        do { options.push(sequence(true)); } while (text[place++] === "|");
        nodes.push(options.length > 1 ? { options } : { field: options[0][0] });
      }
      flush();
      return nodes;
    };
    return sequence(false);
  }

  // The same choice has one key in both languages. Word order may differ, so choices are matched by
  // their number of options, in order. A choice of the conclusion follows the same one above it.
  function link(vietnamese, english, count) {
    const choices = (nodes) => nodes.filter((node) => node.options);
    const left = choices(english);
    choices(vietnamese).forEach((node) => {
      const twin = left.splice(left.findIndex((other) => other.options.length === node.options.length), 1)[0];
      const name = JSON.stringify(node.options);
      count[name] = (count[name] || 0) + 1;
      node.key = twin.key = `${name}#${count[name]}`;
      node.options.forEach((option, i) => link(option, twin.options[i], count));
    });
  }

  function compile({ variant }) {
    const exam = exams[variant.exam];
    const both = (pair, count) => { const nodes = pair.map(parse); link(nodes[1], nodes[0], count); return nodes; };
    const above = {}, below = {};
    return {
      name: exam.name, lines: exam.lines.filter(([key]) => !(variant.drop || []).includes(key)).map(([key, pair]) => ({ changed: Boolean(variant.set[key]), nodes: both(variant.set[key] || pair, above) })),
      end: variant.end.map((pair) => both(pair, below))
    };
  }

  // Most conclusions do not follow a changed finding by themselves, so the reader is asked to look again.
  const keys = (nodes) => nodes.flatMap((node) => (node.options ? [node.key, ...node.options.flatMap(keys)] : []));
  const leavesConclusion = (key) => sheet.lines.some((line) => keys(line.nodes[at()]).includes(key)) && !sheet.end.some((nodes) => keys(nodes[at()]).includes(key));

  const at = () => (state.side === "vi" ? 1 : 0);
  const pick = (node) => node.options[Math.min(state.picks[node.key] || 0, node.options.length - 1)];
  const blank = (name) => (name === "side" ? sides[state.values.side][at()] : name === "opp" ? sides[state.values.side === "right" ? "left" : "right"][at()] : (state.values[name] || "").trim() || "…");
  const plainText = (nodes) => nodes.map((node) => (typeof node === "string" ? node : node.field ? blank(node.field) : plainText(pick(node)))).join("");
  const tidy = (text) => {
    const clean = text.replace(/\s+/g, " ").replace(/ ([.,;:])/g, "$1").trim();
    return clean.replace(/(^|[.!?] )(\p{Ll})/gu, (all, before, letter) => before + letter.toUpperCase());
  };

  function parts() {
    const lines = sheet.lines.filter((line) => !state.only || line.changed || !sheet.lines.some((one) => one.changed));
    const end = sheet.end.map((nodes) => tidy(plainText(nodes[at()]))).filter(Boolean);
    return { title: sheet.name[at()], findings: lines.map((line) => `- ${tidy(plainText(line.nodes[at()]))}`), end: end.length > 1 ? end.map((text, i) => `${i + 1}. ${text}`) : end };
  }

  const headings = () => (at() ? ["MÔ TẢ", "KẾT LUẬN"] : ["FINDINGS", "CONCLUSION"]);

  function reportText() {
    if (state.free !== null) return state.free;
    const { title, findings, end } = parts(), [first, second] = headings();
    return [title, `${first}:`, ...findings, "", `${second}:`, ...end].join("\n");
  }

  // -- The report as it is filled in ----------------------------------------------------------------

  const optionLabel = (nodes) => nodes.map((node) => (typeof node === "string" ? node : node.field ? (["side", "opp"].includes(node.field) ? blank(node.field) : "…") : "…")).join("").trim() || (at() ? "(không ghi)" : "(leave out)");

  function inline(nodes) {
    return nodes.map((node) => {
      if (typeof node === "string") return esc(node);
      if (node.field === "opp") return esc(blank("opp"));
      if (node.field === "side") return `<select data-side aria-label="${at() ? "Bên" : "Side"}">${Object.entries(sides).map(([code, name]) => `<option value="${code}"${state.values.side === code ? " selected" : ""}>${esc(name[at()])}</option>`).join("")}</select>`;
      if (node.field) {
        const label = ({ ...labels, ...DATA.labels }[node.field.replace(/\d+$/, "")] || ["Value", "Giá trị"])[at()], value = state.values[node.field] || "";
        return `<input type="text" data-blank="${esc(node.field)}" value="${esc(value)}" size="${Math.max(3, value.length + 1)}" maxlength="60" placeholder="…" autocomplete="off" title="${esc(label)}" aria-label="${esc(label)}">`;
      }
      const place = Math.min(state.picks[node.key] || 0, node.options.length - 1), chosen = node.options[place];
      const inner = chosen.filter((part) => typeof part !== "string" && !["side", "opp"].includes(part.field));
      return `<select data-pick="${esc(node.key)}"${optionLabel(chosen) === "…" ? ' class="empty"' : ""} aria-label="${at() ? "Lựa chọn" : "Choice"}">${node.options.map((option, i) => `<option value="${i}"${i === place ? " selected" : ""}>${esc(optionLabel(option))}</option>`).join("")}</select>${inner.length ? `<span class="inner">${inline(inner)}</span>` : ""}`;
    }).join("");
  }

  function frame() {
    const [first, second] = headings();
    if (state.free !== null) return `<textarea id="report-free" rows="18" spellcheck="false" aria-label="${at() ? "Nội dung phiếu" : "Report text"}">${esc(state.free)}</textarea>`;
    const lines = sheet.lines.filter((line) => !state.only || line.changed || !sheet.lines.some((one) => one.changed));
    return `<div class="sheet" lang="${state.side}"><h2 class="sheet-title">${esc(sheet.name[at()])}</h2><h3>${first}</h3><ul>${lines.map((line) => `<li${line.changed ? ' class="changed"' : ""}>${inline(line.nodes[at()])}</li>`).join("")}</ul>
      <h3>${second}</h3>${state.recheck ? `<div class="recheck" role="status">${bi(["You changed a finding. *Does this conclusion still fit?*", "Bạn vừa đổi Mô tả. *Kết luận này còn phù hợp không?*"], "p", "stack")}<button type="button" class="button" data-rechecked>${bi(["I have checked it", "Tôi đã kiểm tra"], "span", "inline")}</button></div>` : ""}<div class="sheet-end">${sheet.end.map((nodes) => `<p>${inline(nodes[at()])}</p>`).join("")}</div></div>`;
  }

  function tools() {
    const chip = (kind, value, on, pair) => `<button type="button" data-${kind}="${value}" aria-pressed="${on}">${bi(pair, "span", "inline")}</button>`;
    return `<div class="sheet-tools"><span class="segments">${chip("report-side", "vi", state.side === "vi", ["Vietnamese", "Tiếng Việt"])}${chip("report-side", "en", state.side === "en", ["English", "Tiếng Anh"])}</span>
      ${sheet.lines.some((line) => line.changed) ? `<span class="segments">${chip("report-only", "", !state.only, ["Whole report", "Cả phiếu"])}${chip("report-only", "1", state.only, ["Abnormal lines only", "Chỉ phần bất thường"])}</span>` : ""}
      <label class="tick"><input type="checkbox" id="report-plain"${state.plain ? " checked" : ""}>${bi(["Copy without accents, for an old PACS", "Chép không dấu, cho PACS cũ"], "span", "inline")}</label></div>`;
  }

  function buttons() {
    const own = [...conditions].find((one) => one.id === state.chosen.split("/")[0]);
    return `<div class="actions report-actions"><span><button type="button" class="button primary" data-copy-report="all">${bi(["Copy the report", "Chép cả phiếu"], "span", "inline")}</button><button type="button" class="button" data-copy-report="findings">${bi(["Copy the findings", "Chép Mô tả"], "span", "inline")}</button><button type="button" class="button" data-copy-report="end">${bi(["Copy the conclusion", "Chép Kết luận"], "span", "inline")}</button></span></div>
      <p class="links">${state.free === null ? `<button type="button" data-free>${bi(["Edit freely", "Sửa tự do"], "span", "inline")}</button><button type="button" data-reset>${bi(["Clear my entries", "Xóa phần đã nhập"], "span", "inline")}</button>` : `<button type="button" data-guided>${bi(["Back to the template", "Về lại mẫu"], "span", "inline")}</button>`}${isLocal() && own ? `<button type="button" data-keep>${bi(["Save as my template", "Lưu thành mẫu của tôi"], "span", "inline")}</button>` : ""}</p>
      <div id="report-status" role="status"></div>`;
  }

  const COMMON = new Set(["children", "child", "paediatric", "pediatric", "ultrasound", "radiograph", "infant", "neonatal", "newborn", "imaging", "acute", "tinh", "viem", "benh", "sinh", "bam", "than", "thuong"]);

  // -- What stands beside the report --------------------------------------------------------------------

  // Other templates worth opening from here, beside the look-alikes of the map: those of the same region that
  // share the most words.
  function related(condition) {
    const linked = new Set(relations().looks(condition.id));
    const words = (one) => new Set(fold(`${one.name.join(" ")} ${one.also} ${one.fig}`).split(/[^a-z0-9]+/).filter((word) => word.length > 3 && !COMMON.has(word)));
    const mine = words(condition), told = fold(condition.notes.filter((note) => note.kind === "ddx").map((note) => note.text.join(" ")).join(" "));
    return conditions.filter((one) => one !== condition && one.region !== "normal" && !linked.has(one.id)).map((one) => {
      const shared = [...words(one)].filter((word) => mine.has(word)).length;
      return { one, score: (one.name.some((name) => told.includes(fold(name))) ? 10 : 0) + shared * 2 + (one.region === condition.region ? 1 : 0) };
    }).filter(({ score }) => score > 2).sort((a, b) => b.score - a.score).slice(0, 4).map(({ one }) => one);
  }

  // Radiopaedia does not let programs copy its pages, so its cases are only linked and open in the reader's browser.
  function topics(condition) {
    const near = related(condition), query = encodeURIComponent(condition.name[0].split(/[:,(]/)[0].trim());
    return `<section class="topics" aria-label="${document.documentElement.lang === "en" ? "Extended topics" : "Chủ đề mở rộng"}">${bi(["Extended topics", "Chủ đề mở rộng"], "h2", "stack")}${relations().template(condition.id)}
      ${near.length ? `<div>${bi(["Templates on a near subject", "Mẫu cùng chủ đề"], "h3", "stack")}<ul>${near.map((one) => `<li><button type="button" class="plain" data-report="${esc(`${one.id}/${one.variants[0].id}`)}">${bi(one.name, "span", "inline")}</button></li>`).join("")}</ul></div>` : ""}
      <div>${bi(["On other sites", "Trên trang khác"], "h3", "stack")}<ul><li>${safeLink(`https://radiopaedia.org/search?scope=cases&q=${query}`, bi(["Radiopaedia: cases", "Radiopaedia: ca bệnh"], "span", "inline"))}</li><li>${safeLink(`https://radiopaedia.org/search?scope=articles&q=${query}`, bi(["Radiopaedia: articles", "Radiopaedia: bài viết"], "span", "inline"))}</li><li>${safeLink(`https://pubmed.ncbi.nlm.nih.gov/?term=${query}%20imaging%20child&filter=simsearch2.ffrft`, bi(["PubMed: free full text", "PubMed: toàn văn miễn phí"], "span", "inline"))}</li></ul></div></section>`;
  }

  // A textbook stands in where PubMed has no quotation. The page number lets the reader look it up.
  function fromBook(condition, note) {
    const { books, entries } = window.SANA_REPORT_BOOKS, found = entries.find((one) => one.condition === condition.id && one.note === note.text[0]);
    if (!found) return "";
    const book = books[found.book], page = found.page ? `p. ${found.page}` : `PDF p. ${found.pdf}`;
    return `<details class="proof"><summary>${bi(["Evidence: textbook", "Bằng chứng: sách"], "span", "inline")}</summary><blockquote lang="en">${esc(found.quote)}</blockquote><p class="quiet" lang="en">${esc([book.editors, book.title, book.edition && `${book.edition} ed.`, book.year, page].filter(Boolean).join(". ").replace(/\.\./g, "."))}</p></details>`;
  }

  function context(condition) {
    if (!condition.notes.length) return "";
    const source = (ref) => { const one = DATA.refs[ref]; return `<p class="quiet" lang="en">${esc(one.authors)} ${esc(one.title)} ${esc(one.journal)} ${esc(one.year)}. ${safeLink(`https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(ref)}/`, "PubMed")}</p>`; };
    return `<section class="context" aria-label="${document.documentElement.lang === "en" ? "Background" : "Thông tin bệnh lý"}">${bi(["About this condition", "Thông tin bệnh lý"], "h2", "stack")}<p class="urgent u${condition.urgent}">${bi(urgency[condition.urgent], "span", "inline")}</p>
      ${["ctx", "epi", "cut", "ddx", "trap", "next"].flatMap((kind) => condition.notes.filter((note) => note.kind === kind)).map((note) => `<div class="note-${note.kind}">${bi(noteNames[note.kind], "h3", "stack")}${bi(note.text, "p", "stack")}${note.quote ? `<details class="proof"><summary>${bi(["Evidence", "Bằng chứng"], "span", "inline")}</summary><blockquote lang="en">${esc(note.quote)}</blockquote>${source(note.ref)}</details>` : fromBook(condition, note)}</div>`).join("")}
      ${condition.see.length ? `<div>${bi(["Read more", "Đọc thêm"], "h3", "stack")}${condition.see.map(source).join("")}</div>` : ""}
      ${bi(["Parts without *Evidence* are general knowledge written by AI. Check them before you rely on them.", "Phần không có mục *Bằng chứng* là kiến thức chung do AI soạn. Hãy kiểm tra trước khi áp dụng."], "p", "quiet stack")}</section>`;
  }

  const pinned = () => mine.pins[state.chosen.split("/")[0]] || [];
  const pictures = () => { const fixed = pinned(); return [...fixed, ...((similar && similar.figures) || []).filter((figure) => !fixed.some((one) => one.image === figure.image))]; };

  function figureStrip(condition) {
    if (!condition.fig) return "";
    const fixed = pinned(), all = pictures();
    const body = !isLocal() ? bi(["Figures appear when SANA Kernel runs on your computer.", "Hình hiện khi SANA Kernel chạy trên máy của bạn."], "p", "columns quiet") : !similar ? bi(["Looking for figures.", "Đang tìm hình."], "p", "columns quiet")
      : all.length ? `<ul class="strip">${all.map((figure, index) => { const held = fixed.includes(figure); return `<li><button type="button" class="shot" data-report-figure="${index}" aria-label="${esc(`${figure.label}. ${figure.article.title}`)}"><img src="${esc(figure.image)}" alt="" loading="lazy" decoding="async"></button><span lang="en">${esc(figure.caption.slice(0, 90))}</span><span class="links"><button type="button" data-${held ? "unpin" : "pin"}="${index}">${bi(held ? ["Unpin", "Bỏ ghim"] : ["Pin", "Ghim"], "span", "inline")}</button><button type="button" data-compare="${index}">${bi(["Compare", "So sánh"], "span", "inline")}</button></span></li>`; }).join("")}</ul>`
        : bi(["No figure yet. More appear as the channels are read.", "Chưa có hình. Sẽ có thêm khi đọc xong các kênh."], "p", "columns quiet");
    return `<section class="pictures">${bi(["Compare with published figures", "So sánh với hình đã công bố"], "h2", "stack")}${bi(["Found by the *words* of their captions, so check that each one fits. Pinned figures stay with this template.", "Tìm theo *từ ngữ* trong chú thích, nên hãy kiểm tra từng hình có phù hợp không. Hình đã ghim luôn đi cùng mẫu này."], "p", "columns quiet")}${body}<div id="compare-box">${comparison()}</div></section>`;
  }

  // The reader's own image is shown from the computer's memory. It is not sent and not kept.
  function comparison() {
    if (!compare) return "";
    const { figure, mine: picture } = compare;
    return `<div class="compare"><figure><div class="film">${picture ? `<img src="${esc(picture)}" alt="${at() ? "Hình của ca đang đọc" : "Image of the case being read"}">` : `<label class="button choose">${bi(["Choose an image of your case", "Chọn hình ca của bạn"], "span", "inline")}<input type="file" id="case-image" accept="image/*"></label>`}</div><figcaption>${bi(["Your case. The image stays on this computer and is not saved.", "Ca của bạn. Hình chỉ hiện trên máy này và không được lưu."], "span", "stack")}</figcaption></figure>
      <figure><div class="film"><img src="${esc(figure.image)}" alt="${esc(figure.label)}"></div><figcaption lang="en">${esc(figure.caption.slice(0, 400))} <span class="quiet">${esc([figure.article.by, figure.article.in, figure.article.year].filter(Boolean).join(", "))}. ${esc(figure.licence[0])}</span></figcaption></figure></div>
      <p class="links"><button type="button" data-end-compare>${bi(["Close the comparison", "Đóng so sánh"], "span", "inline")}</button></p>`;
  }

  function template() {
    const found = find(state.chosen), { condition, variant } = found, exam = exams[variant.exam];
    const groups = [...new Set(condition.variants.map((one) => one.exam))];
    return `<button class="back" type="button" data-all-reports>${bi(["All templates", "Mọi mẫu"], "span", "inline")}</button>
      <p class="num-line">${bi(modalities[exam.mod], "span", "inline")} · ${bi(regions[condition.region], "span", "inline")}</p><h1 class="doc-title">${bi(condition.name, "span", "stack")}</h1>
      ${condition.variants.length > 1 ? `<div class="variants">${groups.map((id) => `<div role="group" aria-label="${esc(exams[id].name[1])}">${groups.length > 1 ? bi(modalities[exams[id].mod], "b", "inline") : ""}${condition.variants.filter((one) => one.exam === id).map((one) => `<button type="button" data-report="${esc(`${condition.id}/${one.id}`)}" aria-pressed="${one === variant}">${bi(one.name, "span", "inline")}</button>`).join("")}</div>`).join("")}</div>` : ""}
      <div class="report"><div class="report-main"><div id="report-tools">${tools()}</div>${sizes.panel(exam.id, relations().normals(condition.id))}<div id="report-frame">${frame()}</div><div id="report-buttons">${buttons()}</div></div><div class="aside">${context(condition)}${DATA.conditions.includes(condition) ? topics(condition) : ""}</div></div>
      <div id="report-figures">${figureStrip(condition)}</div>
      ${rule(["A draft for a doctor to complete", "Bản nháp để bác sĩ hoàn thiện"], ["Written with AI and *not reviewed* by a doctor. Every line, normal ones included, must match what *you* saw. The signature under the report is yours.", "Soạn với AI và *chưa có bác sĩ thẩm định*. Mọi dòng, kể cả dòng bình thường, phải đúng với điều *bạn* đã thấy. Người ký phiếu chịu trách nhiệm về nội dung."])}`;
  }

  // -- The list --------------------------------------------------------------------------------------------

  function results() {
    const found = matching(), total = found.reduce((sum, one) => sum + one.variants.length, 0);
    const groups = Object.keys(regions).map((region) => [region, found.filter((one) => one.region === region)]).filter(([, list]) => list.length);
    return `<div class="found"><p>${bi([`*${total}* templates`, `*${total}* mẫu`], "span", "inline")}</p></div>${groups.map(([region, list]) => `<section class="branch">${bi(regions[region], "h2", "stack")}<ul class="report-list">${list.map((condition) => `<li><div>${bi(condition.name, "h3", "stack")}${condition.urgent === 3 ? `<span class="urgent u3">${bi(["Emergency", "Cấp cứu"], "span", "inline")}</span>` : ""}</div><div>${condition.variants.filter((variant) => !state.mod || exams[variant.exam].mod === state.mod).map((variant) => `<button type="button" data-report="${esc(`${condition.id}/${variant.id}`)}"><small>${esc(modalities[exams[variant.exam].mod][document.documentElement.lang === "en" ? 0 : 1])}</small>${bi(variant.name, "span", "inline")}</button>`).join("")}</div></li>`).join("")}</ul></section>`).join("") || bi(["No template matches. Try fewer words.", "Không có mẫu phù hợp. Hãy dùng ít từ hơn."], "p", "columns none")}`;
  }

  function filters() {
    const chip = (kind, code, pair) => `<button type="button" data-facet-${kind}="${code}" aria-pressed="${state[kind] === code}">${bi(pair, "span", "inline")}</button>`;
    return `<div class="facets"><div class="facet" role="group">${bi(["Technique", "Kỹ thuật"], "b", "stack")}<div>${Object.entries(modalities).map(([code, pair]) => chip("mod", code, pair)).join("")}</div></div>
      <div class="facet" role="group">${bi(["Body region", "Vùng cơ thể"], "b", "stack")}<div>${Object.entries(regions).map(([code, pair]) => chip("region", code, pair)).join("")}</div></div></div>`;
  }

  function ownList() {
    if (!mine.own.length) return "";
    return `<section class="branch">${bi(["My templates", "Mẫu của tôi"], "h2", "stack")}<ul class="report-list">${mine.own.map((one) => `<li><div><h3 lang="und">${esc(one.title)}</h3></div><div><button type="button" data-own="${esc(one.id)}">${bi(["Open", "Mở"], "span", "inline")}</button><button type="button" data-remove-own="${esc(one.id)}">${bi(["Remove", "Xóa"], "span", "inline")}</button></div></li>`).join("")}</ul></section>`;
  }

  function page() {
    if (state.chosen) return `<div id="reports">${template()}</div>`;
    const count = DATA.conditions.reduce((sum, one) => sum + one.variants.length, 0) + normals.length;
    return `<div id="reports">${heading(["Report templates", "Mẫu kết quả"], [`*${count}* templates for ultrasound, radiography, CT, MRI, echocardiography and intervention. Choose one, fill in the blanks, copy it to the *PACS*.`, `*${count}* mẫu cho siêu âm, X-quang, CLVT, CHT, siêu âm tim và can thiệp. Chọn mẫu, điền chỗ trống, chép sang *PACS*.`])}
      ${rule(["Drafts, to be checked before use", "Bản nháp, phải kiểm tra trước khi dùng"], ["All templates were *drafted with AI* and no doctor has reviewed them. The doctor who signs the report checks *every line* first.", "Mọi mẫu đều do *AI soạn nháp*, chưa có bác sĩ thẩm định. Bác sĩ ký kết quả phải kiểm tra *từng dòng* trước."])}
      <form class="tool find" id="reports-form"><label for="reports-query">${bi(["Search: disease, sign, place", "Tìm theo bệnh, dấu hiệu, vị trí"], "span", "inline")}</label><input id="reports-query" type="search" autocomplete="off" value="${esc(state.words)}" placeholder="xoắn tinh hoàn, viêm ruột thừa mủ, whirlpool"></form>
      <div id="report-filters">${filters()}</div>${sizes.panel()}<div id="report-own">${ownList()}</div><div id="report-results" aria-live="polite">${results()}</div></div>`;
  }

  // -- Drawing and asking -------------------------------------------------------------------------------------

  const fill = (id, html) => { const node = byId(id); if (node) node.innerHTML = html; }; // eslint-disable-line no-unsanitized/property -- callers pass what the functions above built

  function redraw() {
    fill("report-tools", tools());
    fill("report-frame", frame());
    fill("report-buttons", buttons());
  }

  const say = (pair, detail = "") => fill("report-status", notice(pair, { detail }));

  async function choose(chosen, record = true) {
    const found = find(chosen);
    if (!found) return;
    const before = state.chosen.split("/")[0];
    if (record) window.history.pushState({ ...window.history.state, report: chosen }, "");
    if (compare && compare.mine) URL.revokeObjectURL(compare.mine);
    Object.assign(state, { chosen, free: null, picks: {}, recheck: false });
    own = "";
    compare = null;
    if (before !== found.condition.id) { similar = null; state.values = { side: state.values.side }; }
    sheet = compile(found);
    byId("page-content").innerHTML = page();
    if (before !== found.condition.id) window.scrollTo(0, 0);
    if (!isLocal() || !found.condition.fig || similar) return;
    const mark = ++asked;
    try {
      const response = await ask(`like?q=${encodeURIComponent(found.condition.fig)}&kind=${figureKinds[exams[found.variant.exam].mod] || ""}`);
      if (mark !== asked) return;
      similar = response.ok ? await response.json() : { figures: [] };
    } catch { similar = { figures: [] }; }
    if (find(state.chosen) && find(state.chosen).condition === found.condition) fill("report-figures", figureStrip(found.condition));
  }

  async function load() {
    await connected();
    if (!isLocal()) return;
    try {
      const response = await ask("reports");
      if (response.ok) mine = await response.json();
    } catch { /* The templates that come with the program still work. */ }
    fill("report-own", ownList());
  }

  async function send(path, body) {
    const response = await ask(`reports/${path}`, body);
    const answer = await response.json();
    if (response.ok) mine = answer;
    return response.ok ? "" : answer.error;
  }

  async function copy(part) {
    const text = reportText(), marks = headings(), cut = text.indexOf(`\n${marks[1]}`);
    let chosen = text;
    if (part !== "all" && cut >= 0) {
      const start = text.indexOf(`${marks[0]}:`);
      chosen = part === "end" ? text.slice(cut).replace(/^\s*[^\n]*\n/, "") : text.slice(start < 0 ? 0 : start + marks[0].length + 1, cut);
    }
    // Windows programs expect both signs at the end of a line.
    chosen = (state.plain ? chosen.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D") : chosen.normalize("NFC")).trim().replace(/\n/g, "\r\n");
    const open = (chosen.match(/…/g) || []).length;
    try {
      await navigator.clipboard.writeText(chosen);
      if (state.recheck && part !== "findings") say(["Copied. You changed a finding: *check the conclusion* before you sign.", "Đã chép. Bạn đã đổi Mô tả: hãy *kiểm tra Kết luận* trước khi ký."]);
      else say(open ? [`Copied. *${open} blanks* are still empty (…).`, `Đã chép. Còn *${open} chỗ trống* chưa điền (…).`] : ["Copied. Paste it into the PACS with Ctrl V.", "Đã chép. Dán vào PACS bằng Ctrl V."]);
    } catch { say(["The browser blocked copying.", "Trình duyệt chặn sao chép."]); }
  }

  const api = {
    page, load, count: () => DATA.conditions.reduce((sum, one) => sum + one.variants.length, 0) + normals.length,
    leave() { if (compare && compare.mine) URL.revokeObjectURL(compare.mine); compare = null; if (state.chosen) left = { chosen: state.chosen, free: state.free, values: state.values, picks: state.picks, recheck: state.recheck }; Object.assign(state, { chosen: "", free: null }); },
    click(target) {
      const near = (name) => target.closest(`[data-${name}]`);
      const facet = near("facet-mod") || near("facet-region");
      if (near("normals")) sizes.toggle();
      else if (near("report")) choose(near("report").dataset.report);
      else if (facet) {
        const kind = near("facet-mod") ? "mod" : "region", code = kind === "mod" ? facet.dataset.facetMod : facet.dataset.facetRegion;
        state[kind] = state[kind] === code ? "" : code;
        fill("report-filters", filters());
        fill("report-results", results());
        document.querySelector(`[data-facet-${kind}="${code}"]`).focus({ preventScroll: true });
      } else if (near("all-reports")) { if (window.history.state && window.history.state.report) window.history.back(); else { this.leave(); byId("page-content").innerHTML = page(); } }
      else if (near("report-side")) { state.side = near("report-side").dataset.reportSide; state.free = null; redraw(); }
      else if (near("report-only")) { state.only = Boolean(near("report-only").dataset.reportOnly); state.free = null; redraw(); }
      else if (near("copy-report")) copy(near("copy-report").dataset.copyReport);
      else if (near("rechecked")) { state.recheck = false; redraw(); }
      else if (near("free")) { state.free = reportText(); redraw(); byId("report-free").focus(); }
      else if (near("guided")) { state.free = null; redraw(); }
      else if (near("reset")) { Object.assign(state, { values: { side: "right" }, picks: {}, recheck: false }); sizes.clear(); byId("page-content").innerHTML = page(); }
      else if (near("keep")) {
        const { condition, variant } = find(state.chosen), kept = mine.own.find((one) => one.id === own);
        const title = kept ? kept.title : `${condition.name[at()]}: ${variant.name[at()]}`;
        send("save", { ...(own ? { id: own } : {}), title: title.slice(0, 160), text: reportText(), template: state.chosen }).then((error) => say(error ? ["*Not saved.* A template must not contain patient details.", "*Chưa lưu.* Mẫu không được chứa thông tin người bệnh."] : ["Saved under *My templates*.", "Đã lưu trong *Mẫu của tôi*."], error));
      } else if (near("own")) {
        const one = mine.own.find((entry) => entry.id === near("own").dataset.own);
        choose(find(one.template) ? one.template : conditions[0].id).then(() => {});
        own = one.id;
        state.side = /^[^\n]*\nFINDINGS:/.test(one.text) ? "en" : "vi";
        state.free = one.text;
        redraw();
      } else if (near("remove-own")) send("remove", { id: near("remove-own").dataset.removeOwn }).then(() => fill("report-own", ownList()));
      else if (near("report-figure")) gallery.open(pictures(), Number(near("report-figure").dataset.reportFigure));
      else if (near("pin") || near("unpin")) {
        const { condition } = find(state.chosen), pin = near("pin"), figure = pictures()[Number(pin ? pin.dataset.pin : near("unpin").dataset.unpin)];
        send(pin ? "pin" : "unpin", { template: condition.id, ...(pin ? { figure } : { image: figure.image }) }).then(() => fill("report-figures", figureStrip(condition)));
      } else if (near("compare")) { compare = { figure: pictures()[Number(near("compare").dataset.compare)], mine: compare ? compare.mine : "" }; fill("compare-box", comparison()); byId("compare-box").scrollIntoView({ block: "center" }); }
      else if (near("end-compare")) { if (compare.mine) URL.revokeObjectURL(compare.mine); compare = null; fill("compare-box", ""); }
    },
    input(field) {
      const { dataset, id, value } = field;
      if (sizes.input(field)) return;
      if (id === "reports-query") { state.words = value; fill("report-results", results()); }
      else if (id === "report-free") state.free = value;
      else if (id === "report-plain") state.plain = field.checked;
      else if (id === "case-image" && field.files.length) { compare.mine = URL.createObjectURL(field.files[0]); fill("compare-box", comparison()); }
      else if (dataset.blank) {
        state.values[dataset.blank] = value;
        document.querySelectorAll("[data-blank]").forEach((node) => { if (node.dataset.blank === dataset.blank) { if (node !== field) node.value = value; node.size = Math.max(3, value.length + 1); } });
      } else if (dataset.pick || dataset.side !== undefined) {
        const all = Array.from(document.querySelectorAll("#report-frame select")), place = all.indexOf(field);
        if (dataset.pick) { state.picks[dataset.pick] = Number(value); if (leavesConclusion(dataset.pick)) state.recheck = true; } else state.values.side = value;
        fill("report-frame", frame());
        const again = document.querySelectorAll("#report-frame select")[place];
        if (again) again.focus({ preventScroll: true });
      }
    },
    submit() {},
    // Coming back by the button on top finds the report as it was left; any other way opens an empty one.
    show(chosen, back = false) {
      const before = left;
      left = null;
      choose(chosen);
      if (back && before && before.chosen === chosen) { Object.assign(state, before); redraw(); }
    },
    measures() { sizes.open(); },
    conditions: () => DATA.conditions,
    at: () => state.chosen
  };

  // The browser's Back button leaves a template before it leaves the page.
  window.addEventListener("popstate", (event) => {
    if (!byId("reports")) return;
    const wanted = (event.state && event.state.report) || "";
    if (wanted && wanted !== state.chosen) choose(wanted, false);
    else if (!wanted && state.chosen) { api.leave(); byId("page-content").innerHTML = page(); }
  });

  return api;
};
