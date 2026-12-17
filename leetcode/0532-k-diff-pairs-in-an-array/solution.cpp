#include <vector>
#include <climits>
#include <unordered_map>
using namespace std;

class Solution {
public:
    int findPairs(vector<int>& nums, int k) {
        if (k < 0) {
            return 0;
        }

        unordered_map<int, int> count;
        for (int num : nums) {
            count[num]++;
        }

        int result = 0;
        if (k == 0) {
            for (auto& [value, freq] : count) {
                if (freq > 1) {
                    result++;
                }
            }
        } else {
            for (auto& [value, freq] : count) {
                long long candidate = static_cast<long long>(value) + k;
                if (candidate <= INT_MAX && count.find(static_cast<int>(candidate)) != count.end()) {
                    result++;
                }
            }
        }

        return result;
    }
};
