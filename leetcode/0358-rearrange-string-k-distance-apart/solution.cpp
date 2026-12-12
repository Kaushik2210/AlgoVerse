#include <array>
#include <queue>
#include <string>

class Solution {
    struct Letter {
        char value;
        int remaining;
        int readyAt;

        bool operator<(const Letter& other) const {
            return remaining < other.remaining;
        }
    };

public:
    std::string rearrangeString(const std::string& s, int k) {
        if (k <= 1) return s;
        std::array<int, 26> counts{};
        for (char ch : s) ++counts[ch - 'a'];
        std::priority_queue<Letter> available;
        for (int i = 0; i < 26; ++i) {
            if (counts[i] > 0) available.push({static_cast<char>('a' + i), counts[i], 0});
        }
        std::queue<Letter> cooling;
        std::string result;
        result.reserve(s.size());
        for (int i = 0; i < static_cast<int>(s.size()); ++i) {
            while (!cooling.empty() && cooling.front().readyAt <= i) {
                available.push(cooling.front());
                cooling.pop();
            }
            if (available.empty()) return "";
            Letter next = available.top();
            available.pop();
            result.push_back(next.value);
            if (next.remaining > 1) cooling.push({next.value, next.remaining - 1, i + k});
        }
        return result;
    }
};
