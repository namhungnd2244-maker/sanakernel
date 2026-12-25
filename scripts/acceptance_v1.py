"""Check SANA Kernel v1 against its charter and report what is still open.

Each charter clause is tied to the tests that enforce it. A pass here is technical
evidence only: the gates listed as OPEN need live services or a human decision, and
nothing in this script can close them.
"""
import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import platform
import subprocess
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT), str(ROOT / "tests")]

CORE = "test_charter_v1."
CLAUSES = {
    "4 VALIDATE / 9.1 metadata before approval": ["EvidenceTests.test_approval_requires_charter_metadata"],
    "6.1, 8.1.3 pediatric-first": ["EvidenceTests.test_adult_evidence_needs_a_pediatric_appraisal"],
    "6.2 evidence-first": ["test_core.KnowledgeRecordTests.test_claim_kind_is_controlled",
                           "test_core.KnowledgeRecordTests.test_source_identifiers_are_checked"],
    "6.4, 7 uncertainty and disagreement": ["EvidenceTests.test_disagreement_and_uncertainty_are_shown"],
    "6.5, 13.1 R-03 human-accountable": [
        "AccountabilityTests.test_nobody_reviews_or_approves_their_own_work",
        "AccountabilityTests.test_a_service_account_cannot_review_or_approve",
        "AccountabilityTests.test_writes_fail_closed_without_iam",
        "AccountabilityTests.test_each_step_needs_its_role"],
    "6.6 traceable": ["TraceabilityTests.test_every_change_is_attributed_and_versioned",
                      "TraceabilityTests.test_ordinary_sql_cannot_rewrite_history",
                      "TraceabilityTests.test_tampering_with_guards_removed_is_detected",
                      "TraceabilityTests.test_a_stale_writer_cannot_undo_a_decision"],
    "6.7 technology-independent": ["SustainabilityTests.test_export_is_verifiable_without_the_database"],
    "8.1.1 no provenance, not established": [
        "test_core.KnowledgeRecordTests.test_reject_unlinked_evidence_claim",
        "EvidenceTests.test_approval_requires_charter_metadata"],
    "8.1.2 no review, not approved": [
        "LifecycleTests.test_contribution_cannot_assert_its_own_approval",
        "LifecycleTests.test_unreviewed_content_cannot_be_approved",
        "RegistryCompatibilityTests.test_v1_registry_keeps_content_but_not_unauthenticated_approval"],
    "8.1.4 AI output": ["AccountabilityTests.test_ai_assistance_is_disclosed",
                        "LifecycleTests.test_clinical_approval_needs_an_external_reference",
                        "AccountabilityTests.test_a_service_account_cannot_review_or_approve",
                        "AccountabilityTests.test_review_and_approval_need_a_recent_sign_in",
                        "test_visual.VisualEngineTests.test_figure_review_needs_a_person_who_signed_in_recently",
                        "test_rights_governance.FigureRightsGovernanceTests.test_a_service_account_cannot_grant_rights",
                        "test_article_intake.CharterTests.test_a_draft_is_valid_and_claims_nothing"],
    "8.1.5 patient data": ["test_core.KnowledgeRecordTests.test_reject_patient_level_fields",
                           "test_core.KnowledgeRecordTests.test_reject_patient_level_field_name_variants"],
    "8.1.6 succession": ["EvidenceTests.test_critical_knowledge_needs_a_deputy"],
    "8.2 indicators": ["SustainabilityTests.test_indicators_measure_official_records",
                       "SustainabilityTests.test_indicators_report_absence_of_data_as_such",
                       "SustainabilityTests.test_overdue_review_is_identified"],
    "8.2 backup restoration (synthetic drill)": [
        "SustainabilityTests.test_encrypted_backup_restores_the_knowledge_core",
        "SustainabilityTests.test_new_registry_is_private_and_passes_inspection"],
    "9 lifecycle": ["LifecycleTests.test_every_registry_status_maps_to_a_charter_state",
                    "LifecycleTests.test_full_lifecycle_to_approval",
                    "LifecycleTests.test_revision_withdraws_the_review_and_raises_the_version",
                    "LifecycleTests.test_approved_content_is_superseded_not_edited",
                    "LifecycleTests.test_safety_concern_withdraws_official_status"],
    "9.1 rights and restrictions": ["AccountabilityTests.test_unapproved_and_restricted_content_needs_a_reader",
                                    "test_visual.VisualEngineTests.test_expired_grant_is_not_reported_as_cleared",
                                    "test_visual.VisualEngineTests.test_insert_or_replace_cannot_rewrite_append_only_ledgers"],
    "9 propose, 9.2 unreviewed is not official": [
        "test_community.InboxTests.test_accepting_a_proposal_creates_no_knowledge",
        "test_community.InboxTests.test_only_a_present_steward_decides_and_gives_a_reason",
        "test_community.InboxTests.test_proposals_and_decisions_cannot_be_rewritten"],
    "10 one canonical source, 9.1 rights": [
        "test_community.LibraryTests.test_registry_is_only_read",
        "test_community.LibraryTests.test_internal_fields_never_leave_the_registry",
        "test_community.LibraryTests.test_sources_and_links_need_an_allowed_right"],
    "9.1 article figures shown only under an open licence": [
        "test_article_intake.CharterTests.test_images_are_shown_only_under_a_confirmed_open_licence",
        "test_article_intake.CharterTests.test_third_party_figures_are_not_shown"],
    "12 multilingual": ["EvidenceTests.test_vietnamese_search_ignores_accents"],
    "Operable from the command line": ["CommandLineTests.test_command_line_lifecycle",
                                       "CommandLineTests.test_write_without_login_creates_and_changes_nothing",
                                       "CommandLineTests.test_reading_without_login_never_upgrades_or_changes_the_registry"],
}
OPEN_GATES = {
    "Owner_A ratification of the charter (article 13)": "human decision",
    "D2 Knowledge Governance Standard (article 13.2)": "draft 0.1 is in the workbench (web/governance.js); needs Owner_A approval",
    "Live Keycloak login, roles and auth_time claim": "passes on a local Keycloak 26.6.4 (scripts/iam_keycloak_check.py); still to run on your own server with "
                                                    "scripts/iam_live_smoke.py",
    "Live Crossref and PubMed reconciliation": "run scripts/provenance_live_smoke.py with network access",
    "Backup and restore drill on the target machine": "run sana-security backup and restore there",
    "Independent security review": "not performed",
}


