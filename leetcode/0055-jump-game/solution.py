from typing import List


class Solution:
    def canJump(self, nums: List[int]) -> bool:
        farthest = 0
        last = len(nums) - 1

        for i, num in enumerate(nums):
            if i > farthest:
                return False
            farthest = max(farthest, i + num)
            if farthest >= last:
                return True

        return True
