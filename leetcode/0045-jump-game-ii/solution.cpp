#include <algorithm>
#include <vector>

class Solution {
public:
    int jump(std::vector<int>& nums) {
        int last = static_cast<int>(nums.size()) - 1;
        int jumps = 0, end = 0, farthest = 0;
        for (int i = 0; i < last; i++) {
            farthest = std::max(farthest, i + std::min(nums[i], last - i));
            if (i == end) {
                if (end == farthest) return -1;
                jumps++;
                end = farthest;
                if (end == last) return jumps;
            }
        }
        return jumps;
    }
};
