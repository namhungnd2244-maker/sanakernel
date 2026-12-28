"""The reference channels: synthetic pages in the form of the real sites, no network."""
import json
import os
from pathlib import Path
import re
import tempfile
import unittest
import unittest.mock
import urllib.parse

from sana_kernel import epos, europe_pmc
from sana_kernel.channels import IMAGE, Assistant, Channel, ChannelError, Epos, Interventional, PediatricRadiology, RadioGraphics, all_channels
from sana_kernel.discussion import Discussion, clean_subject, subject_id
from sana_kernel.community import CommunityError
from sana_kernel.provenance import ProvenanceError
from sana_kernel.shelf import Shelf, _spellings
from test_article_intake import DOI, Providers

EPOS = epos.SITE
EUROPE_HOST = urllib.parse.urlsplit(europe_pmc.SEARCH).hostname


def card(key, title, *, award="", number="C-1"):
    return f"""<div class="pc"><a href="{EPOS}/poster/esr/{key}" title="Click to view poster">
        <img class="coverpicture" src="{EPOS}/posterimage/esr/{key.split('/')[0]}/77/media/5?maxheight=150&amp;maxwidth=150">
        <div class="postertext">{f'<img src="{EPOS}/images/awards/award_{award}.png">' if award else ''}
        <b>ECR / {number}</b> {title}<br/><i><u>A.  Tester</u><sup>1</sup> , B. Other; <sup>1</sup>City/VN</i></div></a></div>"""


COVER = f"""<div class="posterinfo table"><div class="cell"><b>Type:</b></div> <div class="cell">Educational Exhibit</div>
<div class="cell"><b>Keywords:</b></div><div class="cell">Paediatric, Ultrasound</div><div class="cell"><b>Authors:</b></div><div class="cell">A.  Tester, B.  Other</div>
<div class="cell"><b>DOI:</b></div><div class="cell">10.26044/ecr2024/C-1</div></div>
<a href="{EPOS}/poster/esr/ecr2024/C-1/coverpage">Coverpage</a><a href="{EPOS}/poster/esr/ecr2024/C-1/findings"> Findings &amp; details </a>
<a href="{EPOS}/poster/esr/ecr2024/C-1/references">References</a>
<img border="0" src="{EPOS}/posterimage/esr/ecr2024/77/media/5?maxheight=150&amp;maxwidth=150" title="Fig 1: Ultrasound of the
bowel in a 2-year-old: target sign">
<img border="0" src="{EPOS}/posterimage/esr/ecr2024/77/media/6?maxheight=150&amp;maxwidth=150" title="Fig 2: Clinical photograph of the face">"""
FINDINGS = f"""<div class="sectioncontent"><h1>Findings</h1><div class="sectionteaser"><p>First words.<script>steal()</script></p>
<div class="image-inline-tile"><img src="{EPOS}/posterimage/esr/ecr2024/77/media/5?maxwidth=300" onerror="x()"><div class="image-inline-tile-desc">Fig 1: repeated caption</div></div>
<ul><li>One</li><li>Two &lt;b&gt;</li></ul></div></div><div class="menu"><p>Not the poster</p></div>"""


