class Solution:
    def countPalindromicSubsequences(self, s: str) -> int:
        n = len(s)
        MOD = 10**9 + 7
        dp = [[0] * n for _ in range(n)]
        previous_same = [-1] * n
        next_same = [n] * n
        last_seen = {}
        for i, char in enumerate(s):
            dp[i][i] = 1
            if char in last_seen:
                previous = last_seen[char]
                previous_same[i] = previous
                next_same[previous] = i
            last_seen[char] = i

        for length in range(2, n + 1):
            for i in range(0, n - length + 1):
                j = i + length - 1
                if s[i] == s[j]:
                    # The endpoints match, so these lookups also cover an empty interior.
                    lo, hi = next_same[i], previous_same[j]
                    if lo > hi:
                        dp[i][j] = 2 * dp[i + 1][j - 1] + 2
                    elif lo == hi:
                        dp[i][j] = 2 * dp[i + 1][j - 1] + 1
                    else:
                        dp[i][j] = 2 * dp[i + 1][j - 1] - dp[lo + 1][hi - 1]
                else:
                    dp[i][j] = dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1]
                dp[i][j] %= MOD

        return dp[0][n - 1] % MOD
