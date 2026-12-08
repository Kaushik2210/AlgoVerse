class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        if len(word2) > len(word1):
            word1, word2 = word2, word1
        dp = list(range(len(word2) + 1))

        for i, char in enumerate(word1, start=1):
            diagonal = dp[0]
            dp[0] = i
            for j, other in enumerate(word2, start=1):
                above = dp[j]
                if char == other:
                    dp[j] = diagonal
                else:
                    dp[j] = 1 + min(diagonal, above, dp[j - 1])
                diagonal = above

        return dp[-1]
