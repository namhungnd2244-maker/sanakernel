from __future__ import annotations

import argparse
import json
from pathlib import Path
import sqlite3
import sys

from .engine import KnowledgeEngine, verify_bundle
from .iam import MAX_REVIEW_LOGIN_AGE_SECONDS, IAMAuthenticationError, IAMSettings, OIDCAuthenticator
from .models import STATUSES, KnowledgeRecord, ValidationError
from .oidc_login import access_token_from_env_or_login
from .rights_governance import RightsGovernanceStore
from .store import RegistryUpgradeRequired, SQLiteStore
from .timeline import LANGS, VIEWS, build_view, load_bundle, packaged_diseases, render_markdown
from .visual_models import VisualValidationError
from .visual_store import VisualSQLiteStore

DEFAULT_STORE = ".sana-kernel/knowledge.sqlite3"


def _emit(value):
    print(json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True))


def _write_utf8(text):
    """Vietnamese text must survive a Windows console or pipe that is not UTF-8."""
    try:
        sys.stdout.write(text)
    except UnicodeEncodeError:
        sys.stdout.flush()
        sys.stdout.buffer.write(text.encode("utf-8"))
        sys.stdout.flush()


def _read_json(path):
    # utf-8-sig: Notepad and Windows PowerShell save UTF-8 with a byte-order mark.
    return json.loads(Path(path).read_text(encoding="utf-8-sig"))


def build_parser():
    parser = argparse.ArgumentParser(
        prog="sana-kernel", description="SANA Kernel pediatric radiology knowledge registry",
        epilog="Writes, reviews, audits and unapproved content need an IAM login. "
               "Approved open knowledge can be read without one.")
    parser.add_argument("--store", default=DEFAULT_STORE, help="local SQLite registry path")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("init", help="initialize the registry (knowledge, visual assets and figure rights)")
    validate = sub.add_parser("validate", help="validate a record file and list what approval still needs")
    validate.add_argument("json_file")
    add = sub.add_parser("add", help="contribute one knowledge record as DRAFT")
    add.add_argument("json_file")
    revise = sub.add_parser("revise", help="replace the content of a record that is not yet approved")
    revise.add_argument("json_file")
    revise.add_argument("--reason", required=True)
    search = sub.add_parser("search", help="retrieve approved knowledge records")
    search.add_argument("query")
    search.add_argument("--domain")
    search.add_argument("--age-group")
    search.add_argument("--modality")
    search.add_argument("--include-unapproved", action="store_true", help="needs an IAM reader role")
    search.add_argument("--include-restricted", action="store_true",
                        help="also search approved records with restricted rights; needs an IAM reader role")
    search.add_argument("--limit", type=int, default=20)
    get = sub.add_parser("get", help="retrieve a record by stable ID")
    get.add_argument("record_id")
    transition = sub.add_parser("transition", help="change a record's lifecycle state")
    transition.add_argument("record_id")
    transition.add_argument("target", choices=sorted(STATUSES))
    transition.add_argument("--reason", required=True)
    transition.add_argument("--approval-authority", help="body under whose authority the approval is given")
    transition.add_argument("--clinical-approval-ref")
    transition.add_argument("--superseded-by", help="ID of the approved record that replaces this one")
    history = sub.add_parser("history", help="show the audit events of a record")
    history.add_argument("record_id")
    sub.add_parser("verify", help="check the audit chain and every stored version")
    sub.add_parser("indicators", help="measure the charter sustainability indicators")
    export = sub.add_parser("export", help="export all records, versions and audit events as portable JSON")
    export.add_argument("destination")
    verify_export = sub.add_parser("verify-export", help="check an export file; needs no registry or login")
    verify_export.add_argument("json_file")
    timeline = sub.add_parser(
        "timeline", help="validate and show a disease history timeline; needs no registry or login",
        description="Without a file or --disease, shows the packaged pilot (pediatric mediastinal tumours).")
    timeline.add_argument("json_file", nargs="?", help="timeline bundle (sana-timeline/1 JSON)")
    timeline.add_argument("--disease", choices=packaged_diseases(),
                          help="a packaged timeline instead of a file, e.g. peds-retroperitoneal-tumour")
    timeline.add_argument("--view", choices=VIEWS, default="resident",
                          help="resident = key milestones; specialist = full timeline, trends and current practice")
    timeline.add_argument("--format", choices=("json", "markdown"), default="json")
    timeline.add_argument("--lang", choices=LANGS, default="both", help="language of the markdown output")
    timeline.add_argument("--entity", help="one tumour type, e.g. 'germ cell'; cross-cutting milestones are kept")
    return parser


