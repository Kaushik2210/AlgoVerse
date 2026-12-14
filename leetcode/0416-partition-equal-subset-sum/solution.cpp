#include <bitset>
#include <numeric>
#include <vector>

class Solution {
public:
    bool canPartition(std::vector<int>& nums) {
        int total = std::accumulate(nums.begin(), nums.end(), 0);
        if (total % 2 != 0) return false;

        constexpr int maxHalf = 200 * 100 / 2;
        int target = total / 2;
        std::bitset<maxHalf + 1> reachable(1);
        for (int value : nums) {
            reachable |= reachable << value;
            if (reachable.test(target)) return true;
        }
        return reachable.test(target);
    }
};