class _Recorder(unittest.TestResult):
    def __init__(self):
        super().__init__()
        self.outcomes = {}

    def _record(self, test, outcome):
        self.outcomes[test.id()] = outcome

    def addSuccess(self, test):
        self.outcomes.setdefault(test.id(), "PASS")

    def addFailure(self, test, err):
        self._record(test, "FAIL")

    addError = addFailure

    def addSkip(self, test, reason):
        self._record(test, "SKIPPED")

    def addSubTest(self, test, subtest, err):
        if err is not None:
            self._record(test, "FAIL")


def run():
    clauses = {clause: [name if name.startswith("test_") else CORE + name for name in names]
               for clause, names in CLAUSES.items()}
    recorder = _Recorder()
    names = sorted({name for listed in clauses.values() for name in listed})
    unittest.defaultTestLoader.loadTestsFromNames(names).run(recorder)
    report = {}
    for clause, listed in clauses.items():
        # A test that vanished or was renamed never ran, so it cannot count as a pass.
        outcomes = {name: recorder.outcomes.get(name, "FAIL") for name in listed}
        worst = next((o for o in ("FAIL", "SKIPPED") if o in outcomes.values()), "PASS")
        report[clause] = {"result": worst, "tests": outcomes}
    results = {entry["result"] for entry in report.values()}
    technical = "FAIL" if "FAIL" in results else "PASS_WITH_SKIPS" if "SKIPPED" in results else "PASS"
    return {
        "schema": "sana-kernel.acceptance/v1",
        "created_at_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "commit": _commit(), "python": platform.python_version(), "platform": platform.system(),
        "technical_acceptance": technical,
        "owner_acceptance": "PENDING",
        "clauses": report,
        "open_gates": OPEN_GATES,
    }


def _commit():
    if os.environ.get("GITHUB_SHA"):
        return os.environ["GITHUB_SHA"]
    try:
        output = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, capture_output=True, text=True, check=True)
        dirty = subprocess.run(["git", "status", "--porcelain"], cwd=ROOT, capture_output=True, text=True, check=True)
        return output.stdout.strip() + ("-dirty" if dirty.stdout.strip() else "")
    except (OSError, subprocess.CalledProcessError):
        return "unknown"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", help="also write the full report to this JSON file")
    args = parser.parse_args()
    report = run()
    if args.output:
        target = Path(args.output)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for clause, entry in report["clauses"].items():
        print(f"{entry['result']:<8} {clause}")
    for gate, reason in OPEN_GATES.items():
        print(f"{'OPEN':<8} {gate}: {reason}")
    print(f"technical_acceptance={report['technical_acceptance']} owner_acceptance=PENDING commit={report['commit']}")
    return 1 if report["technical_acceptance"] == "FAIL" else 0


if __name__ == "__main__":
    raise SystemExit(main())
