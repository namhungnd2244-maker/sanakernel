"""Opens the SANA disease history timelines in the browser.

Local helper for this laptop, kept outside the repository. Each start:
1. brings the separate copy of `main` up to date (skipped when offline),
2. rebuilds the pages from the kernel's own export,
3. opens the start page. If a step fails, the last good pages open and say so.
"""
from datetime import datetime
from html import escape
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from urllib.parse import quote

HERE = Path(__file__).resolve().parent
REPO = HERE.parent / "sanakernel-main"
PAGES = HERE / "pages"
LOG = HERE / "last-run.log"
ENV = {**os.environ, "GIT_TERMINAL_PROMPT": "0", "GCM_INTERACTIVE": "never"}


def git(*args, timeout=20):
    # Files, not pipes: a helper that git leaves behind would hold a pipe open past the time limit.
    hidden = getattr(subprocess, "CREATE_NO_WINDOW", 0)
    with tempfile.TemporaryFile() as out, tempfile.TemporaryFile() as err:
        process = subprocess.Popen(["git", "-C", str(REPO), *args], stdout=out, stderr=err, env=ENV,
                                   stdin=subprocess.DEVNULL, creationflags=hidden)
        try:
            code = process.wait(timeout)
        except subprocess.TimeoutExpired:
            subprocess.run(["taskkill", "/F", "/T", "/PID", str(process.pid)], stdout=subprocess.DEVNULL,
                           stderr=subprocess.DEVNULL, creationflags=hidden)
            raise RuntimeError(f"git {args[0]} took too long") from None
        out.seek(0)
        err.seek(0)
        if code:
            raise RuntimeError(f"git {args[0]}: {err.read().decode('utf-8', 'replace').strip()[-300:]}")
        return out.read().decode("utf-8", "replace").strip()


def update():
    """True when this copy now matches main on GitHub."""
    try:
        if git("rev-parse", "--abbrev-ref", "HEAD") != "main":
            raise RuntimeError("the copy is not on main")
        git("fetch", "--quiet", "origin", "main")
        git("merge", "--ff-only", "--quiet", "origin/main")
        return True, ""
    except Exception as exc:  # offline, slow network, changed files: show what is here
        return False, str(exc)


CSS = """
:root{--bg:#f6f7f7;--card:#fff;--ink:#1c2b2d;--soft:#56686b;--line:#d9e0e0;--accent:#0b6b70;--warn:#7a3b00;--warnbg:#fff1dc}
@media(prefers-color-scheme:dark){:root{--bg:#142022;--card:#1c2b2d;--ink:#e8efef;--soft:#a3b5b7;--line:#33474a;--accent:#6fc7cc;--warn:#ffd9a3;--warnbg:#43300f}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 "Segoe UI",system-ui,sans-serif}
.draft{position:sticky;top:0;z-index:2;background:var(--warnbg);color:var(--warn);padding:.55rem 1rem;text-align:center;font-weight:600;border-bottom:1px solid var(--line)}
main{max-width:52rem;margin:0 auto;padding:1.5rem 1rem 4rem}h1{font-size:1.75rem;line-height:1.3;margin:.6rem 0}h2{font-size:1.3rem;margin:2.4rem 0 .8rem}
h3{font-size:1.12rem;line-height:1.4;margin:.1rem 0 .5rem}a{color:var(--accent)}p{margin:.5rem 0}.soft,.meta{color:var(--soft);font-size:.92rem}
.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:1rem 1.2rem;margin:0 0 1rem;break-inside:avoid}
.date{color:var(--accent);font-weight:700}.note{border-left:3px solid var(--warn);padding-left:.7rem;font-size:.95rem}
nav a,.pick{display:inline-block;padding:.4rem .9rem;margin:.2rem .35rem .2rem 0;border:1px solid var(--accent);border-radius:8px;text-decoration:none;background:none;color:var(--accent);font:inherit;font-size:.95rem;cursor:pointer}
nav a[aria-current],.pick[aria-pressed=true]{background:var(--accent);color:var(--card)}summary{cursor:pointer;color:var(--accent);font-size:.95rem}
ul{padding-left:1.2rem;margin:.4rem 0}.meta li,.small{font-size:.92rem}[hidden]{display:none!important}
@media print{.draft{position:static}nav,.pick,summary{display:none}body{background:#fff}}
"""
DRAFT = "BẢN NHÁP · có AI hỗ trợ · chưa kiểm chứng · không dùng cho lâm sàng"
UNTRANSLATED = ' <span class="soft">(chưa dịch)</span>'


