#include <algorithm>
#include <string>
#include <vector>

class Solution {
public:
    int minDistance(const std::string& a, const std::string& b) {
        if (a.size() < b.size()) return minDistance(b, a);

        std::vector<int> row(b.size() + 1);
        for (auto value : a) {
            int diagonal = 0;
            for (std::size_t j = 1; j < row.size(); j++) {
                int above = row[j];
                row[j] = value == b[j - 1] ? diagonal + 1 : std::max(above, row[j - 1]);
                diagonal = above;
            }
        }
        return static_cast<int>(a.size() + b.size()) - 2 * row.back();
    }
};
