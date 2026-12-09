# 311. Sparse Matrix Multiplication

**Commonly asked at:** Meta

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

You're given two sparse matrices `mat1` (dimensions `m x k`) and `mat2` (dimensions `k x n`), where most entries are zero. Return the product `mat1 x mat2`, a matrix of dimensions `m x n`.

**Example 1:**
```
Input: mat1 = [[1,0,0],[-1,0,3]], mat2 = [[7,0,0],[0,0,0],[0,0,1]]
Output: [[7,0,0],[-7,0,3]]
```

**Example 2:**
```
Input: mat1 = [[0]], mat2 = [[0]]
Output: [[0]]
```

**Constraints:**
- m == mat1.length, k == mat1[0].length == mat2.length, n == mat2[0].length
- 1 <= m, n, k <= 100
- Matrix entries are in the range [-100, 100]
- Most entries in both matrices are 0

## Approach

The textbook way to multiply matrices is the triple nested loop: for each output cell `(i, j)`, sum `mat1[i][x] * mat2[x][j]` over every `x` from 0 to k-1. That's O(m * n * k) regardless of how many entries are actually zero, and since these matrices are described as sparse (mostly zero), a lot of that work multiplies by zero for nothing.

The fix is to skip zero entries entirely. For each row `i` of `mat1`, scan across it, and whenever you find a nonzero value `mat1[i][x]`, that value selects row `x` of `mat2`. The inner loop scans that row and adds `mat1[i][x] * mat2[x][j]` into `result[i][j]` only when `mat2[x][j]` is nonzero.

**Time complexity:** O(m * k * n) in the worst case. More precisely, the code takes O(m * n + m * k + t * n), where `t` is the number of nonzero entries in `mat1`.

**Space complexity:** O(m * n) for the output matrix.

## Walkthrough

Use `mat1 = [[2, 0, -1], [0, 0, 0]]` and `mat2 = [[0, 3], [0, 0], [0, 4]]`. The code allocates a `2 x 2` zero matrix. For output row 0, `x = 0` scans `[0, 3]` and adds `2 * 3 = 6` at column 1. The zero at `x = 1` skips the entire corresponding row of `mat2`. At `x = 2`, the scan of `[0, 4]` adds `-1 * 4 = -4` to the same cell, bringing it to 2. The second row of `mat1` skips every inner scan, and the method returns `[[0, 2], [0, 0]]`.

## Common mistakes

- Use `x` as a column index in `mat1` and a row index in `mat2`.
- Accumulate with `+=` because several values of `x` can contribute to one output cell.
- Allocate each output row independently so updating one row leaves the others intact.

## Follow-ups

- *Loop order:* for each non-zero `A[i][k]`, add its product with row `k` of `B`.
- *Skipping zeros* makes cost proportional to the number of non-zero entries.
