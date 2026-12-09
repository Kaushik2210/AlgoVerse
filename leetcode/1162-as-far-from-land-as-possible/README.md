# 1162. As Far from Land as Possible

**Commonly asked at:** Amazon, Google

You're given an `n x n` grid of `0`s (water) and `1`s (land). Find the water cell whose distance to the nearest land cell is as large as possible, and return that distance (measured as Manhattan/4-directional grid steps). If the grid is all land or all water, return `-1`.

**Example 1:**
```
Input: grid = [[1,0,1],[0,0,0],[1,0,1]]
Output: 2
Explanation: The cell (1,1) is distance 2 from the nearest land cell.
```

**Example 2:**
```
Input: grid = [[1,0,0],[0,0,0],[0,0,0]]
Output: 4
```

**Constraints:**
- n == grid.length == grid[i].length
- 1 <= n <= 100
- `grid[i][j]` is `0` or `1`

## Approach

Computing the nearest-land distance for each water cell independently (a separate BFS or search from every cell) would be wasteful — the trick is to run the search in reverse, from all land at once.

Push every land cell into a queue simultaneously as sources of a multi-source breadth-first search, each starting at distance 0. Expand outward one ring at a time across water cells, marking each newly reached water cell with the distance at which it was first reached (BFS guarantees that's the shortest distance to *some* land cell, since all sources start at the same time). Track the maximum distance seen as the BFS proceeds — the last cell reached (or more precisely, the largest distance recorded) is the answer. If there were no land cells or no water cells to begin with, return `-1` immediately since the answer is undefined.

**Time complexity:** O(n^2) — every cell is enqueued and processed at most once.

**Space complexity:** O(n^2) for the queue and the visited/distance tracking.

## Walkthrough

For `grid = [[1, 0, 0], [0, 0, 0], [0, 0, 1]]`, start the queue with both land cells at distance zero. In zero-based coordinates, the first water layer contains `(0,1)`, `(1,0)`, `(1,2)`, and `(2,1)`. The second contains `(0,2)`, `(1,1)`, and `(2,0)`. Every cell is now reached, so the largest distance to the nearest land is `2`.

## Common mistakes

- Start with every land cell. From just the upper-left land cell, water cell `(1,2)` would appear three steps away even though it borders the lower-right land.
- Mark a water cell visited when enqueuing it. Several directions can reach a cell in the same layer.
- Return `-1` when the grid has no land or no water. Both types are needed to define the answer.

## Follow-ups

- *Start from all land cells at once* and expand by one layer each time. The last distance reached is the answer.
- *All land or all water:* return -1.
