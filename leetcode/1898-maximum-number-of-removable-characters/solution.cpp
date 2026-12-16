#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int maximumRemovals(string s, string p, vector<int>& removable) {
        vector<int> removalStep(s.size(), removable.size() + 1);
        for (int i = 0; i < static_cast<int>(removable.size()); i++) {
            removalStep[removable[i]] = i + 1;
        }

        int lo = 0, hi = removable.size();

        while (lo < hi) {
            int mid = lo + (hi - lo + 1) / 2;
            if (isSubsequence(s, p, removalStep, mid)) {
                lo = mid;
            } else {
                hi = mid - 1;
            }
        }
        return lo;
    }

private:
    bool isSubsequence(const string& s, const string& p, const vector<int>& removalStep, int k) {
        int j = 0;
        for (int i = 0; i < (int)s.size() && j < (int)p.size(); i++) {
            if (removalStep[i] <= k) continue;
            if (s[i] == p[j]) j++;
        }
        return j == (int)p.size();
    }
};
