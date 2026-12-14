#include <climits>
#include <vector>

class Solution {
public:
    int minFallingPathSum(std::vector<std::vector<int>>& grid) {
        int first = 0, second = 0, firstCol = -1;
        for (const auto& row : grid) {
            int nextFirst = INT_MAX, nextSecond = INT_MAX, nextCol = -1;
            for (int col = 0; col < static_cast<int>(row.size()); col++) {
                int cost = row[col] + (col == firstCol ? second : first);
                if (cost < nextFirst) {
                    nextSecond = nextFirst;
                    nextFirst = cost;
                    nextCol = col;
                } else if (cost < nextSecond) {
                    nextSecond = cost;
                }
            }
            first = nextFirst;
            second = nextSecond;
            firstCol = nextCol;
        }
        return first;
    }
};
