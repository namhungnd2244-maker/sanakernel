// Medical translation inside SANA Kernel: a model on this computer writes the draft, and engine.js checks what a machine can check.
// Nothing is written to disk: the text is gone when the page is closed or cleared.
window.SANA_TRANSLATE = (ui) => {
  "use strict";

  const { bi, esc, notice, heading, rule, ask, isLocal, connected } = ui;
  const E = window.SANA_ENGINE;
  const byId = (id) => document.getElementById(id);
  const MOST = 60000;
  const TERMS = E.mergeTerms(window.SANA_TRANSLATE_TERMS.map(([en, vi]) => ({ en, vi })), window.SANA_TERMS.clinical.terms.map(([, en, vi]) => ({ en, vi })));
  const state = { text: "", direction: "", model: "" };
  let status = null, parts = [], run = 0, busy = false, last = Promise.resolve(), cut = false;

  const kinds = {
    numbers: ["Number missing", "Thiếu số"], added: ["Number added", "Thêm số"], units: ["Unit differs", "Khác đơn vị"], citations: ["Citation missing", "Thiếu trích dẫn"], symbols: ["Sign missing", "Thiếu ký hiệu"], order: ["Numbers in another order", "Số khác thứ tự"], opposite: ["May say the opposite, or use another word", "Có thể ngược nghĩa, hoặc dùng từ khác"],
    negation: ["Negation (no, not) may be lost", "Có thể mất phủ định (không)"], added_negation: ["Negation may be added", "Có thể thêm phủ định"], left: ["Left may be lost", "Có thể mất bên trái"], right: ["Right may be lost", "Có thể mất bên phải"],
    sides: ["Left and right differ", "Trái, phải không khớp"], bilateral: ["Both sides may be lost", "Có thể mất hai bên"], increase: ["Increase may be lost", "Có thể mất ý tăng"], decrease: ["Decrease may be lost", "Có thể mất ý giảm"],
    abbreviations: ["Abbreviation changed", "Khác chữ viết tắt"], terms: ["Term differs from SANA's list", "Khác thuật ngữ SANA"], length: ["Length is unusual", "Độ dài bất thường"], untranslated: ["Not translated", "Chưa dịch"], cut: ["Cut short", "Bị cắt giữa chừng"], failed: ["Could not be translated", "Không dịch được"], stopped: ["Not translated: stopped", "Chưa dịch: đã dừng"]
  };
  const problems = {
    not_running: ["*Ollama is not running.* Open Ollama from the Start menu, then press Check again.", "*Ollama chưa chạy.* Hãy mở Ollama từ menu Start, rồi bấm Kiểm tra lại."],
    no_model: ["*No translation model is on this computer yet.* A general model is not used, because it made dangerous mistakes in medical text.", "*Máy này chưa có mô hình dịch.* Chương trình không dùng mô hình chung thay thế, vì nó dịch sai nguy hiểm trong y khoa."],
    preview: ["Translation works when SANA Kernel runs on your computer.", "Phần dịch hoạt động khi SANA Kernel chạy trên máy của bạn."]
  };

  const directionOf = () => state.direction || (E.isVietnamese(state.text.slice(0, 4000)) ? "vi-en" : "en-vi");
  const say = (pair, options) => { const node = byId("translate-status"); if (node) node.innerHTML = notice(pair, options); };

  function results() {
    if (!parts.length) return "";
    const done = parts.filter((part) => part.target).length, look = parts.filter((part) => part.flags.length).length;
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
      <textarea id="translate-text" rows="9" maxlength="${MOST}" spellcheck="false"${busy ? " readonly" : ""}>${esc(state.text)}</textarea>
      <fieldset><legend>${bi(["Direction", "Chiều dịch"], "span", "inline")}</legend><div class="chips">${way("en-vi", ["English to Vietnamese", "Anh sang Việt"])}${way("vi-en", ["Vietnamese to English", "Việt sang Anh"])}</div></fieldset>
      ${cut ? bi([`*Only the first ${MOST} characters are here.* The rest of the article was left out.`, `*Ở đây chỉ có ${MOST} ký tự đầu.* Phần còn lại của bài đã bị bỏ ra.`], "p", "columns missing") : ""}
      <div>${busy ? `<button class="button primary" type="button" data-stop-translation>${bi(["Stop", "Dừng"], "span", "inline")}</button>` : `<button class="button primary" type="submit"${ready ? "" : " disabled"}>${bi(["Translate", "Dịch"], "span", "inline")}</button>`}</div>
      <div id="translate-status" role="status">${status && !ready ? `${notice(problems[status.problem] || problems.preview)}${status.problem === "preview" ? "" : `<button type="button" class="button" data-check-translator>${bi(["Check again", "Kiểm tra lại"], "span", "inline")}</button>`}` : ready ? notice(["Model on this computer:", "Mô hình trên máy này:"], { detail: status.models[0] }) : ""}</div></form>`;
  }

  // Both models translated the same 60 invented sentences; one AI reader graded them without knowing which was which.
  // See docs/evidence/translation/comparison_2026-12-29.md.
  const TESTED = { "translategemma:12b": [12, 8], "translategemma:4b": [25, 12] };

  function caution() {
    const model = status && status.ready ? status.models[0] : "", figures = Object.hasOwn(TESTED, model) ? TESTED[model] : null;
    const found = figures ? [` In a test of 60 invented sentences, from easy to difficult, the model in use (${model}) made a *serious error in ${figures[0]}*, and *${figures[1]} of those had no warning*. The grading was done by AI, not by a doctor.`,
      ` Khi thử 60 câu tự soạn, từ dễ đến khó, mô hình đang dùng (${model}) *sai nghiêm trọng ${figures[0]} câu*, trong đó *${figures[1]} câu không có cảnh báo*. Việc chấm do AI làm, không phải bác sĩ.`] : ["", ""];
    return rule(["For reading only, not for clinical use", "Chỉ để đọc tham khảo, không dùng cho lâm sàng"], [`The program looks for some differences in *numbers, units, negation, left and right*, and SANA's own terms. It *can miss errors*, including a lost "no", a wrong side, a *wrong organ, bone or disease*, or a *reversed instruction*; a warning may point to something other than the real error.${found[0]} Read each part against its source before you use it.`,
      `Chương trình dò một số khác biệt về *số, đơn vị, phủ định, trái phải* và thuật ngữ của SANA. Nó *có thể bỏ sót lỗi*, kể cả mất chữ "không", sai bên, *sai cơ quan, xương hay bệnh*, hoặc *ngược chỉ dẫn*; cảnh báo có thể không chỉ đúng lỗi thật.${found[1]} Hãy đọc từng đoạn cạnh bản gốc trước khi dùng.`]);
  }

  function page() {
    return `${heading(["Medical translation", "Dịch y khoa"], ["English and Vietnamese, side by side, translated *on this computer*. The text is *not sent* to the internet and *not saved to disk*.", "Anh và Việt đặt cạnh nhau, dịch *ngay trên máy này*. Văn bản *không gửi* lên mạng và *không được ghi vào ổ đĩa*."])}
      <div id="translate-caution">${caution()}</div>
      <div id="translate-tool">${panel()}</div><div id="translate-results">${results()}</div>`;
  }

  function draw(tool = false) {
    if (tool && byId("translate-tool")) {
      byId("translate-tool").innerHTML = panel();
      byId("translate-caution").innerHTML = caution();
    }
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
    parts = E.sentencesOf(state.text).map((source) => ({ source, direction, target: "", flags: [] }));
    if (!parts.length) { say(["Paste some text first.", "Hãy dán văn bản trước."]); return; }
    busy = true;
    draw(true);
    const [from, to] = direction.split("-");
    // A stopped request still occupies the model, so wait for it.
    await last;
    for (const part of parts) {
      if (mine !== run) return;
      const glossary = direction === "en-vi" ? [...TERMS, ...E.agesIn(part.source)] : TERMS;
      const terms = E.termsIn(part.source, glossary, from).map((term) => [term[from], term[to]]);
      try {
        const request = ask("translate", { text: part.source, direction, terms });
        last = request.catch(() => null);
        const response = await request;
        const answer = await response.json();
        if (mine !== run) return;
        if (response.ok) Object.assign(part, { target: answer.text, flags: [...(answer.complete ? [] : [{ kind: "cut", detail: "" }]), ...E.check(part.source, answer.text, glossary, direction)] });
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
    for (const part of parts) if (!part.target && !part.flags.length) part.flags = [{ kind: "stopped", detail: "" }];
    draw(true);
  }

  return {
    page, load,
    leave() { if (busy) stop(); },
    // Another page hands over a text; the reader still presses Translate.
    fill(text) {
      if (busy) stop();
      cut = text.length > MOST;
      Object.assign(state, { text: text.slice(0, MOST), direction: "" });
      parts = [];
    },
    submit() { if (!busy && status && status.ready) translate(); },
    input(field, event) {
      if (field.id === "translate-text") {
        state.text = field.value;
        cut = false;
        // A new text chooses its own direction again.
        if (!state.text.trim() || (event && event.inputType === "insertFromPaste")) state.direction = "";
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
        navigator.clipboard.writeText([label, ...parts.map((part) => (part.flags.length ? `[${vi ? "Cần xem kỹ" : "Check"}: ${part.flags.map((flag) => (kinds[flag.kind] || [flag.kind, flag.kind])[vi ? 1 : 0]).join("; ")}] ` : "") + (part.target || "[…]"))].join("\n\n")).then(() => say(["Copied, with the draft label.", "Đã chép, kèm nhãn bản nháp."]), () => say(["The browser blocked copying.", "Trình duyệt chặn sao chép."]));
      }
    }
  };
};
