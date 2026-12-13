# 731. My Calendar II

**Commonly asked at:** Google

Design a `MyCalendarTwo` class that can book events without ever allowing a **triple booking**. A double booking (two events overlapping) is fine, but if adding a new event would make any point in time overlap with three or more events including the new booking, it must be rejected. An event is a half-open interval `[start, end)`. Implement:

- `MyCalendarTwo()` — initialize the calendar with no events booked.
- `boolean book(int start, int end)` — return `true` and add the event if it doesn't cause a triple booking, otherwise return `false` and don't add it.

**Example:**
```
Input:
["MyCalendarTwo", "book", "book", "book", "book", "book", "book"]
[[], [10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]

Output:
[null, true, true, true, false, true, true]

Explanation:
MyCalendarTwo cal = new MyCalendarTwo();
cal.book(10, 20); // true
cal.book(50, 60); // true
cal.book(10, 40); // true, double books [10,20) with the first event, still fine
cal.book(5, 15);  // false, would triple book [10,15) (events 1, 3, and this one)
cal.book(5, 10);  // true, [5,10) doesn't overlap [10,20) since intervals are half-open
cal.book(25, 55); // true, double books [25,40) and [50,55) but never a triple
```

**Constraints:**
- 0 <= start < end <= 10^9
- At most 1000 calls to book

## Approach

A request creates a triple booking if it intersects any already double-booked interval. Those double-booked intervals have disjoint interiors. Keep them sorted by start, so a binary search needs to check only the two intervals beside the request's start.

If both checks pass, intersect the request with existing bookings. Scan bookings in start order so the new intersections also arrive sorted. Merge them into the double-booked list and insert the accepted booking.

**Python time complexity:** O(log n) to reject a request, O(n) worst case to accept it, with n existing bookings.
**Space complexity:** O(n). With no triple bookings, each stored double intersection has a distinct start boundary segment among the bookings' endpoints.

Java and C++ tentatively add one to the requested range in a sparse segment tree. If the root maximum exceeds two, they roll back the same range before returning false. Each booking, including a rollback, takes O(log U) time, where U = 10⁹. The tree uses O(B log U) space for B booking attempts.

## Walkthrough

Accept `[2,6)` and `[4,8)`, recording `[4,6)` as double-booked. Reject `[5,7)` because it overlaps that region. Accept `[6,9)` and record `[6,8)`. Time 6 is a shared endpoint, so it does not create a triple booking. The results are `[true,true,false,true]`.

## Common mistakes

- Check for a triple booking before changing either list.
- Keep equal starts in the successor check, and allow a request to touch an interval's end.

## Follow-ups

- *Two lists:* bookings and double bookings. Reject a new booking that overlaps any double booking.
- *Alternative:* a sweep over event points.
