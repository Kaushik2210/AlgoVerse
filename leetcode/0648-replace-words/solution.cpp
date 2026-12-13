#include <memory>
#include <vector>
#include <string>
#include <sstream>
#include <unordered_map>
using namespace std;

class Solution {
public:
    struct TrieNode {
        unordered_map<char, unique_ptr<TrieNode>> children;
        bool isEnd = false;
    };

    string replaceWords(vector<string>& dictionary, string sentence) {
        auto root = make_unique<TrieNode>();
        for (const string& word : dictionary) {
            TrieNode* node = root.get();
            for (char ch : word) {
                if (!node->children.count(ch)) {
                    node->children[ch] = make_unique<TrieNode>();
                }
                node = node->children[ch].get();
            }
            node->isEnd = true;
        }

        stringstream ss(sentence);
        string word;
        string result;
        while (ss >> word) {
            if (!result.empty()) {
                result += " ";
            }
            result += findRoot(root.get(), word);
        }
        return result;
    }

private:
    string findRoot(TrieNode* node, const string& word) {
        for (size_t i = 0; i < word.size(); i++) {
            char ch = word[i];
            if (!node->children.count(ch)) {
                return word;
            }
            node = node->children[ch].get();
            if (node->isEnd) {
                return word.substr(0, i + 1);
            }
        }
        return word;
    }
};
