#include <limits>
#include <vector>

class Solution {
public:
    int minCostII(const std::vector<std::vector<int>>& costs) {
        int minimum = 0, second = 0, previousColor = -1;
        for (const auto& row : costs) {
            int nextMinimum = std::numeric_limits<int>::max();
            int nextSecond = nextMinimum, nextColor = -1;
            for (int color = 0; color < static_cast<int>(row.size()); ++color) {
                int cost = row[color] + (color == previousColor ? second : minimum);
                if (cost < nextMinimum) {
                    nextSecond = nextMinimum;
                    nextMinimum = cost;
                    nextColor = color;
                } else if (cost < nextSecond) {
                    nextSecond = cost;
                }
            }
            minimum = nextMinimum;
            second = nextSecond;
            previousColor = nextColor;
        }
        return minimum;
    }
};
