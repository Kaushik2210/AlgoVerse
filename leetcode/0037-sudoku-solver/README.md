# 37. Sudoku Solver

**Commonly asked at:** Amazon, Uber

Write a program to solve a Sudoku puzzle by filling the empty cells. A sudoku solution must satisfy the standard rules: each of the digits `1-9` must appear exactly once in each row, each column, and each of the nine `3x3` sub-boxes. The `'.'` character indicates empty cells. The board is given as a `9x9` grid (`List[List[str]]`) and is guaranteed to have exactly one solution — modify it in place.

**Example:**
```
Input: board =
[["5","3",".",".","7",".",".",".","."],
 ["6",".",".","1","9","5",".",".","."],
 [".","9","8",".",".",".",".","6","."],
 ["8",".",".",".","6",".",".",".","3"],
 ["4",".",".","8",".","3",".",".","1"],
 ["7",".",".",".","2",".",".",".","6"],
 [".","6",".",".",".",".","2","8","."],
 [".",".",".","4","1","9",".",".","5"],
 [".",".",".",".","8",".",".","7","9"]]

Output: (a fully filled valid board)
```

**Constraints:**
- board.length == 9, board[i].length == 9
- board[i][j] is a digit 1-9 or '.'
- It is guaranteed that the input board has only one solution

## Approach

Record the used digits of each row, column, and 3-by-3 box. Represent each set of digits with nine bits. To find a blank's allowed digits, take the union of the three used masks, invert it, and keep only the nine digit bits.

At each search step, choose a blank with the fewest allowed digits. A blank with no candidates fails the branch immediately. Try the selected blank's allowed digits one at a time, updating the board and masks before recursing. If a trial fails, restore the dot and clear its bits. If every blank is filled, keep the solved board and stop.

**Time complexity:** Exponential in the number of blanks k. Scanning candidates takes O(k) per search state, for a loose O(k * 9^k) upper bound.
**Space complexity:** O(k) for blank coordinates and recursion, plus the fixed row, column, and box arrays.

## Walkthrough

The following board has two blanks.

```text
.23456789
456789123
789123456
234567891
567891234
891234567
345678912
678912345
91234567.
```

The upper-left blank allows only 1 because the other eight digits occur in its row. Write 1 and set its bit in row 0, column 0, and box 0. The bottom-right blank allows only 8. Write 8 there to finish with first row `123456789` and last row `912345678`.

## Common mistakes

- Use bit `digit - 1` for a digit. The bit at index zero represents digit 1, and the bit at index eight represents digit 9.
- Undo failed placements in the board and all three masks. Restore the selected blank's list position when backing out of the search step.
- Update the supplied board in place. The method returns no solved copy.

## Follow-ups

- *Pick the most constrained empty cell* (fewest candidates) each time. This prunes far earlier than scanning in reading order.
- *Bitmasks* for rows, columns and boxes make candidate lookup O(1).
