#include <vector>

class Solution {
public:
    int totalHammingDistance(std::vector<int>& nums) {
        unsigned occupied = 0;
        for (int value : nums) occupied |= static_cast<unsigned>(value);

        long long total = 0;
        int n = static_cast<int>(nums.size());
        for (int bit = 0; occupied != 0; bit++, occupied >>= 1) {
            if ((occupied & 1u) == 0) continue;
            int ones = 0;
            for (int value : nums) ones += (static_cast<unsigned>(value) >> bit) & 1u;
            total += 1LL * ones * (n - ones);
        }
        return static_cast<int>(total);
    }
};
