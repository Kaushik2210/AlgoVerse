#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
    struct Best {
        int length = 0;
        int ways = 0;

        void merge(int otherLength, int otherWays) {
            if (otherLength > length) {
                length = otherLength;
                ways = otherWays;
            } else if (otherLength == length) {
                ways = static_cast<int>(min<long long>(INT_MAX, static_cast<long long>(ways) + otherWays));
            }
        }
    };

    Best prefix(const vector<Best>& tree, int rank) {
        Best result;
        for (int i = rank; i > 0; i -= i & -i) {
            result.merge(tree[i].length, tree[i].ways);
        }
        return result;
    }

public:
    int findNumberOfLIS(vector<int>& nums) {
        vector<int> values(nums);
        sort(values.begin(), values.end());
        values.erase(unique(values.begin(), values.end()), values.end());
        int size = static_cast<int>(values.size());
        vector<Best> tree(size + 1);

        for (int value : nums) {
            int rank = static_cast<int>(lower_bound(values.begin(), values.end(), value) - values.begin()) + 1;
            Best predecessor = prefix(tree, rank - 1);
            int ways = predecessor.length == 0 ? 1 : predecessor.ways;
            for (int i = rank; i <= size; i += i & -i) {
                tree[i].merge(predecessor.length + 1, ways);
            }
        }
        return prefix(tree, size).ways;
    }
};
