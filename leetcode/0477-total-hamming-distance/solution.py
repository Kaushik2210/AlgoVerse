from typing import List


class Solution:
    def totalHammingDistance(self, nums: List[int]) -> int:
        n = len(nums)
        total = 0
        for bit in range(max(nums, default=0).bit_length()):
            ones = sum((num >> bit) & 1 for num in nums)
            total += ones * (n - ones)
        return total
