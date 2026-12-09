# 994. Rotting Oranges

**Commonly asked at:** Amazon, Facebook

You're given an `m x n` grid where each cell is `0` (empty), `1` (fresh orange), or `2` (rotten orange). Every minute, any fresh orange adjacent (4-directionally) to a rotten orange also becomes rotten. Return the minimum number of minutes until no fresh orange remains. If that's impossible, return -1.

**Example 1:**
```
Input:
[[2,1,1],
 [1,1,0],
 [0,1,1]]

Output: 4
```

**Example 2:**
```
Input: [[2,1,1],[0,1,1],[1,0,1]]
Output: -1
Explanation: the orange in the bottom-left corner is never reached, since it has no orthogonal path from any rotten cell
```

**Example 3:**
```
Input: [[0,2]]
Output: 0
Explanation: no fresh oranges to begin with
```

**Constraints:**
- m == grid.length, n == grid[i].length
- 1 <= m, n <= 10
- grid[i][j] is 0, 1, or 2

## Approach

Start breadth-first search at every initially rotten orange. Process one frontier per minute. When an adjacent fresh orange is infected, mark it immediately and put it into the next frontier. A separate flag matrix keeps the initial grid unchanged. Stop when no fresh oranges remain, or return -1 if the frontier empties first.

**Time complexity:** O(m * n).
**Space complexity:** O(m * n) for the infection flags and queue.

## Walkthrough

```text
2 1 1 1 2
0 0 1 0 0
```

Minute 1 infects the two fresh oranges beside the ends. Minute 2 infects the top middle orange. Minute 3 reaches the orange below it. The result is three, and running the function again on this grid gives the same result.

## Common mistakes

- Put every original source into the initial frontier.
- Mark an infection before enqueuing it so two sources cannot count it twice.
- Oranges in the next frontier spread in the next minute.

## Follow-ups

- *Multi-source breadth-first search:* queue all rotten oranges at time zero, process level by level, and count levels.
- *Fresh oranges left over* mean the answer is -1.
