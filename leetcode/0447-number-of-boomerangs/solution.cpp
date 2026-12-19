#include <vector>
#include <unordered_map>
using namespace std;

class Solution {
public:
    int numberOfBoomerangs(vector<vector<int>>& points) {
        int total = 0;

        for (auto& p0 : points) {
            unordered_map<long long, int> distCount;
            for (auto& p1 : points) {
                long long dx = static_cast<long long>(p1[0]) - p0[0];
                long long dy = static_cast<long long>(p1[1]) - p0[1];
                long long d = dx * dx + dy * dy;
                distCount[d]++;
            }

            for (auto& [d, count] : distCount) {
                total += count * (count - 1);
            }
        }

        return total;
    }
};
