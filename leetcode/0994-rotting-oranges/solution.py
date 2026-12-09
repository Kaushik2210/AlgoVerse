from collections import deque
from typing import List


class Solution:
    def orangesRotting(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        fresh = 0
        sources = deque()
        for r, row in enumerate(grid):
            for c, orange in enumerate(row):
                if orange == 2:
                    sources.append((r, c))
                elif orange == 1:
                    fresh += 1

        infected = [bytearray(cols) for _ in range(rows)]
        minutes = 0
        while sources and fresh:
            minutes += 1
            for _ in range(len(sources)):
                r, c = sources.popleft()
                for i, j in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                    if (0 <= i < rows and 0 <= j < cols
                            and grid[i][j] == 1 and not infected[i][j]):
                        infected[i][j] = 1
                        fresh -= 1
                        sources.append((i, j))

        return -1 if fresh else minutes