def _needs_login(args, store_path):
    """Decide from a read-only view: nothing may change the registry before the login."""
    if args.command not in {"search", "get"}:
        return True
    if args.command == "search" and (args.include_unapproved or args.include_restricted):
        return True
    try:
        engine = KnowledgeEngine(SQLiteStore(store_path, read_only=True))
    except RegistryUpgradeRequired:
        return True
    if args.command == "search":
        return False
    record = engine.store.get(args.record_id)
    return record is None or not engine._is_public(record)


def _run(args):
    if args.command == "validate":
        record = KnowledgeRecord.from_dict(_read_json(args.json_file))
        _emit({"status": "VALID", "id": record.id, "record_status": record.status,
               "needed_for_approval": record.official_gaps()})
        return 0
    if args.command == "timeline":
        bundle = load_bundle(args.json_file, disease=args.disease)
        view = build_view(bundle, args.view, entity=args.entity)
        text = (render_markdown(view, args.lang) if args.format == "markdown"
                else json.dumps(view, ensure_ascii=False, indent=2, sort_keys=True) + "\n")
        _write_utf8(text)
        return 0
    if args.command == "verify-export":
        result = verify_bundle(args.json_file)
        _emit(result)
        return 0 if result["status"] == "VALID" else 3
    path = Path(args.store).expanduser()
    if args.command == "init":
        store = SQLiteStore(path)
        VisualSQLiteStore(path)
        RightsGovernanceStore(path)
        _emit({"status": "OK", "store": str(store.path), "records": len(store.list()), "database": "SQLite"})
        return 0
    if not path.is_file():
        raise ValidationError(f"no registry at {path}; run 'sana-kernel --store {path} init' first")

    authenticator = token = None
    if _needs_login(args, path):
        settings = IAMSettings.from_env()
        authenticator = OIDCAuthenticator(settings)
        max_age = MAX_REVIEW_LOGIN_AGE_SECONDS if args.command == "transition" else None
        token = access_token_from_env_or_login(settings, authenticator, max_age=max_age)
        # Prove the identity before the registry is opened for writing.
        authenticator.verify_access_token(token)
    engine = KnowledgeEngine(SQLiteStore(path, read_only=token is None), authenticator)

    if args.command == "add":
        record = engine.ingest(_read_json(args.json_file), access_token=token)
        _emit({"status": "INGESTED", "id": record.id, "record_status": record.status,
               "needed_for_approval": record.official_gaps()})
    elif args.command == "revise":
        raw = _read_json(args.json_file)
        record = engine.revise(raw.get("id") if isinstance(raw, dict) else None, raw,
                               reason=args.reason, access_token=token)
        _emit({"status": "REVISED", "id": record.id, "record_status": record.status,
               "version": record.version, "revision": record.revision})
    elif args.command == "search":
        _emit({"results": engine.search(
            args.query, domain=args.domain, age_group=args.age_group, modality=args.modality,
            include_unapproved=args.include_unapproved, limit=args.limit, access_token=token)})
    elif args.command == "get":
        record = engine.get(args.record_id, access_token=token)
        _emit({**record.to_dict(), "revision": record.revision, "official": record.is_official})
    elif args.command == "transition":
        record = engine.transition(
            args.record_id, args.target, reason=args.reason, access_token=token,
            approval_authority=args.approval_authority, clinical_approval_ref=args.clinical_approval_ref,
            superseded_by=args.superseded_by)
        _emit({"status": "UPDATED", "id": record.id, "record_status": record.status, "revision": record.revision})
    elif args.command == "history":
        _emit({"events": engine.history(args.record_id, access_token=token)})
    elif args.command == "verify":
        problems = engine.verify(access_token=token)
        _emit({"status": "INVALID" if problems else "VALID", "problems": problems})
        return 3 if problems else 0
    elif args.command == "indicators":
        _emit(engine.indicators(access_token=token))
    elif args.command == "export":
        _emit({"status": "EXPORTED", "path": str(engine.export_bundle(args.destination, access_token=token))})
    return 0


def main(argv=None):
    args = build_parser().parse_args(argv)
    try:
        return _run(args)
    except (OSError, UnicodeDecodeError, json.JSONDecodeError, sqlite3.Error, ValidationError,
            VisualValidationError, IAMAuthenticationError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
