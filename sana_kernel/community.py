"""Community knowledge station: a reading library by topic, and an inbox for proposals.

The library is read directly from a PRKI-NETWORK registry, which stays the only copy.
It holds bibliographic facts and links; it is not approved knowledge.
Proposals from the community are unverified. Accepting one is a decision to work on it:
it never creates, changes or approves a knowledge record.
"""
from __future__ import annotations

import argparse
from contextlib import contextmanager
from datetime import datetime, timezone
import html
import json
import os
from pathlib import Path
import re
import sqlite3
import sys
from typing import Any, Dict, Iterable, List, Optional
from urllib.parse import quote, urlencode
import uuid

from .article_intake import EUTILS, IntakeError, _json, parse_doi
from .iam import MAX_REVIEW_LOGIN_AGE_SECONDS, IAMAuthenticationError, IAMSettings, OIDCAuthenticator
from .oidc_login import access_token_from_env_or_login
from .provenance import _http_get, _provider_params
from .shelf import DEFAULT_LIMIT_GB, DEFAULT_SHELF, Shelf
from .store import secure_database_file

DEFAULT_INBOX = ".sana-kernel/community.sqlite3"
_TOPICS = json.loads(Path(__file__).with_name("community_topics.json").read_text(encoding="utf-8"))
TOPIC_NAMES = {code: names[:2] for code, names in _TOPICS.items()}
TOPIC_QUERIES = {code: names[2] for code, names in _TOPICS.items()}


class CommunityError(ValueError):
    """The library cannot be read, or a proposal cannot be accepted."""


# -- Library -------------------------------------------------------------------------

EVIDENCE = {
    "EVT.GUIDELINE": "guideline", "EVT.SRMA": "synthesis", "EVT.RETRO": "study", "EVT.PROSP": "study",
    "EVT.DIAG": "study", "EVT.PREDICT": "study", "EVT.REVIEW": "review", "EVT.CASE": "case",
}
# For sources without an index label, from the study design the catalogue states.
DESIGN_WORDS = (
    ("guideline", ("khuyến cáo", "guideline")), ("synthesis", ("sr/ma", "systematic", "phân tích gộp")),
    ("study", ("hồi cứu", "tiến cứu", "chẩn đoán", "dự báo", "retrospective", "prospective", "diagnostic")),
    ("review", ("tổng quan", "review")), ("case", ("ca lâm sàng", "case")),
)
KIND_ORDER = ("guideline", "synthesis", "study", "review", "case", "other")
UNSPECIFIC = {"MOD.NONSPEC", "ORG.MULTI", "AGE.UNSPECIFIED"}


def _evidence(codes: List[str], design: str) -> str:
    for kind in ("guideline", "synthesis", "study", "case", "review"):
        if any(EVIDENCE.get(code) == kind for code in codes):
            return kind
    text = (design or "").casefold()
    return next((kind for kind, words in DESIGN_WORDS if any(word in text for word in words)), "other")


