#include <string>
using namespace std;

class Solution {
public:
    int compareVersion(const string& version1, const string& version2) {
        size_t i = 0, j = 0;
        while (i < version1.size() || j < version2.size()) {
            size_t end1 = i, end2 = j;
            while (end1 < version1.size() && version1[end1] != '.') ++end1;
            while (end2 < version2.size() && version2[end2] != '.') ++end2;
            while (i < end1 && version1[i] == '0') ++i;
            while (j < end2 && version2[j] == '0') ++j;
            size_t length1 = end1 - i, length2 = end2 - j;
            if (length1 != length2) return length1 < length2 ? -1 : 1;
            for (size_t k = 0; k < length1; ++k) {
                if (version1[i + k] != version2[j + k]) {
                    return version1[i + k] < version2[j + k] ? -1 : 1;
                }
            }
            i = end1 < version1.size() ? end1 + 1 : end1;
            j = end2 < version2.size() ? end2 + 1 : end2;
        }
        return 0;
    }
};
