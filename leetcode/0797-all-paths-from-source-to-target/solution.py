from functools import cache
from typing import List


class Solution:
    def allPathsSourceTarget(self, graph: List[List[int]]) -> List[List[int]]:
        target = len(graph) - 1
        results = []
        path = [0]

        @cache
        def can_reach_target(node: int) -> bool:
            return node == target or any(can_reach_target(neighbor) for neighbor in graph[node])

        def dfs(node: int) -> None:
            if node == target:
                results.append(path[:])
                return
            for neighbor in graph[node]:
                if not can_reach_target(neighbor):
                    continue
                path.append(neighbor)
                dfs(neighbor)
                path.pop()

        if can_reach_target(0):
            dfs(0)
        return results
