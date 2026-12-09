from typing import List


class Solution:
    def numberOfSubarrays(self, nums: List[int], k: int) -> int:
        if k < 0:
            return 0
        if k == 0:
            total = run = 0
            for value in nums:
                run = run + 1 if value % 2 == 0 else 0
                total += run
            return total

        left = odds = starts = total = 0
        for value in nums:
            if value % 2:
                odds += 1
                starts = 0
            while odds == k:
                odds -= nums[left] % 2
                left += 1
                starts += 1
            total += starts

        return total
