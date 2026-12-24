from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import sys

from .iam import IAMAuthenticationError, IAMSettings, OIDCAuthenticator
from .oidc_login import login_with_pkce
from .rights_governance import RightsGovernanceStore
from .security_assurance import (
    SecurityAssuranceError,
    create_verified_backup,
    inspect_database,
    restore_verified_backup,
)
from .visual_store import VisualSQLiteStore


def _principal(authenticator):
    token = os.environ.get("SANA_IAM_ACCESS_TOKEN", "").strip()
    if not token:
        token = login_with_pkce(IAMSettings.from_env(), authenticator)
    return authenticator.verify_access_token(token)


def _require_role(principal, roles):
    if not (set(roles) & set(principal.roles)):
        raise SecurityAssuranceError("operation denied: required IAM role is missing")


def _emit(value):
    print(json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True))


def build_parser():
    parser = argparse.ArgumentParser(
        prog="sana-security",
        description="SANA VKI security assurance and authenticated backup/restore",
    )
    sub = parser.add_subparsers(dest="command", required=True)
    backup = sub.add_parser("backup", help="create a signed, integrity-checked metadata database backup")
    backup.add_argument("--store", default=".sana-kernel/knowledge.sqlite3")
    backup.add_argument("--destination", required=True)
    restore = sub.add_parser("restore", help="verify and restore a signed backup into a new database path")
    restore.add_argument("--source", required=True)
    restore.add_argument("--destination", required=True)
    inspect = sub.add_parser("inspect", help="run read-only database integrity and immutability checks")
    inspect.add_argument("--store", default=".sana-kernel/knowledge.sqlite3")
    return parser


def main(argv=None):
    args = build_parser().parse_args(argv)
    try:
        settings = IAMSettings.from_env()
        authenticator = OIDCAuthenticator(settings)
        principal = _principal(authenticator)
        if args.command == "backup":
            _require_role(principal, {"vki_backup_operator", "steward"})
            store = VisualSQLiteStore(args.store)
            RightsGovernanceStore(store.path)
            result = create_verified_backup(store, args.destination)
            _emit(result)
            return 0
        if args.command == "restore":
            _require_role(principal, {"vki_backup_operator", "steward"})
            result = restore_verified_backup(args.source, args.destination)
            _emit(result)
            return 0
        if args.command == "inspect":
            _require_role(principal, {"vki_auditor", "steward"})
            result = inspect_database(args.store)
            _emit(result)
            return 0 if result["assessment"] == "PASS" else 3
    except (OSError, ValueError, IAMAuthenticationError, SecurityAssuranceError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
