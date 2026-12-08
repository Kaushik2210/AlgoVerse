class Solution:
    def numDistinct(self, s: str, t: str) -> int:
        n = len(t)
        if n > len(s):
            return 0
        dp = [1] + [0] * n

        for seen, char in enumerate(s, start=1):
            for j in range(min(seen, n), 0, -1):
                if char == t[j - 1]:
                    dp[j] += dp[j - 1]

        return dp[n]
