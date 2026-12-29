"""Translation by the model on this computer. Ollama is replaced by a stand-in here."""
from pathlib import Path
import unittest

from sana_kernel import translation
from sana_kernel.translation import TranslationError, Translator, prompt


class Ollama:
    def __init__(self, *names, answer="Không thấy lồng ruột."):
        self.names, self.answer, self.asked = names, answer, []

    def __call__(self, path, body=None, _timeout=0):
        if path == "/api/tags":
            return {"models": [{"name": name} for name in self.names]}
        self.asked.append(body)
        return {"message": {"content": self.answer}, "done_reason": "stop"}


class TranslationTests(unittest.TestCase):
    def test_only_this_computer_is_asked(self):
        self.assertEqual(translation.HOST, "127.0.0.1")

    def test_a_general_model_is_never_used_instead(self):
        translator = Translator(Ollama("llama3.1:8b"))
        self.assertEqual(translator.status(), {"ready": False, "problem": "no_model", "models": []})
        with self.assertRaises(TranslationError):
            translator.translate({"text": "No fracture.", "direction": "en-vi", "model": "llama3.1:8b"})

    def test_the_large_model_is_preferred(self):
        ollama = Ollama("translategemma:4b", "translategemma:12b")
        found = Translator(ollama).translate({"text": " No intussusception. ", "direction": "en-vi", "model": "llama3.1:8b", "terms": [["Intussusception", "Lồng ruột"], "bad", ["x"]]})
        self.assertEqual(found, {"text": "Không thấy lồng ruột.", "model": "translategemma:12b", "complete": True})
        asked = ollama.asked[0]["messages"][0]["content"]
        self.assertIn("- Intussusception = Lồng ruột\n", asked)
        self.assertTrue(asked.endswith("into Vietnamese:\n\n\nNo intussusception."))

    def test_the_small_model_is_used_where_the_large_one_is_missing(self):
        self.assertEqual(Translator(Ollama("translategemma:4b")).translate({"text": "a", "direction": "en-vi"})["model"], "translategemma:4b")

    def test_every_model_in_use_has_its_own_error_figures_on_the_page(self):
        script = (Path(__file__).resolve().parents[1] / "web" / "translate.js").read_text(encoding="utf-8")
        for model in translation.MODELS:
            self.assertRegex(script, rf'"{model}": \[\d+, \d+\]')

    def test_unusable_requests_are_refused(self):
        translator = Translator(Ollama("translategemma:4b"))
        for value in ({}, {"text": " ", "direction": "en-vi"}, {"text": "a", "direction": "en-fr"}, {"text": "a" * 1501, "direction": "en-vi"}):
            with self.assertRaises(TranslationError):
                translator.translate(value)

    def test_a_stopped_ollama_and_an_empty_answer_are_reported(self):
        def stopped(*_args):
            raise TranslationError("Ollama is not running")
        self.assertEqual(Translator(stopped).status()["problem"], "not_running")
        with self.assertRaises(TranslationError):
            Translator(Ollama("translategemma:4b", answer=" ")).translate({"text": "a", "direction": "en-vi"})

    def test_a_term_cannot_add_lines_to_the_request(self):
        self.assertIn("- a b = c\n", prompt("x", "en-vi", [["a\nb", "c"]]))


if __name__ == "__main__":
    unittest.main()
