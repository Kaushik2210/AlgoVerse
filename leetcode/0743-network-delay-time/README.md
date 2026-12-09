# 743. Network Delay Time

**Commonly asked at:** Google, Amazon

There are `n` network nodes labeled `1` to `n`. You're given `times`, a list of directed edges `times[i] = (ui, vi, wi)` meaning a signal travels from node `ui` to node `vi` taking `wi` time. Send a signal from node `k`. Return the minimum time for all `n` nodes to receive the signal, or `-1` if that's impossible.

**Example 1:**
```
Input: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2
Output: 2
Explanation: From node 2, node 1 and node 3 are reached at time 1, then node 4 is reached at time 2 through node 3.
```

**Example 2:**
```
Input: times = [[1,2,1]], n = 2, k = 1
Output: 1
```

**Example 3:**
```
Input: times = [[1,2,1]], n = 2, k = 2
Output: -1
Explanation: Node 1 is unreachable from node 2.
```

**Constraints:**
- 1 <= k <= n <= 100
- 1 <= times.length <= 6000
- times[i].length == 3
- 1 <= ui, vi <= n, ui != vi
- 0 <= wi <= 100
- All (ui, vi) pairs are unique

## Approach

This is shortest paths from a single source in a graph with non-negative weights, which is exactly Dijkstra's algorithm. The answer is the time at which the *last* node hears the signal, so it's the maximum over each node's shortest distance from `k` — and if any node is unreachable, the answer is `-1`.

Build a weighted adjacency list from `times`. Run Dijkstra from `k`: keep a `dist` array initialized to infinity (except `dist[k] = 0`), and a min-heap of `(distance, node)` pairs seeded with `(0, k)`. Repeatedly pop the smallest-distance entry; if it's stale (a shorter distance to that node was already finalized), skip it. Otherwise, relax every outgoing edge — for each neighbor, if going through the current node gives a shorter distance than what's recorded, update it and push the new `(distance, neighbor)` onto the heap.

Python counts the nodes whose distances are finalized on a non-stale pop. Valid pops occur in nondecreasing order of distance, so the final node's distance is the network delay. Return it immediately when every node is finalized. An empty heap with nodes still remaining means some nodes are unreachable.

**Time complexity:** O(V + E log(E + 1)). Creating the distance and adjacency arrays takes O(V), and each edge can cause at most one heap insertion.

**Space complexity:** O(V + E) for the adjacency list, distance array, and heap.

## Walkthrough

Start at node 1 with weighted edges `[[1,2,7], [1,3,2], [3,2,1], [2,4,3]]`.

```text
heap entry processed    new arrival times
(0,1)                   node 2 at 7, node 3 at 2
(2,3)                   node 2 improves to 3
(3,2)                   node 4 at 6
(6,4)                   fourth node finalized, return 6
```

The earliest arrival times for nodes 1 through 4 are `[0,3,2,6]`. Python returns at time 6 even though the obsolete `(7,2)` entry remains in the queue.

## Common mistakes

- Allow better paths to improve tentative times. Marking a node final when it first enters the heap would keep the slower time 7 for node 2.
- Check for unreachable nodes before returning the largest arrival time. A finite maximum over only the reached nodes can hide a disconnected server.

## Follow-ups

- *Dijkstra from the source:* the answer is the largest finite distance, or -1 if any node is unreachable.
- *Bellman-Ford* also works for these sizes and is simpler to write.
