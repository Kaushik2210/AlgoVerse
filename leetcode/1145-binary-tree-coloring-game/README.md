# 1145. Binary Tree Coloring Game

**Commonly asked at:** Google, Amazon

Two players take turns coloring nodes of a binary tree with `n` nodes (uniquely valued `1` to `n`). Player one colors node `x` first. Player two then must pick any uncolored node `y` to color. After that, each turn a player must color an uncolored node adjacent to one of their own already-colored nodes; a player who can't move loses. Given the tree, `n`, and `x`, return whether player two can pick some `y` that guarantees a win, assuming both players play optimally.

**Example 1:**
```
Input: root = [1,2,3,4,5,6,7,8,9,10,11], n = 11, x = 3
Output: true
Explanation: player two colors node 2. That splits the tree into three separated regions from x=3's perspective — everything through node 2's side, and node 3's own left/right children's sides — and node 2's region alone contains more than half of the remaining nodes, guaranteeing player two the majority.
```

**Example 2:**
```
Input: root = [1,2,3], n = 3, x = 1
Output: false
```

**Constraints:**
- The number of nodes in the tree is `n`
- `1 <= x <= n <= 100`
- `n` is odd
- Every node has a unique value in the range `[1, n]`

## Approach

Player one's starting node separates the tree into up to three regions. A second player can start at a neighboring node, block that entrance, and take the entire region beyond it. The winning choice is a region containing more than half the nodes.

Find node `x` with an explicit stack. Count the sizes of its left and right subtrees, also with a stack. Compute the parent-side size by subtracting those sizes and node `x` itself from the total.

**Time complexity:** O(n).
**Space complexity:** O(h) for the explicit stacks, where h is tree height.

## Walkthrough

Use `[1,2,3,4,5,null,null,6,7]` and `x = 4`. The left and right regions contain nodes 6 and 7 respectively. The parent-side region contains nodes 2, 5, 1, and 3, for four out of seven nodes. Start at 2 to claim that majority.

## Common mistakes

- Count the parent-side region even when both child subtrees are small.
- Subtract the first player's starting node before computing the size of the parent-side region.

## Follow-ups

- *Three regions around the opponent's node:* left subtree, right subtree and everything above it.
- *You win* if any region has more than half the nodes.
