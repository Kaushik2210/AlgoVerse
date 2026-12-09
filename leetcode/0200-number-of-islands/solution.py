from typing import List


class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        if not grid or not grid[0]:
            return 0

        rows, cols = len(grid), len(grid[0])
        seen = [bytearray(cols) for _ in range(rows)]
        islands = 0

        def flood_fill(r: int, c: int) -> None:
            stack = [(r, c)]
            seen[r][c] = 1
            while stack:
                row, col = stack.pop()
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nr, nc = row + dr, col + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == '1' and not seen[nr][nc]:
                        seen[nr][nc] = 1
                        stack.append((nr, nc))

        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == '1' and not seen[r][c]:
                    islands += 1
                    flood_fill(r, c)

        return islands
