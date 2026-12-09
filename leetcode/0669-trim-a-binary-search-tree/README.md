# 669. Trim a Binary Search Tree

**Commonly asked at:** Facebook, Google

Given the root of a binary search tree and a range `[low, high]`, trim the tree so that every remaining node's value lies within that range. Nodes outside the range should be removed, but the BST structure and ordering of what remains must be preserved — a removed node's in-range descendants should be reattached appropriately, not discarded.

**Example 1:**
```
Input: root = [1,0,2], low = 1, high = 2
Output: [1,null,2]
```

**Example 2:**
```
Input: root = [3,0,4,null,2,null,null,1], low = 1, high = 3
Output: [3,2,null,1]
```

**Constraints:**
- The number of nodes is in [1, 10^4]
- 0 <= Node.val <= 10^4
- All node values are unique
- root is guaranteed to be a valid BST
- low <= high

## Approach

Python first finds a root within `[low, high]`. At a node below `low`, move right because its left subtree is also too small. At a node above `high`, move left because its right subtree is also too large. If this search runs out of nodes, the trimmed tree is empty.

Once the root is in range, walk down its left boundary. When a left child falls below `low`, replace it with its right child and check that replacement at the same parent. When the left child is in range, its right subtree is in range by BST ordering, so continue down the left. On the right boundary, replace each right child above `high` with its left child, and continue right once the child is in range. These pointer updates preserve the structure of the surviving nodes.

Java and C++ recursively trim subtrees and reattach the roots returned by those calls.

**Python time complexity:** O(h) for a tree of height h. The root search and the two boundary walks each follow a descending path, so the worst case for a skewed tree is O(n).

**Python space complexity:** O(1) auxiliary space. Java and C++ use O(h) call stack space and take O(n) time in the worst case.

## Walkthrough

Trim the level-order tree `[10, 4, 14, 2, 7, 12, 17, null, null, 6, 8]` to `[6, 12]`.

1. Keep root `10` and trim both of its subtrees.
2. Node `4` is below the lower bound. Skip its left subtree rooted at `2` and continue with `7`. Keep `7` and its children `6` and `8`, then attach `7` as the left child of `10`.
3. Node `14` is above the upper bound. Skip its right subtree rooted at `17` and attach `12` as the right child of `10`.
4. The trimmed tree in level order is `[10, 7, 12, 6, 8]`.

## Common mistakes

- Retain values equal to either bound. Both `6` and `12` survive this example.
- Below `low`, search the right subtree for a replacement. Above `high`, search the left subtree.
- Capture the returned root at the call site. When splicing out an out-of-range child, check its replacement before continuing down the boundary.

## Follow-ups

- *Rule:* if a node is below the range, return its trimmed right subtree. If above, return its trimmed left subtree.
- *Otherwise* trim both children and keep the node.
