# 701. Insert into a Binary Search Tree

**Commonly asked at:** Amazon, Microsoft

You're given the root of a binary search tree and a value `val`. Insert `val` into the tree so the result is still a valid BST, and return the root. There can be multiple valid trees after the insertion — any of them is acceptable.

**Example 1:**
```
Input: root = [4,2,7,1,3], val = 5
Output: [4,2,7,1,3,5]
```

**Example 2:**
```
Input: root = [40,20,60,10,30,50,70], val = 25
Output: [40,20,60,10,30,50,70,null,null,25]
```

**Example 3:**
```
Input: root = [], val = 5
Output: [5]
```

**Constraints:**
- The number of nodes is in the range [0, 10^4]
- All node values are unique
- -10^8 <= Node.val, val <= 10^8

## Approach

The Python solution searches for the insertion point with a loop. From each node, follow the left child when the new value is smaller and the right child when it is larger. When that child is missing, attach the new node there and return the original root. For an empty tree, create and return the root directly.

**Time complexity:** O(h), where h is the tree height.

**Space complexity:** O(1) auxiliary space in Python. A recursive version uses O(h) stack space.

## Walkthrough

For `root = [8, 4, 12, 2, 6, 10, 14]`, insert `5`. Move left at `8`, right at `4`, and left at `6`. That child is empty, so attach a new leaf there and return the original root. The resulting level-order representation is `[8, 4, 12, 2, 6, 10, 14, null, null, 5]` after omitting trailing nulls.

## Common mistakes

- Attach the leaf to the correct child of the last existing node. Changing only the traversal variable leaves the tree untouched.
- Return the original root after insertion into a nonempty tree.
- When the starting tree is empty, the newly created node itself becomes the root.

## Follow-ups

- *Always valid to insert as a new leaf,* so descend to a null link and attach the node.
- *No rebalancing:* the tree can become skewed after sorted inserts.
