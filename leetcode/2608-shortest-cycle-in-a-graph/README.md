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

Return `-1` if every BFS finishes without a cycle candidate.

**Time complexity:** O(n * (n + e)), where n is the number of nodes and e is the number of edges — one full BFS per starting node.

**Space complexity:** O(n + e) for the adjacency list, plus O(n) per BFS for the distance and parent arrays.

## Walkthrough

```text
Input: n = 6, edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1], [4, 5]]
Output: 4
```

1. BFS from `0` first. Node `1` has depth `1`, nodes `2` and `4` have depth `2`, and node `3` is discovered from `2` at depth `3`. The non-tree edge `4 -> 3` gives the candidate `2 + 3 + 1 = 6`, which includes the shared prefix from `0` to `1` twice.
2. BFS from `1`. Nodes `2` and `4` have depth `1`. Node `3` is discovered from `2` at depth `2`, so the edge `4 -> 3` gives `1 + 2 + 1 = 4`.
3. The remaining roots yield no smaller candidate. The graph's cycle `1 -> 2 -> 3 -> 4 -> 1` has length `4`.

## Common mistakes

- Ignore an edge back to the current node's BFS parent to avoid counting the same undirected edge twice.
- Start with fresh distances and parents at every root and keep the minimum candidate across all roots.
- Add one for the closing edge when computing `dist[u] + dist[v] + 1`.