class Site:
    """EPOS, Radiology Assistant and PubMed as far as the channels ask them."""

    def __init__(self):
        self.asked, self.broken, self.found = [], set(), 2

    def __call__(self, url, **_):
        self.asked.append(url)
        parts, query = urllib.parse.urlsplit(url), urllib.parse.parse_qs(urllib.parse.urlsplit(url).query)
        if parts.hostname == "www.ebi.ac.uk" and "europepmc" not in self.broken:
            return json.dumps(self.europe(query)).encode(), url, ""
        if any(mark in urllib.parse.unquote_plus(url) for mark in self.broken):
            raise ProvenanceError("provider HTTP failure: status=500")
        if parts.path.endswith("/browse"):
            year = query.get("year[]", [""])[0]
            if year == "2024":
                body = "<b>51</b> posters found" + (card("ecr2024/C-1", "Bowel &amp; ultrasound", award="MCL") + card("ecr2024/C-2", "Second") if query["page"] == ["1"] else card("ecr2024/C-3", "Third"))
            elif query.get("q"):
                body = "<b>3</b> posters found" + card("ecr2024/C-1", "Bowel &amp; ultrasound") + card("ecr2013/C-9", "Too old") + card("seram2024/C-9", "Other society")
            else:
                body = "<b>0</b> posters found"
        elif parts.path.endswith("/C-1"):
            body = COVER
        elif "/ecr" in parts.path:
            body = FINDINGS if "Findings" in parts.path else '<div class="sectionteaser"><p>1. Tester A. A reference of the poster.</p></div>' if "References" in parts.path else "<p>nothing</p>"
        elif parts.path == "/pediatrics":
            body = '<a class="m" href="/pediatrics/abdomen/testis"> Acute <b>testis</b> </a><a href="/chest/x/y">Adult</a>'
        elif parts.path == "/pediatrics/abdomen/testis":
            body = """<nav><h3>Menu entry</h3><h2 id="menu">Menu</h2></nav><h1>Acute testis</h1><h3 class="x">Gael Tester</h3><time datetime="2007-5-1 0"></time>
                <h2 id="torsion">Torsion</h2><img src="/assets/t/one.jpg" alt="Ultrasound of a twisted cord"><p>Text that is not taken.</p>
                <img src="/img/containers/main/./two.jpg/a.jpg" srcset="/img/containers/main/./two.jpg/a.jpg 640w,/assets/two.jpg 900w"><img src="/assets/../secret.jpg"><img src="https://elsewhere.org/x.jpg">"""
        elif parts.path.endswith("esearch.fcgi"):
            body = json.dumps({"esearchresult": {"idlist": ["99", "100", "101"]}})
        elif parts.path.endswith("esummary.fcgi"):
            body = json.dumps({"result": {
                "99": {"title": "Embolisation in <i>children</i>.", "source": "CVIR Endovasc", "pubdate": "2024 Mar", "sortpubdate": "2024/03/01 00:00", "authors": [{"name": f"T{i}"} for i in range(4)],
                       "articleids": [{"idtype": "doi", "value": DOI}, {"idtype": "pmc", "value": "PMC1"}]},
                "100": {"title": "Closed article", "source": "Radiographics", "pubdate": "2026", "authors": [], "articleids": []},
                "101": {"title": "Correction: something", "source": "J", "pubdate": "2026", "pubtype": ["Published Erratum"], "articleids": []}}})
        else:
            return PROVIDERS(url)
        return body.encode(), url, ""


    def europe(self, query):
        article = {"pmid": "99", "doi": DOI, "pmcid": "PMC1", "title": "Embolisation in <i>children</i>.", "journalTitle": "CVIR Endovasc", "pubYear": "2024",
                   "firstPublicationDate": "2024-03-01", "authorString": "T0 A, T1 B, T2 C, T3 D.", "pubType": "review; journal article"}
        if query["resultType"] == ["core"]:
            return {"resultList": {"result": [{**article, "abstractText": "<h4>Background</h4>Children &amp; <i>infants</i>.<h4>Results</h4><p>RI fell (p < 0.05).</p><p>PSV > 180 cm/s, &lt;2 mm, T1<T2 and T2>T1.</p>",
                                               "authorList": {"author": [{"firstName": "Ann", "lastName": "Tester"}, {"collectiveName": "A Group"}]},
                                               "journalInfo": {"journal": {"title": "CVIR endovascular"}}, "pubTypeList": {"pubType": ["Retracted Publication"]},
                                               "meshHeadingList": {"meshHeading": [{"descriptorName": "Child"}]}}]}}
        if query["cursorMark"] == ["*"]:
            return {"hitCount": self.found, "nextCursorMark": "second", "resultList": {"result": [article, {**article, "pmid": "101", "doi": "10.1/x", "pubType": "published erratum"}]}}
        if self.found > 3:
            return {"errCode": 500}
        return {"hitCount": 3, "nextCursorMark": "second", "resultList": {"result": [{"pmid": "100", "title": "Closed article", "authorString": "", "pubYear": "2026", "pubType": "x"}]}}


