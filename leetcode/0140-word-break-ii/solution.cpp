#include <set>
#include <string>
#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
    void collect(int start, const string& text, const vector<vector<int>>& stops,
                 string& sentence, vector<string>& result) {
        if (start == text.size()) {
            result.push_back(sentence);
            return;
        }

        size_t prefixLength = sentence.size();
        for (int end : stops[start]) {
            if (prefixLength > 0) sentence += ' ';
            sentence.append(text, start, end - start);
            collect(end, text, stops, sentence, result);
            sentence.resize(prefixLength);
        }
    }

public:
    vector<string> wordBreak(const string& s, vector<string>& wordDict) {
        unordered_set<string> words(wordDict.begin(), wordDict.end());
        set<int> lengths;
        for (const auto& word : words) {
            if (!word.empty()) lengths.insert(static_cast<int>(word.size()));
        }
        int n = static_cast<int>(s.size());
        vector<vector<int>> stops(n + 1);
        for (int start = n - 1; start >= 0; start--) {
            for (int length : lengths) {
                int end = start + length;
                if (end > n) break;
                if ((end == n || !stops[end].empty()) && words.count(s.substr(start, length))) {
                    stops[start].push_back(end);
                }
            }
        }

        vector<string> result;
        string sentence;
        collect(0, s, stops, sentence, result);
        return result;
    }
};
