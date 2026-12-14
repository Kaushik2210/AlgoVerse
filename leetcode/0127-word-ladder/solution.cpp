#include <string>
#include <unordered_set>
#include <vector>

class Solution {
public:
    int ladderLength(const std::string& beginWord, const std::string& endWord, std::vector<std::string>& wordList) {
        std::unordered_set<std::string> unseen(wordList.begin(), wordList.end());
        if (unseen.count(endWord) == 0) return 0;
        if (beginWord == endWord) return 1;

        std::unordered_set<std::string> from{beginWord}, to{endWord};
        unseen.erase(beginWord);
        unseen.erase(endWord);
        int length = 1;

        while (!from.empty() && !to.empty()) {
            if (from.size() > to.size()) from.swap(to);
            std::unordered_set<std::string> next;
            for (auto candidate : from) {
                for (char& letter : candidate) {
                    char original = letter;
                    for (char replacement = 'a'; replacement <= 'z'; replacement++) {
                        if (replacement == original) continue;
                        letter = replacement;
                        if (to.count(candidate)) return length + 1;
                        if (unseen.erase(candidate)) next.insert(candidate);
                    }
                    letter = original;
                }
            }
            from.swap(next);
            length++;
        }
        return 0;
    }
};
