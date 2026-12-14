class Solution {
    public int[][] updateMatrix(int[][] mat) {
        int rows = mat.length, cols = mat[0].length;
        int[][] distance = new int[rows][cols];
        int far = rows + cols;
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (mat[row][col] == 0) continue;
                int best = far;
                if (row > 0) best = Math.min(best, distance[row - 1][col] + 1);
                if (col > 0) best = Math.min(best, distance[row][col - 1] + 1);
                distance[row][col] = best;
            }
        }

        for (int row = rows - 1; row >= 0; row--) {
            for (int col = cols - 1; col >= 0; col--) {
                int best = distance[row][col];
                if (row + 1 < rows) best = Math.min(best, distance[row + 1][col] + 1);
                if (col + 1 < cols) best = Math.min(best, distance[row][col + 1] + 1);
                distance[row][col] = best;
            }
        }
        return distance;
    }
}
