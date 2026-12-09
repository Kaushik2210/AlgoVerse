class Solution:
    def knightDialer(self, n: int) -> int:
        if n == 1:
            return 10

        modulus = 10**9 + 7
        corner = vertical = horizontal = zero = 1
        for _ in range(n - 1):
            corner, vertical, horizontal, zero = (
                (vertical + horizontal) % modulus,
                (2 * corner) % modulus,
                (2 * corner + zero) % modulus,
                (2 * horizontal) % modulus,
            )

        return (4 * corner + 2 * vertical + 2 * horizontal + zero) % modulus
