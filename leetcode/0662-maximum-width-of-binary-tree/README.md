# 662. Maximum Width of Binary Tree

**Commonly asked at:** Amazon, Facebook

You're given the root of a binary tree. The width of one level is the number of positions between the leftmost and rightmost non-null nodes at that level (inclusive), counting the null positions in between as if the tree were a complete binary tree — those gaps count toward the width even though the nodes aren't actually there. Return the maximum width across all levels. The answer is guaranteed to fit in a 32-bit signed integer.

**Example 1:**
```
Input: root = [1,3,2,5,3,null,9]
Output: 4
Explanation: The last level has nodes at positions 0, 1, and 3. The empty position at 2 is inside the span, so the width is 3 - 0 + 1 = 4.
```

**Example 2:**
```
Input: root = [1,3,2,5,null,null,9,6,null,7]
Output: 7
Explanation: The last level has nodes at positions 0 and 6 (with only 6 and 7 actually present, the rest null), giving width 6 - 0 + 1 = 7.
```

**Example 3:**
```
Input: root = [1,3,2,5]
Output: 2
```

**Constraints:**
- The number of nodes is in the range [1, 3000]
- -100 <= Node.val <= 100

## Approach

Because null gaps between nodes still count toward the width, plain BFS with a running "how many nodes on this level" counter doesn't capture it — the counter would just track *actual* node count, not the span between the leftmost and rightmost.

The fix is to give every node a positional index as if each level contained all positions of a complete binary tree: the root gets index `0`, and a node at index `i` has its left child at `2*i` and right child at `2*i + 1`. Do a level-order BFS, but push `(node, index)` pairs onto the queue instead of bare nodes. At each level, the width is `last_index - first_index + 1`, comparing just the first and last node actually present at that level — the null gaps in between are automatically already accounted for since they're baked into the index arithmetic.

One practical wrinkle: these indices can grow exponentially with depth and overflow standard integer types on a very unbalanced tree. The fix is to re-base the indices at the start of every level, subtracting the first index of that level from every index computed for that level (so the leftmost node of each level is always treated as index `0` before computing children). This keeps the numbers small while still preserving the relative left/right spacing needed for correct width comparisons within a level.

**Time complexity:** O(n) — a standard BFS visiting every node once.

**Space complexity:** O(n) for the BFS queue at its widest level.

## Walkthrough

Use the level-order tree `[10, 4, 16, null, 6, 14, null, 5, null, null, 15]`.

1. Node `10` starts at position 0 and has width 1. Its children `4` and `16` get positions 0 and 1.
2. The second level has width 2. Node `6` is the right child of `4` at position 1, and node `14` is the left child of `16` at position 2.
3. For the third level, subtract 1 to get positions 0 and 1. This level also has width 2. The left child `5` and right child `15` get positions 0 and 3.
4. The last level spans positions 0 through 3, including two empty positions. The maximum width is `4`.

## Common mistakes

- Compute the span between the first and last positions. The last level in the walkthrough has two nodes and width four.
- Subtract the same first index from every node in the current level before computing child indices.
- Include both endpoints by adding 1 to the index difference.

## Follow-ups

- *Assign indices:* a node at `i` has children at `2i` and `2i + 1`. Width of a level is last index minus first, plus one.
- *Normalize per level* by subtracting the first index so values stay small in fixed-width languages.
