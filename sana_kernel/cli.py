from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys

from .engine import KnowledgeEngine
from .models import KnowledgeRecord, ValidationError
from .store import SQLiteStore


def _emit(value):
    print(json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True))


def build_parser():
    parser = argparse.ArgumentParser(prog="sana-kernel", description="SANA Kernel pediatric radiology knowledge registry")
    parser.add_argument("--store", default=".sana-kernel/knowledge.sqlite3", help="local SQLite knowledge store path")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("init", help="initialize an empty local knowledge store")
    add = sub.add_parser("add", help="ingest one knowledge record from a JSON file")
    add.add_argument("json_file")
    validate = sub.add_parser("validate", help="validate one knowledge record JSON file")
    validate.add_argument("json_file")
    search = sub.add_parser("search", help="retrieve approved knowledge records")
    search.add_argument("query")
    search.add_argument("--domain")
    search.add_argument("--age-group")
    search.add_argument("--modality")
    search.add_argument("--include-unapproved", action="store_true")
    search.add_argument("--limit", type=int, default=20)
    get = sub.add_parser("get", help="retrieve a record by stable ID")
    get.add_argument("record_id")
    transition = sub.add_parser("transition", help="change a record lifecycle state")
    transition.add_argument("record_id")
    transition.add_argument("target")
    transition.add_argument("--actor", required=True)
    transition.add_argument("--note", required=True)
    transition.add_argument("--reviewer")
    transition.add_argument("--approval-authority")
    transition.add_argument("--clinical-approval-ref")
    return parser


def main(argv=None):
    args = build_parser().parse_args(argv)
    store = SQLiteStore(args.store)
    engine = KnowledgeEngine(store)
    try:
        if args.command == "init":
            _emit({"status": "OK", "store": str(store.path), "records": len(store.list()), "database": "SQLite"})
        elif args.command == "validate":
            raw = json.loads(Path(args.json_file).read_text(encoding="utf-8"))
            record = KnowledgeRecord.from_dict(raw)
            _emit({"status": "VALID", "id": record.id, "record_status": record.status})
        elif args.command == "add":
            raw = json.loads(Path(args.json_file).read_text(encoding="utf-8"))
            record = engine.ingest(raw)
            _emit({"status": "INGESTED", "id": record.id, "record_status": record.status})
        elif args.command == "search":
            _emit({"results": engine.search(args.query, domain=args.domain, age_group=args.age_group,
                                             modality=args.modality, include_unapproved=args.include_unapproved,
                                             limit=args.limit)})
        elif args.command == "get":
            _emit(engine.get(args.record_id).to_dict())
        elif args.command == "transition":
            record = engine.transition(args.record_id, args.target, actor=args.actor, note=args.note,
                                        reviewer=args.reviewer, approval_authority=args.approval_authority,
                                        clinical_approval_ref=args.clinical_approval_ref)
            _emit({"status": "UPDATED", "id": record.id, "record_status": record.status})
        return 0
    except (OSError, json.JSONDecodeError, ValidationError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
