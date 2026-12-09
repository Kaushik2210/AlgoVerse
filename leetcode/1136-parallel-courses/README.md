# 1136. Parallel Courses

**Commonly asked at:** Google

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

There are `n` courses, labeled 1 to `n`. You're given `relations`, where `relations[i] = [prevCourse_i, nextCourse_i]` means `prevCourse_i` must be completed before `nextCourse_i`. In one semester, you can take any number of courses as long as all of their prerequisites were completed in a previous semester. Return the minimum number of semesters needed to complete all courses, or -1 if it's impossible (a cycle in the prerequisites).

**Example 1:**
```
Input: n = 3, relations = [[1,3],[2,3]]
Output: 2
Explanation: Semester 1: courses 1, 2. Semester 2: course 3.
```

**Example 2:**
```
Input: n = 3, relations = [[1,2],[2,3],[3,1]]
Output: -1
Explanation: 1 -> 2 -> 3 -> 1 is a cycle, no valid order exists.
```

**Constraints:**
- 1 <= n <= 5000
- 1 <= relations.length <= 5000
- relations[i].length == 2
- 1 <= prevCourse_i, nextCourse_i <= n
- prevCourse_i != nextCourse_i
- All pairs in relations are unique

## Approach

This is Kahn's algorithm (BFS topological sort) run in "layers," where each layer is exactly one semester. Build the prerequisite graph as an adjacency list plus an in-degree count for every course. Start with all courses that have in-degree 0 (no prerequisites) — those can all be taken in semester 1.

Process the graph level by level, same shape as a multi-source BFS: take the current frontier (every course whose prerequisites are all satisfied), "complete" all of them at once (this is one semester), then for each of their dependent courses decrement its in-degree — any course whose in-degree drops to 0 becomes part of the next frontier. Count how many levels/semesters this takes.

If every course ends up processed by the end, return the semester count. If the queue empties out before all `n` courses have been visited, there must be a cycle (some courses never reach in-degree 0), so return -1.

**Time complexity:** O(n + e) where e is the number of prerequisite relations — every node and edge is processed once.

**Space complexity:** O(n + e) for the adjacency list, in-degree array, and queue.

## Walkthrough

Take `n = 6` and `relations = [[1, 3], [2, 3], [3, 4], [2, 5]]`. Semester `1` starts with courses `1`, `2`, and `6`. Completing `1` drops course `3`'s in-degree from `2` to `1`. Completing `2` drops it to zero and also unlocks course `5`. Semester `2` takes courses `3` and `5`, and completing `3` unlocks course `4`. Semester `3` takes course `4`. All six courses are complete, so the output is `3`.

## Common mistakes

- Freeze the queue length at the start of each semester. Courses unlocked during that semester belong to the next one.
- Check how many courses completed when the queue empties. A cycle can coexist with a component that finishes normally.

## Follow-ups

- *Count semesters:* process zero in-degree courses level by level. If not all courses are taken, there is a cycle and the answer is -1.
- *Semester count* is the number of levels.
