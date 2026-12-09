from typing import List


class Solution:
    def findDisappearedNumbers(self, nums: List[int]) -> List[int]:
        for x in nums:
            idx = abs(x) - 1
            if nums[idx] > 0:
                nums[idx] = -nums[idx]

        missing = []
        for i, value in enumerate(nums):
            if value > 0:
                missing.append(i + 1)
            else:
                nums[i] = -value
        return missing
