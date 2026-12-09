from functools import cache
from typing import List


class Solution:
    def uniquePathsIII(self, grid: List[List[int]]) -> int:
        cells = {}
        for row, values in enumerate(grid):
            for col, value in enumerate(values):
                if value == -1:
                    continue
                cell = len(cells)
                cells[row, col] = cell
                if value == 1:
                    start = cell
                elif value == 2:
                    finish = cell

        neighbors = [0] * len(cells)
        for (row, col), cell in cells.items():
            for point in ((row - 1, col), (row + 1, col), (row, col - 1), (row, col + 1)):
                neighbor = cells.get(point)
                if neighbor is not None:
                    neighbors[cell] |= 1 << neighbor

        @cache
        def count(cell: int, remaining: int) -> int:
            if cell == finish:
                return int(remaining == 0)

            choices = neighbors[cell] & remaining
            total = 0
            while choices:
                step = choices & -choices
                choices ^= step
                total += count(step.bit_length() - 1, remaining ^ step)
            return total

        remaining = ((1 << len(cells)) - 1) ^ (1 << start)
        return count(start, remaining)
