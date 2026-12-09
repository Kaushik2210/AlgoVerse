from typing import List


class Solution:
    def smallestDivisor(self, nums: List[int], threshold: int) -> int:
        low = (sum(nums) + threshold - 1) // threshold
        high = max(nums)
        while low < high:
            divisor = (low + high) // 2
            total = 0
            for value in nums:
                total += (value + divisor - 1) // divisor
                if total > threshold:
                    break

            if total > threshold:
                low = divisor + 1
            else:
                high = divisor

        return low
