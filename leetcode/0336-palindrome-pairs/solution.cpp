#include <string>
#include <vector>

class Solution {
    struct Node {
        int child = 0, sibling = 0, terminals = 0, remainders = 0;
        char letter = 0;
    };

    struct Match {
        int word, next;
    };

    static int findChild(const std::vector<Node>& trie, int node, char letter) {
        int child = trie[node].child;
        while (child && trie[child].letter != letter) child = trie[child].sibling;
        return child;
    }

    static int addMatch(std::vector<Match>& matches, int word, int head) {
        matches.push_back({word, head});
        return static_cast<int>(matches.size()) - 1;
    }

    static void emit(const std::vector<Match>& matches, int head, int index,
                     std::vector<std::vector<int>>& result) {
        for (int entry = head; entry; entry = matches[entry].next) {
            if (matches[entry].word != index) result.push_back({index, matches[entry].word});
        }
    }

    static std::vector<bool> palindromePrefixes(const std::string& word, const std::string& reversed) {
        std::string combined = word + "#" + reversed;
        std::vector<int> borders(combined.size());
        for (int i = 1; i < static_cast<int>(combined.size()); ++i) {
            int length = borders[i - 1];
            while (length && combined[i] != combined[length]) length = borders[length - 1];
            if (combined[i] == combined[length]) ++length;
            borders[i] = length;
        }
        std::vector<bool> palindrome(word.size() + 1);
        palindrome[0] = true;
        for (int length = borders.back(); length; length = borders[length - 1]) {
            palindrome[length] = true;
        }
        return palindrome;
    }

public:
    std::vector<std::vector<int>> palindromePairs(const std::vector<std::string>& words) {
        std::vector<Node> trie(1);
        std::vector<Match> terminals{{0, 0}}, remainders{{0, 0}};
        for (int i = 0; i < static_cast<int>(words.size()); ++i) {
            const auto& word = words[i];
            auto prefix = palindromePrefixes(word, std::string(word.rbegin(), word.rend()));
            int node = 0;
            for (int remaining = static_cast<int>(word.size()); remaining > 0; --remaining) {
                if (prefix[remaining]) {
                    trie[node].remainders = addMatch(remainders, i, trie[node].remainders);
                }
                char letter = word[remaining - 1];
                int child = findChild(trie, node, letter);
                if (!child) {
                    child = static_cast<int>(trie.size());
                    trie.push_back({0, trie[node].child, 0, 0, letter});
                    trie[node].child = child;
                }
                node = child;
            }
            trie[node].terminals = addMatch(terminals, i, trie[node].terminals);
            trie[node].remainders = addMatch(remainders, i, trie[node].remainders);
        }

        std::vector<std::vector<int>> result;
        for (int i = 0; i < static_cast<int>(words.size()); ++i) {
            const auto& word = words[i];
            auto suffix = palindromePrefixes(std::string(word.rbegin(), word.rend()), word);
            int node = 0;
            for (std::size_t offset = 0; offset < word.size(); ++offset) {
                if (suffix[word.size() - offset]) emit(terminals, trie[node].terminals, i, result);
                node = findChild(trie, node, word[offset]);
                if (!node) break;
            }
            if (node || word.empty()) emit(remainders, trie[node].remainders, i, result);
        }
        return result;
    }
};
