# 207. Course Schedule

**Commonly asked at:** Amazon, Google, Meta, Microsoft, Bloomberg

There are `numCourses` courses labeled `0` to `numCourses - 1`. You're given a list of prerequisite pairs `prerequisites[i] = [a, b]`, meaning you must take course `b` before course `a`. Determine whether it's possible to finish all courses.

**Example 1:**
```
Input: numCourses = 2, prerequisites = [[1,0]]
Output: true
Explanation: take course 0, then course 1
```

**Example 2:**
```
Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false
Explanation: course 1 needs course 0, and course 0 needs course 1 — impossible
```

**Constraints:**
- 1 <= numCourses <= 2000
- 0 <= prerequisites.length <= 5000
- prerequisites[i].length == 2

## Approach

Python uses Kahn's topological sort. For each pair `[course, prereq]`, add an edge from `prereq` to `course` and count one unmet prerequisite for `course`. Start a queue with every course whose count is zero. Each time a course leaves the queue, count it as completed and decrement the counts of its dependents. Enqueue a dependent when its count reaches zero.

Return true if the queue processes all courses. If the queue empties with courses still pending, those courses depend on a cycle and cannot be completed.

Java and C++ use recursive three-state DFS with edges from each course to its prerequisites. Reaching a course marked **visiting** detects a cycle. Reaching a **finished** course allows the traversal to reuse work from an earlier branch.

**Time complexity:** O(V + E) for V courses and E prerequisite pairs.

**Space complexity:** O(V + E) for the graph and O(V) additional space for Python's counts and queue or the Java and C++ state array and call stack.

## Walkthrough

`numCourses = 2`, `prerequisites = [[1,0],[0,1]]`

```
visit 0   state[0] = visiting
visit 1   state[1] = visiting
back to 0, still visiting -> cycle -> false
```

The trace above shows the Java and C++ DFS. In Python, both courses start with one unmet prerequisite, so the queue starts empty and zero courses are completed.

## Common mistakes

- In Kahn's algorithm, count prerequisites on the course that requires them and put the reverse lookup in the adjacency list so finishing a prerequisite releases its dependents.
- In three-state DFS, only a node still on the current path signals a cycle. Reaching a **finished** node is normal.

## Follow-ups

- *Return a valid order* (LeetCode 210): record the order in which courses leave Kahn's queue, or append each course when the prerequisite-first DFS finishes it.
