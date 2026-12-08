class Solution:
    def minInsertions(self, s: str) -> int:
        if not s:
            return 0

        dp = [0] * len(s)
        for left in range(len(s) - 2, -1, -1):
            inner = 0
            for right in range(left + 1, len(s)):
                below = dp[right]
                dp[right] = inner if s[left] == s[right] else 1 + min(below, dp[right - 1])
                inner = below

        return dp[-1]
