const LOGOS = {
  LeetCode: "https://cdn.simpleicons.org/leetcode/FFA116",
  Codeforces: "https://cdn.simpleicons.org/codeforces/1F8ACB",
  CodeChef: "https://cdn.simpleicons.org/codechef/5B4638",
  GeeksforGeeks: "https://cdn.simpleicons.org/geeksforgeeks/2F8D46",
};

const CLI_ALIASES = {
  profile: "profiles",
  "coding-profile": "profiles",
  "coding-profiles": "profiles",
  project: "projects",
  skill: "skills",
};

const CLI_FS = {
  type: "dir",
  summary: "Top-level portfolio sections.",
  children: {
    education: {
      type: "file",
      content: [
        "DTU · B.Tech Mathematics & Computing",
        "2021 - 2025",
        "GPA: 8.02/10",
      ].join("\n"),
    },
    profiles: {
      type: "dir",
      summary: "Competitive programming profiles and rankings.",
      children: {
        leetcode: {
          type: "file",
          content: [
            "LeetCode",
            "Handle: ks811489",
            "Title: Guardian",
            "Contest Rating: 2155",
            "Solved: 1262 total",
            "Easy: 328 · Medium: 645 · Hard: 289",
          ].join("\n"),
        },
        codeforces: {
          type: "file",
          content: [
            "Codeforces",
            "Handle: mohit1510",
            "Title: Expert",
            "Rating: 1612",
          ].join("\n"),
        },
        codechef: {
          type: "file",
          content: [
            "CodeChef",
            "Handle: mohit1510",
            "Title: 4-Star",
            "Rating: 1902",
          ].join("\n"),
        },
        geeksforgeeks: {
          type: "file",
          content: [
            "GeeksforGeeks",
            "Handle: ks811489",
            "Questions Solved: 721",
          ].join("\n"),
        },
      },
    },
    experience: {
      type: "dir",
      summary: "Work history with core backend/platform highlights.",
      children: {
        curefit: {
          type: "file",
          content: [
            "Cure.fit · Software Engineer",
            "Dec 2025 - Present · Bangalore, Karnataka",
            "Retail ops, async workloads, inventory-ledger infrastructure, Odoo and courier integrations.",
          ].join("\n"),
        },
        blinkit: {
          type: "file",
          content: [
            "Blinkit · Software Development Engineer Intern",
            "Apr 2025 - Oct 2025 · Gurugram, Haryana",
            "ML classification integration, backend filtering, Kafka event flows, BFF work.",
          ].join("\n"),
        },
        "bny-mellon": {
          type: "file",
          content: [
            "BNY Mellon · Software Engineer Intern",
            "Jun 2024 - Aug 2024 · Pune, Maharashtra",
            "Data lineage, metadata extraction APIs, impact analysis, query performance.",
          ].join("\n"),
        },
      },
    },
    skills: {
      type: "dir",
      summary: "Engineering skills grouped by area.",
      children: {
        languages: { type: "file", content: "Python\nJava\nJavaScript" },
        backend: { type: "file", content: "Django\nSpring Boot\nREST APIs\nGraphQL\nCelery\nKafka" },
        frontend: { type: "file", content: "React\nAnt Design" },
        databases: { type: "file", content: "PostgreSQL\nRedis\nSQL\nCloudflare R2\nSupabase" },
        devops: { type: "file", content: "Docker\nAWS EC2\nGitHub Actions" },
        monitoring: { type: "file", content: "Grafana\nPrometheus\nMetabase" },
        foundations: { type: "file", content: "DSA\nOOP\nDBMS\nOS\nLLD\nSystem Design" },
      },
    },
    projects: {
      type: "dir",
      summary: "Selected projects with stack and architecture focus.",
      children: {
        codearena: {
          type: "file",
          content: [
            "CodeArena - Online Coding Platform",
            "Stack: React, Django, PostgreSQL, Redis, Celery, Django Channels, WebSockets, Docker, AWS EC2, Cloudflare R2, GitHub Actions, Supabase",
            "Highlights: JWT auth, distributed judging pipeline, sandboxed execution, real-time verdicts.",
          ].join("\n"),
        },
        "search-algorithms": {
          type: "file",
          content: [
            "Search Algorithms Visualization",
            "Stack: Python, DFS, BFS, A*, Maze Generation",
            "Highlights: heuristic comparison, procedural mazes, path-length benchmarking.",
          ].join("\n"),
        },
      },
    },
  },
};

