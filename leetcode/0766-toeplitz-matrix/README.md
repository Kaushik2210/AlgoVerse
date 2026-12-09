# 766. Toeplitz Matrix

**Commonly asked at:** Google

You're given an `m x n` matrix. Return `true` if it's a Toeplitz matrix, meaning every diagonal running from top-left to bottom-right has the same value all the way along it.

**Example 1:**
```
Input: matrix = [[1,2,3,4],[5,1,2,3],[9,5,1,2]]
Output: true
Explanation: Each diagonal has a single distinct value.
```

**Example 2:**
```
Input: matrix = [[1,2],[2,2]]
Output: false
Explanation: The diagonal "[1, 2]" has different values.
```

**Constraints:**
- m == matrix.length, n == matrix[i].length
- 1 <= m, n <= 20
- 0 <= matrix[i][j] <= 99

## Approach

A cell and the cell diagonally below-right of it (`row+1, col+1`) always sit on the exact same top-left-to-bottom-right diagonal. So the matrix is Toeplitz precisely when every cell matches its diagonal neighbor one row and one column down.

Scan every cell `(r, c)` that has such a neighbor in bounds (i.e. skip the last row and last column) and check `matrix[r][c] == matrix[r+1][c+1]`. If any pair disagrees, the diagonal isn't constant, so return `false` immediately. If every pair matches, the whole matrix is Toeplitz.

**Time complexity:** O(m * n) — every cell (except the last row/column) is checked once.

**Space complexity:** O(1) — no extra structures beyond the input.

## Walkthrough

Use `matrix = [[4, 9, 2], [7, 4, 9], [6, 7, 5]]`.

1. Compare each cell that has a southeast neighbor with that neighbor. The first row gives `4 == 4` and `9 == 9`.
2. In the second row, the first comparison gives `7 == 7`.
3. The next comparison is `matrix[1][1] = 4` against `matrix[2][2] = 5`, which fails.

The output is `false`.

## Common mistakes

- Move one row down and one column right to check a diagonal neighbor.
- Stop the loops one row and one column before the boundary when looking southeast. A one-row or one-column matrix has no such pairs.

## Follow-ups

- *Each cell equals the one diagonally above and to its left;* check every cell with `i, j > 0`.
- *Follow-up on memory:* read one row at a time and compare it with the previous row.
