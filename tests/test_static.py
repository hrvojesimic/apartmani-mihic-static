import unittest
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]


class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))


class StaticPageTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        page = Document()
        page.feed((ROOT / "index.html").read_text(encoding="utf-8"))
        cls.tags = page.tags

    def test_english_document_and_sections(self):
        self.assertIn(("html", "en"), [(t, a.get("lang")) for t, a in self.tags])
        self.assertEqual(sum(t == "h1" for t, a in self.tags), 1)
        ids = Counter(a["id"] for _, a in self.tags if "id" in a)
        self.assertEqual(max(ids.values()), 1)
        for section in ("apartments", "tijat", "prvic", "zlarin", "garden",
                        "location", "inquiry", "contact"):
            self.assertEqual(ids[section], 1, section)
        for _, attrs in self.tags:
            href = attrs.get("href", "")
            if href.startswith("#") and len(href) > 1:
                self.assertIn(href[1:], ids)

    def test_local_images_and_progressive_contacts(self):
        links = [a.get("href", "") for t, a in self.tags if t == "a"]
        self.assertTrue(any(link.startswith("mailto:") for link in links))
        self.assertTrue(any(link.startswith("tel:") for link in links))
        for tag, attrs in self.tags:
            if tag == "img":
                self.assertIn("alt", attrs)
            for name in ("src", "href"):
                path = urlsplit(attrs.get(name, ""))
                if path.scheme or path.netloc or not path.path:
                    continue
                self.assertTrue((ROOT / path.path.lstrip("/")).exists(), path.path)
