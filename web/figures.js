// The figure library: figures of open-access articles, found by the words of their captions.
// Images stay where their owner keeps them; nothing in an image is interpreted.
window.SANA_FIGURES = (ui) => {
  "use strict";

  const { bi, biHtml, esc, section, ask, isLocal, connected, toEnglish, term, TERMS, translateLink, safeLink } = ui;

  const state = { source: "", words: "", kind: "", region: "", age: "" };
  // `list` is what the viewer steps through: the page's figures, or those of one article.
  let found = null, problem = "", request = 0, timer = 0, open = -1, list = [];
  const sources = [["", ["SANA library", "Thư viện SANA"]], ["pedrad", ["Pediatric Radiology", "Pediatric Radiology"]], ["epos", ["ECR EPOS", "ECR EPOS"]], ["assistant", ["Radiology Assistant", "Radiology Assistant"]], ["cirse", ["Paediatric intervention", "Can thiệp nhi"]]];

  const byId = (id) => document.getElementById(id);

  // -- Asking ---------------------------------------------------------------------

  async function load(more = false) {
    const mine = ++request;
    clearTimeout(timer);
    await connected();
    if (!isLocal()) {
      problem = "preview";
      draw();
      return;
    }
    const english = toEnglish(state.words);
    const query = new URLSearchParams({ source: state.source, q: english || state.words, kind: state.kind, region: state.region, age: state.age, from: more ? found.figures.length : 0 });
    try {
      const response = await ask(`figures?${query}`);
      const result = await response.json();
      if (mine !== request) return;
      problem = response.ok ? "" : "library";
      if (response.ok) found = { ...result, english: english && english !== state.words ? english : "", figures: more ? [...found.figures, ...result.figures] : result.figures };
    } catch {
      if (mine !== request) return;
      problem = "server";
    }
    draw();
    // While articles are still being read, the numbers grow.
    if (found && found.activity && !more && open < 0) timer = setTimeout(() => { if (byId("gallery-results") && open < 0 && found.figures.length <= 24) load(); }, 12000);
  }

  // -- Drawing ----------------------------------------------------------------------

  const names = (group, values) => values.map((value) => term(group, value));

  function card(figure, index) {
    const { article } = figure;
    const labels = [...(figure.kind ? [term("visual_types", figure.kind)] : []), ...names("anatomy_regions", figure.regions).slice(0, 2)];
    return `<li><button type="button" class="shot" data-figure="${index}" aria-label="${esc(`${figure.label}. ${article.title}`)}"><img src="${esc(figure.image)}" alt="" loading="lazy" decoding="async"></button>
      <p class="kinds">${labels.map((pair) => bi(pair, "span", "inline")).join(" · ") || bi(["No label", "Chưa có nhãn"], "span", "inline")}</p>
      <p class="caption" lang="en"><b>${esc(figure.label)}</b> ${esc(figure.caption)}</p>
      <p class="quiet" lang="en">${esc(article.title || figure.key)}${article.year ? `, ${esc(article.year)}` : ""}</p></li>`;
  }

  function filters() {
    const { counts } = found;
    const kinds = TERMS.visual_types.terms.filter(([code]) => counts.kind[code]).sort((a, b) => counts.kind[b[0]] - counts.kind[a[0]]);
    const pick = (name, group, all) => `<select id="gallery-${name}" aria-label="${esc(all[1])}"><option value="">${esc(all[document.documentElement.lang === "en" ? 0 : 1])}</option>${TERMS[group].terms.filter(([code]) => counts[name][code] || state[name] === code)
      .map(([code, en, vi]) => `<option value="${esc(code)}"${state[name] === code ? " selected" : ""}>${esc(document.documentElement.lang === "en" ? en : vi)} (${counts[name][code] || 0})</option>`).join("")}</select>`;
    return `<div class="chips">${[["", "All", "Tất cả"], ...kinds].map(([code, en, vi]) => `<label><input type="radio" name="gallery-kind" value="${esc(code)}"${state.kind === code ? " checked" : ""}>${bi([en, vi], "span", "inline")}${code ? `<small>${counts.kind[code]}</small>` : ""}</label>`).join("")}</div>
      <div class="picks">${pick("region", "anatomy_regions", ["Any body region", "Mọi vùng cơ thể"])}${pick("age", "age_groups", ["Any age", "Mọi lứa tuổi"])}</div>`;
  }

  function progress() {
    const [step, count] = (found.activity || "").split(" ");
    if (!found.unread && step !== "licence") return "";
    return biHtml(`Still reading the open articles${step === "figures" || step === "licence" ? `: ${esc(count)}` : ""}. More figures will appear.`, `Đang đọc các bài mở${step === "figures" || step === "licence" ? `: ${esc(count)}` : ""}. Sẽ còn thêm hình.`, "p", "columns quiet");
  }

  function results() {
    if (problem === "preview") return bi(["The figures open when SANA Kernel runs on your computer.", "Thư viện hình mở khi SANA Kernel chạy trên máy của bạn."], "p", "columns none");
    if (problem === "library") return `${bi(["Connect the reading library first: the figures come from its open articles.", "Hãy kết nối thư viện trước: hình được lấy từ các bài mở trong thư viện."], "p", "columns none")}<button type="button" class="button primary" data-go="documents">${bi(["Open Documents", "Mở mục Tài liệu"], "span", "inline")}</button>`;
    if (problem) return bi(["The local server did not answer. Check that SANA Kernel is still running.", "Máy chủ trên máy không trả lời. Hãy kiểm tra SANA Kernel còn đang chạy."], "p", "columns none");
    if (!found) return bi(["Opening the figures.", "Đang mở thư viện hình."], "p", "columns none");
    const { total, figures, held_back: held } = found;
    const count = [`*${total.toLocaleString("en-US")}* figures${found.english ? `, searched as “${found.english}”` : ""}.`, `*${total.toLocaleString("vi-VN")}* hình${found.english ? `, tìm bằng “${found.english}”` : ""}.`];
    return `${filters()}<div class="tally">${bi(count, "p", "columns")}${held ? biHtml(`${held} clinical photographs are not listed, because they may show a child. <button type="button" class="plain" data-held>Show them</button>`, `${held} ảnh lâm sàng không hiện ở đây vì có thể nhận ra trẻ. <button type="button" class="plain" data-held>Xem các ảnh này</button>`, "p", "columns quiet") : ""}${progress()}</div>
      ${figures.length ? `<ul class="gallery">${figures.map(card).join("")}</ul>` : bi(["No figure matches. Try fewer words, or English terms.", "Không có hình phù hợp. Hãy dùng ít từ hơn hoặc thử thuật ngữ tiếng Anh."], "p", "columns none")}
      ${figures.length < total ? `<button type="button" class="button" data-more-figures>${bi(["Show more", "Xem thêm"], "span", "inline")}</button>` : ""}`;
  }

  const sourceTabs = () => sources.map(([code, name]) => `<button type="button" data-source="${code}" aria-pressed="${code === state.source}">${bi(name, "span", "stack")}</button>`).join("");

  function page() {
    return `<div class="channels" id="gallery-sources">${sourceTabs()}</div><div class="tool"><label for="gallery-query">${bi(["Search the captions", "Tìm trong chú thích hình"], "span", "inline")}</label>
      <input id="gallery-query" type="search" autocomplete="off" value="${esc(state.words)}" placeholder="lồng ruột, target sign, gãy xương"></div>
      <div id="gallery-results" aria-live="polite">${results()}</div>`;
  }

  function draw() {
    const node = byId("gallery-results");
    if (node) node.innerHTML = results();
  }

  // -- One figure ---------------------------------------------------------------------

  const credit = ({ label, article, licence, key }) => [label, article.by, article.title, [article.in, article.year].filter(Boolean).join(" "), article.doi ? `https://doi.org/${article.doi}` : key, `${licence[0]} (${licence[1]})`].filter(Boolean).map((part) => part.replace(/\.$/, "")).join(". ");

  function viewer() {
    const figure = list[open], { article } = figure;
    const labels = [["visual_types", figure.kind ? [figure.kind] : []], ["anatomy_regions", figure.regions], ["age_groups", figure.ages]].flatMap(([group, values]) => names(group, values));
    return `<header><h2 id="viewer-title" lang="en">${esc(figure.label)}</h2><span class="steps"><button type="button" class="button" data-step="-1"${open ? "" : " disabled"}>${bi(["Previous", "Trước"], "span", "inline")}</button><button type="button" class="button" data-step="1"${open < list.length - 1 ? "" : " disabled"}>${bi(["Next", "Sau"], "span", "inline")}</button><button type="button" class="button" data-close-figure>${bi(["Close", "Đóng"], "span", "inline")}</button></span></header>
      <div class="film"><img src="${esc(figure.image)}" alt="${esc(`${figure.label}. ${figure.caption.slice(0, 300)}`)}"></div>
      <p class="caption" lang="en">${esc(figure.caption)}</p>
      <p lang="en"><b>${esc(article.title || figure.key)}</b><br>${esc([article.by, article.in, article.year].filter(Boolean).join(", "))}</p>
      <p class="links">${safeLink(figure.licence[1], esc(figure.licence[0]))}${safeLink(figure.page, bi(["Article page", "Trang bài báo"], "span", "inline"))}<button type="button" data-discuss-figure>${bi(["Discuss", "Thảo luận"], "span", "inline")}</button>${list === (found && found.figures) ? `<button type="button" data-read="${esc(figure.key)}">${bi(["Read the whole article", "Đọc cả bài"], "span", "inline")}</button>` : ""}${translateLink({ pmcid: figure.pmcid, pmid: article.pmid })}<button type="button" data-credit>${bi(["Copy the credit line", "Chép dòng ghi công"], "span", "inline")}</button></p>
      ${labels.length ? `<p class="quiet">${bi(["Suggested from the caption, not checked:", "Gợi ý từ chú thích, chưa kiểm tra:"], "span", "inline")} ${labels.map((pair) => bi(pair, "span", "inline")).join(" · ")}</p>` : ""}`;
  }

  const subject = (figure) => ({ kind: "figure", ref: figure.key, title: `${figure.label}. ${figure.article.title}`.slice(0, 300), detail: figure.caption.slice(0, 4000), image: figure.image, link: figure.page, credit: credit(figure).slice(0, 1200) });

  // Watched once: the dialog stands outside the page and stays when the page changes.
  byId("gallery-dialog").addEventListener("close", () => { open = -1; });
  byId("gallery-dialog").addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (step && list[open + step]) show(open + step);
  });

  function show(index, from = list) {
    list = from;
    open = index;
    const dialog = byId("gallery-dialog");
    dialog.innerHTML = viewer();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  function close() {
    open = -1;
    const dialog = byId("gallery-dialog");
    if (dialog && dialog.open) dialog.close();
  }

  let typing = 0;
  return {
    page,
    fill() {
      open = -1;
      load();
    },
    // Another page shows its own figures in the same viewer.
    open(figures, index) { show(index, figures); },
    source(code) { Object.assign(state, { source: code, words: "", kind: "", region: "", age: "" }); found = null; },
    click(target) {
      const at = (name) => target.closest(`[data-${name}]`);
      if (at("source")) {
        this.source(at("source").dataset.source);
        byId("gallery-query").value = "";
        byId("gallery-sources").innerHTML = sourceTabs();
        draw();
        load();
      } else if (at("figure")) show(Number(at("figure").dataset.figure), found.figures);
      else if (at("step")) show(open + Number(at("step").dataset.step));
      else if (at("close-figure") || target.id === "gallery-dialog") close();
      else if (at("more-figures")) load(true);
      else if (at("held")) { state.kind = "clinical_photograph"; load(); }
      else if (at("credit")) {
        const button = at("credit");
        navigator.clipboard.writeText(credit(list[open])).then(() => { button.innerHTML = bi(["Copied", "Đã chép"], "span", "inline"); }, () => { button.innerHTML = bi(["Copying was blocked", "Trình duyệt chặn sao chép"], "span", "inline"); });
      } else if (at("read")) {
        const key = at("read").dataset.read;
        close();
        ui.read(key, state.source);
      } else if (at("discuss-figure")) {
        const about = subject(list[open]);
        close();
        ui.discuss(about);
      }
    },
    // True when the field belongs to the gallery.
    input({ id, name, value }) {
      if (id === "gallery-query") {
        state.words = value.trim();
        clearTimeout(typing);
        typing = setTimeout(() => load(), 300);
      } else if (name === "gallery-kind") { state.kind = value; load(); }
      else if (id === "gallery-region" || id === "gallery-age") { state[id.slice(8)] = value; load(); }
      else return false;
      return true;
    }
  };
};
