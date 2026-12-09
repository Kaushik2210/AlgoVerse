# 1008. Construct Binary Search Tree from Preorder Traversal

**Commonly asked at:** Amazon

Given an array `preorder` representing the preorder traversal of a binary search tree, reconstruct that tree and return its root. The tree is guaranteed to have unique values, and the input always corresponds to exactly one valid BST.

**Example 1:**
```
Input: preorder = [8,5,1,7,10,12]
Output: [8,5,10,1,7,null,12]
```

**Example 2:**
```
Input: preorder = [1,3]
Output: [1,null,3]
```

**Constraints:**
- 1 <= preorder.length <= 100
- 0 <= preorder[i] <= 1000
- All values are distinct
- preorder is guaranteed to be the preorder traversal of a BST

## Approach

The naive approach — insert each value one at a time into a BST using standard BST insertion — works and is simple, but there's a neater O(n) way that reads the array in one linear pass by exploiting what "preorder" plus "BST" together guarantee.

In preorder, each subtree occupies one contiguous run. Within the current run, the values immediately after the root that are smaller than it belong to its left subtree. The right subtree follows and still has to satisfy the upper bound inherited from ancestors.

So build recursively with an upper bound parameter. `build(bound)` looks at `preorder[i]`: if it's past the end of the array, or its value exceeds `bound`, there's no node here — return null without consuming anything. Otherwise, this value becomes the current node, advance `i`, then recursively build its left subtree with `node.val` as the new bound (anything from here up to node.val belongs on the left), and build its right subtree with the original `bound` still in effect (things belong on the right as long as they still satisfy whatever constraint an ancestor imposed).

Because `i` is shared mutable state across the whole recursion (not reset per call), each array value gets consumed exactly once, and the recursive bound-checking naturally sorts every value into the correct left-or-right slot without needing to search or partition the array explicitly.

**Time complexity:** O(n) — each node is consumed once, and each empty child slot adds at most one failed bound check.

**Space complexity:** O(h) for the recursion stack, up to O(n) for a skewed tree.

## Walkthrough

For `preorder = [9, 4, 2, 7, 6, 13, 11]`, take `9` as the root. Its left subtree has upper bound `9` and begins with `4`. Node `2` fits in the left subtree of `4`. The next value, `7`, exceeds the bound for that subtree, so leave it unread until building the right child of `4`. Under `7`, take `6` as its left child. The next value, `13`, exceeds the entire left subtree's bound of `9`, so it becomes the right child of `9`. Node `11` then becomes the left child of `13`.

```text
       9
      / \
     4   13
    / \  /
   2   7 11
      /
     6
```

## Common mistakes

- Advance the shared index only after accepting a value. A rejected value still belongs to a later subtree.
- Give a node's right subtree the inherited upper bound. This is what keeps `13` out of the entire subtree rooted at `4`.
- Start with a bound that admits the root. The input is guaranteed to be valid preorder for a BST, which is what lets the recursive construction infer the right subtree's lower bound.

## Follow-ups

- *O(n) build:* recurse with an upper bound and consume the next value while it is below the bound.
- *Alternative:* insert each value into the BST in O(n log n) average.
