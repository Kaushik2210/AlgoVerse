from typing import List


class Solution:
    def maxFrequency(self, nums: List[int], k: int) -> int:
        values = sorted(nums)
        left = 0
        cost = best = 0
        for right, target in enumerate(values):
            if right > 0:
                cost += (target - values[right - 1]) * (right - left)
            while cost > k:
                cost -= target - values[left]
                left += 1
            best = max(best, right - left + 1)
        return best
