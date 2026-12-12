# 98. Validate Binary Search Tree

**Commonly asked at:** Amazon, Microsoft, Meta, Bloomberg

Given the root of a binary tree, determine if it's a valid binary search tree. A valid BST means: every node in a left subtree is strictly less than the node, every node in a right subtree is strictly greater than the node, and both subtrees are themselves valid BSTs.

**Example 1:**
```
Input: root = [2,1,3]
Output: true
```

**Example 2:**
```
Input: root = [5,1,4,null,null,3,6]
Output: false
Explanation: the root's value is 5, but its right subtree contains 3, which is less than 5.
```

**Constraints:**
- The number of nodes is in [1, 10^4]
- -2^31 <= Node.val <= 2^31 - 1

## Approach

Comparing a node only with its parent can miss a violation higher up the tree. If the root is 10 and its left child 5 has a right child 15, then 15 satisfies its relationship to 5 but violates the upper bound of 10.

Python uses a depth-first stack of `(node, low, high)` entries. The root starts with bounds of negative and positive infinity. Each node must satisfy `low < node.val < high`. For its left child, tighten the upper bound to the current value. For its right child, tighten the lower bound to the current value. Return false at the first violation, or true when the stack is empty.

Java and C++ walk the tree in-order with an explicit stack. Every visited value must be strictly greater than the previous value. Keep the previous node itself so the smallest and largest 32-bit integers can both appear in a valid tree.

**Time complexity:** O(n) worst case.

**Auxiliary space:** O(h), where h is the tree height. Python uses an explicit stack, and Java and C++ use the call stack.

## Walkthrough

```
      5
    /   \
   4     6
        / \
       3   7
```

Every child looks fine next to its parent, but `3` sits in the right subtree of `5`. It is checked against the range `(5, 6)` and rejected.

## Common mistakes

- Bounds are strict: duplicate values are not allowed.
- Node values can equal the 32-bit limits, so use infinity (or `None`) as the starting bounds.

## Follow-ups

- *Use in-order traversal.* A valid tree visits values in strictly increasing order, so you only track the previous one.
