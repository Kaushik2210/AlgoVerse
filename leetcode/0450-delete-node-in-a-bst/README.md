# 450. Delete Node in a BST

**Commonly asked at:** Microsoft, Meta, Google

You're given the root of a binary search tree and a value `key`. Delete the node with that value from the tree and return the new root, keeping the BST property intact. If no node has that value, return the tree unchanged.

**Example 1:**
```
Input: root = [5,3,6,2,4,null,7], key = 3
Output: [5,4,6,2,null,null,7]
Explanation: 3 is replaced by 4 (its in-order successor); one valid answer among several.
```

**Example 2:**
```
Input: root = [5,3,6,2,4,null,7], key = 0
Output: [5,3,6,2,4,null,7]
Explanation: There's no node with value 0, so nothing changes.
```

**Example 3:**
```
Input: root = [], key = 0
Output: []
```

**Constraints:**
- The number of nodes is in the range [0, 10^4]
- All node values are unique
- root is a valid BST

## Approach

Walk down the BST to find the key and keep a reference to the matching node's parent. If the key is absent, return the original root. A node with at most one child can be replaced by that child. A leaf's replacement is empty.

When the matching node has two children, find its in-order successor by following left pointers from its right child. If the successor is deeper than the immediate right child, reconnect its parent to the successor's right child, then give the successor the original right subtree. An immediate right child already has the correct right subtree. In both cases, give the successor the original left subtree. Moving the successor itself preserves the identity of every surviving node.

Connect the replacement to the matching node's parent. If the matching node was the root, return the replacement as the new root.

**Time complexity:** O(h), where h is the tree height. The search and successor lookup each follow one downward path.

**Space complexity:** O(1) auxiliary space for node references.

## Walkthrough

Use `root = [8,3,13,null,null,10,15,null,11]` and `key = 8`. The matching node has two children, so the code starts at its right child 13 and follows the left pointer to 10.

Move 11 to `13.left` to fill the successor's old position. Give 10 the original left and right subtrees rooted at 3 and 13, then return 10 as the new root. The returned tree is `[10,3,13,null,null,11,15]` in level order.

## Common mistakes

- Find the successor by following left pointers from the right child until there are none.
- Reattach the successor's right child to its former parent when moving a deeper successor.
- Keep the successor's existing right link when the successor is the immediate right child.

## Follow-ups

- *Two valid replacements:* the in-order successor or predecessor both keep the BST property.
- *Balance:* repeated deletes can skew the tree. A self-balancing tree restores height after each removal.
