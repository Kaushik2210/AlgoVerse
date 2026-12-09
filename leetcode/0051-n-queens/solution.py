from typing import List


class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
        board_mask = (1 << n) - 1
        placements = []
        result = []

        def place(columns: int, higher: int, lower: int) -> None:
            if columns == board_mask:
                result.append(["." * col + "Q" + "." * (n - col - 1) for col in placements])
                return

            available = board_mask & ~(columns | higher | lower)
            while available:
                bit = available & -available
                available ^= bit
                placements.append(bit.bit_length() - 1)
                place(columns | bit, (higher | bit) << 1, (lower | bit) >> 1)
                placements.pop()

        place(0, 0, 0)
        return result
