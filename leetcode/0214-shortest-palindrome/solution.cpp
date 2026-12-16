#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    string shortestPalindrome(const string& s) {
        int n = s.size();
        if (n == 0) return s;

        vector<int> prefix(n);
        for (int i = 1; i < n; i++) {
            int matched = prefix[i - 1];
            while (matched > 0 && s[i] != s[matched]) {
                matched = prefix[matched - 1];
            }
            if (s[i] == s[matched]) matched++;
            prefix[i] = matched;
        }

        int matched = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (matched > 0 && s[i] != s[matched]) {
                matched = prefix[matched - 1];
            }
            if (s[i] == s[matched]) matched++;
        }

        string result;
        result.reserve(n + (n - matched));
        for (int i = n - 1; i >= matched; i--) {
            result.push_back(s[i]);
        }
        result += s;
        return result;
    }
};
