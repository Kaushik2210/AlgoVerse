from heapq import heappop, heappush
from typing import List


class Solution:
    def getSkyline(self, buildings: List[List[int]]) -> List[List[int]]:
        ordered = sorted(buildings, key=lambda building: building[0])
        i = 0
        heap = []
        result = []
        previous_height = 0

        while i < len(ordered) or heap:
            if heap and (i == len(ordered) or heap[0][1] < ordered[i][0]):
                x = heap[0][1]
            else:
                x = ordered[i][0]

            while i < len(ordered) and ordered[i][0] == x:
                _, end, height = ordered[i]
                heappush(heap, (-height, end))
                i += 1

            while heap and heap[0][1] <= x:
                heappop(heap)

            height = -heap[0][0] if heap else 0
            if height != previous_height:
                result.append([x, height])
                previous_height = height

        return result
