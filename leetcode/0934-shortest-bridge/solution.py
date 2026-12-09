from collections import deque
from typing import List


class Solution:
    def shortestBridge(self, grid: List[List[int]]) -> int:
        n = len(grid)
        start = next(((r, c) for r in range(n) for c in range(n) if grid[r][c]), None)
        if start is None:
            return -1

        directions = ((1, 0), (-1, 0), (0, 1), (0, -1))
        visited = [bytearray(n) for _ in range(n)]
        visited[start[0]][start[1]] = 1
        island = [start]
        water = deque()

        while island:
            row, col = island.pop()
            for dr, dc in directions:
                r, c = row + dr, col + dc
                if 0 <= r < n and 0 <= c < n and not visited[r][c]:
                    visited[r][c] = 1
                    if grid[r][c]:
                        island.append((r, c))
                    else:
                        water.append((r, c))

        flips = 1
        while water:
            for _ in range(len(water)):
                row, col = water.popleft()
                for dr, dc in directions:
                    r, c = row + dr, col + dc
                    if 0 <= r < n and 0 <= c < n and not visited[r][c]:
                        if grid[r][c]:
                            return flips
                        visited[r][c] = 1
                        water.append((r, c))
            flips += 1

        return -1
