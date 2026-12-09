import random
from typing import List


class Solution:
    """Merge sort: guaranteed O(n log n) worst case."""

    def sortArray(self, nums: List[int]) -> List[int]:
        source = list(nums)
        n = len(source)
        destination = [0] * n
        width = 1

        while width < n:
            for start in range(0, n, 2 * width):
                middle = min(start + width, n)
                end = min(start + 2 * width, n)
                left, right = start, middle
                for i in range(start, end):
                    if right == end or (left < middle and source[left] <= source[right]):
                        destination[i] = source[left]
                        left += 1
                    else:
                        destination[i] = source[right]
                        right += 1

            source, destination = destination, source
            width *= 2
        return source


class QuickSortSolution:
    """Quicksort with a randomized pivot: expected O(n log n)."""

    def sortArray(self, nums: List[int]) -> List[int]:
        nums = nums[:]
        self._quicksort(nums, 0, len(nums) - 1)
        return nums

    def _quicksort(self, nums: List[int], lo: int, hi: int) -> None:
        while lo < hi:
            equal_start, equal_end = self._partition(nums, lo, hi)
            # Recurse only on the smaller side to bound stack depth.
            if equal_start - lo < hi - equal_end:
                self._quicksort(nums, lo, equal_start - 1)
                lo = equal_end + 1
            else:
                self._quicksort(nums, equal_end + 1, hi)
                hi = equal_start - 1

    def _partition(self, nums: List[int], lo: int, hi: int) -> tuple[int, int]:
        pivot = nums[random.randint(lo, hi)]
        equal_start, current, equal_end = lo, lo, hi
        while current <= equal_end:
            if nums[current] < pivot:
                nums[equal_start], nums[current] = nums[current], nums[equal_start]
                equal_start += 1
                current += 1
            elif nums[current] > pivot:
                nums[current], nums[equal_end] = nums[equal_end], nums[current]
                equal_end -= 1
            else:
                current += 1
        return equal_start, equal_end
