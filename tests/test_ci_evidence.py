import json
from pathlib import Path
import tempfile
import unittest

from scripts.write_ci_evidence import CHECK_NAMES, build_evidence, write_evidence


class CiEvidenceTests(unittest.TestCase):
    def test_manifest_is_allow_list_only(self):
        env = {
            "GITHUB_REPOSITORY": "owner/repo",
            "GITHUB_SHA": "abc123",
            "GITHUB_REF": "refs/heads/feature",
            "GITHUB_EVENT_NAME": "pull_request",
            "GITHUB_WORKFLOW": "SANA Kernel tests",
            "GITHUB_RUN_ID": "12345",
            "GITHUB_RUN_ATTEMPT": "1",
            "RUNNER_OS": "Linux",
            "RUNNER_ARCH": "X64",
            "JOB_STATUS": "success",
            "SECRET_TOKEN": "must-never-be-copied",
        }
        for name in CHECK_NAMES:
            env["CHECK_" + name.upper()] = "success"

        report = build_evidence(env)

        self.assertEqual(report["schema"], "sana-kernel.ci-evidence/v1")
        self.assertEqual(report["result"], "passed")
        self.assertEqual(report["commit_sha"], "abc123")
        self.assertEqual(set(report["checks"]), set(CHECK_NAMES))
        self.assertNotIn("SECRET_TOKEN", report)
        self.assertNotIn("must-never-be-copied", json.dumps(report))

    def test_missing_or_invalid_checks_are_not_reported_as_passed(self):
        report = build_evidence({"JOB_STATUS": "success", "CHECK_INSTALL": "unexpected"})

        self.assertEqual(report["checks"]["install"], "unknown")
        self.assertEqual(report["result"], "failed_or_incomplete")

    def test_skipped_charter_acceptance_is_not_reported_as_passed(self):
        env = {"JOB_STATUS": "success"}
        for name in CHECK_NAMES:
            env["CHECK_" + name.upper()] = "success"
        env["CHECK_CHARTER_ACCEPTANCE"] = "skipped"

        report = build_evidence(env)

        self.assertEqual(report["checks"]["charter_acceptance"], "skipped")
        self.assertEqual(report["result"], "failed_or_incomplete")

    def test_failed_job_is_not_reported_as_passed(self):
        env = {"JOB_STATUS": "failure"}
        for name in CHECK_NAMES:
            env["CHECK_" + name.upper()] = "success"

        report = build_evidence(env)

        self.assertEqual(report["job_status"], "failure")
        self.assertEqual(report["result"], "failed_or_incomplete")

    def test_writer_creates_json_artifact(self):
        env = {"JOB_STATUS": "success"}
        for name in CHECK_NAMES:
            env["CHECK_" + name.upper()] = "success"

        with tempfile.TemporaryDirectory() as directory:
            target = Path(directory) / "nested" / "evidence.json"
            report = write_evidence(target, env)
            loaded = json.loads(target.read_text(encoding="utf-8"))

        self.assertEqual(loaded, report)
        self.assertEqual(report["result"], "passed")


if __name__ == "__main__":
    unittest.main()
