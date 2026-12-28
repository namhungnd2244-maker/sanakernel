// The overview dashboard: what this installation holds. Only counted numbers are shown;
// what cannot be counted says so. Each figure leads to the page behind it.
window.SANA_DASHBOARD = (ui) => {
  "use strict";

  const { bi, biHtml, esc, section, ask, isLocal, station, lessons, templates, TERMS } = ui;

  const number = (value) => `<span class="bi num"><span lang="en">${value.toLocaleString("en-US")}</span><span lang="vi">${value.toLocaleString("vi-VN")}</span></span>`;
  const sum = (counts) => Object.values(counts || {}).reduce((total, value) => total + value, 0);
  const unknown = ["not available here", "không có ở đây"];

  let held = null, timer = 0;

  async function load() {
    const data = await station.load();
    if (isLocal()) {
      try {
        const response = await ask("overview");
        if (response.ok) held = await response.json();
      } catch { /* The library figures still show. */ }
    }
    return data;
  }

  // -- Numbers ----------------------------------------------------------------

  function figures({ library, shelf }) {
    const items = library ? library.items : [];
    const kind = (name) => items.filter((item) => item.kind === name).length;
    const status = held && held.shelf ? held.shelf : shelf && shelf.status;
    const knowledge = held && held.knowledge;
    const official = knowledge ? (knowledge.APPROVED_REFERENCE || 0) + (knowledge.CLINICALLY_APPROVED || 0) : 0;
    const taxonomy = Object.entries(TERMS).filter(([key]) => key !== "clinical").reduce((total, [, group]) => total + group.terms.length, 0);
    return {
      items, kind, status, knowledge, official, taxonomy, library,
      topics: library ? library.topics.filter((topic) => topic.code !== "VN") : [],
      proposals: held && held.proposals, pictures: held && held.figures, channels: held && held.channels.length ? held.channels : null, remarks: held && held.remarks,
      lessons: { held: held && held.lessons ? held.lessons.held : lessons().length, passed: held && held.lessons ? held.lessons.passed : null },
      clinical: TERMS.clinical.terms.length
    };
  }

  function tile(value, name, detail, go) {
    return `<button type="button" class="tile" ${go}><strong>${value === null ? "—" : number(value)}</strong>${bi(name, "span", "stack")}<small>${bi(detail, "span", "stack")}</small></button>`;
  }

  // While the shelf is still being filled, its numbers are not final, and the page says so.
  function pdfDetail(status) {
    if (!isLocal()) return ["open licence confirmed", "đã xác nhận giấy phép mở"];
    const [step, count] = (status.activity || "").split(" ");
    if (step === "licence") return [`still checking: ${count}`, `đang kiểm tra: ${count}`];
    if (step === "pdf") return [`saving: ${count}`, `đang lưu: ${count}`];
    return [`${status.saved} saved on this computer`, `${status.saved} bài đã lưu trên máy`];
  }

  function tiles(f) {
    const waiting = f.proposals ? f.proposals.PROPOSED || 0 : 0;
    const channelled = (name) => (f.channels ? f.channels.reduce((total, channel) => total + channel[name], 0) : 0);
    const filling = f.channels && f.channels.some((channel) => channel.activity);
    const pictures = f.status && f.status.figures !== undefined ? f.status.figures + channelled("figures") : null;
    return `<div class="tiles">
      ${tile(f.library ? f.items.length : null, ["References", "Tài liệu tham khảo"], f.library ? [`in ${f.topics.length} topics`, `trong ${f.topics.length} chủ đề`] : ["library not connected", "chưa kết nối thư viện"], 'data-go="documents"')}
      ${tile(f.channels ? channelled("entries") : null, ["In reference channels", "Trong các kênh tham khảo"], f.channels ? (filling ? ["still being read", "đang đọc thêm"] : [`${f.channels.length} channels`, `${f.channels.length} kênh`]) : unknown, 'data-open-channel="pedrad"')}
      ${tile(f.lessons.held, ["CME lessons", "Bài học CME"], f.lessons.passed === null ? ["no credit awarded", "không cấp tín chỉ"] : [`${f.lessons.passed} passed by you`, `bạn đã đạt ${f.lessons.passed} bài`], 'data-go="cme"')}
      ${tile(pictures, ["Figures", "Hình ảnh"], pictures === null ? unknown : ["with source and licence", "kèm nguồn và giấy phép"], 'data-go="figures"')}
      ${tile(f.status ? f.status.found : null, ["Open PDFs", "PDF mở"], f.status ? pdfDetail(f.status) : unknown, 'data-filter-pdf')}
      ${tile(f.remarks ? sum(f.remarks) : null, ["Comments", "Bình luận"], f.remarks ? [`${waiting} proposals waiting`, `${waiting} đề xuất đang chờ`] : unknown, 'data-go="discussion"')}
    </div>`;
  }

  // -- Charts: one hue, every bar labelled, every bar opens its list ------------

  function bars(title, entries) {
    const most = Math.max(1, ...entries.map((entry) => entry.value));
    return `<div class="panel">${bi(title, "h3", "stack")}<div class="bars">${entries.filter((entry) => entry.value).map((entry) =>
      `<button type="button" ${entry.go}>${bi(entry.name, "span", "stack")}<span class="bar" aria-hidden="true"><i data-width="${Math.max(1, Math.round(100 * entry.value / most))}"></i></span><b>${number(entry.value)}</b></button>`).join("")}</div></div>`;
  }

  function years(items) {
    const last = Math.max(...items.map((item) => item.year || 0)), first = last - 17;
    const count = (test) => items.filter((item) => item.year && test(item.year)).length;
    const columns = [{ year: first, sign: "&lt;", value: count((year) => year < first), go: "disabled" },
      ...Array.from({ length: 18 }, (_, i) => first + i).map((year) => ({ year, sign: "", value: count((y) => y === year), go: `data-filter-year="${year}"` }))];
    const most = Math.max(...columns.map((column) => column.value));
    // The century is dropped on a narrow screen, where only the last two digits fit.
    return `<div class="panel wide">${bi(["Year of publication", "Năm xuất bản"], "h3", "stack")}<div class="columns-chart">${columns.map(({ year, sign, value, go }) =>
      `<button type="button" ${go} title="${sign}${year}: ${value}"><span>${sign}<em>${String(year).slice(0, 2)}</em>${String(year).slice(2)}</span> <b>${value}</b><i data-height="${Math.round(100 * value / most)}"></i></button>`).join("")}</div></div>`;
  }

  // The channels stand beside the library, each with its own list.
  function channelPanel(f) {
    if (!f.channels) return "";
    const titles = { pedrad: ["Pediatric Radiology", "Pediatric Radiology"], epos: ["ECR EPOS posters", "Poster ECR EPOS"], radiographics: ["RadioGraphics", "RadioGraphics"], assistant: ["Radiology Assistant", "Radiology Assistant"], cirse: ["CIRSE, paediatric intervention", "CIRSE, can thiệp nhi"] };
    return section(["Reference channels", "Kênh tham khảo"], `<div class="panels">${bars(["Articles and posters", "Bài báo và poster"], f.channels.map((channel) => ({ name: titles[channel.id] || [channel.name, channel.name], value: channel.entries, go: `data-open-channel="${esc(channel.id)}"` })))}
      ${bars(["Figures you can browse", "Hình xem được"], f.channels.map((channel) => ({ name: titles[channel.id] || [channel.name, channel.name], value: channel.figures, go: `data-open-channel="${esc(channel.id)}"` })))}</div>`, ["Each channel shows as much as its owner *allows*. New entries are looked for *by themselves* every month.", "Mỗi kênh hiển thị trong phạm vi chủ sở hữu *cho phép*. Bài mới được *tự động* tìm mỗi tháng."]);
  }

  function charts(f) {
    if (!f.library) return "";
    const label = (code) => f.library.labels[code];
    const byLabel = (field, prefix) => Object.keys(f.library.labels).filter((code) => code.startsWith(prefix))
      .map((code) => ({ name: label(code), value: f.items.filter((item) => item[field].includes(code)).length, go: `data-filter-label="${esc(code)}"` }))
      .sort((a, b) => b.value - a.value);
    return section(["The library in figures", "Thư viện qua các con số"], `<div class="panels">
      ${years(f.items)}
      ${bars(["Type of study", "Loại nghiên cứu"], Object.entries(station.kinds).map(([code, name]) => ({ name, value: f.kind(code), go: `data-filter-kind="${code}"` })))}
      ${bars(["Age group", "Nhóm tuổi"], byLabel("age", "AGE."))}
      ${bars(["Imaging technique", "Kỹ thuật hình ảnh"], byLabel("mod", "MOD."))}
      ${bars(["Body region", "Vùng cơ thể"], byLabel("org", "ORG."))}
    </div>`, ["Press any bar to see its articles. One article can count in *several* groups; articles without a label are left out.", "Bấm vào thanh bất kỳ để xem các bài tương ứng. Một bài có thể nằm trong *nhiều* nhóm; bài chưa có nhãn không được tính."]);
  }

  // -- What needs attention -----------------------------------------------------

  function attention(f) {
    const found = [];
    const add = (count, text, go, label) => { if (count) found.push({ count, text, go, label }); };
    if (f.library) {
      const bare = f.topics.filter((topic) => !topic.count("guideline"));
      add(bare.length, [`topics have no guideline yet: ${bare.map((topic) => topic.name[0]).join("; ")}.`, `chủ đề chưa có khuyến cáo nào: ${bare.map((topic) => topic.name[1]).join("; ")}.`], bare.length ? `data-open-topic="${esc(bare[0].code)}"` : "", ["Open the first", "Mở chủ đề đầu tiên"]);
      add(f.items.filter((item) => item.vi).length, ["Vietnamese titles were translated by machine and wait for a reviewer.", "tên bài tiếng Việt do máy dịch, đang chờ người thẩm định."], 'data-go="documents"', ["Open the library", "Mở thư viện"]);
      const bareLinks = f.items.filter((item) => !item.doi && !item.pmid).length;
      add(bareLinks, ["references have no DOI or PubMed number, so they cannot be checked.", "tài liệu chưa có DOI hoặc mã PubMed nên chưa kiểm tra được."], "", null);
      if (f.library.excerpts === 0) found.push({ count: 0, text: ["sources may be quoted in knowledge records: no rights batch in PRKI-NETWORK is signed yet.", "nguồn được phép trích đoạn: chưa lô giấy phép nào trong PRKI-NETWORK được ký."], go: "", label: null });
    }
    const notices = f.status && f.status.notices;
    if (notices) add(sum(notices), ["articles were retracted or questioned by their journal.", "bài đã bị rút hoặc bị tạp chí cảnh báo."], 'data-go="documents"', ["Open the library", "Mở thư viện"]);
    if (f.knowledge && !f.official) found.push({ count: 0, text: ["approved knowledge records. Everything else here is a *reading list*, not reviewed knowledge.", "bản ghi tri thức đã phê duyệt. Mọi nội dung khác ở đây là *danh mục đọc*, chưa phải tri thức đã thẩm định."], go: 'data-go="desk"', label: ["Write the first", "Soạn bản đầu tiên"] });
    add(f.proposals ? f.proposals.PROPOSED || 0 : 0, ["proposals wait for a steward.", "đề xuất đang chờ người quản lý tri thức."], 'data-go="discussion"', ["Open", "Mở"]);
    if (!found.length) return "";
    return section(["Needs attention", "Cần chú ý"], `<ul class="todo">${found.map((entry) => `<li><strong>${number(entry.count)}</strong>${bi(entry.text, "p", "columns")}${entry.go ? `<button type="button" class="button" ${entry.go}>${bi(entry.label, "span", "inline")}</button>` : ""}</li>`).join("")}</ul>`);
  }

  // -- Everything, line by line ---------------------------------------------------

  function inventory(f) {
    const states = (counts, names) => Object.entries(counts).map(([code, value]) => [value, names[code] || [code, code]]);
    const say = (parts, side) => parts.map(([value, name]) => `${value} ${name[side]}`).join(", ");
    const statusNames = {
      DRAFT: ["draft", "bản nháp"], EVIDENCE_REVIEWED: ["reviewed", "đã thẩm định"], LOCAL_VALIDATION_REQUIRED: ["to validate locally", "cần kiểm chứng tại chỗ"], APPROVED_REFERENCE: ["approved", "đã phê duyệt"],
      CLINICALLY_APPROVED: ["for clinical use", "dùng lâm sàng"], SUPERSEDED: ["replaced", "đã thay thế"], RETIRED: ["retired", "ngừng dùng"], SOURCE_VERIFIED: ["source verified", "đã xác minh nguồn"],
      SCIENTIFICALLY_REVIEWED: ["reviewed", "đã thẩm định"], RIGHTS_CLEARED: ["rights cleared", "đã rõ bản quyền"], PROPOSED: ["waiting", "đang chờ"], ACCEPTED: ["accepted", "đã nhận"], DECLINED: ["not taken", "không nhận"]
    };
    const counted = (counts, none) => {
      if (!counts) return [null, unknown];
      const parts = states(counts, statusNames);
      return [sum(counts), parts.length ? [say(parts, 0), say(parts, 1)] : none];
    };
    const gigabytes = f.status ? (f.status.bytes / 1e9).toFixed(1) : "0";
    const [records, recordState] = counted(f.knowledge, ["none yet", "chưa có"]);
    const [pictures, pictureState] = counted(f.pictures, ["none yet", "chưa có"]);
    const [proposals, proposalState] = counted(f.proposals, ["none yet", "chưa có"]);
    const parts = f.library ? f.library.topics.reduce((total, topic) => total + topic.parts.length, 0) : 0;
    const lines = [
      ["documents", ["References", "Tài liệu tham khảo"], f.library ? f.items.length : null, f.library ? ["reading list with links to the originals", "danh mục đọc, dẫn đến bản gốc"] : ["library not connected", "chưa kết nối thư viện"]],
      ["documents", ["Topics and sub-topics", "Chủ đề và mục nhỏ"], f.library ? f.library.topics.length + parts : null, f.library ? [`${f.library.topics.length} topics, ${parts} sub-topics`, `${f.library.topics.length} chủ đề, ${parts} mục nhỏ`] : ["library not connected", "chưa kết nối thư viện"]],
      ["documents", ["Open-access PDFs", "PDF truy cập mở"], f.status ? f.status.found : null, f.status ? (isLocal() ? [`${f.status.saved} saved here, ${gigabytes} GB`, `${f.status.saved} bài đã lưu, ${gigabytes} GB`] : ["Creative Commons licence confirmed twice", "giấy phép Creative Commons được xác nhận hai lần"]) : unknown],
      ["documents", ["Articles searchable inside", "Bài tìm được trong nội dung"], f.status && f.status.searchable !== undefined ? f.status.searchable : null, f.status && f.status.searchable !== undefined ? ["full text, on this computer only", "toàn văn, chỉ trên máy này"] : unknown],
      ["figures", ["Figures to browse", "Hình xem được"], f.status && f.status.figures !== undefined ? f.status.figures : null, f.status && f.status.figures !== undefined ? ["from the open articles, shown from PMC", "từ các bài mở, hiển thị từ PMC"] : unknown],
      ["documents", ["Entries in the reference channels", "Mục trong các kênh tham khảo"], f.channels ? f.channels.reduce((total, channel) => total + channel.entries, 0) : null, f.channels ? ["Pediatric Radiology, ECR EPOS, RadioGraphics, Radiology Assistant, CIRSE", "Pediatric Radiology, ECR EPOS, RadioGraphics, Radiology Assistant, CIRSE"] : unknown],
      ["cme", ["CME lessons", "Bài học CME"], f.lessons.held, ["drafted with AI, not reviewed, no credit", "soạn với AI, chưa thẩm định, không cấp tín chỉ"]],
      ["reports", ["Report templates", "Mẫu kết quả"], templates(), ["drafted with AI, not reviewed", "soạn với AI, chưa thẩm định"]],
      ["timelines", ["Disease histories", "Lịch sử bệnh"], held ? held.timelines : null, held ? ["drafted with AI, not reviewed", "soạn với AI, chưa thẩm định"] : unknown],
      ["discussion", ["Comments", "Bình luận"], f.remarks ? sum(f.remarks) : null, f.remarks ? ["kept on this computer", "lưu trên máy này"] : unknown],
      ["desk", ["Knowledge records", "Bản ghi tri thức"], records, recordState],
      ["figures", ["Figure records", "Hồ sơ hình ảnh"], pictures, pictureState],
      ["discussion", ["Community proposals", "Đề xuất của cộng đồng"], proposals, proposalState],
      ["terms", ["Clinical terms", "Thuật ngữ lâm sàng"], f.clinical, ["drafted with AI, not reviewed", "soạn với AI, chưa thẩm định"]],
      ["terms", ["Classification codes", "Mã phân loại"], f.taxonomy, ["fields, ages, techniques, regions and roles", "lĩnh vực, tuổi, kỹ thuật, vùng cơ thể và vai trò"]],
      ["governance", ["Governance standard (D2)", "Quy chế quản trị (D2)"], window.SANA_GOVERNANCE.sections.reduce((total, part) => total + part.rules.length, 0), [`rules, draft ${window.SANA_GOVERNANCE.version}, not in force`, `quy tắc, bản thảo ${window.SANA_GOVERNANCE.version}, chưa có hiệu lực`]]
    ];
    return section(["Full inventory", "Kiểm kê đầy đủ"], `<table class="inventory"><thead><tr><th>${bi(["What", "Nội dung"], "span", "inline")}</th><th>${bi(["How many", "Số lượng"], "span", "inline")}</th><th>${bi(["State", "Tình trạng"], "span", "inline")}</th></tr></thead><tbody>${lines.map(([go, name, value, state]) =>
      `<tr><th scope="row"><button type="button" class="plain" data-go="${go}">${bi(name, "span", "stack")}</button></th><td><b>${value === null ? "—" : number(value)}</b></td><td>${bi(state, "span", "stack")}</td></tr>`).join("")}</tbody></table>
      ${biHtml(`${f.library ? `Library read on ${esc(f.library.read_at.slice(0, 10))}. ` : ""}${held ? `SANA Kernel ${esc(held.version)}, Apache-2.0.` : ""}`, `${f.library ? `Thư viện đọc ngày ${esc(f.library.read_at.slice(0, 10))}. ` : ""}${held ? `SANA Kernel ${esc(held.version)}, giấy phép Apache-2.0.` : ""}`, "p", "columns quiet")}`);
  }

  function dashboard(data) {
    const f = figures(data);
    return { head: tiles(f), body: `${channelPanel(f)}${inventory(f)}${charts(f)}${attention(f)}` };
  }

  function draw() {
    document.querySelectorAll("[data-width]").forEach((node) => { node.style.width = `${node.dataset.width}%`; });
    document.querySelectorAll("[data-height]").forEach((node) => { node.style.height = `${node.dataset.height}%`; });
  }

  return {
    // Called after the overview is drawn; fills it when the numbers are in.
    async fill() {
      clearTimeout(timer);
      const { head, body } = dashboard(await load());
      const top = document.getElementById("dashboard-head"), rest = document.getElementById("dashboard-body");
      if (!top || !rest) return;
      // eslint-disable-next-line no-unsanitized/property -- built above; every outside value is escaped
      top.innerHTML = head;
      // eslint-disable-next-line no-unsanitized/property -- built above; every outside value is escaped
      rest.innerHTML = body;
      draw();
      if (held && (held.shelf && held.shelf.activity || held.channels.some((channel) => channel.activity))) timer = setTimeout(() => this.fill(), 15000);
    }
  };
};
