#include <memory>
#include <string>
#include <unordered_map>
using namespace std;

struct TrieNode {
    unordered_map<char, unique_ptr<TrieNode>> children;
    bool isEnd = false;
};

class WordDictionary {
public:
    WordDictionary() {
        root = make_unique<TrieNode>();
    }

    void addWord(string word) {
        TrieNode* node = root.get();
        for (char c : word) {
            if (!node->children.count(c)) node->children[c] = make_unique<TrieNode>();
            node = node->children[c].get();
        }
        node->isEnd = true;
    }

    bool search(string word) {
        return dfs(root.get(), word, 0);
    }

private:
    unique_ptr<TrieNode> root;

    bool dfs(TrieNode* node, const string& word, int i) {
        if (i == (int)word.size()) return node->isEnd;

        char c = word[i];
        if (c == '.') {
            for (auto& [ch, child] : node->children) {
                if (dfs(child.get(), word, i + 1)) return true;
            }
            return false;
        }

        auto it = node->children.find(c);
        return it != node->children.end() && dfs(it->second.get(), word, i + 1);
    }
};

/**
 * Your WordDictionary object will be instantiated and called as such:
 * WordDictionary* obj = new WordDictionary();
 * obj->addWord(word);
 * bool param_2 = obj->search(word);
 */
