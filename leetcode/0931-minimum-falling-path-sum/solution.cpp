#include <algorithm>
#include <vector>

class Solution {
public:
    int minFallingPathSum(std::vector<std::vector<int>>& matrix) {
        int n = static_cast<int>(matrix.size());
        std::vector<int> cost(n);
        for (const auto& row : matrix) {
            int upperLeft = 0;
            for (int col = 0; col < n; col++) {
                int above = cost[col];
                int best = above;
                if (col > 0) best = std::min(best, upperLeft);
                if (col + 1 < n) best = std::min(best, cost[col + 1]);
                cost[col] = row[col] + best;
                upperLeft = above;
            }
        }
        return *std::min_element(cost.begin(), cost.end());
    }
};
