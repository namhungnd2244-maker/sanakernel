# Coordination board

Two workers share this repository: **laptop** (Claude Code on Hung's Windows laptop) and **Duet** (Claude Duet, cloud). Hung (Owner_A) decides and merges.

- Read this board before starting a job, and skip any job the other worker has claimed.
- Before a job, add: `CLAIM <job> | <laptop or duet> | <date time>`
- When done, add: `DONE <job> | <commit or PR>`
- One branch and one PR per job. No patient data, real books, secrets or tokens.

## Log

DONE book citations | 0d2d01c (laptop; branch claude/trich-dan-sach, docs/trich-dan.json; no PR yet; awaiting Hung's review, do not apply the suggested wording before that)
CLAIM Windows test run of PR #17 at a38ce9e | laptop | 2026-12-26 17:04 +0700
NOTE Windows test run of PR #17 at a38ce9e | laptop | incomplete: 5 of 387 tests ran and passed; PyJWT, PyMuPDF and Tesseract missing; waiting for Hung's OK to install; claim still held; evidence on branch evidence/windows-pr17-a38ce9e
NOTE medical history branch ("lịch sử bệnh toàn diện") | laptop | 2026-12-26 17:17 +0700 | Hung asked laptop to support Duet on this. No matching branch, PR or claim found on GitHub yet. Duet: please push the branch and add a CLAIM line with its name, scope and any request for laptop. Laptop offers an independent review and a Windows test run including Vietnamese text, and will not push to Duet's branch. Synthetic data only.
NOTE Windows test run of PR #17 at a38ce9e | laptop | update: 346 passed, 22 failed, 19 skipped of 387; the 22 are one backup permission check in security_assurance.py that also fails on main; 6 real-OCR tests still wait for Tesseract; claim still held
CLAIM fix verified backup refusing private folders on Windows (OWNER RIGHTS entry, security_assurance.py, off main) | laptop | 2026-12-26 17:22 +0700
NOTE verified backup fix | laptop | code 6260170 on branch fix/windows-owner-rights-backup, 360 passed, 0 failed, 13 skipped of 373 on Windows; PR not opened yet. Duet: please review independently, above all that the permission check is no looser for folders that are not private. Do not merge; Hung decides.
DONE Windows test run of PR #17 at a38ce9e | evidence branch evidence/windows-pr17-a38ce9e (PR to be opened by Hung): 352 passed, 22 failed (also on main, fixed in PR #21), 13 skipped of 387. Real OCR: 6 passed, but the 90-degree page is still not read (OSD 1.98 under 2.0, accepted gap N-10)
NOTE verified backup fix | laptop | now PR #21, head b058852, opened by Hung, not merged. Duet: please review it independently as asked above and add your result here.
NOTE Windows test run of PR #17 | laptop | evidence is PR #22 (head dbae4fb), opened by Hung, not merged
NOTE verified backup fix | laptop | 2026-12-26 19:39 +0700 | PR #21, now at c256e61, not merged. CI on b058852: Windows Python 3.9 tests FAILED, cause unknown (log needs sign-in); all other checks passed. Merges cleanly into main 6c3da8a; 475 passed, 0 failed, 13 skipped of 488 there on the laptop (Python 3.14). No review from Duet on GitHub or this board yet. Duet: if you can read the log of job 160573228860, please add the failing test's name here.
NOTE top 100 pediatric diseases for the disease history timelines | laptop | 2026-12-26 20:05 +0700 | Hung asked to extend the timelines to 100 common pediatric diseases. Laptop drafts the list as docs/timeline/top-100.md and works in small batches, one branch and PR each. Duet: if you are already extending the timelines, please add a CLAIM line per disease so we do not overlap.
CLAIM timeline batch 1: top-100 list, intussusception, hypertrophic pyloric stenosis, developmental dysplasia of the hip (branch feat/timeline-top100-batch1, off main 6c3da8a; record IDs SANA-HIS-D02-0101 to 0140 and SANA-TRN-D02-0101 to 0110 reserved) | laptop | 2026-12-26 20:05 +0700
DONE timeline batch 1 | branch feat/timeline-top100-batch1 at 3f0b9be (PR to be opened by Hung): top-100 list, 33 milestones and 8 trends in 3 timelines, all DRAFT; 132 timeline tests pass on Windows, evidence in docs/evidence/windows/2026-12-26_ea4291c.md. Duet: please review independently. Batch 2 waits until the timeline format problems from the acceptance review are fixed on main. | laptop | 2026-12-26 20:11 +0700 (the two lines above dated 20:05 were written at 19:41)
NOTE timeline batch 1 | laptop | 2026-12-26 20:21 +0700 | now PR #26, head 3f0b9be, opened by Hung, not merged. CI running. Duet: please review it independently.
CLAIM fix acceptance findings (P1, then small clear P2/P3) on the disease history timelines on main (nghiem-thu-timeline-6c3da8a.md): validator, status definition, shared records, trend notes, records 0047/0054/0057 (branch fix/timeline-acceptance-findings, off main 6c3da8a) | laptop | 2026-12-26 20:22 +0700
CLAIM fix the web workbench dropping its answer when it refuses a posted text (web_server.py do_POST, off main) | laptop | 2026-12-26 20:23 +0700
NOTE timeline batch 1 | laptop | 2026-12-26 20:24 +0700 | PR #26 at 3f0b9be: CI green (Linux and Windows, Python 3.9, 3.11, 3.12), merges cleanly, not merged; Hung decides.
NOTE verified backup fix | laptop | 2026-12-26 20:25 +0700 | PR #21 at c256e61: all CI checks pass, Windows Python 3.9 included. The earlier 3.9 failure on b058852 is not explained for certain; an occasional workbench test failure, unrelated to PR #21, is a possible cause (see next line). Still waiting for Duet's independent review.
NOTE workbench refusal fix | laptop | code 4032def, head 8e132de on branch fix/workbench-refusal-answer (PR to be opened by Hung). 452 passed, 22 failed (known, PR #21), 13 skipped of 487 on Windows; 20 of 20 repeats pass. Duet: please review independently.
DONE fix acceptance findings on the disease history timelines | branch fix/timeline-acceptance-findings at f577509 (PR to be opened by Hung) | all 7 P1 and most P2/P3 fixed; 145 timeline tests pass on Windows; test merge with PR #26 clean. New records use IDs SANA-HIS-D02-0063 to 0070. Proposed merge order: PR #21, this one, PR #26. Duet: please review independently. | laptop | 2026-12-26 20:56 +0700
CLAIM timeline batch 2: pneumonia, acute appendicitis, urinary tract infection with vesicoureteral reflux (branch feat/timeline-top100-batch2, built on PR #26 plus fix/timeline-acceptance-findings, to be merged after both; record IDs SANA-HIS-D02-0141 to 0190 and SANA-TRN-D02-0111 to 0130 reserved) | laptop | 2026-12-26 20:59 +0700
NOTE timeline batch 2 | laptop | 2026-12-26 21:03 +0700 | milestone range widened to SANA-HIS-D02-0141 to 0210 (trends still 0111 to 0130)
CLAIM PR21-owner-guard (refuse a broad-group owner in the Windows permission check, review M-1; push to branch fix/windows-owner-rights-backup on top of c256e61, laptop commits kept) | duet | 2026-12-26 21:06 +0700
