# 690. Employee Importance

**Commonly asked at:** Amazon, Facebook

*Note: this is a LeetCode Premium (subscriber-only) problem, not freely accessible on LeetCode. It's included here anyway because "sum values down a tree/graph of subordinates" is a common warm-up for tree/graph traversal interviews.*

You're given a list of employees, where each employee has a unique `id`, an `importance` value, and a list of `subordinates` (by id). Given an employee id, return the total importance of that employee plus all of their subordinates, direct and indirect.

**Example 1:**
```
Input: employees = [[1,5,[2,3]],[2,3,[]],[3,3,[]]], id = 1
Output: 11
Explanation: Employee 1 has importance 5, and has two direct subordinates: employee 2 (importance 3) and employee 3 (importance 3). So the total is 5 + 3 + 3 = 11.
```

**Example 2:**
```
Input: employees = [[1,2,[5]],[5,-3,[]]], id = 5
Output: -3
```

**Constraints:**
- 1 <= employees.length <= 2000
- Each employee's id is unique
- -100 <= importance <= 100
- One employee has at most one direct leader and there's no cycle among employees

## Approach

The employee list is really an adjacency list in disguise: each employee's `subordinates` field points to the neighbors reachable from them. The problem is asking for "the sum of all node values reachable from the given start node," which is a plain graph/tree traversal.

First build a map from `id` to the employee object so any employee can be looked up in O(1) instead of scanning the list every time. Then run DFS (or BFS) starting from the given id: add the current employee's importance to a running total, and recurse into each of their subordinates, doing the same for each one. Since the problem guarantees no cycles and each employee has at most one leader, this is really a tree (or forest) rooted at the queried id, so there's no need to track visited nodes — just walk down until every branch bottoms out at a leaf with no subordinates.

**Time complexity:** O(n) — building the id-to-employee map is O(n), and the traversal visits each employee under the queried root exactly once.

**Space complexity:** O(n) for the map plus O(h) for the recursion stack, where h is the depth of the reporting tree. A chain near the input limit can exceed Python's default recursion limit. An iterative traversal avoids that depth limit.

## Walkthrough

Each record lists an employee ID, importance, and direct reports. Use `[[42, 6, [7, 99]], [81, 20, []], [99, -2, []], [7, 4, [13]], [13, 3, []]]` and query ID `42`.

1. Start at employee `42` with importance `6`. Its direct reports are `7` and `99`.
2. Employee `7` has importance `4` and one report, employee `13`, who contributes `3`. That branch returns `7`.
3. Employee `99` contributes `-2`. Employee `81` is outside the reporting subtree. The total is `6 + 7 - 2 = 11`, so the answer is `11`.

## Common mistakes

- Look up employee IDs in the map. IDs such as `42` and `99` are independent of input positions.
- Include the queried employee's own importance and carry negative contributions through the sum.
- Use an explicit stack or queue to handle a reporting chain that exceeds Python's recursion limit.
