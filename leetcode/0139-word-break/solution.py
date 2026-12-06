from typing import List


class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> bool:
        words = set(wordDict)
        lengths = sorted({len(word) for word in words if word})
        n = len(s)
        dp = [False] * (n + 1)
        dp[0] = True  # empty prefix is trivially "breakable"

        for i in range(1, n + 1):
            for length in lengths:
                start = i - length
                if start < 0:
                    break
                if dp[start] and s[start:i] in words:
                    dp[i] = True
                    break

        return dp[n]
