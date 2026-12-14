#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int left = 0, right = static_cast<int>(numbers.size()) - 1;

        while (left < right) {
            long long total = static_cast<long long>(numbers[left]) + numbers[right];
            if (total == target) {
                return {left + 1, right + 1};
            } else if (total < target) {
                left++;
            } else {
                right--;
            }
        }

        return {};
    }
};
