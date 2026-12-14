#include <algorithm>

class Solution {
public:
    int uniquePaths(int m, int n) {
        int choose = std::min(m, n) - 1;
        int other = std::max(m, n) - 1;
        long long paths = 1;
        for (int i = 1; i <= choose; i++) {
            paths = paths * (other + i) / i;
        }
        return static_cast<int>(paths);
    }
};
