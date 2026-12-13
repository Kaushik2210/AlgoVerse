#include <string>
#include <vector>

class Solution {
    struct Frame {
        long long total, term;
        char op;
    };

public:
    int calculate(const std::string& s) {
        std::vector<Frame> stack;
        long long total = 0, term = 0, value = 0;
        char op = '+';
        for (std::size_t i = 0; i <= s.size(); ++i) {
            char ch = i == s.size() ? '+' : s[i];
            if (ch == ' ') continue;
            if (ch >= '0' && ch <= '9') {
                value = value * 10 + ch - '0';
                continue;
            }
            if (ch == '(') {
                stack.push_back({total, term, op});
                total = term = value = 0;
                op = '+';
                continue;
            }

            switch (op) {
                case '+': total += term; term = value; break;
                case '-': total += term; term = -value; break;
                case '*': term *= value; break;
                case '/': term /= value; break;
            }
            if (ch == ')') {
                value = total + term;
                Frame outer = stack.back();
                stack.pop_back();
                total = outer.total;
                term = outer.term;
                op = outer.op;
            } else {
                op = ch;
                value = 0;
            }
        }
        return static_cast<int>(total + term);
    }
};
