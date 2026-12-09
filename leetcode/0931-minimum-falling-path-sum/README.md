# 931. Minimum Falling Path Sum

**Commonly asked at:** Amazon

Given an `n x n` matrix, a "falling path" starts at any cell in the first row and moves to the next row at each step, choosing the cell directly below, or diagonally below-left, or diagonally below-right. Return the minimum possible sum of a falling path through the matrix.

**Example 1:**
```
Input: matrix = [[2,1,3],[6,5,4],[7,8,9]]
Output: 13
Explanation: One minimal path is [1,4,7], summing to 13.
```

**Example 2:**
```
Input: matrix = [[-19,57],[-40,-5]]
Output: -59
Explanation: The path is [-19,-40].
```

**Constraints:**
- n == matrix.length == matrix[i].length
- 1 <= n <= 100
- -100 <= matrix[i][j] <= 100

## Approach

Working forward from the top and trying every branch is exponential, but the problem has clean overlapping subproblems: the cheapest way to reach cell `(i, j)` only depends on the cheapest way to reach the three cells above it — `(i-1, j-1)`, `(i-1, j)`, `(i-1, j+1)` — plus `matrix[i][j]` itself.

So build up row by row. Start with the first row as-is (a path of length 1 costs exactly its own value). For every later row, each cell's best cost is its own value plus the minimum of the up-to-three reachable cells in the row above, being careful at the left and right edges where one of those neighbors doesn't exist. After processing the last row, the answer is the minimum value in it, since that reflects every path from any first-row start down to any last-row end.

The Python implementation keeps one array of costs. At each column, save its old cost before overwriting it. That saved value becomes the upper-left predecessor for the next column. The column to the right has yet to be overwritten, so its old cost is still in the array. Initializing the array to zero gives the correct first-row costs.

**Time complexity:** O(n^2) — each cell is processed once with O(1) work.

**Space complexity:** O(n) for the rolling previous-row array.

## Walkthrough

Use `matrix = [[4, 1, 7], [2, 8, 3], [6, -2, 5]]`. The first costs are `[4, 1, 7]`. The second cost row is `[3, 9, 4]`, obtained by adding each cell to its cheapest reachable predecessor. The bottom cost row is `[9, 1, 9]`. Its middle cell uses the preceding left cell, for a path `1 → 2 → -2` with total cost `1`.

## Common mistakes

- Read all predecessor costs from the completed previous row. Using newly written values would mix moves across the current row into the recurrence.
- Limit predecessor columns to those in bounds. The first column can use columns `0` and `1` from the row above.
- Return the minimum across the bottom row because a path may finish in any column.

## Follow-ups

- *Each cell* adds the smaller of the three cells above it. Keep only the previous row.
- *Edges* have only two neighbours.
