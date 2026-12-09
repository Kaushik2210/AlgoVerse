# 1721. Swapping Nodes in a Linked List

**Commonly asked at:** Amazon

You're given the head of a singly linked list and an integer `k`. Swap the values of the `k`th node from the beginning and the `k`th node from the end (1-indexed), then return the head.

**Example 1:**
```
Input: head = [1,2,3,4,5], k = 2
Output: [1,4,3,2,5]
```

**Example 2:**
```
Input: head = [7,9,6,6,7,8,3,0,9,5], k = 5
Output: [7,9,6,6,8,7,3,0,9,5]
```

**Constraints:**
- The number of nodes is `n`
- 1 <= k <= n <= 10^5

## Approach

The naive way is to walk the list once to get its length `n`, then walk it again twice more — once to reach node `k`, once to reach node `n - k + 1` — and swap their values. That's correct but makes three passes.

You can do it in a single pass with two pointers. Walk a `first` pointer `k - 1` steps from the head, so it lands on the `k`th node. Then start a `second` pointer at the head and a `runner` pointer at `first`, and advance both `runner` and `second` one step at a time until `runner` reaches the last node. Since `runner` and `second` are always exactly `k - 1` nodes apart, by the time `runner` reaches the last node, `second` is sitting exactly `k - 1` nodes before the end — i.e., the `k`th node from the end. Swap `first.val` and `second.val` and you're done. (If `2 * k == n + 1`, both pointers select the middle node, and swapping its value with itself is harmless.)

**Time complexity** is `O(n)`. Finding `first` takes `k - 1` moves, and the tandem walk takes `n - k` iterations.

**Space complexity:** O(1) — just a few pointers, no matter the list length.

## Walkthrough

```text
Input: head = [8, 3, 6, 1, 9, 4], k = 2
Output: [8, 9, 6, 1, 3, 4]
```

1. Move `first` one step from the head to the node holding `3`. Start `runner` there and `second` at the node holding `8`.
2. Move `runner` four steps through `6, 1, 9, 4`. Move `second` alongside it through `3, 6, 1, 9`.
3. With `runner` on the final node, `second` holds `9`. Exchange the values `3` and `9` and return the head.

## Common mistakes

- Advance `first` exactly `k - 1` links because the head is position `1`.
- Stop advancing both pointers when `runner.next` is empty to keep `second` at the correct offset from the tail.
- Swap the two `val` fields and leave their `next` links in place.

## Follow-ups

- *Find the kth node from the start,* then move a second pointer so it ends on the kth from the end. Swap values.
- *Swapping values* is simpler than relinking nodes.
