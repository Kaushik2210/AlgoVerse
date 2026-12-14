#include <algorithm>
#include <vector>

class Solution {
public:
    int hIndex(std::vector<int>& citations) {
        int n = static_cast<int>(citations.size());
        std::vector<int> counts(n + 1);
        for (int value : citations) {
            counts[std::min(n, value)]++;
        }

        int atLeast = 0;
        for (int h = n; h >= 1; h--) {
            atLeast += counts[h];
            if (atLeast >= h) return h;
        }
        return 0;
    }
};
