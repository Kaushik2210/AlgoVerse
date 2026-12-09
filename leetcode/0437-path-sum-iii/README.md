# 437. Path Sum III

**Commonly asked at:** Facebook, Amazon

Given the root of a binary tree and an integer `targetSum`, count the number of paths where the sum of the values along the path equals `targetSum`. A path doesn't need to start at the root or end at a leaf, but it must travel only downward (parent to child).

**Example 1:**
```
Input: root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8
Output: 3
Explanation: the paths are 5->3, 5->2->1, and -3->11.
```

**Example 2:**
```
Input: root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22
Output: 3
```

**Constraints:**
- The number of nodes is in [0, 1000]
- -10^9 <= Node.val <= 10^9
- -1000 <= targetSum <= 1000

## Approach

Track the running sum from the root to the current node. A downward path ending at the node sums to `targetSum` when the prefix immediately before that path equals `running_sum - targetSum`. Store the frequencies of prefixes on the current branch, starting with one occurrence of zero for paths that begin at the root.

Use a DFS stack with entries for arriving at a node and leaving its subtree. On arrival, look up the needed prefix before adding the node's own prefix to the map. Push the exit entry before the children so it runs after both children. On exit, decrement the prefix frequency and remove the entry when its count reaches zero. Each sibling branch then sees only the prefixes from its own ancestors.

**Time complexity:** O(n) on average. Each node has one arrival and one exit with constant-time average map operations.

**Space complexity:** O(h) for the DFS stack and active prefix map, where h is the tree height.

## Walkthrough

Count downward paths that sum to 2 in this tree.

```text
      2
     / \
   -2   2
   /
  2
```

The root contributes one path. At the bottom-left 2, the running sum is again 2. Two earlier prefixes are zero: the empty prefix before the root and the prefix through `2 -> -2`. They give the paths `2 -> -2 -> 2` and the bottom-left node by itself. The right child then contributes its singleton path, for a total of 4.

## Common mistakes

- Store a frequency for each prefix sum. Repeated prefixes on one branch represent distinct starting points.
- Remove the current prefix on return from DFS. Prefixes from the left branch must be gone before exploring the right branch.

## Follow-ups

- *O(n):* keep a map of prefix sums along the current root-to-node path, as in Subarray Sum Equals K, and undo the entry on the way back up.
- *Paths go downward only,* but may start and end anywhere.
