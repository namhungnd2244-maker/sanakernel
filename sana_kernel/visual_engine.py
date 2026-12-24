from __future__ import annotations

from typing import Any, Dict, List, Optional

from .visual_models import VisualAsset, VisualValidationError
from .visual_store import VisualSQLiteStore


class VisualKnowledgeEngine:
    """Traceable visual-asset catalog; not a diagnostic or journal-ranking authority."""

    def __init__(self, store: VisualSQLiteStore):
        self.store = store

    def validate(self, raw: Dict[str, Any]) -> VisualAsset:
        return VisualAsset.from_dict(raw)

    def ingest(self, raw: Dict[str, Any]) -> VisualAsset:
        asset = self.validate(raw)
        if asset.sha256:
            existing = self.store.find_hash(asset.sha256)
            if existing:
                raise VisualValidationError(f"duplicate content hash: already registered as {existing}")
        self.store.put(asset)
        return asset

    def get(self, asset_id: str) -> VisualAsset:
        asset = self.store.get(asset_id)
        if asset is None:
            raise VisualValidationError(f"visual asset not found: {asset_id}")
        return asset

    def search(self, query: str = "", *, domain: Optional[str] = None,
               modality: Optional[str] = None, age_group: Optional[str] = None,
               visual_type: Optional[str] = None, quartile_system: Optional[str] = None,
               quartile: Optional[str] = None, rights_cleared: bool = False,
               approved_only: bool = False, limit: int = 50) -> List[Dict[str, Any]]:
        if limit < 1 or limit > 200:
            raise VisualValidationError("limit must be between 1 and 200")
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
            if quartile_system and asset.quartile_system != quartile_system:
                continue
            if quartile and asset.quartile != quartile:
                continue
            if rights_cleared and asset.rights_status not in {"open_license", "permission_granted"}:
                continue
            if approved_only and asset.status != "APPROVED_REFERENCE":
                continue
            haystack = " ".join([
                asset.title, asset.original_caption, asset.sana_annotation, asset.article_title,
                asset.journal_title, asset.primary_domain, asset.visual_type, asset.modality,
                " ".join(asset.anatomy), " ".join(asset.clinical_concepts),
                " ".join(asset.diagnostic_tasks), " ".join(asset.tags),
            ]).lower()
            if terms and not all(term in haystack for term in terms):
                continue
            results.append({
                "id": asset.id, "title": asset.title, "primary_domain": asset.primary_domain,
                "visual_type": asset.visual_type, "modality": asset.modality,
                "age_groups": asset.age_groups, "journal_title": asset.journal_title,
                "publication_year": asset.publication_year,
                "journal_verification": asset.journal_verification,
                "quartile_system": asset.quartile_system, "quartile": asset.quartile,
                "rights_status": asset.rights_status, "status": asset.status,
                "source_url": asset.source_url, "figure_number": asset.figure_number,
            })
        return results[:limit]
