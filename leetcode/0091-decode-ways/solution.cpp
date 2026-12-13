#include <algorithm>
#include <climits>
#include <string>

class Solution {
public:
    int numDecodings(const std::string& s) {
        if (s.empty() || s[0] == '0') return 0;
        int previous = 1, beforePrevious = 1;
        for (std::size_t i = 1; i < s.size(); ++i) {
            long long current = s[i] == '0' ? 0 : previous;
            int pair = 10 * (s[i - 1] - '0') + s[i] - '0';
            if (pair >= 10 && pair <= 26) current += beforePrevious;
            if (current == 0) return 0;
            beforePrevious = previous;
            previous = static_cast<int>(std::min(current, static_cast<long long>(INT_MAX)));
        }
        return previous;
    }
};
