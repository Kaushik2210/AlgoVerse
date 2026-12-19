#include <vector>
using namespace std;

class Solution {
public:
    vector<int> plusOne(vector<int>& digits) {
        vector<int> result = digits;
        for (int i = static_cast<int>(result.size()) - 1; i >= 0; --i) {
            if (result[i] < 9) {
                ++result[i];
                return result;
            }
            result[i] = 0;
        }
        result.insert(result.begin(), 1);
        return result;
    }
};
