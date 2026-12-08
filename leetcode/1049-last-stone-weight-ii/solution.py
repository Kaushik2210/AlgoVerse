from typing import List


class Solution:
    def lastStoneWeightII(self, stones: List[int]) -> int:
        total = sum(stones)
        target = total // 2

        # Bit j records whether some subset has total weight j.
        reachable = 1
        mask = (1 << (target + 1)) - 1
        for weight in stones:
            reachable = (reachable | (reachable << weight)) & mask

        best = reachable.bit_length() - 1
        return total - 2 * best
