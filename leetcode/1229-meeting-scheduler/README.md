# 1229. Meeting Scheduler

**Commonly asked at:** Google, Meta, Amazon

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

You're given the availability schedules of two people as lists of non-overlapping time slots (`slots1` and `slots2`, each `[start, end]`), and a meeting `duration`. Return the earliest time slot `[start, end]` that works for both people and is exactly `duration` minutes long. If there's no such slot, return an empty array.

**Example 1:**
```
Input: slots1 = [[10,50],[60,120],[140,210]], slots2 = [[0,15],[60,70]], duration = 8
Output: [60,68]
```

**Example 2:**
```
Input: slots1 = [[10,50],[60,120],[140,210]], slots2 = [[0,15],[60,70]], duration = 12
Output: []
```

**Constraints:**
- 1 <= slots1.length, slots2.length <= 10^4
- slots1[i].length, slots2[i].length == 2
- slots1[i][0] < slots1[i][1]
- slots2[i][0] < slots2[i][1]
- 0 <= slots1[i][j], slots2[i][j] <= 10^9
- 1 <= duration <= 10^6

## Approach

The brute force is to compare every slot in `slots1` against every slot in `slots2`, which is O(n*m). We can do better by sorting both lists by start time first, then walking them together with two pointers, the same way you'd merge two sorted lists.

At each step, look at the current slot from each list and compute their overlap: `overlap_start = max(slot1.start, slot2.start)` and `overlap_end = min(slot1.end, slot2.end)`. If that overlap is at least `duration` long, we've found the earliest valid meeting window — return `[overlap_start, overlap_start + duration]` immediately, since both lists are sorted and we're scanning in time order.

If the overlap isn't big enough (or the slots don't overlap at all), advance whichever pointer has the earlier `end` time — that slot is exhausted and can't contribute to any later, larger overlap, so move past it.

**Time complexity:** O(n log n + m log m) for sorting, then O(n + m) for the merge walk.

**Space complexity:** O(n + m) for the sorted copies and Python's sorting workspace. The two-pointer scan uses O(1) additional space.

## Walkthrough

Use `slots1 = [[30, 45], [3, 12]]`, `slots2 = [[9, 16], [32, 40]]`, and `duration = 5`. Sort the first calendar to begin with `[3, 12]`. Its overlap with `[9, 16]` is `[9, 12]`, three minutes long, so advance past `[3, 12]`. The pair `[30, 45]` and `[9, 16]` is disjoint, so advance past `[9, 16]`. The next overlap is `[32, 40]`, eight minutes long. The earliest five-minute meeting gives output `[32, 37]`.

## Common mistakes

- Advance the slot with the earlier end when an overlap is too short. This preserves the longer-lived slot for the next comparison.
- Allow an overlap exactly as long as `duration`, and return `start + duration` as the meeting end.

## Follow-ups

- *Overlap test:* the shared slot is `max(starts)` to `min(ends)`. It works if that length is at least the duration.
- *Which pointer moves:* always advance the slot that ends earlier, since it cannot match anything later.
