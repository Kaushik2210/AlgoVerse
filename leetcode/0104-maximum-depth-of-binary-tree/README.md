# 104. Maximum Depth of Binary Tree

**Commonly asked at:** Amazon, Google, LinkedIn

Given the root of a binary tree, find its maximum depth — the number of nodes along the longest path from the root down to the farthest leaf.

**Example 1:**
```
Input: root = [3,9,20,null,null,15,7]
Output: 3
```

**Example 2:**
```
Input: root = [1,null,2]
Output: 2
```

**Constraints:**
- The number of nodes is in the range [0, 10^4]

## Approach

Python uses depth-first traversal. An empty tree has depth zero. Otherwise, push the root with depth 1. Each time you pop a node, update the maximum depth and push its children with depth one greater. The largest depth seen is the answer.

Java and C++ use the recursive recurrence shown in the walkthrough. An empty subtree has depth 0, and a node's depth is 1 plus the larger depth of its two subtrees.

**Time complexity:** O(n), with one visit per node.

**Auxiliary space:** O(h) for Python's explicit stack and the Java and C++ call stacks, where h is the tree height.

## Walkthrough

`[3,9,20,null,null,15,7]`

```
9, 15, 7 are leaves   -> 1 each
node 20               -> 1 + max(1, 1) = 2
node 3                -> 1 + max(1, 2) = 3
```

## Common mistakes

- Depth counts **nodes**, not edges, so a single node has depth 1.
- Start the root at depth 1. An empty tree has depth 0.

## Follow-ups

- *Minimum depth* (LeetCode 111) is not just `min`: a missing child is not a leaf.
- *Count levels with breadth-first traversal.* A queue uses O(w) space, where w is the maximum number of nodes at a single level.
