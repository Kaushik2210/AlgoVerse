# 1430. Check If a String Is a Valid Sequence from Root to Leaves Path in a Binary Tree

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

You're given the root of a binary tree and an array `arr`. Return `true` if `arr` represents the values along some root-to-**leaf** path in the tree, in order — meaning the path must actually end at a leaf (a node with no children), not just stop partway through the tree.

**Example 1:**
```
Input: root = [0,1,0,0,1,0,null,null,1,0,0], arr = [0,1,0,1]
Output: true
Explanation: The path 0 -> 1 -> 0 -> 1 exists and ends at a leaf.
```

**Example 2:**
```
Input: root = [0,1,0,0,1,0,null,null,1,0,0], arr = [0,0,1]
Output: false
Explanation: Following 0 -> 0 reaches a node whose only child has value 0, not 1, so no root-to-leaf path spells out 0, 0, 1.
```

**Example 3:**
```
Input: root = [0,1,0,0,1,0,null,null,1,0,0], arr = [0,1,1]
Output: false
Explanation: The path 0 -> 1 -> 1 does not exist as a root-to-leaf path.
```

**Constraints:**
- The number of nodes in the tree is in the range [1, 5000]
- 0 <= Node.val <= 9
- 1 <= arr.length <= 5000
- 0 <= arr[i] <= 9

## Approach

Python uses a DFS stack of `(node, index)` pairs to match the tree and array in lockstep. If the node's value differs from the current array entry, skip that branch. If the node matches the final entry, return true only when it is a leaf. Otherwise, add its existing children to the stack with the next index. Return false if no branch matches all the way to a leaf.

**Time complexity:** O(n) in the worst case. Each node is visited at most once, and a mismatch prunes the subtree below it.

**Space complexity:** O(min(h, m)) for the explicit DFS stack, where h is the tree height and m is the array length.

Java and C++ also store the node and matched index on an explicit stack.

## Walkthrough

1. Use the level-order tree `[4, 2, 2, 7, null, null, 9]` and `arr = [4, 2, 9]`.
2. Match `4` at the root. Both children have value `2`, so either branch can match the second entry.
3. Try the left `2` first. Its child has value `7`, so that branch fails to match `9`.
4. Try the right `2`. Its right child matches `9` and has no children. The result is `true`.

## Common mistakes

- Check that both children are missing when you match the final array entry.
- Continue to the other child if a matching child leads to a dead end.

## Follow-ups

- *Walk down matching one value per node:* the match must end exactly at a leaf.
- *A prefix match* that ends early at an internal node is not valid.
