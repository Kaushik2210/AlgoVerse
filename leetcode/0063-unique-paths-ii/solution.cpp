#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
public:
    int uniquePathsWithObstacles(vector<vector<int>>& obstacleGrid) {
        int cols = static_cast<int>(obstacleGrid[0].size());
        vector<long long> paths(cols);
        paths[0] = 1;
        for (const auto& row : obstacleGrid) {
            for (int col = 0; col < cols; ++col) {
                if (row[col] == 1) {
                    paths[col] = 0;
                } else if (col > 0) {
                    paths[col] = min(static_cast<long long>(INT_MAX), paths[col] + paths[col - 1]);
                }
            }
        }
        return static_cast<int>(paths.back());
    }
};
