# 199. Binary Tree Right Side View

**Commonly asked at:** Amazon, Meta, Microsoft

You're given the root of a binary tree. Imagine standing to the right of it — return the values of the nodes you can see, ordered from top to bottom.

**Example 1:**
```
Input: root = [1,2,3,null,5,null,4]
Output: [1,3,4]
```

**Example 2:**
```
Input: root = [1,2,3,4,null,null,null,5]
Output: [1,3,4,5]
```

**Example 3:**
```
Input: root = []
Output: []
```

**Constraints:**
- The number of nodes is in the range [0, 100]
- -100 <= Node.val <= 100

## Approach

Visit the tree depth-first, always processing the right subtree before the left. The first node reached at each depth is the rightmost node at that depth. Save it and keep traversing, since the left subtree can contain deeper nodes.

Push the left child before the right child so the right child comes off the stack first.

**Time complexity:** O(n) for n nodes.
**Space complexity:** O(h) for the traversal stack, excluding the result.

## Walkthrough

`[1,2,3,null,5,null,4]`

```
level [1]      see 1
level [2,3]    see 3
level [5,4]    see 4
```

## Common mistakes

- Following only right children fails when the left subtree is deeper.
- With a LIFO stack, push the left child first so the right child is processed first.

## Follow-ups

- *Level-order version:* run a breadth-first pass and keep the last node of each level.
- *Left side view:* visit left before right and keep the first node seen at each new depth, or take the first node of each level.
