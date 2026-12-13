# 729. My Calendar I

**Commonly asked at:** Google, Amazon

Design a `MyCalendar` class to book events without double-booking. An event is a half-open interval `[start, end)`. A new event can be added if it doesn't overlap with any already-booked event. Implement:

- `MyCalendar()` — initialize the calendar with no events booked.
- `boolean book(int start, int end)` — return `true` and add the event to the calendar if it can be booked without conflicting with any existing event, otherwise return `false` and don't add it.

**Example:**
```
Input:
["MyCalendar", "book", "book", "book"]
[[], [10, 20], [15, 25], [20, 30]]

Output:
[null, true, false, true]

Explanation:
MyCalendar cal = new MyCalendar();
cal.book(10, 20); // true, calendar: [10,20)
cal.book(15, 25); // false, overlaps [10,20) between 15 and 20
cal.book(20, 30); // true, [20,30) starts exactly where [10,20) ends, no overlap
```

**Constraints:**
- 0 <= start < end <= 10^9
- At most 1000 calls to book

## Approach

Store successful bookings sorted by start time. Since bookings never overlap, the only candidates that can conflict with a request are the existing interval just before its start and the first interval starting at or after that start. Binary search for that position, check both neighbors, then insert if both checks pass.

**Python time complexity:** O(log n) to check a booking, plus O(n) in the worst case on acceptance to shift list entries.
**Space complexity:** O(n) for n saved bookings.

Java and C++ keep the accepted intervals in an ordered map keyed by start time. Looking up both neighbors and inserting an accepted booking take O(log n) time. The maps use O(n) space for n accepted bookings.

## Walkthrough

Book `[3,8)` and `[8,11)`. Both are accepted because the first interval excludes time 8. A request for `[7,9)` conflicts with the previous interval `[3,8)`. A request for `[0,3)` fits before it. The four results are `[true,true,false,true]`.

## Common mistakes

- An exact boundary touch is allowed for half-open intervals.
- Check both the predecessor's end and the successor's start before inserting.

## Follow-ups

- *Overlap test:* two bookings conflict when `start < other_end` and `other_start < end`, with exclusive ends.
- *Faster than a list scan:* use a sorted structure and check only the neighbours.
