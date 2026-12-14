#include <cstdlib>
#include <numeric>
#include <vector>

class Solution {
public:
    int findTargetSumWays(std::vector<int>& nums, int target) {
        int total = std::accumulate(nums.begin(), nums.end(), 0);
        long long smaller = total - std::abs(static_cast<long long>(target));
        if (smaller < 0 || smaller % 2 != 0) return 0;

        int goal = static_cast<int>(smaller / 2);
        std::vector<int> ways(goal + 1);
        ways[0] = 1;
        for (int num : nums) {
            for (int sum = goal; sum >= num; sum--) {
                ways[sum] += ways[sum - num];
            }
        }
        return ways[goal];
    }
};
