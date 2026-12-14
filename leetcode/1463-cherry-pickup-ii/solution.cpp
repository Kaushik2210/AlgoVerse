#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int cherryPickup(vector<vector<int>>& grid) {
        int cols = static_cast<int>(grid[0].size());
        vector<vector<int>> below(cols, vector<int>(cols));
        vector<vector<int>> current(cols, vector<int>(cols));

        for (auto row = grid.rbegin(); row != grid.rend(); ++row) {
            for (int a = 0; a < cols; a++) {
                for (int b = a; b < cols; b++) {
                    int best = 0;
                    for (int nextA = max(0, a - 1); nextA <= min(cols - 1, a + 1); nextA++) {
                        for (int nextB = max(0, b - 1); nextB <= min(cols - 1, b + 1); nextB++) {
                            best = max(best, below[nextA][nextB]);
                        }
                    }
                    int cherries = (*row)[a] + (a == b ? 0 : (*row)[b]);
                    current[a][b] = current[b][a] = cherries + best;
                }
            }
            current.swap(below);
        }
        return below[0][cols - 1];
    }
};
