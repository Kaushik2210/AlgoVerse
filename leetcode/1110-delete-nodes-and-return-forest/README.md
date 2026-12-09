# 1110. Delete Nodes And Return Forest

**Commonly asked at:** Amazon, Google

Given the root of a binary tree and a list `to_delete` of values to delete, delete every node whose value appears in `to_delete`. When a node is deleted, its children (if not also deleted) become roots of their own separate trees. Return the roots of every resulting tree, in any order.

**Example 1:**
```
Input: root = [1,2,3,4,5,6,7], to_delete = [3,5]
Output: [[1,2,null,4],[6],[7]]
Explanation: deleting 5 (a leaf) just removes it. Deleting 3 detaches its children 6 and 7, which become standalone trees since neither 6 nor 7 is itself deleted.
```

**Example 2:**
```
Input: root = [1,2,4,null,3], to_delete = [3]
Output: [[1,2,4]]
```

**Constraints:**
- The number of nodes in the tree is at most `1000`
- Each node has a distinct value between `1` and `1000`
- `to_delete.length <= 1000`
- `to_delete` contains distinct values between `1` and `1000`

## Approach

A node starts a tree in the forest if it survives and either has no parent or its parent is deleted. Python uses a stack of nodes paired with that root-candidate flag. The original root starts as a candidate.

When processing a node, add it to the forest if it is a surviving candidate. Schedule its children with a flag that indicates whether this node is deleted. Save each child on the stack before detaching its link if the child is scheduled for deletion. That keeps the descendants reachable for inspection even after a parent link is severed.

**Time complexity:** O(n + k) for visiting the n nodes and building the set of k deletion values.

**Space complexity:** O(h + k) for the Python stack and the deletion set, excluding the returned forest. Here h is the tree height.

## Walkthrough

Start with the level-order tree `[1, 2, 3, 4, 5, 6, 7]` and delete `[1, 3, 6]`. Deleting root `1` makes its children potential roots. Node `2` survives and keeps children `4` and `5`. Node `3` is also deleted, so look at its children next. Node `6` is deleted and contributes no tree. Node `7` survives as a separate root. The forest contains trees `[2, 4, 5]` and `[7]`.

## Common mistakes

- Add a potential root only if it survives.
- Keep traversing through deleted nodes. Their surviving descendants can become separate trees.
- Save a child on the traversal stack before removing its link. Otherwise its surviving descendants can be lost.

## Follow-ups

- *Post-order:* process children first and return null for a deleted node. Add its surviving children to the result.
- *Root special case:* a root that is not deleted joins the forest.
