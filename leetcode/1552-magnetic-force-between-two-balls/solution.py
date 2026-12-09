from typing import List


class Solution:
    def maxDistance(self, position: List[int], m: int) -> int:
        baskets = sorted(position)

        def feasible(d: int) -> bool:
            count = 1
            last = baskets[0]
            for i in range(1, len(baskets)):
                p = baskets[i]
                if p - last >= d:
                    count += 1
                    if count == m:
                        return True
                    last = p
            return False

        lo, hi = 1, (baskets[-1] - baskets[0]) // (m - 1)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if feasible(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
