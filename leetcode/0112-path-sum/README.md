# 112. Path Sum

**Commonly asked at:** Amazon, Microsoft

Given the root of a binary tree and an integer `targetSum`, return `true` if the tree has a root-to-leaf path such that the values along that path add up to `targetSum`.

A leaf is a node with no children.

**Example 1:**
```
Input: root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22
Output: true
Explanation: 5 + 4 + 11 + 2 = 22
```

**Example 2:**
```
Input: root = [1,2,3], targetSum = 5
Output: false
```

**Example 3:**
```
Input: root = [], targetSum = 0
Output: false
```

**Constraints:**
- The number of nodes in the tree is in the range [0, 5000]
- -1000 <= Node.val <= 1000
- -1000 <= targetSum <= 1000

## Approach

The Python solution uses an explicit stack for depth-first search. Each entry contains a node and the amount still needed when reaching it. Start with the root and `targetSum`. Pop a node, subtract its value, and return true if the remainder is zero at a leaf.

Push each existing child with the updated remainder. An empty tree returns false immediately, and exhausting the stack also returns false.

**Time complexity:** O(n) in the worst case, where n is the number of nodes.

**Space complexity:** O(h) for the stack, where h is the tree's height.

## Walkthrough

For target 7, use a root 5 with left child -2 and right leaf 3. The -2 has a left leaf 4.

```text
node    remaining target on arrival    next step
5       7                              pass 2 to each child
-2      2                              pass 4 to its child
4       4                              leaf matches
```

The path `5 -> -2 -> 4` totals 7, so the answer is true. The right path `5 -> 3` would total 8.

## Common mistakes

- Check for success only at a leaf. A matching internal-node prefix is not a complete path.
- Allow negative node values to increase the remaining target. A running total above the target does not justify pruning.

## Follow-ups

- *Leaf only:* a path must end at a leaf, so a node with one child does not end a path.
- *Cannot prune on the running sum* because node values can be negative.
- *Return the paths* (Path Sum II): append to a list on the way down and copy at each qualifying leaf.
