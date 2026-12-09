from heapq import heapify, heappush, heappushpop
from itertools import islice
from typing import List


class KthLargest:
    def __init__(self, k: int, nums: List[int]):
        self.k = k
        values = iter(nums)
        self.heap = list(islice(values, k))
        heapify(self.heap)
        for value in values:
            heappushpop(self.heap, value)

    def add(self, val: int) -> int:
        if len(self.heap) < self.k:
            heappush(self.heap, val)
        else:
            heappushpop(self.heap, val)
        return self.heap[0]


# Your KthLargest object will be instantiated and called as such:
# obj = KthLargest(k, nums)
# param_1 = obj.add(val)
