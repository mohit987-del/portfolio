#!/usr/bin/env python3
"""Quick check — run this to see if live APIs work on your machine."""
import server

result = server.get_profiles(force=True)
print(f"\n{result['live_count']}/{result['total_count']} platforms returned live data\n")
for p in result["profiles"]:
    icon = "✓" if p["status"] == "ok" else "✗"
    print(f"{icon} {p['platform']}")
    print(f"   rating={p['current_rating']}  solved={p['problems_solved']}  contests={p['contests']}")
    print(f"   source={p['source_type']}  status={p['status']}")
    if p.get("error"):
        print(f"   error: {p['error'][:200]}")
    print()
