# 938. Range Sum of BST

**Commonly asked at:** Facebook

Given the root of a binary search tree and two integers `low` and `high`, return the sum of every node's value that falls within the inclusive range `[low, high]`.

**Example 1:**
```
Input: root = [10,5,15,3,7,null,18], low = 7, high = 15
Output: 32
Explanation: 7 + 10 + 15 = 32
```

**Example 2:**
```
Input: root = [10,5,15,3,7,13,18,1,null,6], low = 6, high = 10
Output: 23
```

**Constraints:**
- The number of nodes is in [1, 2 * 10^4]
- 1 <= Node.val <= 10^5
- All node values are unique
- low <= high

## Approach

Start an explicit DFS stack with the root, or return zero for an empty tree. Pop a node and add its value if it lies in the inclusive range. Push its left child only when the node's value exceeds `low`, and push its right child only when the value is less than `high`. Values are unique, so a subtree on the other side of a node exactly at a bound can also be skipped.

Java and C++ use recursive DFS and prune a subtree when the current value falls strictly outside the range.

**Time complexity:** O(n) worst case for n nodes. BST ordering can prune entire subtrees.

**Space complexity:** O(h) for Python's explicit stack or the Java and C++ call stack, where h is the tree height.

## Walkthrough

Use the level-order tree `[11, 5, 17, 2, 8, 14, 20, null, null, 7, 9]` with `low = 7` and `high = 14`.

1. Node 11 is within range, so count it and inspect both branches.
2. Node 5 is too small, so skip its left subtree containing 2. Its right subtree contributes `8 + 7 + 9 = 24`.
3. Node 17 is too large, so skip its right subtree containing 20. The left subtree contributes 14, which is the upper bound.

The output is `11 + 24 + 14 = 49`.

## Common mistakes

- Include nodes equal to either bound. With unique values, Python skips the left subtree at or below `low` and the right subtree at or above `high`.

## Follow-ups

- *Skip the left subtree* when the node value is at most `low`, and the right subtree when it is at least `high`.
- *Cost:* proportional to the part of the tree inside the range plus the path to it.
