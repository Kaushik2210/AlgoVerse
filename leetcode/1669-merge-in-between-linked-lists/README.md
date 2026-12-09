# 1669. Merge In Between Linked Lists

**Commonly asked at:** Amazon, Google, Microsoft, Bloomberg, Nvidia, Oracle

You're given two linked lists, `list1` (with `n` nodes) and `list2`, and two integers `a` and `b` (0-indexed, `a < b < n - 1`). Remove nodes `a` through `b` from `list1` and replace that whole gap with `list2`. Return the head of the resulting list.

**Example 1:**
```
Input: list1 = [0,1,2,3,4,5], a = 3, b = 4, list2 = [1000000,1000001,1000002]
Output: [0,1,2,1000000,1000001,1000002,5]
```

**Example 2:**
```
Input: list1 = [0,1,2,3,4,5,6], a = 2, b = 5, list2 = [1000000,1000001,1000002,1000003,1000004]
Output: [0,1,1000000,1000001,1000002,1000003,1000004,6]
```

**Constraints:**
- 3 <= list1.length <= 10^4
- 1 <= a <= b < list1.length - 1
- 1 <= list2.length <= 10^4

## Approach

There's no reason to build a new list here — this is a pure pointer-splicing exercise on `list1`, treating `list2` as a self-contained chunk to be dropped in.

In Python, place a dummy node before the first list so the same splice works at index zero. Advance `a` steps from the dummy to find the node before the removed range. From its next node, advance past `b - a + 1` nodes to save the suffix starting after index b.

Attach the second list at the first boundary and connect its tail to the saved suffix. If the replacement is empty, connect the boundaries directly. Return the node after the dummy.

**Time complexity:** O(b + len(list2) + 1), tracking both walks to the splice boundaries and the replacement tail.
**Space complexity:** O(1) auxiliary space.

## Walkthrough

`list1 = 0..5`, `a = 3`, `b = 4`, `list2 = x, y, z`

```
before = node 2      after = node 5
result   0 1 2 x y z 5
```

## Common mistakes

- Remove the inclusive range. The last removed node is at index b, and the saved suffix begins at b + 1.
- Find the tail of `list2` before linking it to `after`.

## Follow-ups

- *Removed nodes in C++:* free them if the caller no longer owns them.
