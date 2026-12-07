from typing import List


class Solution:
    def rob(self, nums: List[int]) -> int:
        if len(nums) == 1:
            return nums[0]

        def rob_linear(start: int, stop: int) -> int:
            rob1, rob2 = 0, 0
            for i in range(start, stop):
                rob1, rob2 = rob2, max(rob2, rob1 + nums[i])
            return rob2

        return max(rob_linear(0, len(nums) - 1), rob_linear(1, len(nums)))
