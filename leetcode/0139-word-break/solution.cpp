#include <string>
#include <unordered_set>
#include <vector>

class Solution {
public:
    bool wordBreak(const std::string& s, const std::vector<std::string>& wordDict) {
        std::unordered_set<std::string> words(wordDict.begin(), wordDict.end());
        std::unordered_set<std::size_t> lengths;
        for (const auto& word : words) lengths.insert(word.size());

        std::vector<bool> reachable(s.size() + 1);
        reachable[0] = true;
        for (std::size_t end = 1; end < reachable.size(); end++) {
            for (auto length : lengths) {
                if (length <= end && reachable[end - length] && words.count(s.substr(end - length, length))) {
                    reachable[end] = true;
                    break;
                }
            }
        }
        return reachable.back();
    }
};
