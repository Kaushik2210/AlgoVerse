#include <algorithm>
#include <vector>

class Solution {
public:
    bool sequenceReconstruction(std::vector<int>& nums, std::vector<std::vector<int>>& sequences) {
        int n = static_cast<int>(nums.size());
        std::vector<int> position(n + 1, -1);
        for (int i = 0; i < n; i++) {
            int value = nums[i];
            if (value < 1 || value > n || position[value] >= 0) return false;
            position[value] = i;
        }

        std::vector<bool> seen(n), adjacent(n);
        int touched = 0, forced = 0;
        for (const auto& sequence : sequences) {
            int previous = -2;
            for (int value : sequence) {
                if (value < 1 || value > n) return false;
                int current = position[value];
                if (current <= previous) return false;
                if (!seen[current]) {
                    seen[current] = true;
                    touched++;
                }
                if (previous >= 0 && current == previous + 1 && !adjacent[current]) {
                    adjacent[current] = true;
                    forced++;
                }
                previous = current;
            }
        }
        return touched == n && forced == std::max(0, n - 1);
    }
};
