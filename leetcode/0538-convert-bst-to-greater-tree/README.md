# 538. Convert BST to Greater Tree

**Commonly asked at:** Amazon, Uber

Given the root of a binary search tree, transform it into a "Greater Tree" where every node's new value is the original value plus the sum of all values greater than it in the original tree.

**Example 1:**
```
Input: root = [4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]
Output: [30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]
```

**Example 2:**
```
Input: root = [0,null,1]
Output: [1,null,1]
```

**Constraints:**
- The number of nodes is in [0, 10^4]
- -10^4 <= Node.val <= 10^4
- All node values are unique
- root is guaranteed to be a valid BST

## Approach

Reverse inorder visits BST values from largest to smallest. Save each node on a stack while descending through its right children. When that descent ends, pop the next node, add its original value to the running sum, and overwrite its value with that sum. Continue from its left child. The assigned sum includes the node's original value and every greater value.

**Time complexity:** O(n). Every node is pushed and popped once.

**Space complexity:** O(h) for the traversal stack, where h is the tree height. The original nodes and child links are retained.

## Walkthrough

Use the BST `[4,-2,9,null,1]` in level order. Reverse in-order visits the original values `9, 4, 1, -2`.

The running sum becomes 9 at the right child, 13 at the root, and 14 at node 1 in the left subtree. Then the original `-2` lowers the sum to 12. Each node receives the running sum immediately after its own value is added.

The tree keeps its shape and has level order `[13,12,9,null,14]`.

## Common mistakes

- Visit right, node, then left so the running sum already includes every greater value.
- Add the node's original value to the running sum before overwriting the node.
- Reset the running sum at the start of each conversion, including when reusing a solution instance.

## Follow-ups

- *Reverse in-order* (right, node, left) visits values from largest to smallest, so a running total is the sum of all greater values.
- *Same idea* as Binary Search Tree to Greater Sum Tree.
