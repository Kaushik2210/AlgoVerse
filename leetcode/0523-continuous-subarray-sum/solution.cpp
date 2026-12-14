#include <vector>
#include <unordered_map>
using namespace std;

class Solution {
public:
    bool checkSubarraySum(vector<int>& nums, int k) {
        unordered_map<long long, int> firstIndex;
        firstIndex[0] = -1;

        long long prefixSum = 0;
        long long divisor = k < 0 ? -static_cast<long long>(k) : k;

        for (int i = 0; i < (int)nums.size(); i++) {
            prefixSum += nums[i];
            long long remainder = divisor == 0 ? prefixSum : prefixSum % divisor;
            if (divisor != 0 && remainder < 0) remainder += divisor;

            auto it = firstIndex.find(remainder);
            if (it != firstIndex.end()) {
                if (i - it->second >= 2) {
                    return true;
                }
            } else {
                firstIndex[remainder] = i;
            }
        }

        return false;
    }
};
