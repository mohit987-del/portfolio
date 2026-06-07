from __future__ import annotations

import json
import re
import threading
import time
import urllib.request
from datetime import datetime, timezone

CACHE_TTL = 30 * 60

HANDLES = {
    "LeetCode": {
        "platform": "LeetCode",
        "handle": "ks811489",
        "url": "https://leetcode.com/u/ks811489",
    },
    "Codeforces": {
        "platform": "Codeforces",
        "handle": "mohit1510",
        "url": "https://codeforces.com/profile/mohit1510",
    },
    "CodeChef": {
        "platform": "CodeChef",
        "handle": "mohit1510",
        "url": "https://www.codechef.com/users/mohit1510",
    },
    "GeeksforGeeks": {
        "platform": "GeeksforGeeks",
        "handle": "ks811489",
        "url": "https://www.geeksforgeeks.org/profile/ks811489",
    },
}

_cache: dict | None = None
_cache_at = 0.0
_lock = threading.Lock()


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")


def fetch_json(url: str, method: str = "GET", data: dict | None = None, headers: dict | None = None) -> dict:
    req_headers = {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
        "Accept": "application/json",
    }
    if headers:
        req_headers.update(headers)
    body = json.dumps(data).encode() if data is not None else None
    if body:
        req_headers.setdefault("Content-Type", "application/json")
    req = urllib.request.Request(url, data=body, headers=req_headers, method=method)
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode())


def fetch_text(url: str) -> str:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read().decode(errors="ignore")


def extract_first_int(text: str, patterns: list[str]) -> int | None:
    for pattern in patterns:
        match = re.search(pattern, text, re.I | re.S)
        if match:
            return int(match.group(1))
    return None


def empty_stats() -> dict:
    return {
        "badge": "—",
        "title": "—",
        "current_rating": "—",
        "peak_rating": "—",
        "problems_solved": "—",
        "easy_solved": "—",
        "medium_solved": "—",
        "hard_solved": "—",
        "contests": "—",
        "percentile": "—",
    }


def make_profile(platform: str, stats: dict, source_type: str, status: str, error: str | None = None) -> dict:
    out = {**HANDLES[platform], **empty_stats(), **stats}
    out["last_updated"] = now_iso()
    out["source_type"] = source_type
    out["status"] = status
    if error:
        out["error"] = error
    return out


