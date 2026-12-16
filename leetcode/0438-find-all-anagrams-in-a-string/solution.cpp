#include <array>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> findAnagrams(const string& s, const string& p) {
        int width = p.size();
        int length = s.size();
        vector<int> result;
        if (width > length) {
            return result;
        }
        array<int, 26> diff{};
        int mismatches = 0;
        for (int i = 0; i < width; i++) {
            mismatches += adjust(diff, p[i] - 'a', -1);
        }
        for (int right = 0; right < length; right++) {
            if (right >= width) {
                mismatches += adjust(diff, s[right - width] - 'a', -1);
            }
            mismatches += adjust(diff, s[right] - 'a', 1);
            if (right >= width - 1 && mismatches == 0) {
                result.push_back(right - width + 1);
            }
        }
        return result;
    }
private:
    int adjust(array<int, 26>& diff, int letter, int delta) {
        int before = diff[letter];
        diff[letter] += delta;
        return (diff[letter] != 0 ? 1 : 0) - (before != 0 ? 1 : 0);
    }
};
