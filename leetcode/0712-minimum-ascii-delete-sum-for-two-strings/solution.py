class Solution:
    def minimumDeleteSum(self, s1: str, s2: str) -> int:
        if len(s2) > len(s1):
            s1, s2 = s2, s1

        dp = [0] * (len(s2) + 1)
        for j, char in enumerate(s2, start=1):
            dp[j] = dp[j - 1] + ord(char)

        for char in s1:
            cost = ord(char)
            diagonal = dp[0]
            dp[0] += cost
            for j, other in enumerate(s2, start=1):
                above = dp[j]
                dp[j] = diagonal if char == other else min(above + cost, dp[j - 1] + ord(other))
                diagonal = above

        return dp[-1]
