#include <array>
#include <string>
using namespace std;

class Solution {
public:
    bool checkInclusion(const string& s1, const string& s2) {
        int width = s1.size();
        int length = s2.size();
        if (width > length) {
            return false;
        }
        if (width == 0) return true;
        array<int, 26> diff{};
        int mismatches = 0;
        for (int i = 0; i < width; i++) {
            mismatches += adjust(diff, s1[i] - 'a', -1);
        }
        for (int right = 0; right < length; right++) {
            if (right >= width) {
                mismatches += adjust(diff, s2[right - width] - 'a', -1);
            }
            mismatches += adjust(diff, s2[right] - 'a', 1);
            if (right >= width - 1 && mismatches == 0) {
                return true;
            }
        }
        return false;
    }
private:
    int adjust(array<int, 26>& diff, int letter, int delta) {
        int before = diff[letter];
        diff[letter] += delta;
        return (diff[letter] != 0 ? 1 : 0) - (before != 0 ? 1 : 0);
    }
};
