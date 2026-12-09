# 113. Path Sum II

**Commonly asked at:** Amazon

Given the root of a binary tree and an integer `targetSum`, return all root-to-leaf paths where the sum of the node values along the path equals `targetSum`. Each path should be returned as a list of node values.

**Example 1:**
```
Input: root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22
Output: [[5,4,11,2],[5,8,4,5]]
```

**Example 2:**
```
Input: root = [1,2,3], targetSum = 5
Output: []
```

**Example 3:**
```
Input: root = [1,2], targetSum = 0
Output: []
```

**Constraints:**
- The number of nodes in the tree is in the range [0, 5000]
- -1000 <= Node.val <= 1000
- -1000 <= targetSum <= 1000

## Approach

The Python solution uses an explicit stack for depth-first search and shares one running `path` across all branches. When visiting a node, append its value to `path` and subtract it from the remaining target. At a leaf with zero remaining, save a copy of `path`.

Push a backtracking marker before pushing the node's children. Push the right child before the left so the left subtree is processed first. When the marker comes off the stack, both subtrees have been processed and the current node's value can be popped from `path`.

**Time complexity:** O(n + L), where n is the number of nodes and L is the total number of values in the returned paths. This is O(n²) in the worst case.

**Space complexity:** O(h) auxiliary space for the stack and running path, where h is the tree's height. The returned paths use O(L) space.

## Walkthrough

Use the level-order tree `[4, 2, -1, null, -2, 1, 2]` with `targetSum = 4`. Visiting `4` leaves `0` remaining. On the left, visiting `2` and then the leaf `-2` takes the remainder from `0` to `-2` and back to `0`. The method saves a copy of `[4, 2, -2]`.

Backtracking pops `-2` and `2`, leaving `[4]` before the search visits `-1`. This makes the remainder `1`. The leaf `1` brings it to zero and contributes `[4, -1, 1]`. The other leaf, `2`, leaves a remainder of `-1`.

The method returns `[[4, 2, -2], [4, -1, 1]]`.

## Common mistakes

- Check for a leaf before saving a match. The root already uses up the target in this example.
- Copy `path` when saving a match and pop once per visited node so later branches start with the correct prefix.
- Keep exploring when the remainder is negative, because a negative descendant can bring it back to zero.

## Follow-ups

- *Backtracking path:* push and pop on one shared list, and copy it only when a leaf hits the target.
- *Negative values:* no pruning on the running sum.
