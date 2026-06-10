# Portfolio Motion + Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the portfolio into a premium editorial-tech experience with GSAP-driven motion, a more polished visual theme, upgraded project presentation, and controlled CLI terminal audio.

**Architecture:** Keep the site as static HTML/CSS/JS, add GSAP and ScrollTrigger from CDN, and layer animation hooks onto the existing markup. Centralize motion and terminal-audio behavior in `app.js`, keep styling tokens and resting states in `styles.css`, and preserve `/api/profiles` plus the existing CLI navigation model.

**Tech Stack:** HTML, CSS, JavaScript, GSAP, ScrollTrigger, Python `unittest`, Node syntax check

---

## File Structure

- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/index.html`
  Purpose: add GSAP CDN scripts, motion hook attributes/classes, featured-project structure improvements, and CLI sound toggle markup.
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/styles.css`
  Purpose: replace theme tokens, define premium surface styling, add animation resting states, and style the CLI sound control plus project spotlight treatment.
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/app.js`
  Purpose: initialize GSAP/ScrollTrigger motion, animate profile/project sections, add CLI boot/output animation orchestration, and add terminal audio control/playback.
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/test_portfolio_markup.py`
  Purpose: assert the new motion/script hooks and CLI sound toggle exist.
- Optionally create: `/Users/mohit.kumar/Projects/mohit-portfolio/assets/terminal-tick.wav`
  Purpose: local terminal sound effect asset, if not embedded inline in JS.

## Task 1: Prepare Markup for Motion and CLI Audio

**Files:**
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/index.html`
- Test: `/Users/mohit.kumar/Projects/mohit-portfolio/test_portfolio_markup.py`

- [ ] **Step 1: Write the failing markup test**

```python
def test_motion_and_cli_audio_hooks_exist(self):
    html = (ROOT / "index.html").read_text()
    self.assertIn("https://cdn.jsdelivr.net/npm/gsap", html)
    self.assertIn("data-motion=\"hero\"", html)
    self.assertIn("data-motion=\"project-featured\"", html)
    self.assertIn('id="cli-sound-toggle"', html)
```

- [ ] **Step 2: Run test to verify it fails**

Run: `python3 -m unittest -v test_portfolio_markup.py`
Expected: FAIL because the GSAP script tag, motion hooks, and CLI sound toggle do not exist yet.

- [ ] **Step 3: Add GSAP, motion hooks, and CLI sound toggle**

```html
<head>
  ...
  <link rel="stylesheet" href="styles.css" />
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js" defer></script>
</head>
<body>
  <div class="bg-glow bg-glow-1" data-motion="glow"></div>
  <div class="bg-glow bg-glow-2" data-motion="glow"></div>

  <section class="mode-selector" id="mode-selector" data-motion="mode-selector">
    ...
    <button type="button" class="mode-card mode-card-primary" id="enter-portfolio" data-motion="mode-card">
```

```html
<section id="about" class="hero" data-motion="hero">
  <p class="eyebrow" data-motion="hero-eyebrow">Software Engineer · Backend Systems · Competitive Programmer</p>
  <h1 data-motion="hero-title">Mohit Kumar</h1>
  <p class="hero-summary" data-motion="hero-summary">
```

```html
<section id="projects" class="section" data-motion="projects">
  <div class="section-head" data-motion="section-head">
  ...
  <article class="project-card featured" data-motion="project-featured">
```

```html
<section class="cli-view is-hidden" id="cli-view" data-motion="cli-view">
  <div class="cli-shell">
    <div class="cli-header">
      <div>
        <p class="eyebrow">Command-line mode</p>
        <h2>Portfolio CLI</h2>
      </div>
      <div class="cli-controls">
        <button type="button" class="nav-chip nav-chip-secondary" id="cli-sound-toggle" aria-pressed="false">
          Sound: On
        </button>
        <p class="cli-hint">Try: `ls`, `tree`, `cat profiles -r`, `portfolio`</p>
      </div>
    </div>
```

- [ ] **Step 4: Update the markup test**

```python
def test_motion_and_cli_audio_hooks_exist(self):
    html = (ROOT / "index.html").read_text()
    self.assertIn("https://cdn.jsdelivr.net/npm/gsap", html)
    self.assertIn("ScrollTrigger.min.js", html)
    self.assertIn('data-motion="hero"', html)
    self.assertIn('data-motion="project-featured"', html)
    self.assertIn('id="cli-sound-toggle"', html)
