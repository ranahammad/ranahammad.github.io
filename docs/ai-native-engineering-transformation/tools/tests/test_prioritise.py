"""Every combination of the prioritisation scores maps to exactly one category."""
import itertools
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import prioritise as p  # noqa: E402


class Classification(unittest.TestCase):
    def test_all_combinations_classified(self):
        for i, r, e, f in itertools.product((1, 2, 3), (1, 2, 3), (1, 2, 3), ("Y", "N")):
            self.assertIn(p.classify(i, r, e, f), p.CATEGORIES)

    def test_risk_three_is_always_now_even_with_high_effort(self):
        for i, e, f in itertools.product((1, 2, 3), (1, 2, 3), ("Y", "N")):
            self.assertEqual(p.classify(i, 3, e, f), "Now")

    def test_high_effort_never_becomes_now_without_risk_or_foundation(self):
        self.assertEqual(p.classify(3, 2, 3, "N"), "Plan")

    def test_impact_three_effort_two_is_plan(self):
        # previously fell through the method chapter's rules
        self.assertEqual(p.classify(3, 1, 2, "N"), "Plan")

    def test_worked_example(self):
        # templates/PRIORITISATION_MATRIX.md section 5
        self.assertEqual(p.classify(2, 3, 2, "Y"), "Now")        # G-01
        self.assertEqual(p.classify(2, 1, 1, "N"), "Quick win")  # G-02
        self.assertEqual(p.classify(3, 1, 2, "Y"), "Now")        # G-03
        self.assertEqual(p.classify(3, 1, 3, "N"), "Plan")       # G-04
        self.assertEqual(p.classify(1, 1, 1, "N"), "Later")      # G-05

    def test_rejects_out_of_range(self):
        with self.assertRaises(ValueError):
            p.classify(4, 1, 1, "N")


if __name__ == "__main__":
    unittest.main()
