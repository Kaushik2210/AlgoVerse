# 222. Count Complete Tree Nodes

**Commonly asked at:** Google

You're given the root of a complete binary tree — every level is fully filled except possibly the last, and all nodes in the last level are pushed as far left as possible. Count the total number of nodes, faster than the trivial O(n) full traversal.

**Example 1:**
```
Input: root = [1,2,3,4,5,6]
Output: 6
```

**Example 2:**
```
Input: root = []
Output: 0
```

**Example 3:**
```
Input: root = [1]
Output: 1
```

**Constraints:**
- The number of nodes is in the range [0, 5 * 10^4]
- Design an algorithm faster than O(n)

## Approach

Just walking the whole tree and counting every node is O(n) and always correct, but it ignores the "complete tree" structure the problem hands over for free — that structure lets a lot of subtrees be counted without visiting them node by node.

The key fact about a complete binary tree: for any node, compute the height of its *leftmost* spine (always going left) and the height of its *rightmost* spine (always going right). If those two heights are equal, the subtree rooted there is a **perfect** binary tree — every level completely filled — and its node count is exactly `2^height - 1`, computable in O(1) without visiting a single other node.

Python follows just one child at each level. Let `height` count the levels of the current subtree. Measure the left spine of its right child.

- If the right child reaches height `height - 1`, the last level has nodes on the right. Completeness guarantees that the left subtree is full. Count it and the current node together as `1 << (height - 1)`, then descend right.
- Otherwise the right subtree has exactly `height - 2` full levels. Count it and the current node as `1 << (height - 2)`, then descend left.

The initial equal-spine check resolves a perfect tree immediately. The remaining walk reduces the known height by one after every descent.

**Time complexity:** O(log^2 n) worst case, with a spine scan at each level.
**Space complexity:** O(1), since the walk is iterative.

## Walkthrough

For `[10,20,30,40,50]`, the root has height 3 and its right subtree has height 1. Count the root and the full right subtree together as 2, then descend to 20. Its right child reaches the lowest level, so count 20 and its full left subtree together as 2. The remaining leaf 50 contributes one, giving 5.

## Common mistakes

- Count nodes along each spine, so a leaf has height `1`.
- Use the perfect-subtree formula only when both spine heights agree under the complete-tree guarantee.
- Include the current node with the full subtree you skip. Then descend into the other child.

## Follow-ups

- *Compare left and right heights:* if equal, the left subtree is perfect and has `2^h - 1` nodes. Recurse into the other side.
- *Cost:* O(log^2 n) rather than O(n).
