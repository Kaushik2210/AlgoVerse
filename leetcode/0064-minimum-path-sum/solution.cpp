#include <algorithm>
#include <climits>
#include <vector>

class Solution {
public:
    int minPathSum(std::vector<std::vector<int>>& grid) {
        int rows = static_cast<int>(grid.size()), cols = static_cast<int>(grid[0].size());
        bool transpose = cols > rows;
        int lines = std::max(rows, cols);
        int width = std::min(rows, cols);
        std::vector<int> cost(width + 1, INT_MAX);
        cost[1] = 0;

        for (int i = 0; i < lines; i++) {
            for (int j = 0; j < width; j++) {
                int value = transpose ? grid[j][i] : grid[i][j];
                cost[j + 1] = std::min(cost[j], cost[j + 1]) + value;
            }
        }
        return cost[width];
    }
};
