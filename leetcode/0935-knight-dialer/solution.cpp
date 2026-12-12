#include <array>
#include <vector>

class Solution {
public:
    int knightDialer(int n) {
        constexpr int mod = 1'000'000'007;
        const std::vector<int> incoming[] = {
            {4, 6}, {6, 8}, {7, 9}, {4, 8}, {0, 3, 9},
            {}, {0, 1, 7}, {2, 6}, {1, 3}, {2, 4}
        };
        std::array<int, 10> previous;
        previous.fill(1);
        for (int length = 1; length < n; ++length) {
            std::array<int, 10> next{};
            for (int digit = 0; digit < 10; ++digit) {
                for (int neighbor : incoming[digit]) {
                    next[digit] = (next[digit] + previous[neighbor]) % mod;
                }
            }
            previous = next;
        }
        int total = 0;
        for (int count : previous) total = (total + count) % mod;
        return total;
    }
};
