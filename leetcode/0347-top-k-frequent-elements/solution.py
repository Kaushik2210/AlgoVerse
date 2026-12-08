from typing import List
from collections import Counter, defaultdict


class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        counts = Counter(nums)
        buckets = defaultdict(list)
        for value, freq in counts.items():
            buckets[freq].append(value)

        result = []
        for freq in range(max(buckets, default=0), 0, -1):
            for value in buckets.get(freq, ()):
                result.append(value)
                if len(result) == k:
                    return result

        return result
