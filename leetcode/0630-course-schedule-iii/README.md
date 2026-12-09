# 630. Course Schedule III

**Commonly asked at:** Google

You're given a list of courses `courses` where `courses[i] = [durationi, lastDayi]`. You can only take one course at a time, and course `i` must be completed (started and finished, back to back with no gaps unless you skip a course) entirely before or exactly on day `lastDayi`. Return the maximum number of courses you can take.

**Example 1:**
```
Input: courses = [[100,200],[200,1300],[1000,1250],[2000,3200]]
Output: 3
Explanation: take course 0 (finish day 100), course 1 (finish day 300), course 3 (finish day 2300). Skip course 2 since it can't fit.
```

**Example 2:**
```
Input: courses = [[1,2]]
Output: 1
```

**Constraints:**
- 1 <= courses.length <= 10^4
- 1 <= durationi, lastDayi <= 10^4

## Approach

Process courses by increasing deadline. Keep the selected durations in a max-heap and track their sum. Add a course if the accumulated duration reaches its deadline or finishes earlier.

If it does not fit, replace the longest selected course only if the new one is shorter. This keeps the same number of courses, frees time for future courses, and fits by the current deadline. A course that can neither be added nor replace a longer one leaves the state unchanged.

**Time complexity:** O(n log n).
**Space complexity:** O(n) for the sorted copy and heap.

## Walkthrough

For `[[5,5],[2,6],[1,7]]`, take the first course and use five days. The two-day course cannot be added by day six, so replace the five-day course and use two days. The final course fits, leaving two courses in three days.

## Common mistakes

- Process deadlines in increasing order.
- Compare with the longest selected duration when a course does not fit.
- An end time equal to the deadline is allowed.

## Follow-ups

- *Sort by deadline,* add each course's duration to a total and a max-heap. If the total exceeds the deadline, drop the longest course taken so far.
- *Result:* the heap size is the maximum number of courses.
