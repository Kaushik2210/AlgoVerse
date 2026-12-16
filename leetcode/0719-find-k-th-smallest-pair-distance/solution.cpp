#include <algorithm>
#include <vector>

class Solution {
    bool hasEnoughPairs(const std::vector<int>& nums, int distance, int required) {
        long long count = 0;
        int left = 0;
        for (int right = 0; right < static_cast<int>(nums.size()); right++) {
            while (nums[right] - nums[left] > distance) left++;
            count += right - left;
            if (count >= required) return true;
        }
        return false;
    }

public:
    int smallestDistancePair(std::vector<int>& nums, int k) {
        std::sort(nums.begin(), nums.end());
        int low = 0, high = nums.back() - nums.front();
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (hasEnoughPairs(nums, mid, k)) high = mid;
            else low = mid + 1;
        }
        return low;
    }
};
