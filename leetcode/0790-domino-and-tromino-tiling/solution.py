class Solution:
    def numTilings(self, n: int) -> int:
        older, previous, current = 1, 1, 2
        if n <= 2:
            return (older, previous, current)[n]

        modulus = 10**9 + 7
        for _ in range(3, n + 1):
            older, previous, current = previous, current, (2 * current + older) % modulus
        return current
