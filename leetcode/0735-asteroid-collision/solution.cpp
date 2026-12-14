#include <vector>

class Solution {
public:
    std::vector<int> asteroidCollision(std::vector<int>& asteroids) {
        std::vector<int> stack;
        stack.reserve(asteroids.size());
        for (int asteroid : asteroids) {
            bool survives = true;
            while (survives && asteroid < 0 && !stack.empty() && stack.back() > 0) {
                long long incoming = -static_cast<long long>(asteroid);
                int top = stack.back();
                if (top <= incoming) stack.pop_back();
                if (top >= incoming) survives = false;
            }
            if (survives) stack.push_back(asteroid);
        }
        return stack;
    }
};
