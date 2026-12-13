#include <vector>
using namespace std;

class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        int left = bound(nums, target, false);
        if (left == (int)nums.size() || nums[left] != target) {
            return {-1, -1};
        }
        int right = bound(nums, target, true) - 1;
        return {left, right};
    }

private:
    int bound(const vector<int>& nums, int target, bool skipEqual) {
        int lo = 0, hi = (int)nums.size();
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target || (skipEqual && nums[mid] == target)) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return lo;
    }
};