PROVIDERS = Providers()


class ChannelCase(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        contact = unittest.mock.patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "tests@example.org"})
        contact.start()
        self.addCleanup(contact.stop)
        self.site = Site()

    def channel(self, source):
        return Channel(self.tmp.name, source, fetch=self.site, pause=0)


class EposTests(ChannelCase):
    def test_only_the_years_and_society_under_the_open_licence_are_kept(self):
        total, posters = epos.read_listing(self.site(f"{EPOS}/poster/esr/browse?q=x&page=1")[0].decode())
        self.assertEqual((total, [poster["key"] for poster in posters]), (3, ["ecr2024/C-1"]))
        self.assertEqual(posters[0]["title"], "Bowel & ultrasound")
        self.assertEqual(posters[0]["authors"], "A. Tester, B. Other")
        for key in ("ecr2013/C-1", "seram2020/C-1", "ecr2024/../x", ""):
            self.assertFalse(epos.allowed(key), key)

    def test_the_list_is_read_once_and_then_the_figures(self):
        channel = self.channel(Epos())
        status = channel.sync()
        self.assertEqual((status["entries"], status["figures"], status["activity"]), (3, 2, ""))
        first = channel.entries()[0]
        self.assertEqual((first["key"], first["award"], first["kind"], first["figures"]), ("ecr2024/C-1", "MCL", "Educational Exhibit", 2))
        self.assertEqual(first["keywords"], ["Paediatric", "Ultrasound"])
        self.site.asked.clear()
        channel.detail("ecr2024/C-1")
        self.assertEqual(self.site.asked, [])
        # Past congresses are not asked for again.
        channel.sync()
        self.assertFalse([url for url in self.site.asked if "2019" in url])

    def test_one_broken_page_does_not_lose_the_year(self):
        self.site.broken = {"year[]=2024&page=1"}
        channel = self.channel(Epos())
        status = channel.sync()
        self.assertEqual([entry["key"] for entry in channel.entries()], ["ecr2024/C-3"])
        self.assertIn("2024", status["problem"])
        self.assertEqual(channel.read_before("2024"), "")
        self.assertNotEqual(channel.read_before("2020"), "")

    def test_a_poster_reads_like_an_article_without_the_markup_of_the_page(self):
        channel = self.channel(Epos())
        channel.sync()
        poster = channel.document("ecr2024/C-1")
        self.assertEqual([section["title"] for section in poster["sections"]], ["Findings & details"])
        self.assertEqual(poster["sections"][0]["blocks"], [{"text": "First words."}, {"figure": 0}, {"text": "One"}, {"text": "Two <b>"}])
        self.assertEqual(poster["figures"][0]["caption"], "Ultrasound of the bowel in a 2-year-old: target sign")
        self.assertEqual(poster["references"][0]["text"], "Tester A. A reference of the poster.")
        self.assertIn("non-commercial", poster["licence"]["name"])
        self.site.asked.clear()
        self.assertEqual(channel.document("ecr2024/C-1"), poster)
        self.assertEqual(self.site.asked, [])
        with self.assertRaises(ChannelError):
            channel.document("ecr2024/C-404")

    def test_the_search_of_the_site_adds_what_it_finds(self):
        channel = self.channel(Epos())
        self.assertEqual(channel.search("bowel wall"), ["ecr2024/C-1"])
        self.assertEqual(channel.search("ab"), [])
        self.assertEqual([entry["key"] for entry in channel.entries()], ["ecr2024/C-1"])

    def test_figures_are_searched_like_those_of_the_library(self):
        channel = self.channel(Epos())
        channel.sync()
        found = channel.figures(Shelf._phrase("target"), [_spellings("target")], {})
        self.assertEqual([figure["label"] for figure in found["figures"]], ["Fig 1"])
        self.assertEqual(found["figures"][0]["article"]["in"], "ECR 2024 / C-1")
        # A photograph may show a child, so it waits until somebody asks.
        everything = channel.figures("", [], {})
        self.assertEqual((everything["total"], everything["held_back"]), (1, 1))

    def test_a_large_channel_fills_over_several_starts(self):
        channel = self.channel(Epos())
        with unittest.mock.patch("sana_kernel.channels.PAGES_A_START", 1):
            self.assertEqual(channel.sync()["waiting"], 2)


