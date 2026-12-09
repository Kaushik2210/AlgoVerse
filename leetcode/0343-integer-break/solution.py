class Solution:
    def integerBreak(self, n: int) -> int:
        if n <= 3:
            return n - 1

        threes, remainder = divmod(n, 3)
        if remainder == 1:
            return 4 * 3 ** (threes - 1)
        if remainder == 2:
            return 2 * 3 ** threes
        return 3 ** threes
