# 253. Meeting Rooms II

**Commonly asked at:** Meta, Google, Amazon, Uber

*Note: this is a LeetCode Premium (subscriber-only) problem, not freely accessible on LeetCode. It's included here anyway because it's an extremely common interview question, especially for scheduling/interval problems.*

Given an array of meeting time intervals `intervals` where `intervals[i] = [start_i, end_i]`, return the minimum number of conference rooms required so that no two overlapping meetings need the same room at the same time.

**Example 1:**
```
Input: intervals = [[0,30],[5,10],[15,20]]
Output: 2
Explanation: [0,30] overlaps with both [5,10] and [15,20], so at least 2 rooms are needed
```

**Example 2:**
```
Input: intervals = [[7,10],[2,4]]
Output: 1
Explanation: [7,10] and [2,4] don't overlap, one room handles both
```

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= start_i < end_i <= 10^6

## Approach

Java and C++ sort the start times and end times independently. Scan the starts in order. Before a start, release every room whose meeting has ended. Allocate one room for the new meeting and keep the largest number occupied at once.

Python sorts meetings by start time and keeps a min-heap of room end times. When the earliest end is no later than the next start, it replaces that end with the new one. Otherwise, it adds a room. The heap retains one end time for each allocated room.

An end time equal to the next start releases its room first. This allows back-to-back meetings to share a room.

**Time complexity:** O(n log n). Java and C++ sort and then scan linearly. Python sorts and performs heap operations for each meeting.

**Space complexity:** O(n) for the sorted data and, in Python, the room heap.

## Walkthrough

For `[[0,30],[5,10],[15,20]]`, the sorted starts are `[0,5,15]` and ends are `[10,20,30]`. The starts at 0 and 5 occupy two rooms. The meeting ending at 10 releases a room before the start at 15, so the peak remains two.

## Common mistakes

- Reuse a room when its end equals the next start.
- A heap entry represents a room. Replacing its end time assigns the next meeting without increasing the room count.

## Follow-ups

- *Sorted endpoints:* walk starts and ends with two pointers. Every start before the earliest unfinished end needs a new room.
- *Just checking for a conflict* (LeetCode 252): sort by start and compare each meeting with the previous one.
- *Report which room each meeting uses:* store `(end, room id)` in the heap.
