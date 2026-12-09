from math import gcd
from typing import List


class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        if amount == 0:
            return 0
        eligible = [coin for coin in coins if coin <= amount]
        if not eligible:
            return -1

        divisor = gcd(*eligible)
        if amount % divisor:
            return -1
        target = amount // divisor

        unreachable = target + 1
        best = [0] + [unreachable] * target
        for coin in eligible:
            value = coin // divisor
            for total in range(value, target + 1):
                best[total] = min(best[total], best[total - value] + 1)

        return -1 if best[target] == unreachable else best[target]
