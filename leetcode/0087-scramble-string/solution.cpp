#include <string>
#include <vector>

class Solution {
public:
    bool isScramble(const std::string& s1, const std::string& s2) {
        if (s1.size() != s2.size()) return false;
        if (s1 == s2) return true;
        int n = static_cast<int>(s1.size());
        std::vector dp(n + 1, std::vector(n, std::vector<char>(n)));
        for (int i = 0; i < n; ++i) {
            for (int j = 0; j < n; ++j) {
                dp[1][i][j] = s1[i] == s2[j];
            }
        }
        for (int len = 2; len <= n; ++len) {
            for (int i = 0; i + len <= n; ++i) {
                for (int j = 0; j + len <= n; ++j) {
                    for (int left = 1; left < len; ++left) {
                        int right = len - left;
                        if ((dp[left][i][j] && dp[right][i + left][j + left])
                                || (dp[left][i][j + right] && dp[right][i + left][j])) {
                            dp[len][i][j] = true;
                            break;
                        }
                    }
                }
            }
        }
        return dp[n][0][0];
    }
};
