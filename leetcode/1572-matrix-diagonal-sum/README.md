# 1572. Matrix Diagonal Sum

**Commonly asked at:** Amazon

Given a square matrix `mat`, return the sum of the elements on the primary diagonal (top-left to bottom-right) plus the elements on the secondary diagonal (top-right to bottom-left). If a cell belongs to both diagonals (which only happens at the exact center of an odd-sized matrix), it should only be counted once.

**Example 1:**
```
Input: mat = [[1,2,3],[4,5,6],[7,8,9]]
Output: 25
Explanation: Primary diagonal = 1+5+9 = 15, secondary = 3+5+7 = 15, minus the double-counted center (5) = 25
```

**Example 2:**
```
Input: mat = [[5]]
Output: 5
```

**Constraints:**
- n == mat.length == mat[i].length
- 1 <= n <= 100
- 1 <= mat[i][j] <= 100

## Approach

For an `n x n` matrix, row `i` contributes `mat[i][i]` to the primary diagonal and `mat[i][n-1-i]` to the secondary diagonal. Walk through each row once and add both, except when `i == n - 1 - i` (the dead-center row of an odd-length matrix), where the primary and secondary cell are literally the same cell — add it only once there.

**Time complexity:** O(n) — a single pass over the rows, touching at most two cells per row.

**Space complexity:** O(1) — just a running total.

## Walkthrough

Use `mat = [[2, 8, 4], [9, 6, 3], [5, 7, 1]]`.

1. Row 0 contributes `2 + 4 = 6`.
2. Row 1 contributes the shared center `6` once, bringing the total to `12`.
3. Row 2 contributes `1 + 5 = 6`, bringing the total to `18`.

The output is `18`.

## Common mistakes

- Compute the secondary column as `n - 1 - i` in zero-based row `i`.
- Check whether the two column indices coincide. Equal values in different cells still contribute separately.

## Follow-ups

- *Sum both diagonals,* then subtract the center once when `n` is odd.
- *O(n)* for an `n x n` matrix.