def page(title, body, stamp):
    return (f'<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,'
            f'initial-scale=1"><title>{escape(title)}</title><style>{CSS}</style></head><body><div class="draft">{DRAFT}</div>'
            f'<main><!--NOTICE-->{body}<p class="soft">{escape(stamp)}</p></main></body></html>')


def day(text):
    return "/".join(reversed(str(text).split("-")))


def vietnamese(english, translated):
    return escape(translated) if translated else f'<span lang="en">{escape(english)}</span>{UNTRANSLATED}'


def cite(ref):
    name = " · ".join(str(ref[k]) for k in ("first_author", "title", "journal", "year") if ref.get(k))
    links = []
    if ref.get("pmid"):
        links.append(f'<a href="https://pubmed.ncbi.nlm.nih.gov/{quote(str(ref["pmid"]))}/" target="_blank" rel="noopener noreferrer">PMID {escape(str(ref["pmid"]))}</a>')
    if ref.get("doi"):
        links.append(f'<a href="https://doi.org/{quote(str(ref["doi"]), safe="/")}" target="_blank" rel="noopener noreferrer">DOI</a>')
    fix = ref.get("correction") or {}
    if isinstance(fix, dict) and (fix.get("pmid") or fix.get("doi")):
        links.append("có đính chính: " + escape(f"PMID {fix['pmid']}" if fix.get("pmid") else f"doi {fix['doi']}"))
    return f"{escape(name)} ({' · '.join(links)})"


def notes(entry):
    """Caveats, limits and unverified notes. `vi` is absent until the Vietnamese view is merged."""
    vi, out = entry.get("vi") or {}, []
    caveat = entry.get("population_caveat")
    if caveat:
        extra = f": {vietnamese(caveat['appraisal'], vi.get('pediatric_appraisal'))}" if caveat.get("appraisal") else ""
        out.append(f'<p class="note">⚠ {escape(caveat["label"]["vi"])}{extra}</p>')
    if entry.get("local_caveat"):
        out.append(f'<p class="note">{escape(entry["local_caveat"]["vi"])} <span lang="en" class="soft">{escape(entry["local_caveat"]["en"])}</span></p>')
    items = []
    for key, label in (("limitations", "Hạn chế"), ("unverified", "Chưa kiểm chứng")):
        texts = entry.get(key) or []
        translated = vi.get(key) or [None] * len(texts)
        items += [f"<li><b>{label}:</b> {vietnamese(a, b)}</li>" for a, b in zip(texts, translated)]
    if items:
        out.append(f'<ul class="small">{"".join(items)}</ul>')
    return "".join(out)


NAMES = {}  # disease_id -> Vietnamese name, filled when the pages are built


def provenance(entry):
    status = entry["governance_status"]
    return ("DRAFT (bản nháp)" if status == "DRAFT" else escape(status)) + (" · có AI hỗ trợ" if entry["ai_assisted"] else "") + (
        f" · dùng chung với {escape(NAMES.get(entry['imported_from'], entry['imported_from']))}" if entry.get("imported_from") else "")


def milestone(m, word, groups):
    vi = m.get("vi") or {}
    status = escape(m["milestone_status_label"]["vi"])
    if m["replaced_by"]:
        names = vi.get("replaced_by") or [None] * len(m["replaced_by"])
        status += " bởi: " + "; ".join(vietnamese(r["title"] or r["id"], n) for r, n in zip(m["replaced_by"], names))
    after = f'<p><b>Về sau:</b> {escape(m["status_note"]["vi"])}</p>' if m["status_note"] else ""
    after_en = f'<p>{escape(m["status_note"]["en"])}</p>' if m["status_note"] else ""
    people = f' · {escape(", ".join(m["people_as_listed"]))}' if m.get("people_as_listed") else ""
    label = m.get("entity_label") or {}
    group = label.get("vi") or groups.get(m["entity"]) or m["entity"]
    return (f'<article class="card" data-id="{escape(m["id"])}"><div class="date">{escape(day(m["event_date"]))}</div>'
            f'<h3>{vietnamese(m["title"], vi.get("title"))}</h3><p>{escape(m["what_changed"]["vi"])}</p>{after}{notes(m)}'
            f'<p class="meta">{escape(group)} · {escape(word(m["milestone_type"]))} · {escape(word(m["evidence_design"]))} · '
            f'{escape(word(m["evidence_population"]))} · độ chắc chắn: {escape(word(m["certainty"]))}<br>{status} · {provenance(m)}'
            f'<br>Nguồn: {"; ".join(cite(s) for s in m["sources"])}{people}<br>{escape(m["id"])}</p>'
            f'<details lang="en"><summary>English</summary><p><b>{escape(m["title"])}</b></p><p>{escape(m["what_changed"]["en"])}</p>{after_en}</details></article>')


