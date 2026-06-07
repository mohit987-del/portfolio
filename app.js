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
};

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
}

function showCliMode() {
  document.getElementById("mode-selector")?.classList.add("is-hidden");
  document.getElementById("portfolio-view")?.classList.add("is-hidden");
  document.getElementById("cli-view")?.classList.remove("is-hidden");
  updateCliPrompt();
  document.getElementById("cli-input")?.focus();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function appendCliLine(text, className = "") {
  const output = document.getElementById("cli-output");
  if (!output) return;
  const line = document.createElement("pre");
  line.className = `cli-line ${className}`.trim();
  line.textContent = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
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

function bootCli() {
  clearCliOutput();
  appendCliLine("Portfolio CLI ready.", "cli-line-accent");
  appendCliLine("Type `help` to see available commands.");
  appendCliLine(`Current path: ${cliPathLabel()}`);
  appendCliLine(listNode(CLI_FS));
  updateCliSuggestion("");
}

function handleCliCommand(rawInput) {
  const input = rawInput.trim();
  appendCliLine(`mohit@portfolio:${cliPathLabel()}$ ${input}`, "cli-line-command");

  if (!input) return;
  if (input === "help") {
    appendCliLine(cliHelpText());
    return;
  }
  if (input === "clear") {
    clearCliOutput();
    return;
  }
  if (input === "pwd") {
    appendCliLine(cliPathLabel(), "cli-line-accent");
    return;
  }
  if (input === "tree") {
    const current = currentCliNode();
    appendCliLine(renderTreeNode(state.cliPath[state.cliPath.length - 1] || "~", current), "cli-line-accent");
    return;
  }
  if (input === "ls") {
    appendCliLine(listNode(currentCliNode()), "cli-line-accent");
    return;
  }
  if (input === "ls -r") {
    const current = currentCliNode();
    appendCliLine(renderRecursiveNode(state.cliPath[state.cliPath.length - 1] || "~", current), "cli-line-accent");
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
      appendCliLine(`cd: no such directory: ${target}`, "cli-line-error");
      return;
    }
    if (next.type !== "dir") {
      appendCliLine(`cd: not a directory: ${target}`, "cli-line-error");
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
      appendCliLine("cat: missing file or section name", "cli-line-error");
      return;
    }
    const output = catNode(target, recursive);
    if (!output) {
      appendCliLine(`cat: no such file or section: ${target}`, "cli-line-error");
      return;
    }
    appendCliLine(output);
    return;
  }

  appendCliLine(`command not found: ${input}`, "cli-line-error");
}

function setupModeSwitching() {
  document.getElementById("enter-portfolio")?.addEventListener("click", () => {
    showPortfolioMode();
    loadProfiles();
  });

  document.getElementById("enter-cli")?.addEventListener("click", () => {
    showCliMode();
    bootCli();
  });

  document.getElementById("launch-cli-btn")?.addEventListener("click", () => {
    showCliMode();
    if (!document.getElementById("cli-output")?.childElementCount) {
      bootCli();
    }
  });

  document.getElementById("cli-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("cli-input");
    if (!input) return;
    const value = input.value;
    handleCliCommand(value);
    input.value = "";
    updateCliSuggestion("");
  });

  document.getElementById("cli-input")?.addEventListener("input", (event) => {
    updateCliSuggestion(event.target.value);
  });
}

setupModeSwitching();
