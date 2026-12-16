#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int maximalSquare(vector<vector<char>>& matrix) {
        if (matrix.empty()) return 0;

        int cols = matrix[0].size();
        vector<int> dp(cols + 1);
        int best = 0;
        for (const auto& row : matrix) {
            int diagonal = 0;
            for (int col = 1; col <= cols; col++) {
                int above = dp[col];
                if (row[col - 1] == '1') {
                    dp[col] = 1 + min({above, dp[col - 1], diagonal});
                    best = max(best, dp[col]);
                } else {
                    dp[col] = 0;
                }
                diagonal = above;
            }
        }
        return best * best;
    }
};
