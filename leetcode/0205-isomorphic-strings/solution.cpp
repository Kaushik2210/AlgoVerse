#include <array>
#include <string>

class Solution {
public:
    bool isIsomorphic(const std::string& s, const std::string& t) {
        if (s.size() != t.size()) return false;

        std::array<std::size_t, 256> from{}, to{};
        for (std::size_t i = 0; i < s.size(); i++) {
            unsigned char left = static_cast<unsigned char>(s[i]);
            unsigned char right = static_cast<unsigned char>(t[i]);
            if (from[left] != to[right]) return false;
            from[left] = to[right] = i + 1;
        }
        return true;
    }
};
