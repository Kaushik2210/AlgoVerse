#include <algorithm>
#include <array>
#include <cstdlib>
#include <limits>
#include <string>
#include <vector>

class Solution {
public:
    int findRotateSteps(const std::string& ring, const std::string& key) {
        int n = static_cast<int>(ring.size());
        std::array<std::vector<int>, 26> positions;
        for (int i = 0; i < n; ++i) positions[ring[i] - 'a'].push_back(i);
        std::vector<int> cost(n);
        const std::vector<int> start{0};
        const auto* previous = &start;
        for (char ch : key) {
            const auto& current = positions[ch - 'a'];
            std::vector<int> next(n, std::numeric_limits<int>::max());
            for (int target : current) {
                for (int source : *previous) {
                    int distance = std::abs(target - source);
                    next[target] = std::min(next[target], cost[source] + 1 + std::min(distance, n - distance));
                }
            }
            cost.swap(next);
            previous = &current;
        }
        int best = std::numeric_limits<int>::max();
        for (int pos : *previous) best = std::min(best, cost[pos]);
        return best;
    }
};
