import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "tools"))
from feed_mapping import apply_mapping, validate_mapping

MAPPING = {"code": "sku", "price": "wholesale", "stock": "qty", "category": "group"}


class FeedMappingTest(unittest.TestCase):
    def test_valid_mapping(self):
        self.assertEqual(validate_mapping(MAPPING), [])

    def test_missing_field_is_reported(self):
        problems = validate_mapping({"code": "sku"})
        self.assertEqual(len(problems), 3)

    def test_duplicate_tag_is_reported(self):
        bad = dict(MAPPING, price="sku")
        self.assertTrue(any("more than one" in p for p in validate_mapping(bad)))

    def test_apply_mapping_missing_tag_is_none(self):
        row = apply_mapping({"sku": "ABC-123"}, MAPPING)
        self.assertEqual(row["code"], "ABC-123")
        self.assertIsNone(row["price"])


if __name__ == "__main__":
    unittest.main()
