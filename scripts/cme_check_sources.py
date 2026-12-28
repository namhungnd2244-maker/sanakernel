#!/usr/bin/env python3
"""Opt-in live check of the lessons that come with the program. Never run as part of ordinary CI.

For every lesson in web/cme-lessons.js it reads the source article from the PMC open-access
dataset, as the program's own reader does, and reports:
- the article's licence (it must be CC BY 4.0),
- every quotation that is not found word for word in the article (cme.missing_quotes),
- every figure whose image is not one of the article's own figures.
Exit status 1 if anything is wrong.

Usage: python scripts/cme_check_sources.py [lesson-id ...]
"""
from __future__ import annotations

import os
from pathlib import Path
import sys
import time

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))
os.environ.setdefault("SANA_PROVENANCE_CONTACT_EMAIL", "sana-kernel-cme-check@example.org")

from sana_kernel.cme import missing_quotes, quotes_of, read_shipped  # noqa: E402
from sana_kernel.reader import read_document  # noqa: E402


def main(only: list[str]) -> int:
    problems = 0
    for lesson in read_shipped(ROOT / "web" / "cme-lessons.js"):
        if only and lesson["id"] not in only:
            continue
        source = lesson["source"]
        document = read_document({"doi": source["doi"], "pmid": source["pmid"], "title": source["title"]}, source["pmcid"], pubmed=False)
        licence = document["licence"].get("name", "")
        missing = missing_quotes(lesson, document) if document["sections"] else ["(the full text could not be read)"]
        images = {figure["image_url"] for figure in document["figures"]}
        foreign = [block["figure"]["image"] for part in lesson["sections"] for block in part["blocks"]
                   if "figure" in block and block["figure"]["image"] not in images]
        bad = len(missing) + len(foreign) + (licence != "CC BY 4.0")
        problems += bad
        print(f"{'OK ' if not bad else 'BAD'} {lesson['id']}: {licence or 'no licence'}, {len(quotes_of(lesson))} quotations, "
              f"{len(missing)} not found, {len(foreign)} foreign figures")
        for quote in missing:
            print("    not found:", quote[:200])
        for image in foreign:
            print("    foreign figure:", image)
        time.sleep(0.3)
    print("problems:", problems)
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
