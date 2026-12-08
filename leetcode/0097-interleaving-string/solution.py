class Solution:
    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:
        if len(s1) + len(s2) != len(s3):
            return False
        if len(s2) > len(s1):
            s1, s2 = s2, s1

        dp = [False] * (len(s2) + 1)
        dp[0] = True
        for j, char in enumerate(s2, start=1):
            dp[j] = dp[j - 1] and char == s3[j - 1]

        for i, first in enumerate(s1, start=1):
            dp[0] = dp[0] and first == s3[i - 1]
            for j, second in enumerate(s2, start=1):
                target = s3[i + j - 1]
                dp[j] = (dp[j] and first == target) or (dp[j - 1] and second == target)

        return dp[-1]
