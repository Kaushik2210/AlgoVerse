# 965. Univalued Binary Tree

**Commonly asked at:** Amazon, Google

A binary tree is univalued if every node in it has the same value. Given the root of a binary tree, return whether it's univalued.

**Example 1:**
```
Input: root = [1,1,1,1,1,null,1]
Output: true
```

**Example 2:**
```
Input: root = [2,2,2,5,2]
Output: false
Explanation: node 5 breaks the pattern — every other node is 2.
```

**Constraints:**
- The number of nodes in the tree is in the range `[1, 100]`
- `0 <= Node.val <= 99`

## Approach

A simple DFS comparing every node's value against a single fixed target — the root's own value, since if any node differs from the root, the tree can't be univalued (and if the root matches everything, it trivially matches itself too).

Recurse: an empty subtree (`None`) is vacuously fine and contributes nothing to break the check. If the current node's value doesn't match `root.val`, the whole tree fails immediately. Otherwise, the check passes for this node, and the answer depends on whether both the left and right subtrees also pass the same check.

**Time complexity:** O(n) — every node is visited once, with the DFS short-circuiting as soon as a mismatch is found.

**Space complexity:** O(h) for the recursion stack, where h is the tree's height.

## Walkthrough

Take the level-order tree `root = [7, 7, 7, null, 4]`. The root sets the target to `7`. DFS checks the left child `7`, accepts its empty left subtree, then finds `4` in its right subtree. That mismatch short-circuits the remaining traversal. The output is `false`.

## Common mistakes

- Check both child subtrees even when the root and its immediate children agree. A deeper descendant can still differ.
- Treat a missing child as a successful subtree check. Sparse trees can be univalued.

## Follow-ups

- *Single value check:* compare every node with the root's value.
- *Early exit:* return false as soon as one mismatch is found.
