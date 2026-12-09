from typing import List


class Solution:
    def minPathSum(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        lines = grid if cols <= rows else zip(*grid)
        costs = [float("inf")] * (min(rows, cols) + 1)
        costs[1] = 0

        for line in lines:
            for j, value in enumerate(line, 1):
                costs[j] = value + min(costs[j], costs[j - 1])

        return costs[-1]
