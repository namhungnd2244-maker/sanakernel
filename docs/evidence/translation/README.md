# Translation tests

- `unseen.json`: 60 invented sentences, written without sight of the term list (40 English, 20 Vietnamese).
- `unseen_translategemma-4b_2026-12-28.txt`: what translategemma:4b wrote, with the program's warnings. Judged in the next file.
- `scoring_60_2026-12-28.md` and `.csv`: each translation judged by AI, not by a doctor. 24 of 60 have a serious error, 11 of those without a warning.
- `comparison_2026-12-29.md`: translategemma:12b beside 4b on the same sentences, graded blind. The translation page states these figures.
- `evaluate.py <clone> <cases.json> <model>`: needs Ollama, Node and the model.

Files here need `git add -f`: `.gitignore` leaves every folder named `evidence` out.

A later test on the laptop, with 46 other sentences (12 seriously wrong, 4 without a warning), is in `2026-12-28_retest_46_sentences.json`. The page cites the blind comparison above, which covers both models.
