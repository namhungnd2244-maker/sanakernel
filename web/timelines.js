// Disease history: how practice changed, one dated milestone at a time, each with its source.
// The kernel decides what a view holds; this page only draws it and gives no recommendation.
window.SANA_TIMELINES = (ui) => {
  "use strict";

  const { bi, biHtml, esc, heading, section, rule, ask, safeLink, isLocal, connected, relations } = ui;

  const state = { id: "", view: "resident", entity: "" };
  let known = null, shown = null, problem = "", request = 0;

  const byId = (id) => document.getElementById(id);
  // Both languages of the export are plain text; an asterisk there is an asterisk.
  const pair = (text, tag = "span", cls = "inline") => biHtml(esc(text.en), text.vi ? esc(text.vi) : `${esc(text.en)} (chưa dịch)`, tag, cls);
  // English is the original. Where nobody has drafted a translation, the Vietnamese side says so.
  const drafted = (english, vietnamese, tag = "span", cls = "inline") =>
    biHtml(esc(english), vietnamese ? esc(vietnamese) : `${esc(english)} (chưa dịch)`, tag, cls);
  const day = (text) => String(text).split("-").reverse().join("/");
  const word = (value) => pair((shown.words || {})[value] || { en: value, vi: value });

  // -- One entry --------------------------------------------------------------------

  function source(ref) {
    const pubmed = /^\d+$/.test(ref.pmid || "") ? safeLink(`https://pubmed.ncbi.nlm.nih.gov/${ref.pmid}/`, `PMID ${esc(ref.pmid)}`) : "";
    const doi = ref.doi ? safeLink(`https://doi.org/${encodeURIComponent(ref.doi).replace(/%2F/g, "/")}`, `doi ${esc(ref.doi)}`) : "";
    const fix = ref.correction && typeof ref.correction === "object" ? ref.correction : null;
    const corrected = fix && (fix.pmid || fix.doi) ? ` ${bi(["corrected in", "có đính chính:"], "span", "inline")} ${esc(fix.pmid ? `PMID ${fix.pmid}` : `doi ${fix.doi}`)}` : "";
    return `<p class="origin"><span lang="en">${esc([ref.first_author, ref.title, ref.journal, ref.year].filter(Boolean).join(" · "))}</span> · ${[pubmed, doi].filter(Boolean).join(" · ")}${corrected}</p>`;
  }

  function cautions(entry) {
    const vi = entry.vi || {}, caveat = entry.population_caveat;
    const items = [["limitations", ["Limit:", "Hạn chế:"]], ["unverified", ["Not verified:", "Chưa kiểm chứng:"]]].flatMap(([name, label]) =>
      (entry[name] || []).map((text, place) => `<li><b>${bi(label, "span", "inline")}</b> ${drafted(text, (vi[name] || [])[place])}</li>`));
    return `${caveat ? `<div class="caution">${pair(caveat.label, "p", "columns")}${caveat.appraisal ? drafted(caveat.appraisal, vi.pediatric_appraisal, "p", "columns") : ""}</div>` : ""}
      ${entry.local_caveat ? `<div class="caution">${pair(entry.local_caveat, "p", "columns")}</div>` : ""}
      ${items.length ? `<ul class="claims">${items.join("")}</ul>` : ""}`;
  }

  function named(id) {
    const found = (known || []).find((item) => item.id === id);
    return found ? pair(found.title) : esc(id);
  }

  function standing(entry) {
    return `${entry.governance_status === "DRAFT" ? bi(["DRAFT", "BẢN NHÁP"], "span", "inline") : esc(entry.governance_status)}${entry.ai_assisted ? ` · ${bi(["AI-assisted", "có AI hỗ trợ"], "span", "inline")}` : ""}${entry.imported_from ? ` · ${bi(["shared with", "dùng chung với"], "span", "inline")} ${named(entry.imported_from)}` : ""} · ${esc(entry.id)}`;
  }

  function milestone(entry) {
    const vi = entry.vi || {};
    const later = entry.replaced_by.map((item, place) => drafted(item.title || item.id, (vi.replaced_by || [])[place])).join("; ");
    return `<li><time datetime="${esc(entry.event_date)}">${esc(day(entry.event_date))}</time>${drafted(entry.title, vi.title, "h3", "stack")}
      ${pair(entry.what_changed, "p", "columns")}${entry.status_note ? pair(entry.status_note, "p", "columns") : ""}${cautions(entry)}
      <p class="quiet">${pair(entry.milestone_status_label)}${later ? ` ${bi(["by", "bởi"], "span", "inline")} ${later}` : ""} · ${entry.entity_label ? pair(entry.entity_label) : esc(entry.entity)} · ${word(entry.milestone_type)} · ${word(entry.evidence_design)} · ${word(entry.evidence_population)} · ${bi(["certainty:", "độ chắc chắn:"], "span", "inline")} ${word(entry.certainty)}</p>
      ${entry.sources.map(source).join("")}<p class="origin">${standing(entry)}${entry.people_as_listed ? ` · ${esc(entry.people_as_listed.join(", "))}` : ""}</p></li>`;
  }

  function trend(entry) {
    const years = entry.source_years.join(", ");
    return `<li>${drafted(entry.title, (entry.vi || {}).title, "h3", "stack")}${pair(entry.statement, "p", "columns")}${cautions(entry)}
      ${bi([`Published ${years}; checked ${day(entry.as_of)}; review again by ${day(entry.review_due)}${entry.review_overdue ? " (overdue)" : ""}`, `Xuất bản ${years}; kiểm tra ngày ${day(entry.as_of)}; rà soát lại trước ${day(entry.review_due)}${entry.review_overdue ? " (quá hạn)" : ""}`], "p", "quiet columns")}
      <p class="quiet">${bi(["certainty:", "độ chắc chắn:"], "span", "inline")} ${word(entry.certainty)}</p>${entry.sources.map(source).join("")}<p class="origin">${standing(entry)}</p></li>`;
  }

  // -- The page -----------------------------------------------------------------------

  function list() {
    if (problem === "preview") return bi(["The histories appear when SANA Kernel runs on your computer.", "Lịch sử bệnh hiện khi SANA Kernel chạy trên máy của bạn."], "p", "columns none");
    if (problem) return bi(["This *could not be read*. Check that SANA Kernel is still running, then open this page again.", "*Không đọc được*. Hãy kiểm tra SANA Kernel còn đang chạy rồi mở lại trang này."], "p", "columns none");
    if (!known) return bi(["Reading the histories.", "Đang đọc lịch sử bệnh."], "p", "columns none");
    const side = document.documentElement.lang === "en" ? "en" : "vi";
    const sorted = [...known].sort((a, b) => a.title[side].localeCompare(b.title[side], side));
    return `<div class="history-list">${sorted.map((item) => `<button type="button" data-history="${esc(item.id)}"><strong>${pair(item.title, "span", "stack")}</strong><small>${bi([`${item.key} key milestones, ${item.all} in all`, `${item.key} mốc chính, tổng cộng ${item.all} mốc`], "span", "stack")}</small></button>`).join("")}</div>`;
  }

  const choice = (name, value, on, label) => `<button type="button" data-${name}="${esc(value)}" aria-pressed="${on}">${label}</button>`;

  function detail() {
    const full = shown.view === "specialist", types = Object.entries(shown.entities);
    const legend = Object.values(shown.status_legend).map((item) => `<li><b>${pair(item.label)}</b>: ${pair(item.meaning)}</li>`).join("");
    const parts = [section(full ? ["Milestones", "Các mốc"] : ["Key milestones", "Mốc chính"], `<ol class="history">${shown.milestones.map(milestone).join("")}</ol>`, [`${shown.milestones.length} milestones`, `${shown.milestones.length} mốc`])];
    if (full) {
      if (shown.trends.length) parts.push(section(["Trends", "Xu hướng"], `<ul class="history">${shown.trends.map(trend).join("")}</ul>`));
      if (shown.current_practice.length) parts.push(section(["Current practice, links only", "Thực hành hiện tại, chỉ liên kết"], `<ul class="history">${shown.current_practice.map((group) => `<li>${pair(group.topic, "h3", "stack")}${group.links.map(source).join("")}</li>`).join("")}</ul>`));
      if (shown.gaps.length) parts.push(section(["Gaps", "Khoảng trống"], `<ul class="claims">${shown.gaps.map((gap) => `<li>${pair(gap, "span", "columns")}</li>`).join("")}</ul>`));
    }
    return `<p class="links"><button type="button" data-history-back>${bi(["All diseases", "Tất cả bệnh"], "span", "inline")}</button></p>${pair(shown.title, "h2", "pair")}
      ${shown.content_status.banner ? pair(shown.content_status.banner, "p", "columns") : ""}${pair(shown.translation.notice, "p", "columns quiet")}${pair(shown.scope, "p", "columns quiet")}
      <div class="history-pick" role="group">${choice("history-view", "resident", !full, bi(["Key milestones (resident)", "Mốc chính (nội trú)"], "span", "inline"))}${choice("history-view", "specialist", full, bi(["Everything (specialist)", "Bản đầy đủ (chuyên gia)"], "span", "inline"))}</div>
      ${types.length > 1 ? `<div class="history-pick" role="group">${choice("history-entity", "", !shown.entity, bi(["All types", "Mọi loại"], "span", "inline"))}${types.map(([name, label]) => choice("history-entity", name, shown.entity === name, pair(label))).join("")}</div>` : ""}${relations().history(state.id, state.entity)}
      <details class="more"><summary>${bi(["What the labels mean", "Ý nghĩa các nhãn"], "span", "inline")}</summary><ul class="claims">${legend}</ul></details>${parts.join("")}`;
  }

  const panel = () => (state.id && !problem ? (shown ? detail() : bi(["Reading this history.", "Đang đọc lịch sử này."], "p", "columns none")) : list());

  function page() {
    return `${heading(["Disease history", "Lịch sử bệnh"], ["How practice came to be what it is, one *dated milestone* at a time, each with its *source*. It gives *no recommendation*.", "Vì sao thực hành ngày nay như vậy, qua từng *mốc thời gian* có *nguồn*. Trang này *không đưa ra khuyến cáo*."])}
      ${rule(["Draft, not for clinical use", "Bản nháp, không dùng cho lâm sàng"], ["These records were *drafted with AI* and no doctor has reviewed them. Check each source before relying on it.", "Các bản ghi này được *soạn với AI*, chưa có bác sĩ thẩm định. Hãy kiểm tra từng nguồn trước khi dựa vào."])}
      <div id="history-body" aria-live="polite">${panel()}</div>`;
  }

  const draw = () => { const node = byId("history-body"); if (node) node.innerHTML = panel(); };

  async function load() {
    const mine = ++request;
    problem = "";
    await connected();
    if (mine !== request) return;
    if (!isLocal()) problem = "preview";
    else {
      try {
        if (!known) {
          const response = await ask("timelines");
          if (!response.ok) throw new Error("refused");
          known = (await response.json()).timelines;
        }
        if (state.id) {
          const response = await ask(`timeline?${new URLSearchParams(state)}`);
          if (!response.ok) throw new Error("refused");
          const result = await response.json();
          if (mine === request) shown = result;
        }
      } catch {
        if (mine === request) problem = "failed";
      }
    }
    if (mine === request) draw();
  }

  return {
    page, load,
    at: () => (state.entity ? `${state.id}/${state.entity}` : state.id),
    // Opens one history, or one type of tumour in it: "peds-mediastinal-tumour/lymphoma".
    show(name) {
      const [id, entity = ""] = name.split("/");
      Object.assign(state, { id, entity });
      shown = null;
      draw();
      load();
    },
    click(target) {
      const at = (name) => target.closest(`[data-${name}]`);
      const moved = at("history-back") || at("history");
      if (at("history-back")) state.id = "";
      else if (at("history")) Object.assign(state, { id: at("history").dataset.history, entity: "" });
      else if (at("history-view")) state.view = at("history-view").dataset.historyView;
      else if (at("history-entity")) state.entity = at("history-entity").dataset.historyEntity;
      else return;
      if (moved) {
        shown = null;
        draw();
        byId("history-body").scrollIntoView();
      }
      load();
    }
  };
};
