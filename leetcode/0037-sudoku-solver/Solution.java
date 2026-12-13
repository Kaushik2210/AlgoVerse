import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Solution {
    private static final int ALL_DIGITS = (1 << 9) - 1;

    public void solveSudoku(char[][] board) {
        int[] rows = new int[9], cols = new int[9], boxes = new int[9];
        List<Integer> blanks = new ArrayList<>();
        for (int row = 0; row < 9; row++) {
            for (int col = 0; col < 9; col++) {
                char value = board[row][col];
                if (value == '.') {
                    blanks.add(row * 9 + col);
                } else {
                    int bit = 1 << (value - '1');
                    rows[row] |= bit;
                    cols[col] |= bit;
                    boxes[boxIndex(row, col)] |= bit;
                }
            }
        }
        solve(board, blanks, 0, rows, cols, boxes);
    }

    private boolean solve(char[][] board, List<Integer> blanks, int depth,
                          int[] rows, int[] cols, int[] boxes) {
        if (depth == blanks.size()) return true;

        int best = depth, fewest = 10, candidates = 0;
        for (int i = depth; i < blanks.size(); i++) {
            int cell = blanks.get(i), row = cell / 9, col = cell % 9;
            int allowed = ALL_DIGITS & ~(rows[row] | cols[col] | boxes[boxIndex(row, col)]);
            int count = Integer.bitCount(allowed);
            if (count == 0) return false;
            if (count < fewest) {
                best = i;
                fewest = count;
                candidates = allowed;
            }
        }

        Collections.swap(blanks, depth, best);
        int cell = blanks.get(depth), row = cell / 9, col = cell % 9;
        int box = boxIndex(row, col);
        for (; candidates != 0; candidates &= candidates - 1) {
            int bit = candidates & -candidates;
            board[row][col] = (char) ('1' + Integer.numberOfTrailingZeros(bit));
            rows[row] |= bit;
            cols[col] |= bit;
            boxes[box] |= bit;
            if (solve(board, blanks, depth + 1, rows, cols, boxes)) return true;
            rows[row] ^= bit;
            cols[col] ^= bit;
            boxes[box] ^= bit;
            board[row][col] = '.';
        }
        Collections.swap(blanks, depth, best);
        return false;
    }

    private int boxIndex(int row, int col) {
        return (row / 3) * 3 + col / 3;
    }
}
