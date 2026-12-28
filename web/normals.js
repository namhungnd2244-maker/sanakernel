// Normal measurements by age, height and sex. What is typed here stays on the page.
window.SANA_NORMALS_PANEL = (ui) => {
  "use strict";

  const { bi, esc, safeLink, usedBy } = ui;

  const DATA = window.SANA_NORMALS;
  const state = { open: false, years: "", months: "", height: "", sex: "", measured: {} };
  let shown = null, also = [];
  const wanted = () => DATA.filter((measure) => !shown || measure.exams.includes(shown) || also.includes(measure.id));

  const number = (text) => { const value = parseFloat(String(text).replace(",", ".")); return Number.isFinite(value) && value >= 0 ? value : null; };
  const age = () => { const years = number(state.years), months = number(state.months); return years === null && months === null ? null : (years || 0) + (months || 0) / 12; };
  const both = (value, digits) => { const text = value.toFixed(digits); return [text, text.replace(".", ",")]; };
  const join = (parts) => [0, 1].map((side) => parts.map((part) => (Array.isArray(part) ? part[side] : part)).join(""));

  // The rows for this child: by height where the study has it, else by age. Without a sex, both are shown.
  function rows(measure) {
    const values = { height: number(state.height), age: age() };
    for (const table of measure.tables || []) {
      const value = values[table.by];
      if (value === null) continue;
      const found = table.rows.filter(([from, to]) => (table.upto ? value <= to && (value > from || from === 0) : value >= from && value < to));
      const sexed = found.filter((row) => typeof row[2] !== "string" || !state.sex || row[2] === state.sex);
      if (sexed.length) return sexed.map((row) => (typeof row[2] === "string" ? { by: table.by, from: row[0], to: row[1], sex: row[2], values: row.slice(3) } : { by: table.by, from: row[0], to: row[1], sex: "", values: row.slice(2) }));
    }
    return [];
  }

  const span = (row) => {
    if (row.by === "height") return row.to > 200 && row.from >= 200 ? ["200 cm or taller", "từ 200 cm"] : [`height ${row.from} to ${row.to} cm`, `chiều cao ${row.from} đến ${row.to} cm`];
    const months = row.to <= 1.01 && !(row.from === 0 && row.to > 0.99), size = months ? 12 : 1, text = (value) => both(value * size, Number.isInteger(Math.round(value * size * 100) / 100) ? 0 : 1);
    return join([["age ", "từ "], text(row.from), [" to ", " đến "], text(row.to), months ? [" months", " tháng"] : [" years", " tuổi"]]);
  };

  // Below, inside or above the published range. For a mean and its spread the reader compares by eye.
  function verdict(measure) {
    const value = number(state.measured[measure.id] || ""), found = rows(measure);
    if (value === null || measure.kind !== "range" || !found.length) return "";
    const low = Math.min(...found.map((row) => row.values[0])), high = Math.max(...found.map((row) => row.values[2]));
    return value < low ? bi(["*Below* the range", "*Thấp hơn* khoảng này"], "span", "inline out") : value > high ? bi(["*Above* the range", "*Cao hơn* khoảng này"], "span", "inline out") : bi(["Within the range", "Trong khoảng này"], "span", "inline");
  }

  function line(measure, row) {
    const sex = row.sex ? (row.sex === "m" ? ["Boy: ", "Nam: "] : ["Girl: ", "Nữ: "]) : "";
    const digits = measure.digits, [first, second, third] = row.values;
    const text = measure.kind === "range" ? join([sex, "*", both(first, digits), [" to ", " đến "], both(third, digits), ` ${measure.unit}*`, [", middle ", ", ở giữa "], both(second, digits)])
      : join(["*", both(first, digits), " ± ", both(second, digits), ` ${measure.unit}*`, [", mean and standard deviation", ", trung bình và độ lệch chuẩn"]]);
    return bi(text, "p", "stack");
  }

  function item(measure) {
    const found = rows(measure), { source } = measure;
    if (measure.tables && !found.length) return "";
    if (measure.sex && state.sex && measure.sex !== state.sex) return "";
    const basis = found.length ? bi(join([span(found[0]), ...(measure.band ? [", ", measure.band] : [])]), "p", "quiet stack") : "";
    const list = (measure.list || []).map(([name, mean, limit]) => `<div><dt>${bi(name, "span", "inline")}</dt><dd>${bi(join([both(mean, measure.digits), [", up to ", ", tới "], "*", both(limit, measure.digits), ` ${measure.unit}*`]), "span", "inline")}</dd></div>`).join("");
    return `<li>${bi(measure.name, "p", "stack normal-name")}${found.map((row) => line(measure, row)).join("")}${list ? `<dl>${list}</dl>` : ""}${basis}
      ${measure.kind === "range" ? `<p class="mine"><label>${bi([`Yours, ${measure.unit}`, `Bạn đo, ${measure.unit}`], "span", "inline")}<input type="text" inputmode="decimal" data-measured="${esc(measure.id)}" value="${esc(state.measured[measure.id] || "")}" size="5" maxlength="7" autocomplete="off"></label><span id="verdict-${esc(measure.id)}" role="status">${verdict(measure)}</span></p>` : ""}
      <details class="proof"><summary>${bi(["How to measure, and source", "Cách đo và nguồn"], "span", "inline")}</summary>${bi(measure.how, "p", "stack")}${bi(measure.who, "p", "quiet stack")}<p class="quiet" lang="en">${esc(source.by)} ${esc(source.title)}. ${esc(source.in)} ${esc(source.year)}. ${safeLink(`https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(source.pmid)}/`, "PubMed")} ${safeLink(source.licence[1], esc(source.licence[0]))}</p></details></li>`;
  }

  function results() {
    if (age() === null && number(state.height) === null) return `${bi(["Enter the *age*; for the liver and kidneys, the *height* is better.", "Nhập *tuổi*; với gan và thận, nhập *chiều cao* sẽ sát hơn."], "p", "quiet stack")}${wanted().some((measure) => measure.list) ? `<ul class="normal-list">${wanted().filter((measure) => measure.list).map(item).join("")}</ul>` : ""}`;
    const html = wanted().map(item).join("");
    return html ? `<ul class="normal-list">${html}</ul>${bi(["These children are *not Vietnamese*, and a value outside the range is not a diagnosis. Read it together with the child's build and illness.", "Đây *không phải trẻ Việt Nam*, và số đo ngoài khoảng chưa phải là chẩn đoán. Hãy đọc cùng thể trạng và bệnh cảnh của trẻ."], "p", "quiet stack")}`
      : bi(["No published value here for this age or height.", "Chưa có số liệu cho tuổi hoặc chiều cao này."], "p", "quiet stack");
  }

  const field = (name, pair, size) => `<label>${bi(pair, "span", "inline")}<input type="text" inputmode="decimal" data-normal="${name}" value="${esc(state[name])}" size="${size}" maxlength="5" autocomplete="off"></label>`;

  return {
    // For one exam and the measurements linked to its condition, or for every measurement when no exam is given.
    panel(exam, linked = []) {
      shown = exam || null;
      also = linked;
      if (!wanted().length) return "";
      const option = (value, pair) => `<option value="${value}"${state.sex === value ? " selected" : ""}>${esc(pair[document.documentElement.lang === "en" ? 0 : 1])}</option>`;
      return `<details class="normals"${state.open ? " open" : ""}><summary data-normals>${bi(["Normal measurements by age", "Số đo bình thường theo tuổi"], "span", "inline")}</summary>
        <div class="normal-form">${field("years", ["Age, years", "Tuổi"], 3)}${field("months", ["Months", "Tháng"], 3)}${field("height", ["Height, cm", "Chiều cao, cm"], 5)}<label>${bi(["Sex", "Giới"], "span", "inline")}<select data-normal="sex">${option("", ["Both", "Cả hai"])}${option("m", ["Boy", "Nam"])}${option("f", ["Girl", "Nữ"])}</select></label></div>
        <div id="normal-results" aria-live="polite">${results()}</div>${shown ? "" : `<div class="used"><p>${bi(["Templates that use each measurement", "Mẫu dùng từng số đo"], "b", "stack")}</p>${DATA.map((measure) => `<p>${bi(measure.name, "span", "inline")}: ${usedBy(measure.id)}</p>`).join("")}</div>`}</details>`;
    },
    open() { state.open = true; const node = document.querySelector("details.normals"); if (node) { node.open = true; node.scrollIntoView({ block: "center" }); } },
    toggle() { state.open = !state.open; },
    clear() { Object.assign(state, { years: "", months: "", height: "", sex: "", measured: {} }); },
    // True when the field belonged to this panel.
    input({ dataset, value }) {
      if (dataset.normal) {
        state[dataset.normal] = value;
        document.getElementById("normal-results").innerHTML = results();
      } else if (dataset.measured) {
        state.measured[dataset.measured] = value;
        document.getElementById(`verdict-${dataset.measured}`).innerHTML = verdict(DATA.find((measure) => measure.id === dataset.measured));
      } else return false;
      return true;
    }
  };
};
