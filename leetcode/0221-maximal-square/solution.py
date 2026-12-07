from typing import List


class Solution:
    def maximalSquare(self, matrix: List[List[str]]) -> int:
        if not matrix or not matrix[0]:
            return 0

        dp = [0] * (len(matrix[0]) + 1)
        best = 0

        for row in matrix:
            upper_left = 0
            for column, value in enumerate(row, start=1):
                above = dp[column]
                if value == "1":
                    dp[column] = 1 + min(above, dp[column - 1], upper_left)
                    best = max(best, dp[column])
                else:
                    dp[column] = 0
                upper_left = above

        return best * best
