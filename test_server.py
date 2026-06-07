import unittest
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
from unittest.mock import patch

import server

ROOT = Path(__file__).parent


def load_module(path: Path, name: str):
    spec = spec_from_file_location(name, path)
    module = module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


class ServerFetchTests(unittest.TestCase):
    def test_shared_service_fetch_leetcode_prefers_official_graphql(self):
        service = load_module(ROOT / "profiles_service.py", "profiles_service_for_leetcode_test")
        calls = []

        def fake_fetch_json(url, method="GET", data=None, headers=None):
            calls.append(url)
            if url == "https://leetcode.com/graphql":
                return {
                    "data": {
                        "matchedUser": {
                            "submitStatsGlobal": {
                                "acSubmissionNum": [
                                    {"difficulty": "All", "count": 999},
                                    {"difficulty": "Easy", "count": 100},
                                    {"difficulty": "Medium", "count": 50},
                                    {"difficulty": "Hard", "count": 10},
                                ]
                            },
                            "contestBadge": {"name": "Knight"},
                            "profile": {"ranking": 12345},
                        },
                        "userContestRanking": {
                            "attendedContestsCount": 20,
                            "rating": 2100,
                        },
                    }
                }
            raise AssertionError(f"unexpected fallback: {url}")

        with patch.object(service, "fetch_json", side_effect=fake_fetch_json):
            profile = service.fetch_leetcode()

        self.assertEqual(calls[0], "https://leetcode.com/graphql")
        self.assertEqual(profile["status"], "ok")
        self.assertEqual(profile["current_rating"], "2100")
        self.assertEqual(profile["problems_solved"], "999")
        self.assertEqual(profile["easy_solved"], "100")
        self.assertEqual(profile["medium_solved"], "50")
        self.assertEqual(profile["hard_solved"], "10")
        self.assertEqual(profile["title"], "Knight")

    def test_shared_service_fetch_gfg_returns_hardcoded_solved_count(self):
        service = load_module(ROOT / "profiles_service.py", "profiles_service_for_gfg_test")
        with patch.object(service, "fetch_json", side_effect=AssertionError("network not expected")):
            with patch.object(service, "fetch_text", side_effect=AssertionError("network not expected")):
                profile = service.fetch_gfg()

        self.assertEqual(profile["status"], "ok")
        self.assertEqual(profile["source_type"], "hardcoded")
        self.assertEqual(profile["problems_solved"], "721")
        self.assertEqual(profile["current_rating"], "—")
        self.assertEqual(profile["title"], "—")

    def test_shared_service_fetch_codechef_returns_hardcoded_title_and_rating(self):
        service = load_module(ROOT / "profiles_service.py", "profiles_service_for_codechef_test")
        with patch.object(service, "fetch_json", side_effect=AssertionError("network not expected")):
            with patch.object(service, "fetch_text", side_effect=AssertionError("network not expected")):
                profile = service.fetch_codechef()

        self.assertEqual(profile["status"], "ok")
        self.assertEqual(profile["source_type"], "hardcoded")
        self.assertEqual(profile["current_rating"], "1902")
        self.assertEqual(profile["title"], "4-Star")

    def test_server_uses_shared_get_profiles(self):
        self.assertTrue(hasattr(server, "get_profiles"))
        self.assertEqual(server.get_profiles.__module__, "profiles_service")

    def test_vercel_api_route_exists_and_uses_shared_get_profiles(self):
        route = load_module(ROOT / "api" / "profiles.py", "vercel_profiles_route")
        self.assertTrue(hasattr(route, "handler"))
        self.assertTrue(hasattr(route, "get_profiles"))
        self.assertEqual(route.get_profiles.__module__, "profiles_service")


if __name__ == "__main__":
    unittest.main()
