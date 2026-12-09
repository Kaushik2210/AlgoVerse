from typing import List


class Solution:
    def shortestPathBinaryMatrix(self, grid: List[List[int]]) -> int:
        n = len(grid)
        if grid[0][0] or grid[-1][-1]:
            return -1
        if n == 1:
            return 1

        front, back = {0}, {n * n - 1}
        seen = bytearray(n * n)
        seen[0] = seen[-1] = 1
        length = 1
        directions = ((-1, -1), (-1, 0), (-1, 1), (0, -1),
                      (0, 1), (1, -1), (1, 0), (1, 1))

        while front and back:
            if len(front) > len(back):
                front, back = back, front
            next_front = set()
            for cell in front:
                r, c = divmod(cell, n)
                for dr, dc in directions:
                    i, j = r + dr, c + dc
                    if 0 <= i < n and 0 <= j < n and not grid[i][j]:
                        neighbor = i * n + j
                        if neighbor in back:
                            return length + 1
                        if not seen[neighbor]:
                            seen[neighbor] = 1
                            next_front.add(neighbor)
            front = next_front
            length += 1

        return -1
