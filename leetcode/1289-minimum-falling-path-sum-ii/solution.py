from typing import List


class Solution:
    def minFallingPathSum(self, grid: List[List[int]]) -> int:
        first = second = 0
        first_col = -1
        for row in grid:
            next_first = next_second = float("inf")
            next_first_col = -1
            for col, value in enumerate(row):
                cost = value + (second if col == first_col else first)
                if cost < next_first:
                    next_second = next_first
                    next_first, next_first_col = cost, col
                elif cost < next_second:
                    next_second = cost
            first, second, first_col = next_first, next_second, next_first_col
        return first
