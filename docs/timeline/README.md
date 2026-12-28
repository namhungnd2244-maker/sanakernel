# Disease history timelines / Lịch sử bệnh theo trục thời gian

**EN:** A timeline tells how practice got to where it is for one disease. Each milestone is a
`HISTORY_MILESTONE` knowledge record with a DOI or PMID source, an evidence design and a
historical status (see "Status words" below). Dated `TREND_NOTE` records hold
trends drawn from reviews or guidelines. A timeline **gives no recommendation**: current
practice is only linked.

**VI:** Trục thời gian cho biết vì sao thực hành ngày nay như vậy với một bệnh. Mỗi mốc là một
bản ghi `HISTORY_MILESTONE` có nguồn DOI hoặc PMID, thiết kế bằng chứng và trạng thái lịch sử
(xem mục "Status words" bên dưới). Bản ghi `TREND_NOTE` có ngày ghi xu hướng lấy từ tổng
quan hoặc hướng dẫn. Trục thời gian **không đưa ra khuyến cáo**: thực hành hiện tại chỉ được
liên kết.

## Views / Cách xem

| View | For | Holds |
|---|---|---|
| `resident` | residents / nội trú | key milestones only (at most 10, and at most 7 per tumour type) |
| `specialist` | specialists / chuyên gia | every milestone, trends, current-practice links, gaps |

```
sana-kernel timeline                                   # pilot, resident view, JSON
sana-kernel timeline --view specialist --format markdown --lang vi
sana-kernel timeline path/to/bundle.json --view specialist
sana-kernel timeline --entity "germ cell"                # one tumour type
sana-kernel timeline --disease peds-retroperitoneal-tumour --entity sarcoma
```

`--disease` picks a packaged timeline by its `disease_id`. / `--disease` chọn một trục thời gian
có sẵn trong gói theo `disease_id`.

`--entity` keeps one tumour type (`timeline.entity`) plus the shared groups declared for it and
trends with no entity. The bundle declares its tumour types in `entities` and its shared groups in
`shared_entities` (for example `anterior mediastinal mass` goes only with lymphoma and germ cell
tumours, not with paravertebral neuroblastic tumours); any other entity name is refused, so a typo
cannot create a new type. A bundle without these two fields shows every shared group with every type. The key-milestone view
for each tumour type, cross-cutting milestones included, holds at most 7 entries; without a filter
the resident view shows every key milestone. / `--entity` giữ một loại u cùng các mốc chung; bản
mốc chính của mỗi loại u, tính cả mốc chung, tối đa 7 mốc.

No registry or login is needed: the command only validates and shows a bundle file.

## Status words / Ý nghĩa trạng thái

| `milestone_status` | Shown as | Means |
|---|---|---|
| `current` | not replaced in this timeline / chưa có mốc thay thế trong trục này | no later milestone **here** replaces it; it does **not** say it is valid practice today / không có nghĩa là thực hành đúng ngày nay |
| `replaced` | replaced / đã được thay thế | the milestone named in `replaced_by` took its place |
| `historical` | historical step / mốc lịch sử | later work moved on from it; `status_note` (English and Vietnamese, required) says what came after |
| `abandoned` | abandoned / đã bỏ | given up without a replacement |
| `emerging` | emerging / mới nổi | early evidence, not established |

Every view, in JSON (`status_legend`, `milestone_status_label`) and Markdown, explains the words it uses.

## Shared records / Bản ghi dùng chung

A timeline can reuse another timeline's records instead of copying them, so a correction made once
reaches both. `imports` lists `{"from": "<disease_id>", "id": "<record id>", "key_milestone": true}`.
`key_milestone` is required for a milestone (a trend has none): each timeline makes that choice itself, so
a change at the source never changes another resident view. `entity` may set the tumour type or shared
group the record is shown under here. Nothing else can change: content, sources and verification stay the source's, and the record keeps its own
`timeline.disease_id`. The source is read from the same folder as the importing file, then from the
packaged timelines. A source that imports in turn is refused (no chains, no loops). A shared record
counts toward the key-milestone cap, and every record it is `replaced_by` must come along. Views
mark it with `imported_from`. / Một trục thời gian có thể dùng lại bản ghi của trục khác thay vì
sao chép, nên sửa một lần là cả hai cùng đúng; chỉ đổi được nhóm u hiển thị, và mỗi trục phải tự ghi
mốc đó có là mốc chính hay không.

A caveat that holds only in one timeline, such as "not specific to the retroperitoneum", goes in that
bundle's `local_caveats` (`{"<record id>": {"en": "...", "vi": "..."}}`), never in the record: a record's
own notes travel with it to every timeline that shares it. / Lưu ý chỉ đúng với một trục thì ghi ở
`local_caveats` của trục đó, không ghi vào bản ghi, vì ghi chú trong bản ghi đi theo sang mọi trục dùng chung.

