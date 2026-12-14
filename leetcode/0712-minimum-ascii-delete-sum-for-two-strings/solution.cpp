#include <algorithm>
#include <string>
#include <vector>

class Solution {
public:
    int minimumDeleteSum(const std::string& s1, const std::string& s2) {
        if (s1.size() < s2.size()) return minimumDeleteSum(s2, s1);
        std::vector<int> cost(s2.size() + 1);
        for (std::size_t j = 1; j < cost.size(); j++) {
            cost[j] = cost[j - 1] + s2[j - 1];
        }

        for (char first : s1) {
            int diagonal = cost[0];
            cost[0] += first;
            for (std::size_t j = 1; j < cost.size(); j++) {
                char second = s2[j - 1];
                int above = cost[j];
                cost[j] = first == second
                    ? diagonal : std::min(above + first, cost[j - 1] + second);
                diagonal = above;
            }
        }
        return cost.back();
    }
};