const state = {
  cliPath: [],
  cliBootSequencePlayed: false,
  cliBootSequencePromise: null,
  cliSoundEnabled: true,
  terminalAudioContext: null,
  cliTypingQueue: Promise.resolve(),
  motion: {
    gsapEnabled: false,
    gsapBootstrapQueued: false,
    gsapInitialized: false,
    portfolioIntroPlayed: false,
    profileCardAnimations: [],
    projectHoverBound: false,
  },
};

function shouldReduceMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

function syncMotionReadyState() {
  document.body.classList.toggle("motion-ready", !shouldReduceMotion());
}

function setupMotionReadyState() {
  syncMotionReadyState();

  const mediaQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  if (mediaQuery?.addEventListener) {
    mediaQuery.addEventListener("change", syncMotionReadyState);
    return;
  }

  mediaQuery?.addListener?.(syncMotionReadyState);
}

function refreshScrollAnimations() {
  if (!state.motion.gsapEnabled) return;
  window.requestAnimationFrame(() => {
    window.ScrollTrigger?.refresh?.();
  });
}

function resolveElements(selector) {
  if (!selector) return [];
  if (typeof selector === "string") return [...document.querySelectorAll(selector)];
  if (selector instanceof Element) return [selector];
  return [...selector];
}

function killAnimations(key) {
  for (const animation of state.motion[key] || []) {
    animation?.scrollTrigger?.kill?.();
    animation?.kill?.();
  }
  state.motion[key] = [];
}

function revealOnScroll(selector, vars = {}) {
  if (!state.motion.gsapEnabled) return [];

  const gsap = window.gsap;
  const elements = resolveElements(selector);

  return elements.map((element, index) => {
    const trigger =
      typeof vars.trigger === "string"
        ? document.querySelector(vars.trigger) || element
        : vars.trigger || element;

    const toVars = {
      y: 0,
      opacity: 1,
      duration: vars.duration ?? 0.85,
      ease: vars.ease ?? "power3.out",
      delay: typeof vars.delay === "function" ? vars.delay(element, index) : vars.delay ?? 0,
      overwrite: "auto",
    };

    if (window.ScrollTrigger) {
      toVars.scrollTrigger = {
        trigger,
        start: vars.start ?? "top 82%",
        once: true,
      };
    }

    return gsap.fromTo(
      element,
      {
        y: vars.y ?? 32,
        opacity: vars.opacity ?? 0,
      },
      toVars,
    );
  });
}

function initLandingAnimations() {
  if (!state.motion.gsapEnabled) return;

  const gsap = window.gsap;
  const landing = document.querySelector('[data-motion="mode-selector"]');
  if (!landing) return;

  gsap.fromTo(
    '[data-motion="glow"]',
    { opacity: 0, scale: 0.86 },
    {
      opacity: 1,
      scale: 1,
      duration: 1.25,
      ease: "sine.out",
      stagger: 0.16,
      overwrite: "auto",
    },
  );

  const timeline = gsap.timeline({
    defaults: { ease: "power3.out", overwrite: "auto" },
  });

  timeline
    .fromTo(landing, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.85 })
    .fromTo(
      '[data-motion="mode-card"]',
      { opacity: 0, y: 34 },
      { opacity: 1, y: 0, duration: 0.72, stagger: 0.12 },
      "-=0.45",
    );
}

