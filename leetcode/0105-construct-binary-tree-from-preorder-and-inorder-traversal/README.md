# 105. Construct Binary Tree from Preorder and Inorder Traversal

**Commonly asked at:** Amazon, Microsoft, Meta

You're given two integer arrays `preorder` and `inorder`, representing the preorder and inorder traversal of the same binary tree (values are unique). Rebuild the tree and return its root.

**Example 1:**
```
Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
Output: [3,9,20,null,null,15,7]
```

**Example 2:**
```
Input: preorder = [-1], inorder = [-1]
Output: [-1]
```

**Constraints:**
- 1 <= preorder.length <= 3000
- inorder.length == preorder.length
- All values in each traversal are unique

## Approach

Preorder visits the root before its children. Inorder visits each node after its left subtree and before its right subtree.

Python creates the root from the first preorder value. It keeps a stack of nodes still awaiting their inorder visit and a cursor at the next inorder value. If the stack's top does not match that value, the next preorder node is the top node's left child. On a match, pop and advance the inorder cursor for every consecutive match. The next preorder node is the right child of the last node popped. Push each new node so it can be matched on a later iteration.

Java and C++ use the same stack construction. The walkthrough uses inorder ranges to identify the subtrees in the result.

**Time complexity:** O(n). Each node is pushed once and popped at most once.

**Auxiliary space:** O(h) for the stack, where h is the tree height, excluding the result.

## Walkthrough

`preorder = [3,9,20,15,7]`, `inorder = [9,3,15,20,7]`

```
root 3     left: [9]        right: [15,20,7]
next 9     leaf
next 20    left: 15         right: 7
```

## Common mistakes

- Build the left subtree first, since preorder lists it first.
- Unique values let the stack identify the next inorder node by value.

## Follow-ups

- *Inorder and postorder* (LeetCode 106): read roots from the end and build the right side first.
