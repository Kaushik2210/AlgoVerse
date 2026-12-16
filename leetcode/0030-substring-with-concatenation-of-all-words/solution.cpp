#include <deque>
#include <string>
#include <string_view>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> findSubstring(const string& s, vector<string>& words) {
        vector<int> result;
        if (s.empty() || words.empty()) return result;

        const size_t width = words.front().size();
        if (width == 0 || words.size() > s.size() / width) return result;
        const size_t windowLength = width * words.size();

        unordered_map<string_view, size_t> ids;
        vector<int> needed(words.size());
        for (const string& word : words) {
            auto entry = ids.try_emplace(string_view(word), ids.size());
            ++needed[entry.first->second];
        }

        const string_view text(s);
        vector<int> seen(ids.size());
        deque<size_t> window;
        auto removeFirst = [&] {
            --seen[window.front()];
            window.pop_front();
        };

        for (size_t offset = 0; offset < width; ++offset) {
            for (size_t right = offset; right <= text.size() - width; right += width) {
                size_t end = right + width;
                auto found = ids.find(text.substr(right, width));
                if (found == ids.end()) {
                    while (!window.empty()) removeFirst();
                    continue;
                }

                size_t id = found->second;
                window.push_back(id);
                ++seen[id];
                while (seen[id] > needed[id]) removeFirst();
                if (window.size() == words.size()) {
                    result.push_back(static_cast<int>(end - windowLength));
                }
            }
            while (!window.empty()) removeFirst();
        }
        return result;
    }
};
