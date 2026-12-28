// Today: one figure, one question and the newest articles, chosen by the date, so that opening
// SANA Kernel is worth a minute every day. Nothing about the reader is kept for this.
window.SANA_TODAY = (ui) => {
  "use strict";

  const { bi, esc, section, ask, isLocal, connected, documents, gallery } = ui;

  const byId = (id) => document.getElementById(id);
  const now = new Date();
  // The same choice all day, in the reader's own time zone.
  const day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);
  let figure = null, latest = [], picked = null;

  const questions = () => ui.lessons().flatMap((lesson) => lesson.questions.map((question) => ({ ...question, lesson })));

  async function chooseFigure() {
    // Sources and techniques take turns; a pair that has no figure yet passes its turn on. Only
    // images are asked for, because a table or a flow chart is no riddle.
    const sources = ["", "epos", "pedrad", "cirse", "assistant"], techniques = ["radiograph", "ultrasound_image", "ct_image", "mri_image", "fluoroscopy_image"];
    for (let turn = 0; turn < 10; turn += 1) {
      const source = sources[(day + turn) % sources.length], kind = techniques[(Math.floor(day / sources.length) + day + turn) % techniques.length];
      const at = async (from) => { const response = await ask(`figures?source=${source}&kind=${kind}&from=${from}`); return response.ok ? response.json() : { total: 0, figures: [] }; };
      const { total } = await at(0);
      if (total) return { source, ...(await at((day * 7919) % total)).figures[0] };
    }
    return null;
  }

  function figureCard() {
    if (!figure) return `<div class="panel">${bi(["Figure of the day", "Hình của ngày"], "h3", "stack")}${bi(isLocal() ? ["It appears once the figures have been read.", "Hình sẽ hiện khi đã đọc xong các hình."] : ["It appears when SANA Kernel runs on your computer.", "Hình hiện khi SANA Kernel chạy trên máy của bạn."], "p", "quiet stack")}</div>`;
    return `<div class="panel">${bi(["Figure of the day", "Hình của ngày"], "h3", "stack")}<button type="button" class="shot" data-today-figure aria-label="${esc(figure.label)}"><img src="${esc(figure.image)}" alt="" decoding="async"></button>
      ${bi(["What do you see? Decide before you open the caption.", "Bạn thấy gì? Hãy tự trả lời trước khi mở chú thích."], "p", "stack")}
      <details><summary>${bi(["Show the caption", "Xem chú thích"], "span", "inline")}</summary><p lang="en">${esc(figure.caption)}</p><p class="quiet" lang="en">${esc([figure.article.by, figure.article.in, figure.article.year].filter(Boolean).join(", "))}. ${esc(figure.licence[0])}</p></details></div>`;
  }

  function questionCard() {
    const all = questions();
    if (!all.length) return "";
    const question = all[day % all.length];
    return `<div class="panel" id="today-question">${bi(["Question of the day", "Câu hỏi của ngày"], "h3", "stack")}${bi(question.stem, "p", "stack")}
      <div class="answers">${question.options.map((option, place) => `<button type="button" data-today-answer="${place}" class="${picked === null ? "" : place === question.answer ? "right" : place === picked ? "wrong" : ""}"${picked === null ? "" : " disabled"}>${bi(option, "span", "stack")}</button>`).join("")}</div>
      ${picked === null ? "" : `${bi(picked === question.answer ? ["*Right.*", "*Đúng.*"] : ["*Not quite.* The right answer is marked.", "*Chưa đúng.* Đáp án đúng đã được đánh dấu."], "p", "stack")}${bi(question.why, "p", "stack")}<p class="links"><button type="button" data-today-lesson="${esc(question.lesson.id)}">${bi(["Open the lesson", "Mở bài học"], "span", "inline")}</button></p>`}</div>`;
  }

  function latestCard() {
    // Radiology Assistant rarely changes, so it has no news.
    const rows = latest.filter((channel) => channel.entries.length && channel.id !== "assistant");
    return `<div class="panel">${bi(["Newest in the channels", "Mới nhất trong các kênh"], "h3", "stack")}${rows.length ? `<ul class="newest">${rows.map((channel) => `<li>${bi(documents.names[channel.id] || [channel.name, channel.name], "b", "stack")}${channel.entries.slice(0, channel.id === "pedrad" ? 2 : 1).map((entry) => `<button type="button" class="plain" lang="en" data-today-article="${esc(entry.key)}" data-from="${esc(channel.id)}">${esc(entry.title)}</button>`).join("")}</li>`).join("")}</ul>`
      : bi(isLocal() ? ["The channels are being read for the first time.", "Đang đọc các kênh lần đầu."] : ["They appear when SANA Kernel runs on your computer.", "Mục này hiện khi SANA Kernel chạy trên máy của bạn."], "p", "quiet stack")}</div>`;
  }

  function cards() {
    return section(["Today", "Hôm nay"], `<div class="panels today">${figureCard()}${questionCard()}${latestCard()}</div>`);
  }

  const draw = () => { const node = byId("today"); if (node) node.innerHTML = cards(); };

  return {
    async fill() {
      draw();
      await connected();
      if (!isLocal()) return;
      try {
        const response = await ask("latest");
        if (response.ok) latest = (await response.json()).channels;
        figure = figure || await chooseFigure();
      } catch { /* The question still shows. */ }
      draw();
    },
    click(target) {
      const at = (name) => target.closest(`[data-${name}]`);
      if (at("today-answer")) { picked = Number(at("today-answer").dataset.todayAnswer); byId("today-question").outerHTML = questionCard(); }
      else if (at("today-lesson")) ui.openLesson(at("today-lesson").dataset.todayLesson);
      else if (at("today-article")) ui.read(at("today-article").dataset.todayArticle, at("today-article").dataset.from);
      else if (at("today-figure")) gallery.open([figure], 0);
      else return false;
      return true;
    }
  };
};
