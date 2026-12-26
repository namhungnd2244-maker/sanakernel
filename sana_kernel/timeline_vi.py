"""Vietnamese translations of a timeline's titles and notes, kept apart from the records.

A record's title, limitations, pediatric appraisal and unverified notes are written in English.
Their Vietnamese lives in ``timelines/vi/<disease_id>.json``, looked up by the exact English text:
when the English changes, the old translation is no longer found and the English is shown instead,
so a translation can never outlive the text it was made from.
"""
from __future__ import annotations

import json
from pathlib import Path
import re
from typing import Any, Dict, List, Tuple

from .advice import advice_in
from .models import PRIORITY_WORDS, _valid_date

VI_SCHEMA = "sana-timeline-vi/1"
# The only state so far. A reviewed state needs a reviewer's name behind it, so it is not offered yet.
VI_STATUS = "AI_DRAFT_UNREVIEWED"
_KEYS = {"schema", "disease_id", "translation_status", "translated_at", "groups", "texts"}

_NUMBER = re.compile(r"\d+(?:[.,]\d+)*")
_STAGE = re.compile(r"\b(?:I{1,3}|IV|V)\b")
# Each way round has its own words: what must survive translation, and what must not appear from nowhere.
_HEDGE_EN = re.compile(r"\b(?:may(?!\s+\d)|might|could|possibl[ey]|probabl[ey]|perhaps|suggest\w*|appear(?:s|ed)?\s+to|seem(?:s|ed)?)\b", re.I)
_HEDGE_EN_WIDE = re.compile(_HEDGE_EN.pattern + r"|\b(?:can|likely|potential\w*|appear\w*|open\s+to|prone\s+to)\b", re.I)
_HEDGE_VI = re.compile(r"có thể|dường như|có lẽ|có khả năng|gợi ý", re.I)
_NOT_EN = re.compile(r"\b(?:not?|nor|neither|none|never|cannot|without)\b|n['’]t\b", re.I)
_NOT_EN_WIDE = re.compile(_NOT_EN.pattern + r"|\bnon-?\w+|\w-free\b|\bun\w+|\bincomplete\w*|\b(?:fell\s+short|missed)\b", re.I)
# "không" inside a name: non-Hodgkin lymphoma, aniridia.
_NAME_VI = re.compile(r"không\s+(?:hodgkin|mống\s+mắt)", re.I)
_NOT_VI = re.compile(r"(?<!\w)(?:không|chưa|chẳng)(?!\w)", re.I)


def figures(text: str, vietnamese: bool = False) -> List[str]:
    """The numbers and Roman stages in a text; "18.5" in English is "18,5" in Vietnamese."""
    found = _NUMBER.findall(text)
    if vietnamese:
        found = [n.translate(str.maketrans(",.", ".,")) for n in found]
    return sorted(n.replace(",", "") for n in found) + sorted(_STAGE.findall(text))


def translation_problems(english: str, vietnamese: str) -> List[str]:
    """What a word check can tell: figures, hedges and negations kept, no advice or priority claim added."""
    problems, negated = [], _NOT_VI.search(_NAME_VI.sub(" ", vietnamese))
    if figures(english) != figures(vietnamese, vietnamese=True):
        problems.append("figures differ from the English")
    if _HEDGE_EN.search(english) and not _HEDGE_VI.search(vietnamese):
        problems.append("the English hedges (may, might, could) and the Vietnamese does not")
    if _HEDGE_VI.search(vietnamese) and not _HEDGE_EN_WIDE.search(english):
        problems.append("the Vietnamese hedges and the English does not")
    if _NOT_EN.search(english) and not negated:
        problems.append("the English says 'not' and the Vietnamese does not")
    if negated and not _NOT_EN_WIDE.search(english):
        problems.append("the Vietnamese says 'not' and the English does not")
    if PRIORITY_WORDS.search(vietnamese) and not PRIORITY_WORDS.search(english):
        problems.append("adds a priority word")
    words = advice_in(vietnamese)
    if words:
        problems.append(f"reads as advice ({words!r})")
    return problems


def load_translations(path: Path, disease_id: str) -> Tuple[Dict[str, str], Dict[str, str], List[str]]:
    """The texts and shared-group names in a translation file, and what is wrong with it."""
    name = f"translation {path.name}"
    try:
        raw: Any = json.loads(path.read_text(encoding="utf-8-sig"))
    except ValueError as exc:
        return {}, {}, [f"{name}: not readable as JSON ({exc})"]
    if not isinstance(raw, dict) or set(raw) != _KEYS:
        return {}, {}, [f"{name}: must be an object with exactly: {', '.join(sorted(_KEYS))}"]
    problems = []
    if raw["schema"] != VI_SCHEMA:
        problems.append(f"{name}: schema must be {VI_SCHEMA}")
    if raw["disease_id"] != disease_id:
        problems.append(f"{name}: disease_id must be {disease_id}")
    if raw["translation_status"] != VI_STATUS:
        problems.append(f"{name}: translation_status must be {VI_STATUS}")
    if not _valid_date(raw["translated_at"]):
        problems.append(f"{name}: translated_at must be YYYY-MM-DD")
    for part in ("groups", "texts"):
        if not isinstance(raw[part], dict) or not all(isinstance(v, str) and v.strip() for v in raw[part].values()):
            return {}, {}, problems + [f"{name}: {part} must map English text to Vietnamese text"]
        for english, vietnamese in raw[part].items():
            problems += [f"{name}: {english[:60]!r}: {p}" for p in translation_problems(english, vietnamese)]
    return raw["texts"], raw["groups"], problems
