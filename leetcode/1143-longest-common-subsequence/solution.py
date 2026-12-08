class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        if len(text2) > len(text1):
            text1, text2 = text2, text1
        dp = [0] * (len(text2) + 1)

        for char in text1:
            diagonal = 0
            for j, other in enumerate(text2, start=1):
                above = dp[j]
                if char == other:
                    dp[j] = diagonal + 1
                else:
                    dp[j] = max(above, dp[j - 1])
                diagonal = above

        return dp[-1]
