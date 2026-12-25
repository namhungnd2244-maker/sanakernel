"""Emit a minimal, allow-listed CI evidence manifest.

This script records workflow identifiers and check outcomes only. It deliberately
does not serialize the process environment, logs, secrets, tokens, or user data.
"""

from datetime import datetime, timezone
import json
import os
from pathlib import Path
import platform


CHECK_NAMES = (
    "install",
    "compile",
    "node_check",
    "smoke_compile",
    "smoke_help",
    "unit_tests",
    "charter_acceptance",
    "cli_help",
)

ALLOWED_OUTCOMES = {"success", "failure", "cancelled", "skipped", "unknown"}


def _outcome(env, name):
    value = env.get("CHECK_" + name.upper(), "unknown").strip().lower()
    return value if value in ALLOWED_OUTCOMES else "unknown"


def build_evidence(env=None):
    """Build a sanitized manifest from an explicitly allow-listed environment."""
    source = os.environ if env is None else env
    checks = {name: _outcome(source, name) for name in CHECK_NAMES}
    job_status = source.get("JOB_STATUS", "unknown").strip().lower()
    if job_status not in ALLOWED_OUTCOMES:
        job_status = "unknown"

    passed = job_status == "success" and all(
        outcome == "success" for outcome in checks.values()
    )

    return {
        "schema": "sana-kernel.ci-evidence/v1",
        "evidence_scope": "ci-validation-metadata-only",
        "created_at_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "repository": source.get("GITHUB_REPOSITORY", "unknown"),
        "commit_sha": source.get("GITHUB_SHA", "unknown"),
        "ref": source.get("GITHUB_REF", "unknown"),
        "event": source.get("GITHUB_EVENT_NAME", "unknown"),
        "workflow": source.get("GITHUB_WORKFLOW", "unknown"),
        "run_id": source.get("GITHUB_RUN_ID", "unknown"),
        "run_attempt": source.get("GITHUB_RUN_ATTEMPT", "unknown"),
        "runner_os": source.get("RUNNER_OS", "unknown"),
        "runner_arch": source.get("RUNNER_ARCH", "unknown"),
        "python_version": platform.python_version(),
        "job_status": job_status,
        "result": "passed" if passed else "failed_or_incomplete",
        "checks": checks,
    }


def write_evidence(path, env=None):
    """Write the manifest as UTF-8 JSON and return the generated object."""
    target = Path(path)
    target.parent.mkdir(parents=True, exist_ok=True)
    evidence = build_evidence(env)
    target.write_text(
        json.dumps(evidence, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return evidence


if __name__ == "__main__":
    output_path = os.environ.get(
        "CI_EVIDENCE_PATH", "artifacts/ci-evidence.json"
    )
    write_evidence(output_path)
    print("Wrote sanitized CI evidence manifest: " + output_path)