function playPortfolioIntro() {
  if (!state.motion.gsapEnabled) return;

  const hero = document.querySelector('[data-motion="hero"]');
  if (!hero) return;

  if (state.motion.portfolioIntroPlayed) {
    refreshScrollAnimations();
    return;
  }

  state.motion.portfolioIntroPlayed = true;

  const gsap = window.gsap;
  const timeline = gsap.timeline({
    defaults: { ease: "power3.out", overwrite: "auto" },
  });

  timeline
    .fromTo(hero, { opacity: 0, y: 38 }, { opacity: 1, y: 0, duration: 0.82 })
    .fromTo('[data-motion="hero-eyebrow"]', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.56 }, "-=0.44")
    .fromTo('[data-motion="hero-title"]', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.72 }, "-=0.36")
    .fromTo('[data-motion="hero-summary"]', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.64 }, "-=0.42")
    .fromTo(".hero-actions > *", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.52, stagger: 0.08 }, "-=0.28")
    .fromTo(".hero-meta > *", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.48, stagger: 0.06 }, "-=0.22");
}

function playCliIntro() {
  if (!state.motion.gsapEnabled) return;

  const cliView = document.querySelector('[data-motion="cli-view"]');
  if (!cliView) return;

  window.gsap.fromTo(
    cliView,
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", overwrite: "auto" },
  );
}

function animateProfileCards() {
  if (!state.motion.gsapEnabled) return;

  killAnimations("profileCardAnimations");
  state.motion.profileCardAnimations = revealOnScroll("#profiles .profile-card", {
    trigger: "#profiles",
    start: "top 78%",
    y: 36,
    duration: 0.76,
    delay: (_, index) => index * 0.08,
  });
  refreshScrollAnimations();
}

function initHeroAnimations() {
  if (!state.motion.gsapEnabled) return;

  if (!document.getElementById("portfolio-view")?.classList.contains("is-hidden")) {
    playPortfolioIntro();
  }
}

function initProfileAnimations() {
  if (!state.motion.gsapEnabled) return;

  revealOnScroll('[data-motion="profiles"]', {
    y: 40,
    start: "top 84%",
  });
  revealOnScroll('#profiles [data-motion="section-head"]', {
    trigger: "#profiles",
    y: 24,
    start: "top 84%",
  });
  animateProfileCards();
}

function initExperienceAnimations() {
  if (!state.motion.gsapEnabled) return;

  revealOnScroll('[data-motion="experience"]', {
    y: 40,
    start: "top 84%",
  });
  revealOnScroll('#experience [data-motion="section-head"]', {
    trigger: "#experience",
    y: 24,
    start: "top 84%",
  });
  revealOnScroll("#experience .exp-card", {
    trigger: "#experience",
    start: "top 78%",
    y: 34,
    duration: 0.8,
    delay: (_, index) => index * 0.1,
  });
}

function initProjectAnimations() {
  if (!state.motion.gsapEnabled) return;

  revealOnScroll('[data-motion="projects"]', {
    y: 40,
    start: "top 84%",
  });
  revealOnScroll('#projects [data-motion="section-head"]', {
    trigger: "#projects",
    y: 24,
    start: "top 84%",
  });
  revealOnScroll("#projects .project-card", {
    trigger: "#projects",
    start: "top 78%",
    y: 38,
    duration: 0.82,
    delay: (_, index) => index * 0.1,
  });
  revealOnScroll('[data-motion="skills"]', {
    y: 38,
    start: "top 84%",
  });
  revealOnScroll('#skills [data-motion="section-head"]', {
    trigger: "#skills",
    y: 24,
    start: "top 84%",
  });

  const featuredProject = document.querySelector('[data-motion="project-featured"]');
  if (!featuredProject || state.motion.projectHoverBound) return;

  featuredProject.style.setProperty("--spotlight-x", "50%");
  featuredProject.style.setProperty("--spotlight-y", "50%");

  if (!window.matchMedia?.("(pointer: fine)")?.matches) return;

  state.motion.projectHoverBound = true;
  window.gsap.set(featuredProject, {
    transformPerspective: 1200,
    transformOrigin: "center center",
  });
  const rotateXTo = window.gsap.quickTo(featuredProject, "rotateX", {
    duration: 0.28,
    ease: "power2.out",
    overwrite: "auto",
  });
  const rotateYTo = window.gsap.quickTo(featuredProject, "rotateY", {
    duration: 0.28,
    ease: "power2.out",
    overwrite: "auto",
  });

  featuredProject.addEventListener("pointermove", (event) => {
    const bounds = featuredProject.getBoundingClientRect();
    const relativeX = event.clientX - bounds.left;
    const relativeY = event.clientY - bounds.top;
    const rotateY = ((relativeX / bounds.width) - 0.5) * 12;
    const rotateX = (0.5 - (relativeY / bounds.height)) * 10;

    featuredProject.style.setProperty("--spotlight-x", `${(relativeX / bounds.width) * 100}%`);
    featuredProject.style.setProperty("--spotlight-y", `${(relativeY / bounds.height) * 100}%`);
    rotateXTo(rotateX);
    rotateYTo(rotateY);
  });

  featuredProject.addEventListener("pointerleave", () => {
    featuredProject.style.setProperty("--spotlight-x", "50%");
    featuredProject.style.setProperty("--spotlight-y", "50%");
    rotateXTo(0);
    rotateYTo(0);
  });
}

