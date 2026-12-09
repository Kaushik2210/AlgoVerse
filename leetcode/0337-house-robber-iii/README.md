# 337. House Robber III

**Commonly asked at:** Amazon, Google

The houses in this neighborhood form a binary tree — a thief starting at the `root` can rob any subset of houses, but can't rob two directly-connected houses (a node and its immediate parent or child). Each node has a `val` amount of money. Return the maximum amount the thief can rob without robbing two linked houses.

**Example 1:**
```
Input: root = [3,2,3,null,3,null,1]
Output: 7
Explanation: Rob 3 (root) + 3 + 1 = 7 (the two houses at depth 2), skipping the depth-1 houses.
```

**Example 2:**
```
Input: root = [3,4,5,1,3,null,1]
Output: 9
Explanation: Rob 4 + 5 = 9 (the two depth-1 houses), skipping the root.
```

**Constraints:**
- The number of nodes is in the range [1, 10^4]
- 0 <= Node.val <= 10^4

## Approach

For each subtree, calculate two totals: the most money available when robbing its root and the most when skipping it. Robbing a node adds its value to the skip totals of both children. Skipping it adds the better of the two totals from each child. A missing child contributes `(0, 0)`.

The Python solution uses an explicit stack for post-order traversal. The first time it encounters a node, it schedules the node again after its two children. The second time, it takes both child pairs from the totals stack and pushes the pair for this node. The larger of the root's two totals is the answer.

**Time complexity:** O(n), where n is the number of nodes. Each node takes constant work.

**Space complexity:** O(h) for the pending traversal entries and the completed child totals awaiting their parents, where h is the tree's height.

## Walkthrough

For this tree, compute `(rob, skip)` from the leaves up.

```text
       7
      / \
     1   5
    / \  /
   2   3 1

node          rob    skip
left 1         1       5
right 5        5       1
root 7        13      10
```

Taking the root forces both children to be skipped, giving `7 + 5 + 1 = 13`. Skipping the root lets each child choose its better state independently, giving `5 + 5 = 10`.

## Common mistakes

- Track both states for each node. The parent needs the child's skip value when the parent is robbed.
- When skipping a parent, take the maximum of the child's two states. This can favor skipping a child to rob its descendants.

## Follow-ups

- *Pair per node:* `(best if robbed, best if skipped)`. The parent combines these without memoizing separately.
- *Why not take both neighbours:* adjacency here means parent and child.
