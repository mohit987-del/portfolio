import unittest
from unittest.mock import patch

import server


class ServerFetchTests(unittest.TestCase):
    def test_fetch_leetcode_prefers_official_graphql(self):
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

        with patch("server.fetch_json", side_effect=fake_fetch_json):
            profile = server.fetch_leetcode()

        self.assertEqual(calls[0], "https://leetcode.com/graphql")
        self.assertEqual(profile["status"], "ok")
        self.assertEqual(profile["current_rating"], "2100")
        self.assertEqual(profile["problems_solved"], "999")
        self.assertEqual(profile["easy_solved"], "100")
        self.assertEqual(profile["medium_solved"], "50")
        self.assertEqual(profile["hard_solved"], "10")
        self.assertEqual(profile["title"], "Knight")

    def test_fetch_gfg_returns_hardcoded_solved_count(self):
        with patch("server.fetch_json", side_effect=AssertionError("network not expected")):
            with patch("server.fetch_text", side_effect=AssertionError("network not expected")):
                profile = server.fetch_gfg()

        self.assertEqual(profile["status"], "ok")
        self.assertEqual(profile["source_type"], "hardcoded")
        self.assertEqual(profile["problems_solved"], "721")
        self.assertEqual(profile["current_rating"], "—")
        self.assertEqual(profile["title"], "—")

    def test_fetch_codechef_returns_hardcoded_title_and_rating(self):
        with patch("server.fetch_json", side_effect=AssertionError("network not expected")):
            with patch("server.fetch_text", side_effect=AssertionError("network not expected")):
                profile = server.fetch_codechef()

        self.assertEqual(profile["status"], "ok")
        self.assertEqual(profile["source_type"], "hardcoded")
        self.assertEqual(profile["current_rating"], "1902")
        self.assertEqual(profile["title"], "4-Star")


if __name__ == "__main__":
    unittest.main()
