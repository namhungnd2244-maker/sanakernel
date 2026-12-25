from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import sys

from .iam import MAX_REVIEW_LOGIN_AGE_SECONDS, IAMAuthenticationError, IAMSettings, OIDCAuthenticator
from .oidc_login import login_with_pkce
from .visual_engine import VisualKnowledgeEngine
from .visual_models import VisualAsset, VisualValidationError
from .visual_store import VisualSQLiteStore
from .provenance import ProvenanceError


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
    transition.add_argument("--reason", required=True, help="human-readable governance rationale")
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
    verify_article = sub.add_parser("verify-article", help="verify DOI/PMID against live Crossref/PubMed and preserve response snapshots")
    verify_article.add_argument("asset_id")
    verify_article.add_argument("--confirm-figure-caption", action="store_true", required=True,
                                help="human confirmation that the publisher figure source and original caption were checked")
    verify_article.add_argument("--confirm-print-year", action="store_true",
                                help="human confirmation that the online year is the first one, when Crossref has only the print year")
    verify_ranking = sub.add_parser("verify-ranking", help="verify ranking from live official JCR or SCImago provider response")
    verify_ranking.add_argument("asset_id")
    verify_ranking.add_argument("--system", choices=["JCR_JIF", "JCR_JCI", "SCIMAGO_SJR"], required=True)
    verify_ranking.add_argument("--source-url", required=True)
    verify_ranking.add_argument("--ranking-year", type=int, required=True)
    verify_ranking.add_argument("--category", required=True)
    provenance = sub.add_parser("provenance-snapshots", help="inspect immutable provenance snapshot metadata and hashes")
    provenance.add_argument("asset_id")
    sub.add_parser("stats", help="show inventory and quality-gate counts")
    return parser


def main(argv=None):
    args = build_parser().parse_args(argv)
    authenticator = None
    access_token = None
    protected_commands = {"add", "transition", "get", "audit", "backup", "export", "integrity-check", "search", "stats", "verify-article", "verify-ranking", "provenance-snapshots"}
    if args.command in protected_commands:
        try:
            settings = IAMSettings.from_env()
            authenticator = OIDCAuthenticator(settings)
            access_token = os.environ.get("SANA_IAM_ACCESS_TOKEN", "").strip()
            if not access_token:
                # Browser login uses Authorization Code + PKCE on the fixed loopback
                # callback. Tokens remain in memory and are never written to disk.
                access_token = login_with_pkce(
                    settings, authenticator,
                    max_age=MAX_REVIEW_LOGIN_AGE_SECONDS if args.command == "transition" else None)
            # Do not create or initialize a registry database until the caller has
            # presented a verified identity. Store construction creates/migrates schema.
            authenticator.verify_access_token(access_token)
        except IAMAuthenticationError as exc:
            print(f"ERROR: {exc}", file=sys.stderr)
            return 2
    store = VisualSQLiteStore(args.store)
    engine = VisualKnowledgeEngine(store, authenticator=authenticator)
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
            asset = engine.ingest(raw, access_token=access_token)
            emit({"status": "REGISTERED", "id": asset.id, "asset_status": asset.status})
        elif args.command == "get":
            emit(engine.get(args.asset_id, access_token=access_token).to_dict())
        elif args.command == "transition":
            asset = engine.transition(args.asset_id, args.target_status,
                                       access_token=access_token, reason=args.reason)
            emit({"status": "TRANSITIONED", "id": asset.id, "asset_status": asset.status})
        elif args.command == "audit":
            emit({"events": engine.audit_history(args.asset_id, access_token=access_token)})
        elif args.command == "backup":
            engine.authorize(access_token, {"vki_backup_operator", "vki_auditor", "steward"})
            emit({"status": "BACKUP_CREATED", "path": str(store.backup(args.destination))})
        elif args.command == "export":
            engine.authorize(access_token, {"vki_backup_operator", "vki_auditor", "steward"})
            emit({"status": "EXPORTED", "path": str(store.export_json(args.destination)),
                  "content_type": "metadata-only"})
        elif args.command == "integrity-check":
            engine.authorize(access_token, {"vki_auditor", "steward"})
            result = store.integrity_check()
            emit({"integrity": result})
            return 0 if result == "ok" else 3
        elif args.command == "search":
            emit({"results": engine.search(args.query, domain=args.domain, modality=args.modality,
                age_group=args.age_group, visual_type=args.visual_type,
                anatomy_region=args.anatomy_region, cross_cutting_domain=args.cross_cutting_domain,
                quartile_system=args.quartile_system, quartile=args.quartile,
                rights_cleared=args.rights_cleared, permitted_use=args.permitted_use,
                approved_only=not args.include_unapproved, limit=args.limit,
                access_token=access_token)})
        elif args.command == "verify-article":
            asset = engine.verify_article_source(args.asset_id, access_token=access_token,
                                                 confirm_figure_caption=args.confirm_figure_caption,
                                                 confirm_print_year=args.confirm_print_year)
            emit({"status": "ARTICLE_SOURCE_VERIFIED", "id": asset.id,
                  "providers": sorted({s["provider"] for s in store.provenance_snapshots(asset.id, "ARTICLE_SOURCE")}),
                  "snapshot_ids": asset.article_source_snapshot_ids})
        elif args.command == "verify-ranking":
            api_key = os.environ.get("SANA_JCR_API_KEY") if args.system.startswith("JCR") else None
            asset = engine.verify_journal_ranking(
                args.asset_id, access_token=access_token, system=args.system,
                source_url=args.source_url, ranking_year=args.ranking_year,
                subject_category=args.category, api_key=api_key)
            emit({"status": "JOURNAL_RANKING_VERIFIED", "id": asset.id,
                  "system": asset.quartile_system, "quartile": asset.quartile,
                  "year": asset.ranking_year, "category": asset.subject_category,
                  "snapshot_ids": asset.ranking_snapshot_ids})
        elif args.command == "provenance-snapshots":
            emit({"snapshots": engine.provenance_snapshots(args.asset_id, access_token=access_token)})
        elif args.command == "stats":
            emit(engine.stats(access_token=access_token))
        return 0
    except (OSError, json.JSONDecodeError, VisualValidationError, IAMAuthenticationError, ProvenanceError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
