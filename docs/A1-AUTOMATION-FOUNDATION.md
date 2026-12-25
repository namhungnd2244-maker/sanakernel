# A1 — SANA Kernel Automation Foundation

**Status:** Implementation candidate; pending independent review and Owner_A acceptance  
**Scope:** SANA Kernel repository only  
**Parent prototype:** `feat/sanakernel-web-workbench-2026`  
**Implementation branch:** `feat/sana-kernel-a1-automation-foundation`

## 1. Objective

Make SANA Kernel continuously detect regression and common dependency/security issues, produce a minimal machine-readable record of each CI matrix result, and keep its automation dependencies current.

A1 is a deterministic assurance layer. It is not an autonomous software engineer and does not make scientific, rights, identity, clinical, or release decisions.

## 2. Included automation

| Capability | Trigger | Output / enforcement |
|---|---|---|
| Regression CI | Pull requests to any base branch; pushes to feature/default branches; manual dispatch | Existing 2-OS × 3-Python test matrix |
| CI evidence manifest | Always-run post-check step in each matrix job | Sanitized JSON manifest uploaded for 14 days |
| CodeQL | Pull requests, pushes to branches, weekly schedule, manual dispatch | Code scanning for Python and JavaScript |
| Python dependency audit | Pull requests, pushes to `main`, weekly schedule, manual dispatch | `pip-audit .` against dependencies declared in `pyproject.toml` |
| Dependency review | Pull requests only when `SANA_DEPENDENCY_REVIEW_ENABLED=true` is configured | Fail on newly introduced high/critical vulnerability findings; intentionally skipped by default until repository Dependency Graph is enabled |
| Dependency update monitoring | Weekly after this configuration reaches the default branch | Dependabot PRs for Python and GitHub Actions; staged in this Draft PR and not yet active |

## 3. Trust and permission boundaries

- Default workflow token permission is `contents: read`.
- Only the CodeQL job receives `security-events: write`, scoped to publishing code-scanning results.
- No PAT, repository secret, cloud credential, patient data, or clinical-system connection is needed.
- No workflow writes to source branches, merges pull requests, publishes releases, deploys services, or changes repository permissions.
- No agent is authorized to edit source code autonomously in A1.
- Live IAM and provenance smoke checks remain help/compile-only in the regression matrix; this pipeline does not claim that Keycloak or external providers are live and verified.

## 4. CI evidence contract

Each OS/Python matrix job writes `artifacts/ci-evidence.json` with an explicit allow-list:

- repository, commit SHA, ref, event, workflow, run ID and attempt;
- runner OS/architecture and Python version;
- overall job status and named check outcomes;
- schema identifier and evidence scope.

The writer never serializes the process environment. Secrets, tokens, environment dumps, logs, user data, and patient data are excluded by design. A job is recorded as passed only when the job and every expected check report success; missing or unexpected check states are not treated as success.

The artifact is retained for 14 days. It is a GitHub Actions artifact, not a cryptographically signed or immutable evidence record and not yet a CAS/OCI archive.

## 5. Security and dependency behavior

- CodeQL analyzes Python and JavaScript using the official CodeQL Action v4.
- Python dependency audit uses `pip-audit` against the root project metadata.
- Dependency review is opt-in: it runs only when repository variable `SANA_DEPENDENCY_REVIEW_ENABLED` is explicitly set to `true`. The first PR run returned HTTP 403 from the Dependency Review API. GitHub documents that the dependency graph is not enabled by default, including for public repositories. This PR does not change repository settings. Until the Owner_A enables the dependency graph and sets the opt-in variable, the job is expected to be skipped; `pip-audit .` remains the active dependency vulnerability gate.
- Dependabot is configured to check `pip` and `github-actions` weekly. GitHub activates Dependabot configuration from the repository's default branch; because this configuration is currently in a stacked Draft PR, scheduled updates are not yet active. Once merged through the PR stack to the default branch, it proposes pull requests and does not auto-merge them.
- Action references use maintained major-version channels. Dependabot monitors them, but A1 does not yet pin every action to a full commit SHA.

## 6. Out of scope

- Self-healing code agents or agent-generated patches.
- Automatic merge, release, deployment, production activation, or clinical activation.
- IAM, Keycloak, access-control, secrets, signing-key, or repository-permission changes.
- Automatic scientific evidence approval, journal ranking approval, figure-rights clearance, or reviewer sign-off.
- Any interaction with patient records, PACS/RIS, or clinical systems.
- Long-term evidence preservation in a separately governed immutable store.

## 7. Acceptance gates

1. The regression workflow runs for PRs targeting non-main branches as well as the default branch.
2. All six existing matrix combinations complete successfully and each emits a valid evidence manifest.
3. A deliberately failing test causes the job manifest to report `failed_or_incomplete` and causes CI to fail.
4. CodeQL completes for both Python and JavaScript and publishes results.
5. Python dependency audit completes; any known vulnerability produces a visible failure.
6. Dependency Review is skipped by default; after repository Dependency Graph is enabled and `SANA_DEPENDENCY_REVIEW_ENABLED=true` is explicitly configured, a PR run must report its dependency snapshot status.
7. Dependabot configuration parses successfully after it reaches the default branch and produces update PRs for the `pip` and `github-actions` ecosystems; no auto-merge occurs.
8. Claude Duet independently reviews the changes; Owner_A retains the merge/acceptance decision.

## 8. Residual risk register

| ID | Residual | Handling / closure |
|---|---|---|
| A1-R01 | Dependency Review API returned HTTP 403. GitHub states Dependency Graph is not enabled by default, even for public repositories; the exact setting must be confirmed by Owner_A. | Job is safely opt-in via `SANA_DEPENDENCY_REVIEW_ENABLED`; Owner_A may enable Dependency Graph in repository settings and then set the variable. Do not widen token permissions or change repository settings inside this PR. |
| A1-R02 | The project has no committed Python lockfile; `pip-audit .` evaluates the dependency graph resolved at run time. | Adopt and review a lockfile in a later, separately scoped change. |
| A1-R03 | CodeQL publication depends on code-scanning availability for the repository. | Verify the first CodeQL run and repository Security tab. |
| A1-R04 | Major-version action references are mutable channels. | Dependabot monitors them; consider SHA pinning with a controlled update policy later. |
| A1-R05 | CI manifests have 14-day artifact retention and are not signed/immutable. | Design a governed long-term evidence archive separately; do not overstate these artifacts. |
| A1-R06 | Automated tests do not replace manual browser, accessibility, screen-reader, or clinical workflow validation. | Keep these as prototype acceptance gates, outside A1. |\n| A1-R07 | Dependabot configuration is in a stacked Draft PR and is not active until it is merged to the repository default branch. | Keep it Draft/unmerged pending Duet and Owner_A approval; verify the first scheduled update cycle only after the approved merge reaches the default branch. |

## 9. Completion statement

A1 is complete only after its workflows have actually run and the acceptance evidence is reviewed. Creating these files or opening a PR is not evidence that CodeQL, dependency review, or Dependabot is operational. Dependency Review remains intentionally inactive until its repository-level prerequisite and opt-in variable are configured by Owner_A. Dependabot is configured but remains inactive until the approved PR stack reaches the default branch. No GO or production-readiness claim is made by this document.
