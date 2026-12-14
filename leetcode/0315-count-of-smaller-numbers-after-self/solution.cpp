#include <algorithm>
#include <vector>

class Solution {
public:
    std::vector<int> countSmaller(std::vector<int>& nums) {
        std::vector<int> values(nums);
        std::sort(values.begin(), values.end());
        values.erase(std::unique(values.begin(), values.end()), values.end());
        int size = static_cast<int>(values.size());
        std::vector<int> tree(size + 1);
        std::vector<int> result(nums.size());

        for (int pos = static_cast<int>(nums.size()) - 1; pos >= 0; pos--) {
            int rank = static_cast<int>(std::lower_bound(values.begin(), values.end(), nums[pos]) - values.begin()) + 1;
            int count = 0;
            for (int i = rank - 1; i > 0; i -= i & -i) {
                count += tree[i];
            }
            result[pos] = count;
            for (int i = rank; i <= size; i += i & -i) {
                tree[i]++;
            }
        }
        return result;
    }
};
