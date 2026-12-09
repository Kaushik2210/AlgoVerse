from random import randrange
from typing import List


class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        if k == 1:
            return max(nums)
        if k == len(nums):
            return min(nums)

        values = list(nums)
        target = len(values) - k
        lo, hi = 0, len(values) - 1
        while lo < hi:
            pivot = values[randrange(lo, hi + 1)]
            less = current = lo
            greater = hi

            while current <= greater:
                if values[current] < pivot:
                    values[less], values[current] = values[current], values[less]
                    less += 1
                    current += 1
                elif values[current] > pivot:
                    values[current], values[greater] = values[greater], values[current]
                    greater -= 1
                else:
                    current += 1

            if target < less:
                hi = less - 1
            elif target > greater:
                lo = greater + 1
            else:
                return pivot

        return values[lo]
