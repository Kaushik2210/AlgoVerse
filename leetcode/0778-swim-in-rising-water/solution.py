from typing import List


class Solution:
    def swimInWater(self, grid: List[List[int]]) -> int:
        n = len(grid)
        total = n * n
        locations = [0] * total
        for row, values in enumerate(grid):
            for col, elevation in enumerate(values):
                locations[elevation] = row * n + col

        parent = [-1] * total
        size = [1] * total

        def find(cell: int) -> int:
            while parent[cell] != cell:
                parent[cell] = parent[parent[cell]]
                cell = parent[cell]
            return cell

        for time, cell in enumerate(locations):
            parent[cell] = cell
            row, col = divmod(cell, n)
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                r, c = row + dr, col + dc
                if not (0 <= r < n and 0 <= c < n):
                    continue
                neighbor = r * n + c
                if parent[neighbor] == -1:
                    continue
                a, b = find(cell), find(neighbor)
                if a == b:
                    continue
                if size[a] < size[b]:
                    a, b = b, a
                parent[b] = a
                size[a] += size[b]

            if parent[0] != -1 and parent[-1] != -1 and find(0) == find(total - 1):
                return time

        return -1
