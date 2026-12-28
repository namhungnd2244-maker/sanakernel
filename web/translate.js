// Medical translation inside SANA Kernel: a model on this computer writes the draft, and engine.js checks what a machine can check.
// Nothing is kept: the text is gone when the page is closed.
window.SANA_TRANSLATE = (ui) => {
  "use strict";

  const { bi, esc, notice, heading, rule, ask, isLocal, connected } = ui;
  const E = window.SANA_ENGINE;
  const byId = (id) => document.getElementById(id);
  const PART = 600, MOST = 60000;
  const TERMS = E.mergeTerms(window.SANA_TERMS.clinical.terms.map(([, en, vi]) => ({ en, vi })));
  const state = { text: "", direction: "", model: "" };
  let status = null, parts = [], run = 0, busy = false;

  const kinds = {
    numbers: ["Number missing", "Thiếu số"], added: ["Number added", "Thêm số"], units: ["Unit differs", "Khác đơn vị"], citations: ["Citation missing", "Thiếu trích dẫn"], symbols: ["Sign missing", "Thiếu ký hiệu"],
    negation: ["Negation (no, not) may be lost", "Có thể mất phủ định (không)"], added_negation: ["Negation may be added", "Có thể thêm phủ định"], left: ["Left may be lost", "Có thể mất bên trái"], right: ["Right may be lost", "Có thể mất bên phải"],
    sides: ["Left and right in another order", "Trái, phải khác thứ tự"], bilateral: ["Both sides may be lost", "Có thể mất hai bên"], increase: ["Increase may be lost", "Có thể mất ý tăng"], decrease: ["Decrease may be lost", "Có thể mất ý giảm"],
    abbreviations: ["Abbreviation changed", "Khác chữ viết tắt"], terms: ["Term differs from SANA's list", "Khác thuật ngữ SANA"], length: ["Length is unusual", "Độ dài bất thường"], untranslated: ["Not translated", "Chưa dịch"], cut: ["Cut short", "Bị cắt giữa chừng"], failed: ["Could not be translated", "Không dịch được"]
  };
  const problems = {
    not_running: ["*Ollama is not running.* Open Ollama from the Start menu, then press Check again.", "*Ollama chưa chạy.* Hãy mở Ollama từ menu Start, rồi bấm Kiểm tra lại."],
    no_model: ["*No translation model is on this computer yet.* A general model is not used, because it made dangerous mistakes in medical text.", "*Máy này chưa có mô hình dịch.* Chương trình không dùng mô hình chung thay thế, vì nó dịch sai nguy hiểm trong y khoa."],
    preview: ["Translation works when SANA Kernel runs on your computer.", "Phần dịch hoạt động khi SANA Kernel chạy trên máy của bạn."]
  };

  // Short parts keep the checks sharp: each one is compared with its own source.
  function split(text) {
    const found = [];
    for (const { text: whole } of E.blocksOf(text)) {
      let part = "";
      for (const sentence of whole.match(/[\s\S]+?(?:[.!?](?=\s+[\p{Lu}\d"“(])|$)\s*/gu) || []) {
        if (part && part.length + sentence.length > PART) { found.push(part.trim()); part = ""; }
        part += sentence;
      }
      if (part.trim()) found.push(part.trim());
    }
    return found;
  }

  const directionOf = () => state.direction || (E.isVietnamese(state.text.slice(0, 4000)) ? "vi-en" : "en-vi");
  const say = (pair, options) => { const node = byId("translate-status"); if (node) node.innerHTML = notice(pair, options); };

  function results() {
    if (!parts.length) return "";
    const done = parts.filter((part) => part.target || part.flags.length).length, look = parts.filter((part) => part.flags.length).length;
    const [from, to] = parts[0].direction.split("-");
    return `${bi([`*Machine draft, not checked by a doctor. Not for clinical use.* ${done} of ${parts.length} parts; ${look} to look at closely. No warning does not mean no error.`, `*Bản nháp do máy dịch, chưa có bác sĩ kiểm tra. Không dùng cho lâm sàng.* ${done}/${parts.length} đoạn; ${look} đoạn cần xem kỹ. Không có cảnh báo không có nghĩa là không có lỗi.`], "p", "columns missing")}
      <ol class="translation">${parts.map((part) => `<li${part.flags.length ? " class=\"look\"" : ""}><p lang="${from}">${esc(part.source)}</p><div><p lang="${to}">${esc(part.target || (part.flags.length ? "—" : "…"))}</p>${part.flags.length ? `<ul class="flags">${part.flags.map((flag) => `<li>${bi(kinds[flag.kind] || [flag.kind, flag.kind], "b", "inline")}${flag.detail && !["short", "long"].includes(flag.detail) ? ` <span>${esc(flag.detail)}</span>` : ""}</li>`).join("")}</ul>` : ""}</div></li>`).join("")}</ol>
      ${busy ? "" : `<p class="links"><button type="button" data-copy-translation>${bi(["Copy the draft", "Chép bản nháp"], "span", "inline")}</button><button type="button" data-clear-translation>${bi(["Clear everything", "Xóa hết"], "span", "inline")}</button></p>`}`;
  }

  function panel() {
    const direction = directionOf(), ready = status && status.ready;
    const way = (value, pair) => `<label><input type="radio" name="translate-direction" value="${value}"${direction === value ? " checked" : ""}>${bi(pair, "span", "inline")}</label>`;
    return `<form class="tool" id="translate-form">
      <label for="translate-text">${bi(["Text to translate", "Văn bản cần dịch"], "span", "inline")}</label>
      <textarea id="translate-text" rows="9" maxlength="${MOST}" spellcheck="false">${esc(state.text)}</textarea>
      <fieldset><legend>${bi(["Direction", "Chiều dịch"], "span", "inline")}</legend><div class="chips">${way("en-vi", ["English to Vietnamese", "Anh sang Việt"])}${way("vi-en", ["Vietnamese to English", "Việt sang Anh"])}</div></fieldset>
      <div>${busy ? `<button class="button primary" type="button" data-stop-translation>${bi(["Stop", "Dừng"], "span", "inline")}</button>` : `<button class="button primary" type="submit"${ready ? "" : " disabled"}>${bi(["Translate", "Dịch"], "span", "inline")}</button>`}</div>
      <div id="translate-status" role="status">${status && !ready ? `${notice(problems[status.problem] || problems.preview)}${status.problem === "preview" ? "" : `<button type="button" class="button" data-check-translator>${bi(["Check again", "Kiểm tra lại"], "span", "inline")}</button>`}` : ready ? notice(["Model on this computer:", "Mô hình trên máy này:"], { detail: status.models[0] }) : ""}</div></form>`;
  }

  function page() {
    return `${heading(["Medical translation", "Dịch y khoa"], ["English and Vietnamese, side by side, translated *on this computer*. The text is *not sent* to the internet and *not kept*.", "Anh và Việt đặt cạnh nhau, dịch *ngay trên máy này*. Văn bản *không gửi* lên mạng và *không được lưu*."])}
      <div id="translate-tool">${panel()}</div><div id="translate-results">${results()}</div>
      ${rule(["A draft for you to check", "Bản nháp để bác sĩ kiểm tra"], ["The program compares *numbers, units, negation, left and right*, and SANA's own terms. It cannot judge the meaning. Read each part against its source before you use it.", "Chương trình đối chiếu *số, đơn vị, phủ định, trái phải* và thuật ngữ của SANA. Nó không đánh giá được ý nghĩa. Hãy đọc từng đoạn cạnh bản gốc trước khi dùng."])}`;
  }

  function draw(tool = false) {
    if (tool && byId("translate-tool")) byId("translate-tool").innerHTML = panel();
    if (byId("translate-results")) byId("translate-results").innerHTML = results();
  }

  async function load() {
    await connected();
    if (!isLocal()) status = { ready: false, problem: "preview", models: [] };
    else {
      try { status = await (await ask("translation")).json(); } catch { status = { ready: false, problem: "not_running", models: [] }; }
    }
    draw(true);
  }

  async function translate() {
    const mine = ++run, direction = directionOf();
    parts = split(state.text).map((source) => ({ source, direction, target: "", flags: [] }));
    if (!parts.length) { say(["Paste some text first.", "Hãy dán văn bản trước."]); return; }
    busy = true;
    draw(true);
    const [from, to] = direction.split("-");
    for (const part of parts) {
      const terms = E.termsIn(part.source, TERMS, from).map((term) => [term[from], term[to]]);
      try {
        const response = await ask("translate", { text: part.source, direction, terms });
        const answer = await response.json();
        if (mine !== run) return;
        if (response.ok) Object.assign(part, { target: answer.text, flags: [...(answer.complete ? [] : [{ kind: "cut", detail: "" }]), ...E.check(part.source, answer.text, TERMS, direction)] });
        else part.flags = [{ kind: "failed", detail: answer.error || "" }];
      } catch {
        if (mine !== run) return;
        part.flags = [{ kind: "failed", detail: "" }];
      }
      draw();
    }
    busy = false;
    draw(true);
  }

  function stop() {
    run += 1;
    busy = false;
    parts = parts.filter((part) => part.target || part.flags.length);
    draw(true);
  }

  return {
    page, load,
    leave() { if (busy) stop(); },
    // Another page hands over a text; the reader still presses Translate.
    fill(text) {
      if (busy) stop();
      Object.assign(state, { text: text.slice(0, MOST), direction: "" });
      parts = [];
    },
    submit() { if (!busy && status && status.ready) translate(); },
    input(field) {
      if (field.id === "translate-text") {
        state.text = field.value;
        const chosen = document.querySelector(`[name="translate-direction"][value="${directionOf()}"]`);
        if (chosen) chosen.checked = true;
      } else if (field.name === "translate-direction") state.direction = field.value;
    },
    click(target) {
      if (target.closest("[data-stop-translation]")) stop();
      else if (target.closest("[data-check-translator]")) load();
      else if (target.closest("[data-clear-translation]")) {
        Object.assign(state, { text: "", direction: "" });
        parts = [];
        draw(true);
      } else if (target.closest("[data-copy-translation]")) {
        const vi = !parts.length || parts[0].direction === "en-vi";
        const label = vi ? "[Bản nháp do máy dịch, chưa có bác sĩ kiểm tra. Không dùng cho lâm sàng.]" : "[Machine-translated draft, not checked by a doctor. Not for clinical use.]";
        navigator.clipboard.writeText([label, ...parts.map((part) => part.target || "[…]")].join("\n\n")).then(() => say(["Copied, with the draft label.", "Đã chép, kèm nhãn bản nháp."]), () => say(["The browser blocked copying.", "Trình duyệt chặn sao chép."]));
      }
    }
  };
};
