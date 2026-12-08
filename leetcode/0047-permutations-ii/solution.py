from typing import List
from collections import Counter


class Solution:
    def permuteUnique(self, nums: List[int]) -> List[List[int]]:
        counts = Counter(nums)
        values = sorted(counts)
        result = []
        path = []

        def backtrack() -> None:
            if len(path) == len(nums):
                result.append(path[:])
                return

            for value in values:
                if counts[value] == 0:
                    continue
                counts[value] -= 1
                path.append(value)
                backtrack()
                path.pop()
                counts[value] += 1

        backtrack()
        return result