def trend(t, word):
    vi = t.get("vi") or {}
    years = ", ".join(str(y) for y in t["source_years"])
    due = " (quá hạn rà soát)" if t["review_overdue"] else ""
    return (f'<article class="card" data-id="{escape(t["id"])}"><h3>{vietnamese(t["title"], vi.get("title"))}</h3><p>{escape(t["statement"]["vi"])}</p>{notes(t)}'
            f'<p class="meta">Nguồn xuất bản {escape(years)} · kiểm tra tính đến {escape(day(t["as_of"]))} · rà soát lại {escape(day(t["review_due"]))}{due}'
            f' · độ chắc chắn: {escape(word(t["certainty"]))} · {provenance(t)}<br>Nguồn: {"; ".join(cite(s) for s in t["sources"])}</p>'
            f'<details lang="en"><summary>English</summary><p><b>{escape(t["title"])}</b></p><p>{escape(t["statement"]["en"])}</p></details></article>')


SCRIPT = """<script>document.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{const ids=b.dataset.ids?b.dataset.ids.split(' '):null;
document.querySelectorAll('.pick').forEach(x=>x.setAttribute('aria-pressed',x===b));
document.querySelectorAll('[data-id]').forEach(a=>a.hidden=!!ids&&!ids.includes(a.dataset.id))})</script>"""


def disease_page(bundle, view_name, build_view, word, stamp):
    view = build_view(bundle, view_name)
    title, full = view["title"]["vi"], view_name == "specialist"
    groups = {k: v["vi"] for k, v in (bundle.raw.get("entities") or {}).items()}
    here = bundle.disease_id
    links = "".join(f'<a href="{here}-{suffix}.html"{" aria-current=page" if on else ""}>{text}</a>' for suffix, text, on in
                    (("noi-tru", "Mốc chính (nội trú)", not full), ("day-du", "Bản đầy đủ (chuyên gia)", full)))
    picks = ""
    if len(bundle.entities) > 1:
        def ids(entity):
            part = build_view(bundle, view_name, entity=entity)
            return " ".join(x["id"] for x in part["milestones"] + part.get("trends", []))
        picks = '<p><button class="pick" aria-pressed="true">Tất cả</button>' + "".join(
            f'<button class="pick" aria-pressed="false" data-ids="{escape(ids(e))}">{escape(groups.get(e, e))}</button>' for e in bundle.entities) + "</p>"
    banner = (view["content_status"]["banner"] or {}).get("vi", "")
    translation = (view.get("translation") or {}).get("notice", {}).get("vi", "")
    legend = "".join(f"<li><b>{escape(i['label']['vi'])}</b>: {escape(i['meaning']['vi'])}</li>" for i in view["status_legend"].values())
    body = [f'<nav><a href="index.html">← Danh sách bệnh</a>{links}</nav><h1>{escape(title)}</h1>',
            f'<p class="note">{escape(banner)}</p><p>{escape(view["notice"]["vi"])} {escape(translation)}</p>',
            f'<details><summary>Phạm vi và ý nghĩa các trạng thái</summary><p>{escape(view["scope"]["vi"])}</p><ul>{legend}</ul></details>', picks,
            f'<h2>{"Lịch sử" if full else "Mốc chính"} ({len(view["milestones"])} mốc)</h2>', *(milestone(m, word, groups) for m in view["milestones"])]
    if full:
        if view["trends"]:
            body += ["<h2>Xu hướng</h2>", *(trend(t, word) for t in view["trends"])]
        body.append("<h2>Thực hành hiện tại (chỉ liên kết)</h2>")
        for g in view["current_practice"]:
            items = "".join(f'<li lang="en">{cite(x)}</li>' for x in g["links"])
            body.append(f'<div class="card"><h3>{escape(g["topic"]["vi"])}</h3><ul class="small">{items}</ul></div>')
        body.append("<h2>Khoảng trống</h2><ul>" + "".join(f"<li>{escape(g['vi'])}</li>" for g in view["gaps"]) + "</ul>")
    return page(f"{title} – SANA", "".join(body) + SCRIPT, stamp), len(view["milestones"])


