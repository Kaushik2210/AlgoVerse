# 111. Minimum Depth of Binary Tree

**Commonly asked at:** Amazon

Given a binary tree, find its minimum depth — the number of nodes along the shortest path from the root down to the nearest leaf node.

**Example 1:**
```
Input: root = [3,9,20,null,null,15,7]
Output: 2
```

**Example 2:**
```
Input: root = [2,null,3,null,4,null,5,null,6]
Output: 5
```

**Constraints:**
- The number of nodes is in the range [0, 10^5]

## Approach

The Python solution uses breadth-first search. Start with the root at depth 1 and enqueue each existing child at its parent's depth plus one. The queue visits nodes in increasing depth order, so the first node with no children gives the minimum depth. An empty tree returns 0.

**Time complexity:** O(n) in the worst case, where n is the number of nodes.

**Space complexity:** O(w) for the queue, where w is the maximum number of nodes on any level. This is O(n) in the worst case.

## Walkthrough

Use the level-order tree `[8, 4, 12, null, 6]`. Start with node 8 at depth 1. Its children, 4 and 12, enter the queue at depth 2.

Visiting 4 enqueues its only child, 6, at depth 3. The next node in the queue is 12, a leaf at depth 2. The method returns 2 for the path `8 -> 12`.

## Common mistakes

- Check that both children are absent before treating a node as a leaf.
- Start the root at depth 1 because depth counts nodes along the path.

## Follow-ups

- *Trap:* a node with one child is not a leaf, so the answer comes from the existing child only.
- *Breadth-first search* returns at the first leaf and can finish early.
