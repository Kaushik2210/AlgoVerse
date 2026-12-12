#include <algorithm>
#include <functional>
#include <queue>
#include <tuple>
#include <vector>

class Solution {
public:
    int swimInWater(const std::vector<std::vector<int>>& grid) {
        int n = static_cast<int>(grid.size());
        std::vector visited(n, std::vector<bool>(n));
        const int directions[] = {-1, 0, 1, 0, -1};
        using Cell = std::tuple<int, int, int>;
        std::priority_queue<Cell, std::vector<Cell>, std::greater<Cell>> frontier;
        frontier.emplace(grid[0][0], 0, 0);
        visited[0][0] = true;
        int time = 0;
        while (!frontier.empty()) {
            auto [height, row, col] = frontier.top();
            frontier.pop();
            time = std::max(time, height);
            if (row == n - 1 && col == n - 1) return time;
            for (int i = 0; i < 4; ++i) {
                int r = row + directions[i], c = col + directions[i + 1];
                if (r < 0 || r >= n || c < 0 || c >= n || visited[r][c]) continue;
                visited[r][c] = true;
                frontier.emplace(grid[r][c], r, c);
            }
        }
        return time;
    }
};
