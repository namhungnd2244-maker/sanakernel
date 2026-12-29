# Comparison of the small and the large translation model, 2026-12-29

60 invented pediatric radiology sentences (40 English, 20 Vietnamese; easy, moderate and hard), written without sight of
the term list. Both models had the same prompt, terms and automatic warnings. One reader, an AI and not a radiologist,
graded each pair without knowing which model wrote which.

| | translategemma:4b | translategemma:12b |
|---|---|---|
| Correct | 17 | 35 |
| Minor error | 18 | 13 |
| Serious error | 25 (42%) | 12 (20%) |
| Serious error without any warning | 12 | 8 |
| Correct but warned | 3 | 7 |

Serious in 4b only: 16 sentences; in 12b only: 3; in both: 9. 12b took a median of 8 seconds a sentence on this laptop
(RTX 2070, 8 GB: 39% of the model runs on the processor); 4b took about 1.
A warning beside a serious error does not always name that error.

Files: `unseen.json`, the two `unseen_translategemma-*` outputs, `blind.txt` (what the reader saw), `blind_key.json` (which model was A),
`grades.json`, `flags.json`, `evaluate.py`.

These figures are from before the warnings for reversed instructions (hold urine, empty the bladder, fasting) were added.
Those were written after seeing this test, so the page keeps the figures above. An earlier grading of the same 4b
answers by another AI reader, `scoring_60_2026-12-28.md`, found 24 serious errors, 11 without a warning.
