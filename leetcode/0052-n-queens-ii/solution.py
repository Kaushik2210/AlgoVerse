class Solution:
    def totalNQueens(self, n: int) -> int:
        if n == 0:
            return 1

        board_mask = (1 << n) - 1

        def count(columns: int, higher: int, lower: int) -> int:
            if columns == board_mask:
                return 1

            total = 0
            available = board_mask & ~(columns | higher | lower)
            while available:
                bit = available & -available
                available ^= bit
                total += count(columns | bit, (higher | bit) << 1, (lower | bit) >> 1)
            return total

        half = n // 2
        mirrored = sum(count(1 << col, 1 << (col + 1), (1 << col) >> 1) for col in range(half))
        if n % 2 == 0:
            return 2 * mirrored

        center = 1 << half
        return 2 * mirrored + count(center, center << 1, center >> 1)
