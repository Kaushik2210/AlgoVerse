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

Build a map from employee ID to employee record for O(1) average lookup. In Python, initialize a stack with the queried ID. Pop an ID, add that employee's importance, and push their direct reports. Each employee has at most one direct leader and the reporting graph is acyclic, so each reachable employee is visited once. Java and C++ use recursive DFS with the same ID lookup.

**Time complexity:** O(n) for n employee records. Building the map takes O(n), and the traversal visits each reachable employee once.

**Space complexity:** O(n) for the map and up to O(n) for Python's stack of pending reports, which can grow when one employee has many direct reports. Java and C++ use an additional O(h) call stack for reporting depth h.

## Walkthrough

Each record lists an employee ID, importance, and direct reports. Use `[[42, 6, [7, 99]], [81, 20, []], [99, -2, []], [7, 4, [13]], [13, 3, []]]` and query ID `42`.

1. Start at employee `42` with importance `6`. Its direct reports are `7` and `99`.
2. Employee `7` has importance `4` and one report, employee `13`, who contributes `3`. That branch returns `7`.
3. Employee `99` contributes `-2`. Employee `81` is outside the reporting subtree. The total is `6 + 7 - 2 = 11`, so the answer is `11`.

## Common mistakes

- Look up employee IDs in the map. IDs such as `42` and `99` are independent of input positions.
- Include the queried employee's own importance and carry negative contributions through the sum.

## Follow-ups

- *Hash map by id,* then a depth-first or breadth-first sum over subordinates.
- *Ids are not indices,* so a direct list lookup can be wrong.