class AssistantTests(ChannelCase):
    def test_images_are_taken_and_the_text_is_only_linked(self):
        channel = self.channel(Assistant())
        self.assertEqual(channel.sync()["entries"], 1)
        lesson = channel.document("pediatrics/abdomen/testis")
        self.assertEqual((lesson["title"], lesson["authors"], lesson["year"], lesson["note"]), ("Acute testis", ["Gael Tester"], 2007, "images_only"))
        self.assertEqual([figure["image_url"] for figure in lesson["figures"]], [Assistant.site + "/assets/t/one.jpg", Assistant.site + "/assets/two.jpg"])
        self.assertEqual([figure["caption"] for figure in lesson["figures"]], ["Ultrasound of a twisted cord", "Torsion"])
        self.assertTrue(lesson["sections"][0]["link"].endswith("/pediatrics/abdomen/testis#torsion"))
        self.assertNotIn("Text that is not taken", json.dumps(lesson))


class JournalTests(ChannelCase):
    def test_a_journal_lists_everything_and_opens_only_what_is_licensed(self):
        channel = self.channel(Interventional())
        status = channel.sync()
        self.assertEqual((status["entries"], status["waiting"], status["figures"]), (2, 0, 2))
        # NCBI blocks computers that ask too much: two questions for the whole list, none for each article.
        self.assertEqual(len([url for url in self.site.asked if "eutils" in url]), 2)
        entries = {entry["key"]: entry for entry in channel.entries()}
        self.assertEqual(entries[DOI]["title"], "Embolisation in children")
        self.assertEqual((entries[DOI]["in"], entries[DOI]["authors"], entries[DOI]["kind"]), ("CVIR Endovasc", "T0, T1, T2, et al.", "open"))
        document = channel.document(DOI)
        self.assertEqual((document["licence"]["name"], document["note"], len(document["figures"])), ("CC BY 4.0", "", 3))
        self.assertEqual(channel.figures("", [], {})["figures"][0]["licence"][0], "CC BY 4.0")

    def test_a_closed_article_gives_its_abstract_and_no_figure(self):
        PROVIDERS.licence_url, before = "", PROVIDERS.licence_url
        PROVIDERS.licence_code, code = "", PROVIDERS.licence_code
        self.addCleanup(lambda: (setattr(PROVIDERS, "licence_url", before), setattr(PROVIDERS, "licence_code", code)))
        channel = self.channel(RadioGraphics())
        self.assertEqual(channel.sync()["figures"], 0)
        document = channel.document(DOI)
        self.assertEqual((document["note"], document["sections"], document["figures"]), ("abstract_only", [], []))
        self.assertEqual(document["abstract"][0]["text"], "We studied children & infants.")
        # Abstracts belong to the publisher and are not stored.
        with channel._connect() as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM entries WHERE body <> ''").fetchone()[0], 0)

    def test_a_source_that_refuses_is_named_and_asked_again(self):
        self.site.broken = {"esearch", "europepmc"}
        channel = self.channel(RadioGraphics())
        self.assertIn("status=500", channel.sync()["problem"])
        self.assertIn("status=500", channel.status()["problem"])
        self.site.broken = set()
        again = channel.sync()
        self.assertEqual((again["entries"], again["problem"]), (2, ""))

    def test_europe_pmc_gives_the_list_when_pubmed_refuses(self):
        usual = self.channel(Interventional())
        usual.sync()
        expected = usual.entries()
        with tempfile.TemporaryDirectory() as other, unittest.mock.patch.object(europe_pmc, "PER_PAGE", 1):
            self.site.broken, self.site.found = {"esearch"}, 3
            channel = Channel(other, Interventional(), fetch=self.site, pause=0)
            status = channel.sync()
            self.assertEqual((status["entries"], status["waiting"], status["figures"], status["problem"]), (2, 0, 2, ""))
            entries = {entry["key"]: entry for entry in channel.entries()}
            # The same keys as PubMed's list, so that neither list doubles the other.
            self.assertEqual(set(entries), {entry["key"] for entry in expected})
            self.assertEqual((entries[DOI]["title"], entries[DOI]["in"], entries[DOI]["authors"], entries[DOI]["date"], entries[DOI]["kind"]),
                             ("Embolisation in children", "CVIR Endovasc", "T0 A, T1 B, T2 C, et al.", "2024/03/01", "open"))
            # The next start asks PubMed again, and leaves the list of Europe PMC as it is.
            self.site.asked.clear()
            channel.sync()
            self.assertEqual(len([url for url in self.site.asked if urllib.parse.urlsplit(url).hostname == EUROPE_HOST]), 0)
            self.site.broken = set()
            self.assertEqual(channel.sync()["entries"], 2)
            self.assertTrue(channel.read_before("pubmed"))

    def test_a_list_that_ends_early_is_not_taken_for_the_whole(self):
        self.site.broken, self.site.found = {"esearch"}, 900
        channel = self.channel(PediatricRadiology())
        with unittest.mock.patch.object(europe_pmc, "PER_PAGE", 1):
            self.assertIn("ended after 2 of 900", channel.sync()["problem"])
        self.assertEqual((channel.read_before("europepmc"), channel.status()["entries"]), ("", 1))

    def test_the_two_lists_do_not_double_an_article_whose_doi_only_one_knows(self):
        channel = self.channel(Interventional())
        channel.add([{"key": "pmid:99", "year": 2024, "title": "Old", "authors": "", "facts": {"pmid": "99", "doi": "", "pmc": "PMC1", "in": "CVIR Endovasc"}}])
        channel.sync()
        self.assertEqual({entry["key"]: entry["doi"] for entry in channel.entries()}, {"pmid:99": DOI, "pmid:100": ""})

    def test_an_article_listed_by_europe_pmc_shows_no_figure_without_an_open_licence(self):
        PROVIDERS.licence_url, before = "", PROVIDERS.licence_url
        PROVIDERS.licence_code, code = "", PROVIDERS.licence_code
        self.addCleanup(lambda: (setattr(PROVIDERS, "licence_url", before), setattr(PROVIDERS, "licence_code", code)))
        self.site.broken = {"esearch", "efetch"}
        channel = self.channel(PediatricRadiology())
        self.assertEqual((channel.sync()["entries"], channel.status()["figures"]), (1, 0))
        document = channel.document(DOI)
        self.assertEqual((document["note"], document["figures"], document["sections"], document["problems"]), ("abstract_only", [], [], []))
        self.assertEqual(document["abstract"], [{"heading": "Background", "text": "Children & infants."}, {"heading": "Results", "text": "RI fell (p < 0.05). PSV > 180 cm/s, <2 mm, T1<T2 and T2>T1."}])
        self.assertEqual((document["authors"], document["journal"], document["keywords"], document["retracted"]), (["Ann Tester", "A Group"], "CVIR endovascular", ["Child"], True))

    def test_nothing_about_the_person_goes_to_europe_pmc(self):
        self.site.broken = {"esearch", "efetch"}
        channel = self.channel(PediatricRadiology())
        channel.sync()
        channel.document(DOI)
        asked = [url for url in self.site.asked if urllib.parse.urlsplit(url).hostname == EUROPE_HOST]
        self.assertTrue(asked)
        self.assertFalse([url for url in asked if re.search(r"example\.org|@|%40|email", url)])

    def test_every_query_is_well_formed(self):
        for source in (PediatricRadiology(), RadioGraphics(), Interventional()):
            for query in (source.query, source.europe):
                self.assertEqual(query.count("("), query.count(")"))
                self.assertEqual(query.count('"') % 2, 0)
        self.assertEqual(list(all_channels(self.tmp.name)), ["pedrad", "epos", "radiographics", "assistant", "cirse"])


