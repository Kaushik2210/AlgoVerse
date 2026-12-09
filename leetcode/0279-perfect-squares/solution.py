from math import isqrt


class Solution:
    def numSquares(self, n: int) -> int:
        if n <= 1:
            return n

        root = isqrt(n)
        if root * root == n:
            return 1

        reduced = n
        while reduced % 4 == 0:
            reduced //= 4
        if reduced % 8 == 7:
            return 4

        for a in range(1, root + 1):
            remainder = n - a * a
            b = isqrt(remainder)
            if b * b == remainder:
                return 2

        return 3
