// What belongs together: from a report template to its look-alikes, lessons, disease history, normal
// measurements, figures and articles, and back. The links are in links.js; a new lesson names its own in "links".
// Every button carries data-link="kind:name"; app.js opens it, whatever page it stands on.
window.SANA_RELATED = (ui) => {
  "use strict";

  const { bi, esc, templates, lessons } = ui;

  const MAP = window.SANA_LINKS, MEASURES = window.SANA_NORMALS;
  const SHOWN = 8;
  const entries = Object.entries(MAP.conditions);
  const unique = (list) => [...new Set(list)];
  const template = (id) => templates().find((one) => one.id === id);
  const linksOf = (lesson) => lesson.links || { condition: "", compares: [], variants: [] };

  // -- Buttons ------------------------------------------------------------------------------

  const button = (kind, name, pair) => `<button type="button" class="plain" data-link="${esc(`${kind}:${name}`)}">${bi(pair, "span", "inline")}</button>`;
  const group = (title, buttons) => (buttons.length ? `<div>${bi(title, "h3", "stack")}<ul>${buttons.map((one) => `<li>${one}</li>`).join("")}</ul></div>` : "");
  const toTemplate = (id) => { const one = template(id); return one ? button("report", `${id}/${one.variants[0].id}`, one.name) : ""; };
  const toLesson = (lesson) => button("lesson", lesson.id, lesson.title);
  const toHistory = (name) => button("history", name, MAP.histories[name]);
  const library = (id) => { const { search } = MAP.conditions[id]; return [button("figures", search, ["Figures in the library", "Hình trong thư viện"]), button("articles", search, ["Articles and posters", "Bài báo và poster"])]; };

  // -- Which belongs to which ------------------------------------------------------------------

  // The look-alikes that the template names come first, then the templates that name this one.
  function looks(id) {
    const told = (MAP.conditions[id].looks || []).map(([name]) => name);
    return unique([...told, ...entries.filter(([, entry]) => (entry.looks || []).some(([name]) => name === id)).map(([name]) => name)]);
  }

  // A lesson written for the condition stands before an older one on the same subject.
  function lessonsOf(id) {
    const all = lessons(), old = MAP.conditions[id].lessons || [];
    return { about: [...all.filter((lesson) => linksOf(lesson).condition === id), ...all.filter((lesson) => old.includes(lesson.id))], compared: all.filter((lesson) => linksOf(lesson).compares.includes(id)) };
  }

  const templatesOf = (lesson) => unique([linksOf(lesson).condition, ...entries.filter(([, entry]) => (entry.lessons || []).includes(lesson.id)).map(([id]) => id)].filter((id) => id && template(id)));

  // -- One block for each page ---------------------------------------------------------------------

  const block = (body) => (body ? `<section class="topics" id="related" aria-label="${document.documentElement.lang === "en" ? "Related in SANA" : "Liên quan trong SANA"}">${bi(["Related in SANA", "Liên quan trong SANA"], "h2", "stack")}${body}</section>` : "");
  const lookAlikes = (ids, title = ["Tell it apart from", "Phân biệt với"]) => group(title, ids.slice(0, SHOWN).map(toTemplate).filter(Boolean));

  return {
    looks: (id) => looks(id).slice(0, SHOWN),
    normals: (id) => (MAP.conditions[id] && MAP.conditions[id].normals) || [],

    // Beside a report template. The page adds its own groups for near templates and other sites.
    template(id) {
      const entry = MAP.conditions[id];
      if (!entry) return "";
      const { about, compared } = lessonsOf(id);
      return `${lookAlikes(looks(id))}${group(["CME lessons", "Bài học CME"], about.map(toLesson))}${group(["Lessons that compare it with another disease", "Bài học so sánh với bệnh khác"], compared.map(toLesson))}
        ${group(["Disease history", "Lịch sử bệnh"], (entry.histories || []).map(toHistory))}
        ${group(["Normal measurements", "Số đo bình thường"], (entry.normals || []).map((name) => button("normals", name, MEASURES.find((one) => one.id === name).name)))}
        ${group(["In the library", "Trong thư viện"], library(id))}${group(["Terms", "Thuật ngữ"], (entry.terms || []).map((term) => button("terms", term, [term, window.SANA_TERMS.clinical.terms.find((one) => one[1] === term)[2]])))}`;
    },

    lesson(lesson) {
      const { condition, compares, variants } = linksOf(lesson), own = templatesOf(lesson);
      const named = variants.map((chosen) => { const [id, part] = chosen.split("/"), one = template(id), variant = one && one.variants.find((each) => each.id === part); return variant ? button("report", chosen, one.name.map((name, side) => `${name}: ${variant.name[side]}`)) : ""; }).filter(Boolean);
      const near = condition ? compares : own.length === 1 ? looks(own[0]) : [];
      const histories = unique(own.flatMap((id) => MAP.conditions[id].histories || []));
      return block(`${group(["Report templates", "Mẫu kết quả"], own.map(toTemplate))}${group(["The reports this lesson explains", "Các phiếu được giải thích trong bài"], named)}${lookAlikes(near)}
        ${group(["Lessons on the look-alikes", "Bài học về các bệnh dễ nhầm"], unique(near.flatMap((id) => lessonsOf(id).about)).filter((one) => one !== lesson).slice(0, SHOWN).map(toLesson))}
        ${group(["Disease history", "Lịch sử bệnh"], histories.map(toHistory))}${own.length ? group(["In the library", "Trong thư viện"], library(own[0])) : ""}`.trim());
    },

    // A history of several tumours belongs to the templates of the chosen type, or of all types.
    history(name, entity = "") {
      const fits = (one) => { const [history, type] = one.split("/"); return history === name && (!entity || !type || type === entity); };
      const own = entries.filter(([, entry]) => (entry.histories || []).some(fits)).map(([id]) => id);
      if (!own.length) return "";
      return block(`${group(["Report templates", "Mẫu kết quả"], own.map(toTemplate))}${group(["CME lessons", "Bài học CME"], unique(own.flatMap((id) => lessonsOf(id).about)).map(toLesson))}${group(["In the library", "Trong thư viện"], library(own[0]))}`);
    },

    // The templates that quote an article, and the lessons made from it.
    article({ pmid = "", doi = "" }) {
      const same = (one) => (pmid && one.pmid === pmid) || (doi && (one.doi || "").toLowerCase() === doi.toLowerCase());
      const quoting = pmid ? templates().filter((one) => one.see.includes(pmid) || one.notes.some((note) => note.ref === pmid)) : [];
      return block(`${group(["Report templates that quote it", "Mẫu kết quả có trích dẫn bài này"], quoting.map((one) => toTemplate(one.id)))}${group(["CME lessons made from it", "Bài học CME soạn từ bài này"], lessons().filter((lesson) => same(lesson.source)).map(toLesson))}`);
    },

    // Short rows of templates for a term and for a normal measurement.
    term: (english) => entries.filter(([, entry]) => (entry.terms || []).includes(english)).map(([id]) => toTemplate(id)).join(""),
    measure: (name) => entries.filter(([, entry]) => (entry.normals || []).includes(name)).map(([id]) => toTemplate(id)).join("")
  };
};
