# Translation test of translategemma:4b

- `unseen.json`: 60 invented sentences, written without sight of the term list (40 English, 20 Vietnamese).
- `unseen_translategemma-4b_2026-12-28.txt`: what translategemma:4b wrote, with the program's warnings. Judged in the next file.
- `scoring_60_2026-12-28.md` and `.csv`: each translation judged by AI, not by a doctor. 24 of 60 have a serious error, 11 of those without a warning. The translation page states this figure.
- `evaluate.py <clone> <cases.json> <model>`: needs Ollama, Node and the model. For 12b, first add it to `MODELS` in `sana_kernel/translation.py`.

Files here need `git add -f`: `.gitignore` leaves every folder named `evidence` out.

Next: run translategemma:12b on the same sentences, have both judged side by side by a reader who does not know which is which, then decide.

A later test on the laptop, with 46 other sentences (12 seriously wrong, 4 without a warning), is not in the repository, so the page does not cite it.