def build():
    sys.path.insert(0, str(REPO))
    sys.dont_write_bytecode = True
    from sana_kernel import timeline as kernel
    if REPO not in Path(kernel.__file__).resolve().parents:
        raise RuntimeError("the kernel was not loaded from sanakernel-main")
    word = lambda value: kernel._word(value, "vi")
    commit, when = git("log", "-1", "--format=%h|%cd", "--date=format:%d/%m/%Y %H:%M").split("|")
    stamp = f"Dữ liệu: nhánh main, bản {commit} ({when}). Trang tạo lúc {datetime.now():%d/%m/%Y %H:%M} trên máy này."
    files, cards = {}, []
    bundles = {disease: kernel.load_bundle(disease=disease) for disease in kernel.packaged_diseases()}
    if not bundles:
        raise RuntimeError("this version holds no timelines")
    NAMES.update({disease: bundle.raw["title"]["vi"] for disease, bundle in bundles.items()})
    for disease, bundle in bundles.items():
        files[f"{disease}-noi-tru.html"], short = disease_page(bundle, "resident", kernel.build_view, word, stamp)
        files[f"{disease}-day-du.html"], long = disease_page(bundle, "specialist", kernel.build_view, word, stamp)
        name = bundle.raw["title"]
        cards.append((name["vi"], f'<div class="card"><h3>{escape(name["vi"])}</h3><p class="soft" lang="en">{escape(name["en"])}</p>'
                      f'<nav><a href="{disease}-noi-tru.html">Mốc chính ({short})</a><a href="{disease}-day-du.html">Bản đầy đủ ({long})</a></nav></div>'))
    files["index.html"] = page("Lịch sử bệnh – SANA Kernel", (
        "<h1>Lịch sử bệnh theo trục thời gian</h1><p>Vì sao thực hành ngày nay như vậy, qua từng mốc có nguồn. Trang này không đưa ra "
        "khuyến cáo.</p><p><b>Mốc chính</b> dành cho nội trú; <b>Bản đầy đủ</b> có mọi mốc, xu hướng, liên kết thực hành hiện tại và khoảng trống."
        "</p><h2>Danh sách bệnh</h2>" + "".join(c for _, c in sorted(cards))), stamp)
    return files  # nothing is written until every page is ready


def main():
    log, notice = [f"{datetime.now():%Y-%m-%d %H:%M:%S}"], []
    fresh, why = update()
    log.append("updated from GitHub" if fresh else f"not updated: {why}")
    if not fresh:
        notice.append("Chưa cập nhật được từ GitHub (có thể do mất mạng). Đang xem bản đã lưu trên máy.")
    try:
        files = build()
        PAGES.mkdir(exist_ok=True)
        for name, text in files.items():
            (PAGES / name).write_text(text, encoding="utf-8", newline="\n")
        for old in PAGES.glob("*.html"):
            if old.name not in files:
                old.unlink()
        log.append(f"{len(files)} pages")
    except Exception as exc:
        log.append(f"pages not rebuilt: {type(exc).__name__}: {exc}")
        notice.append("Không tạo lại được trang từ bản mới. Đang xem trang tạo lần trước; ngày ghi ở cuối trang.")
    start = PAGES / "index.html"
    if not start.exists():
        PAGES.mkdir(exist_ok=True)
        start.write_text(page("SANA", "<h1>Chưa mở được</h1><p>Chưa có trang nào được tạo. Xem tệp last-run.log.</p>", ""), encoding="utf-8")
    text = start.read_text(encoding="utf-8")
    head, _, rest = text.partition("<main>")
    rest = rest[rest.index("<!--NOTICE-->"):] if "<!--NOTICE-->" in rest else rest
    top = "".join(f'<p class="note">{escape(n)}</p>' for n in notice)
    start.write_text(f"{head}<main>{top}{rest}", encoding="utf-8", newline="\n")
    LOG.write_text("\n".join(log) + "\n", encoding="utf-8")
    if "--no-open" not in sys.argv:
        os.startfile(start)


if __name__ == "__main__":
    main()
