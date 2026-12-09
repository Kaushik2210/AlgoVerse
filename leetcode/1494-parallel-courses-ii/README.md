# 1494. Parallel Courses II

**Commonly asked at:** Amazon, Google, Snowflake

You have `n` courses labeled `1` to `n`. `relations[i] = [prevCourse, nextCourse]` means `prevCourse` must be completed before `nextCourse`. You can take at most `k` courses in a single semester, but only courses whose prerequisites are all already completed. Return the minimum number of semesters needed to complete all courses.

**Example 1:**
```
Input: n = 4, relations = [[2,1],[3,1],[1,4]], k = 2
Output: 3
Explanation: Semester 1: courses 2 and 3 (no prereqs). Semester 2: course 1 (needs 2 and 3, both done). Semester 3: course 4 (needs 1).
```

**Example 2:**
```
Input: n = 5, relations = [[2,1],[3,1],[4,1],[1,5]], k = 2
Output: 4
Explanation: Only 2 of {2,3,4} can be taken per semester even though all three are simultaneously available, so it takes two semesters to clear them before starting on 1.
```

**Constraints:**
- 1 <= n <= 15
- 0 <= relations.length <= n * (n-1) / 2
- relations[i].length == 2
- 1 <= prevCourse, nextCourse <= n
- prevCourse != nextCourse
- All pairs [prevCourse, nextCourse] are unique
- The given graph is a DAG
- 1 <= k <= n

## Approach

n is capped at 15, which is the giveaway that this wants a bitmask over the set of completed courses — there are only 2^15 = 32768 possible "which courses are done" states, small enough to hold a DP value for every one of them.

First, represent each course's prerequisites as a bitmask: `prereq[c]` has bit `p` set if course `p` must be completed before course `c`.

`dp[mask]` is the minimum number of semesters needed to reach the state where exactly the courses in `mask` are completed. `dp[0] = 0` (nothing done yet, no semesters spent). Process masks in increasing numeric order — any transition only ever adds new bits, so `dp[mask]` is fully determined before it's used as a source.

For a given `mask`, compute which unfinished courses have all prerequisites in `mask`. If at most k are available, the Python implementation takes them all in one transition. Otherwise it tries each combination of exactly k available courses.

To see why taking as many courses as possible is safe, start with an optimal completion schedule. If the next semester has room for another already available course, move one such course forward from a later semester. Its prerequisites are still satisfied, and moving it earlier can only help courses that depend on it. Repeat until that semester is full or every available course is included. The DP still compares the different ways to fill a semester when there are more available courses than slots.

The answer is `dp[(1 << n) - 1]`, the minimum number of semesters for the full set.

**Time complexity:** O(n × 3ⁿ) as a worst-case upper bound for the Python combination enumeration and mask construction. When all available courses fit, Python performs just one transition for that state. The Java and C++ versions enumerate submasks of up to k courses.

**Space complexity:** O(2ⁿ) for the DP array, with O(n) temporary space for the Python combination iterator.

## Walkthrough

There are five courses, a semester limit of 2, and prerequisites `3 -> 4 -> 5`. At the start, courses 1, 2, and 3 are all available.

```text
first choice    semester 1    semester 2    semester 3    semester 4
delay chain     1,2           3             4             5
start chain     1,3           2,4           5             -
```

The Python DP tries each two-course choice from the empty completed mask. Taking 3 immediately opens the next course in the chain a semester earlier. Three semesters are optimal because the chain requires three separate terms.

## Common mistakes

- Determine availability using the mask at the start of the semester. A prerequisite completed this term unlocks its dependent course next term.
- Explore the choice of available courses when their count exceeds the limit. Taking the first `k` by number can waste a semester.

[Open the problem on LeetCode](https://leetcode.com/problems/parallel-courses-ii/description/)

## Follow-ups

- *Why greedy fails:* taking courses with the longest remaining chain first can still waste a slot.
- *Subset DP:* from each set of finished courses, try every subset of currently available courses of size at most k. That is about O(3^n) in the worst case.
