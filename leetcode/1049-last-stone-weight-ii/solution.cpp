#include <bitset>
#include <numeric>
#include <vector>

class Solution {
public:
    int lastStoneWeightII(std::vector<int>& stones) {
        int total = std::accumulate(stones.begin(), stones.end(), 0);
        constexpr int maxHalf = 30 * 100 / 2;
        int target = total / 2;
        std::bitset<maxHalf + 1> reachable(1);

        for (int weight : stones) {
            reachable |= reachable << weight;
            if (reachable.test(target)) return total % 2;
        }
        while (!reachable.test(target)) target--;
        return total - 2 * target;
    }
};