def fetch_leetcode() -> dict:
    errors = []

    try:
        query = """
        query($username: String!) {
          matchedUser(username: $username) {
            submitStatsGlobal { acSubmissionNum { difficulty count } }
            contestBadge { name }
            profile { ranking }
          }
          userContestRanking(username: $username) { attendedContestsCount rating }
        }"""
        data = fetch_json(
            "https://leetcode.com/graphql",
            method="POST",
            data={"query": query, "variables": {"username": "ks811489"}},
            headers={"Referer": "https://leetcode.com", "Origin": "https://leetcode.com"},
        )
        user = (data.get("data") or {}).get("matchedUser") or {}
        contest = (data.get("data") or {}).get("userContestRanking") or {}
        stats = user.get("submitStatsGlobal", {}).get("acSubmissionNum", [])
        difficulty_counts = {
            item.get("difficulty"): item.get("count", 0)
            for item in stats
            if item.get("difficulty")
        }
        solved = difficulty_counts.get("All", 0)
        ranking = (user.get("profile") or {}).get("ranking")
        rating = contest.get("rating")
        title = (user.get("contestBadge") or {}).get("name") or "—"
        return make_profile(
            "LeetCode",
            {
                "badge": title,
                "title": title,
                "current_rating": str(int(rating)) if rating else "—",
                "peak_rating": str(int(rating)) if rating else "—",
                "problems_solved": str(solved),
                "easy_solved": str(difficulty_counts.get("Easy", "—")),
                "medium_solved": str(difficulty_counts.get("Medium", "—")),
                "hard_solved": str(difficulty_counts.get("Hard", "—")),
                "contests": str(contest.get("attendedContestsCount", "—")),
                "percentile": f"Global rank ~{int(ranking):,}" if ranking else "—",
            },
            "api",
            "ok",
        )
    except Exception as e:
        errors.append(f"graphql: {e}")

    try:
        data = fetch_json("https://alfa-leetcode-api.onrender.com/ks811489")
        solved = data.get("totalSolved")
        ranking = data.get("ranking")
        contests = data.get("contestAttend") or data.get("attendedContestsCount")
        rating = data.get("rating") or data.get("contestRating")
        badge = data.get("contestBadge") or data.get("badge") or "—"
        return make_profile(
            "LeetCode",
            {
                "badge": str(badge),
                "current_rating": str(int(rating)) if rating else "—",
                "peak_rating": str(int(data.get("contestRating") or rating or 0)) if (data.get("contestRating") or rating) else "—",
                "problems_solved": str(solved) if solved is not None else "—",
                "contests": str(contests) if contests is not None else "—",
                "percentile": f"Global rank ~{int(ranking):,}" if ranking else "—",
            },
            "api",
            "ok",
        )
    except Exception as e:
        errors.append(f"alfa-api: {e}")

    try:
        data = fetch_json("https://leetcode-stats-api.herokuapp.com/ks811489")
        return make_profile(
            "LeetCode",
            {
                "badge": str(data.get("contestBadge") or "—"),
                "current_rating": str(data.get("rating") or "—"),
                "peak_rating": str(data.get("contestRating") or data.get("rating") or "—"),
                "problems_solved": str(data.get("totalSolved") or "—"),
                "contests": str(data.get("contestAttend") or "—"),
                "percentile": "—",
            },
            "api",
            "ok",
        )
    except Exception as e:
        errors.append(f"stats-api: {e}")

    return make_profile("LeetCode", {}, "none", "error", "; ".join(errors))


def fetch_codeforces() -> dict:
    info = fetch_json("https://codeforces.com/api/user.info?handles=mohit1510")
    user = info["result"][0]
    contests = "—"
    try:
        ratings = fetch_json("https://codeforces.com/api/user.rating?handle=mohit1510")
        contests = str(len(ratings.get("result", [])))
    except Exception:
        pass
    rank = (user.get("rank") or "unrated").replace("_", " ").title()
    max_r = user.get("maxRating")
    cur_r = user.get("rating")
    return make_profile(
        "Codeforces",
        {
            "badge": rank,
            "title": rank,
            "current_rating": str(cur_r) if cur_r else "Unrated",
            "peak_rating": str(max_r) if max_r else "—",
            "problems_solved": "—",
            "contests": contests,
            "percentile": f"Max {max_r} · {rank}" if max_r else rank,
        },
        "api",
        "ok",
    )


def fetch_codechef() -> dict:
    return make_profile(
        "CodeChef",
        {
            "badge": "4-Star",
            "title": "4-Star",
            "current_rating": "1902",
            "peak_rating": "1902",
            "percentile": "4-Star",
        },
        "hardcoded",
        "ok",
    )


def fetch_gfg() -> dict:
    return make_profile(
        "GeeksforGeeks",
        {
            "title": "—",
            "problems_solved": "721",
        },
        "hardcoded",
        "ok",
    )


def safe_fetch(name: str, fn) -> dict:
    try:
        return fn()
    except Exception as e:
        return make_profile(name, {}, "none", "error", str(e))


def get_profiles(force: bool = False) -> dict:
    global _cache, _cache_at
    with _lock:
        if not force and _cache and (time.time() - _cache_at) < CACHE_TTL:
            return _cache

        profiles = [
            safe_fetch("LeetCode", fetch_leetcode),
            safe_fetch("Codeforces", fetch_codeforces),
            safe_fetch("CodeChef", fetch_codechef),
            safe_fetch("GeeksforGeeks", fetch_gfg),
        ]
        live = sum(1 for p in profiles if p["status"] == "ok")
        _cache = {
            "last_refreshed": now_iso(),
            "live_count": live,
            "total_count": len(profiles),
            "profiles": profiles,
        }
        _cache_at = time.time()
        return _cache
