#include <algorithm>
#include <vector>

class Solution {
public:
    int countSquares(std::vector<std::vector<int>>& matrix) {
        std::vector<int> sides(matrix[0].size() + 1);
        int total = 0;
        for (const auto& row : matrix) {
            int diagonal = 0;
            for (std::size_t col = 1; col < sides.size(); col++) {
                int above = sides[col];
                sides[col] = row[col - 1] == 0
                    ? 0 : 1 + std::min({diagonal, above, sides[col - 1]});
                total += sides[col];
                diagonal = above;
            }
        }
        return total;
    }
};