```

- [ ] **Step 5: Run test to verify it passes**

Run: `python3 -m unittest -v test_portfolio_markup.py`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add index.html test_portfolio_markup.py
git commit -m "feat: add motion and cli audio markup hooks"
```

## Task 2: Redesign Theme Tokens and Static Surfaces

**Files:**
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/styles.css`
- Test: `/Users/mohit.kumar/Projects/mohit-portfolio/test_portfolio_markup.py`

- [ ] **Step 1: Write the failing theme/structure assertions**

```python
def test_theme_and_cli_control_styles_exist(self):
    css = (ROOT / "styles.css").read_text()
    self.assertIn("--bg: #111318;", css)
    self.assertIn(".cli-controls", css)
    self.assertIn(".project-card::before", css)
```

- [ ] **Step 2: Run test to verify it fails**

Run: `python3 -m unittest -v test_portfolio_markup.py`
Expected: FAIL because the new theme tokens and control styles are not present.

- [ ] **Step 3: Replace the visual tokens and improve premium surfaces**

```css
:root {
  --bg: #111318;
  --surface: #171a21;
  --surface-2: #202531;
  --surface-3: #2a3040;
  --border: rgba(255, 255, 255, 0.08);
  --text: #f4efe7;
  --muted: #b7ada0;
  --accent: #8bd3ff;
  --accent-2: #f7b267;
  --accent-3: #8be9b3;
  --shadow-strong: 0 28px 90px rgba(0, 0, 0, 0.34);
  --radius: 20px;
}

body {
  background:
    radial-gradient(circle at top right, rgba(139, 211, 255, 0.08), transparent 28%),
    radial-gradient(circle at left 20%, rgba(247, 178, 103, 0.07), transparent 24%),
    var(--bg);
  color: var(--text);
}
```

```css
.project-card {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(26, 29, 37, 0.96), rgba(18, 20, 26, 0.98));
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: var(--shadow-strong);
}

.project-card::before {
  content: "";
  position: absolute;
  inset: -40% auto auto -20%;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(139, 211, 255, 0.18), transparent 70%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}
```

```css
.cli-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.motion-ready [data-motion] {
  opacity: 0;
  transform: translateY(24px);
}

.motion-ready [data-motion="glow"] {
  opacity: 1;
  transform: none;
}
```

- [ ] **Step 4: Add responsive and reduced-motion-safe resting states**

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .motion-ready [data-motion] {
    opacity: 1 !important;
    transform: none !important;
  }
  .project-card::before {
    transition: none;
  }
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `python3 -m unittest -v test_portfolio_markup.py`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add styles.css test_portfolio_markup.py
git commit -m "feat: redesign theme surfaces for premium motion pass"
```

## Task 3: Add GSAP Section Motion and Featured Project Choreography

**Files:**
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/app.js`
- Test: `/Users/mohit.kumar/Projects/mohit-portfolio/test_portfolio_markup.py`

- [ ] **Step 1: Write the failing JS structure assertions**

```python
def test_animation_initializers_exist(self):
    js = (ROOT / "app.js").read_text()
    self.assertIn("function initGsap()", js)
    self.assertIn("function initProjectAnimations()", js)
    self.assertIn("ScrollTrigger", js)
```

- [ ] **Step 2: Run test to verify it fails**

Run: `python3 -m unittest -v test_portfolio_markup.py`
Expected: FAIL because the GSAP initialization functions do not exist yet.

- [ ] **Step 3: Add GSAP bootstrap and reduced-motion guard**

```javascript
function shouldReduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initGsap() {
  if (!window.gsap || shouldReduceMotion()) {
    document.body.classList.remove("motion-ready");
    return;
  }

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  initLandingAnimations();
  initHeroAnimations();
  initProfileAnimations();
  initExperienceAnimations();
  initProjectAnimations();
}
```

- [ ] **Step 4: Add landing, hero, profile, and experience reveal sequences**

```javascript
function initLandingAnimations() {
  gsap.from('[data-motion="mode-card"]', {
    y: 34,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: "power3.out",
  });

  gsap.to('[data-motion="glow"]', {
    yPercent: -6,
    xPercent: 4,
    duration: 8,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    stagger: 0.6,
  });
}

