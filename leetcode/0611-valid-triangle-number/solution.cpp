#include <algorithm>
#include <vector>

class Solution {
public:
    int triangleNumber(std::vector<int>& nums) {
        std::vector<int> sides;
        for (int value : nums) if (value > 0) sides.push_back(value);
        std::sort(sides.begin(), sides.end());

        int count = 0;
        for (int longest = static_cast<int>(sides.size()) - 1; longest >= 2; longest--) {
            int left = 0, right = longest - 1;
            if (1LL * sides[right - 1] + sides[right] <= sides[longest]) continue;
            while (left < right) {
                if (1LL * sides[left] + sides[right] > sides[longest]) {
                    count += right - left;
                    right--;
                } else {
                    left++;
                }
            }
        }
        return count;
    }
};