class ImageTests(unittest.TestCase):
    def test_only_images_of_the_known_sites_are_accepted(self):
        for good in (f"{EPOS}/posterimage/esr/ecr2024/77/media/5", "https://pmc-oa-opendata.s3.amazonaws.com/PMC1.1/a_b-1.jpg", "https://radiologyassistant.nl/assets/a/b.jpg"):
            self.assertTrue(IMAGE.fullmatch(good), good)
        for bad in (f"{EPOS}/admin", f"{EPOS}/posterimage/esr/ecr2024/77/media/5?next=http://x", "https://pmc-oa-opendata.s3.amazonaws.com/PMC1.1/../x.jpg",
                    "https://radiologyassistant.nl/assets/../x.jpg", "https://radiologyassistant.nl.evil.org/assets/x.jpg", "http://127.0.0.1/x.jpg", "file:///etc/passwd"):
            self.assertIsNone(IMAGE.fullmatch(bad), bad)


def subject(**changes):
    return {"kind": "figure", "ref": "10.1/x", "title": "Fig 1. A title", "detail": "Caption", "image": "https://pmc-oa-opendata.s3.amazonaws.com/PMC1.1/a.jpg", "link": "https://pmc.ncbi.nlm.nih.gov/articles/PMC1/", "credit": "By", **changes}


class DiscussionTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.talk = Discussion(Path(tmp.name) / "community.sqlite3")

    def test_remarks_on_the_same_figure_meet_wherever_it_was_opened(self):
        one = self.talk.remark({"subject": subject(), "name": "A", "text": "Good example"})
        other = self.talk.remark({"subject": subject(ref="cme-x", title="Another title"), "name": "", "text": "I agree"})
        self.assertEqual(one["id"], other["id"])
        self.assertEqual([remark["text"] for remark in other["remarks"]], ["Good example", "I agree"])
        self.assertEqual([(row["remarks"], row["last_text"]) for row in self.talk.list()], [(2, "I agree")])
        self.assertEqual(self.talk.counts(), {"subjects": 1, "remarks": 2})

    def test_a_withdrawn_remark_loses_its_words(self):
        opened = self.talk.remark({"subject": subject(), "name": "A", "text": "Written by mistake"})
        after = self.talk.withdraw(opened["remarks"][0]["id"])
        self.assertEqual((after["remarks"][0]["text"], after["remarks"][0]["name"]), ("", ""))
        self.assertNotIn(b"Written by mistake", self.talk.path.read_bytes())
        with self.assertRaises(CommunityError):
            self.talk.withdraw(opened["remarks"][0]["id"])
        self.assertEqual(self.talk.list()[0]["remarks"], 0)

    def test_personal_details_and_unknown_images_are_refused(self):
        for body in ({"subject": subject(), "name": "", "text": "Gọi 0912 345 678"}, {"subject": subject(), "name": "a@b.vn", "text": "ok ok"},
                     {"subject": subject(kind="question", image="", title="Mã bệnh nhân 123"), "name": "", "text": "ok ok"},
                     {"subject": subject(image="https://example.org/a.jpg"), "name": "", "text": "ok ok"}, {"subject": subject(link="javascript:alert(1)"), "name": "", "text": "ok ok"},
                     {"subject": subject(kind="document", ref=""), "name": "", "text": "ok ok"}, {"subject_id": "figure-unknown", "name": "", "text": "ok ok"},
                     {"subject": subject(), "name": "", "text": " "}, {"subject": subject(), "text": "ok ok", "status": "x"}):
            with self.subTest(body), self.assertRaises(CommunityError):
                self.talk.remark(body)
        self.assertEqual(self.talk.list(), [])

    def test_every_question_is_its_own_subject(self):
        asked = clean_subject(subject(kind="question", image="", ref=""))
        self.assertNotEqual(subject_id(asked), subject_id(asked))


if __name__ == "__main__":
    unittest.main()
