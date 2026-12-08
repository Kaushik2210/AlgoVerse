class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        dp = [False] * (len(p) + 1)
        dp[0] = True
        for j in range(2, len(dp)):
            if p[j - 1] == "*":
                dp[j] = dp[j - 2]

        for char in s:
            diagonal = dp[0]
            dp[0] = False
            for j, token in enumerate(p, start=1):
                above = dp[j]
                if token == "*":
                    atom = p[j - 2]
                    dp[j] = dp[j - 2] or (above and (atom == "." or atom == char))
                else:
                    dp[j] = diagonal and (token == "." or token == char)
                diagonal = above

        return dp[-1]
