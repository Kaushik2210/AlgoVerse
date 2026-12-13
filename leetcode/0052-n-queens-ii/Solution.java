class Solution {
    public int totalNQueens(int n) {
        if (n == 0) return 1;

        int board = (1 << n) - 1;
        int leftHalf = 0;
        for (int col = 0; col < n / 2; col++) {
            int bit = 1 << col;
            leftHalf += count(board, bit, bit << 1, bit >>> 1);
        }

        int total = 2 * leftHalf;
        if (n % 2 != 0) {
            int center = 1 << (n / 2);
            total += count(board, center, center << 1, center >>> 1);
        }
        return total;
    }

    private int count(int board, int columns, int rising, int falling) {
        if (columns == board) return 1;

        int total = 0;
        for (int available = board & ~(columns | rising | falling);
             available != 0; available &= available - 1) {
            int bit = available & -available;
            total += count(board, columns | bit, (rising | bit) << 1, (falling | bit) >>> 1);
        }
        return total;
    }
}
