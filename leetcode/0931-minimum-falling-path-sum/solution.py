from typing import List


class Solution:
    def minFallingPathSum(self, matrix: List[List[int]]) -> int:
        n = len(matrix)
        costs = [0] * n
        missing = float("inf")

        for row in matrix:
            upper_left = missing
            for col, value in enumerate(row):
                above = costs[col]
                upper_right = costs[col + 1] if col + 1 < n else missing
                costs[col] = value + min(upper_left, above, upper_right)
                upper_left = above

        return min(costs)
