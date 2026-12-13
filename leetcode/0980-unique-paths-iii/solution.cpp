#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
    int count(int cell, int finish, int remaining, const vector<vector<int>>& neighbors,
              unordered_map<int, int>& memo) {
        if (cell == finish) return remaining == 0;
        // Five low bits hold the cell number (up to 19).
        int key = (remaining << 5) | cell;
        auto cached = memo.find(key);
        if (cached != memo.end()) return cached->second;

        int paths = 0;
        for (int next : neighbors[cell]) {
            int bit = 1 << next;
            if (remaining & bit) {
                paths += count(next, finish, remaining ^ bit, neighbors, memo);
            }
        }
        memo.emplace(key, paths);
        return paths;
    }

public:
    int uniquePathsIII(vector<vector<int>>& grid) {
        int rows = static_cast<int>(grid.size()), cols = static_cast<int>(grid[0].size());
        vector<vector<int>> ids(rows, vector<int>(cols, -1));
        int cells = 0, start = 0, finish = 0;
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                int value = grid[row][col];
                if (value == -1) continue;
                if (value == 1) start = cells;
                if (value == 2) finish = cells;
                ids[row][col] = cells++;
            }
        }

        constexpr int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
        vector<vector<int>> neighbors(cells);
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                int cell = ids[row][col];
                if (cell < 0) continue;
                for (int d = 0; d < 4; d++) {
                    int nr = row + dr[d], nc = col + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && ids[nr][nc] >= 0) {
                        neighbors[cell].push_back(ids[nr][nc]);
                    }
                }
            }
        }

        int remaining = ((1 << cells) - 1) ^ (1 << start);
        unordered_map<int, int> memo;
        return count(start, finish, remaining, neighbors, memo);
    }
};
