#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        if (intervals.empty()) {
            return {};
        }

        auto sorted = intervals;
        sort(sorted.begin(), sorted.end(),
             [](const vector<int>& a, const vector<int>& b) { return a[0] < b[0]; });

        vector<vector<int>> merged;
        merged.push_back(sorted[0]);

        for (size_t i = 1; i < sorted.size(); i++) {
            auto& last = merged.back();
            if (sorted[i][0] <= last[1]) {
                last[1] = max(last[1], sorted[i][1]);
            } else {
                merged.push_back(sorted[i]);
            }
        }

        return merged;
    }
};
