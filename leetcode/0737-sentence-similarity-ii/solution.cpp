#include <vector>
#include <string>
#include <unordered_map>
using namespace std;

class Solution {
    string find(unordered_map<string, string>& parent, const string& word) {
        if (parent.find(word) == parent.end()) {
            parent[word] = word;
        }
        string w = word;
        while (parent[w] != w) {
            parent[w] = parent[parent[w]];
            w = parent[w];
        }
        return w;
    }

    void unite(unordered_map<string, string>& parent, const string& a, const string& b) {
        string ra = find(parent, a);
        string rb = find(parent, b);
        if (ra != rb) {
            parent[ra] = rb;
        }
    }

public:
    bool areSentencesSimilarTwo(vector<string>& sentence1, vector<string>& sentence2, vector<vector<string>>& similarPairs) {
        if (sentence1.size() != sentence2.size()) {
            return false;
        }

        unordered_map<string, string> parent;
        for (const auto& pair : similarPairs) {
            unite(parent, pair[0], pair[1]);
        }

        for (size_t i = 0; i < sentence1.size(); i++) {
            if (sentence1[i] == sentence2[i]) {
                continue;
            }
            if (find(parent, sentence1[i]) != find(parent, sentence2[i])) {
                return false;
            }
        }

        return true;
    }
};
