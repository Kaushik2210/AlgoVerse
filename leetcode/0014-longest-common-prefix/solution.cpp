#include <algorithm>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        if (strs.empty()) return "";
        size_t length = strs[0].size();
        for (size_t i = 1; i < strs.size() && length > 0; ++i) {
            size_t end = min(length, strs[i].size());
            size_t matched = 0;
            while (matched < end && strs[0][matched] == strs[i][matched]) {
                ++matched;
            }
            length = matched;
        }
        return strs[0].substr(0, length);
    }
};
