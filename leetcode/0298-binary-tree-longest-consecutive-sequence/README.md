# 298. Binary Tree Longest Consecutive Sequence

**Commonly asked at:** Amazon, Google, Meta, TikTok

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

Given the root of a binary tree, find the length of the longest path where the node values are strictly consecutive increasing integers, and the path only moves from parent to child (a child must be exactly one more than its parent). The path doesn't need to start at the root or end at a leaf.

**Example 1:**
```
Input: root = [1,null,3,2,4,null,null,null,5]
Output: 3
Explanation: The longest consecutive path is 3 -> 4 -> 5.
```

**Example 2:**
```
Input: root = [2,null,3,2,null,1]
Output: 2
Explanation: The longest consecutive path is 2 -> 3, not 3 -> 2 -> 1 since the path must be increasing going down.
```

**Constraints:**
- The number of nodes in the tree is in the range [1, 3 * 10^4]
- -3 * 10^4 <= Node.val <= 3 * 10^4

## Approach

Python uses a top-down DFS with a stack of nodes and the lengths of consecutive runs ending at them. Start with length 1 at the root. If a child's value is exactly one more than its parent's, extend the run by one. Otherwise, start a new run of length 1 at that child. Track the largest length seen across all branches.

**Time complexity:** O(n), with one visit per node.

**Space complexity:** O(h) for the explicit DFS stack, where h is the tree height and can be n on a skewed tree.

Java and C++ use recursive postorder DFS. Their calls compute the best run starting at each node rather than carrying the length down from its parent. The walkthrough shows those starting lengths.

## Walkthrough

`[1,null,3,2,4,null,null,null,5]`

```
node 5   length 1
node 4   5 = 4 + 1 -> length 2
node 3   4 = 3 + 1 -> length 3      (2 does not continue the run)
node 1   3 is not 2 -> length 1
answer 3
```

## Common mistakes

- Visit children that break the run. A longer path may start below them.
- Reset the current run to one when a child breaks the consecutive sequence. The child can start a new run.

## Follow-ups

- *Increasing or decreasing, through a parent* (LeetCode 549): return both lengths from every node and join them.
