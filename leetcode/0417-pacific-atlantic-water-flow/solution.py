from typing import List


class Solution:
    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:
        if not heights or not heights[0]:
            return []

        rows, cols = len(heights), len(heights[0])
        reachable = [bytearray(cols) for _ in range(rows)]

        def mark_ocean(border_row: int, border_col: int, flag: int) -> None:
            stack = [(border_row, col) for col in range(cols)]
            stack.extend((row, border_col) for row in range(rows) if row != border_row)
            for row, col in stack:
                reachable[row][col] |= flag

            while stack:
                row, col = stack.pop()
                height = heights[row][col]
                for r, c in ((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)):
                    if (0 <= r < rows and 0 <= c < cols
                            and not (reachable[r][c] & flag) and heights[r][c] >= height):
                        reachable[r][c] |= flag
                        stack.append((r, c))

        mark_ocean(0, 0, 1)
        mark_ocean(rows - 1, cols - 1, 2)
        return [[row, col] for row in range(rows) for col in range(cols)
                if reachable[row][col] == 3]
