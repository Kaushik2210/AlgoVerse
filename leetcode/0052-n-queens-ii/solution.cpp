class Solution {
    int count(unsigned board, unsigned columns, unsigned rising, unsigned falling) {
        if (columns == board) return 1;

        int total = 0;
        for (unsigned available = board & ~(columns | rising | falling);
             available != 0; available &= available - 1) {
            unsigned bit = available & -available;
            total += count(board, columns | bit, (rising | bit) << 1, (falling | bit) >> 1);
        }
        return total;
    }

public:
    int totalNQueens(int n) {
        if (n == 0) return 1;

        unsigned board = (1u << n) - 1;
        int leftHalf = 0;
        for (int col = 0; col < n / 2; col++) {
            unsigned bit = 1u << col;
            leftHalf += count(board, bit, bit << 1, bit >> 1);
        }

        int total = 2 * leftHalf;
        if (n % 2 != 0) {
            unsigned center = 1u << (n / 2);
            total += count(board, center, center << 1, center >> 1);
        }
        return total;
    }
};
