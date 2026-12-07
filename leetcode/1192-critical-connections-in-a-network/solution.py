from typing import List


class Solution:
    def criticalConnections(self, n: int, connections: List[List[int]]) -> List[List[int]]:
        graph = [[] for _ in range(n)]
        for a, b in connections:
            graph[a].append(b)
            graph[b].append(a)

        disc = [-1] * n
        low = [-1] * n
        bridges = []
        timer = 0

        # Iterative DFS (Tarjan's bridge-finding) to avoid Python's recursion
        # limit on graphs with up to 10^5 nodes. Each stack frame tracks the
        # node, its parent, and the next neighbor to inspect. The graph has
        # no parallel edges, so the parent identifies the incoming edge.
        for start in range(n):
            if disc[start] != -1:
                continue

            stack = [(start, -1, 0)]
            disc[start] = low[start] = timer
            timer += 1

            while stack:
                u, parent, idx = stack.pop()

                if idx < len(graph[u]):
                    stack.append((u, parent, idx + 1))
                    v = graph[u][idx]

                    if v == parent:
                        continue

                    if disc[v] == -1:
                        disc[v] = low[v] = timer
                        timer += 1
                        stack.append((v, u, 0))
                    else:
                        low[u] = min(low[u], disc[v])
                else:
                    # done with u's neighbors; propagate low[u] up to parent
                    if parent != -1:
                        low[parent] = min(low[parent], low[u])
                        if low[u] > disc[parent]:
                            bridges.append([parent, u])

        return bridges
