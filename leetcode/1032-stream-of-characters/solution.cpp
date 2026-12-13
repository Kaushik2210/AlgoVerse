#include <algorithm>
#include <memory>
#include <vector>
#include <string>
#include <deque>
#include <unordered_map>
using namespace std;

class StreamChecker {
    struct TrieNode {
        unordered_map<char, unique_ptr<TrieNode>> children;
        bool isWord = false;
    };

    unique_ptr<TrieNode> root;
    deque<char> stream;
    int maxLen = 0;

public:
    StreamChecker(vector<string>& words) {
        root = make_unique<TrieNode>();
        for (const string& w : words) {
            maxLen = max(maxLen, (int)w.size());
            TrieNode* node = root.get();
            for (int i = (int)w.size() - 1; i >= 0; i--) {
                char ch = w[i];
                if (node->children.find(ch) == node->children.end()) {
                    node->children[ch] = make_unique<TrieNode>();
                }
                node = node->children[ch].get();
            }
            node->isWord = true;
        }
    }

    bool query(char letter) {
        stream.push_back(letter);
        while ((int)stream.size() > maxLen) stream.pop_front();

        TrieNode* node = root.get();
        for (auto it = stream.rbegin(); it != stream.rend(); ++it) {
            auto found = node->children.find(*it);
            if (found == node->children.end()) return false;
            node = found->second.get();
            if (node->isWord) return true;
        }
        return false;
    }
};
