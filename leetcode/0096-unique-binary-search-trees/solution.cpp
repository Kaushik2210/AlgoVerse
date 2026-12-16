class Solution {
public:
    int numTrees(int n) {
        long long catalan = 1;
        for (int i = 1; i <= n; i++) {
            catalan = catalan * (4LL * i - 2) / (i + 1);
        }
        return (int) catalan;
    }
};
