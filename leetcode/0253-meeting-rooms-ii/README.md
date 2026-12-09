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

Process meetings by start time. Store the end time of the last meeting assigned to each room in a min-heap. If the earliest room finishes by the new meeting's start, reuse it by replacing its heap entry. Otherwise all rooms overlap the new meeting and one extra room is necessary.

The heap keeps one entry per allocated room even if it is free. Its final size is the minimum number of rooms.

**Time complexity:** O(n log n) worst case.
**Space complexity:** O(n) for a sorted copy and O(R) for R allocated rooms.

## Walkthrough

For `[[0,30],[5,10],[15,20]]`, the first two meetings overlap and occupy two rooms. At time 15, the room whose meeting ended at 10 is available. Replace its end time with 20. The final room count is two.

## Common mistakes

- Reuse a room when its end equals the next start.
- A heap entry represents a room. Replacing its end time assigns the next meeting without increasing the room count.

## Follow-ups

- *Heap-free version:* sort the starts and the ends separately and walk both with two pointers. Every start before the earliest unfinished end needs a new room.
- *Just checking for a conflict* (LeetCode 252): sort by start and compare each meeting with the previous one.
- *Report which room each meeting uses:* store `(end, room id)` in the heap.
