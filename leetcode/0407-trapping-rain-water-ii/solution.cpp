#include <algorithm>
#include <functional>
#include <queue>
#include <tuple>
#include <vector>

class Solution {
public:
    int trapRainWater(const std::vector<std::vector<int>>& heightMap) {
        int rows = static_cast<int>(heightMap.size());
        int cols = static_cast<int>(heightMap[0].size());
        if (rows < 3 || cols < 3) return 0;
        std::vector visited(rows, std::vector<bool>(cols));
        using Cell = std::tuple<int, int, int>;
        std::priority_queue<Cell, std::vector<Cell>, std::greater<Cell>> boundary;
        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (r == 0 || r == rows - 1 || c == 0 || c == cols - 1) {
                    boundary.emplace(heightMap[r][c], r, c);
                    visited[r][c] = true;
                }
            }
        }
        int water = 0;
        const int directions[] = {-1, 0, 1, 0, -1};
        while (!boundary.empty()) {
            auto [level, row, col] = boundary.top();
            boundary.pop();
            for (int i = 0; i < 4; ++i) {
                int r = row + directions[i], c = col + directions[i + 1];
                if (r < 0 || r >= rows || c < 0 || c >= cols || visited[r][c]) continue;
                visited[r][c] = true;
                int height = heightMap[r][c];
                water += std::max(0, level - height);
                boundary.emplace(std::max(level, height), r, c);
            }
        }
        return water;
    }
};
