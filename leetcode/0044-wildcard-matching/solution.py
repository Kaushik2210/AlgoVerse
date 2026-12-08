class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        dp = [False] * (len(p) + 1)
        dp[0] = True
        for j, token in enumerate(p, start=1):
            if token != "*":
                break
            dp[j] = True

        for char in s:
            diagonal = dp[0]
            dp[0] = False
            for j, token in enumerate(p, start=1):
                above = dp[j]
                if token == "*":
                    dp[j] = dp[j - 1] or above
                else:
                    dp[j] = diagonal and (token == "?" or token == char)
                diagonal = above

        return dp[-1]
