class Solution {
    public int findPaths(int m, int n, int maxMove, int startRow, int startColumn) {
        final int mod = 1_000_000_007;
        int[][] current = new int[m][n];
        current[startRow][startColumn] = 1;
        int exits = 0;
        int[] directions = {-1, 0, 1, 0, -1};
        int[][] next = new int[m][n];
        for (int move = 0; move < maxMove; move++) {
            for (int[] values : next) java.util.Arrays.fill(values, 0);
            boolean alive = false;
            for (int row = 0; row < m; row++) {
                for (int col = 0; col < n; col++) {
                    int ways = current[row][col];
                    if (ways == 0) continue;
                    for (int d = 0; d < 4; d++) {
                        int r = row + directions[d], c = col + directions[d + 1];
                        if (r < 0 || r >= m || c < 0 || c >= n) {
                            exits = (exits + ways) % mod;
                        } else {
                            next[r][c] = (next[r][c] + ways) % mod;
                            alive = true;
                        }
                    }
                }
            }
            if (!alive) break;
            int[][] previous = current;
            current = next;
            next = previous;
        }
        return exits;
    }
}
