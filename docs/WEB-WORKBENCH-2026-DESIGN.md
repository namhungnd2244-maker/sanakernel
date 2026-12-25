# SANA Kernel Web Workbench — 2026 Design Direction

**Decision record:** SK-UI-2026-001  
**Status:** Prototype baseline  
**Date:** 2026-12-25  
**Scope:** Standalone web interface prototype; no production API, authentication, or live data connection.

## 1. Benchmark selection

### Selected reference: LINQ — Fully integrated lab automation platform

LINQ by Automata Technologies received the **Gold Award** in the **Product** category at the UX Design Awards Autumn 2026. The official award page describes an interface organized around scientific intent rather than device constraints, with adaptable, workflow- and data-driven operations. The jury specifically recognized its consistent system-wide design and its ability to let scientists create, run, and scale workflows without complex coding.

Reference: https://ux-design-awards.com/winners/2026-2-linq-fully-integrated-lab-automation-platform

This is the most relevant 2026 benchmark for SANA Kernel's professional scientific-workflow context. This decision does **not** claim LINQ is the single best website across every 2026 award category; it selects the strongest award-backed product-UX reference for a scientific knowledge workbench.

## 2. Translation to SANA Kernel

Do not copy LINQ's branding or product UI. Apply the following transferable principles:

1. **Intent-led navigation:** organize the interface around what a knowledge steward needs to accomplish, not around internal Python modules.
2. **One coherent workspace:** keep evidence, figure provenance, rights, scientific review, and audit context connected.
3. **Progressive disclosure:** show the decision-critical state first; make detailed metadata available in context.
4. **Visible evidence gates:** source identity, journal ranking, original figure/caption, rights, scientific review, and approval are distinct gates. Never collapse them into one generic "verified" badge.
5. **Human accountability:** the interface may guide and prepare work, but it must not represent AI as the approver or imply a clinician's sign-off.
6. **Calm, precise visual language:** generous spacing, high-contrast typography, restrained color, clear tables, and meaningful status labels.
7. **Responsive by design:** desktop is the primary research workstation; tablet/mobile preserve core navigation and evidence status.

## 3. Information architecture

- **Overview:** current workspace state, entry points, lifecycle, and explicit connection status.
- **Evidence:** DOI/PMID identity and independent Crossref/PubMed comparison.
- **Figure library:** figure-level records, source caption, classification, and provenance.
- **Rights & licences:** permitted actions, licence/permission, scope, restrictions, and evidence.
- **Scientific review:** reviewer, rationale, decision, and review history.
- **Audit trail:** actor, role, decision, timestamp, and immutable event references.
- **System state:** future integration status; never a substitute for real IAM or service health.

## 4. Visual system

| Token | Direction |
|---|---|
| Canvas | Soft neutral background, not pure white everywhere |
| Surface | White cards with quiet borders |
| Primary text | Deep ink / charcoal |
| Secondary text | Muted slate |
| Primary accent | Restrained teal for navigation and primary actions |
| Warning | Amber only for attention-needed states |
| Error | Red only for actual errors |
| Typography | System sans-serif, clear numerical alignment, editorial headline |
| Shape | Rounded but not playful; consistent radii |
| Motion | Short, functional transitions; respect reduced-motion |
| Icons | Simple inline line icons; no icon font or external dependency |

Status vocabulary must be explicit: `CONNECTED`, `NOT_CONNECTED`, `NOT_VERIFIED`, `UNDER_REVIEW`, `APPROVED`, `REJECTED`, `SUPERSEDED`. The prototype uses `PREVIEW` and `NOT CONNECTED` only.

## 5. Safety and data-truth rules

- The prototype contains no patient information and makes no network calls.
- All content is illustrative interface copy, not a real article, journal, figure, permission, actor, audit event, or operational metric.
- The UI must not claim live Crossref/PubMed access, a verified DOI/PMID, verified journal ranking, cleared reuse rights, scientific approval, or a real signed-in identity.
- Authentication and authorization must be enforced by the backend using real Keycloak/OIDC identity. Hiding a button in the browser is not authorization.
- Never store access tokens, refresh tokens, patient data, or secrets in browser local storage.
- A future API adapter must consume explicit server states and fail closed when identity, permissions, evidence, or rights cannot be verified.
- Restore, backup, approval, and other consequential actions require explicit server-side permission and auditable confirmation.

## 6. Prototype boundary

This change adds a dependency-free static web shell under `web/`. It is an interface prototype, not a deployed service and not a replacement for the existing CLI or governance controls. All operational data panels remain explicitly disconnected until a separately reviewed API integration is implemented.

## 7. Acceptance gates before production use

1. Real backend API contract and threat model approved.
2. Keycloak/OIDC session integration verified; no local role-map trust.
3. Server-side authorization on every protected endpoint and consequential action.
4. Provenance, journal ranking, rights, scientific review, and audit fields mapped without collapsing independent gates.
5. Browser security review (CSP, XSS, CSRF, CORS, cookie/session policy).
6. Accessibility review and keyboard-only operation.
7. Responsive and cross-browser tests.
8. User testing with pediatric radiology and knowledge-governance workflows.
9. No mock data or preview states presented as live production records.
10. Independent review by Claude Duet and Owner_A acceptance before integration/activation.
