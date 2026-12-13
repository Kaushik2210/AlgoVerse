#include <string>
#include <vector>

class Solution {
public:
    bool isMatch(const std::string& s, const std::string& p) {
        std::vector<bool> matches(p.size() + 1);
        matches[0] = true;
        for (std::size_t j = 2; j < matches.size(); j++) {
            matches[j] = p[j - 1] == '*' && matches[j - 2];
        }
        for (char letter : s) {
            bool diagonal = matches[0];
            matches[0] = false;
            for (std::size_t j = 1; j < matches.size(); j++) {
                bool above = matches[j];
                char token = p[j - 1];
                if (token == '*') {
                    if (j < 2) return false;
                    char atom = p[j - 2];
                    matches[j] = matches[j - 2] || (above && (atom == '.' || atom == letter));
                } else {
                    matches[j] = diagonal && (token == '.' || token == letter);
                }
                diagonal = above;
            }
        }
        return matches.back();
    }
};
