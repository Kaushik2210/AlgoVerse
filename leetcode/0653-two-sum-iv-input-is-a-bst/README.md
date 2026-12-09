# 653. Two Sum IV - Input is a BST

**Commonly asked at:** Amazon, Microsoft

Given the root of a binary search tree and an integer `k`, determine if there exist two different nodes in the tree whose values add up to `k`.

**Example 1:**
```
Input: root = [5,3,6,2,4,null,7], k = 9
Output: true
Explanation: 5 + 4 = 9
```

**Example 2:**
```
Input: root = [5,3,6,2,4,null,7], k = 28
Output: false
```

**Constraints:**
- The number of nodes is in [1, 10^4]
- -10^4 <= Node.val <= 10^4
- root is guaranteed to be a valid binary search tree
- -10^5 <= k <= 10^5

## Approach

Use a hash set to check each node's complement among the values already visited. A matching pair can span different branches.

Walk the tree using an explicit DFS stack. Push the right child before the left to visit the left subtree first. At each node, before adding it to the set, check whether `k - node.val` is already in the set. If it is, some earlier node paired with this one sums to `k`, so return true immediately. If not, add the current value and keep going into both children.

The only subtlety is checking before inserting, so a single node can't pair with itself when `k` happens to equal `2 * node.val`.

**Time complexity:** O(n) — every node is visited once, with O(1) average set operations.

**Space complexity:** O(n) — the hash set can hold up to every node's value, plus O(h) for the DFS stack, where h is the tree height.

## Walkthrough

Take level-order tree `[8, 4, 11, 2, 6]` and target `13`. The DFS sees `8, 4, 2, 6` before reaching the root's right child `11`. Its complement is `2`, already in the seen set, so the method returns `true`. With target `16`, no distinct pair exists. The single node with value `8` cannot be used twice.

## Common mistakes

- Look up the complement before inserting the current value. This prevents a node from pairing with itself.
- Share the seen set across both subtree traversals. Valid pairs can cross branches.
- Stop as soon as a matching pair is found.

## Follow-ups

- *Hash set while traversing* is the simplest.
- *O(h) space:* run an in-order iterator forward and a reverse in-order iterator backward, like two pointers on a sorted array.
