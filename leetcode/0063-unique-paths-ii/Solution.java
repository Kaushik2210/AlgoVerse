class Solution {
    public int uniquePathsWithObstacles(int[][] obstacleGrid) {
        int cols = obstacleGrid[0].length;
        long[] paths = new long[cols];
        paths[0] = 1;
        for (int[] row : obstacleGrid) {
            for (int col = 0; col < cols; col++) {
                if (row[col] == 1) {
                    paths[col] = 0;
                } else if (col > 0) {
                    paths[col] = Math.min(Integer.MAX_VALUE, paths[col] + paths[col - 1]);
                }
            }
        }
        return (int) paths[cols - 1];
    }
}
