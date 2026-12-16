class Solution {
    public int maximalSquare(char[][] matrix) {
        if (matrix.length == 0) return 0;

        int cols = matrix[0].length;
        int[] dp = new int[cols + 1];
        int best = 0;
        for (char[] row : matrix) {
            int diagonal = 0;
            for (int col = 1; col <= cols; col++) {
                int above = dp[col];
                if (row[col - 1] == '1') {
                    dp[col] = 1 + Math.min(above, Math.min(dp[col - 1], diagonal));
                    best = Math.max(best, dp[col]);
                } else {
                    dp[col] = 0;
                }
                diagonal = above;
            }
        }
        return best * best;
    }
}
