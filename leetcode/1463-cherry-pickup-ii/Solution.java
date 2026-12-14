class Solution {
    public int cherryPickup(int[][] grid) {
        int cols = grid[0].length;
        int[][] below = new int[cols][cols];
        int[][] current = new int[cols][cols];

        for (int row = grid.length - 1; row >= 0; row--) {
            for (int a = 0; a < cols; a++) {
                for (int b = a; b < cols; b++) {
                    int best = 0;
                    for (int nextA = Math.max(0, a - 1); nextA <= Math.min(cols - 1, a + 1); nextA++) {
                        for (int nextB = Math.max(0, b - 1); nextB <= Math.min(cols - 1, b + 1); nextB++) {
                            best = Math.max(best, below[nextA][nextB]);
                        }
                    }
                    int cherries = grid[row][a] + (a == b ? 0 : grid[row][b]);
                    current[a][b] = current[b][a] = cherries + best;
                }
            }
            int[][] previous = below;
            below = current;
            current = previous;
        }
        return below[0][cols - 1];
    }
}
