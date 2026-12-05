# 124. Binary Tree Maximum Path Sum

**Commonly asked at:** Microsoft, Google, Amazon

A **path** in a binary tree is any sequence of nodes connected by parent-child edges, where each node appears at most once — the path does not need to pass through the root, and doesn't need to go in any particular direction (it can go up through a node and back down into a different subtree, forming a "V" shape at that node). The path sum is the sum of the node values along the path. Given the `root` of a binary tree, return the maximum path sum of any non-empty path.

**Example 1:**
```
Input: root = [1,2,3]
Output: 6
Explanation: The path 2 -> 1 -> 3 has sum 6.
```

**Example 2:**
```
Input: root = [-10,9,20,null,null,15,7]
Output: 42
Explanation: The path 15 -> 20 -> 7 has sum 42 (it doesn't touch the root at all).
```

**Constraints:**
- The number of nodes is in the range [1, 3 * 10^4]
- -1000 <= Node.val <= 1000

## Approach

At each node, compute two sums after processing its children. A missing child contributes zero, and a negative child gain can be dropped.

1. **The gain available to the parent** is `node.val + max(0, left_gain, right_gain)`. An extending path can take at most one child branch.
2. **The best path whose highest node is the current node** is `node.val + max(0, left_gain) + max(0, right_gain)`. This path can take both branches and is a candidate for the overall answer.

Python uses a postorder work stack to revisit each node after its children. A second stack holds the completed child gains until the parent consumes them. At each node, update the running maximum with the second sum and push the first sum, clipped to zero, for its parent. Initialize the maximum to negative infinity so an all-negative tree returns its largest node value.

Java and C++ compute the same two sums with recursive postorder traversal.

**Time complexity:** O(n), with constant work per node.

**Auxiliary space:** O(h), where h is the tree height. Python's stacks hold pending work and child gains along the active traversal path. Java and C++ use the call stack.

## Walkthrough

`[-10,9,20,null,null,15,7]`

```
node   best path bending here   gain sent to parent
9      9                        9
15     15                       15
7      7                        7
20     15 + 20 + 7 = 42         35
-10    9 - 10 + 35 = 34         25
answer 42
```

## Common mistakes

- A parent can extend only **one** side. Returning both children would make a path that forks.
- Start `best` at negative infinity, since every value may be negative.

## Follow-ups

- *Longest path in edges* (LeetCode 543): the same shape, adding heights where this adds sums.
