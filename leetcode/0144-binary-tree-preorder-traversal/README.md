# 144. Binary Tree Preorder Traversal

**Commonly asked at:** Microsoft, Amazon

Given the root of a binary tree, return the preorder traversal of its node values (visit the node itself, then its left subtree, then its right subtree).

**Example 1:**
```
Input: root = [1,null,2,3]
Output: [1,2,3]
```

**Example 2:**
```
Input: root = [1,2,3,4,5,null,8,null,null,6,7,null,9]
Output: [1,2,4,5,6,7,3,8,9]
```

**Example 3:**
```
Input: root = []
Output: []
```

**Constraints:**
- Number of nodes in the tree is in [0, 100]
- -100 <= Node.val <= 100

## Approach

Recursively this is a one-liner: visit the node, recurse left, recurse right. The iterative version (useful because it avoids recursion depth limits and is a common follow-up ask) uses an explicit stack, and the trick is getting the push order right so nodes pop off in the correct root-left-right order.

Push the root onto a stack. Then repeatedly pop a node, record its value, and push its children — but push right before left, so that left is on top of the stack and gets processed first (stacks are LIFO, so the last thing pushed is the first thing popped). Skip pushing null children. Keep going until the stack is empty.

**Time complexity:** O(n) — every node is visited and pushed/popped exactly once.

**Space complexity:** O(n) — the stack holds up to O(h) nodes at a time in the worst case for a balanced tree, but can hold up to O(n) for a completely skewed tree; the output list itself is also O(n).

## Walkthrough

Use the level-order tree `[7, 3, 9, null, 5, 8]`. The method pops `7` and records it. It pushes `9` followed by `3`, making `3` the next node to pop.

After recording `3`, the method pushes its right child `5`. That node is popped before the pending `9`. Popping `9` pushes its left child `8` onto the stack, and the final pop records `8`.

The method returns `[7, 3, 5, 9, 8]`.

## Common mistakes

- Record each node as soon as it is popped so it appears before its descendants.
- Push the right child first so the left subtree is processed before the right subtree.

## Follow-ups

- *Iterative form:* push the right child first so the left child is popped next.
- *Constant space:* Morris traversal works for preorder too, visiting a node when it first creates the thread.