## Vietnamese / Tiếng Việt

`--lang vi` shows titles, limitations, appraisals, unverified notes and tumour groups in Vietnamese, with
the English title on its own line. Paper titles, study names and drug names stay as published. `--lang both`
shows both languages, `--lang en` the English only; the JSON output carries both (`vi`, `entity_label`,
`translation`). Every Vietnamese or bilingual view says that the Vietnamese is an **AI draft nobody has
reviewed** and that the English is the original.

These translations live in `sana_kernel/timelines/vi/<disease_id>.json`, not in the records: `texts` maps
the exact English text to its Vietnamese, `groups` does the same for shared group names. To correct one,
edit its line there. When the English text changes, its translation no longer matches, so the view falls
back to the English marked "(chưa dịch)" until a new translation is added; `translation.untranslated`
counts these. A timeline without a translation file still works the same way. A shared record brings the
translation from the timeline it comes from.

The validator refuses a translation whose numbers or Roman stages differ from the English, that drops or
adds a "may/might/could" or a "not", that adds a priority word, or that reads as advice. It cannot judge the
wording: a Vietnamese-speaking clinician still has to.

`--lang vi` hiện tiêu đề, hạn chế, nhận định và ghi chú bằng tiếng Việt, kèm tiêu đề gốc tiếng Anh. Bản
dịch là **bản nháp do AI làm, chưa có người duyệt**, nằm trong `sana_kernel/timelines/vi/`; muốn sửa câu
nào thì sửa đúng dòng đó. Câu chưa dịch hiện bằng tiếng Anh kèm chữ "(chưa dịch)". Máy chỉ kiểm được con
số, giai đoạn, mức dè dặt và chữ "không"; cách dùng từ cần bác sĩ duyệt.

## Rules the validator enforces / Quy tắc được kiểm tra

