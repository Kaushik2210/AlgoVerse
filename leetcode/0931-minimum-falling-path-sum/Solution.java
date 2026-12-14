class Solution {
    public int minFallingPathSum(int[][] matrix) {
        int n = matrix.length;
        int[] cost = new int[n];
        for (int[] row : matrix) {
            int upperLeft = 0;
            for (int col = 0; col < n; col++) {
                int above = cost[col];
                int best = above;
                if (col > 0) best = Math.min(best, upperLeft);
                if (col + 1 < n) best = Math.min(best, cost[col + 1]);
                cost[col] = row[col] + best;
                upperLeft = above;
            }
        }
        int answer = Integer.MAX_VALUE;
        for (int value : cost) answer = Math.min(answer, value);
        return answer;
    }
}
