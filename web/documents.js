// Documents: the reading library and the reference channels, browsed and read the same way.
// Choices stand in rows above the results, each result is a card, and an article opens with its
// sections in a menu beside it. Every value here comes from outside and is escaped.
window.SANA_DOCUMENTS = (ui) => {
  "use strict";

  const { bi, biHtml, esc, fold, toEnglish, heading, rule, section, ask, isLocal, connected, safeLink, station, gallery, TERMS } = ui;

  const byId = (id) => document.getElementById(id);
  const LIBRARY = "library", PAGE = 25, CHOICES = 8;
  const state = { channel: LIBRARY, words: "", picked: {}, pdf: false, free: false, wide: {}, shown: PAGE, open: "", brief: false };
  const held = {};            // entries of each channel, once read
  const abstracts = {};       // the abstracts of the articles that were on the screen, by PMID
  let pauseAbstracts = 0, channels = [], covers = {}, inside = null, article = null, problem = "", asked = 0, pause = 0, timer = 0;

  const names = {
    library: ["SANA library", "Thư viện SANA"], pedrad: ["Pediatric Radiology", "Pediatric Radiology"], epos: ["ECR EPOS", "ECR EPOS"], radiographics: ["RadioGraphics", "RadioGraphics"],
    assistant: ["Radiology Assistant", "Radiology Assistant"], cirse: ["CIRSE · Paediatric IR", "CIRSE · Can thiệp nhi"]
  };
  const abouts = {
    pedrad: ["The journal of the American and European societies of paediatric radiology, from 2010 on. You see the *abstract* that PubMed holds; *open-access* articles also have their text and figures.", "Tạp chí của hội điện quang nhi khoa Hoa Kỳ và châu Âu, từ năm 2010. Có *tóm tắt* theo PubMed; bài *truy cập mở* có thêm toàn văn và hình."],
    epos: ["Posters of the European Congress of Radiology from 2014 on. Their open licence allows *non-commercial* reuse with *attribution*.", "Poster của Hội nghị Điện quang châu Âu từ năm 2014. Giấy phép mở cho phép dùng lại *phi thương mại* và phải *ghi công tác giả*."],
    radiographics: ["Paediatric articles of the RSNA journal. RSNA keeps the rights, so you see the *abstract* here and the *full article* on its site.", "Các bài nhi khoa của tạp chí thuộc RSNA. RSNA giữ bản quyền, nên ở đây có *tóm tắt*, còn *toàn văn* đọc tại trang của họ."],
    assistant: ["Paediatric lessons. *Images* may be reused for education with credit; the *text* is read on the original site.", "Các bài giảng nhi khoa. *Hình ảnh* được dùng cho giáo dục khi ghi nguồn; *phần chữ* đọc tại trang gốc."],
    cirse: ["CIRSE's journals on children, and *open-access* articles on paediatric intervention from *other journals*.", "Các bài về trẻ em của tạp chí CIRSE, cùng những bài *truy cập mở* về can thiệp nhi khoa từ *tạp chí khác*."]
  };
  const access = { open: ["Full text and figures", "Có toàn văn và hình"], abstract: ["No open full text", "Chưa có toàn văn mở"] };
  const posterKinds = { "Educational Exhibit": ["Educational exhibit", "Poster giáo dục"], "Scientific Exhibit": ["Scientific exhibit", "Poster khoa học"] };
  const awardNames = { MCL: "Magna Cum Laude", CL: "Cum Laude", COM: "Certificate of Merit", CERTIFICATE: "Certificate of Merit" };

  // -- Entries: the library and the channels in one form --------------------------

  function prepare(entry, facets) {
    return { ...entry, facets, text: fold([entry.title, entry.vi, entry.authors, entry.in, entry.year, entry.doi, entry.pmid, (entry.keywords || []).join(" ")].join(" ")) };
  }

  function fromLibrary({ library, shelf }) {
    if (!library) return null;
    return library.items.map((item) => {
      const key = item.doi ? item.doi.toLowerCase() : `pmid:${item.pmid}`;
      const [cover, figures] = covers[key] || ["", 0];
      return prepare({ key, item, title: item.title, vi: item.vi, authors: item.by, in: item.in, year: item.year, doi: item.doi, pmid: item.pmid, cover, figures, pdf: shelf && shelf.articles[key], own: station.ownFor(key), free: shelf && shelf.elsewhere && shelf.elsewhere[key], notice: shelf && shelf.notices[item.pmid] },
        { topic: item.at.map(([index]) => library.topics[index].code), part: item.at.filter(([, part]) => part !== null && part !== undefined).map((place) => place.join(":")), kind: [item.kind], mod: item.mod, age: item.age, org: item.org, year: [String(item.year || "")] });
    });
  }

  const fromChannel = (id, entries) => entries.map((entry) => prepare({ ...entry, award: awardNames[entry.award] || entry.award },
    { year: [String(entry.year || "")], kind: [entry.kind], award: [awardNames[entry.award] || entry.award], in: [entry.in], access: [entry.kind === "open" ? "open" : "abstract"], keyword: entry.keywords || [] }));

  // The rows of choices, in the order a reader narrows a search.
  function rowsOf(channel) {
    const year = ["year", ["Year", "Năm"], (value) => [value, value]];
    const keyword = ["keyword", ["Keyword", "Từ khóa"], (value) => [value, value]];
    if (channel === "epos") return [year, ["kind", ["Type", "Loại poster"], (value) => posterKinds[value] || [value, value]], ["award", ["Award", "Giải thưởng"], (value) => [value, value]], keyword];
    if (channel === "radiographics" || channel === "pedrad") return [["access", ["Content here", "Nội dung tại đây"], (value) => access[value]], year, keyword];
    if (channel === "cirse") return [["in", ["Journal", "Tạp chí"], (value) => [value, value]], ["access", ["Content here", "Nội dung tại đây"], (value) => access[value]], year, keyword];
    if (channel === "assistant") return [];
    const { labels, topics } = library();
    const label = (code) => labels[code] || [code, code];
    const parts = state.picked.topic ? [["part", ["Sub-topic", "Mục nhỏ"], (place) => { const name = topics[Number(place.split(":")[0])].parts[Number(place.split(":")[1])]; return [name, name]; }]] : [];
    return [["topic", ["Topic", "Chủ đề"], (code) => topics.find((topic) => topic.code === code).name], ...parts, ["kind", ["Study type", "Loại nghiên cứu"], (code) => station.kinds[code]],
      ["mod", ["Technique", "Kỹ thuật"], label], ["org", ["Body region", "Vùng cơ thể"], label], ["age", ["Age", "Lứa tuổi"], label], year];
  }

  const library = () => station.data().library;

  // -- Reading from the local server -----------------------------------------------

  async function load(channel = state.channel) {
    clearTimeout(timer);
    await connected();
    const data = await station.load();
    if (isLocal() && !channels.length) {
      try {
        channels = (await (await ask("channels")).json()).channels;
        covers = (await (await ask("covers")).json()).covers;
      } catch { /* The library still opens. */ }
    }
    if (channel === LIBRARY) held[LIBRARY] = fromLibrary(data);
    else {
      try {
        const response = await ask(`channel?id=${encodeURIComponent(channel)}`);
        const result = await response.json();
        if (response.ok) {
          held[channel] = fromChannel(channel, result.entries);
          channels = channels.map((one) => (one.id === channel ? result.status : one));
        }
      } catch { problem = "server"; }
    }
    draw();
    const status = channels.find((one) => one.id === state.channel);
    // While the channel is being filled, the numbers grow.
    if (status && status.activity && !state.open && byId("documents")) timer = setTimeout(() => { if (byId("documents") && !state.open && state.shown === PAGE) load(); }, 15000);
  }

  function matching(except = "") {
    const words = fold(state.words).split(/\s+/).filter(Boolean);
    const english = fold(toEnglish(state.words)).split(/\s+/).filter(Boolean);
    const picked = Object.entries(state.picked).filter(([name, value]) => value && name !== except);
    return (held[state.channel] || []).filter((entry) => (!state.pdf || entry.pdf || entry.own) && (!state.free || entry.pdf || entry.own || entry.free) && picked.every(([name, value]) => entry.facets[name].includes(value)) &&
      (words.every((word) => entry.text.includes(word)) || (english.length > 0 && english.every((word) => entry.text.includes(word))) || (inside && inside.has(entry.key))));
  }

  // -- The list ----------------------------------------------------------------------

  function choices([name, title, label]) {
    const counts = new Map();
    matching(name).forEach((entry) => entry.facets[name].forEach((value) => { if (value) counts.set(value, (counts.get(value) || 0) + 1); }));
    if (name === "part") {
      const topic = String(library().topics.find((one) => one.code === state.picked.topic).index);
      [...counts.keys()].filter((place) => place.split(":")[0] !== topic).forEach((place) => counts.delete(place));
    }
    const chosen = state.picked[name];
    if (chosen && !counts.has(chosen)) counts.set(chosen, 0);
    const all = [...counts].sort(name === "year" ? (a, b) => Number(b[0]) - Number(a[0]) : (a, b) => b[1] - a[1]);
    if (all.length < 2 && !chosen) return "";
    const most = state.wide[name] ? 60 : CHOICES;
    const listed = all.filter(([value], place) => place < most || value === chosen);
    return `<div class="facet" role="group" aria-label="${esc(title[document.documentElement.lang === "en" ? 0 : 1])}">${bi(title, "b", "stack")}<div>${listed.map(([value, count]) => `<button type="button" data-facet="${name}" data-value="${esc(value)}" aria-pressed="${value === chosen}">${bi(label(value), "span", "inline")} <small>${count.toLocaleString("vi-VN")}</small></button>`).join("")}${all.length > CHOICES ? `<button type="button" class="wider" data-wide="${name}">${bi(state.wide[name] ? ["− fewer", "− thu gọn"] : ["+ more", "+ thêm"], "span", "inline")}</button>` : ""}</div></div>`;
  }

  // Every way to the full text, the nearest first.
  const copies = (entry) => `${entry.own ? station.ownLink(entry.own) : ""}${entry.pdf ? station.pdfLink(entry.pdf) : ""}${entry.free && !entry.pdf ? station.copyLink(entry.free) : ""}`;

  // The whole abstract stands under each article, with its headings, as in PubMed.
  function abstractOf(pmid) {
    const found = abstracts[pmid];
    if (!found) return bi(["Reading the abstract.", "Đang lấy tóm tắt."], "p", "quiet inline");
    if (found.failed) return `${bi(["The abstract *could not be read* now.", "Hiện *chưa lấy được* tóm tắt."], "p", "quiet inline")} <button type="button" class="again" data-abstracts-again>${bi(["Try again", "Thử lại"], "span", "inline")}</button>`;
    if (!found.abstract.length) return bi(["*No abstract found* for this article, as is usual for letters and comments.", "*Chưa thấy tóm tắt* của bài này, thường gặp ở thư và bài bình luận."], "p", "quiet inline");
    return `${found.abstract.map((part) => `<p lang="en">${part.heading ? `<b>${esc(part.heading.charAt(0) + part.heading.slice(1).toLowerCase())}:</b> ` : ""}${esc(part.text)}</p>`).join("")}
      ${found.keywords.length ? `<p class="quiet" lang="en"><b>Keywords:</b> ${esc(found.keywords.join("; "))}</p>` : ""}${found.rights ? `<p class="quiet" lang="en">${esc(found.rights)}</p>` : ""}`;
  }

  // One question for all articles on the screen, once the reader has stopped typing.
  function readAbstracts() {
    clearTimeout(pauseAbstracts);
    pauseAbstracts = setTimeout(async () => {
      const wanted = [...new Set(Array.from(document.querySelectorAll("[data-abstract]"), (node) => node.dataset.abstract))].filter((pmid) => !abstracts[pmid] || abstracts[pmid].failed);
      for (let from = 0; from < wanted.length; from += PAGE) {
        const some = wanted.slice(from, from + PAGE);
        try {
          const response = await ask(`abstracts?pmids=${some.join(",")}`);
          const result = await response.json();
          some.forEach((pmid) => { abstracts[pmid] = (response.ok && result.abstracts[pmid]) || { failed: true }; });
        } catch { some.forEach((pmid) => { abstracts[pmid] = { failed: true }; }); }
        document.querySelectorAll("[data-abstract]").forEach((node) => { if (some.includes(node.dataset.abstract)) node.innerHTML = abstractOf(node.dataset.abstract); });
      }
    }, 400);
  }

  function card(entry) {
    const line = [entry.in, entry.year && !String(entry.in).includes(entry.year) ? entry.year : ""].filter(Boolean).join(" · ") || names[state.channel][1];
    const number = state.channel === "epos" ? `ECR ${entry.year} / ${entry.key.split("/")[1]}` : line;
    const labels = state.channel === LIBRARY ? [station.kinds[entry.item.kind], ...[...entry.item.mod, ...entry.item.age].slice(0, 4).map((code) => library().labels[code] || [code, code])]
      : state.channel === "epos" ? [posterKinds[entry.kind]].filter(Boolean) : ["radiographics", "pedrad", "cirse"].includes(state.channel) ? [access[entry.kind === "open" ? "open" : "abstract"]] : [];
    const small = entry.cover.startsWith("https://epos.") ? `${entry.cover}?maxheight=300&maxwidth=300` : entry.cover;
    return `<li class="doc"><button type="button" class="cover" data-open="${esc(entry.key)}" tabindex="-1" aria-hidden="true">${small && isLocal() ? `<img src="${esc(small)}" alt="" loading="lazy" decoding="async">` : `<span>${esc(entry.year || "SANA")}</span>`}</button>
      <div><p class="num-line">${esc(number)}</p><h2 lang="und"><button type="button" data-open="${esc(entry.key)}">${esc(entry.title)}</button></h2>${entry.vi ? `<p class="vi-title" lang="vi">${esc(entry.vi)}</p>` : ""}
      <p class="quiet">${esc(entry.authors)}</p>${station.noticeOf(entry)}
      <p class="ref-foot">${copies(entry)}${labels.map((pair) => bi(pair, "span", "inline")).join("")}${entry.figures ? bi([`${entry.figures} figures`, `${entry.figures} hình`], "span", "inline") : ""}</p></div>
      ${entry.pmid && isLocal() && !state.brief ? `<div class="abstract" data-abstract="${esc(entry.pmid)}">${abstractOf(entry.pmid)}</div>` : ""}${entry.award ? `<p class="award">${esc(entry.award)}</p>` : ""}</li>`;
  }

  function filling() {
    const status = channels.find((one) => one.id === state.channel);
    if (!status || !status.activity) return "";
    const [step, count] = status.activity.split(" ");
    return biHtml(step === "list" ? `Reading the list: ${esc(count)}. This happens once.` : `Reading figures: ${esc(count)}. You can read everything already.`,
      step === "list" ? `Đang đọc danh sách: ${esc(count)}. Chỉ cần làm một lần.` : `Đang đọc hình: ${esc(count)}. Bạn vẫn đọc được mọi bài ngay bây giờ.`, "p", "columns quiet");
  }

  function results() {
    const entries = held[state.channel];
    if (state.channel === LIBRARY && !library()) return station.connectBox();
    if (!entries) return bi(problem ? ["The local server did not answer.", "Máy chủ trên máy không trả lời."] : ["Opening.", "Đang mở."], "p", "columns none");
    if (!entries.length) {
      const status = channels.find((one) => one.id === state.channel) || {};
      return status.problem ? `${bi(["The list *could not be read*: the source did not answer or refused this computer. SANA Kernel asks again at the next start.", "*Chưa đọc được* danh sách: nguồn không trả lời hoặc đang từ chối máy này. SANA Kernel sẽ hỏi lại ở lần mở sau."], "p", "columns none")}<p class="quiet">${esc(status.problem)}</p>`
        : bi(["The list is being read for the first time. It appears here within a few minutes.", "Đang đọc danh sách lần đầu. Danh sách sẽ hiện sau vài phút."], "p", "columns none");
    }
    const found = matching(), chosen = Object.values(state.picked).some(Boolean) || state.words || state.pdf || state.free;
    const more = found.length - state.shown;
    return `<div class="facets">${rowsOf(state.channel).map(choices).join("")}</div>
      <div class="found"><p>${biHtml(`<b>${found.length.toLocaleString("en-US")}</b> ${found.length === 1 ? "document" : "documents"} found`, `Tìm thấy <b>${found.length.toLocaleString("vi-VN")}</b> tài liệu`, "span", "inline")}</p>
        ${isLocal() && ["assistant", "epos"].indexOf(state.channel) < 0 ? `<button type="button" data-brief>${bi(state.brief ? ["Show abstracts", "Hiện tóm tắt"] : ["Titles only", "Chỉ hiện tên bài"], "span", "inline")}</button>` : ""}${chosen ? `<button type="button" data-clear>${bi(["Clear all choices", "Bỏ mọi lựa chọn"], "span", "inline")}</button>` : ""}<button type="button" data-export>${bi(["Export to Zotero, EndNote", "Xuất sang Zotero, EndNote"], "span", "inline")}</button></div>
      ${filling()}${state.channel === LIBRARY && state.picked.topic ? station.topicPanel(state.picked.topic) : ""}
      ${found.length ? `<ul class="docs">${found.slice(0, state.shown).map(card).join("")}</ul>` : bi(["Nothing here matches. That does *not* mean no evidence exists: try fewer words, or English terms.", "Không có tài liệu nào khớp. Điều đó *không* có nghĩa là không có bằng chứng: hãy dùng ít từ hơn hoặc thử thuật ngữ tiếng Anh."], "p", "columns none")}
      ${more > 0 ? `<button class="button" type="button" data-more-docs>${bi([`Show ${Math.min(more, PAGE)} more`, `Xem thêm ${Math.min(more, PAGE)}`], "span", "inline")}</button>` : ""}`;
  }

  function tabs() {
    const list = [{ id: LIBRARY, entries: library() ? library().items.length : 0 }, ...channels];
    return `<div class="channels" role="group" aria-label="${document.documentElement.lang === "en" ? "Source" : "Nguồn"}">${list.map((one) => `<button type="button" data-channel="${esc(one.id)}" aria-pressed="${one.id === state.channel}">${bi(names[one.id] || [one.name, one.name], "span", "stack")}<small>${one.entries ? one.entries.toLocaleString("vi-VN") : "…"}</small></button>`).join("")}</div>`;
  }

  function aboutChannel() {
    const status = channels.find((one) => one.id === state.channel);
    if (!status) return "";
    return `<div class="about">${bi(abouts[status.id], "p", "columns")}<p class="links">${safeLink(status.site, bi(["Open the original site", "Mở trang gốc"], "span", "inline"))}${safeLink(status.licence[1], bi(["Terms of use", "Điều khoản sử dụng"], "span", "inline"))}${status.links.map(([en, vi, url]) => safeLink(url, bi([en, vi], "span", "inline"))).join("")}</p></div>`;
  }

  function page() {
    if (state.open) return `<div id="documents">${article ? reading(article) : bi(["Opening the article. A new one takes a few seconds.", "Đang mở bài. Bài mới cần vài giây."], "p", "columns none")}</div>`;
    return `<div id="documents">${heading(["Documents", "Tài liệu"], ["Articles, posters and teaching images, each with its *abstract*, figures and source.", "Bài báo, poster và hình giảng dạy, kèm *tóm tắt*, hình ảnh và nguồn của từng bài."])}
      <div id="documents-tabs">${tabs()}</div><div id="documents-about">${aboutChannel()}</div>
      <form class="tool find" id="documents-form"><label for="documents-query">${bi(["Search in English or Vietnamese: title, author, journal, DOI", "Tìm bằng tiếng Việt hoặc tiếng Anh: tên bài, tác giả, tạp chí, DOI"], "span", "inline")}</label>
        <input id="documents-query" type="search" autocomplete="off" value="${esc(state.words)}" placeholder="lồng ruột, intussusception">
        ${state.channel === LIBRARY && station.data().shelf ? `<div class="chips"><label><input type="checkbox" id="documents-pdf"${state.pdf ? " checked" : ""}>${bi(["Only articles with a PDF", "Chỉ bài có PDF"], "span", "inline")}</label><label><input type="checkbox" id="documents-free"${state.free ? " checked" : ""}>${bi(["Full text free anywhere", "Đọc được toàn văn miễn phí"], "span", "inline")}</label>${isLocal() ? station.ownChooser("") : ""}</div><div class="own-status" role="status"></div><div id="shelf-line">${station.shelfLine()}</div>` : ""}</form>
      <div id="documents-results" aria-live="polite">${results()}</div>
      <div id="inside-results" aria-live="polite"></div>
      ${state.channel === LIBRARY ? station.libraryExtras() : ""}
      ${rule(["A reading list, not medical advice", "Danh mục đọc, không phải lời khuyên y khoa"], ["For *imaging professionals*. Labels and Vietnamese titles were made *automatically* and have not been reviewed. Open the original before you rely on it.", "Dành cho *người làm chẩn đoán hình ảnh*. Nhãn và tên bài tiếng Việt được tạo *tự động*, chưa thẩm định. Hãy mở bản gốc trước khi sử dụng."])}</div>`;
  }

  function draw() {
    if (!byId("documents")) return;
    if (state.open) { byId("page-content").innerHTML = page(); return; }
    if (!byId("documents-results")) { byId("page-content").innerHTML = page(); station.draw(); readAbstracts(); return; }
    byId("documents-tabs").innerHTML = tabs();
    byId("documents-about").innerHTML = aboutChannel();
    byId("documents-results").innerHTML = results();
    station.draw();
    readAbstracts();
  }

  // Words inside the texts: the library's own index, or the search of EPOS itself.
  function searchInside() {
    clearTimeout(pause);
    inside = null;
    const mine = ++asked, words = toEnglish(state.words) || state.words.trim();
    if (state.channel === LIBRARY) { station.searchInside(state.words); return; }
    if (!isLocal() || words.length < 3 || state.channel !== "epos") return;
    pause = setTimeout(async () => {
      try {
        const response = await ask(`channel?id=epos&q=${encodeURIComponent(words)}`);
        if (!response.ok || mine !== asked) return;
        const result = await response.json();
        held.epos = fromChannel("epos", result.entries);
        inside = new Set(result.found);
        draw();
      } catch { /* The list by title stays. */ }
    }, 700);
  }

  // -- One article ----------------------------------------------------------------------

  async function openArticle(key, channel = state.channel) {
    const mine = ++asked;
    clearTimeout(timer);
    Object.assign(state, { open: key, channel });
    article = null;
    byId("page-content").innerHTML = page();
    window.scrollTo(0, 0);
    const fail = (error) => { article = { failed: error, key, channel }; };
    if (!isLocal()) fail("preview");
    else {
      try {
        const response = await ask(`document?channel=${encodeURIComponent(channel === LIBRARY ? "" : channel)}&key=${encodeURIComponent(key)}`);
        const result = await response.json();
        if (response.ok) article = { ...result, channel }; else fail(result.error);
      } catch { fail("server"); }
    }
    if (mine !== asked || state.open !== key) return;
    draw();
    byId("page-content").focus({ preventScroll: true });
  }

  const figureOf = (index) => {
    const figure = article.figures[index];
    return { label: figure.label, caption: figure.caption, image: figure.image_url, page: figure.page_url, licence: [article.licence.name, article.licence.url], key: article.key, pmcid: article.pmcid, kind: "", regions: [], ages: [],
      article: { title: article.title, by: `${article.authors.slice(0, 3).join(", ")}${article.authors.length > 3 ? ", et al." : ""}`, in: article.journal, year: article.year, doi: article.channel === "epos" ? "" : article.doi, pmid: article.pmid } };
  };
  const shownFigures = () => article.figures.map((figure, index) => [figure, index]).filter(([figure]) => figure.image_url && figure.image_status === "shown");

  function block(part) {
    if (part.text) return `<p lang="en">${esc(part.text)}</p>`;
    if (part.list) return `<ul lang="en">${part.list.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>`;
    const figure = article.figures[part.figure];
    const caption = `<figcaption lang="en"><b>${esc(figure.label)}</b> ${esc(figure.caption)}</figcaption>`;
    if (part.rows && part.rows.length) return `<figure class="grid">${caption}<div tabindex="0" role="region" aria-label="${esc(figure.label)}"><table lang="en">${part.rows.map((row, i) => `<tr>${row.map((cell) => (i ? `<td>${esc(cell)}</td>` : `<th scope="col">${esc(cell)}</th>`)).join("")}</tr>`).join("")}</table></div></figure>`;
    if (figure.image_url && figure.image_status === "shown") return `<figure><button type="button" class="shot" data-zoom="${part.figure}" aria-label="${esc(`${figure.label}. ${figure.caption.slice(0, 120)}`)}"><img src="${esc(figure.image_url)}" alt="" loading="lazy" decoding="async"></button>${caption}</figure>`;
    return `<figure>${caption}<p class="links">${safeLink(figure.page_url, bi(["See it on the original page", "Xem tại trang gốc"], "span", "inline"))}</p></figure>`;
  }

  function reading(doc) {
    const back = `<button class="back" type="button" data-back>${bi(["Back to the results", "Về danh sách"], "span", "inline")}</button>`;
    if (doc.failed) {
      const entry = (held[doc.channel] || []).find((one) => one.key === doc.key);
      return `${back}${entry ? `<h1 class="doc-title" lang="und">${esc(entry.title)}</h1>` : ""}${bi(doc.failed === "preview" ? ["The full abstract and the figures open when SANA Kernel runs on your computer.", "Tóm tắt đầy đủ và hình ảnh mở khi SANA Kernel chạy trên máy của bạn."] : ["This article *could not be read* now. Try again in a moment.", "Hiện *chưa đọc được* bài này. Hãy thử lại sau ít phút."], "p", "columns none")}
        ${doc.failed === "preview" ? "" : `<p class="quiet">${esc(doc.failed)}</p>`}<p class="links">${entry && entry.doi ? safeLink(`https://doi.org/${encodeURI(entry.doi)}`, bi(["Open the original", "Mở bài gốc"], "span", "inline")) : ""}${doc.failed === "preview" ? "" : `<button type="button" data-open="${esc(doc.key)}">${bi(["Try again", "Thử lại"], "span", "inline")}</button>`}</p>`;
    }
    const entry = (held[doc.channel] || []).find((one) => one.key === doc.key) || {};
    const pictures = shownFigures();
    const original = doc.page || (doc.doi ? `https://doi.org/${encodeURI(doc.doi)}` : `https://pubmed.ncbi.nlm.nih.gov/${doc.pmid}/`);
    const facts = [[["Authors", "Tác giả"], esc(doc.authors.join(", "))], [["Published in", "Nguồn"], esc([doc.journal, String(doc.journal).includes(doc.year) ? "" : doc.year].filter(Boolean).join(", "))],
      [["Type", "Loại"], doc.kind && posterKinds[doc.kind] ? bi(posterKinds[doc.kind], "span", "inline") : ""], [["Keywords", "Từ khóa"], esc(doc.keywords.slice(0, 12).join(", "))],
      [["DOI", "DOI"], doc.doi ? safeLink(`https://doi.org/${encodeURI(doc.doi)}`, esc(doc.doi)) : ""], [["PubMed", "PubMed"], doc.pmid ? safeLink(`https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(doc.pmid)}/`, esc(doc.pmid)) : ""],
      [["Licence", "Giấy phép"], doc.licence.open ? safeLink(doc.licence.url, esc(doc.licence.name)) : bi(["Not open: abstract only", "Không mở: chỉ có tóm tắt"], "span", "inline")]].filter(([, value]) => value);
    const parts = [...(doc.abstract.length ? [["abstract", ["Abstract", "Tóm tắt"]]] : []), ...doc.sections.map((part, i) => [`part-${i}`, part.title ? [part.title, part.title] : ["Figures", "Hình ảnh"], part.level]).filter(([, title, level]) => title[0] && level < 3),
      ...(pictures.length > 1 ? [["all-figures", [`All ${pictures.length} figures`, `Tất cả ${pictures.length} hình`]]] : []), ...(doc.references.length ? [["references", [`References (${doc.references.length})`, `Tài liệu tham khảo (${doc.references.length})`]]] : [])];
    const own = (title) => (title[0] === title[1] ? `<span lang="en">${esc(title[0])}</span>` : bi(title, "span", "inline"));
    return `${back}<div class="poster"><article>
      <p class="num-line">${esc(doc.journal)}${doc.award ? ` <span class="award">${esc(doc.award)}</span>` : ""}</p>
      <h1 class="doc-title" lang="und">${esc(doc.title)}</h1>${doc.vi ? `<p class="vi-title" lang="vi">${esc(doc.vi)}</p>` : ""}
      ${doc.retracted ? bi(["*Retracted.* Do not use this article as evidence.", "*Đã bị rút.* Không dùng bài này làm bằng chứng."], "p", "columns missing") : ""}
      <dl class="facts">${facts.map(([name, value]) => `<div><dt>${bi(name, "span", "stack")}</dt><dd>${value}</dd></div>`).join("")}</dl>
      <p class="links doc-actions">${copies(entry)}${doc.channel === LIBRARY && isLocal() && !entry.own ? station.ownChooser(doc.key) : ""}${safeLink(original, bi(["Open the original", "Mở bài gốc"], "span", "inline"))}${doc.abstract.length || doc.sections.length ? `<button type="button" data-translate-doc>${bi(["Translate it here", "Dịch bài này"], "span", "inline")}</button>` : ""}<button type="button" data-talk>${bi(["Discuss", "Thảo luận"], "span", "inline")}</button><button type="button" data-cite-doc>${bi(["Copy the citation", "Chép trích dẫn"], "span", "inline")}</button>${doc.pmcid && doc.licence.open && doc.sections.length > 2 ? `<button type="button" data-make-lesson>${bi(["Make a CME lesson", "Soạn bài CME"], "span", "inline")}</button>` : ""}</p><div id="document-status" role="status"></div><div class="own-status" role="status"></div>${ui.relations().article(doc)}
      ${doc.note === "images_only" ? bi(["Only the *images* are shown here. Read the *text* on the original page.", "Ở đây chỉ hiện *hình ảnh*. Hãy đọc *phần chữ* tại trang gốc."], "p", "columns missing") : ""}
      ${doc.abstract.length ? `<section id="abstract">${bi(["Abstract", "Tóm tắt"], "h2", "stack")}${doc.abstract.map((part) => `<p lang="en">${part.heading ? `<b>${esc(part.heading)}.</b> ` : ""}${esc(part.text)}</p>`).join("")}</section>` : doc.sections.length ? "" : doc.problems.some((one) => one.provider !== "PMC") ? `<div class="columns none">${bi(["The abstract *could not be read* now: PubMed or Europe PMC did not answer this computer.", "Hiện *chưa lấy được* tóm tắt: PubMed hoặc Europe PMC không trả lời máy này."], "p", "stack")}<button type="button" class="button" data-open="${esc(doc.key)}">${bi(["Try again", "Thử lại"], "span", "inline")}</button></div>` : bi(["*No abstract found* for this article, as is usual for letters and comments.", "*Chưa thấy tóm tắt* của bài này, thường gặp ở thư và bài bình luận."], "p", "columns none")}
      ${doc.sections.map((part, i) => `<section id="part-${i}">${part.title ? `<h${Math.min(part.level + 1, 4)} lang="en">${esc(part.title)}</h${Math.min(part.level + 1, 4)}>` : ""}${part.blocks.map(block).join("")}${part.link ? `<p class="links">${safeLink(part.link, bi(["Read this part on the original page", "Đọc phần này tại trang gốc"], "span", "inline"))}</p>` : ""}</section>`).join("")}
      ${pictures.length > 1 ? `<section id="all-figures">${bi(["All figures", "Tất cả hình"], "h2", "stack")}<ul class="strip">${pictures.map(([figure, index]) => `<li><button type="button" class="shot" data-zoom="${index}" aria-label="${esc(figure.label)}"><img src="${esc(figure.image_url.startsWith("https://epos.") ? `${figure.image_url}?maxheight=300&maxwidth=300` : figure.image_url)}" alt="" loading="lazy" decoding="async"></button><span lang="en">${esc(figure.label)}</span></li>`).join("")}</ul></section>` : ""}
      ${doc.references.length ? `<section id="references">${bi(["References", "Tài liệu tham khảo"], "h2", "stack")}<ol class="sources" lang="en">${doc.references.map((ref) => `<li>${esc(ref.text)} ${ref.doi ? safeLink(`https://doi.org/${encodeURI(ref.doi)}`, "DOI") : ref.pmid ? safeLink(`https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(ref.pmid)}/`, "PubMed") : ""}</li>`).join("")}</ol></section>` : ""}
      </article>${parts.length ? `<nav class="parts" aria-label="${document.documentElement.lang === "en" ? "Sections" : "Các phần của bài"}">${bi(["Sections", "Các phần"], "h2", "stack")}<ul>${parts.map(([id, title]) => `<li><button type="button" data-part="${id}">${own(title)}</button></li>`).join("")}</ul></nav>` : ""}</div>`;
  }

  // -- Citations and lessons --------------------------------------------------------------

  const say = (pair) => { const node = byId("document-status"); if (node) node.innerHTML = bi(pair, "p", "columns"); };
  const copy = (text, done) => navigator.clipboard.writeText(text).then(() => say(done), () => say(["The browser blocked copying.", "Trình duyệt chặn sao chép."]));

  const citation = (doc) => `${doc.authors.slice(0, 6).join(", ")}${doc.authors.length > 6 ? ", et al" : ""}. ${doc.title.replace(/\.$/, "")}. ${doc.journal}${String(doc.journal).includes(doc.year) ? "" : `. ${doc.year}`}. ${doc.doi ? `https://doi.org/${doc.doi}` : doc.page || ""}`;

  const plainText = (doc) => [doc.title, ...doc.abstract.map((part) => (part.heading ? `${part.heading}: ${part.text}` : part.text)),
    ...doc.sections.flatMap((part) => [part.title, ...part.blocks.flatMap((one) => one.text || one.list || [])])].filter(Boolean).join("\n\n");

  const api = {
    page, load,
    // Opens the list on a filter, a search or a channel; other pages call this.
    show({ channel = LIBRARY, words = "", topic = "", kind = "", label = "", year = 0, pdf = false, free = false }) {
      const group = label && ["mod", "age", "org"].find((name) => label.startsWith({ mod: "MOD.", age: "AGE.", org: "ORG." }[name]));
      Object.assign(state, { channel, words, pdf, free, shown: PAGE, open: "", picked: { topic, kind, year: year ? String(year) : "", ...(group ? { [group]: label } : {}) } });
      byId("page-content").innerHTML = page();
      station.draw();
      window.scrollTo(0, 0);
      load();
      if (words) searchInside();
    },
    openArticle,
    click(target) {
      const at = (name) => target.closest(`[data-${name}]`);
      if (at("channel")) api.show({ channel: at("channel").dataset.channel });
      else if (at("facet")) {
        const { facet, value } = at("facet").dataset;
        Object.assign(state, { shown: PAGE, picked: { ...state.picked, ...(facet === "topic" ? { part: "" } : {}), [facet]: state.picked[facet] === value ? "" : value } });
        draw();
        const again = Array.from(document.querySelectorAll("[data-facet]")).find((node) => node.dataset.facet === facet && node.dataset.value === value);
        if (again) again.focus({ preventScroll: true });
      } else if (at("wide")) { state.wide[at("wide").dataset.wide] = !state.wide[at("wide").dataset.wide]; draw(); }
      else if (at("clear")) api.show({ channel: state.channel });
      else if (at("brief")) { state.brief = !state.brief; draw(); }
      else if (at("abstracts-again")) readAbstracts();
      else if (at("more-docs")) { state.shown += PAGE; draw(); }
      else if (at("export")) station.exportList(at("export"), matching().map((entry) => ({ title: entry.title, by: entry.authors, in: entry.in || names[state.channel][0], year: entry.year, doi: entry.doi || "", pmid: entry.pmid || "" })));
      else if (at("open")) {
        window.history.pushState({ ...window.history.state, doc: at("open").dataset.open, channel: state.channel }, "");
        openArticle(at("open").dataset.open);
      } else if (at("back")) { if (window.history.state && window.history.state.doc) window.history.back(); else api.close(); }
      else if (at("part")) byId(at("part").dataset.part).scrollIntoView();
      else if (at("zoom")) {
        const list = shownFigures();
        gallery.open(list.map(([, index]) => figureOf(index)), list.findIndex(([, index]) => index === Number(at("zoom").dataset.zoom)));
      } else if (at("talk")) ui.discuss({ kind: "document", ref: `${state.channel === LIBRARY ? "" : `${state.channel}:`}${article.key}`, title: article.title, link: article.page || (article.doi ? `https://doi.org/${encodeURI(article.doi)}` : ""), credit: citation(article), detail: "", image: "" });
      else if (at("translate-doc")) ui.translate(plainText(article));
      else if (at("cite-doc")) copy(citation(article), ["Copied.", "Đã chép."]);
      else if (at("make-lesson")) copy(ui.lessonRequest(article), ["Copied: the article with the *lesson form*. Paste it into *Claude*, then add the answer under *CME*, where its quotations are checked.", "Đã chép bài báo cùng *mẫu bài CME*. Hãy dán vào *Claude*, rồi thêm kết quả ở mục *CME*, nơi các câu trích sẽ được đối chiếu."]);
      else station.click(target);
    },
    leave() { Object.assign(state, { open: "" }); article = null; clearTimeout(timer); },
    close() { Object.assign(state, { open: "" }); article = null; byId("page-content").innerHTML = page(); station.draw(); load(); },
    input(field) {
      if (field.id === "documents-query") { Object.assign(state, { words: field.value, shown: PAGE }); searchInside(); draw(); }
      else if (field.id === "documents-pdf") { Object.assign(state, { pdf: field.checked, shown: PAGE }); draw(); }
      else if (field.id === "documents-free") { Object.assign(state, { free: field.checked, shown: PAGE }); draw(); }
      else station.input(field);
    },
    names, channelStatus: () => channels
  };

  // The browser's Back button leaves an article before it leaves the page.
  window.addEventListener("popstate", (event) => {
    if (!byId("documents")) return;
    const wanted = (event.state && event.state.doc) || "";
    if (wanted && wanted !== state.open) openArticle(wanted, event.state.channel);
    else if (!wanted && state.open) api.close();
  });

  return api;
};
