class Solution:
    def longestPalindromeSubseq(self, s: str) -> int:
        n = len(s)
        if n == 0:
            return 0

        dp = [0] * n
        for left in range(n - 1, -1, -1):
            dp[left] = 1
            inner = 0
            for right in range(left + 1, n):
                below = dp[right]
                if s[left] == s[right]:
                    dp[right] = inner + 2
                else:
                    dp[right] = max(below, dp[right - 1])
                # This value becomes the inner interval at the next column.
                inner = below

        return dp[-1]