function revealOnScroll(selector, vars = {}) {
  document.querySelectorAll(selector).forEach((node) => {
    gsap.fromTo(node, {
      y: 30,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: node,
        start: "top 82%",
        once: true,
      },
      ...vars,
    });
  });
}
```

- [ ] **Step 5: Add featured project hover/spotlight animation**

```javascript
function initProjectAnimations() {
  revealOnScroll('[data-motion="project-featured"], .project-card:not([data-motion="project-featured"])');

  const featured = document.querySelector('[data-motion="project-featured"]');
  if (!featured) return;

  featured.addEventListener("pointermove", (event) => {
    const rect = featured.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
    gsap.to(featured, {
      rotateX: y,
      rotateY: x,
      transformPerspective: 1000,
      duration: 0.35,
      ease: "power2.out",
    });
    featured.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
    featured.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
  });

  featured.addEventListener("pointerleave", () => {
    gsap.to(featured, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.45,
      ease: "power2.out",
    });
  });
}
```

- [ ] **Step 6: Call `initGsap()` during app startup**

```javascript
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("motion-ready");
  bindModeSwitches();
  bindCli();
  initGsap();
  loadProfiles();
});
```

- [ ] **Step 7: Run syntax and markup tests**

Run: `node --check app.js`
Expected: command exits 0

Run: `python3 -m unittest -v test_portfolio_markup.py`
Expected: PASS

- [ ] **Step 8: Commit**

```bash
git add app.js test_portfolio_markup.py
git commit -m "feat: add gsap motion system for portfolio sections"
```

## Task 4: Add CLI Boot Animation, Output Typing, and Sound Control

**Files:**
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/app.js`
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/styles.css`
- Test: `/Users/mohit.kumar/Projects/mohit-portfolio/test_portfolio_markup.py`

- [ ] **Step 1: Write the failing CLI audio assertions**

```python
def test_cli_audio_logic_exists(self):
    js = (ROOT / "app.js").read_text()
    self.assertIn("function initTerminalAudio()", js)
    self.assertIn("playTerminalTick", js)
    self.assertIn("cli-sound-toggle", js)
```

- [ ] **Step 2: Run test to verify it fails**

Run: `python3 -m unittest -v test_portfolio_markup.py`
Expected: FAIL because terminal audio logic is not implemented yet.

- [ ] **Step 3: Add terminal audio state and playback helpers**

```javascript
const state = {
  cliPath: [],
  cliSoundEnabled: true,
  terminalAudioContext: null,
};

function initTerminalAudio() {
  const toggle = document.getElementById("cli-sound-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    state.cliSoundEnabled = !state.cliSoundEnabled;
    toggle.textContent = state.cliSoundEnabled ? "Sound: On" : "Sound: Off";
    toggle.setAttribute("aria-pressed", String(!state.cliSoundEnabled));
  });
}

function playTerminalTick(duration = 0.03, frequency = 880) {
  if (!state.cliSoundEnabled) return;
  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCtor) return;
  state.terminalAudioContext ??= new AudioContextCtor();
  const ctx = state.terminalAudioContext;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.value = frequency;
  gain.gain.value = 0.012;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}
```

- [ ] **Step 4: Add CLI boot and typed-output behavior**

```javascript
async function playCliBootSequence() {
  const output = document.getElementById("cli-output");
  output.innerHTML = "";
  await typeCliLine("Initializing portfolio shell...");
  await typeCliLine("Mounting sections: education, profiles, experience, skills, projects");
  await typeCliLine("Type `help` to see available commands.", "accent");
}

