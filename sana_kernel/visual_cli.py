from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import sys

from .visual_engine import VisualKnowledgeEngine
from .visual_models import VisualAsset, VisualValidationError
from .visual_store import VisualSQLiteStore


def emit(value):
    print(json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True))


def build_parser():
    parser = argparse.ArgumentParser(prog="sana-visual", description="SANA Visual Knowledge Intelligence registry")
    parser.add_argument("--store", default=".sana-kernel/knowledge.sqlite3", help="metadata SQLite database")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("init", help="initialize the visual metadata registry")
    validate = sub.add_parser("validate", help="validate a visual asset JSON file without storing it")
    validate.add_argument("json_file")
    add = sub.add_parser("add", help="register visual asset metadata; does not upload image binaries")
    add.add_argument("json_file")
    get = sub.add_parser("get", help="retrieve a visual asset")
    get.add_argument("asset_id")
    transition = sub.add_parser("transition", help="advance a visual asset through governed lifecycle gates")
    transition.add_argument("asset_id")
    transition.add_argument("target_status", choices=["SOURCE_VERIFIED", "SCIENTIFICALLY_REVIEWED", "RIGHTS_CLEARED", "APPROVED_REFERENCE", "RETIRED"])
    transition.add_argument("--actor-id", required=True)
    transition.add_argument("--actor-role", required=True, choices=["source_verifier", "scientific_reviewer", "rights_officer", "knowledge_approver", "steward"])
    transition.add_argument("--reason", required=True)
    audit = sub.add_parser("audit", help="show lifecycle audit history")
    audit.add_argument("asset_id")
    backup = sub.add_parser("backup", help="create a consistent SQLite backup")
    backup.add_argument("destination")
    export = sub.add_parser("export", help="export metadata and audit history as portable JSON")
    export.add_argument("destination")
    sub.add_parser("integrity-check", help="run SQLite integrity_check")
    search = sub.add_parser("search", help="search visual metadata")
    search.add_argument("query", nargs="?", default="")
    search.add_argument("--domain")
    search.add_argument("--modality")
    search.add_argument("--age-group")
    search.add_argument("--visual-type")
    search.add_argument("--anatomy-region")
    search.add_argument("--cross-cutting-domain")
    search.add_argument("--quartile-system", choices=["JCR_JIF", "JCR_JCI", "SCIMAGO_SJR", "OTHER"])
    search.add_argument("--quartile", choices=["Q1", "Q2", "Q3", "Q4"])
    search.add_argument("--rights-cleared", action="store_true")
    search.add_argument("--permitted-use", choices=["store", "display", "annotate", "distribute"])
    search.add_argument("--include-unapproved", action="store_true", help="administrative view; includes non-approved metadata")
    search.add_argument("--limit", type=int, default=50)
    sub.add_parser("stats", help="show inventory and quality-gate counts")
    return parser


def main(argv=None):
    args = build_parser().parse_args(argv)
    store = VisualSQLiteStore(args.store)
    try:
        role_map = json.loads(os.environ.get("SANA_VKI_ROLE_MAP", "{}"))
    except json.JSONDecodeError as exc:
        print(f"ERROR: invalid SANA_VKI_ROLE_MAP: {exc}", file=sys.stderr)
        return 2
    if not isinstance(role_map, dict) or any(not isinstance(v, list) for v in role_map.values()):
        print("ERROR: SANA_VKI_ROLE_MAP must map actor IDs to arrays of roles", file=sys.stderr)
        return 2
    engine = VisualKnowledgeEngine(store, role_map=role_map)
    try:
        if args.command == "init":
            emit({"status": "OK", "database": str(store.path), "registry": "VKI metadata-only"})
        elif args.command == "validate":
            raw = json.loads(Path(args.json_file).read_text(encoding="utf-8"))
            asset = engine.validate(raw)
            emit({"status": "VALID", "id": asset.id, "journal_verification": asset.journal_verification,
                  "quartile_system": asset.quartile_system, "quartile": asset.quartile,
                  "rights_status": asset.rights_status})
        elif args.command == "add":
            raw = json.loads(Path(args.json_file).read_text(encoding="utf-8"))
            asset = engine.ingest(raw)
            emit({"status": "REGISTERED", "id": asset.id, "asset_status": asset.status})
        elif args.command == "get":
            emit(engine.get(args.asset_id).to_dict())
        elif args.command == "transition":
            asset = engine.transition(args.asset_id, args.target_status, actor_id=args.actor_id,
                                       actor_role=args.actor_role, reason=args.reason)
            emit({"status": "TRANSITIONED", "id": asset.id, "asset_status": asset.status})
        elif args.command == "audit":
            emit({"events": engine.audit_history(args.asset_id)})
        elif args.command == "backup":
            emit({"status": "BACKUP_CREATED", "path": str(store.backup(args.destination))})
        elif args.command == "export":
            emit({"status": "EXPORTED", "path": str(store.export_json(args.destination)),
                  "content_type": "metadata-only"})
        elif args.command == "integrity-check":
            result = store.integrity_check()
            emit({"integrity": result})
            return 0 if result == "ok" else 3
        elif args.command == "search":
            emit({"results": engine.search(args.query, domain=args.domain, modality=args.modality,
                age_group=args.age_group, visual_type=args.visual_type,
                anatomy_region=args.anatomy_region, cross_cutting_domain=args.cross_cutting_domain,
                quartile_system=args.quartile_system, quartile=args.quartile,
                rights_cleared=args.rights_cleared, permitted_use=args.permitted_use,
                approved_only=not args.include_unapproved, limit=args.limit)})
        elif args.command == "stats":
            emit(store.stats())
        return 0
    except (OSError, json.JSONDecodeError, VisualValidationError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
