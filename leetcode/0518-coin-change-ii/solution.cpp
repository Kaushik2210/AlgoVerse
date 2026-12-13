#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
public:
    int change(int amount, vector<int>& coins) {
        vector<int> dp(amount + 1, 0);
        dp[0] = 1;

        for (int coin : coins) {
            for (int a = coin; a <= amount; a++) {
                dp[a] = static_cast<int>(min<long long>(INT_MAX, static_cast<long long>(dp[a]) + dp[a - coin]));
            }
        }

        return dp[amount];
    }
};
