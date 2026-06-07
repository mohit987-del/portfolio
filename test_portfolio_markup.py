import unittest
from pathlib import Path


ROOT = Path(__file__).parent


class PortfolioMarkupTests(unittest.TestCase):
    def test_experience_cards_include_scene_slots(self):
        html = (ROOT / "index.html").read_text()
        self.assertIn("exp-scene exp-scene-curefit", html)
        self.assertIn("exp-scene exp-scene-blinkit", html)
        self.assertIn("exp-scene exp-scene-bny", html)


if __name__ == "__main__":
    unittest.main()