- Every source has a DOI or PMID; a web page alone is not enough.
- `timeline.verification` says when and where the sources were checked, and lists what is still unverified.
- `what_changed` and trend statements are in English and Vietnamese.
- `date_precision` (year, circa, month, day) matches `event_date`.
- A `replaced` milestone names the milestone that replaced it; that milestone is in the same timeline, is not older, and the chain does not loop.
- Priority words ("first", "đầu tiên", "invented"…) need `priority_claim_source_id`: famous "firsts" are often mis-credited.
- A trend needs `as_of` and a `review_due` within 731 days, and rests only on reviews, guidelines or consensus statements.
- Priority words are read in the title, summary, claims and `what_changed`. `priority_claim_source_id` only says which source carries the word (for example a meeting's own name, "First International Workshop…"); the validator cannot read the source, so a reviewer checks that it really says so.
- `event_date`, `verification.checked_at` and a trend's `as_of` cannot be in the future.
- A timeline entry is never `CLINICALLY_APPROVED` and carries no `indications`: it tells history, it does not direct care.
- `replaced_by` may not repeat an ID. A source may note a published `correction` (PMID or DOI).
- Text may not read as advice, in English or Vietnamese. A directive ("should", "is recommended", "nên", "khuyến cáo") passes only when the same sentence first says who gave it ("the panel recommended…", "tác giả kết luận…"); a title may not carry one, and "you should…" or "always order…" never passes. After "and" or "but" the author must still be clear ("concluded **that** … and …", "kết luận **rằng** … và …"). This is a word check (`sana_kernel/advice.py`): it can miss advice in other words, and a reviewer still reads each record. The past tense is history and passes ("patients who never received radiotherapy").
- The resident view holds at most 10 key milestones, and at most 7 for one tumour type.
- Milestone status (history) is kept apart from the record's governance `status` (DRAFT → APPROVED…).

## Data rules for editors / Quy tắc dữ liệu cho người biên soạn

- **Dates:** `event_date` is the print-issue date PubMed gives for the earliest source of the milestone (not the online-first date). For a meeting, cite the meeting's own report.
- **Trend sources:** `publication_type` describes the study design, not the PubMed tag. A single-centre chart review tagged "Review" by PubMed is not a review and cannot carry a trend.
- **Population:** use `mixed` when the study took in young adults (an age limit above 18, such as "younger than 22"), even if it came from a pediatric group, and say so in `pediatric_appraisal`. When a milestone cites several studies, the label describes its main one. When the text read gives no upper age limit, say so in `verification.unverified`.
- **Corrections:** a published correction that was not read is named in `verification.unverified`; one that was read and changes no figure needs no note.
- **Wording:** a trend is told as its source's finding ("A 2022 review reports…"), never as the timeline's own advice.

## What every view shows / Mọi cách xem đều hiển thị

Both views, in JSON and Markdown, carry a `content_status` summary and a banner while any record is not approved, AI-assisted or has unverified notes; each entry shows its governance status, the AI-assisted marker, its evidence design, certainty, limitations and unverified notes and, for adult, mixed or unassessed evidence, a caveat with the record's pediatric appraisal. Trends show the year of their source apart from the date it was checked, and trends past their `review_due` are marked overdue.

## Pilot / Bản thử

`sana_kernel/timelines/peds-mediastinal-tumour.json`: pediatric mediastinal tumours, 34
milestones (1971–2023) and 6 trends across lymphoma, neuroblastic and germ cell tumours, every
source checked on PubMed on 2026-12-26. All records
are DRAFT and marked AI-assisted; they still need a reviewer, a certainty appraisal and an owner
before approval. Thymic lesions are not covered yet.

`sana_kernel/timelines/peds-retroperitoneal-tumour.json`: primary retroperitoneal masses in
children, 29 milestones (14 of its own, 1984–2021, and 15 shared from the mediastinal timeline) and
3 trends across neuroblastic tumours, germ cell tumours and sarcomas, plus the shared group `all
retroperitoneal`. The resident view holds 10 key milestones (5, 5 and 4 per tumour type). Wilms
tumour and other renal tumours are left for their own timeline. Same status: DRAFT, AI-assisted,
checked on PubMed on 2026-12-26. / U sau phúc mạc trẻ em: 29 mốc (14 mốc riêng và 15 mốc dùng chung
với trục trung thất), 3 xu hướng; u Wilms và u thận để dành cho trục riêng.

`sana_kernel/timelines/peds-renal-tumour.json`: pediatric renal tumours with Wilms tumour as the
focus, 27 milestones (22 of its own, 1976–2024, and 5 shared imaging milestones) and 2 trends. It
tells both cooperative-group traditions, NWTS/COG (immediate nephrectomy) and SIOP/SIOP-RTSG
(treatment before surgery), without choosing between them, and follows imaging through staging,
CT-only lung nodules, bilateral disease, nephrogenic rests and surveillance of children at risk.
Other renal tumours appear only where they shaped Wilms practice. The resident view holds 10 key
milestones (7 for Wilms tumour, 6 for other renal tumours). Same status: DRAFT, AI-assisted,
checked on PubMed on 2026-12-26. / U thận trẻ em, trọng tâm u Wilms: 27 mốc (22 mốc riêng và 5 mốc
hình ảnh dùng chung), 2 xu hướng; mô tả cả hai truyền thống NWTS/COG và SIOP/SIOP-RTSG mà không chọn
bên nào.

## Top 100 common pediatric diseases / 100 bệnh nhi thường gặp

[top-100.md](top-100.md) lists the 100 diseases planned for timelines, with the basis for each. Batches 1,
2 and 3 add three each, with 6 or 7 key milestones per timeline, all DRAFT, AI-assisted and checked on PubMed
(abstracts or titles, not full papers, unless a record says otherwise) on 2026-12-26.
Their Vietnamese notes are unreviewed AI drafts too. / Danh sách 100 bệnh dự
kiến kèm căn cứ; đợt 1, 2 và 3 mỗi đợt thêm ba trục, mỗi trục 6 hoặc 7 mốc chính, đều là BẢN NHÁP, có AI hỗ trợ, đã kiểm tra trên PubMed (tóm tắt hoặc tựa đề,
không phải toàn văn, trừ khi bản ghi nói khác). Phần ghi chú tiếng Việt cũng là bản nháp AI chưa được duyệt.

| Timeline / Trục | Milestones / Mốc | Trends / Xu hướng |
|---|---|---|
| `peds-intussusception.json`: intussusception / lồng ruột | 12 (1948–2018) | 3 |
| `peds-pyloric-stenosis.json`: hypertrophic pyloric stenosis / hẹp phì đại môn vị | 9 (1977–2019) | 3 |
| `peds-hip-dysplasia.json`: developmental dysplasia of the hip / loạn sản phát triển khớp háng | 12 (1957–2019) | 2 |
| `peds-pneumonia.json`: community-acquired pneumonia / viêm phổi cộng đồng | 20 (1978–2026) | 2 |
| `peds-appendicitis.json`: acute appendicitis / viêm ruột thừa cấp | 17 (1983–2025), one shared / 1 mốc dùng chung | 3 |
| `peds-uti-reflux.json`: urinary tract infection and vesicoureteral reflux / nhiễm khuẩn tiết niệu và trào ngược bàng quang - niệu quản | 20 (1960–2026) | 3 |
| `peds-malrotation.json`: malrotation and midgut volvulus / ruột xoay bất toàn và xoắn ruột giữa | 18 (1972–2025) | 2 |
| `peds-necrotising-enterocolitis.json`: necrotising enterocolitis / viêm ruột hoại tử | 17 (1964–2025) | 2 |
| `peds-ivh-prematurity.json`: intraventricular haemorrhage of prematurity / xuất huyết não thất ở trẻ sinh non | 20 (1976–2021) | 2 |
