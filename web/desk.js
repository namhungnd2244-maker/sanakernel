// Knowledge desk: write a record, link each statement to its source, and pass it on for
// review. The local server applies the charter's rules; this page only shows them.
// Every value from a record comes from outside, so it is escaped before it joins the page.
window.SANA_DESK = (ui) => {
  "use strict";

  const { bi, biHtml, notice, esc, section, heading, rule, ask, isLocal, connected, refresh, TERMS } = ui;

  const empty = () => ({
    id: "", revision: 0, kind: "CONCEPT", domain: "D02", title: "", summary: "", sources: [], claims: [{ text: "", sources: [] }],
    age_groups: [], modalities: [], evidence_population: "pediatric", pediatric_appraisal: "", certainty: "not_assessed",
    limitations: [], owner: "", deputy_owner: "", review_due: "", rights: "open", license: "CC BY 4.0", ai_assisted: false, supersedes: ""
  });
  let form = empty(), reason = "", session = null, records = [], moving = null, asked = false;

  const kinds = {
    CONCEPT: ["Concept or finding", "Khái niệm hoặc dấu hiệu"], EVIDENCE: ["Summary of evidence", "Tổng hợp bằng chứng"],
    GUIDELINE: ["Guideline summary", "Tóm tắt khuyến cáo"], SAFETY_ALERT: ["Safety alert", "Cảnh báo an toàn"], LEARNING_MODULE: ["Teaching material", "Tài liệu giảng dạy"]
  };
  const choices = {
    certainty: { not_assessed: ["Not judged yet", "Chưa đánh giá"], high: ["High", "Cao"], moderate: ["Moderate", "Trung bình"], low: ["Low", "Thấp"], very_low: ["Very low", "Rất thấp"] },
    evidence_population: { pediatric: ["Children", "Trẻ em"], mixed: ["Children and adults", "Trẻ em và người lớn"], adult: ["Adults", "Người lớn"], not_applicable: ["Does not apply", "Không áp dụng"], not_assessed: ["Not judged yet", "Chưa đánh giá"] },
    rights: { open: ["Open to everyone", "Mở cho mọi người"], restricted: ["Members only", "Chỉ dành cho thành viên"], permission_pending: ["Waiting for permission", "Đang chờ cho phép"], unknown: ["Not known", "Chưa rõ"] }
  };
  const statuses = {
    DRAFT: ["Draft", "Bản nháp"], EVIDENCE_REVIEWED: ["Evidence reviewed", "Đã thẩm định bằng chứng"], LOCAL_VALIDATION_REQUIRED: ["Needs local validation", "Cần kiểm chứng tại chỗ"],
    APPROVED_REFERENCE: ["Approved reference", "Tài liệu tham khảo đã phê duyệt"], CLINICALLY_APPROVED: ["Approved for clinical use", "Đã phê duyệt dùng lâm sàng"], SUPERSEDED: ["Replaced", "Đã được thay thế"], RETIRED: ["Retired", "Ngừng sử dụng"]
  };
  const moves = {
    DRAFT: ["Send back to the author", "Trả lại người soạn"], EVIDENCE_REVIEWED: ["Accept the evidence", "Xác nhận bằng chứng"], LOCAL_VALIDATION_REQUIRED: ["Ask for local validation", "Yêu cầu kiểm chứng tại chỗ"],
    APPROVED_REFERENCE: ["Approve as a reference", "Phê duyệt làm tài liệu tham khảo"], CLINICALLY_APPROVED: ["Approve for clinical use", "Phê duyệt dùng lâm sàng"], RETIRED: ["Retire", "Ngừng sử dụng"]
  };
  const roleNames = {
    metadata_ingestor: ["contributor", "người đóng góp"], scientific_reviewer: ["reviewer", "người thẩm định"], knowledge_approver: ["approver", "người phê duyệt"], steward: ["steward", "người quản lý tri thức"],
    vki_reader: ["reader", "người đọc"], vki_auditor: ["auditor", "người kiểm toán"], rights_officer: ["rights officer", "người phụ trách bản quyền"], journal_verifier: ["journal verifier", "người xác minh tạp chí"],
    article_source_verifier: ["source verifier", "người xác minh nguồn"], vki_backup_operator: ["backup operator", "người sao lưu"]
  };
  // The server answers in English. These are the answers a writer meets most.
  const answers = [
    [/at least one claim is required/, "Cần ít nhất một nhận định."], [/at least one source is required/, "Cần ít nhất một nguồn."],
    [/every claim needs a source|must link to at least one source/, "Mỗi nhận định phải gắn với ít nhất một nguồn."], [/needs year/, "Nguồn cần có năm xuất bản."],
    [/owner \(accountable/, "Cần ghi người chịu trách nhiệm."], [/evidence_population must/, "Cần chọn bằng chứng đến từ nhóm người nào."],
    [/pediatric_appraisal/, "Bằng chứng từ người lớn cần được đánh giá về mức áp dụng cho trẻ em."], [/certainty must/, "Cần đánh giá độ chắc chắn."],
    [/limitations must/, "Cần nêu hạn chế."], [/review_due is required/, "Cần có ngày xem lại."], [/review_due must be in the future/, "Ngày xem lại phải ở tương lai."],
    [/license or terms/, "Cần ghi quyền sử dụng và giấy phép."], [/deputy_owner/, "Nội dung trọng yếu cần một người thay thế, khác với người chịu trách nhiệm."],
    [/title and summary/, "Cần có tên và tóm tắt."], [/age_groups are required/, "Cần chọn ít nhất một nhóm tuổi."], [/claim must be an object with non-empty/, "Có nhận định còn để trống."],
    [/each source must be an object with a title/, "Có nguồn chưa có tên."], [/requires DOI, PMID/, "Mỗi nguồn cần có DOI hoặc PMID."], [/seems to contain/, "Nội dung có vẻ chứa thông tin cá nhân. Hãy xóa đi."],
    [/independent of the/, "Người thẩm định và phê duyệt không được là người đã soạn hoặc đã thẩm định bản ghi này."], [/reason/, "Cần ghi lý do."],
    [/IAM role required/, "Vai trò của bạn không cho phép thao tác này."], [/requires approval_authority/, "Cần ghi đơn vị phê duyệt."], [/clinical_approval_ref/, "Cần ghi số quyết định của bệnh viện."],
    [/changed since you opened/, "Bản ghi đã thay đổi sau khi bạn mở. Hãy hủy và đọc lại trước khi quyết định."], [/reload the page/, "Hãy tải lại trang và mở lại bản ghi."],
    [/details the form cannot show/, "Bản ghi có chi tiết mà biểu mẫu không hiển thị được. Hãy sửa bằng lệnh sana-kernel revise."],
    [/already open in another tab/, "Đang có một cửa sổ đăng nhập khác."], [/timed out/, "Hết thời gian chờ đăng nhập."], [/not a DOI/, "Đây không phải là DOI."]
  ];
  const answer = (text) => [text, (answers.find(([pattern]) => pattern.test(text)) || [0, text])[1]];

  // -- Pieces -----------------------------------------------------------------

  const field = (name, label, control, wide = true) => `<div class="field${wide ? " wide" : ""}"><label for="desk-${name}">${bi(label, "span", "inline")}</label>${control}</div>`;
  const input = (name, label, type = "text", wide = true) => field(name, label, `<input id="desk-${name}" data-field="${name}" type="${type}" autocomplete="off" value="${esc(form[name])}">`, wide);
  const area = (name, label, rows, value = form[name]) => field(name, label, `<textarea id="desk-${name}" data-field="${name}" rows="${rows}">${esc(value)}</textarea>`);
  const option = (value, pair, current) => `<option value="${esc(value)}"${value === current ? " selected" : ""}>${esc(`${pair[1]} · ${pair[0]}`)}</option>`;
  const select = (name, label, options) => field(name, label, `<select id="desk-${name}" data-field="${name}">${options.map(([value, pair]) => option(value, pair, form[name])).join("")}</select>`, false);
  const chips = (name, label, terms) => `<fieldset class="wide"><legend>${bi(label, "span", "inline")}</legend><div class="chips">${terms.map(([value, en, vi]) =>
    `<label><input type="checkbox" data-list="${name}" value="${esc(value)}"${form[name].includes(value) ? " checked" : ""}>${bi([en, vi], "span", "inline")}</label>`).join("")}</div></fieldset>`;

  function sourceRows() {
    return `<ol class="sources">${form.sources.map((source, i) => `<li><span>${esc([source.title, source.year].filter(Boolean).join(", "))} <code>${esc(source.doi || (source.pmid ? `PMID ${source.pmid}` : ""))}</code></span>
      <button type="button" class="plain" data-drop-source="${i}">${bi(["Remove", "Bỏ"], "span", "inline")}</button></li>`).join("")}</ol>
      ${form.sources.length ? "" : bi(["No source yet. Add one by its *DOI*.", "Chưa có nguồn. Hãy thêm bằng *DOI*."], "p", "columns quiet")}
      <div class="ask"><input id="desk-doi" type="text" autocomplete="off" placeholder="10.1007/s00247-023-05604-x" aria-label="DOI"><button class="button" type="button" data-add-source>${bi(["Add source", "Thêm nguồn"], "span", "inline")}</button></div>
      <div id="desk-source-note" role="status"></div>`;
  }

  function claimRows() {
    return `${form.claims.map((claim, i) => `<div class="claim"><label for="desk-claim-${i}">${bi([`Statement ${i + 1}`, `Nhận định ${i + 1}`], "span", "inline")}</label>
      <textarea id="desk-claim-${i}" data-claim="${i}" rows="2">${esc(claim.text)}</textarea>
      <div class="chips">${form.sources.map((_, n) => `<label><input type="checkbox" data-claim-source="${i}" value="${n + 1}"${claim.sources.includes(n + 1) ? " checked" : ""}>${bi([`Source ${n + 1}`, `Nguồn ${n + 1}`], "span", "inline")}</label>`).join("")}
      ${form.claims.length > 1 ? `<button type="button" class="plain" data-drop-claim="${i}">${bi(["Remove", "Bỏ"], "span", "inline")}</button>` : ""}</div></div>`).join("")}
      <div><button class="button" type="button" data-add-claim>${bi(["Add a statement", "Thêm nhận định"], "span", "inline")}</button></div>`;
  }

  function formView() {
    return `<form class="tool desk" id="desk-form">
      ${form.id ? `<p class="wide">${biHtml(`<b>Editing ${esc(form.id)}.</b> Saving withdraws any review so far.`, `<b>Đang sửa ${esc(form.id)}.</b> Khi lưu, kết quả thẩm định trước đó bị hủy.`, "span", "columns")}</p>` : ""}
      ${select("kind", ["Kind of record", "Loại bản ghi"], Object.entries(kinds))}
      ${select("domain", ["Field", "Lĩnh vực"], TERMS.domains.terms.map(([code, en, vi]) => [code, [en, vi]]))}
      ${input("title", ["Title", "Tên"])}
      ${area("summary", ["Summary, in your own words", "Tóm tắt bằng lời của bạn"], 3)}
      <fieldset class="wide"><legend>${bi(["Sources", "Nguồn"], "span", "inline")}</legend><div id="desk-sources">${sourceRows()}</div></fieldset>
      <fieldset class="wide"><legend>${bi(["Statements, each with its source", "Các nhận định, mỗi nhận định gắn với nguồn"], "span", "inline")}</legend><div id="desk-claims">${claimRows()}</div></fieldset>
      ${chips("age_groups", ["Age groups", "Nhóm tuổi"], TERMS.age_groups.terms)}
      ${chips("modalities", ["Imaging technique", "Kỹ thuật hình ảnh"], TERMS.modalities.terms.filter(([code]) => !["not_applicable", "other"].includes(code)))}
      ${select("evidence_population", ["Who the evidence comes from", "Bằng chứng đến từ nhóm người nào"], Object.entries(choices.evidence_population))}
      ${select("certainty", ["How certain it is", "Độ chắc chắn"], Object.entries(choices.certainty))}
      ${area("pediatric_appraisal", ["If it comes from adults: why it may apply to children", "Nếu lấy từ người lớn: vì sao có thể áp dụng cho trẻ em"], 2)}
      ${area("limitations", ["Limits, one per line", "Hạn chế, mỗi dòng một ý"], 2, form.limitations.join("\n"))}
      ${input("owner", ["Responsible person", "Người chịu trách nhiệm"], "text", false)}
      ${input("deputy_owner", ["Deputy, for critical content", "Người thay thế, với nội dung trọng yếu"], "text", false)}
      ${input("review_due", ["Review again on", "Ngày xem lại"], "date", false)}
      ${select("rights", ["Who may read it", "Ai được đọc"], Object.entries(choices.rights))}
      ${input("license", ["Licence of this text", "Giấy phép của nội dung này"], "text", false)}
      <div class="chips wide"><label><input type="checkbox" id="desk-ai" data-field="ai_assisted"${form.ai_assisted ? " checked" : ""}>${bi(["AI helped to write this", "Có AI hỗ trợ soạn"], "span", "inline")}</label></div>
      ${form.id ? field("reason", ["Reason for the change", "Lý do sửa"], `<input id="desk-reason" type="text" value="${esc(reason)}">`) : ""}
      <div class="wide ask"><button class="button" type="button" data-check>${bi(["Check", "Kiểm tra"], "span", "inline")}</button><button class="button primary" type="submit">${bi(form.id ? ["Save the change", "Lưu thay đổi"] : ["Save as draft", "Lưu bản nháp"], "span", "inline")}</button>
      <button class="plain" type="button" data-clear>${bi(["Start again", "Làm lại từ đầu"], "span", "inline")}</button></div>
      <div class="wide" id="desk-result" role="status"></div>
    </form>`;
  }

  function sessionBar() {
    if (!isLocal()) return notice(["You can read this page, but *writing works only* when SANA Kernel runs on your computer.", "Bạn có thể xem trang này, nhưng *chỉ soạn được* khi SANA Kernel chạy trên máy của bạn."]);
    if (!session) return notice(["Connecting.", "Đang kết nối."]);
    if (!session.configured) return notice(["You can write and *check* here. To save, your IT team connects a login server: deploy/keycloak in the repository, then sana-web --remember --issuer and its address.", "Bạn có thể soạn và *kiểm tra* tại đây. Để lưu, bộ phận CNTT cần kết nối máy chủ đăng nhập: thư mục deploy/keycloak, rồi sana-web --remember --issuer kèm địa chỉ."]);
    if (!session.signed_in) return `${notice(["Sign in to save, review or approve. The page of your *login server* opens in a new tab.", "Đăng nhập để lưu, thẩm định hoặc phê duyệt. Trang của *máy chủ đăng nhập* sẽ mở ở thẻ mới."])}<div><button class="button primary" type="button" data-sign-in>${bi(["Sign in", "Đăng nhập"], "span", "inline")}</button></div>`;
    const names = (side) => esc(session.roles.map((role) => (roleNames[role] || [role, role])[side]).join(", "));
    return `${biHtml(`Signed in as <b>${names(0)}</b>.`, `Đã đăng nhập với vai trò <b>${names(1)}</b>.`, "p", "columns")}<div><button class="button" type="button" data-sign-out>${bi(["Sign out here", "Đăng xuất tại đây"], "span", "inline")}</button></div>`;
  }

  function moveForm(record) {
    const target = moving.target, official = ["APPROVED_REFERENCE", "CLINICALLY_APPROVED"].includes(target);
    return `<form class="tool" id="move-form"><h4>${bi(moves[target], "span", "inline")}</h4>
      <label for="move-reason">${bi(["Reason. It stays on record.", "Lý do. Nội dung này được lưu lại."], "span", "inline")}</label><textarea id="move-reason" rows="2" required></textarea>
      ${official ? `<label for="move-authority">${bi(["Body that approves, for example the department board", "Đơn vị phê duyệt, ví dụ hội đồng khoa"], "span", "inline")}</label><input id="move-authority" type="text" required>` : ""}
      ${target === "CLINICALLY_APPROVED" ? `<label for="move-reference">${bi(["Number of the hospital's decision", "Số quyết định của bệnh viện"], "span", "inline")}</label><input id="move-reference" type="text" required>` : ""}
      <div class="ask"><button class="button primary" type="submit" data-id="${esc(record.id)}">${bi(["Confirm", "Xác nhận"], "span", "inline")}</button><button class="plain" type="button" data-cancel>${bi(["Cancel", "Hủy"], "span", "inline")}</button></div>
      <div id="move-note" role="status"></div></form>`;
  }

  // What a reviewer decides on besides the statements and their sources.
  function basis(record) {
    const named = (list, codes) => [1, 2].map((side) => codes.map((code) => (list.find((term) => term[0] === code) || [code, code, code])[side]).join(", "));
    const chosen = (name) => choices[name][record[name]] || [record[name], record[name]];
    const same = (value) => [value, value];
    const rows = [
      [["Age groups", "Nhóm tuổi"], named(TERMS.age_groups.terms, record.age_groups)], [["Imaging technique", "Kỹ thuật hình ảnh"], named(TERMS.modalities.terms, record.modalities)],
      [["Evidence comes from", "Bằng chứng đến từ"], chosen("evidence_population")], [["Why it may apply to children", "Vì sao có thể áp dụng cho trẻ em"], same(record.pediatric_appraisal)],
      [["Certainty", "Độ chắc chắn"], chosen("certainty")], [["Limits", "Hạn chế"], same(record.limitations.join("; "))], [["Conflicting evidence", "Bằng chứng trái chiều"], same(record.conflicting_evidence.join("; "))],
      [["Responsible person", "Người chịu trách nhiệm"], same([record.owner, record.deputy_owner].filter(Boolean).join(", "))], [["Review again on", "Ngày xem lại"], same(record.review_due)],
      [["Who may read it", "Ai được đọc"], chosen("rights")], [["Licence", "Giấy phép"], same(record.license)]
    ];
    return `<ul class="claims">${rows.filter(([, value]) => value[0]).map(([label, value]) => `<li>${bi(label, "b", "inline")}: ${value[0] === value[1] ? esc(value[0]) : bi(value, "span", "inline")}</li>`).join("")}</ul>`;
  }

  function recordList() {
    if (!session || !session.signed_in) return "";
    if (!records.length) return bi(["No records yet. Your first draft will appear here.", "Chưa có bản ghi. Bản nháp đầu tiên của bạn sẽ hiện ở đây."], "p", "columns quiet");
    return `<ul class="refs">${records.map((record) => `<li class="ref"><h3 lang="und">${esc(record.title)}</h3><p>${esc(record.summary)}</p>
      <ol class="claims">${record.claims.map((claim) => `<li>${esc(claim.text)} <span class="quiet">[${esc((claim.source_ids || []).map((id) => id.replace("SRC-", "")).join(", "))}]</span></li>`).join("")}</ol>
      <p class="quiet">${record.sources.map((source, i) => `[${i + 1}] ${source.doi ? `<a href="https://doi.org/${encodeURI(source.doi)}" target="_blank" rel="noopener noreferrer">${esc(source.title)}</a>` : esc(source.title)}`).join(" · ")}</p>
      <p class="ref-foot">${bi(statuses[record.status], "b", "inline")}<code>${esc(record.id)}</code><span>v${esc(record.version)}</span>${record.ai_assisted ? bi(["written with AI", "có AI hỗ trợ"], "span", "inline") : ""}</p>
      ${basis(record)}
      ${record.partial ? notice([`This record holds *more than this page shows*. Read or edit it with the command line: sana-kernel get ${record.id}`, `Bản ghi này có *nhiều chi tiết hơn phần hiển thị ở đây*. Hãy đọc hoặc sửa bằng dòng lệnh: sana-kernel get ${record.id}`]) : ""}
      ${record.gaps.length ? `<div class="missing">${bi(["Still needed before approval:", "Còn thiếu trước khi phê duyệt:"], "b", "columns")}<ul class="claims">${record.gaps.map((gap) => `<li>${bi(answer(gap), "span", "columns")}</li>`).join("")}</ul></div>` : ""}
      <div class="ask">${record.editable ? `<button class="button" type="button" data-edit="${esc(record.id)}">${bi(["Edit", "Sửa"], "span", "inline")}</button>` : ""}
      ${record.actions.map((target) => `<button class="button" type="button" data-move="${esc(target)}" data-id="${esc(record.id)}" data-revision="${esc(record.revision)}">${bi(moves[target], "span", "inline")}</button>`).join("")}</div>
      ${moving && moving.id === record.id ? moveForm(record) : ""}
      <details><summary>${bi(["History", "Lịch sử"], "span", "inline")}</summary><ul class="claims">${record.history.map((event) =>
        `<li>${esc(event.at.slice(0, 16).replace("T", " "))} · ${bi(statuses[event.to] || [event.to, event.to], "b", "inline")} · ${bi(roleNames[event.role] || [event.role, event.role], "span", "inline")} · ${esc(event.reason)}</li>`).join("")}</ul></details></li>`).join("")}</ul>`;
  }

  function checkResult(result) {
    if (result.problem) return notice(["*Not ready.* " + answer(result.problem)[0].replace(/\*/g, ""), "*Chưa được.* " + answer(result.problem)[1].replace(/\*/g, "")]);
    if (!result.gaps.length) return notice(["*Complete.* It has everything approval needs. A reviewer still decides.", "*Đã đầy đủ.* Có mọi thông tin cần cho phê duyệt. Người thẩm định vẫn là người quyết định."]);
    return `${notice(["*Can be saved as a draft.* Approval will still need:", "*Lưu nháp được.* Để phê duyệt vẫn cần:"])}<ul class="claims">${result.gaps.map((gap) => `<li>${bi(answer(gap), "span", "columns")}</li>`).join("")}</ul>`;
  }

  // -- Talking to the server ----------------------------------------------------

  const put = (id, markup) => {
    const node = document.getElementById(id);
    // eslint-disable-next-line no-unsanitized/property -- only results of the functions above are passed
    if (node) node.innerHTML = markup;
  };

  async function send(path, body) {
    const response = await ask(path, body);
    const result = await response.json();
    if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
    return result;
  }

  async function reload() {
    try {
      const state = await send("desk");
      session = state;
      records = state.records;
    } catch (error) {
      session = session || { configured: false, signed_in: false, roles: [] };
      put("desk-session", notice(answer(error.message)));
      return;
    }
    put("desk-session", sessionBar());
    put("desk-records", recordList());
  }

  async function signIn() {
    put("desk-session", notice(["Finish the sign-in in the *new tab*, then come back here.", "Hãy đăng nhập ở *thẻ mới*, rồi quay lại đây."]));
    await send("desk/sign-in", {});
    await reload();
  }

  // Tokens last a few minutes. The login server remembers the person, so renewing is quick.
  async function signedIn(action) {
    try {
      return await action();
    } catch (error) {
      if (error.status !== 401) throw error;
      await signIn();
      return action();
    }
  }

  async function save() {
    reason = document.getElementById("desk-reason") ? document.getElementById("desk-reason").value : "";
    try {
      const saved = await signedIn(() => send("desk/save", { form, reason }));
      form = empty();
      reason = "";
      put("desk-form-holder", formView());
      put("desk-result", notice([`*Saved* as ${saved.id}, version ${saved.version}. Another person reviews it next.`, `*Đã lưu* thành ${saved.id}, phiên bản ${saved.version}. Bước tiếp theo do người khác thẩm định.`]));
      await reload();
    } catch (error) {
      put("desk-result", notice(answer(error.message)));
    }
  }

  async function move(id) {
    const value = (name) => (document.getElementById(name) ? document.getElementById(name).value : "");
    const request = { id, revision: moving.revision, target: moving.target, reason: value("move-reason"), authority: value("move-authority"), reference: value("move-reference") };
    try {
      await signedIn(() => send("desk/move", request));
      moving = null;
      await reload();
    } catch (error) {
      put("move-note", notice(answer(error.message)));
    }
  }

  async function addSource() {
    const doi = document.getElementById("desk-doi").value;
    put("desk-source-note", notice(["Asking Crossref.", "Đang hỏi Crossref."]));
    try {
      use(await send(`source?doi=${encodeURIComponent(doi)}`));
      put("desk-sources", sourceRows());
      put("desk-claims", claimRows());
    } catch (error) {
      put("desk-source-note", notice(answer(error.message)));
    }
  }

  function use(article) {
    if (form.sources.some((source) => source.doi === article.doi)) return;
    form.sources.push({ title: article.title, doi: article.doi, pmid: article.pmid || "", year: article.year || "" });
    // With one source, every statement comes from it unless the writer says otherwise.
    if (form.sources.length === 1) form.claims.forEach((claim) => { claim.sources = [1]; });
  }

  // -- Page -------------------------------------------------------------------

  function page() {
    if (!asked) {
      asked = true;
      connected().then(() => {
        refresh();
        if (isLocal()) reload();
      });
    }
    return `${heading(["Knowledge desk", "Bàn soạn tri thức"], ["Write what the evidence says, link every *statement* to its *source*, and pass it to another person for review.", "Viết điều bằng chứng cho thấy, gắn mỗi *nhận định* với *nguồn*, rồi chuyển cho người khác thẩm định."])}
      <div class="tool" id="desk-session">${sessionBar()}</div>
      ${session && session.signed_in ? section(["Records", "Các bản ghi"], `<div id="desk-records">${recordList()}</div>`) : `<div id="desk-records"></div>`}
      ${section(["Write", "Soạn thảo"], `<div id="desk-form-holder">${formView()}</div>`)}
      ${rule(["Your words, not the article's", "Lời của bạn, không chép bài báo"], ["State facts in *your own words* and cite them. Never include anything about a *patient*.", "Nêu dữ kiện bằng *lời của mình* và dẫn nguồn. Không bao giờ ghi thông tin về *người bệnh*."])}`;
  }

  return {
    page, use,
    click(target) {
      const at = (name) => target.closest(`[data-${name}]`);
      if (at("sign-in")) signIn().catch((error) => put("desk-session", notice(answer(error.message))));
      else if (at("sign-out")) send("desk/sign-out", {}).then(reload);
      else if (at("add-source")) addSource();
      else if (at("drop-source")) {
        const n = Number(at("drop-source").dataset.dropSource) + 1;
        form.sources.splice(n - 1, 1);
        form.claims.forEach((claim) => { claim.sources = claim.sources.filter((s) => s !== n).map((s) => (s > n ? s - 1 : s)); });
        put("desk-sources", sourceRows());
        put("desk-claims", claimRows());
      } else if (at("add-claim")) {
        form.claims.push({ text: "", sources: form.sources.length === 1 ? [1] : [] });
        put("desk-claims", claimRows());
      } else if (at("drop-claim")) {
        form.claims.splice(Number(at("drop-claim").dataset.dropClaim), 1);
        put("desk-claims", claimRows());
      } else if (at("check")) {
        if (isLocal()) send("desk/check", { form }).then((result) => put("desk-result", checkResult(result))).catch((error) => put("desk-result", notice(answer(error.message))));
        else put("desk-result", sessionBar());
      } else if (at("clear")) {
        form = empty();
        put("desk-form-holder", formView());
      } else if (at("edit")) {
        signedIn(() => send(`desk/record?id=${encodeURIComponent(at("edit").dataset.edit)}`)).then((stored) => {
          form = { ...empty(), ...stored };
          put("desk-form-holder", formView());
          document.getElementById("desk-form-holder").scrollIntoView();
        }).catch((error) => put("desk-session", notice(answer(error.message))));
      } else if (at("move")) {
        moving = { id: at("move").dataset.id, target: at("move").dataset.move, revision: Number(at("move").dataset.revision) };
        put("desk-records", recordList());
        document.getElementById("move-reason").focus();
      } else if (at("cancel")) {
        // Read again: someone may have changed the record meanwhile.
        moving = null;
        put("desk-records", recordList());
        reload();
      }
    },
    input(target) {
      const { dataset, value, checked } = target;
      if (dataset.field === "ai_assisted") form.ai_assisted = checked;
      else if (dataset.field === "limitations") form.limitations = value.split("\n");
      else if (dataset.field) form[dataset.field] = value;
      else if (dataset.list) form[dataset.list] = checked ? [...form[dataset.list], value] : form[dataset.list].filter((item) => item !== value);
      else if (dataset.claim) form.claims[dataset.claim].text = value;
      else if (dataset.claimSource) {
        const claim = form.claims[dataset.claimSource];
        claim.sources = checked ? [...claim.sources, Number(value)].sort() : claim.sources.filter((n) => n !== Number(value));
      }
    },
    submit(event) {
      if (event.target.id === "desk-form") {
        if (isLocal() && session && session.configured) save();
        else put("desk-result", sessionBar());
      } else if (event.target.id === "move-form") move(event.target.querySelector("[data-id]").dataset.id);
    }
  };
};
