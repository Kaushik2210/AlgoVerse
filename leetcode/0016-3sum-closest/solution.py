from typing import List


class Solution:
    def threeSumClosest(self, nums: List[int], target: int) -> int:
        values = sorted(nums)
        n = len(values)
        best = values[0] + values[1] + values[2]

        for i in range(n - 2):
            first = values[i]
            if i > 0 and first == values[i - 1]:
                continue

            smallest = first + values[i + 1] + values[i + 2]
            if smallest >= target:
                if smallest - target < abs(best - target):
                    best = smallest
                break

            largest = first + values[-2] + values[-1]
            if largest <= target:
                if target - largest < abs(best - target):
                    best = largest
                if largest == target:
                    return target
                continue

            left, right = i + 1, n - 1
            while left < right:
                total = first + values[left] + values[right]
                if abs(total - target) < abs(best - target):
                    best = total
                if total == target:
                    return target
                if total < target:
                    left += 1
                else:
                    right -= 1

        return best
