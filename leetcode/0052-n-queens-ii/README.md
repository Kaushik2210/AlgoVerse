# 52. N-Queens II

**Commonly asked at:** Amazon

The n-queens puzzle asks how to place n queens on an n x n chessboard so that no two queens attack each other (no shared row, column, or diagonal). Given an integer `n`, return just the number of distinct solutions, without needing to construct the boards themselves.

**Example 1:**
```
Input: n = 4
Output: 2
Explanation: There are two distinct solutions to the 4-queens puzzle.
```

**Example 2:**
```
Input: n = 1
Output: 1
```

**Constraints:**
- 1 <= n <= 9

## Approach

Use the same three masks as N-Queens. One marks occupied columns and two mark diagonal attacks in the current row. After choosing a queen, shift the diagonal masks in opposite directions and leave occupied columns fixed. When all columns are occupied, return one completed arrangement.

Only count first-row starts in the left half of the board and double their contribution. Reflecting any of those arrangements left-to-right gives a unique arrangement starting in the right half. For an odd board, count starts in the middle column separately. Their reflections also start in the middle column, so that branch already contains all of them.

**Time complexity:** O(n!) as a loose worst-case bound. Reflection avoids exploring roughly half of the first-row branches.
**Space complexity:** O(n) recursive frames with board-width masks under the input limits.

## Walkthrough

For `n = 5`, the first-row starts in columns 0 and 1 each give two boards. Their reflected starts in columns 4 and 3 give two more each. The center start in column 2 gives two boards of its own. The total is `2 * (2 + 2) + 2 = 10`.

For example, the column sequence `[0,2,4,1,3]` reflects to `[4,2,0,3,1]`.

## Common mistakes

- Apply the board mask after complementing attacked columns.
- Count the center branch once on an odd board.
- Add one only after placing a queen in every row.

## Follow-ups

- *Counting only:* use column and diagonal markers, with bitmasks for speed.
- *Symmetry:* for the first row, count half the columns and double, with care for odd `n`.
