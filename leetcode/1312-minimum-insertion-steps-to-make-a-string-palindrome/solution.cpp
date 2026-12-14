#include <algorithm>
#include <string>
#include <vector>

class Solution {
public:
    int minInsertions(const std::string& s) {
        if (s.empty()) return 0;

        int n = static_cast<int>(s.size());
        std::vector<int> row(n);
        for (int left = n - 1; left >= 0; left--) {
            int prevInner = 0;
            for (int right = left + 1; right < n; right++) {
                int below = row[right];
                row[right] = s[left] == s[right]
                    ? prevInner : 1 + std::min(below, row[right - 1]);
                prevInner = below;
            }
        }
        return row.back();
    }
};
