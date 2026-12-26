#include <string>
using namespace std;

class Solution {
public:
    bool isNumber(const string& s) {
        bool digit = false, dot = false, exponent = false;
        for (size_t i = 0; i < s.size(); ++i) {
            char ch = s[i];
            if (ch >= '0' && ch <= '9') {
                digit = true;
            } else if (ch == '+' || ch == '-') {
                if (i != 0 && s[i - 1] != 'e' && s[i - 1] != 'E') return false;
            } else if (ch == '.') {
                if (dot || exponent) return false;
                dot = true;
            } else if (ch == 'e' || ch == 'E') {
                if (exponent || !digit) return false;
                exponent = true;
                digit = false;
            } else {
                return false;
            }
        }
        return digit;
    }
};
