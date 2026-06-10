import re
import unittest
from pathlib import Path


ROOT = Path(__file__).parent


class PortfolioMarkupTests(unittest.TestCase):
    def test_theme_and_cli_control_styles_exist(self):
        css = (ROOT / "styles.css").read_text()
        self.assertIn("--bg: #111318;", css)
        self.assertIn(".cli-controls", css)
        self.assertIn(".project-card::before", css)

    def test_animation_initializers_exist(self):
        js = (ROOT / "app.js").read_text()
        self.assertIn("function initGsap()", js)
        self.assertIn("function bootstrapGsap()", js)
        self.assertIn("function initProjectAnimations()", js)
        self.assertIn("ScrollTrigger", js)
        self.assertIn('window.addEventListener("load", bootstrapGsap, { once: true })', js)
        self.assertIn("bootstrapGsap();", js)

    def test_experience_cards_include_scene_slots(self):
        html = (ROOT / "index.html").read_text()
        self.assertIn("exp-scene exp-scene-curefit", html)
        self.assertIn("exp-scene exp-scene-blinkit", html)
        self.assertIn("exp-scene exp-scene-bny", html)

    def test_motion_and_cli_audio_hooks_exist(self):
        html = (ROOT / "index.html").read_text()
        js = (ROOT / "app.js").read_text()
        motion_hooks = set(re.findall(r'data-motion="([^"]+)"', html))
        expected_motion_hooks = {
            "glow",
            "mode-selector",
            "mode-card",
            "hero",
            "hero-eyebrow",
            "hero-title",
            "hero-summary",
            "profiles",
            "experience",
            "projects",
            "project-featured",
            "skills",
            "cli-view",
            "section-head",
        }
        for hook in expected_motion_hooks:
            with self.subTest(motion_hook=hook):
                self.assertIn(hook, motion_hooks)

        self.assertIn("https://cdn.jsdelivr.net/npm/gsap", html)
        self.assertIn("ScrollTrigger.min.js", html)
        self.assertIn('id="cli-sound-toggle"', html)
        self.assertIn('class="cli-controls"', html)
        self.assertIn("motion-ready", js)
        self.assertIn("document.body.classList.add(\"motion-ready\")", js)
        self.assertIn("shouldReduceMotion()", js)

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

    def test_cli_runtime_controls_exist(self):
        js = (ROOT / "app.js").read_text()
        self.assertIn("function initTerminalAudio()", js)
        self.assertIn("playTerminalTick", js)
        self.assertIn("cli-sound-toggle", js)
        self.assertIn('toggle.setAttribute("aria-pressed", String(state.cliSoundEnabled))', js)
        self.assertIn("cliBootSequencePlayed", js)
        self.assertIn("function ensureCliBootSequence()", js)
        self.assertIn("if (state.cliBootSequencePlayed)", js)


if __name__ == "__main__":
    unittest.main()
