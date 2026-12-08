class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        if len(word2) > len(word1):
            word1, word2 = word2, word1
        dp = [0] * (len(word2) + 1)

        for char in word1:
            diagonal = 0
            for j, other in enumerate(word2, start=1):
                above = dp[j]
                dp[j] = diagonal + 1 if char == other else max(above, dp[j - 1])
                diagonal = above

        return len(word1) + len(word2) - 2 * dp[-1]