function initGsap() {
  if (state.motion.gsapInitialized || !window.gsap || shouldReduceMotion()) return false;

  state.motion.gsapInitialized = true;
  state.motion.gsapEnabled = true;
  state.motion.gsapBootstrapQueued = false;
  document.body.classList.add("motion-ready");

  if (window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  initLandingAnimations();
  initHeroAnimations();
  initProfileAnimations();
  initExperienceAnimations();
  initProjectAnimations();

  return true;
}

function bootstrapGsap() {
  if (state.motion.gsapInitialized || shouldReduceMotion()) return;
  if (initGsap()) return;
  if (state.motion.gsapBootstrapQueued) return;

  state.motion.gsapBootstrapQueued = true;
  window.addEventListener("load", bootstrapGsap, { once: true });
}

const TERMINAL_AUDIO_PRESETS = {
  mode: { frequency: 220, glideTo: 330, duration: 0.12, gain: 0.022, type: "triangle" },
  submit: { frequency: 310, glideTo: 250, duration: 0.08, gain: 0.018, type: "square" },
  output: { frequency: 520, glideTo: 470, duration: 0.055, gain: 0.012, type: "square" },
  accent: { frequency: 610, glideTo: 760, duration: 0.065, gain: 0.015, type: "triangle" },
  error: { frequency: 185, glideTo: 125, duration: 0.1, gain: 0.016, type: "sawtooth" },
};

function syncCliSoundToggle() {
  const toggle = document.getElementById("cli-sound-toggle");
  if (!toggle) return;
  toggle.textContent = state.cliSoundEnabled ? "Sound: On" : "Sound: Off";
  toggle.dataset.enabled = String(state.cliSoundEnabled);
  toggle.setAttribute("aria-pressed", String(state.cliSoundEnabled));
}

async function ensureTerminalAudioContext() {
  if (!state.cliSoundEnabled) return null;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!state.terminalAudioContext) {
    state.terminalAudioContext = new AudioContextClass();
  }

  if (state.terminalAudioContext.state === "suspended") {
    try {
      await state.terminalAudioContext.resume();
    } catch {
      return null;
    }
  }

  return state.terminalAudioContext;
}

function initTerminalAudio() {
  const toggle = document.getElementById("cli-sound-toggle");
  if (!toggle) return;

  syncCliSoundToggle();
  toggle.addEventListener("click", () => {
    state.cliSoundEnabled = !state.cliSoundEnabled;
    syncCliSoundToggle();

    if (!state.cliSoundEnabled) {
      const audioContext = state.terminalAudioContext;
      if (audioContext?.suspend) {
        audioContext.suspend().catch(() => {});
      }
      return;
    }

    playTerminalTick("accent");
  });
}

