# 109. Convert Sorted List to Binary Search Tree

**Commonly asked at:** Amazon, Microsoft

Given the head of a singly linked list where elements are sorted in ascending order, convert it to a height-balanced binary search tree.

**Example 1:**
```
Input: head = [-10,-3,0,5,9]
Output: [0,-3,9,-10,null,5]
Explanation: One valid balanced BST from this list is [0,-3,9,-10,null,5,null,null,null,null,null].
```

**Example 2:**
```
Input: head = []
Output: []
```

**Constraints:**
- The number of nodes is in the range [0, 2 * 10^4]

## Approach

An inorder traversal of a BST visits the left subtree, then its root, then its right subtree. The sorted linked list already gives the values in that order.

Python first counts the nodes. To build a subtree with `size` nodes, build its first `size // 2` nodes on the left, then consume the cursor's value for the root and advance once. Build the remaining nodes on the right. Splitting by size keeps both sides balanced, and the original list links stay intact.

**Python time complexity:** O(n) for the length scan and the inorder build.

**Python auxiliary space:** O(log n) for the balanced recursion stack, excluding the output tree.

## Walkthrough

Use the list `[-8, -1, 3, 7]`. A tree of size four needs two nodes on the left. That left subtree consumes `-8` as its left leaf and `-1` as its root. The shared cursor now points at `3`, which becomes the main root. The right subtree consumes the remaining `7`.

The tree in level order is `[3, -1, 7, -8]`.

## Common mistakes

- Return immediately for a subtree of size zero. It consumes no list node.
- Advance the cursor after building the left subtree and reading the root value. Advancing before the left recursion skips its first value.

## Follow-ups

- *O(n log n):* find the middle each time, which is simple.
- *O(n):* count the nodes, then build the tree by an in-order recursion that consumes the list head as it goes.
