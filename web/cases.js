// Cases from colleagues. Pictures are drawn anew on this page before they are kept, so the hidden data
// of a file (names, numbers, places) is left behind, and burned-in text can be blacked out by hand.
window.SANA_CASES = (ui) => {
  "use strict";

  const { bi, esc, notice, section, ask, isLocal } = ui;

  const byId = (id) => document.getElementById(id);
  const LONGEST = 1600, MOST = 8;
  let list = [], open = null, pictures = [], writing = false, links = [];

  const ages = { newborn: ["Newborn", "Sơ sinh"], infant: ["Under 1 year", "Dưới 1 tuổi"], toddler: ["1 to 4 years", "1 đến 4 tuổi"], child: ["5 to 11 years", "5 đến 11 tuổi"], adolescent: ["12 to 18 years", "12 đến 18 tuổi"] };
  const modalities = { ultrasound: ["Ultrasound", "Siêu âm"], radiograph: ["Radiograph", "X-quang"], ct: ["CT", "CLVT"], mri: ["MRI", "CHT"], echocardiography: ["Echocardiography", "Siêu âm tim"], intervention: ["Intervention", "Can thiệp"], other: ["Other", "Khác"] };

  async function load() {
    if (!isLocal()) return;
    const response = await ask("cases");
    if (response.ok) ({ cases: list } = await response.json());
  }

  // -- The list ------------------------------------------------------------------------------

  function overview(talk) {
    return section(["Cases from the community", "Ca từ cộng đồng"], `<div class="actions"><span><button type="button" class="button primary" data-new-case${isLocal() ? "" : " disabled"}>${bi(["Send a case", "Gửi ca của bạn"], "span", "inline")}</button><label class="button choose">${bi(["Open a case file", "Mở tệp ca"], "span", "inline")}<input type="file" id="case-file" accept=".json"${isLocal() ? "" : " disabled"}></label></span></div><div id="case-list-status" role="status"></div>
      ${list.length ? `<ul class="refs">${list.map((one) => `<li class="ref"><h3 lang="und"><button type="button" class="plain" data-case="${esc(one.id)}">${esc(one.title)}</button></h3><p class="said">${esc(one.question.slice(0, 240))}</p>
        <p class="ref-foot">${bi(modalities[one.modality], "b", "inline")}${bi(ages[one.age], "span", "inline")}${bi([`${one.pictures} pictures`, `${one.pictures} hình`], "span", "inline")}<span>${talk(one.id)}</span><span>${esc(one.name || "—")}</span></p></li>`).join("")}</ul>` : bi(["No case yet. Send one, or open a case file from a colleague.", "Chưa có ca nào. Hãy gửi ca của bạn, hoặc mở tệp ca do đồng nghiệp gửi."], "p", "columns quiet")}`,
    ["A case is a small file without patient data. Send it to colleagues by email or Zalo; they open it here and write their view.", "Mỗi ca là một tệp nhỏ không có dữ liệu người bệnh. Bạn gửi tệp cho đồng nghiệp qua email hoặc Zalo; họ mở tại đây và viết ý kiến."]);
  }

  // -- Writing a case ----------------------------------------------------------------------------

  const choices = (name, options) => `<div class="chips">${Object.entries(options).map(([value, pair]) => `<label><input type="radio" name="${name}" value="${value}" required>${bi(pair, "span", "inline")}</label>`).join("")}</div>`;

  function form() {
    return `<button class="back" type="button" data-end-case>${bi(["Back to Discussion", "Về Thảo luận"], "span", "inline")}</button><h1 class="doc-title">${bi(["Send a case", "Gửi ca của bạn"], "span", "stack")}</h1>
      <form class="tool" id="case-form">
        <label for="case-title">${bi(["Title", "Tiêu đề"], "span", "inline")}</label><input id="case-title" type="text" maxlength="200" autocomplete="off" required placeholder="Khối vùng cổ ở trẻ nhỏ">
        <fieldset><legend>${bi(["Age group", "Nhóm tuổi"], "span", "inline")}</legend>${choices("case-age", ages)}</fieldset><fieldset><legend>${bi(["Technique", "Kỹ thuật"], "span", "inline")}</legend>${choices("case-modality", modalities)}</fieldset>
        <label for="case-story">${bi(["Short history and what you saw", "Tóm tắt bệnh sử và hình ảnh"], "span", "inline")}</label><textarea id="case-story" rows="4" maxlength="3000"></textarea>
        <label for="case-question">${bi(["Your question", "Câu hỏi của bạn"], "span", "inline")}</label><textarea id="case-question" rows="2" maxlength="1500" required></textarea>
        <label for="case-name">${bi(["Your name or initials (optional)", "Tên hoặc chữ viết tắt của bạn (không bắt buộc)"], "span", "inline")}</label><input id="case-name" type="text" maxlength="80" autocomplete="off">
        <div><label class="button choose">${bi(["Add pictures", "Thêm hình"], "span", "inline")}<input type="file" id="case-pictures" accept="image/*" multiple></label></div>
        ${bi(["*Drag over* any name, number, date or hospital on a picture to black it out. Never send a photograph of a face.", "*Kéo chuột* để bôi đen tên, mã số, ngày giờ, tên bệnh viện trên hình. Không gửi ảnh chụp mặt trẻ."], "p", "columns")}
        <div id="case-canvases"></div>
        <label class="tick"><input type="checkbox" id="case-clean" required>${bi(["I checked every picture and text: nothing identifies the child.", "Tôi đã kiểm tra từng hình và chữ: không có gì nhận ra được trẻ."], "span", "inline")}</label>
        <label class="tick"><input type="checkbox" id="case-share" required>${bi(["I may share this case under the rules of my hospital.", "Tôi được phép chia sẻ ca này theo quy định của cơ sở."], "span", "inline")}</label>
        <div><button class="button primary" type="submit">${bi(["Create the case", "Tạo ca"], "span", "inline")}</button></div><div id="case-status" role="status"></div></form>`;
  }

  function paint(picture) {
    const { canvas, bitmap, boxes, draft } = picture, ctx = canvas.getContext("2d");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000";
    [...boxes, ...(draft ? [draft] : [])].forEach(([x, y, w, h]) => ctx.fillRect(x, y, w, h));
  }

  async function addPictures(files) {
    for (const file of Array.from(files).slice(0, MOST - pictures.length)) {
      let bitmap = null;
      try { bitmap = await createImageBitmap(file); } catch { say("case-status", ["One file is *not a picture* this page can read. Save DICOM images as JPEG or PNG first.", "Có tệp *không phải hình* mà trang đọc được. Hãy xuất ảnh DICOM thành JPEG hoặc PNG trước."]); continue; }
      const scale = Math.min(1, LONGEST / Math.max(bitmap.width, bitmap.height)), canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      const picture = { canvas, bitmap, boxes: [], draft: null, note: "" };
      const spot = (event) => { const box = canvas.getBoundingClientRect(); return [(event.clientX - box.left) * canvas.width / box.width, (event.clientY - box.top) * canvas.height / box.height]; };
      let from = null;
      canvas.addEventListener("pointerdown", (event) => { from = spot(event); canvas.setPointerCapture(event.pointerId); });
      canvas.addEventListener("pointermove", (event) => { if (from) { const [x, y] = spot(event); picture.draft = [Math.min(x, from[0]), Math.min(y, from[1]), Math.abs(x - from[0]), Math.abs(y - from[1])]; paint(picture); } });
      canvas.addEventListener("pointerup", () => { if (picture.draft) picture.boxes.push(picture.draft); picture.draft = null; from = null; paint(picture); });
      pictures.push(picture);
      paint(picture);
    }
    placePictures();
  }

  const pictureTools = (index) => `<button type="button" data-undo-box="${Number(index)}">${bi(["Undo the last black box", "Hoàn tác ô đen cuối"], "span", "inline")}</button><button type="button" data-drop-picture="${Number(index)}">${bi(["Remove picture", "Bỏ hình này"], "span", "inline")}</button>`;

  function placePictures() {
    const box = byId("case-canvases");
    if (!box) return;
    box.replaceChildren(...pictures.map((picture, index) => {
      const holder = document.createElement("div");
      const tools = document.createElement("p");
      tools.className = "links";
      tools.innerHTML = pictureTools(index);
      holder.append(picture.canvas, tools);
      return holder;
    }));
  }

  const say = (id, pair, detail = "") => { const node = byId(id); if (node) node.innerHTML = notice(pair, { detail }); };

  async function base64(canvas) {
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88));
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let text = "";
    for (let i = 0; i < bytes.length; i += 32768) text += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return btoa(text);
  }

  async function create() {
    if (!pictures.length) { say("case-status", ["Add *at least one picture*.", "Hãy thêm *ít nhất một hình*."]); return; }
    say("case-status", ["Preparing the case.", "Đang tạo ca."]);
    const chosen = (name) => document.querySelector(`[name=${name}]:checked`).value;
    const body = { format: "SANA-CASE", version: 1, title: byId("case-title").value, age: chosen("case-age"), modality: chosen("case-modality"), story: byId("case-story").value, question: byId("case-question").value, name: byId("case-name").value,
      no_patient_data: byId("case-clean").checked, may_share: byId("case-share").checked, pictures: await Promise.all(pictures.map(async (picture) => ({ note: "", data: await base64(picture.canvas) }))) };
    await keep(body, "case-status");
  }

  async function keep(body, status) {
    try {
      const response = await ask("cases/add", body), answer = await response.json();
      if (!response.ok) { say(status, /seems to contain/.test(answer.error) ? ["*Not kept.* The text seems to contain *personal details*. Remove them and try again.", "*Chưa lưu.* Nội dung có vẻ chứa *thông tin cá nhân*. Hãy xóa đi rồi thử lại."] : ["This case *cannot be used*.", "Ca này *chưa dùng được*."], answer.error); return; }
      writing = false;
      pictures = [];
      show(answer);
      load();
    } catch { say(status, ["The local server *did not answer*.", "Máy chủ trên máy *không trả lời*."]); }
  }

  async function openFile(file) {
    let body = null;
    try { body = JSON.parse(await file.text()); } catch { say("case-list-status", ["This file is *not a SANA case*.", "Tệp này *không phải ca SANA*."]); return; }
    keep(body, "case-list-status");
  }

  // -- One case ----------------------------------------------------------------------------------------

  const free = () => { links.forEach((link) => URL.revokeObjectURL(link)); links = []; };

  function show(found) {
    free();
    open = found;
    links = found.pictures.map((picture) => URL.createObjectURL(new Blob([Uint8Array.from(atob(picture.data), (sign) => sign.charCodeAt(0))], { type: "image/jpeg" })));
    ui.openCase({ kind: "case", ref: found.id, title: found.title, detail: "", image: "", link: "", credit: "" });
  }

  function view() {
    return `<p class="num-line">${bi(modalities[open.modality], "span", "inline")} · ${bi(ages[open.age], "span", "inline")}</p><h1 class="doc-title" lang="und">${esc(open.title)}</h1>
      <ul class="case-pictures">${links.map((link, i) => `<li class="film"><img src="${esc(link)}" alt="${esc(`${open.title}, ${i + 1}`)}"></li>`).join("")}</ul>
      ${open.story ? `<p class="said" lang="und">${esc(open.story)}</p>` : ""}<blockquote class="said" lang="und">${esc(open.question)}</blockquote><p class="quiet">${esc(open.name || "—")} · ${esc(open.received_at.slice(0, 10))}</p>
      <p class="links"><button type="button" data-save-case>${bi(["Save the file for colleagues", "Lưu tệp để gửi đồng nghiệp"], "span", "inline")}</button><button type="button" data-remove-case>${bi(["Remove this case", "Xóa ca này"], "span", "inline")}</button></p>`;
  }

  return {
    load, overview, form, view,
    writing: () => writing, current: () => open,
    leave() { free(); open = null; writing = false; pictures = []; },
    // True when the click belonged to a case.
    click(target) {
      const at = (name) => target.closest(`[data-${name}]`);
      if (at("new-case")) { this.leave(); writing = true; ui.redraw(); }
      else if (at("end-case")) { this.leave(); ui.redraw(); }
      else if (at("case")) ask(`case?id=${encodeURIComponent(at("case").dataset.case)}`).then(async (response) => { if (response.ok) show(await response.json()); });
      else if (at("undo-box")) { const picture = pictures[Number(at("undo-box").dataset.undoBox)]; picture.boxes.pop(); paint(picture); }
      else if (at("drop-picture")) { pictures.splice(Number(at("drop-picture").dataset.dropPicture), 1); placePictures(); }
      else if (at("save-case")) {
        const { received_at: _received, ...whole } = open, link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([JSON.stringify(whole)], { type: "application/json" }));
        link.download = `SANA-${open.id}.json`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      } else if (at("remove-case")) ask("cases/remove", { id: open.id }).then(async () => { this.leave(); await load(); ui.redraw(); });
      else return false;
      return true;
    },
    input(field) {
      if (field.id === "case-pictures") addPictures(field.files);
      else if (field.id === "case-file" && field.files.length) openFile(field.files[0]);
    },
    create
  };
};
