from typing import List
from collections import Counter
from itertools import repeat


class Solution:
    def relativeSortArray(self, arr1: List[int], arr2: List[int]) -> List[int]:
        counts = Counter(arr1)
        result = []

        for x in arr2:
            result.extend(repeat(x, counts.pop(x, 0)))

        # remaining elements weren't in arr2: append sorted ascending
        for x in sorted(counts):
            result.extend(repeat(x, counts[x]))

        return result
