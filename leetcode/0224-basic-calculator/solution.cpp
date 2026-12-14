#include <string>
#include <utility>
#include <vector>

class Solution {
public:
    int calculate(const std::string& s) {
        std::vector<std::pair<long long, int>> stack;
        long long total = 0;
        int sign = 1;
        std::size_t i = 0;
        while (i < s.size()) {
            char current = s[i];
            if (current >= '0' && current <= '9') {
                long long number = 0;
                do {
                    number = number * 10 + (s[i] - '0');
                    i++;
                } while (i < s.size() && s[i] >= '0' && s[i] <= '9');

                total += sign * number;
                continue;
            }
            switch (current) {
                case '+': sign = 1; break;
                case '-': sign = -1; break;
                case '(':
                    stack.emplace_back(total, sign);
                    total = 0;
                    sign = 1;
                    break;
                case ')': {
                    auto [previous, outerSign] = stack.back();
                    stack.pop_back();
                    total = previous + outerSign * total;
                    break;
                }
            }
            i++;
        }
        return static_cast<int>(total);
    }
};
