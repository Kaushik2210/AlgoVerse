import heapq
from typing import List


class Solution:
    def trapRainWater(self, heightMap: List[List[int]]) -> int:
        if not heightMap or not heightMap[0]:
            return 0

        m, n = len(heightMap), len(heightMap[0])
        if m < 3 or n < 3:
            return 0

        visited = [bytearray(n) for _ in range(m)]
        boundary = [(r, c) for c in range(n) for r in (0, m - 1)]
        boundary.extend((r, c) for r in range(1, m - 1) for c in (0, n - 1))
        heap = []
        for r, c in boundary:
            visited[r][c] = 1
            heap.append((heightMap[r][c], r, c))
        heapq.heapify(heap)

        total_water = 0
        directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

        while heap:
            height, r, c = heapq.heappop(heap)
            for dr, dc in directions:
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and not visited[nr][nc]:
                    visited[nr][nc] = 1
                    # Water level at this neighbor is bounded by the lowest
                    # wall encountered on the boundary expanded so far.
                    total_water += max(0, height - heightMap[nr][nc])
                    heapq.heappush(heap, (max(height, heightMap[nr][nc]), nr, nc))

        return total_water
