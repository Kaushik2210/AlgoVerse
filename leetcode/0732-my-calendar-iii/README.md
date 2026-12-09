# 732. My Calendar III

**Commonly asked at:** Google

A `k`-booking happens when `k` events all share some point in time. Design a `MyCalendarThree` class that tracks events (each a half-open interval `[start, end)`) and, every time a new event is added, returns the maximum `k`-booking that exists across the whole calendar so far. Implement:

- `MyCalendarThree()` — initialize the calendar with no events booked.
- `int book(int start, int end)` — add the event and return the maximum `k` such that there's some point in time currently booked by `k` events.

**Example:**
```
Input:
["MyCalendarThree", "book", "book", "book", "book", "book", "book"]
[[], [10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]

Output:
[null, 1, 1, 2, 3, 3, 3]

Explanation:
MyCalendarThree cal = new MyCalendarThree();
cal.book(10, 20); // 1
cal.book(50, 60); // 1
cal.book(10, 40); // 2, overlaps the first event
cal.book(5, 15);  // 3, [10,15) is now covered by 3 events
cal.book(5, 10);  // 3, doesn't raise the max
cal.book(25, 55); // 3, doesn't raise the max
```

**Constraints:**
- 0 <= start < end <= 10^9
- At most 400 calls to book

## Approach

Every booking adds one to the active count over a half-open range. Python stores a sparse segment tree over the time domain `[0,10^9)`. A node records the increments covering its entire range and the largest count anywhere in that range. If a booking covers a node completely, increment both values there without descending.

On a partial update, recurse only into children that intersect the booking. The node's maximum becomes its own full-cover increments plus the greater child maximum. Untouched children contribute zero. The root's maximum answers the query.

**Python time complexity:** O(log U) per booking for time domain width U.
**Python space complexity:** O(B log U) over B bookings, with O(log U) stack space per call.

## Walkthrough

Book `[2,5)`, `[5,8)`, `[3,7)`, and `[4,6)`. The first two have maximum overlap one because they only touch. The third overlaps each in a separate portion, raising the maximum to two. The fourth raises the segment from 4 through 6 to three, so the returned values are `[1,1,2,3]`.

## Common mistakes

- Keep time ranges half-open in both the booking and the tree.
- Add a node's full-cover count once when pulling up the child maximum.
- Allocate tree entries only when a booking reaches them.

## Follow-ups

- *Difference map:* add +1 at start and -1 at end in a sorted map, and take the maximum running sum.
- *Segment tree* gives better update cost for many bookings.
