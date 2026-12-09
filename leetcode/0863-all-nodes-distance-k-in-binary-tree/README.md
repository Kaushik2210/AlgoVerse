# 863. All Nodes Distance K in Binary Tree

**Commonly asked at:** Facebook, Amazon

You're given the root of a binary tree, a `target` node contained in it, and an integer `k`. Return the values of all nodes that are exactly distance `k` from `target`, where distance is measured in edges along the tree (parent, child, or any path connecting through ancestors).

**Example 1:**
```
Input: root = [3,5,1,6,2,0,8,null,null,7,4], target = 5, k = 2
Output: [7,4,1]
Explanation: The nodes at distance 2 from node 5 are 7, 4 (through 5's children) and 1 (through 5's parent 3).
```

**Example 2:**
```
Input: root = [1], target = 1, k = 3
Output: []
```

**Constraints:**
- The number of nodes is in the range [1, 500]
- All node values are unique
- target is a node in the tree
- 0 <= k <= 1000

## Approach

Breadth-first search from the target needs to go upward as well as down. Use an explicit stack from the root to record parents until reaching the target. Only the target's ancestors need upward links for the search: once it enters any branch from above, its parent is the node it just came from.

Keep each frontier entry together with its previous node. A tree has one path between any two nodes, so excluding the edge back to the previous node is enough to prevent repeats. After k layers, return the nodes in the frontier. Distance zero returns the target immediately.

**Time complexity:** O(n) worst case.
**Space complexity:** O(n) for the partial parent map and frontier.

## Walkthrough

In the tree `[1,2,3,4,5,null,null,6]`, start at node 4. At distance one, reach child 6 and parent 2. At distance two, reach nodes 5 and 1 through 2. The result is `[5,1]` in any order.

## Common mistakes

- Include upward edges along the target's ancestor chain.
- Do not go directly back to the node that supplied the current frontier entry.
- If the frontier empties early, no node is at the requested distance.

## Follow-ups

- *Parent map:* treat the tree as an undirected graph so a breadth-first search from the target reaches ancestors too.
- *Visited set* prevents walking back to where you came from.
