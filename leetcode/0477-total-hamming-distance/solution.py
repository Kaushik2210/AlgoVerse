from typing import List


class Solution:
    def totalHammingDistance(self, nums: List[int]) -> int:
        occupied = 0
        for value in nums:
            occupied |= value & 0xFFFFFFFF

        total = 0
        while occupied:
            bit = occupied & -occupied
            ones = sum(bool(value & bit) for value in nums)
            total += ones * (len(nums) - ones)
            occupied ^= bit
        return total
