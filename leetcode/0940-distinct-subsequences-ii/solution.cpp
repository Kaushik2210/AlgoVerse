#include <array>
#include <string>

class Solution {
public:
    int distinctSubseqII(const std::string& s) {
        constexpr int mod = 1'000'000'007;
        std::array<int, 26> ending{};
        int total = 0;
        for (char ch : s) {
            int letter = ch - 'a';
            int next = (total + 1) % mod;
            total = (static_cast<long long>(total) - ending[letter] + next + mod) % mod;
            ending[letter] = next;
        }
        return total;
    }
};
