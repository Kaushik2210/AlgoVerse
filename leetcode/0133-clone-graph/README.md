# 133. Clone Graph

**Commonly asked at:** Amazon, Meta, Google, Microsoft

You're given a reference to a node in a connected undirected graph. Each node has an integer value and a list of its neighbors. Return a deep copy (clone) of the graph — a brand new set of nodes, wired up with the same connections, sharing no references with the original.

**Example 1:**
```
Input (adjacency list): [[2,4],[1,3],[2,4],[1,3]]
Output: [[2,4],[1,3],[2,4],[1,3]]
```
Explanation: node 1 connects to nodes 2 and 4, node 2 connects to 1 and 3, etc. The clone must reproduce this exact structure with entirely new node objects.

**Constraints:**
- The number of nodes is in the range [0, 100]
- 1 <= Node.val <= 100
- Node.val is unique for each node
- The graph is undirected and connected, no repeated edges, no self-loops

## Approach

The tricky part isn't copying nodes — it's that the graph is undirected and generally cyclic (node A points to B, B points back to A), so a naive recursive copy would recurse into B while copying A, then recurse back into A while copying B, forever.

Use a map from each original node to its clone. Create and store the starting clone, then put the original starting node on a stack. When processing an edge, create the neighbor's clone and schedule its original only if it is new to the map. Add the clone to the current clone's neighbor list even when the node was already discovered. That preserves both directions of an undirected edge and reuses the same clone whenever multiple edges lead to it.

**Time complexity:** O(V + E) over the reachable graph.
**Space complexity:** O(V) for the map and traversal stack, excluding the cloned graph.

## Walkthrough

For `1 <-> 2`, create clone 1 and visit original 1. Discover original 2, create clone 2, and put clone 2 in clone 1's adjacency list. When original 2 is processed, its neighbor is original 1. That node is already mapped, so clone 2 links back to the existing clone 1.

## Common mistakes

- Store the copy **before** visiting its neighbours, so repeated visits reuse the same clone.
- Build each clone's neighbor list from cloned nodes. Holding an original neighbor reference leaks part of the input graph into the copy.

## Follow-ups

- *Copy a linked list with random pointers* (LeetCode 138) uses the same old-to-new map.
