#include <algorithm>
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    int maxAreaOfIsland(vector<vector<int>>& grid) {
        int rows = grid.size(), cols = grid[0].size();
        vector<vector<bool>> visited(rows, vector<bool>(cols));
        int best = 0;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == 1 && !visited[r][c]) {
                    best = max(best, flood(grid, visited, r, c, rows, cols));
                }
            }
        }

        return best;
    }

private:
    int flood(const vector<vector<int>>& grid, vector<vector<bool>>& visited,
              int r, int c, int rows, int cols) {
        vector<pair<int,int>> stack = {{r, c}};
        visited[r][c] = true;
        int area = 0;
        int dr[] = {1, -1, 0, 0};
        int dc[] = {0, 0, 1, -1};

        while (!stack.empty()) {
            auto [cr, cc] = stack.back();
            stack.pop_back();
            area++;
            for (int i = 0; i < 4; i++) {
                int nr = cr + dr[i], nc = cc + dc[i];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1
                        && !visited[nr][nc]) {
                    visited[nr][nc] = true;
                    stack.push_back({nr, nc});
                }
            }
        }

        return area;
    }
};
