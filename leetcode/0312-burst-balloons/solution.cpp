#include <algorithm>
#include <vector>

class Solution {
public:
    int maxCoins(std::vector<int>& nums) {
        std::vector<int> balloons{1};
        for (int value : nums) if (value > 0) balloons.push_back(value);
        balloons.push_back(1);
        int size = static_cast<int>(balloons.size());

        std::vector<std::vector<int>> best(size, std::vector<int>(size));
        for (int width = 2; width < size; width++) {
            for (int left = 0; left + width < size; left++) {
                int right = left + width;
                for (int last = left + 1; last < right; last++) {
                    int coins = best[left][last] + best[last][right]
                              + balloons[left] * balloons[last] * balloons[right];
                    best[left][right] = std::max(best[left][right], coins);
                }
            }
        }
        return best[0][size - 1];
    }
};
