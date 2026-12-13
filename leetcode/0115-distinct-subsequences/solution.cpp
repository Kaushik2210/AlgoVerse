#include <algorithm>
#include <climits>
#include <string>
#include <vector>

class Solution {
public:
    int numDistinct(const std::string& s, const std::string& t) {
        if (s.size() < t.size()) return 0;
        std::vector<int> counts(t.size() + 1, 0);
        counts[0] = 1;
        for (std::size_t i = 0; i < s.size(); ++i) {
            for (std::size_t j = std::min(i + 1, t.size()); j > 0; --j) {
                if (s[i] == t[j - 1]) {
                    long long next = static_cast<long long>(counts[j]) + counts[j - 1];
                    counts[j] = static_cast<int>(std::min(next, static_cast<long long>(INT_MAX)));
                }
            }
        }
        return counts.back();
    }
};
