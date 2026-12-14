class Solution {
    public int maxCoins(int[] nums) {
        int positives = 0;
        for (int value : nums) if (value > 0) positives++;

        int size = positives + 2;
        int[] balloons = new int[size];
        balloons[0] = balloons[size - 1] = 1;
        int index = 1;
        for (int value : nums) if (value > 0) balloons[index++] = value;

        int[][] best = new int[size][size];
        for (int width = 2; width < size; width++) {
            for (int left = 0; left + width < size; left++) {
                int right = left + width;
                for (int last = left + 1; last < right; last++) {
                    int coins = best[left][last] + best[last][right]
                            + balloons[left] * balloons[last] * balloons[right];
                    best[left][right] = Math.max(best[left][right], coins);
                }
            }
        }
        return best[0][size - 1];
    }
}
