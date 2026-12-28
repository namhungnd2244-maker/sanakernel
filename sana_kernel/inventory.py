"""What this installation holds: counts only, for the overview page.

Nothing here opens content. Drafts and figure records need a sign-in to be read; how many
there are does not. Files are opened read-only, and a file that is not there is not created.
"""
from __future__ import annotations

import contextlib
from pathlib import Path
import sqlite3
from typing import Any, Dict, Optional
from urllib.parse import quote

from . import __version__


def _count(path: Path, query: str) -> Optional[Dict[str, int]]:
    """Counts by name. Empty when the file does not exist yet, None when it cannot be read."""
    if not Path(path).is_file():
        return {}
    try:
        uri = "file:" + quote(str(Path(path).resolve())) + "?mode=ro"
        with contextlib.closing(sqlite3.connect(uri, uri=True, timeout=5)) as db:
            return {str(name): int(number) for name, number in db.execute(query)}
    except sqlite3.OperationalError as exc:
        # The knowledge registry and the figure registry share a file; either may not be set up yet.
        return {} if "no such table" in str(exc) else None
    except sqlite3.Error:
        return None


def take_inventory(store: str | Path, inbox: str | Path, shelf: Any = None, *, channels: Any = None, academy: Any = None) -> Dict[str, Any]:
    result: Dict[str, Any] = {
        "version": __version__,
        "knowledge": _count(Path(store), "SELECT status, COUNT(*) FROM knowledge_records GROUP BY status"),
        "figures": _count(Path(store), "SELECT status, COUNT(*) FROM visual_assets GROUP BY status"),
        "proposals": _count(Path(inbox), """SELECT COALESCE(d.decision, 'PROPOSED'), COUNT(*) FROM proposals p
            LEFT JOIN proposal_decisions d ON d.proposal_id = p.id GROUP BY 1"""),
        "remarks": _count(Path(inbox), "SELECT 'remarks', COUNT(*) FROM remarks WHERE withdrawn_at = ''"),
        "shelf": None,
        "channels": [channel.status() for channel in (channels or {}).values()],
        "lessons": None,
    }
    if academy is not None:
        records = academy.records()
        result["lessons"] = {"held": len(academy.shipped) + len(academy.own()), "passed": sum(record["passed"] for record in records.values())}
    if shelf is not None:
        result["shelf"] = {
            **shelf.status(),
            "searchable": (_count(shelf.database, "SELECT 'texts', COUNT(*) FROM texts") or {}).get("texts", 0),
            "notices": _count(shelf.database, "SELECT notice, COUNT(*) FROM pubmed WHERE notice <> '' GROUP BY notice"),
        }
    return result
