#include <deque>
#include <utility>
#include <vector>

class Solution {
public:
    std::vector<int> findDiagonalOrder(std::vector<std::vector<int>>& nums) {
        std::size_t total = 0;
        for (const auto& row : nums) total += row.size();
        std::vector<int> result;
        result.reserve(total);

        std::deque<std::pair<std::size_t, std::size_t>> pending;
        std::size_t nextRow = 0;
        while (nextRow < nums.size() || !pending.empty()) {
            if (nextRow < nums.size()) {
                if (!nums[nextRow].empty()) pending.emplace_front(nextRow, 0);
                nextRow++;
            }

            std::size_t diagonalSize = pending.size();
            for (std::size_t i = 0; i < diagonalSize; i++) {
                auto [row, col] = pending.front();
                pending.pop_front();
                result.push_back(nums[row][col]);
                if (col + 1 < nums[row].size()) pending.emplace_back(row, col + 1);
            }
        }
        return result;
    }
};
