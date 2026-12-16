#include <string>
#include <stack>
#include <utility>
using namespace std;

class Solution {
public:
    string decodeString(string s) {
        stack<pair<string, int>> st;  // (previous_string, repeat_count)
        string current;
        int currentNum = 0;

        for (char ch : s) {
            if (ch >= '0' && ch <= '9') {
                currentNum = currentNum * 10 + (ch - '0');
            } else if (ch == '[') {
                st.emplace(std::move(current), currentNum);
                current.clear();
                currentNum = 0;
            } else if (ch == ']') {
                auto [prev, num] = std::move(st.top());
                st.pop();
                for (int i = 0; i < num; i++) {
                    prev += current;
                }
                current = std::move(prev);
            } else {
                current += ch;
            }
        }

        return current;
    }
};
