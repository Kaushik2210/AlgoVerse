from collections import deque
from typing import List


class Solution:
    def findShortestCycle(self, n: int, edges: List[List[int]]) -> int:
        graph = [[] for _ in range(n)]
        for a, b in edges:
            graph[a].append(b)
            graph[b].append(a)

        degree = [len(neighbors) for neighbors in graph]
        leaves = deque(node for node, count in enumerate(degree) if count <= 1)
        while leaves:
            node = leaves.popleft()
            degree[node] = 0
            for neighbor in graph[node]:
                if degree[neighbor] > 1:
                    degree[neighbor] -= 1
                    if degree[neighbor] == 1:
                        leaves.append(neighbor)

        best = n + 1
        for start, count in enumerate(degree):
            if count < 2:
                continue

            distance = [-1] * n
            parent = [-1] * n
            distance[start] = 0
            queue = deque([start])
            while queue:
                node = queue.popleft()
                depth = distance[node]
                if 2 * depth >= best:
                    break

                for neighbor in graph[node]:
                    if degree[neighbor] < 2:
                        continue
                    if distance[neighbor] == -1:
                        distance[neighbor] = depth + 1
                        parent[neighbor] = node
                        queue.append(neighbor)
                    elif neighbor != parent[node]:
                        best = min(best, depth + distance[neighbor] + 1)
                        if best == 3:
                            return 3

        return -1 if best == n + 1 else best
