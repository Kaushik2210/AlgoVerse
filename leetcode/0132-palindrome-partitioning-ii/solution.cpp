#include <algorithm>
#include <string>
#include <vector>
using namespace std;

class Solution {
    void expand(const string& s, int left, int right, vector<int>& cuts) {
        while (left >= 0 && right < static_cast<int>(s.size()) && s[left] == s[right]) {
            cuts[right + 1] = min(cuts[right + 1], cuts[left] + 1);
            left--;
            right++;
        }
    }

public:
    int minCut(const string& s) {
        if (s.empty()) return 0;

        int n = static_cast<int>(s.size());
        vector<int> cuts(n + 1);
        for (int length = 0; length <= n; length++) {
            cuts[length] = length - 1;
        }

        for (int center = 0; center < n; center++) {
            expand(s, center, center, cuts);
            expand(s, center, center + 1, cuts);
        }
        return cuts[n];
    }
};
