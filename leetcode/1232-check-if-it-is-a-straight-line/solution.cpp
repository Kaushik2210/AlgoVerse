#include <numeric>
#include <vector>

class Solution {
public:
    bool checkStraightLine(std::vector<std::vector<int>>& coordinates) {
        int x = coordinates[0][0], y = coordinates[0][1];
        long long slopeX = 0, slopeY = 0;
        for (const auto& point : coordinates) {
            long long dx = static_cast<long long>(point[0]) - x;
            long long dy = static_cast<long long>(point[1]) - y;
            if (dx == 0 && dy == 0) continue;

            long long divisor = std::gcd(dx, dy);
            if (dx < 0 || (dx == 0 && dy < 0)) divisor = -divisor;
            dx /= divisor;
            dy /= divisor;

            if (slopeX == 0 && slopeY == 0) {
                slopeX = dx;
                slopeY = dy;
            } else if (dx != slopeX || dy != slopeY) {
                return false;
            }
        }
        return true;
    }
};