function playTerminalTick(tone = "output") {
  if (!state.cliSoundEnabled) return;

  const preset = TERMINAL_AUDIO_PRESETS[tone] || TERMINAL_AUDIO_PRESETS.output;

  void (async () => {
    const context = await ensureTerminalAudioContext();
    if (!context) return;

    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = preset.type;
    oscillator.frequency.setValueAtTime(preset.frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(preset.glideTo, now + preset.duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(preset.gain, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + preset.duration);

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start(now);
    oscillator.stop(now + preset.duration + 0.02);
  })();
}

const CLI_SUGGESTIONS = [
  "ls",
  "ls -r",
  "tree",
  "cd profiles",
  "cd experience",
  "cat leetcode",
  "cat profiles -r",
  "portfolio",
  "help",
  "clear",
];

function logoImg(platform) {
  const src = LOGOS[platform];
  return src
    ? `<img class="platform-logo" src="${src}" alt="${platform}" width="36" height="36" loading="lazy" />`
    : "";
}

function statItem(label, value) {
  return `<div><div class="stat-label">${label}</div><div class="stat-value">${value ?? "—"}</div></div>`;
}

function numeric(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function profileOrder(platform) {
  return {
    LeetCode: 0,
    Codeforces: 1,
    CodeChef: 2,
    GeeksforGeeks: 3,
  }[platform] ?? 99;
}

function leetcodeChart(p) {
  const easy = numeric(p.easy_solved);
  const medium = numeric(p.medium_solved);
  const hard = numeric(p.hard_solved);
  const total = easy + medium + hard || 1;
  const easyArc = (easy / total) * 360;
  const mediumArc = (medium / total) * 360;
  const chartStyle =
    `background: conic-gradient(` +
    `#6ee7b7 0deg ${easyArc}deg, ` +
    `#f59e0b ${easyArc}deg ${easyArc + mediumArc}deg, ` +
    `#ef4444 ${easyArc + mediumArc}deg 360deg)`;

  return `
    <div class="leetcode-chart-panel">
      <div class="leetcode-donut" style="${chartStyle}">
        <div class="leetcode-donut-hole">
          <span class="leetcode-donut-total">${p.problems_solved}</span>
          <span class="leetcode-donut-label">Solved</span>
        </div>
      </div>
      <div class="leetcode-legend">
        <div class="legend-item"><span class="legend-swatch legend-easy"></span><span>Easy ${p.easy_solved}</span></div>
        <div class="legend-item"><span class="legend-swatch legend-medium"></span><span>Medium ${p.medium_solved}</span></div>
        <div class="legend-item"><span class="legend-swatch legend-hard"></span><span>Hard ${p.hard_solved}</span></div>
      </div>
    </div>
  `;
}

function profileStatsHtml(p) {
  if (p.platform === "LeetCode") {
    return [
      statItem("Total", p.problems_solved),
      statItem("Contest Rating", p.current_rating),
      statItem("Title", p.title),
      statItem("Easy", p.easy_solved),
      statItem("Medium", p.medium_solved),
      statItem("Hard", p.hard_solved),
    ].join("");
  }

  if (p.platform === "Codeforces" || p.platform === "CodeChef") {
    return [
      statItem("Title", p.title),
      statItem("Rating", p.current_rating),
    ].join("");
  }

  if (p.platform === "GeeksforGeeks") {
    return statItem("Questions Solved", p.problems_solved);
  }

  return [
    statItem("Rating", p.current_rating),
    statItem("Peak", p.peak_rating),
    statItem("Solved", p.problems_solved),
    statItem("Contests", p.contests),
  ].join("");
}

function profileCardHtml(p) {
  const isLeetCode = p.platform === "LeetCode";
  const note = p.percentile && p.percentile !== "—" ? `<p class="stat-note">${p.percentile}</p>` : "";

  if (isLeetCode) {
    return `
      <article class="profile-card profile-card-featured">
        <div class="profile-head">
          ${logoImg(p.platform)}
          <div>
            <h3>${p.platform}</h3>
            <p class="handle"><a href="${p.url}" target="_blank" rel="noopener">@${p.handle}</a></p>
          </div>
        </div>
        <div class="leetcode-layout">
          <div>
            <span class="profile-badge">${p.title || p.badge}</span>
            <div class="profile-stats profile-stats-featured">
              ${profileStatsHtml(p)}
            </div>
            ${note}
          </div>
          ${leetcodeChart(p)}
        </div>
      </article>
    `;
  }

  return `
    <article class="profile-card profile-card-compact">
      <div class="profile-head">
        ${logoImg(p.platform)}
        <div>
          <h3>${p.platform}</h3>
          <p class="handle"><a href="${p.url}" target="_blank" rel="noopener">@${p.handle}</a></p>
        </div>
      </div>
      ${p.platform === "GeeksforGeeks" ? "" : `<span class="profile-badge">${p.title || p.badge}</span>`}
      <div class="profile-stats profile-stats-compact">
        ${profileStatsHtml(p)}
      </div>
      ${note}
    </article>
  `;
}

function renderProfiles(data) {
  const { profiles } = data;
  const grid = document.getElementById("profiles-grid");
  const refresh = document.getElementById("profiles-refresh");
  refresh.textContent = "";

  grid.innerHTML = [...profiles]
    .sort((a, b) => profileOrder(a.platform) - profileOrder(b.platform))
    .map(profileCardHtml)
    .join("");

  animateProfileCards();
}

function showLoading() {
  document.getElementById("profiles-grid").innerHTML = `
    <div class="profiles-loading">Fetching live stats from platform APIs…</div>
  `;
}

function showServerRequired() {
  document.getElementById("profiles-grid").innerHTML = `
    <div class="profiles-loading profile-error-box">
      <p>Live stats require the API server.</p>
      <p>Run: <code>cd ~/Projects/mohit-portfolio && python3 server.py</code></p>
      <p>Then open <code>http://localhost:8765</code></p>
    </div>
  `;
}

async function loadProfiles(force = false) {
  showLoading();
  try {
    const url = force ? "/api/profiles?refresh=1" : "/api/profiles";
    const res = await fetch(url);
    if (!res.ok) throw new Error("bad status");
    const data = await res.json();
    renderProfiles(data);
  } catch {
    showServerRequired();
    document.getElementById("profiles-refresh").textContent =
      "No live data — start server.py (opening index.html directly won't fetch APIs)";
  }
}

function showPortfolioMode() {
  document.getElementById("mode-selector")?.classList.add("is-hidden");
  document.getElementById("cli-view")?.classList.add("is-hidden");
  document.getElementById("portfolio-view")?.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "auto" });
  window.requestAnimationFrame(() => {
    playPortfolioIntro();
    refreshScrollAnimations();
  });
}

function showCliMode() {
  document.getElementById("mode-selector")?.classList.add("is-hidden");
  document.getElementById("portfolio-view")?.classList.add("is-hidden");
  document.getElementById("cli-view")?.classList.remove("is-hidden");
  updateCliPrompt();
  window.scrollTo({ top: 0, behavior: "auto" });
  playTerminalTick("mode");
  void ensureCliBootSequence().then(() => {
    document.getElementById("cli-input")?.focus();
  });
  window.requestAnimationFrame(() => {
    playCliIntro();
    refreshScrollAnimations();
  });
}

function scrollCliOutput() {
  const output = document.getElementById("cli-output");
  if (output) output.scrollTop = output.scrollHeight;
}

function createCliLine(className = "") {
  const output = document.getElementById("cli-output");
  if (!output) return null;
  const line = document.createElement("pre");
  line.className = `cli-line ${className}`.trim();
  output.appendChild(line);
  scrollCliOutput();
  return line;
}

function appendCliLine(text, className = "") {
  const line = createCliLine(className);
  if (!line) return null;
  line.textContent = text;
  scrollCliOutput();
  return line;
}

function clearCliOutput() {
  const output = document.getElementById("cli-output");
  if (output) output.innerHTML = "";
}

function normalizeName(name) {
  return CLI_ALIASES[name] || name;
}

function getNode(pathParts) {
  let node = CLI_FS;
  for (const part of pathParts) {
    if (!node.children) return null;
    node = node.children[normalizeName(part)];
    if (!node) return null;
  }
  return node;
}

function currentCliNode() {
  return getNode(state.cliPath);
}

function cliPathLabel() {
  return state.cliPath.length ? `~/${state.cliPath.join("/")}` : "~";
}

function updateCliPrompt() {
  const label = document.getElementById("cli-path");
  if (label) label.textContent = cliPathLabel();
}

function updateCliSuggestion(rawInput = "") {
  const suggestion = document.getElementById("cli-suggestion");
  if (!suggestion) return;
  const input = rawInput.trim().toLowerCase();
  const matches = CLI_SUGGESTIONS.filter((item) => item.startsWith(input)).slice(0, 4);
  const list = (matches.length ? matches : CLI_SUGGESTIONS.slice(0, 4)).join("  ·  ");
  suggestion.textContent = `Suggestions: ${list}`;
}

function listNode(node) {
  return Object.keys(node.children || {}).join("  ");
}

function renderTreeNode(name, node, depth = 0) {
  const indent = depth === 0 ? "" : `${"  ".repeat(depth - 1)}- `;
  if (node.type === "file") {
    return `${indent}${name}`;
  }
  const lines = [`${indent}${name}/`];
  for (const [childName, childNode] of Object.entries(node.children || {})) {
    lines.push(renderTreeNode(childName, childNode, depth + 1));
  }
  return lines.join("\n");
}

function renderRecursiveNode(name, node, depth = 0) {
  const indent = "  ".repeat(depth);
  if (node.type === "file") {
    return `${indent}${name}\n${node.content
      .split("\n")
      .map((line) => `${indent}  ${line}`)
      .join("\n")}`;
  }

  const lines = [`${indent}${name}/`];
  if (node.summary) {
    lines.push(`${indent}  ${node.summary}`);
  }
  for (const [childName, childNode] of Object.entries(node.children || {})) {
    lines.push(renderRecursiveNode(childName, childNode, depth + 1));
  }
  return lines.join("\n");
}

function catNode(name, recursive = false) {
  const current = currentCliNode();
  if (!current?.children) return null;
  const targetName = normalizeName(name);
  const node = current.children[targetName];
  if (!node) return null;
  if (recursive) return renderRecursiveNode(targetName, node);
  if (node.type === "file") return node.content;
  const children = listNode(node);
  return `${node.summary || "Directory"}\nContents: ${children}`;
}

function cliHelpText() {
  return [
    "Commands:",
    "  ls            list items in the current directory",
    "  ls -r         recursively list the current directory",
    "  tree          print a tree view of the current directory",
    "  cd <name>     move into a section",
    "  cd ..         move up one level",
    "  cat <name>    print a file or section summary",
    "  cat <name> -r recursively print everything inside a section",
    "  pwd           print current path",
    "  clear         clear terminal output",
    "  help          show this help text",
    "  portfolio     switch from CLI to portfolio view",
  ].join("\n");
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function queueCliTask(task) {
  const nextRun = state.cliTypingQueue.then(() => task());
  state.cliTypingQueue = nextRun.catch((error) => {
    console.error("CLI queue error", error);
  });
  return nextRun;
}

function ensureCliBootSequence() {
  if (state.cliBootSequencePlayed) {
    return Promise.resolve();
  }

  if (state.cliBootSequencePromise) {
    return state.cliBootSequencePromise;
  }

  state.cliBootSequencePromise = queueCliTask(async () => {
    if (state.cliBootSequencePlayed) {
      return;
    }

    await playCliBootSequence();
    state.cliBootSequencePlayed = true;
  }).finally(() => {
    state.cliBootSequencePromise = null;
  });

  return state.cliBootSequencePromise;
}

function cliToneClass(tone) {
  if (tone === "accent") return "cli-line-accent";
  if (tone === "error") return "cli-line-error";
  if (tone === "command") return "cli-line-command";
  return "";
}

function cliToneAudio(tone) {
  if (tone === "accent") return "accent";
  if (tone === "error") return "error";
  return "output";
}

async function typeCliLine(text, tone = "normal") {
  const line = createCliLine(cliToneClass(tone));
  if (!line) return;

  playTerminalTick(cliToneAudio(tone));

  if (!text || shouldReduceMotion()) {
    line.textContent = text;
    scrollCliOutput();
    return;
  }

  line.classList.add("is-typing");
  const targetSteps = Math.min(28, Math.max(6, Math.ceil(text.length / 8)));
  const chunkSize = Math.max(1, Math.ceil(text.length / targetSteps));
  const frameDelay = text.length > 180 ? 8 : 14;

  for (let index = chunkSize; index < text.length + chunkSize; index += chunkSize) {
    line.textContent = text.slice(0, index);
    scrollCliOutput();
    await wait(frameDelay);
  }

  line.classList.remove("is-typing");
}

async function playCliBootSequence() {
  clearCliOutput();
  const current = currentCliNode() || CLI_FS;
  await typeCliLine("Booting portfolio terminal...", "accent");
  await typeCliLine("Mounting sections: education  profiles  experience  skills  projects");
  await typeCliLine(`Current path: ${cliPathLabel()}`);
  await typeCliLine("Type `help` to see available commands.", "accent");
  await typeCliLine(listNode(current));
  updateCliSuggestion("");
}

async function handleCliCommand(rawInput) {
  const input = rawInput.trim();
  appendCliLine(`mohit@portfolio:${cliPathLabel()}$ ${input}`, "cli-line-command");

  if (!input) return;
  if (input === "help") {
    await typeCliLine(cliHelpText());
    return;
  }
  if (input === "clear") {
    clearCliOutput();
    return;
  }
  if (input === "pwd") {
    await typeCliLine(cliPathLabel(), "accent");
    return;
  }
  if (input === "tree") {
    const current = currentCliNode();
    await typeCliLine(renderTreeNode(state.cliPath[state.cliPath.length - 1] || "~", current), "accent");
    return;
  }
  if (input === "ls") {
    await typeCliLine(listNode(currentCliNode()), "accent");
    return;
  }
  if (input === "ls -r") {
    const current = currentCliNode();
    await typeCliLine(renderRecursiveNode(state.cliPath[state.cliPath.length - 1] || "~", current), "accent");
    return;
  }
  if (input === "portfolio") {
    showPortfolioMode();
    return;
  }
  if (input === "cd.." || input === "cd ..") {
    if (state.cliPath.length) state.cliPath.pop();
    updateCliPrompt();
    return;
  }
  if (input.startsWith("cd ")) {
    const target = normalizeName(input.slice(3).trim());
    const current = currentCliNode();
    const next = current?.children?.[target];
    if (!next) {
      await typeCliLine(`cd: no such directory: ${target}`, "error");
      return;
    }
    if (next.type !== "dir") {
      await typeCliLine(`cd: not a directory: ${target}`, "error");
      return;
    }
    state.cliPath.push(target);
    updateCliPrompt();
    return;
  }
  if (input.startsWith("cat ")) {
    const tokens = input.slice(4).trim().split(/\s+/).filter(Boolean);
    const recursive = tokens.includes("-r");
    const target = tokens.find((token) => token !== "-r");
    if (!target) {
      await typeCliLine("cat: missing file or section name", "error");
      return;
    }
    const output = catNode(target, recursive);
    if (!output) {
      await typeCliLine(`cat: no such file or section: ${target}`, "error");
      return;
    }
    await typeCliLine(output);
    return;
  }

  await typeCliLine(`command not found: ${input}`, "error");
}

function setupModeSwitching() {
  document.getElementById("enter-portfolio")?.addEventListener("click", () => {
    showPortfolioMode();
    loadProfiles();
  });

  document.getElementById("enter-cli")?.addEventListener("click", () => {
    showCliMode();
  });

  document.getElementById("launch-cli-btn")?.addEventListener("click", () => {
    showCliMode();
  });

  document.getElementById("cli-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("cli-input");
    if (!input) return;
    const value = input.value;
    if (value.trim()) {
      playTerminalTick("submit");
    }
    void queueCliTask(() => handleCliCommand(value));
    input.value = "";
    updateCliSuggestion("");
  });

  document.getElementById("cli-input")?.addEventListener("input", (event) => {
    updateCliSuggestion(event.target.value);
  });
}

function initApp() {
  setupModeSwitching();
  setupMotionReadyState();
  initTerminalAudio();
  bootstrapGsap();
}

initApp();
