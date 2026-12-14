#include <algorithm>
#include <iterator>
#include <list>
#include <string>
#include <unordered_map>
#include <utility>

class Solution {
public:
    int lengthOfLongestSubstringKDistinct(const std::string& s, int k) {
        if (k <= 0) return 0;

        std::list<std::pair<char, int>> latest;
        std::unordered_map<char, decltype(latest.begin())> positions;
        int left = 0, best = 0;
        for (int right = 0; right < static_cast<int>(s.size()); right++) {
            char letter = s[right];
            auto found = positions.find(letter);
            if (found == positions.end()) {
                latest.emplace_back(letter, right);
                positions.emplace(letter, std::prev(latest.end()));
            } else {
                found->second->second = right;
                latest.splice(latest.end(), latest, found->second);
            }

            if (positions.size() > static_cast<std::size_t>(k)) {
                auto [oldest, index] = latest.front();
                left = index + 1;
                positions.erase(oldest);
                latest.pop_front();
            }
            best = std::max(best, right - left + 1);
        }
        return best;
    }
};
