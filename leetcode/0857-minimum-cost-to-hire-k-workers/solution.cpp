#include <algorithm>
#include <limits>
#include <numeric>
#include <queue>
#include <vector>

class Solution {
public:
    double mincostToHireWorkers(const std::vector<int>& quality, const std::vector<int>& wage, int k) {
        std::vector<int> order(quality.size());
        std::iota(order.begin(), order.end(), 0);
        std::sort(order.begin(), order.end(), [&](int a, int b) {
            return static_cast<long long>(wage[a]) * quality[b]
                < static_cast<long long>(wage[b]) * quality[a];
        });
        std::priority_queue<int> largest;
        long long totalQuality = 0;
        double best = std::numeric_limits<double>::infinity();
        for (int index : order) {
            largest.push(quality[index]);
            totalQuality += quality[index];
            if (largest.size() > static_cast<std::size_t>(k)) {
                totalQuality -= largest.top();
                largest.pop();
            }
            if (largest.size() == static_cast<std::size_t>(k)) {
                double ratio = static_cast<double>(wage[index]) / quality[index];
                best = std::min(best, ratio * totalQuality);
            }
        }
        return best;
    }
};
