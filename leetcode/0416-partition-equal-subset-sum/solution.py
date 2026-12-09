from typing import List


class Solution:
    def canPartition(self, nums: List[int]) -> bool:
        total = sum(nums)
        if total % 2 != 0:
            return False

        target = total // 2
        goal = 1 << target
        mask = (goal << 1) - 1
        reachable = 1
        for num in nums:
            reachable = (reachable | (reachable << num)) & mask
            if reachable & goal:
                return True

        return bool(reachable & goal)
