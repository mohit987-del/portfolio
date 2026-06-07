#!/usr/bin/env python3
"""Serves portfolio + live coding profile stats."""

from __future__ import annotations

import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from profiles_service import (
    fetch_codechef,
    fetch_codeforces,
    fetch_gfg,
    fetch_json,
    fetch_leetcode,
    fetch_text,
    get_profiles,
)

ROOT = Path(__file__).parent


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/profiles":
            force = parse_qs(parsed.query).get("refresh", ["0"])[0] == "1"
            payload = get_profiles(force=force)
            body = json.dumps(payload).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
            return
        return super().do_GET()


class ReuseHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8765"))
    server = ReuseHTTPServer(("127.0.0.1", port), Handler)
    print(f"Portfolio: http://localhost:{port}")
    print(f"Live API:  http://localhost:{port}/api/profiles")
    result = get_profiles(force=True)
    print(f"Fetched {result['live_count']}/{result['total_count']} platforms live")
    for p in result["profiles"]:
        mark = "OK" if p["status"] == "ok" else "FAIL"
        print(f"  [{mark}] {p['platform']}: rating={p['current_rating']} solved={p['problems_solved']} ({p['source_type']})")
        if p.get("error"):
            print(f"         {p['error'][:120]}")
    server.serve_forever()