def check_library(value: Any) -> Dict[str, Any]:
    """A library file written by another copy of this program: the known fields only, each checked."""
    def need(condition):
        if not condition:
            raise CommunityError("this is not a SANA library file, or it is damaged")

    def text(item, limit=4000):
        need(isinstance(item, str) and len(item) <= limit)
        return item

    def pair(item):
        need(isinstance(item, list) and len(item) == 2)
        return [text(part, 400) for part in item]

    def code(item):
        need(isinstance(item, str) and re.fullmatch(r"[\w.-]{1,80}", item))
        return item

    need(isinstance(value, dict) and value.get("format") == "SANA-COMMUNITY-LIBRARY" and value.get("version") == 1)
    need(all(isinstance(value.get(name), dict) for name in ("branches", "labels")))
    need(all(isinstance(value.get(name), list) and value[name] for name in ("topics", "items")))
    need(type(value.get("excerpts", 0)) is int and re.fullmatch(r"\d{4}-\d\d-\d\d[\dT:+.Z-]{0,30}", text(value.get("read_at"))))
    branches = {code(name): pair(names) for name, names in value["branches"].items()}
    labels = {code(name): pair(names) for name, names in value["labels"].items()}
    topics, items = [], []
    for topic in value["topics"]:
        need(isinstance(topic, dict) and topic.get("branch") in branches and isinstance(topic.get("parts"), list))
        topics.append({"code": code(topic.get("code")), "branch": topic["branch"], "name": pair(topic.get("name")),
                       "parts": [text(part) for part in topic["parts"]]})
    for item in value["items"]:
        need(isinstance(item, dict) and item.get("kind") in KIND_ORDER and isinstance(item.get("at"), list) and item["at"])
        need(item.get("year") is None or type(item["year"]) is int and 1000 <= item["year"] <= 3000)
        for place in item["at"]:
            need(isinstance(place, list) and len(place) == 2 and all(type(number) is int for number in place)
                 and 0 <= place[0] < len(topics) and 0 <= place[1] < len(topics[place[0]]["parts"]))
        for name, pattern in (("doi", r"(?:10\.\d{4,9}/\S+)?"), ("pmid", r"\d{0,9}"), ("pmc", r"(?:PMC\d+)?")):
            need(re.fullmatch(pattern, text(item.get(name), 300)))
        need(all(isinstance(item.get(name), list) and all(isinstance(label, str) and label in labels for label in item[name])
                 for name in ("mod", "age", "org")))
        items.append({**{name: text(item.get(name), 20_000) for name in ("title", "vi", "by", "in", "doi", "pmid", "pmc")},
                      **{name: item[name] for name in ("year", "kind", "at", "mod", "age", "org")}})
    return {"format": "SANA-COMMUNITY-LIBRARY", "version": 1, "read_at": value["read_at"], "excerpts": value.get("excerpts", 0),
            "branches": branches, "topics": topics, "items": items, "labels": labels}


