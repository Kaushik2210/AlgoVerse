#include <string>

class Solution {
public:
    int calculate(const std::string& s) {
        long long total = 0, term = 0, number = 0;
        char op = '+';
        for (std::size_t i = 0; i <= s.size(); i++) {
            char current = i == s.size() ? '+' : s[i];
            if (current == ' ') continue;
            if (current >= '0' && current <= '9') {
                number = number * 10 + (current - '0');
                continue;
            }

            switch (op) {
                case '+': total += term; term = number; break;
                case '-': total += term; term = -number; break;
                case '*': term *= number; break;
                case '/': term /= number; break;
            }
            op = current;
            number = 0;
        }
        return static_cast<int>(total + term);
    }
};
