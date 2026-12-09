# 998. Maximum Binary Tree II

**Commonly asked at:** Meta

`root` is the maximum binary tree (as defined in problem 654) built from some array. You're told a new value `val` was appended to the **end** of that original array, and asked to return the root of the maximum binary tree that would be built from the new, longer array — without rebuilding from scratch.

**Example 1:**
```
Input: root = [4,1,3,null,null,2], val = 5
Output: [5,4,null,1,3,null,null,2]
Explanation: 5 is bigger than everything already in the tree, and since it's appended at the end of the array, it becomes the new overall root with the entire old tree as its left subtree.
```

**Example 2:**
```
Input: root = [5,2,4,null,1], val = 3
Output: [5,2,4,null,1,null,3]
Explanation: 3 is smaller than the root (5), so it belongs somewhere in the right subtree. It's also smaller than 4 (the current right child), so it becomes 4's new right child.
```

**Constraints:**
- The number of nodes in the tree is in the range `[1, 100]`
- `1 <= Node.val <= 100`
- All values in the tree are distinct
- `val > 0`
- `val` is distinct from every value already in the tree

## Approach

Appending a value affects only the right spine. A larger existing maximum stays in place. Follow its right link, because the new value occurs after it in the original array.

Stop at the first subtree whose root is smaller than the new value, or at an empty right link. Place the new node there and attach the displaced subtree as its left child. The old elements in that subtree all occur before the appended value. If the new value exceeds the root, it becomes the new root.

**Time complexity:** O(h) for the right-spine walk.
**Space complexity:** O(1) auxiliary space in Python, excluding the new node.

## Walkthrough

With `[9,3,6,null,null,4,2]` and `val = 7`, keep 9 as the root. Insert 7 between 9 and 6. The entire subtree rooted at 6 becomes the left child of 7. The level-order result is `[9,3,7,null,null,6,null,4,2]`.

## Common mistakes

- Preserve the displaced subtree by attaching it to the new node before overwriting the parent's right link.
- Return the new node only when it becomes the root of the whole tree.

## Follow-ups

- *Appended value goes on the right spine:* go right until a smaller node, then place the new node there with the old subtree as its left child.
- *Largest value* becomes the new root.
