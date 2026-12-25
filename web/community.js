// Community knowledge station: a reading library by topic, and proposals from readers.
// app.js loads it with the shared helpers. Every value from the library or the inbox
// comes from outside, so it is escaped before it joins the page.
window.SANA_COMMUNITY = (ui) => {
  "use strict";

  const { bi, notice, esc, fold, section, rule, heading, refresh, analyse, ask, isLocal, connected } = ui;

  const state = { topic: "", part: "", kind: "", words: "", shown: 25, form: "source" };
  let library = null, problem = "", loading = false, tried = false, proposals = [];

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
  const statuses = { PROPOSED: ["Waiting", "Đang chờ"], ACCEPTED: ["Accepted for work", "Nhận để xử lý"], DECLINED: ["Not taken", "Không nhận"] };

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
  async function load() {
    if (tried) return;
    tried = loading = true;
    try {
      await connected();
      if (isLocal()) {
        const response = await ask("library");
        const result = await response.json();
        if (response.ok) library = prepare(result);
        else problem = result.error;
        const inbox = await ask("proposals");
        if (inbox.ok) proposals = (await inbox.json()).proposals;
      } else {
        await new Promise((resolve) => {
          const script = document.createElement("script");
          script.src = "./library.js";
          script.onload = script.onerror = resolve;
          document.head.append(script);
        });
        if (window.SANA_LIBRARY) library = prepare(window.SANA_LIBRARY);
      }
    } catch {
      problem = "sana-web";
    }
    loading = false;
    refresh();
  }

  const topicOf = (code) => library.topics.find((topic) => topic.code === code);

  function matching() {
    const words = fold(state.words).split(/\s+/).filter(Boolean);
    const topic = state.topic && topicOf(state.topic);
    return (topic ? topic.items : library.items).filter((item) =>
      (!state.kind || item.kind === state.kind) &&
      (!topic || state.part === "" || item.at.some((place) => place[0] === topic.index && place[1] === Number(state.part))) &&
      words.every((word) => item.text.includes(word)));
  }

  function reference(item) {
    const link = item.doi ? `https://doi.org/${encodeURI(item.doi)}` : item.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(item.pmid)}/` : "";
    const title = link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a>` : esc(item.title);
    const facts = [item.by, item.in, item.year].filter(Boolean).map(esc).join(" · ");
    const labels = [...item.mod, ...item.age].map((code) => library.labels[code] || [code, code]);
    return `<li class="ref"><div class="ref-title"><h3 lang="und">${title}</h3>${item.vi ? `<p lang="vi">${esc(item.vi)}</p>` : ""}</div>
      <p class="quiet">${facts}</p>
      <p class="ref-foot">${bi(kinds[item.kind], "b", "inline")}${labels.map((pair) => bi(pair, "span", "inline")).join("")}
      ${item.doi ? `<button type="button" data-analyse="${esc(item.doi)}">${bi(["Abstract and figures", "Tóm tắt và hình ảnh"], "span", "inline")}</button>` : ""}</p></li>`;
  }

  // The full list appears only inside a topic or for a search.
  function results() {
    if (!state.topic && !state.words) return "";
    const found = matching();
    if (!found.length) return bi(["Nothing in this library matches. That does *not* mean no evidence exists.", "Không có mục nào khớp trong thư viện này. Điều đó *không* có nghĩa là không có bằng chứng."], "p", "columns none");
    const more = found.length - state.shown;
    return `${bi([`${found.length} sources, by study type and then newest first.`, `${found.length} nguồn, xếp theo loại nghiên cứu, mới nhất trước.`], "p", "columns quiet")}
      <ul class="refs">${found.slice(0, state.shown).map(reference).join("")}</ul>
      ${more > 0 ? `<button class="button" type="button" data-more>${bi([`Show ${Math.min(more, 25)} more`, `Xem thêm ${Math.min(more, 25)}`], "span", "inline")}</button>` : ""}`;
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
      ${bi(topic.name, "h2", "pair topic-name")}
      <div class="evidence">${Object.entries(kinds).filter(([kind]) => topic.count(kind)).map(([kind, name]) =>
        `<button type="button" data-kind="${kind}" aria-pressed="${state.kind === kind}">${bi(name, "span", "stack")}${bar(topic.count(kind), most)}<b>${topic.count(kind)}</b></button>`).join("")}</div>
      ${missing.length ? `<aside class="gaps">${bi(["What this list still lacks", "Danh sách này còn thiếu"], "h3", "pair")}${missing.map((pair) => bi(pair, "p", "pair")).join("")}
        <button class="button" type="button" data-form="source">${bi(["Suggest an article", "Đề xuất bài báo"], "span", "inline")}</button></aside>` : ""}`;
  }

  function searchBox(topic) {
    return `<form class="tool" id="library-form">
      <label for="library-query">${bi(["Search titles, authors, journals, in either language", "Tìm theo tên bài, tác giả, tạp chí, bằng tiếng Anh hoặc tiếng Việt"], "span", "inline")}</label>
      <input id="library-query" type="search" autocomplete="off" value="${esc(state.words)}" placeholder="vien ruot thua sieu am">
      ${topic ? `<label for="library-part">${bi(["Part of the topic", "Mục trong chủ đề"], "span", "inline")}</label>
      <select id="library-part"><option value="">${esc("Tất cả · All")}</option>${topic.parts.map((part, i) => `<option value="${i}"${state.part === String(i) ? " selected" : ""}>${esc(part)}</option>`).join("")}</select>` : ""}
    </form>`;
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

  function page() {
    const head = heading(["Community knowledge station", "Trạm tri thức cộng đồng"], ["Find pediatric imaging literature *by topic*, see what is *missing*, and help fill the gaps.", "Tìm tài liệu chẩn đoán hình ảnh nhi khoa *theo chủ đề*, thấy chỗ *còn thiếu* và cùng bổ sung."]);
    if (!library) {
      load();
      if (loading) return head + bi(["Opening the library.", "Đang mở thư viện."], "p", "columns none");
      return `${head}${section(["The library is not connected", "Chưa kết nối thư viện"], problem ? `<p class="quiet">${esc(problem)}</p>` : "", ["The station reads your *PRKI-NETWORK* registry. Start sana-web with --library and the path to its database.", "Trạm đọc sổ đăng ký *PRKI-NETWORK* của bạn. Hãy chạy sana-web với --library và đường dẫn đến cơ sở dữ liệu."])}
        ${section(["Contribute", "Đóng góp"], proposalForm())}`;
    }
    const topic = state.topic && topicOf(state.topic);
    return `${topic ? `<div class="block">${topicView(topic)}</div>` : head}
      ${searchBox(topic)}
      <div id="library-results" aria-live="polite">${results()}</div>
      ${topic ? "" : section(["Topics", "Chủ đề"], directory(), [`${library.items.length} sources from the PRKI-NETWORK registry. The bar shows how many each topic holds.`, `${library.items.length} nguồn từ sổ đăng ký PRKI-NETWORK. Thanh ngang cho biết số nguồn của mỗi chủ đề.`])}
      <div id="contribute">${section(["Contribute", "Đóng góp"], proposalForm(), topic ? [`About: ${topic.name[0]}.`, `Về chủ đề: ${topic.name[1]}.`] : null)}</div>
      ${section(["Proposals from the community", "Đề xuất của cộng đồng"], `<div id="proposal-list">${proposalList()}</div>`, ["Unverified. Accepting a proposal means someone will *work on it*, not that it is *approved knowledge*.", "Chưa được xác minh. Nhận một đề xuất nghĩa là sẽ có người *xử lý*, không phải *tri thức đã phê duyệt*."])}
      ${rule(["A reading list, not medical advice", "Danh mục đọc, không phải lời khuyên y khoa"], ["For *imaging professionals*. Topic labels and Vietnamese titles were made *automatically* and have not been reviewed. Open the original before you rely on it.", "Dành cho *người làm chẩn đoán hình ảnh*. Nhãn chủ đề và tên bài tiếng Việt được tạo *tự động*, chưa thẩm định. Hãy mở bản gốc trước khi sử dụng."])}`;
  }

  // Widths are set through the DOM: the content policy refuses inline style attributes.
  function draw() {
    document.querySelectorAll(".bar i").forEach((node) => { node.style.width = `${node.dataset.width}%`; });
  }

  const update = () => { document.getElementById("library-results").innerHTML = results(); };

  return {
    page, draw,
    click(target) {
      const topic = target.closest("[data-topic]"), kind = target.closest("[data-kind]"), form = target.closest("[data-form]"), article = target.closest("[data-analyse]");
      if (topic) {
        Object.assign(state, { topic: topic.dataset.topic, part: "", kind: "", words: "", shown: 25 });
        refresh(true);
      } else if (kind) {
        Object.assign(state, { kind: state.kind === kind.dataset.kind ? "" : kind.dataset.kind, shown: 25 });
        document.querySelectorAll("[data-kind]").forEach((node) => node.setAttribute("aria-pressed", String(node.dataset.kind === state.kind)));
        update();
      } else if (target.closest("[data-more]")) {
        state.shown += 25;
        update();
      } else if (form) {
        document.getElementById("contribute").scrollIntoView();
        document.getElementById("proposal-subject").focus({ preventScroll: true });
      } else if (article) analyse(article.dataset.analyse);
    },
    input({ id, name, value }) {
      if (id === "library-query") Object.assign(state, { words: value, shown: 25 });
      else if (id === "library-part") Object.assign(state, { part: value, shown: 25 });
      else {
        if (name === "proposal-kind") {
          state.form = value;
          const labels = document.querySelectorAll("#proposal-form > label");
          labels[0].innerHTML = bi(forms[value].subject, "span", "inline");
          labels[1].innerHTML = bi(forms[value].detail, "span", "inline");
        }
        return;
      }
      update();
    },
    submit(id) { if (id === "proposal-form") send(); }
  };
};
