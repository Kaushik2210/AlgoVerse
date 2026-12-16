#include <vector>
#include <algorithm>
#include <cstdlib>
using namespace std;

class Solution {
public:
    int threeSumClosest(vector<int>& nums, int target) {
        sort(nums.begin(), nums.end());
        int n = (int)nums.size();
        long long best = (long long) nums[0] + nums[1] + nums[2];

        for (int i = 0; i < n - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            long long smallest = (long long) nums[i] + nums[i + 1] + nums[i + 2];
            if (smallest >= target) {
                if (abs(smallest - target) < abs(best - target)) best = smallest;
                break;
            }
            long long largest = (long long) nums[i] + nums[n - 2] + nums[n - 1];
            if (largest <= target) {
                if (abs(largest - target) < abs(best - target)) best = largest;
                continue;
            }

            int left = i + 1, right = n - 1;
            while (left < right) {
                long long total = (long long) nums[i] + nums[left] + nums[right];
                if (abs(total - target) < abs(best - target)) {
                    best = total;
                }
                if (total == target) {
                    return (int) total;
                } else if (total < target) {
                    left++;
                } else {
                    right--;
                }
            }
        }

        return (int) best;
    }
};
