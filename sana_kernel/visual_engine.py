from __future__ import annotations

from datetime import datetime, timezone
import json
from typing import Any, Dict, List, Optional

from .iam import AuthenticatedPrincipal, OIDCAuthenticator
from .visual_models import RIGHTS_ACTIONS, VisualAsset, VisualValidationError
from .visual_store import VisualSQLiteStore
from .provenance import capture_figure_caption, capture_journal_ranking, verify_article
from .rights_governance import FigureRightsGovernance, RightsGovernanceError, RightsGovernanceStore


class VisualKnowledgeEngine:
    """VKI engine. All governed writes require a verified OIDC access token."""

    def __init__(self, store: VisualSQLiteStore, authenticator: Optional[OIDCAuthenticator] = None,
                 rights_governance: Optional[FigureRightsGovernance] = None):
        if authenticator is not None and not callable(getattr(authenticator, "verify_access_token", None)):
            raise VisualValidationError("a trusted OIDC authenticator is required; local role maps are disabled")
        self.store = store
        self.authenticator = authenticator
        if rights_governance is not None:
            self.rights_governance = rights_governance
        elif authenticator is not None:
            # Keep the immutable rights ledger in the registry database so one backup
            # captures assets, provenance, lifecycle audit and figure-rights events.
            rights_store = RightsGovernanceStore(store.path)
            self.rights_governance = FigureRightsGovernance(rights_store, authenticator)
        else:
            self.rights_governance = None

    def validate(self, raw: Dict[str, Any]) -> VisualAsset:
        return VisualAsset.from_dict(raw)

    def _authenticate(self, access_token: str) -> AuthenticatedPrincipal:
        if self.authenticator is None:
            raise VisualValidationError("IAM is not configured; authenticated writes are disabled")
        try:
            principal = self.authenticator.verify_access_token(access_token)
        except Exception as exc:
            raise VisualValidationError("IAM authentication failed; operation denied") from exc
        required = ("issuer", "subject", "client_id", "roles", "issued_at", "expires_at")
        if any(not hasattr(principal, field) for field in required):
            raise VisualValidationError("IAM authenticator returned an invalid principal")
        if not principal.issuer or not principal.subject or not principal.client_id:
            raise VisualValidationError("IAM principal identity is incomplete")
        return principal

    def authorize(self, access_token: str, required_roles) -> AuthenticatedPrincipal:
        principal = self._authenticate(access_token)
        if not (set(required_roles) & set(principal.roles)):
            raise VisualValidationError("IAM authorization denied; required role is not present")
        return principal

    def ingest(self, raw: Dict[str, Any], *, access_token: str) -> VisualAsset:
        principal = self._authenticate(access_token)
        asset = self.validate(raw)
        if asset.article_source_verification != "unverified" or asset.journal_verification != "unverified":
            raise VisualValidationError("verification claims cannot be supplied at ingestion; use live provider verification commands")
        if asset.status != "DRAFT":
            raise VisualValidationError("ingestion accepts DRAFT assets only; use governed lifecycle transitions")
        if "metadata_ingestor" not in principal.roles:
            raise VisualValidationError("metadata ingestion requires IAM role metadata_ingestor")
        now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
        asset.created_at = now
        asset.updated_at = now
        # Caller-supplied rights assertions are untrusted at ingestion. Keep only
        # requested action scope; grants and evidence are recorded by the rights service.
        asset.rights_status = "unknown"
        asset.rights_reviewer = None
        asset.rights_reviewed_at = None
        asset.rights_evidence_url = None
        asset.rights_scope = None
        asset.rights_restrictions = None
        asset.license_name = None
        asset.license_url = None
        asset.permission_reference = None
        asset.asset_uri = None
        asset.approver = None
        asset.approved_at = None
        if asset.article_source_verification == "verified":
            if "article_source_verifier" not in principal.roles:
                raise VisualValidationError("verified article source ingestion requires IAM role article_source_verifier")
            if asset.article_source_verifier != principal.subject:
                raise VisualValidationError("article source verifier must match the authenticated IAM subject")
            # Server timestamps and actor identity replace caller-supplied attribution.
            asset.article_source_verifier = principal.subject
            asset.article_source_verified_at = now
        # Ingest actor is recorded separately from the source verifier assertion.
        self.store.put(asset, actor=principal, actor_role="metadata_ingestor", reason="Authenticated metadata ingestion")
        return asset

    def verify_article_source(self, asset_id: str, *, access_token: str,
                              confirm_figure_caption: bool = False,
                              confirm_print_year: bool = False) -> VisualAsset:
        principal = self.authorize(access_token, {"article_source_verifier"})
        asset = self._get(asset_id)
        if asset.status != "DRAFT":
            raise VisualValidationError("article source verification is allowed only for DRAFT assets")
        if asset.article_source_verification == "verified":
            raise VisualValidationError("article source already verified; use an explicit re-verification workflow")
        if not confirm_figure_caption or not asset.figure_source_url or not asset.original_caption.strip():
            raise VisualValidationError("human verifier must explicitly confirm the figure source and original publisher caption")
        read_payload = self._payload(asset)
        result, snapshots = verify_article(asset, confirm_print_year=confirm_print_year)
        print_year = bool(result.get("print_year_confirmed"))
        figure_snapshot = capture_figure_caption(asset)
        snapshots.append(figure_snapshot)
        preferred = next((r for r in result["records"] if r.get("doi")), result["records"][0])
        now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
        asset.article_source_verification = "verified"
        asset.article_source_verifier = principal.subject
        asset.article_source_verified_at = now
        asset.article_source_evidence_url = snapshots[0]["final_url"]
        asset.article_source_record_title = preferred["title"]
        asset.article_source_record_journal = preferred["journal"]
        asset.article_source_record_year = asset.publication_year if print_year else preferred["publication_year"]
        asset.article_source_record_doi = preferred.get("doi") or None
        pubmed_record = next((r for r in result["records"] if r.get("pmid")), {})
        asset.article_source_record_pmid = pubmed_record.get("pmid") or preferred.get("pmid") or None
        asset.article_source_record_url = snapshots[0]["final_url"]
        asset.figure_caption_evidence_url = figure_snapshot["final_url"]
        asset.figure_caption_verified_by = principal.subject
        asset.figure_caption_verified_at = now
        self.store.persist_provenance(
            asset, snapshots, verification_type="ARTICLE_SOURCE", actor=principal,
            actor_role="article_source_verifier",
            reason="Live Crossref/PubMed metadata matched; human confirmed figure source and original caption"
                   + ("; human confirmed the first online year over Crossref's print year" if print_year else ""),
            print_year_confirmed=print_year,
            expected_payload=read_payload,
        )
        return self._get(asset_id)

    def verify_journal_ranking(self, asset_id: str, *, access_token: str, system: str,
                               source_url: str, ranking_year: int, subject_category: str,
                               api_key: Optional[str] = None) -> VisualAsset:
        principal = self.authorize(access_token, {"journal_verifier"})
        asset = self._get(asset_id)
        if asset.status != "DRAFT":
            raise VisualValidationError("journal ranking verification is allowed only for DRAFT assets")
        if asset.article_source_verification != "verified":
            raise VisualValidationError("verify article DOI/PMID first using Crossref/PubMed")
        if asset.article_source_verifier == principal.subject:
            raise VisualValidationError("journal ranking verifier must be independent from article source verifier")
        read_payload = self._payload(asset)
        record_key = (system, ranking_year, " ".join(subject_category.casefold().split()))
        if any((record.get("provider"), record.get("ranking_year"),
                " ".join(str(record.get("subject_category", "")).casefold().split())) == record_key
               for record in asset.ranking_records):
            raise VisualValidationError("this ranking provider/year/category has already been verified")
        normalized, snapshot = capture_journal_ranking(
            system, source_url, asset.journal_issn, ranking_year, subject_category, api_key=api_key
        )
        if " ".join(normalized["journal_title"].casefold().split()) != " ".join(asset.journal_title.casefold().split()):
            raise VisualValidationError("ranking provider journal title does not match the declared journal")
        now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
        ranking_record = {
            "provider": system,
            "issn": asset.journal_issn,
            "journal_title": normalized["journal_title"],
            "ranking_year": ranking_year,
            "subject_category": subject_category,
            "quartile": normalized["quartile"],
            "metric_name": normalized.get("metric_name"),
            "metric_value": normalized.get("metric_value"),
            "rank": normalized.get("rank"),
            "category_size": normalized.get("category_size"),
            "evidence_url": snapshot["final_url"],
            "verifier": principal.subject,
            "verified_at": now,
            "snapshot_sha256": snapshot["payload_sha256"],
        }
        asset.ranking_records.append(ranking_record)
        if asset.journal_verification != "verified":
            # The first verified system remains the selected summary; later providers
            # are retained independently instead of overwriting the first ranking.
            asset.journal_verification = "verified"
            asset.journal_verifier = principal.subject
            asset.journal_verified_at = now
            asset.quartile_system = system
            asset.quartile = normalized["quartile"]
            asset.subject_category = subject_category
            asset.ranking_year = ranking_year
            asset.journal_rank = normalized.get("rank")
            asset.category_size = normalized.get("category_size")
            asset.quartile_evidence_url = snapshot["final_url"]
        self.store.persist_provenance(
            asset, [snapshot], verification_type="JOURNAL_RANKING", actor=principal,
            actor_role="journal_verifier",
            reason=f"Live {system} ranking snapshot matched ISSN, year and category",
            expected_payload=read_payload,
        )
        return self._get(asset_id)

    def provenance_snapshots(self, asset_id: str, *, access_token: str):
        self.authorize(access_token, {"vki_auditor", "steward"})
        self._get(asset_id)
        return self.store.provenance_snapshots(asset_id)

    def grant_figure_rights(self, asset_id: str, decisions, *, access_token: str,
                            reason: str):
        if self.rights_governance is None:
            raise VisualValidationError("figure rights governance is unavailable without trusted IAM")
        asset = self._get(asset_id)
        return self.rights_governance.grant(asset, decisions, access_token=access_token, reason=reason)

    def authorize_figure_action(self, asset_id: str, action: str, *, territory: str,
                                access_token: str, derivative: bool = False):
        if self.rights_governance is None:
            raise VisualValidationError("figure rights governance is unavailable without trusted IAM")
        asset = self._get(asset_id)
        return self.rights_governance.authorize_action(
            asset, action, territory=territory, access_token=access_token,
            derivative=derivative,
        )

    def revoke_figure_rights(self, asset_id: str, action: str, *, access_token: str,
                             reason: str):
        if self.rights_governance is None:
            raise VisualValidationError("figure rights governance is unavailable without trusted IAM")
        principal = self.authorize(access_token, {"rights_officer"})
        asset = self._get(asset_id)
        old_status = asset.status
        event_id = self.rights_governance.revoke(
            asset, action, access_token=access_token, reason=reason,
        )
        if old_status in {"RIGHTS_CLEARED", "APPROVED_REFERENCE"}:
            # Revocation invalidates the prior clearance and any published reference state.
            asset.status = "SCIENTIFICALLY_REVIEWED"
            asset.rights_status = "unknown"
            asset.rights_reviewer = None
            asset.rights_reviewed_at = None
            asset.rights_evidence_url = None
            asset.rights_scope = None
            asset.rights_restrictions = None
            asset.license_name = None
            asset.license_url = None
            asset.permission_reference = None
            asset.asset_uri = None
            asset.approver = None
            asset.approved_at = None
            now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
            asset.updated_at = now
            self.store.transition(
                asset, old_status, principal, "rights_officer",
                f"Rights revoked for action '{action}': {reason}", now,
            )
        return event_id

    def figure_rights_history(self, asset_id: str, *, access_token: str):
        if self.rights_governance is None:
            raise VisualValidationError("figure rights governance is unavailable without trusted IAM")
        return self.rights_governance.history(
            self._get(asset_id), access_token=access_token,
        )

    def transition(self, asset_id: str, target_status: str, *, access_token: str,
                   reason: str) -> VisualAsset:
        if not isinstance(reason, str) or not reason.strip():
            raise VisualValidationError("reason must be a non-empty string for every lifecycle transition")
        principal = self._authenticate(access_token)
        allowed = {
            "DRAFT": ("SOURCE_VERIFIED", "journal_verifier"),
            "SOURCE_VERIFIED": ("SCIENTIFICALLY_REVIEWED", "scientific_reviewer"),
            "SCIENTIFICALLY_REVIEWED": ("RIGHTS_CLEARED", "rights_officer"),
            "RIGHTS_CLEARED": ("APPROVED_REFERENCE", "knowledge_approver"),
        }
        asset = self._get(asset_id)
        read_payload = self._payload(asset)
        old_status = asset.status
        if target_status == "RETIRED":
            required_role = "steward"
        else:
            expected = allowed.get(old_status)
            if expected is None or target_status != expected[0]:
                raise VisualValidationError(f"invalid lifecycle transition: {old_status} -> {target_status}")
            required_role = expected[1]
        if required_role not in principal.roles:
            raise VisualValidationError(f"{target_status} requires IAM role {required_role}")
        # Retiring stays possible for any steward login: withdrawing content must not be delayed.
        problem = "" if target_status == "RETIRED" else principal.human_presence_problem()
        if problem:
            raise VisualValidationError(problem)
        if target_status == "RIGHTS_CLEARED":
            if self.rights_governance is None:
                raise VisualValidationError("RIGHTS_CLEARED requires the independent figure rights governance service")
            self.rights_governance.assert_cleared(asset, asset.permitted_uses)
            clearance = self.rights_governance.clearance_summary(asset)
            asset.permitted_uses = clearance["permitted_uses"]
            asset.rights_status = clearance["rights_status"]
            asset.rights_evidence_url = clearance["rights_evidence_url"]
            asset.rights_scope = clearance["rights_scope"]
            asset.rights_restrictions = clearance["rights_restrictions"]
            asset.license_name = clearance["license_name"]
            asset.license_url = clearance["license_url"]
            asset.permission_reference = clearance["permission_reference"]
        prior_events = self.store.audit_history(asset_id)
        if target_status != "RETIRED" and any(
            event.get("actor_issuer") == principal.issuer and event["actor_id"] == principal.subject
            for event in prior_events
        ):
            raise VisualValidationError("each governance gate requires an independent authenticated actor")
        now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
        if target_status == "SOURCE_VERIFIED":
            asset.journal_verifier = principal.subject
            asset.journal_verified_at = now
        elif target_status == "SCIENTIFICALLY_REVIEWED":
            asset.scientific_review_status = "reviewed"
            asset.scientific_reviewer = principal.subject
            asset.scientific_reviewed_at = now
            asset.scientific_review_note = reason
        elif target_status == "RIGHTS_CLEARED":
            asset.rights_reviewer = principal.subject
            asset.rights_reviewed_at = now
        elif target_status == "APPROVED_REFERENCE":
            asset.approver = principal.subject
            asset.approved_at = now
        asset.status = target_status
        asset.updated_at = now
        self.store.transition(
            asset, old_status, principal, required_role, reason, asset.updated_at,
            expected_payload=read_payload,
        )
        return asset

    @staticmethod
    def _payload(asset: VisualAsset) -> str:
        """The stored form of an asset, used to detect a concurrent change."""
        return json.dumps(asset.to_dict(), ensure_ascii=False, sort_keys=True)

    def _rights_current(self, asset: VisualAsset, actions) -> bool:
        """Ask the rights ledger, because a grant can expire after the asset was cleared."""
        if asset.status not in {"RIGHTS_CLEARED", "APPROVED_REFERENCE"} or self.rights_governance is None:
            return False
        try:
            self.rights_governance.assert_cleared(asset, actions)
            return True
        except RightsGovernanceError:
            return False

    def audit_history(self, asset_id: str, *, access_token: str):
        self.authorize(access_token, {"vki_auditor", "steward"})
        self._get(asset_id)
        return self.store.audit_history(asset_id)

    def get(self, asset_id: str, *, access_token: str) -> VisualAsset:
        self.authorize(access_token, {"vki_reader", "vki_auditor", "steward"})
        return self._get(asset_id)

    def _get(self, asset_id: str) -> VisualAsset:
        asset = self.store.get(asset_id)
        if asset is None:
            raise VisualValidationError(f"visual asset not found: {asset_id}")
        return asset

    def stats(self, *, access_token: str):
        self.authorize(access_token, {"vki_reader", "vki_auditor", "steward"})
        result = self.store.stats()
        # The stored counts reflect clearance decisions; grants may have expired since.
        result["rights_cleared_current"] = sum(
            1 for asset in self.store.list() if self._rights_current(asset, asset.permitted_uses))
        return result

    def search(self, query: str = "", *, domain: Optional[str] = None,
               modality: Optional[str] = None, age_group: Optional[str] = None,
               visual_type: Optional[str] = None, anatomy_region: Optional[str] = None,
               cross_cutting_domain: Optional[str] = None, quartile_system: Optional[str] = None,
               quartile: Optional[str] = None, rights_cleared: bool = False,
               permitted_use: Optional[str] = None, approved_only: bool = True,
               limit: int = 50, access_token: str) -> List[Dict[str, Any]]:
        self.authorize(access_token, {"vki_reader", "vki_auditor", "steward"})
        if limit < 1 or limit > 200:
            raise VisualValidationError("limit must be between 1 and 200")
        if permitted_use is not None and permitted_use not in RIGHTS_ACTIONS:
            raise VisualValidationError("unsupported permitted_use filter")
        terms = [t for t in query.lower().split() if len(t) > 1]
        results = []
        for asset in self.store.list():
            if domain and asset.primary_domain != domain:
                continue
            if modality and asset.modality != modality:
                continue
            if age_group and age_group not in asset.age_groups:
                continue
            if visual_type and asset.visual_type != visual_type:
                continue
            if anatomy_region and anatomy_region not in asset.anatomy_regions:
                continue
            if cross_cutting_domain and cross_cutting_domain not in asset.cross_cutting_domains:
                continue
            if quartile_system and asset.quartile_system != quartile_system:
                continue
            if quartile and asset.quartile != quartile:
                continue
            if rights_cleared and not (
                asset.status in {"RIGHTS_CLEARED", "APPROVED_REFERENCE"}
                and asset.rights_status in {"open_license", "permission_granted"}
                and self._rights_current(asset, asset.permitted_uses)
            ):
                continue
            if permitted_use and (permitted_use not in asset.permitted_uses
                                  or not self._rights_current(asset, [permitted_use])):
                continue
            if approved_only and asset.status != "APPROVED_REFERENCE":
                continue
            haystack = " ".join([
                asset.title, asset.original_caption, asset.sana_annotation, asset.article_title,
                asset.article_doi or "", asset.article_pmid or "", asset.journal_title,
                asset.figure_number, asset.panel_label or "", asset.primary_domain, asset.visual_type, asset.modality,
                " ".join(asset.anatomy), " ".join(asset.anatomy_regions),
                " ".join(asset.cross_cutting_domains), " ".join(asset.clinical_concepts),
                " ".join(asset.diagnostic_tasks), " ".join(asset.tags),
            ]).lower()
            if terms and not all(term in haystack for term in terms):
                continue
            results.append({
                "id": asset.id, "title": asset.title, "primary_domain": asset.primary_domain,
                "visual_type": asset.visual_type, "modality": asset.modality,
                "age_groups": asset.age_groups, "anatomy_regions": asset.anatomy_regions,
                "cross_cutting_domains": asset.cross_cutting_domains, "journal_title": asset.journal_title,
                "article_title": asset.article_title, "journal_issn": asset.journal_issn,
                "publication_year": asset.publication_year,
                "article_doi": asset.article_doi, "article_pmid": asset.article_pmid,
                "article_source_verification": asset.article_source_verification,
                "article_source_verifier": asset.article_source_verifier,
                "article_source_evidence_url": asset.article_source_evidence_url,
                "article_source_record_title": asset.article_source_record_title,
                "article_source_record_journal": asset.article_source_record_journal,
                "article_source_record_year": asset.article_source_record_year,
                "article_source_record_doi": asset.article_source_record_doi,
                "article_source_record_pmid": asset.article_source_record_pmid,
                "article_source_record_url": asset.article_source_record_url,
                "figure_source_url": asset.figure_source_url,
                "figure_caption_evidence_url": asset.figure_caption_evidence_url,
                "figure_caption_verified_by": asset.figure_caption_verified_by,
                "figure_caption_verified_at": asset.figure_caption_verified_at,
                "original_caption": asset.original_caption, "sana_annotation": asset.sana_annotation,
                "journal_verification": asset.journal_verification,
                "quartile_system": asset.quartile_system, "quartile": asset.quartile,
                "ranking_year": asset.ranking_year, "subject_category": asset.subject_category,
                "journal_rank": asset.journal_rank, "category_size": asset.category_size,
                "journal_verifier": asset.journal_verifier, "journal_verified_at": asset.journal_verified_at,
                "quartile_evidence_url": asset.quartile_evidence_url,
                "scientific_reviewer": asset.scientific_reviewer,
                "scientific_reviewed_at": asset.scientific_reviewed_at,
                "rights_status": asset.rights_status, "permitted_uses": asset.permitted_uses,
                "rights_current": self._rights_current(asset, asset.permitted_uses),
                "rights_evidence_url": asset.rights_evidence_url, "rights_scope": asset.rights_scope,
                "rights_restrictions": asset.rights_restrictions, "license_name": asset.license_name,
                "license_url": asset.license_url, "permission_reference": asset.permission_reference,
                "status": asset.status,
                "source_url": asset.source_url, "figure_number": asset.figure_number, "panel_label": asset.panel_label,
            })
        return results[:limit]
