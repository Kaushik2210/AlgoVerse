import heapq
from typing import List


class Solution:
    def findMaximizedCapital(self, k: int, w: int, profits: List[int], capital: List[int]) -> int:
        projects = sorted((required, profit) for required, profit in zip(capital, profits) if profit > 0)
        heap = []
        i = 0
        n = len(projects)
        if n == 0:
            return w
        if projects[-1][0] <= w and k >= n:
            return w + sum(profit for _, profit in projects)

        for _ in range(k):
            while i < n and projects[i][0] <= w:
                heapq.heappush(heap, -projects[i][1])
                i += 1

            if not heap:
                break

            w += -heapq.heappop(heap)

        return w
