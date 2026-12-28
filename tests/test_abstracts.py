"""Abstracts on the list of documents: one question for the page, a second source, and no false "no abstract"."""
import json
import os
import unittest
from unittest import mock
import urllib.parse

from sana_kernel.abstracts import MOST, Abstracts
from sana_kernel.provenance import ProvenanceError
from sana_kernel.reader import read_document

EUROPE = json.dumps({"resultList": {"result": [{"pmid": "43062674", "authorString": "Lin M, Su Y, Chen S.", "keywordList": {"keyword": ["Child", "Bone age"]},
                                                "abstractText": "<h4>Background</h4>Bone <i>age</i> in girls, P&lt;0.001.<h4>Results</h4>AUC 0.972."}]}}).encode()
PUBMED = b"""<PubmedArticleSet><PubmedArticle><MedlineCitation><PMID>7</PMID><Article><ArticleTitle>T</ArticleTitle><Abstract><AbstractText Label="AIM">Only here.</AbstractText>
<CopyrightInformation>(c) 2026</CopyrightInformation></Abstract><AuthorList><Author><LastName>Lin</LastName><Initials>M</Initials></Author></AuthorList></Article></MedlineCitation></PubmedArticle></PubmedArticleSet>"""


@mock.patch.dict(os.environ, {"SANA_PROVENANCE_CONTACT_EMAIL": "test@example.org"})
class AbstractTests(unittest.TestCase):
    def setUp(self):
        self.asked, self.down = [], set()

        def fetch(address, *_args, **_kwargs):
            self.asked.append(address)
            for host in self.down:
                if host in address:
                    raise ProvenanceError("provider redirects are not permitted")
            return (EUROPE if urllib.parse.urlsplit(address).hostname == "www.ebi.ac.uk" else PUBMED, address, "")
        self.fetch, self.abstracts = fetch, Abstracts(fetch)

    def test_every_section_arrives_with_its_heading(self):
        found = self.abstracts.read(["43062674", "43062674"])["43062674"]
        self.assertEqual(found["abstract"], [{"heading": "Background", "text": "Bone age in girls, P<0.001."}, {"heading": "Results", "text": "AUC 0.972."}])
        self.assertEqual((found["authors"], found["keywords"]), (["Lin M", "Su Y", "Chen S"], ["Child", "Bone age"]))
        self.abstracts.read(["43062674"])
        self.assertEqual(len(self.asked), 1, "nothing is asked twice, and PubMed is left in peace")

    def test_pubmed_is_asked_for_what_is_missing(self):
        found = self.abstracts.read(["43062674", "7"])
        self.assertEqual((found["7"]["abstract"], found["7"]["authors"]), ([{"heading": "AIM", "text": "Only here."}], ["Lin M"]))
        self.assertIn("id=7&", self.asked[1])

    def test_silence_is_not_called_no_abstract(self):
        self.down = {"ebi.ac.uk", "ncbi.nlm.nih.gov"}
        self.assertEqual(self.abstracts.read(["43062674"]), {})
        self.down = set()
        self.assertTrue(self.abstracts.read(["43062674"])["43062674"]["abstract"], "it is asked again")

    def test_only_numbers_and_one_page_are_asked_for(self):
        self.assertEqual(self.abstracts.read(["", "x&db=pmc", "0"]), {})
        self.assertEqual(self.asked, [])
        self.abstracts.read(str(number) for number in range(1, 80))
        self.assertEqual(self.asked[0].count("EXT_ID"), MOST)

    def test_an_article_opens_with_its_abstract_when_pubmed_refuses_the_computer(self):
        item = {"title": "T", "by": "Lin M, et al.", "in": "Pediatr Radiol", "year": 2026, "doi": "10.1007/x", "pmid": "43062674"}
        self.down = {"ncbi.nlm.nih.gov"}
        document = read_document(item, fetch=self.fetch)
        self.assertEqual([part["heading"] for part in document["abstract"]], ["Background", "Results"])
        self.assertEqual((document["authors"], document["problems"]), (["Lin M", "Su Y", "Chen S"], []))
        self.down = {"ncbi.nlm.nih.gov", "ebi.ac.uk"}
        document = read_document(item, fetch=self.fetch)
        self.assertEqual({one["provider"] for one in document["problems"]}, {"PubMed", "Europe PMC"}, "the page then says that it could not be read")


if __name__ == "__main__":
    unittest.main()
