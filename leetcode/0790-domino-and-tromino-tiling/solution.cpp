class Solution {
public:
    int numTilings(int n) {
        if (n <= 1) return 1;
        int older = 1, previous = 1, current = 2;
        constexpr int mod = 1'000'000'007;
        for (int width = 3; width <= n; width++) {
            int next = static_cast<int>((2LL * current + older) % mod);
            older = previous;
            previous = current;
            current = next;
        }
        return current;
    }
};
