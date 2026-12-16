#include <vector>
#include <numeric>
using namespace std;

class Solution {
public:
    int pivotIndex(vector<int>& nums) {
        long long total = accumulate(nums.begin(), nums.end(), 0LL);

        long long leftSum = 0;
        for (int i = 0; i < (int)nums.size(); i++) {
            long long rightSum = total - leftSum - nums[i];
            if (leftSum == rightSum) {
                return i;
            }
            leftSum += nums[i];
        }
        return -1;
    }
};
