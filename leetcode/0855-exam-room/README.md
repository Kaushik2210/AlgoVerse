# 855. Exam Room

**Commonly asked at:** Google, Amazon

There are `n` seats numbered `0` to `n - 1` in a row. Implement `ExamRoom`:
- `ExamRoom(int n)` initializes the room with `n` seats, all empty.
- `int seat()` a student enters and sits in the seat that maximizes the distance to the closest occupied seat (if there are multiple such seats, pick the one with the smallest number; if the room is empty, seat 0). Returns the seat number they sat in.
- `void leave(int p)` the student sitting at seat `p` leaves.

**Example:**
```
Input:
["ExamRoom", "seat", "seat", "seat", "seat", "leave", "seat"]
[[10], [], [], [], [], [4], []]
Output:
[null, 0, 9, 4, 2, null, 5]
Explanation:
ExamRoom(10) -> room of 10 seats, all empty
seat() -> 0 (empty room, sit at seat 0)
seat() -> 9 (farthest from seat 0 is the last seat)
seat() -> 4 (the midpoint of the gap between seats 0 and 9)
seat() -> 2 (the midpoint of the gap between seats 0 and 4)
leave(4) -> seat 4 becomes empty
seat() -> 5 (the midpoint of the gap between seats 2 and 9)
```

**Constraints:**
- 1 <= n <= 10^9
- It's guaranteed there's at least one empty seat when seat() is called
- p will be an integer that's currently occupied when leave(p) is called
- At most 10^4 calls total will be made to seat() and leave()

## Approach

Represent each nonempty gap between occupied seats by its two boundaries. Add virtual boundaries -1 and n so the end gaps also have a representation. An interior gap offers its left midpoint. An end gap offers the seat at that end of the room.

Python ranks heap entries by greatest nearest-neighbor distance, then smallest seat number. Seating splits the chosen gap. Leaving merges the two sides of that seat. Neighbor maps find the merge endpoints directly. Stale heap entries are ignored, and the heap is rebuilt when its size exceeds twice the number of live gaps.

Java and C++ keep only the live gaps in an ordered set. The occupied-seat set supplies the two neighbors on a departure, so splitting and merging need only a constant number of set operations.

**Time complexity:** O(log(S + 2)) per operation in Java and C++, and amortized in Python, for S peak occupied seats.
**Space complexity:** O(S + 1) for occupied-seat links and gap entries.

## Walkthrough

In a ten-seat room, the first placements are `0,9,4,2`. Seat 4 wins the first midpoint tie over seat 5. After seat 4 leaves, the gap between 2 and 9 opens up and its candidate is seat 5. The next call returns 5.

## Common mistakes

- Break distance ties by the candidate seat index.
- Score an end gap using the distance to its one real occupied neighbor.
- Invalidate both old gaps before merging around a departing student.

## Follow-ups

- *Keep seated positions sorted;* the best seat is in the middle of the widest gap, or at an end.
- *Ties:* prefer the smallest seat number.
- *Leaving:* remove the position from the sorted list.
