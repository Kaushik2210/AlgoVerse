#include <algorithm>
#include <climits>
#include <vector>

class Solution {
public:
    int calculateMinimumHP(std::vector<std::vector<int>>& dungeon) {
        int rows = static_cast<int>(dungeon.size()), cols = static_cast<int>(dungeon[0].size());
        bool transpose = cols > rows;
        int lines = std::max(rows, cols), width = std::min(rows, cols);
        std::vector<int> need(width + 1, INT_MAX);
        need[width - 1] = 1;

        for (int i = lines - 1; i >= 0; i--) {
            for (int j = width - 1; j >= 0; j--) {
                int cell = transpose ? dungeon[j][i] : dungeon[i][j];
                need[j] = std::max(1, std::min(need[j], need[j + 1]) - cell);
            }
        }
        return need.front();
    }
};
