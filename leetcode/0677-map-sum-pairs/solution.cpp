#include <memory>
#include <string>
#include <unordered_map>
using namespace std;

class MapSum {
public:
    struct TrieNode {
        unordered_map<char, unique_ptr<TrieNode>> children;
        int sum = 0;
    };

    unique_ptr<TrieNode> root;
    unordered_map<string, int> keyValues;

    MapSum() {
        root = make_unique<TrieNode>();
    }

    void insert(string key, int val) {
        int delta = val - (keyValues.count(key) ? keyValues[key] : 0);
        keyValues[key] = val;

        TrieNode* node = root.get();
        node->sum += delta;
        for (char ch : key) {
            if (!node->children.count(ch)) {
                node->children[ch] = make_unique<TrieNode>();
            }
            node = node->children[ch].get();
            node->sum += delta;
        }
    }

    int sum(string prefix) {
        TrieNode* node = root.get();
        for (char ch : prefix) {
            if (!node->children.count(ch)) {
                return 0;
            }
            node = node->children[ch].get();
        }
        return node->sum;
    }
};
