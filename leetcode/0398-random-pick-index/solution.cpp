#include <vector>
#include <random>
using namespace std;

class Solution {
    std::mt19937 generator{std::random_device{}()};

public:
    Solution(vector<int>& nums) : nums(nums) {}

    int pick(int target) {
        int result = -1;
        int count = 0;
        for (int i = 0; i < (int)nums.size(); i++) {
            if (nums[i] == target) {
                count++;
                if (uniform_int_distribution<int>(0, count - 1)(generator) == 0) {
                    result = i;
                }
            }
        }
        return result;
    }

private:
    vector<int> nums;
};

/**
 * Your Solution object will be instantiated and called as such:
 * Solution* obj = new Solution(nums);
 * int param_1 = obj->pick(target);
 */
