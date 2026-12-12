class Solution {
    public int minCostII(int[][] costs) {
        int minimum = 0, second = 0, previousColor = -1;
        for (int[] row : costs) {
            int nextMinimum = Integer.MAX_VALUE, nextSecond = Integer.MAX_VALUE, nextColor = -1;
            for (int color = 0; color < row.length; color++) {
                int cost = row[color] + (color == previousColor ? second : minimum);
                if (cost < nextMinimum) {
                    nextSecond = nextMinimum;
                    nextMinimum = cost;
                    nextColor = color;
                } else if (cost < nextSecond) {
                    nextSecond = cost;
                }
            }
            minimum = nextMinimum;
            second = nextSecond;
            previousColor = nextColor;
        }
        return minimum;
    }
}
