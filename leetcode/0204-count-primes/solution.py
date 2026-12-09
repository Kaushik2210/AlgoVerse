from math import isqrt


class Solution:
    def countPrimes(self, n: int) -> int:
        if n <= 2:
            return 0

        odd_is_prime = bytearray([1]) * (n // 2)
        odd_is_prime[0] = 0  # index i represents the value 2*i + 1
        for prime in range(3, isqrt(n - 1) + 1, 2):
            if odd_is_prime[prime // 2]:
                start = (prime * prime) // 2
                count = (len(odd_is_prime) - 1 - start) // prime + 1
                odd_is_prime[start::prime] = bytes(count)

        return 1 + odd_is_prime.count(1)  # include the prime 2
