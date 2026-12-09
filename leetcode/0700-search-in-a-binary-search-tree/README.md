# 700. Search in a Binary Search Tree

**Commonly asked at:** Amazon, Microsoft

You're given the root of a binary search tree and an integer `val`. Find the node in the tree whose value equals `val` and return the subtree rooted at that node. If no such node exists, return `null`.

**Example 1:**
```
Input: root = [4,2,7,1,3], val = 2
Output: [2,1,3]
```

**Example 2:**
```
Input: root = [4,2,7,1,3], val = 5
Output: []
```

**Constraints:**
- The number of nodes is in the range [1, 5000]
- 1 <= Node.val <= 10^7
- root is a valid BST

## Approach

A plain binary tree would need to check every node in the worst case, since there's no way to know which subtree a value might be hiding in. A BST removes that uncertainty: at every node, the ordering guarantees which side a target value has to be on.

Starting at the root, compare `val` to the current node's value. If they're equal, this is the node to return. If `val` is smaller, the target — if it exists — must be in the left subtree, since everything in the right subtree is guaranteed larger. Symmetrically, if `val` is larger, go right. If a `null` is ever reached before finding a match, the value simply isn't in the tree.

This can be written recursively or as a plain iterative loop — since only one branch is ever explored, there's no need for a stack or queue.

**Time complexity:** O(h) where h is the tree height — O(log n) for a balanced BST, O(n) worst case for a skewed one.

**Space complexity:** O(1) iteratively, or O(h) for the recursion stack if written recursively.

## Walkthrough

For `root = [8, 4, 12, 2, 6, 10, 14]` in level order, search for `4`. At `8`, the target is smaller, so follow the left child. The next node matches, and the returned subtree is `[4, 2, 6]`. Searching for `11` instead takes the path `8 → 12 → 10 → null` and returns `null`.

## Common mistakes

- Return the matching node itself so its children are included in the result.
- Follow the direction implied by the current comparison. After moving right from `8` while looking for `11`, you still need to move left at `12`.
- Check whether a child exists before reading its value. Reaching `null` ends the search.

## Follow-ups

- *Loop instead of recursion:* move left or right until the value matches or the node is null. O(1) space.
- *Cost:* O(height), which is O(log n) when balanced and O(n) when skewed.
