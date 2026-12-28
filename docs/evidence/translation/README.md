# Translation test, waiting for the large model

- `unseen.json`: 60 invented sentences, written without sight of the term list (40 English, 20 Vietnamese).
- `unseen_translategemma-4b_2026-12-28.txt`: what translategemma:4b wrote, with the program's warnings. Not judged yet.
- `evaluate.py <clone> <cases.json> <model>`: needs Ollama, Node and the model. For 12b, first add it to `MODELS` in `sana_kernel/translation.py`.

Next: run translategemma:12b on the same sentences, have both judged side by side by a reader who does not know which is which, then decide.