def write_library(library: Dict[str, Any], destination: Path) -> None:
    """Keep a library as one file, which another computer can open."""
    destination.parent.mkdir(parents=True, exist_ok=True)
    part = destination.with_name(destination.name + ".part")
    part.write_text(json.dumps(library, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    os.chmod(part, 0o600)
    os.replace(part, destination)


def load_library(registry: str | Path) -> Dict[str, Any]:
    """Read a library file, or the shareable part of a PRKI-NETWORK registry, without changing it.

    Only bibliographic facts whose storage is allowed are read, and links only where linking
    is allowed. Abstracts, excerpts, key findings, journal rankings, core-item stars and
    suggested labels stay behind: the registry's rights policy keeps them internal.
    """
    path = Path(registry).expanduser()
    if not path.is_file():
        raise CommunityError(f"no PRKI registry at {path}")
    with path.open("rb") as handle:
        if handle.read(1) == b"{":
            try:
                return check_library(json.loads(path.read_text(encoding="utf-8")))
            except ValueError as exc:
                raise exc if isinstance(exc, CommunityError) else CommunityError("this library file is damaged") from exc
    try:
        db = sqlite3.connect("file:" + quote(str(path.resolve())) + "?mode=ro", uri=True)
    except sqlite3.Error as exc:
        raise CommunityError(f"cannot open the PRKI registry: {exc}") from exc
    db.row_factory = sqlite3.Row
    try:
        return _read_library(db)
    except sqlite3.Error as exc:
        raise CommunityError(f"this is not a PRKI registry this version can read: {exc}") from exc
    finally:
        db.close()


def _read_library(db: sqlite3.Connection) -> Dict[str, Any]:
    allowed: Dict[str, set] = {"STORE_METADATA": set(), "LINK_OUT": set()}
    today = datetime.now(timezone.utc).date().isoformat()
    for row in db.execute("""SELECT source_id, purpose FROM source_rights
            WHERE purpose IN ('STORE_METADATA', 'LINK_OUT') AND asset_type = 'ALL' AND decision = 'ALLOWED'
            AND (expires_at IS NULL OR substr(expires_at, 1, 10) >= ?)""", (today,)):
        allowed[row["purpose"]].add(row["source_id"])

    concepts = {row["id"]: row for row in db.execute(
        "SELECT id, code, axis, label_vi, label_en, parent_id FROM concepts")}
    labels: Dict[str, List[str]] = {}
    domain_of: Dict[str, str] = {}
    for row in db.execute("SELECT source_id, concept_id, method, evidence_ref FROM source_concepts "
                          "WHERE method <> 'INDEX_SUGGESTED' AND status NOT IN ('REJECTED', 'RETIRED')"):
        concept = concepts[row["concept_id"]]
        labels.setdefault(row["source_id"], []).append(concept["code"])
        if concept["axis"] == "DOMAIN" and row["method"] == "CATALOGUE_SCOPE":
            slug = re.match(r"danh mục (\S+)", row["evidence_ref"] or "")
            if slug:
                domain_of[slug.group(1)] = row["concept_id"]

    clean = lambda text: re.sub(r"^[A-Z]\d*(?:[–+-][A-Z]?\d+)*\.?\s+", "", text or "").strip()
    topics: Dict[str, Dict[str, Any]] = {}
    branches: Dict[str, List[str]] = {}
    places: Dict[str, List[List[int]]] = {}
    order: List[str] = []
    for row in db.execute("""SELECT e.source_id, e.topic_group, e.topic_label, c.slug FROM catalogue_entries e
            JOIN catalogues c ON c.id = e.catalogue_id ORDER BY c.slug, e.topic_group, e.code"""):
        if row["source_id"] not in allowed["STORE_METADATA"]:
            continue
        concept = concepts.get(domain_of.get(row["slug"], ""))
        code = concept["code"] if concept else "VN" if row["slug"].startswith("y_van_viet_nam") else row["slug"]
        if code not in topics:
            fallback = clean(concept["label_vi"]) if concept else row["slug"].replace("_", " ")
            parent = concepts.get(concept["parent_id"]) if concept else None
            branch = parent["code"] if parent else "VN" if code == "VN" else "OTHER"
            branches.setdefault(branch, [clean(parent["label_en"]), clean(parent["label_vi"])] if parent
                                else TOPIC_NAMES["VN"] if code == "VN" else ["Other", "Khác"])
            topics[code] = {"code": code, "branch": branch, "name": TOPIC_NAMES.get(code, [fallback, fallback]),
                            "parts": []}
            order.append(code)
        parts = topics[code]["parts"]
        part = row["topic_label"] or row["topic_group"] or ""
        if code == "VN":
            part = re.sub(r"^Y văn Việt Nam\s*[–-]\s*", "", part)
        if part not in parts:
            parts.append(part)
        place = [order.index(code), parts.index(part)]
        if place not in places.setdefault(row["source_id"], []):
            places[row["source_id"]].append(place)

    items = []
    for row in db.execute("""SELECT id, title, title_vi, authors, year, journal, doi, pmid, pmcid, study_design FROM sources
            WHERE status NOT IN ('REJECTED', 'RETIRED', 'RETRACTED')"""):
        if row["id"] not in places:
            continue
        codes = labels.get(row["id"], [])
        link = row["id"] in allowed["LINK_OUT"]
        shown = lambda prefix: sorted({c for c in codes if c.startswith(prefix)} - UNSPECIFIC)
        items.append({
            "title": re.sub(r"\s+", " ", row["title"] or "").strip(), "vi": row["title_vi"] or "",
            "by": row["authors"] or "", "year": row["year"], "in": row["journal"] or "",
            "doi": (row["doi"] or "") if link else "", "pmid": (row["pmid"] or "") if link else "",
            "pmc": (row["pmcid"] or "") if link else "",
            "kind": _evidence(codes, row["study_design"]), "at": places[row["id"]],
            "mod": shown("MOD."), "age": shown("AGE."), "org": shown("ORG."),
        })
    if not items:
        raise CommunityError("the PRKI registry has no sources that may be shown")
    rank = {kind: i for i, kind in enumerate(KIND_ORDER)}
    items.sort(key=lambda item: (rank[item["kind"]], -(item["year"] or 0), item["title"]))
    return {
        "format": "SANA-COMMUNITY-LIBRARY", "version": 1,
        "read_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        # How far the owner's rights review has come: sources whose text may be quoted.
        "excerpts": db.execute("""SELECT COUNT(DISTINCT source_id) FROM source_rights
            WHERE purpose = 'EXCERPT' AND decision IN ('ALLOWED', 'CONDITIONAL')""").fetchone()[0],
        "branches": branches, "topics": [topics[code] for code in order], "items": items,
        "labels": {row["code"]: [row["label_en"] or row["label_vi"], row["label_vi"]]
                   for row in concepts.values() if row["axis"] in {"MODALITY", "AGE", "ORGAN"}},
    }


# -- What the library may be missing --------------------------------------------------

CHILDREN = ("(child[MeSH] OR infant[MeSH] OR adolescent[MeSH] OR pediatric*[tiab] OR paediatric*[tiab] "
            "OR children[tiab] OR neonat*[tiab] OR fetal[tiab])")
IMAGING = ('("diagnostic imaging"[MeSH] OR imaging[ti] OR radiolog*[tiab] OR radiograph*[tiab] OR ultraso*[tiab] '
           'OR MRI[tiab] OR "magnetic resonance"[tiab] OR "computed tomography"[tiab])')
STRONG = ('("practice guideline"[pt] OR guideline[pt] OR "consensus development conference"[pt] OR "systematic review"[pt] '
          'OR "meta-analysis"[pt] OR guideline*[ti] OR consensus[ti])')


def find_new(topic: str, known: Iterable[str], *, fetch=None, years: int = 3, limit: int = 25) -> List[Dict[str, Any]]:
    """Recent guidelines and systematic reviews in PubMed that the library does not hold.

    These are search hits for a person to look at, not recommendations.
    """
    if topic not in TOPIC_QUERIES:
        raise CommunityError("there is no PubMed search for this topic")
    fetch = fetch or _http_get
    term = f"({TOPIC_QUERIES[topic]}) AND {CHILDREN} AND {IMAGING}" + ("" if topic == "VN" else f" AND {STRONG}")
    query = _provider_params("PUBMED", {"db": "pubmed", "term": term, "retmode": "json", "retmax": "200",
                                        "sort": "pub_date", "datetype": "edat", "reldate": str(365 * years)})
    found = (_json(fetch(EUTILS + "esearch.fcgi?" + urlencode(query))[0], "PubMed").get("esearchresult") or {}).get("idlist") or []
    known = set(known)
    wanted = [str(pmid) for pmid in found if str(pmid) not in known][:limit]
    if not wanted:
        return []
    query = _provider_params("PUBMED", {"db": "pubmed", "id": ",".join(wanted), "retmode": "json"})
    records = _json(fetch(EUTILS + "esummary.fcgi?" + urlencode(query))[0], "PubMed").get("result") or {}
    articles = []
    for pmid in wanted:
        record = records.get(pmid)
        if not isinstance(record, dict) or "Retracted Publication" in (record.get("pubtype") or []):
            continue
        types, title = " ".join(record.get("pubtype") or []).lower(), html.unescape(record.get("title") or "").rstrip(".")
        year = re.match(r"(?:19|20)\d{2}", record.get("pubdate") or "")
        articles.append({
            "pmid": pmid, "title": title, "in": record.get("source") or "", "year": int(year.group(0)) if year else None,
            "doi": next((i.get("value", "").lower() for i in record.get("articleids") or [] if i.get("idtype") == "doi"), ""),
            "kind": "guideline" if "guideline" in types or "consensus" in types or re.search(r"guideline|consensus", title, re.I)
                    else "synthesis" if "systematic review" in types or "meta-analysis" in types else "other"})
    return articles


# -- Proposals -----------------------------------------------------------------------

KINDS = ("source", "correction", "term", "question")
DECISIONS = ("ACCEPTED", "DECLINED")
LIMITS = {"subject": 300, "detail": 2000, "name": 80}
# A net for common slips, not proof that a text is anonymous. Links and DOIs are ignored.
PERSONAL = (
    ("an email address", r"[\w.+-]+@[\w-]+\.\w+"),
    ("a phone number", r"(?<!\d)(?:\+?84|0)(?:[ .-]?\d){9}(?!\d)"),
    ("an identity number", r"(?<!\d)\d{12}(?!\d)"),
    ("a full date", r"(?<!\d)(?:0?[1-9]|[12]\d|3[01])[/.-](?:0?[1-9]|1[0-2])[/.-](?:19|20)\d{2}(?!\d)"),
    ("patient details", r"\b(?:họ\s*(?:và|&)?\s*tên|ngày sinh|(?:mã|số)\s*(?:bn|bệnh nhân|người bệnh|hồ sơ|bệnh án)|"
                        r"patient\s*(?:name|id)|medical record number|date of birth|mrn|dob)\b"),
)


def personal_details(text: str) -> Optional[str]:
    text = re.sub(r"https?://\S+|\b10\.\d{4,9}/\S+", " ", text)
    return next((name for name, pattern in PERSONAL if re.search(pattern, text, flags=re.IGNORECASE)), None)


def clean_proposal(raw: Any) -> Dict[str, str]:
    if not isinstance(raw, dict) or set(raw) - {"kind", "topic", "subject", "detail", "name"}:
        raise CommunityError("the proposal has unexpected fields")
    value = {}
    for field in ("kind", "topic", "subject", "detail", "name"):
        text = raw.get(field, "")
        if not isinstance(text, str):
            raise CommunityError(f"{field} must be text")
        value[field] = re.sub(r"[^\S\n]+", " ", re.sub(r"[\x00-\x09\x0b-\x1f\x7f]", " ", text)).strip()
        if len(value[field]) > LIMITS.get(field, 80):
            raise CommunityError(f"{field} is too long")
    if value["kind"] not in KINDS:
        raise CommunityError("choose what kind of proposal this is")
    if value["topic"] and not re.fullmatch(r"[\w.]+", value["topic"]):
        raise CommunityError("unknown topic")
    if len(value["subject"]) < 3 or len(value["detail"]) < 3:
        raise CommunityError("both the subject and the explanation are needed")
    if value["kind"] == "source":
        try:
            value["subject"] = parse_doi(value["subject"])
        except IntakeError as exc:
            raise CommunityError(str(exc)) from exc
    for field in ("subject", "detail", "name"):
        found = personal_details(value[field])
        if found:
            raise CommunityError(f"the text seems to contain {found}; remove it and send again")
    return value


class CommunityInbox:
    """Proposals and decisions, append-only, in a file apart from the knowledge registry."""

    def __init__(self, path: str | Path = DEFAULT_INBOX):
        self.path = Path(path).expanduser()
        secure_database_file(self.path)
        with self._connect() as db:
            db.execute("PRAGMA journal_mode = WAL")
            db.execute("""CREATE TABLE IF NOT EXISTS proposals (
                id TEXT PRIMARY KEY, kind TEXT NOT NULL, topic TEXT NOT NULL, subject TEXT NOT NULL,
                detail TEXT NOT NULL, name TEXT NOT NULL, received_at TEXT NOT NULL)""")
            db.execute(f"""CREATE TABLE IF NOT EXISTS proposal_decisions (
                proposal_id TEXT PRIMARY KEY REFERENCES proposals(id),
                decision TEXT NOT NULL CHECK(decision IN {DECISIONS}), reason TEXT NOT NULL,
                actor_issuer TEXT NOT NULL, actor_subject TEXT NOT NULL, actor_role TEXT NOT NULL,
                decided_at TEXT NOT NULL)""")
            for table, key in (("proposals", "id"), ("proposal_decisions", "proposal_id")):
                for action in ("UPDATE", "DELETE"):
                    db.execute(f"""CREATE TRIGGER IF NOT EXISTS {table}_no_{action.lower()} BEFORE {action} ON {table}
                        BEGIN SELECT RAISE(ABORT, 'community entries are immutable'); END""")
                # INSERT OR REPLACE would delete the old row without firing the DELETE trigger.
                db.execute(f"""CREATE TRIGGER IF NOT EXISTS {table}_no_replace BEFORE INSERT ON {table}
                    WHEN EXISTS (SELECT 1 FROM {table} WHERE {key} = NEW.{key})
                    BEGIN SELECT RAISE(ABORT, 'community entries are immutable'); END""")  # nosec B608 - fixed names

    @contextmanager
    def _connect(self):
        db = sqlite3.connect(str(self.path), timeout=10)
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA foreign_keys = ON")
        try:
            with db:
                yield db
        finally:
            db.close()

    def propose(self, raw: Any) -> Dict[str, Any]:
        value = clean_proposal(raw)
        value.update(id=uuid.uuid4().hex[:12], received_at=_now())
        with self._connect() as db:
            db.execute("""INSERT INTO proposals(id, kind, topic, subject, detail, name, received_at)
                VALUES(:id, :kind, :topic, :subject, :detail, :name, :received_at)""", value)
        return {**value, "status": "PROPOSED", "reason": "", "decided_at": ""}

    def list(self, limit: int = 200) -> List[Dict[str, Any]]:
        """Newest first. Who decided stays in the file; the public list shows what and why."""
        with self._connect() as db:
            return [dict(row) for row in db.execute("""SELECT p.*, COALESCE(d.decision, 'PROPOSED') AS status,
                COALESCE(d.reason, '') AS reason, COALESCE(d.decided_at, '') AS decided_at
                FROM proposals p LEFT JOIN proposal_decisions d ON d.proposal_id = p.id
                ORDER BY p.received_at DESC, p.rowid DESC LIMIT ?""", (limit,))]

    def decide(self, proposal_id: str, decision: str, *, reason: str, access_token: str, authenticator: Any) -> None:
        try:
            principal = authenticator.verify_access_token(access_token)
        except Exception as exc:
            raise CommunityError("IAM authentication failed; nothing was decided") from exc
        if "steward" not in principal.roles:
            raise CommunityError("deciding on a proposal requires IAM role steward")
        problem = principal.human_presence_problem()
        if problem:
            raise CommunityError(problem)
        if decision not in DECISIONS:
            raise CommunityError("the decision must be ACCEPTED or DECLINED")
        reason = (reason or "").strip()
        if not reason:
            raise CommunityError("a reason is required; the community sees it")
        with self._connect() as db:
            if not db.execute("SELECT 1 FROM proposals WHERE id = ?", (proposal_id,)).fetchone():
                raise CommunityError("no such proposal")
            if db.execute("SELECT 1 FROM proposal_decisions WHERE proposal_id = ?", (proposal_id,)).fetchone():
                raise CommunityError("this proposal was already decided")
            db.execute("INSERT INTO proposal_decisions VALUES(?, ?, ?, ?, ?, 'steward', ?)",
                       (proposal_id, decision, reason, principal.issuer, principal.subject, _now()))


def _now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


# -- Command line --------------------------------------------------------------------

def main(argv: Optional[list] = None) -> int:
    parser = argparse.ArgumentParser(
        prog="sana-community", description="Community knowledge station: proposals and the reading library")
    parser.add_argument("--inbox", default=DEFAULT_INBOX)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("list", help="show proposals and their status")
    decide = commands.add_parser("decide", help="accept a proposal for further work, or decline it (steward login)")
    decide.add_argument("proposal_id")
    decide.add_argument("decision", choices=DECISIONS)
    decide.add_argument("--reason", required=True, help="shown to the community")
    export = commands.add_parser("export-library", help="write the reading library as a file: .json for another computer, .js for an offline page")
    export.add_argument("registry", help="PRKI-NETWORK SQLite registry; it is only read")
    export.add_argument("destination", type=Path)
    export.add_argument("--shelf", type=Path, help="PDF shelf whose open-access links are added")
    pdfs = commands.add_parser("pdfs", help="keep the open-access PDFs of a registry on this computer")
    pdfs.add_argument("registry", help="PRKI-NETWORK SQLite registry; it is only read")
    pdfs.add_argument("--shelf", type=Path, default=Path(DEFAULT_SHELF))
    pdfs.add_argument("--limit-gb", type=float, default=DEFAULT_LIMIT_GB)
    args = parser.parse_args(argv)
    try:
        if args.command == "export-library":
            library = load_library(args.registry)
            if args.shelf:
                shelf = Shelf(args.shelf)
                library["shelf"] = {"status": shelf.status(), "articles": shelf.entries(), "notices": shelf.notices()}
            if args.destination.suffix == ".json":
                library.pop("shelf", None)
                write_library(library, args.destination)
            else:
                args.destination.write_text(
                    "window.SANA_LIBRARY = " + json.dumps(library, ensure_ascii=False, separators=(",", ":")) + ";\n",
                    encoding="utf-8")
            print(f"{len(library['items'])} sources in {len(library['topics'])} topics written to {args.destination}")
        elif args.command == "pdfs":
            result = Shelf(args.shelf, limit_bytes=int(args.limit_gb * 1e9)).sync(load_library(args.registry)["items"])
            print(json.dumps(result, indent=2))
        elif args.command == "list":
            found = CommunityInbox(args.inbox).list() if os.path.exists(args.inbox) else []
            print(json.dumps(found, ensure_ascii=False, indent=2))
        else:
            if not os.path.exists(args.inbox):
                raise CommunityError(f"no community inbox at {args.inbox}")
            settings = IAMSettings.from_env()
            authenticator = OIDCAuthenticator(settings)
            token = access_token_from_env_or_login(settings, authenticator, max_age=MAX_REVIEW_LOGIN_AGE_SECONDS)
            CommunityInbox(args.inbox).decide(args.proposal_id, args.decision, reason=args.reason,
                                              access_token=token, authenticator=authenticator)
            print(f"{args.proposal_id}: {args.decision}")
        return 0
    except (CommunityError, IAMAuthenticationError, OSError, sqlite3.Error) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
