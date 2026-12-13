#include <string>
#include <vector>

class Solution {
public:
    bool isInterleave(const std::string& s1, const std::string& s2, const std::string& s3) {
        if (s1.size() + s2.size() != s3.size()) return false;
        if (s1.size() < s2.size()) return isInterleave(s2, s1, s3);

        std::vector<bool> reachable(s2.size() + 1);
        reachable[0] = true;
        for (std::size_t j = 1; j < reachable.size(); j++) {
            reachable[j] = reachable[j - 1] && s2[j - 1] == s3[j - 1];
        }
        for (std::size_t i = 1; i <= s1.size(); i++) {
            reachable[0] = reachable[0] && s1[i - 1] == s3[i - 1];
            for (std::size_t j = 1; j < reachable.size(); j++) {
                char next = s3[i + j - 1];
                reachable[j] = (reachable[j] && s1[i - 1] == next)
                            || (reachable[j - 1] && s2[j - 1] == next);
            }
        }
        return reachable.back();
    }
};
