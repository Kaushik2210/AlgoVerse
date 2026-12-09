# 549. Binary Tree Longest Consecutive Sequence II

**Commonly asked at:** Google, Meta, Uber

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

Given the root of a binary tree, find the length of the longest path where adjacent nodes have consecutive values. Unlike the simpler version of this problem, the path here can go in either direction (increasing or decreasing), and it can "bend" at a node — go up from one child and down into the other — as long as the values increase by exactly 1 at every step or decrease by exactly 1 at every step along the whole path.

**Example 1:**
```
Input: root = [1,2,3]
Output: 2
Explanation: The longest consecutive path is 1 -> 2, with length 2.
```

**Example 2:**
```
Input: root = [2,1,3]
Output: 3
Explanation: The longest consecutive path is 1 -> 2 -> 3, bending at the root: up from the left child (1) then down into the right child (3).
```

**Constraints:**
- The number of nodes in the tree is in the range [1, 3 * 10^4]
- -3 * 10^4 <= Node.val <= 3 * 10^4

## Approach

This builds on the "longest consecutive path going strictly downward" idea, but now a path can turn at a node. So for each node, compute two run lengths via iterative postorder DFS:

- `incr`: the length of the longest run **starting at this node and increasing** as it goes down (i.e. this node's value, then a child one greater, then a grandchild one greater than that, ...).
- `decr`: the length of the longest run **starting at this node and decreasing** as it goes down.

For each child, check its value against the parent: if `child.val == node.val + 1`, that child can extend `incr` (`1 + child's own incr`); if `child.val == node.val - 1`, it can extend `decr` (`1 + child's own decr`). A child can't extend both, since it can't simultaneously be `+1` and `-1`.

The key insight for allowing bends: the best path *through* this node combines an increasing run down one side with a decreasing run down the other — e.g. go up from a child that's one less than the node (part of a decreasing run ending here) then back down into a child that's one more (continuing as an increasing run). That combined length is `incr + decr - 1` (subtracting 1 because the node itself is shared, not counted twice). Track this as the running global maximum at every node, since the winning path doesn't have to touch the root.

Use an explicit stack to schedule each node after its children. The parent reads and removes each child's saved run lengths as it combines them.

**Time complexity:** O(n) — a single post-order pass, each node processed once.

**Space complexity:** O(h) for the stack and pending child results, where h is the tree height.

## Walkthrough

Use `root = [20,6,null,5,7,4]` in level order. The leaf 4 gives both run lengths of 1. Node 5 extends its decreasing run to 2 by using child 4, and its increasing run stays at 1.

At node 6, child 5 extends the decreasing run to 3, and child 7 extends the increasing run to 2. The code combines the runs as `3 + 2 - 1 = 4`, counting node 6 once. The path is `4 → 5 → 6 → 7`.

Node 20 cannot extend either run through child 6 because the values differ by 14. The best length found below the root remains `4`, which the function returns.

## Common mistakes

- Extend an increasing run with the child's increasing length and a decreasing run with the child's decreasing length.
- Subtract one when joining both runs because both lengths include the current node.
- Update the best length at every node so a path entirely inside a subtree can win.

## Follow-ups

- *Simpler cousin:* Binary Tree Longest Consecutive Sequence only goes parent to child. Here a path can turn at a node, so track an increasing and a decreasing run per node.
- *Combine at the node:* the best path through it is `inc + dec - 1`, because the node itself is counted in both runs.
