# 623. Add One Row to Tree

**Commonly asked at:** Google, Bloomberg

Given the root of a binary tree, and two integers `val` and `depth`, add a new row of nodes all holding value `val` at the given `depth`. Every existing node currently at `depth - 1` gets both a new left child and a new right child holding `val`; the node's original left subtree hangs off the new left child's left, and the original right subtree hangs off the new right child's right. Depth of the root is 1. If `depth == 1`, a brand new root holding `val` is created, with the entire original tree as its left child.

**Example 1:**
```
Input: root = [4,2,6,3,1,5], val = 1, depth = 2
Output: [4,1,1,2,null,null,6,3,1,5]
Explanation: the root gets two new children at depth 2. The subtrees rooted at 2 and 6 attach to the new left and right children, respectively.
```

**Example 2:**
```
Input: root = [4,2,null,3,1], val = 1, depth = 3
Output: [4,2,null,1,1,3,null,null,1]
```

**Constraints:**
- The number of nodes in the tree is in the range `[1, 10^4]`
- The tree depth is in the range `[1, 10^4]`
- `-100 <= Node.val <= 100`
- `-10^5 <= val <= 10^5`
- `1 <= depth <= the depth of tree + 1`

## Approach

This is an iterative DFS that tracks the current depth, with the actual insertion happening one level above the target: to insert a row at `depth`, walk down to every node currently sitting at `depth - 1` and splice new nodes in between it and its existing children.

Special case: if `depth == 1`, there's no "level 0" node to attach a new row under — the entire tree just gets wrapped by a brand new root, with the original tree as its left child.

Otherwise, push the root and its depth onto a stack. At `depth - 1`, insert both new children and attach the original left subtree to the new left child's left and the original right subtree to the new right child's right. Stop descending that branch. At shallower levels, push the existing children with their depths incremented by one.

**Time complexity:** O(n) — in the worst case (a `depth` reaching the tree's full height) every node is visited.

**Space complexity:** O(h) auxiliary space for the stack, where h is the tree height. The inserted row uses two new nodes per parent at `depth - 1`, or one new node when `depth == 1`.

## Walkthrough

Insert a row of 9s at depth 2 in this tree. The root is at depth 1.

```text
before        after
   4             4
  / \           / \
 2   6         9   9
              /     \
             2       6
```

The original left subtree attaches as the new left node's left child. The original right subtree attaches as the new right node's right child.

## Common mistakes

- Insert at parents on depth `depth - 1`, then stop descending that branch. Continuing into the new row could shift the old subtree again.
- Handle depth 1 separately. The new row is a new root with the entire old tree as its left child.

## Follow-ups

- *Depth 1:* the new node becomes the root with the old tree as its left child.
- *Other depths:* at depth `d - 1`, insert two new nodes whose children are the old left and right subtrees.
