# 56. Merge Intervals

**Commonly asked at:** Amazon, Google, Meta, Microsoft, Bloomberg

You're given an array of intervals `intervals`, where `intervals[i] = [start_i, end_i]`. Merge all overlapping intervals and return the resulting set of non-overlapping intervals that covers all the ranges in the input.

**Example 1:**
```
Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
Explanation: [1,3] and [2,6] overlap, so merge them into [1,6].
```

**Example 2:**
```
Input: intervals = [[1,4],[4,5]]
Output: [[1,5]]
Explanation: intervals touching at an endpoint count as overlapping.
```

**Constraints:**
- 1 <= intervals.length <= 10^4
- intervals[i].length == 2
- 0 <= start_i <= end_i <= 10^4

## Approach

Comparing every pair of intervals costs O(n^2). Sorting by start lets you check each interval against the last merged range.

Sort by start, then walk through once, keeping a `merged` list. For each interval, compare it against the last one already placed in `merged`. If the current interval's start is less than or equal to the last interval's end, they overlap (or touch) — so extend the last interval's end to cover whichever end is further out, `max(last.end, current.end)`. Otherwise, there's a gap, so the current interval starts a fresh entry in `merged`.

Because everything is sorted by start, once you've moved past an interval you'll never need to reconsider merging it with something further down the line — the only interval that could ever still be "open" for merging is the last one you placed.

Python iterates over a sorted copy of the outer list and creates a fresh `[start, end]` list for every output range. This preserves the input order and endpoints, and callers can edit the output without changing the input. Java and C++ sort the input in place. Java also reuses and extends input interval arrays, while C++ copies intervals into the output.

**Time complexity:** O(n log n) for sorting and O(n) for the sweep.

**Space complexity:** Python uses O(n) auxiliary space for the sorted copy and sort workspace, plus O(n) for the output.

## Walkthrough

`[[1,3],[2,6],[8,10],[15,18]]`

```
start with [1,3]
[2,6]    2 <= 3   extend to [1,6]
[8,10]   8 > 6    new interval
[15,18]  15 > 10  new interval
```

## Common mistakes

- Extend with `max(last_end, end)`. A nested interval such as `[2,3]` inside `[1,6]` must not shrink it.
- Sort by start before the sweep. Otherwise an interval that begins earlier can arrive after the merged block it belongs to.

## Follow-ups

- *Intersect two sorted interval lists* (LeetCode 986): two pointers, advancing whichever ends first.
