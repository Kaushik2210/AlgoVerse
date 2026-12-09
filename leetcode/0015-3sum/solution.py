from typing import List


class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        values = sorted(nums)
        n = len(values)
        result = []

        for i in range(n - 2):
            first = values[i]
            if i > 0 and first == values[i - 1]:
                continue
            if first + values[i + 1] + values[i + 2] > 0:
                break
            if first + values[-2] + values[-1] < 0:
                continue

            left, right = i + 1, n - 1
            while left < right:
                total = first + values[left] + values[right]
                if total < 0:
                    left += 1
                elif total > 0:
                    right -= 1
                else:
                    result.append([first, values[left], values[right]])
                    left += 1
                    right -= 1
                    while left < right and values[left] == values[left - 1]:
                        left += 1
                    while left < right and values[right] == values[right + 1]:
                        right -= 1

        return result
