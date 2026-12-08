from typing import List


class Solution:
    def cherryPickup(self, grid: List[List[int]]) -> int:
        cols = len(grid[0])
        below = [[0] * (cols + 2) for _ in range(cols + 2)]

        for row in reversed(grid):
            current = [[-1] * (cols + 2) for _ in range(cols + 2)]
            for a in range(1, cols + 1):
                left, middle, right = below[a - 1], below[a], below[a + 1]
                for b in range(a, cols + 1):
                    best = max(
                        left[b - 1], left[b], left[b + 1],
                        middle[b - 1], middle[b], middle[b + 1],
                        right[b - 1], right[b], right[b + 1],
                    )
                    cherries = row[a - 1]
                    if a != b:
                        cherries += row[b - 1]
                    current[a][b] = current[b][a] = cherries + best
            below = current

        return below[1][cols]
