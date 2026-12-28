// Turns a lesson into a video on this computer: slides are drawn on a canvas and recorded by the
// browser, silently or with the reader's own voice. Nothing is uploaded; the reader does that.
window.SANA_VIDEO = (ui) => {
  "use strict";

  const { bi, esc, ask, safeLink } = ui;
  const W = 1280, H = 720;
  let run = null, made = null;

  const byId = (id) => document.getElementById(id);
  const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  // A changed version may be shown only when the licence allows changes.
  // A lesson built on PubMed abstracts quotes them briefly and has no licence to publish a video under.
  const allowed = (lesson) => lesson.source.kind !== "abstracts" && !/\bND\b/i.test(lesson.source.licence[0]);

  // -- Slides ------------------------------------------------------------------------------

  function slidesOf(lesson, side) {
    const say = (pair) => pair[side], { source } = lesson;
    const words = (en, vi) => (side ? vi : en);
    const credit = `${source.authors} ${source.journal}, ${source.year}. ${source.licence[0]}`;
    const slides = [{ kind: "title", title: say(lesson.title), lines: [words("Self-study lesson, no CME credit", "Bài tự học, không cấp tín chỉ CME"), words("Draft written with AI, not reviewed by a doctor", "Bản nháp soạn với AI, chưa có bác sĩ thẩm định")] },
      { title: words("What you will learn", "Bạn sẽ học được gì"), lines: lesson.outcomes.map(say) }];
    lesson.sections.forEach((part) => {
      let lines = [];
      const flush = () => { if (lines.length) slides.push({ title: say(part.title), lines, chapter: true }); lines = []; };
      part.blocks.forEach((one) => {
        if (one.text || one.reason) { lines.push(say(one.text || one.reason)); if (lines.length === 2) flush(); }
        else if (one.prose) { flush(); say(one.prose).replace(/\s*\[\d+\]/g, "").split(/(?<=[.!?])\s+/).forEach((line) => { lines.push(line); if (lines.length === 2) flush(); }); flush(); }
        else if (one.table) { flush(); slides.push({ title: say(one.table.caption), lines: one.table.rows.map((row) => row.map(say).join(": ").replace(/\s*\[\d+\]/g, "")) }); }
        else if (one.figure) { flush(); slides.push({ kind: "figure", title: `${say(part.title)}: ${one.figure.label}`, image: one.figure.image, lines: [say(one.point)], credit: `${one.figure.label}. ${credit}` }); }
        else { flush(); slides.push({ kind: "ask", title: words("Think first", "Suy nghĩ trước"), lines: [say(one.ask)] }, { title: words("Answer", "Lời giải"), lines: [say(one.answer)] }); }
      });
      flush();
    });
    slides.push({ title: words("Key points", "Điểm cần nhớ"), lines: lesson.points.map(say), chapter: true },
      { title: words("Source and licence", "Nguồn và giấy phép"), lines: [`${source.authors} ${source.title} ${source.journal}, ${source.year}.`, `https://doi.org/${source.doi}`, words(`Figures: ${source.licence[0]}. Text shortened and rewritten for teaching.`, `Hình: ${source.licence[0]}. Nội dung được rút gọn và viết lại để giảng dạy.`), words("For education. Not for the care of a patient.", "Dùng cho học tập. Không dùng để chăm sóc người bệnh.")], chapter: true });
    const slow = side ? 0.34 : 0.42;
    return slides.map((slide) => ({ ...slide, seconds: Math.max(5, 2.5 + slow * [slide.title, ...slide.lines].join(" ").split(/\s+/).length) + (slide.kind === "figure" ? 4 : 0) + (slide.kind === "ask" ? 4 : 0) }));
  }

  function wrap(ctx, text, width) {
    const lines = [""];
    text.split(/\s+/).forEach((word) => {
      const longer = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word;
      if (ctx.measureText(longer).width <= width || !lines[lines.length - 1]) lines[lines.length - 1] = longer; else lines.push(word);
    });
    return lines;
  }

  const font = (size, weight = 400) => `${weight} ${size}px "Be Vietnam Pro", sans-serif`;

  function write(ctx, text, x, y, width, size, weight, colour) {
    ctx.font = font(size, weight);
    ctx.fillStyle = colour;
    const lines = wrap(ctx, text, width);
    lines.forEach((line, i) => ctx.fillText(line, x, y + i * size * 1.36));
    return y + lines.length * size * 1.36;
  }

  // The largest type size at which everything on the slide still fits.
  function fit(ctx, lines, width, height, gap) {
    for (let size = 36; size > 18; size -= 2) {
      ctx.font = font(size);
      if (lines.reduce((total, line) => total + wrap(ctx, line, width).length * size * 1.36 + gap, 0) <= height) return size;
    }
    return 18;
  }

  function paint(ctx, slide, number, total, done) {
    ctx.fillStyle = "#0a1315"; ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = "top";
    const quiet = "#a9bcbc", ink = "#eef5f4", accent = "#ff7a55", teal = "#74cdbf";
    if (slide.kind === "title") {
      const next = write(ctx, slide.title, 90, 190, W - 180, 54, 800, ink);
      slide.lines.reduce((y, line) => write(ctx, line, 90, y, W - 180, 26, 400, quiet) + 6, next + 34);
      write(ctx, "SANA Kernel", 90, 90, 600, 28, 800, teal);
    } else {
      const top = Math.max(150, write(ctx, slide.title, 60, 46, W - 120, 36, 800, slide.kind === "ask" ? accent : teal) + 26);
      const beside = slide.kind === "figure" && slide.bitmap, x = beside ? 860 : 60, width = beside ? W - 920 : W - 140;
      if (beside) {
        const scale = Math.min(760 / slide.bitmap.width, (H - top - 90) / slide.bitmap.height);
        ctx.drawImage(slide.bitmap, 60, top, slide.bitmap.width * scale, slide.bitmap.height * scale);
      }
      const bullets = slide.lines.length > 1, size = fit(ctx, slide.lines, width - (bullets ? 34 : 0), H - top - 90, 20);
      slide.lines.reduce((y, line) => {
        if (bullets) { ctx.fillStyle = accent; ctx.fillRect(x, y + size * 0.5, 14, 4); }
        return write(ctx, line, x + (bullets ? 34 : 0), y, width - (bullets ? 34 : 0), size, 400, ink) + 20;
      }, top);
      if (slide.credit) write(ctx, slide.credit, 60, H - 52, W - 260, 16, 400, quiet);
    }
    ctx.font = font(16); ctx.fillStyle = quiet; ctx.textAlign = "right"; ctx.fillText(`${number + 1} / ${total}`, W - 60, H - 50); ctx.textAlign = "left";
    ctx.fillStyle = "#26373a"; ctx.fillRect(0, H - 6, W, 6);
    ctx.fillStyle = teal; ctx.fillRect(0, H - 6, W * done, 6);
  }

  // -- Texts for YouTube ---------------------------------------------------------------------

  const stamp = (seconds) => { const ms = Math.round(seconds * 1000), pad = (value, size = 2) => String(value).padStart(size, "0"); return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)},${pad(ms % 1000, 3)}`; };

  // Each line of a slide gets its share of the slide's time.
  function captions(times) {
    const cues = [];
    times.forEach(({ slide, from, to }) => {
      const texts = slide.lines.length ? slide.lines : [slide.title], size = texts.reduce((total, text) => total + text.length, 0);
      let at = from;
      texts.forEach((text) => { const end = at + (to - from) * text.length / size; cues.push([at, end, text]); at = end; });
    });
    return cues.map(([from, to, text], i) => `${i + 1}\n${stamp(from)} --> ${stamp(to)}\n${text}\n`).join("\n");
  }

  function description(lesson, times, side) {
    const { source } = lesson, words = (en, vi) => (side ? vi : en);
    const chapters = times.filter(({ slide }, i) => i === 0 || (slide.chapter && slide.title !== times[i - 1].slide.title && !times.slice(0, i).some((past) => past.slide.title === slide.title)));
    return [lesson.title[side], "", lesson.needs[side], "", words("What you will learn:", "Bạn sẽ học được:"), ...lesson.outcomes.map((outcome) => `- ${outcome[side]}`), "", ...chapters.map(({ slide, from }) => `${clock(from)} ${slide.title}`), "",
      words("Source:", "Nguồn:"), `${source.authors} ${source.title} ${source.journal}, ${source.year}. https://doi.org/${source.doi}`, words(`Figures and content adapted under ${source.licence[0]} (${source.licence[1]}). Text shortened and rewritten.`, `Hình và nội dung được dùng lại theo ${source.licence[0]} (${source.licence[1]}). Nội dung đã rút gọn và viết lại.`), "",
      words("Drafted with AI and not reviewed by a doctor. For education only, no CME credit, not for the care of a patient.", "Soạn với AI, chưa có bác sĩ thẩm định. Chỉ dùng cho học tập, không cấp tín chỉ CME, không dùng để chăm sóc người bệnh."), "", "#radiology #paediatricradiology #chandoanhinhanh #nhikhoa"].join("\n");
  }

  // -- Recording -------------------------------------------------------------------------------

  async function pictures(slides) {
    await Promise.all(slides.filter((slide) => slide.image).map(async (slide) => {
      const response = await ask(`image?url=${encodeURIComponent(slide.image)}`);
      if (response.ok) slide.bitmap = await createImageBitmap(await response.blob());
    }));
    return slides.filter((slide) => slide.image && !slide.bitmap).length;
  }

  const say = (pair) => { const node = byId("video-status"); if (node) node.innerHTML = bi(pair, "p", "columns"); };

  async function start(lesson) {
    const side = document.querySelector("[name=video-language]:checked").value === "vi" ? 1 : 0, voice = document.querySelector("[name=video-sound]:checked").value === "voice";
    const canvas = byId("video-canvas"), ctx = canvas.getContext("2d");
    let sound = null;
    leave();
    if (voice) {
      try { sound = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { say(["The browser did not allow the *microphone*.", "Trình duyệt chưa cho phép dùng *micrô*."]); return; }
    }
    say(["Fetching the figures.", "Đang lấy hình."]);
    const slides = slidesOf(lesson, side), missing = await pictures(slides);
    await Promise.all([400, 800].map((weight) => document.fonts.load(font(30, weight), "ữ a")));
    const stream = canvas.captureStream(15);
    if (sound) sound.getAudioTracks().forEach((track) => stream.addTrack(track));
    const type = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/webm;codecs=vp9,opus", "video/webm"].find((one) => MediaRecorder.isTypeSupported(one));
    const recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 3_000_000 }), chunks = [];
    recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
    const mine = { recorder, sound, at: 0, began: performance.now(), slideBegan: performance.now(), times: [], timer: 0, voice, slides };
    recorder.onstop = () => {
      stream.getTracks().forEach((track) => track.stop());
      if (mine.dropped) return;
      made = { id: lesson.id, side, blob: new Blob(chunks, { type: type.split(";")[0] }), times: mine.times };
      if (byId("video-box")) byId("video-box").innerHTML = panel(lesson);
    };
    const total = slides.reduce((sum, slide) => sum + slide.seconds, 0);
    const step = () => {
      const now = performance.now(), slide = slides[mine.at], passed = (now - mine.slideBegan) / 1000;
      const before = slides.slice(0, mine.at).reduce((sum, one) => sum + one.seconds, 0);
      paint(ctx, slide, mine.at, slides.length, voice ? mine.at / slides.length : (before + Math.min(passed, slide.seconds)) / total);
      say(voice ? [`Recording. Slide *${mine.at + 1} of ${slides.length}*, ${clock((now - mine.began) / 1000)}. Speak, then press Next slide.`, `Đang thu. Slide *${mine.at + 1} trên ${slides.length}*, ${clock((now - mine.began) / 1000)}. Hãy nói, rồi bấm Slide sau.`]
        : [`Recording. Slide *${mine.at + 1} of ${slides.length}*, ${clock((now - mine.began) / 1000)} of ${clock(total)}. Keep this page in front.${missing ? ` ${missing} figures could not be fetched.` : ""}`, `Đang tạo. Slide *${mine.at + 1} trên ${slides.length}*, ${clock((now - mine.began) / 1000)} trên ${clock(total)}. Hãy để trang này luôn hiển thị.${missing ? ` ${missing} hình chưa lấy được.` : ""}`]);
      if (!voice && passed >= slide.seconds) next();
    };
    run = mine;
    document.querySelectorAll("[data-video-start]").forEach((node) => { node.hidden = true; });
    document.querySelectorAll("[data-video-next], [data-video-stop]").forEach((node) => { node.hidden = node.matches("[data-video-next]") && !voice; });
    canvas.hidden = false;
    paint(ctx, slides[0], 0, slides.length, 0);
    recorder.start(1000);
    mine.timer = setInterval(step, 100);
  }

  function next() {
    const now = performance.now();
    run.times.push({ slide: run.slides[run.at], from: (run.slideBegan - run.began) / 1000, to: (now - run.began) / 1000 });
    run.slideBegan = now;
    if (run.at + 1 < run.slides.length) run.at += 1; else finish();
  }

  function finish() {
    clearInterval(run.timer);
    run.recorder.stop();
    run = null;
  }

  // Leaving the lesson drops an unfinished recording and frees the microphone.
  function leave() {
    if (!run) return;
    run.dropped = true;
    finish();
  }

  function save(content, name, type) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(content instanceof Blob ? content : new Blob([content], { type }));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  }

  function panel(lesson) {
    if (lesson.source.kind === "abstracts") return bi(["This lesson quotes *PubMed abstracts* briefly, under no open licence, so no video is made from it.", "Bài này trích ngắn *tóm tắt PubMed*, không có giấy phép mở, nên không tạo video."], "p", "columns missing");
    if (!allowed(lesson)) return bi([`The licence of the source, *${lesson.source.licence[0]}*, does not allow changed versions, so no video can be made.`, `Giấy phép của bài gốc, *${lesson.source.licence[0]}*, không cho phép chỉnh sửa nên không tạo video được.`], "p", "columns missing");
    const ready = made && made.id === lesson.id;
    const pick = (name, options) => `<div class="chips">${options.map(([value, label], i) => `<label><input type="radio" name="${name}" value="${value}"${i ? "" : " checked"}>${bi(label, "span", "inline")}</label>`).join("")}</div>`;
    return `${bi(["The slides are recorded *on this computer* in real time, about 5 minutes. You then *upload* the file to YouTube yourself.", "Slide được ghi hình *trên máy này* theo thời gian thực, khoảng 5 phút. Sau đó bạn tự *tải* tệp lên YouTube."], "p", "columns")}
      <div class="tool">${pick("video-language", [["vi", ["Vietnamese", "Tiếng Việt"]], ["en", ["English", "Tiếng Anh"]]])}${pick("video-sound", [["silent", ["Silent, with subtitles", "Không tiếng, có phụ đề"]], ["voice", ["Record my voice", "Thu giọng của tôi"]]])}
      <div class="actions"><span><button type="button" class="button primary" data-video-start>${bi(["Make the video", "Tạo video"], "span", "inline")}</button><button type="button" class="button primary" data-video-next hidden>${bi(["Next slide", "Slide sau"], "span", "inline")}</button><button type="button" class="button" data-video-stop hidden>${bi(["Stop", "Dừng"], "span", "inline")}</button></span></div>
      <div id="video-status" role="status"></div><canvas id="video-canvas" width="${W}" height="${H}" hidden role="img" aria-label="${esc(lesson.title[1])}"></canvas></div>
      ${ready ? `<div class="made">${bi(["*The video is ready.* Save the files, then upload the video and its subtitles.", "*Đã xong video.* Hãy lưu các tệp, rồi tải video và phụ đề lên."], "p", "columns")}<p class="links"><button type="button" data-video-save="film">${bi([`Save the video, ${(made.blob.size / 1e6).toFixed(0)} MB`, `Lưu video, ${(made.blob.size / 1e6).toFixed(0)} MB`], "span", "inline")}</button><button type="button" data-video-save="captions">${bi(["Save the subtitles", "Lưu phụ đề"], "span", "inline")}</button><button type="button" data-video-save="text">${bi(["Copy title and description", "Chép tiêu đề và mô tả"], "span", "inline")}</button>${safeLink("https://studio.youtube.com/", bi(["Open YouTube Studio", "Mở YouTube Studio"], "span", "inline"))}</p></div>` : ""}
      ${bi([/NC/.test(lesson.source.licence[0]) ? "The source licence is *non-commercial*: do not turn on advertising for this video." : "The description names the *source and licence*. Keep it, because the licence asks for it.", /NC/.test(lesson.source.licence[0]) ? "Giấy phép của bài gốc là *phi thương mại*: không bật quảng cáo cho video này." : "Phần mô tả ghi *nguồn và giấy phép*. Hãy giữ lại vì giấy phép yêu cầu."], "p", "columns quiet")}
      ${bi(["Ask a doctor to *review the lesson* before you make it public.", "Hãy nhờ bác sĩ *thẩm định bài học* trước khi công khai."], "p", "columns quiet")}`;
  }

  return {
    panel, leave, slidesOf, captions, description,
    click(target, lesson) {
      const button = target.closest("[data-video-save]");
      if (target.closest("[data-video-start]")) start(lesson);
      else if (target.closest("[data-video-next]") && run) next();
      else if (target.closest("[data-video-stop]") && run) { leave(); byId("video-box").innerHTML = panel(lesson); }
      else if (button && made) {
        const kind = button.dataset.videoSave;
        if (kind === "film") save(made.blob, `${lesson.id}.${made.blob.type.includes("mp4") ? "mp4" : "webm"}`);
        else if (kind === "captions") save(captions(made.times), `${lesson.id}.${made.side ? "vi" : "en"}.srt`, "application/x-subrip");
        else navigator.clipboard.writeText(description(lesson, made.times, made.side)).then(() => say(["Copied. The first line is the title.", "Đã chép. Dòng đầu là tiêu đề."]), () => say(["The browser blocked copying.", "Trình duyệt chặn sao chép."]));
      }
    }
  };
};
