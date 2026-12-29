"""Medical translation by a model on this computer, through Ollama. The text never leaves the machine and is not kept."""
from __future__ import annotations

import http.client
import json
from typing import Callable, List, Optional

HOST, PORT = "127.0.0.1", 11434
# Only models made for translation and tested here, best first: the small one is used where the large one is missing.
# web/translate.js states the error figures of the model in use, so a new model is added together with its own figures.
# A general model such as llama3.1 is never used: tested on radiology sentences, it wrote "eyesight" for "muscle thickness".
MODELS = ("translategemma:12b", "translategemma:4b")
LANGUAGES = {"en": "English", "vi": "Vietnamese"}
MAX_TEXT = 1500
MAX_TERMS = 40
SECONDS = 180


class TranslationError(ValueError):
    pass


def _ollama(path: str, body: Optional[dict] = None, timeout: float = SECONDS) -> dict:
    # A direct connection, so that a proxy setting cannot carry the text elsewhere.
    connection = http.client.HTTPConnection(HOST, PORT, timeout=timeout)
    try:
        connection.request("POST" if body else "GET", path, json.dumps(body).encode("utf-8") if body else None, {"Content-Type": "application/json"})
        response = connection.getresponse()
        data = response.read()
        if response.status != 200:
            raise TranslationError("the translation model answered with an error")
        value = json.loads(data)
        if not isinstance(value, dict):
            raise ValueError("not an object")
        return value
    except TimeoutError as exc:
        raise TranslationError("the translation took too long") from exc
    except (OSError, http.client.HTTPException) as exc:
        raise TranslationError("Ollama is not running") from exc
    except ValueError as exc:
        if isinstance(exc, TranslationError):
            raise
        raise TranslationError("the translation model gave an unreadable answer") from exc
    finally:
        connection.close()


class Translator:
    def __init__(self, call: Callable = _ollama):
        self.call = call

    def models(self) -> List[str]:
        """The translation models on this computer, best first."""
        held = self.call("/api/tags", None, 5).get("models")
        names = {str(model.get("name")) for model in held if isinstance(model, dict)} if isinstance(held, list) else set()
        return [name for name in MODELS if name in names]

    def status(self) -> dict:
        try:
            models = self.models()
        except TranslationError:
            return {"ready": False, "problem": "not_running", "models": []}
        return {"ready": bool(models), "problem": "" if models else "no_model", "models": models}

    def translate(self, value: dict) -> dict:
        text, direction, asked = value.get("text"), value.get("direction"), value.get("model")
        if not isinstance(text, str) or not text.strip():
            raise TranslationError("there is no text to translate")
        if len(text) > MAX_TEXT:
            raise TranslationError("this part is too long")
        if direction not in ("en-vi", "vi-en"):
            raise TranslationError("choose English to Vietnamese or Vietnamese to English")
        models = self.models()
        if not models:
            raise TranslationError("no translation model is installed")
        model = asked if asked in models else models[0]
        answer = self.call("/api/chat", {
            "model": model, "stream": False, "keep_alive": "10m",
            "options": {"temperature": 0, "num_ctx": 4096, "num_predict": 2000},
            "messages": [{"role": "user", "content": prompt(text.strip(), direction, value.get("terms"))}]})
        message = answer.get("message")
        written = message.get("content") if isinstance(message, dict) else None
        if not isinstance(written, str) or not written.strip():
            raise TranslationError("the translation model gave no text")
        return {"text": written.strip(), "model": model, "complete": answer.get("done_reason", "stop") == "stop"}


def prompt(text: str, direction: str, terms=None) -> str:
    """The form TranslateGemma was trained on, with the program's own terms added before the text."""
    source, target = direction.split("-")
    pairs = [(" ".join(pair[0].split()), " ".join(pair[1].split())) for pair in (terms if isinstance(terms, list) else [])[:MAX_TERMS]
             if isinstance(pair, list) and len(pair) == 2 and all(isinstance(word, str) and 0 < len(word.strip()) <= 160 for word in pair)]
    glossary = "\nUse these medical terms exactly:\n" + "\n".join(f"- {a} = {b}" for a, b in pairs) + "\n" if pairs else ""
    a, b = LANGUAGES[source], LANGUAGES[target]
    return (f"You are a professional {a} ({source}) to {b} ({target}) translator. Your goal is to accurately convey the meaning and nuances of the original {a} text "
            f"while adhering to {b} grammar, vocabulary, and cultural sensitivities.\n"
            f"The text is a radiology text. Keep every number, unit, negation, and left or right exactly.\n{glossary}"
            f"Produce only the {b} translation, without any additional explanations or commentary. Please translate the following {a} text into {b}:\n\n\n{text}")
