# 64. Minimum Path Sum

**Commonly asked at:** Amazon

You're given an `m x n` grid filled with non-negative numbers. Find a path from the top-left to the bottom-right that minimizes the sum of the numbers along it. You can only move down or right.

**Example 1:**
```
Input: grid = [[1,3,1],[1,5,1],[4,2,1]]
Output: 7
Explanation: the path 1 -> 3 -> 1 -> 1 -> 1 minimizes the sum.
```

**Example 2:**
```
Input: grid = [[1,2,3],[4,5,6]]
Output: 12
```

**Constraints:**
- 1 <= m, n <= 200
- 0 <= grid[i][j] <= 200

## Approach

This is the same shape of problem as Unique Paths, just with costs instead of counts. Trying every down/right path and taking the minimum is exponential, since the same cell gets revisited by many different paths — a clear sign to cache results per cell instead of recomputing them.

Define `cost(i, j)` as the cheapest way to reach cell `(i, j)` from the top-left. To arrive at `(i, j)`, you either came from directly above or directly to the left, so `cost(i, j) = grid[i][j] + min(cost(i-1, j), cost(i, j-1))` — pay for the current cell, plus whichever of the two possible previous cells was cheaper to reach. The first row can only be reached by moving right the whole way, and the first column only by moving down the whole way, so those are filled in directly as running sums before the general recurrence kicks in.

Keep one rolling buffer along the shorter dimension. When the grid is wider than it is tall, process its columns as rows. Python uses `zip(*grid)`, while Java and C++ exchange the indices when reading a cell. This exchanges right and down moves and preserves the total of each path. The transposed lines are read one at a time.

Pad the left end of the buffer with infinity and put zero in the first real slot before processing the start. Every update uses the old value at its own index and the newly written value one index earlier. The infinity padding blocks imaginary paths from outside the grid.

**Time complexity:** O(m * n), visiting each cell once.
**Space complexity:** O(min(m, n)) for the buffer and any current transposed line.

## Walkthrough

For `[[2,1,4],[3,0,2]]`, use a buffer of two real slots and read columns as lines: `[2,3]`, `[1,0]`, and `[4,2]`. The buffer becomes `[2,5]`, then `[3,3]`, then `[7,5]`. The last slot gives 5.

## Common mistakes

- Initialize only the entry before the start with zero. Other unreached entries need infinity.
- Read the old value at the current index before overwriting it.
- Swap the traversal axes together. Taking a shorter slice of each original row would skip cells.

## Follow-ups

- *One array:* each cell is its value plus the smaller of the cell above and the cell to its left, which a single row can hold.
- *In place* if the input may be overwritten.
