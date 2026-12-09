from typing import List


class Solution:
    def smallestDistancePair(self, nums: List[int], k: int) -> int:
        values = sorted(nums)
        n = len(values)

        def enough_pairs(d: int) -> bool:
            count = 0
            left = 0
            for right in range(n):
                while values[right] - values[left] > d:
                    left += 1
                count += right - left
                if count >= k:
                    return True
            return False

        lo, hi = 0, values[-1] - values[0]
        while lo < hi:
            mid = (lo + hi) // 2
            if enough_pairs(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
