from typing import List


class Solution:
    def numSubarraysWithSum(self, nums: List[int], goal: int) -> int:
        if goal < 0:
            return 0
        if goal == 0:
            total = run = 0
            for value in nums:
                run = run + 1 if value == 0 else 0
                total += run
            return total

        wide_left = narrow_left = 0
        wide_sum = narrow_sum = 0
        total = 0
        for value in nums:
            wide_sum += value
            narrow_sum += value
            while wide_sum > goal:
                wide_sum -= nums[wide_left]
                wide_left += 1
            while narrow_sum >= goal:
                narrow_sum -= nums[narrow_left]
                narrow_left += 1
            total += narrow_left - wide_left

        return total
