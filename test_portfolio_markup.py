import unittest
from pathlib import Path


ROOT = Path(__file__).parent


class PortfolioMarkupTests(unittest.TestCase):
    def test_experience_cards_include_scene_slots(self):
        html = (ROOT / "index.html").read_text()
        self.assertIn("exp-scene exp-scene-curefit", html)
        self.assertIn("exp-scene exp-scene-blinkit", html)
        self.assertIn("exp-scene exp-scene-bny", html)

    def test_mode_selector_and_cli_entrypoints_exist(self):
        html = (ROOT / "index.html").read_text()
        js = (ROOT / "app.js").read_text()
        self.assertIn('id="mode-selector"', html)
        self.assertIn("Explore Portfolio by Command Line", html)
        self.assertIn("CLI Mode", html)
        self.assertIn("portfolio", js)
        self.assertIn("cd ..", js)
        self.assertIn("-r", js)
        self.assertIn("renderRecursiveNode", js)
        self.assertIn("tree", js)
        self.assertIn("cli-suggestion", html)


if __name__ == "__main__":
    unittest.main()
