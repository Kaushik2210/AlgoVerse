from collections import Counter
from typing import List


class Excel:
    def __init__(self, height: int, width: str):
        w = ord(width) - ord('A') + 1
        # mat[row][col] holds the raw value; row is 1-indexed, col is 0-indexed (A=0)
        self.mat = [[0] * w for _ in range(height + 1)]
        # Each formula maps referenced cells to their occurrence counts.
        self.formulas = {}

    def _parse_cell(self, s: str):
        col = ord(s[0]) - ord('A')
        row = int(s[1:])
        return row, col

    def _parse_numbers(self, numbers: List[str]):
        cells = Counter()
        for token in numbers:
            if ':' in token:
                top_left, bottom_right = token.split(':')
                r1, c1 = self._parse_cell(top_left)
                r2, c2 = self._parse_cell(bottom_right)
                for r in range(r1, r2 + 1):
                    for c in range(c1, c2 + 1):
                        cells[r, c] += 1
            else:
                cells[self._parse_cell(token)] += 1
        return cells

    def set(self, row: int, column: str, val: int) -> None:
        col = ord(column) - ord('A')
        # a plain set overwrites and cancels any formula this cell used to carry
        self.formulas.pop((row, col), None)
        self.mat[row][col] = val

    def get(self, row: int, column: str) -> int:
        col = ord(column) - ord('A')
        return self._get(row, col, {})

    def _get(self, row: int, col: int, values: dict[tuple[int, int], int]) -> int:
        cell = (row, col)
        if cell in values:
            return values[cell]

        formula = self.formulas.get(cell)
        if formula is None:
            value = self.mat[row][col]
        else:
            value = 0
            for (ref_row, ref_col), count in formula.items():
                value += count * self._get(ref_row, ref_col, values)

        values[cell] = value
        return value

    def sum(self, row: int, column: str, numbers: List[str]) -> int:
        col = ord(column) - ord('A')
        cells = self._parse_numbers(numbers)
        self.formulas[(row, col)] = cells
        return self.get(row, column)


# Your Excel object will be instantiated and called as such:
# obj = Excel(height, width)
# obj.set(row,column,val)
# param_2 = obj.get(row,column)
# param_3 = obj.sum(row,column,numbers)
