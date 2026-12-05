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

"Sum of everything greater than this node" is exactly a suffix sum, if the nodes are visited from largest to smallest. A standard inorder traversal (left, node, right) visits BST nodes from smallest to largest — reversing it (right, node, left) visits them from largest to smallest instead, which is exactly the order needed.

Walk the tree with this reverse-inorder traversal while keeping a running sum that accumulates as larger nodes are visited first. At each node: recurse right first (visiting everything strictly greater), add the current node's original value to the running sum, overwrite the node's value with that updated running sum, then recurse left (visiting everything strictly smaller, which still needs the running sum as it stands now — including everything visited so far, which is everything greater than or equal to the current node).

Because the running sum already includes the current node's own value by the time it's assigned, each node ends up holding "original value + sum of everything strictly greater" as required.

**Time complexity:** O(n) — every node is visited exactly once.

**Space complexity:** O(h) for the recursion stack; the tree is modified in place with no extra data structures.

## Walkthrough

Use the BST `[4,-2,9,null,1]` in level order. Reverse in-order visits the original values `9, 4, 1, -2`.

The running sum becomes 9 at the right child, 13 at the root, and 14 at node 1 in the left subtree. Then the original `-2` lowers the sum to 12. Each node receives the running sum immediately after its own value is added.

The tree keeps its shape and has level order `[13,12,9,null,14]`.

## Common mistakes

- Visit right, node, then left so the running sum already includes every greater value.
- Add the node's original value to the running sum before overwriting the node.
- Reset the running sum at the start of each conversion, including when reusing a solution instance.
