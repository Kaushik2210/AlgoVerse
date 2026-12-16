#include <string>
#include <initializer_list>
using namespace std;

class Solution {
public:
    int superpalindromesInRange(string left, string right) {
        long long lo = stoll(left);
        long long hi = stoll(right);
        int count = 0;
        for (bool oddLength : {true, false}) {
            for (int seed = 1; ; ++seed) {
                long long root = mirror(seed, oddLength);
                if (root > hi / root) break;

                long long square = root * root;
                if (square >= lo && isPalindrome(square)) ++count;
            }
        }

        return count;
    }

private:
    long long mirror(int seed, bool oddLength) {
        long long root = seed;
        int tail = oddLength ? seed / 10 : seed;
        while (tail > 0) {
            root = root * 10 + tail % 10;
            tail /= 10;
        }
        return root;
    }

    bool isPalindrome(long long n) {
        string s = to_string(n);
        int i = 0, j = (int)s.size() - 1;
        while (i < j) {
            if (s[i] != s[j]) return false;
            i++;
            j--;
        }
        return true;
    }
};
