#!/usr/bin/env python3
"""Opt-in live check of the lessons that come with the program. Never run as part of ordinary CI.

For every lesson in web/cme-lessons.js and web/cme/*.js it reads each source the lesson quotes, as the
program's own reader does, and reports:
- the licence of an open article (it must be CC BY 4.0),
- every quotation that is not found word for word in the reference it cites (cme.missing_cited),
- every figure whose image is not one of the article's own figures.
An open article (a reference with a PMC number) is read from the PMC open-access dataset. A reference
with only a PubMed number is checked against its abstract: from Europe PMC or PubMed, or, where this
computer cannot reach them, from a text file <PMID>.txt in the folder given with --abstracts. Those
files are a working copy of the abstract for the check; they are not part of the program.
Exit status 1 if anything is wrong.

Usage: python scripts/cme_check_sources.py [--abstracts FOLDER] [lesson-id ...]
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

from sana_kernel.cme import cited_quotes, missing_cited, read_shipped  # noqa: E402
from sana_kernel.reader import _http_get, read_document  # noqa: E402


def abstract_of(pmid: str, folder: Path | None) -> dict | None:
    if folder and (folder / f"{pmid}.txt").is_file():
        return {"abstract": [{"heading": "", "text": (folder / f"{pmid}.txt").read_text(encoding="utf-8")}]}
    try:
        from sana_kernel.abstracts import Abstracts
        found = Abstracts(_http_get).read([pmid]).get(pmid)
        return {"abstract": found["abstract"]} if found and found.get("abstract") else None
    except Exception:  # noqa: BLE001 - the check reports what it could not read
        return None


def main(arguments: list[str]) -> int:
    folder = None
    if arguments[:1] == ["--abstracts"]:
        folder, arguments = Path(arguments[1]), arguments[2:]
    problems = 0
    for lesson in read_shipped(ROOT / "web" / "cme-lessons.js"):
        if arguments and lesson["id"] not in arguments:
            continue
        source, documents, unread, licence_bad = lesson["source"], {}, [], 0
        used = sorted({ref for _, refs in cited_quotes(lesson) for ref in refs})
        images = set()
        for number in used:
            ref = lesson["references"][number - 1]
            pmcid = source["pmcid"] if number == 1 and source["kind"] == "article" else ref.get("pmcid", "")
            if pmcid:
                document = read_document({"doi": ref.get("doi", ""), "pmid": ref.get("pmid", ""), "title": ""}, pmcid, pubmed=False)
                licence_bad += document["licence"].get("name", "") != "CC BY 4.0"
                if number == 1:
                    images = {figure["image_url"] for figure in document["figures"]}
                documents[number] = document if document["sections"] else None
            else:
                documents[number] = abstract_of(ref.get("pmid") or source["pmid"], folder)
            if not documents[number]:
                unread.append(number)
        missing = missing_cited(lesson, documents)
        foreign = [block["figure"]["image"] for part in lesson["sections"] for block in part["blocks"]
                   if "figure" in block and block["figure"]["image"] not in images]
        bad = len(missing) + len(foreign) + licence_bad + len(unread)
        problems += bad
        print(f"{'OK ' if not bad else 'BAD'} {lesson['id']}: {len(used)} sources, {len(cited_quotes(lesson))} quotations, "
              f"{len(missing)} not found, {len(foreign)} foreign figures, {licence_bad} not CC BY 4.0, {len(unread)} unread")
        for quote in missing:
            print("    not found:", quote[:200])
        for image in foreign:
            print("    foreign figure:", image)
        for number in unread:
            print("    could not read reference", number)
        time.sleep(0.3)
    print("problems:", problems)
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
