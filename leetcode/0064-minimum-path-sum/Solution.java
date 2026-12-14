import java.util.Arrays;

class Solution {
    public int minPathSum(int[][] grid) {
        int rows = grid.length, cols = grid[0].length;
        boolean transpose = cols > rows;
        int lines = Math.max(rows, cols);
        int width = Math.min(rows, cols);
        int[] cost = new int[width + 1];
        Arrays.fill(cost, Integer.MAX_VALUE);
        cost[1] = 0;

        for (int i = 0; i < lines; i++) {
            for (int j = 0; j < width; j++) {
                int value = transpose ? grid[j][i] : grid[i][j];
                cost[j + 1] = Math.min(cost[j], cost[j + 1]) + value;
            }
        }
        return cost[width];
    }
}
