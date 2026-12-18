#include <string>
using namespace std;

class Solution {
public:
    bool isValidSerialization(const string& preorder) {
        int slots = 1;
        size_t i = 0;
        while (i < preorder.size()) {
            if (slots == 0) return false;
            --slots;
            if (preorder[i] == '#') {
                ++i;
            } else {
                if (preorder[i] == '-') ++i;
                size_t start = i;
                while (i < preorder.size() && preorder[i] >= '0'
                        && preorder[i] <= '9') ++i;
                if (start == i) return false;
                slots += 2;
            }
            if (i < preorder.size()) {
                if (preorder[i++] != ',' || i == preorder.size()) return false;
            }
        }
        return slots == 0;
    }
};
