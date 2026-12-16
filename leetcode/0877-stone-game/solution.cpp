#include <vector>

class Solution {
public:
    bool stoneGame(std::vector<int>&) {
        // Alice can take every pile on one parity. An odd total makes
        // one parity strictly better, so she can always win.
        return true;
    }
};
