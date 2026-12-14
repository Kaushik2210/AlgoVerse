import java.util.Arrays;

class Solution {
    public int countArrangement(int n) {
        int[] allowed = new int[n + 1];
        for (int position = 1; position <= n; position++) {
            for (int value = 1; value <= n; value++) {
                if (position % value == 0 || value % position == 0) {
                    allowed[position] |= 1 << (value - 1);
                }
            }
        }
        int[] memo = new int[1 << n];
        Arrays.fill(memo, -1);
        memo[memo.length - 1] = 1;
        return count(0, 1, allowed, memo);
    }

    private int count(int used, int position, int[] allowed, int[] memo) {
        if (memo[used] >= 0) return memo[used];

        int total = 0;
        for (int choices = allowed[position] & ~used; choices != 0; choices &= choices - 1) {
            int next = choices & -choices;
            total += count(used | next, position + 1, allowed, memo);
        }
        return memo[used] = total;
    }
}
