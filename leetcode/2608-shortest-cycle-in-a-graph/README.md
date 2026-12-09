# 2608. Shortest Cycle in a Graph

**Commonly asked at:** Google, Meta

You're given a bidirectional graph with `n` nodes and a list of `edges` (no repeated edges, no self-loops). Return the length of the shortest cycle in the graph, or `-1` if the graph has no cycle.

**Example 1:**
```
Input: n = 7, edges = [[0,1],[1,2],[2,0],[3,4],[4,5],[5,6],[6,3]]
Output: 3
Explanation: nodes 0, 1, 2 form a 3-cycle, which is shorter than the 4-cycle formed by nodes 3, 4, 5, 6.
```

**Example 2:**
```
Input: n = 4, edges = [[0,1],[0,2]]
Output: -1
Explanation: the graph is a forest with an isolated vertex 3. It has no cycle.
```

**Constraints:**
- 2 <= n <= 1000
- 1 <= edges.length <= 1000
- edges[i].length == 2
- 0 <= ui, vi <= n - 1
- ui != vi
- There are no repeated edges

## Approach

Run BFS from each vertex. For every root, track each vertex's distance `dist[v]` and its BFS parent `parent[v]`. Discover an unvisited neighbor by recording its distance and parent and enqueuing it. When an already visited neighbor `v` of `u` differs from `parent[u]`, evaluate the candidate `dist[u] + dist[v] + 1`.

The edge `u-v` and the BFS tree path between its endpoints form a simple cycle. The candidate counts any shared prefix of the two root-to-endpoint paths twice, so it can exceed the length of that cycle.

Running BFS from every vertex covers every component and yields an exact candidate for a shortest cycle. With a root on such a cycle of length `L`, at least one of the cycle's edges is outside the BFS tree. For any such edge, the two BFS distances are bounded by the distances along the cycle from the root, whose sum is at most `L - 1`. Its candidate is therefore at most `L`. Every candidate is at least the length of the cycle it represents, so the minimum is exactly `L`.

Python first removes vertices with at most one remaining neighbor. Repeat when removing a vertex exposes a new leaf. No removed vertex can be on a cycle, since every cycle vertex has at least two neighbors on that cycle. Run BFS only from the vertices left after this pass.

Stop an individual BFS when twice the current depth reaches the best candidate. The other endpoint of any edge is at most one level closer to the root, so deeper layers cannot improve the result. Return immediately for a triangle, the smallest possible cycle in a simple graph. Return `-1` when no cycle is found.

**Time complexity:** O(n + e) to peel leaves, then at most O(n + e) per remaining root. The worst case remains O(n * (n + e)).

**Space complexity:** O(n + e) for the graph, degrees, and the BFS state.

## Walkthrough

Use `n = 6` and `edges = [[0,1],[1,2],[2,3],[3,4],[4,1],[4,5]]`. Remove leaves 0 and 5. The remaining vertices are 1, 2, 3, and 4.

Start BFS from 1. Nodes 2 and 4 are at depth 1. If 2 discovers 3 at depth 2, the edge from 4 to 3 gives `1 + 2 + 1 = 4`. The shortest cycle is `1 -> 2 -> 3 -> 4 -> 1`.

## Common mistakes

- Ignore an edge back to the current node's BFS parent to avoid counting the same undirected edge twice.
- Start with fresh distances and parents at every root and keep the minimum candidate across all roots.
- Add one for the closing edge when computing `dist[u] + dist[v] + 1`.

## Follow-ups

- *Breadth-first search from each node:* a non-tree edge closes a cycle of length `dist[u] + dist[v] + 1`.
- *Cost:* O(V * (V + E)). Ignore the edge to the parent.
