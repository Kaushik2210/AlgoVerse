#include <vector>
using namespace std;

class Solution {
public:
    vector<int> singleNumber(vector<int>& nums) {
        int xorAll = 0;
        for (int n : nums) {
            xorAll ^= n;
        }

        unsigned int bits = static_cast<unsigned int>(xorAll);
        unsigned int diffBit = bits & (0u - bits);

        int a = 0;
        for (int n : nums) {
            if (static_cast<unsigned int>(n) & diffBit) {
                a ^= n;
            }
        }

        int b = xorAll ^ a;
        return {a, b};
    }
};
