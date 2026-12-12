#include <algorithm>
#include <array>
#include <set>
#include <vector>

class Solution {
public:
    std::vector<std::vector<int>> getSkyline(const std::vector<std::vector<int>>& buildings) {
        std::vector<std::array<int, 3>> events;
        events.reserve(2 * buildings.size());
        for (const auto& building : buildings) {
            events.push_back({building[0], building[2], 1});
            events.push_back({building[1], building[2], -1});
        }
        std::sort(events.begin(), events.end());
        std::multiset<int> active{0};
        std::vector<std::vector<int>> skyline;
        int lastHeight = 0;
        for (std::size_t i = 0; i < events.size();) {
            int x = events[i][0];
            while (i < events.size() && events[i][0] == x) {
                auto [position, height, change] = events[i++];
                if (change == 1) active.insert(height);
                else active.erase(active.find(height));
            }
            int height = *active.rbegin();
            if (height != lastHeight) {
                skyline.push_back({x, height});
                lastHeight = height;
            }
        }
        return skyline;
    }
};