function typeCliLine(text, tone = "normal") {
  return new Promise((resolve) => {
    const line = document.createElement("div");
    line.className = `cli-line ${tone === "accent" ? "cli-line-accent" : ""}`.trim();
    document.getElementById("cli-output").appendChild(line);
    let index = 0;
    const timer = window.setInterval(() => {
      line.textContent = text.slice(0, index + 1);
      index += 1;
      if (index % 4 === 0) playTerminalTick(0.012, 980);
      if (index >= text.length) {
        window.clearInterval(timer);
        resolve();
      }
    }, 12);
  });
}
```

- [ ] **Step 5: Hook sound to mode switch and command submission only**

```javascript
function showCliView() {
  document.getElementById("mode-selector").classList.add("is-hidden");
  document.getElementById("portfolio-view").classList.add("is-hidden");
  document.getElementById("cli-view").classList.remove("is-hidden");
  playTerminalTick(0.04, 720);
  playCliBootSequence();
}

cliForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const raw = cliInput.value.trim();
  appendCommandLine(raw);
  playTerminalTick(0.03, 840);
  await runCommand(raw);
});
```

- [ ] **Step 6: Add CLI control styles**

```css
.cli-controls {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.cli-terminal {
  position: relative;
  overflow: hidden;
}

.cli-terminal::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(139, 211, 255, 0.04), transparent 24%);
  pointer-events: none;
}
```

- [ ] **Step 7: Run tests and syntax checks**

Run: `python3 -m unittest -v test_portfolio_markup.py`
Expected: PASS

Run: `node --check app.js`
Expected: command exits 0

- [ ] **Step 8: Commit**

```bash
git add app.js styles.css test_portfolio_markup.py
git commit -m "feat: add cli boot animation and terminal audio controls"
```

## Task 5: Regression Verification and Final Polish

**Files:**
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/app.js` if verification reveals issues
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/styles.css` if verification reveals issues
- Modify: `/Users/mohit.kumar/Projects/mohit-portfolio/index.html` if verification reveals issues
- Test: `/Users/mohit.kumar/Projects/mohit-portfolio/test_portfolio_markup.py`
- Test: `/Users/mohit.kumar/Projects/mohit-portfolio/test_server.py`

- [ ] **Step 1: Run the Python test suite**

Run: `python3 -m unittest -v test_server.py test_portfolio_markup.py`
Expected: PASS

- [ ] **Step 2: Run the JS syntax check**

Run: `node --check app.js`
Expected: command exits 0

- [ ] **Step 3: Start the local server**

Run: `python3 server.py`
Expected:

```text
Portfolio: http://localhost:8765
Live API:  http://localhost:8765/api/profiles
Fetched .../4 platforms live
```

- [ ] **Step 4: Manually verify portfolio mode**

Check in browser:

```text
1. Open http://127.0.0.1:8765/
2. Enter visual portfolio mode
3. Confirm hero load sequence plays once
4. Scroll through profiles, experience, projects, and skills
5. Confirm CodeArena is visually strongest and hover behavior is stable
```

- [ ] **Step 5: Manually verify CLI mode**

Check in browser:

```text
1. Enter CLI mode from the selector
2. Confirm boot lines animate
3. Confirm sound plays on mode entry and command submit
4. Confirm sound does not play on ordinary typing
5. Toggle sound off and verify silence on subsequent commands
6. Run: ls
7. Run: tree
8. Run: cat profiles -r
9. Run: portfolio
```

- [ ] **Step 6: Fix any discovered issues and rerun verification**

```text
If any motion timing, layout regression, or CLI audio issue appears, patch the affected file,
then rerun:
- python3 -m unittest -v test_server.py test_portfolio_markup.py
- node --check app.js
```

- [ ] **Step 7: Commit the final polish**

```bash
git add index.html styles.css app.js test_portfolio_markup.py
git commit -m "feat: finalize premium portfolio motion and cli polish"
```

## Self-Review

### Spec coverage

- Premium editorial-tech theme: covered by Task 2
- GSAP + ScrollTrigger motion system: covered by Task 3
- Stronger project treatment: covered by Tasks 1, 2, and 3
- CLI boot animation and output feel: covered by Task 4
- Terminal sound with limits and toggle: covered by Task 4
- Regression protection and Vercel-safe static structure: covered by Task 5

### Placeholder scan

- No `TODO`, `TBD`, or “implement later” placeholders remain.
- Each task includes exact files, commands, and concrete code examples.

### Type consistency

- Planned function names are consistent across tasks:
  - `initGsap`
  - `initProjectAnimations`
  - `initTerminalAudio`
  - `playTerminalTick`
  - `playCliBootSequence`
  - `typeCliLine`

