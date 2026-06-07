const LOGOS = {
  LeetCode: "https://cdn.simpleicons.org/leetcode/FFA116",
  Codeforces: "https://cdn.simpleicons.org/codeforces/1F8ACB",
  CodeChef: "https://cdn.simpleicons.org/codechef/5B4638",
  GeeksforGeeks: "https://cdn.simpleicons.org/geeksforgeeks/2F8D46",
};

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

loadProfiles();
