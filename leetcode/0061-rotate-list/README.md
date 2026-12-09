# 61. Rotate List

**Commonly asked at:** Amazon, Microsoft

Given the head of a linked list, rotate the list to the right by `k` places.

**Example 1:**
```
Input: head = [1,2,3,4,5], k = 2
Output: [4,5,1,2,3]
```

**Example 2:**
```
Input: head = [0,1,2], k = 4
Output: [2,0,1]
```

**Constraints:**
- The number of nodes is in the range [0, 500]
- -100 <= Node.val <= 100
- 0 <= k <= 2 * 10^9

## Approach

Rotating right by `k` is equivalent to: find the node that's `k` positions from the end (the new tail), and the node right after it becomes the new head — the list splits there and the front piece gets reattached after the back piece.

First handle the trivial cases: empty list, single node, or `k = 0` all mean no rotation happens. Otherwise, walk the list once to get its length `n`, and reduce `k` with `k %= n` since rotating by a multiple of `n` is a no-op (this also handles `k` being much larger than the list length, and if `k` becomes 0 after the mod, return early). Connect the tail to the head to make it circular temporarily — this makes the "wrap around" trivial.

Now walk forward `n - k - 1` links from the head to land on what will become the new tail (the node just before the new head). The node after it is the new head. Break the circle there: set the new tail's `next` to null, and return the new head.

**Time complexity:** O(n) — one pass to find the length, another (at most) to find the new tail.

**Space complexity:** O(1) — only pointer rewiring, no new nodes.

## Walkthrough

Rotate `[2, 4, 6, 8]` right by `k = 6`. The scan finds length 4 and tail 8, and `6 % 4` reduces the rotation to 2. Linking node 8 to node 2 temporarily makes a circle.

The new tail belongs at position `length - k = 2` when counting nodes from 1. From node 2, advance one link to node 4. Save its successor, node 6, as the new head, then clear node 4's link. Traversal from the returned head gives `[6, 8, 2, 4]`.

## Common mistakes

- Reduce k modulo the length before creating a circle and return early when the remainder is zero.
- Advance length minus k minus one links from the old head to reach the new tail.
- Save the new head before clearing the new tail's next pointer.

## Follow-ups

- *Reduce first:* use `k mod length`. A multiple of the length means no change.
- *Ring trick:* link the tail to the head, then cut the ring after `length - k` nodes.
