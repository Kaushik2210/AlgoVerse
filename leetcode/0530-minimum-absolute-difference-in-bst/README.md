# 530. Minimum Absolute Difference in BST

**Commonly asked at:** Amazon, Microsoft

You're given the root of a binary search tree. Return the minimum absolute difference between the values of any two distinct nodes in the tree.

**Example 1:**
```
Input: root = [4, 2, 6, 1, 3]
Output: 1
```

**Example 2:**
```
Input: root = [1, 0, 48, null, null, 12, 49]
Output: 1
```

**Constraints:**
- The number of nodes in the tree is in the range [2, 10^4]
- 0 <= Node.val <= 10^5

## Approach

The brute-force way is to collect every node's value into a list, sort it, and scan adjacent pairs for the smallest gap — that works but does more than necessary given what a BST already hands you for free.

An in-order traversal of a BST visits node values in strictly ascending order. That means the sorted list from the brute-force approach falls out naturally just by walking the tree in-order — no separate sort step needed. And since the values come out sorted, the minimum absolute difference between *any* two nodes must occur between some pair of *adjacent* values in that sorted order (any non-adjacent pair has a gap at least as large, since everything in between only adds distance). So it's enough to track the previous value seen during the in-order walk and, at each step, compare the current node's value against it, keeping a running minimum.

Python pushes the left path onto a stack, then pops the next node in sorted order. Compare it with the previous value, update the previous value, and continue from its right child. Java and C++ use recursive in-order traversal with the same adjacent-value comparison.

**Time complexity:** O(n) — every node is visited exactly once.

**Space complexity:** O(h) for the Python traversal stack or the Java and C++ call stack, where h is the tree's height (O(log n) balanced, O(n) worst case skewed).

## Walkthrough

For the BST `[9, 4, 13, 2, 7, 12, 18]` in level order, the in-order traversal yields `[2, 4, 7, 9, 12, 13, 18]`. The consecutive gaps are `[2, 3, 2, 3, 1, 5]`. The smallest gap is `1`, between `12` and `13`.

## Common mistakes

- Compare consecutive values in in-order traversal across subtree boundaries. For example, in `[10, 4, 16, null, 9]`, the closest values are `9` and `10`, which are not a parent–child pair.
- Compare the current value with the previous value before updating the previous value. Updating first makes every computed gap zero.

## Follow-ups

- *In-order is sorted,* so the minimum difference is between adjacent values. Track the previous node as you go.
- *No extra array needed.*
