class Solution {
    public int knightDialer(int n) {
        final int mod = 1_000_000_007;
        int[][] incoming = {{4, 6}, {6, 8}, {7, 9}, {4, 8}, {0, 3, 9},
                            {}, {0, 1, 7}, {2, 6}, {1, 3}, {2, 4}};
        int[] previous = new int[10];
        java.util.Arrays.fill(previous, 1);
        for (int length = 1; length < n; length++) {
            int[] next = new int[10];
            for (int digit = 0; digit < 10; digit++) {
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
}
