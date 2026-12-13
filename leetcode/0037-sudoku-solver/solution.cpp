#include <array>
#include <utility>
#include <vector>
using namespace std;

class Solution {
    static constexpr int allDigits = (1 << 9) - 1;
    using Masks = array<int, 9>;

    int boxIndex(int row, int col) {
        return (row / 3) * 3 + col / 3;
    }

    bool solve(vector<vector<char>>& board, vector<int>& blanks, int depth,
               Masks& rows, Masks& cols, Masks& boxes) {
        if (depth == static_cast<int>(blanks.size())) return true;

        int best = depth, fewest = 10, candidates = 0;
        for (int i = depth; i < static_cast<int>(blanks.size()); i++) {
            int cell = blanks[i], row = cell / 9, col = cell % 9;
            int allowed = allDigits & ~(rows[row] | cols[col] | boxes[boxIndex(row, col)]);
            if (allowed == 0) return false;
            int count = 0;
            for (int bits = allowed; bits != 0; bits &= bits - 1) count++;
            if (count < fewest) {
                best = i;
                fewest = count;
                candidates = allowed;
            }
        }

        swap(blanks[depth], blanks[best]);
        int cell = blanks[depth], row = cell / 9, col = cell % 9;
        int box = boxIndex(row, col);
        for (int digit = 0; digit < 9; digit++) {
            int bit = 1 << digit;
            if ((candidates & bit) == 0) continue;
            board[row][col] = static_cast<char>('1' + digit);
            rows[row] |= bit;
            cols[col] |= bit;
            boxes[box] |= bit;
            if (solve(board, blanks, depth + 1, rows, cols, boxes)) return true;
            rows[row] ^= bit;
            cols[col] ^= bit;
            boxes[box] ^= bit;
            board[row][col] = '.';
        }
        swap(blanks[depth], blanks[best]);
        return false;
    }

public:
    void solveSudoku(vector<vector<char>>& board) {
        Masks rows{}, cols{}, boxes{};
        vector<int> blanks;
        for (int row = 0; row < 9; row++) {
            for (int col = 0; col < 9; col++) {
                char value = board[row][col];
                if (value == '.') {
                    blanks.push_back(row * 9 + col);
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
};
