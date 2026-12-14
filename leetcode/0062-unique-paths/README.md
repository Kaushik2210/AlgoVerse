# 62. Unique Paths

**Commonly asked at:** Amazon, Meta, Google, Bloomberg

A robot sits at the top-left corner of an `m x n` grid. It can only move down or right, one cell at a time, and it's trying to reach the bottom-right corner. How many distinct paths can it take?

**Example 1:**
```
Input: m = 3, n = 7
Output: 28
```

**Example 2:**
```
Input: m = 3, n = 2
Output: 3
Explanation: from the top-left, there are 3 ways to reach the bottom-right: Right->Down->Down, Down->Right->Down, Down->Down->Right.
```

**Constraints:**
- 1 <= m, n <= 100

## Approach

You could brute-force this by recursing from the start cell, branching into "move right" and "move down" at every step, but that recomputes the same subproblems over and over — the number of ways to reach any given cell only depends on the number of ways to reach the cell above it and the cell to its left, so it's a classic case for dynamic programming.

The number of paths to reach cell `(i, j)` is `paths(i-1, j) + paths(i, j-1)` — you either arrived by moving down into this cell, or by moving right into it. Every cell in the top row and every cell in the leftmost column only has one way to be reached (straight down or straight right along the edge), so those are the base case, all set to 1.

Since each row only depends on the row above it, you don't need to keep the whole 2D table around — just one 1D array representing the "current row," updated in place left to right: `row[j] += row[j - 1]` folds in the contribution from the left, while `row[j]`'s old value (before the update) is exactly what it inherited from the row above.

Count the arrangements directly. Every path has `m - 1` down moves and `n - 1` right moves, all in a sequence of `m + n - 2` moves. Choosing the slots for one move type determines the whole path. By symmetry, choose the smaller move count.

Build the binomial coefficient one factor at a time. After step `i`, the running result is `C(moves - choose + i, i)`, so dividing by `i` after multiplying by the next factor is exact. Java and C++ widen the product before the exact division.

**Time complexity:** O(min(m, n)) integer arithmetic steps.
**Space complexity:** O(1) auxiliary integer variables.

## Walkthrough

A 3-by-7 grid needs two down moves and six right moves. Choose two of the eight slots for the down moves. The running count starts at 1, becomes `1 * 7 / 1 = 7`, and finishes at `7 * 8 / 2 = 28`.

## Common mistakes

- Count moves between cells. A direction with only one cell contributes zero moves.
- Multiply before dividing so each intermediate binomial coefficient stays exact.
- A grid with one row or one column has exactly one path.

## Follow-ups

- *Obstacles* (LeetCode 63): set blocked cells to zero. The formula no longer applies.
