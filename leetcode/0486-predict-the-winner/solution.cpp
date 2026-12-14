#include <algorithm>
#include <vector>

class Solution {
public:
    bool predictTheWinner(std::vector<int>& nums) {
        if (nums.empty()) return true;
        std::vector<int> difference(nums);
        int n = static_cast<int>(nums.size());
        for (int left = n - 2; left >= 0; left--) {
            for (int right = left + 1; right < n; right++) {
                int takeLeft = nums[left] - difference[right];
                int takeRight = nums[right] - difference[right - 1];
                difference[right] = std::max(takeLeft, takeRight);
            }
        }
        return difference.back() >= 0;
    }
};
