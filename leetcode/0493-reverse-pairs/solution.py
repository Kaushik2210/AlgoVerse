from typing import List


class Solution:
    def reversePairs(self, nums: List[int]) -> int:
        source = list(nums)
        size = len(source)
        merged = [0] * size
        count = 0
        width = 1

        while width < size:
            for lo in range(0, size, 2 * width):
                mid = min(lo + width, size)
                hi = min(lo + 2 * width, size)

                right = mid
                for left in range(lo, mid):
                    while right < hi and source[left] > 2 * source[right]:
                        right += 1
                    count += right - mid

                left, right = lo, mid
                for out in range(lo, hi):
                    if right == hi or (left < mid and source[left] <= source[right]):
                        merged[out] = source[left]
                        left += 1
                    else:
                        merged[out] = source[right]
                        right += 1

            source, merged = merged, source
            width *= 2

        return count
