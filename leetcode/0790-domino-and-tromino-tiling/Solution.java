class Solution {
    public int numTilings(int n) {
        if (n <= 1) return 1;
        int older = 1, previous = 1, current = 2;
        final int mod = 1_000_000_007;
        for (int width = 3; width <= n; width++) {
            int next = (int) ((2L * current + older) % mod);
            older = previous;
            previous = current;
            current = next;
        }
        return current;
    }
}
