from typing import List


class Solution:
    def fourSum(self, nums: List[int], target: int) -> List[List[int]]:
        values = sorted(nums)
        n = len(values)
        result = []

        for i in range(n - 3):
            if i > 0 and values[i] == values[i - 1]:
                continue
            if values[i] + values[i + 1] + values[i + 2] + values[i + 3] > target:
                break
            if values[i] + values[n - 1] + values[n - 2] + values[n - 3] < target:
                continue

            for j in range(i + 1, n - 2):
                if j > i + 1 and values[j] == values[j - 1]:
                    continue
                if values[i] + values[j] + values[j + 1] + values[j + 2] > target:
                    break
                if values[i] + values[j] + values[n - 1] + values[n - 2] < target:
                    continue

                left, right = j + 1, n - 1
                while left < right:
                    total = values[i] + values[j] + values[left] + values[right]
                    if total < target:
                        left += 1
                    elif total > target:
                        right -= 1
                    else:
                        result.append([values[i], values[j], values[left], values[right]])
                        left += 1
                        right -= 1
                        while left < right and values[left] == values[left - 1]:
                            left += 1
                        while left < right and values[right] == values[right + 1]:
                            right -= 1

        return result
