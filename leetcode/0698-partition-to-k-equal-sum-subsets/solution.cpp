#include <numeric>
#include <vector>

class Solution {
public:
    bool canPartitionKSubsets(const std::vector<int>& nums, int k) {
        int groups = k;
        int n = static_cast<int>(nums.size());
        if (n < groups) return false;
        int total = std::accumulate(nums.begin(), nums.end(), 0);
        if (total % groups != 0) return false;
        int target = total / groups;
        int full = (1 << n) - 1;
        std::vector<int> remainder(full + 1, -1);
        remainder[0] = 0;
        for (int mask = 0; mask < full; ++mask) {
            if (remainder[mask] < 0) continue;
            for (int i = 0; i < n; ++i) {
                if ((mask & (1 << i)) || remainder[mask] + nums[i] > target) continue;
                // A completed group leaves a remainder of zero for the next.
                remainder[mask | (1 << i)] = (remainder[mask] + nums[i]) % target;
            }
        }
        return remainder[full] == 0;
    }
};
