from typing import List

MOD = 1337


class Solution:
    def superPow(self, a: int, b: List[int]) -> int:
        base = a % MOD
        digit_powers = [pow(base, digit, MOD) for digit in range(10)]

        result = 1
        for digit in b:
            result = pow(result, 10, MOD) * digit_powers[digit] % MOD
        return result
