class Solution {
    public int minFallingPathSum(int[][] grid) {
        int first = 0, second = 0, firstCol = -1;
        for (int[] row : grid) {
            int nextFirst = Integer.MAX_VALUE, nextSecond = Integer.MAX_VALUE, nextCol = -1;
            for (int col = 0; col < row.length; col++) {
                int cost = row[col] + (col == firstCol ? second : first);
                if (cost < nextFirst) {
                    nextSecond = nextFirst;
                    nextFirst = cost;
                    nextCol = col;
                } else if (cost < nextSecond) {
                    nextSecond = cost;
                }
            }
            first = nextFirst;
            second = nextSecond;
            firstCol = nextCol;
        }
        return first;
    }
}
