#include <algorithm>
#include <queue>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

class Solution {
    using Entry = std::pair<std::string, int>;

    struct Better {
        bool operator()(const Entry& a, const Entry& b) const {
            if (a.second != b.second) return a.second > b.second;
            return a.first < b.first;
        }
    };

public:
    std::vector<std::string> topKFrequent(std::vector<std::string>& words, int k) {
        std::unordered_map<std::string, int> counts;
        for (const auto& word : words) ++counts[word];

        std::priority_queue<Entry, std::vector<Entry>, Better> candidates;
        for (const auto& [word, count] : counts) {
            candidates.emplace(word, count);
            if (static_cast<int>(candidates.size()) > k) candidates.pop();
        }

        std::vector<std::string> result;
        result.reserve(candidates.size());
        while (!candidates.empty()) {
            result.push_back(candidates.top().first);
            candidates.pop();
        }
        std::reverse(result.begin(), result.end());
        return result;
    }
};
