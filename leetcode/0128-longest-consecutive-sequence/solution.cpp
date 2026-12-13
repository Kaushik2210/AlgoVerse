#include <algorithm>
#include <climits>
#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> numSet(nums.begin(), nums.end());
        int longest = 0;
        for (int num : numSet) {
            if (num != INT_MIN && numSet.count(num - 1)) {
                continue;
            }
            int length = 1;
            int current = num;
            while (current != INT_MAX && numSet.count(current + 1)) {
                current++;
                length++;
            }
            longest = max(longest, length);
        }
        return longest;
    }
};
