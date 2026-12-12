#include <vector>

class Solution {
public:
    int findPaths(int m, int n, int maxMove, int startRow, int startColumn) {
        constexpr int mod = 1'000'000'007;
        std::vector current(m, std::vector<int>(n));
        current[startRow][startColumn] = 1;
        int exits = 0;
        const int directions[] = {-1, 0, 1, 0, -1};
        for (int move = 0; move < maxMove; ++move) {
            std::vector next(m, std::vector<int>(n));
            for (int row = 0; row < m; ++row) {
                for (int col = 0; col < n; ++col) {
                    int ways = current[row][col];
                    if (ways == 0) continue;
                    for (int d = 0; d < 4; ++d) {
                        int r = row + directions[d], c = col + directions[d + 1];
                        if (r < 0 || r >= m || c < 0 || c >= n) {
                            exits = (exits + ways) % mod;
                        } else {
                            next[r][c] = (next[r][c] + ways) % mod;
                        }
                    }
                }
            }
            current.swap(next);
        }
        return exits;
    }
};
