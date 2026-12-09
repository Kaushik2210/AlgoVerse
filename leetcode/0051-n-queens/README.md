# 51. N-Queens

**Commonly asked at:** Amazon, Microsoft, Google

Place `n` queens on an `n x n` chessboard so that no two queens attack each other — meaning no two share a row, a column, or a diagonal. Return every distinct board arrangement that achieves this, each represented as a list of strings where `'Q'` marks a queen and `'.'` marks an empty square.

**Example 1:**
```
Input: n = 4
Output: [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]
Explanation: There are exactly two distinct solutions for the 4-queens puzzle.
```

**Example 2:**
```
Input: n = 1
Output: [["Q"]]
```

**Constraints:**
- 1 <= n <= 9

## Approach

Place exactly one queen per row. A bit represents each column. Keep three masks: occupied columns, diagonal attacks advancing toward higher columns, and diagonal attacks advancing toward lower columns. For the current row, remove all attacked bits from the board mask.

Pick a column from the available bits and record it. When moving down a row, shift the two diagonal masks in opposite directions. The occupied-column bits stay in place. Each recursive call receives its own masks, so backtracking only needs to remove the chosen column from the placement list.

**Time complexity:** O(n! + B * n^2) as a loose bound for B output boards, including time to write every board.
**Space complexity:** O(n) recursion and placement entries excluding the returned boards, counting board-width masks as one word under the input limits.

## Walkthrough

For `n = 4`, placing the first queen in column 1 allows column 3 in the next row. Continue with columns 0 and 2.

```text
.Q..
...Q
Q...
..Q.
```

When the search returns from this board, it removes the final placement and tries any other available columns. The other complete board uses columns `[2,0,3,1]`.

## Common mistakes

- Mask available columns to the board width after complementing the attacked positions.
- Shift the diagonal attacks in opposite directions when advancing a row.
- Copy the completed arrangement into board strings before changing the placement list.

## Follow-ups

- *Only count solutions* (LeetCode 52): same search, increment a counter at the leaf instead of building boards.
- *Bitmasks:* keep columns and both diagonals as integers. Free squares are `~(cols | d1 | d2)` and the lowest set bit is the next candidate.
