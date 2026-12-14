import java.util.Arrays;

class Solution {
    public int calculateMinimumHP(int[][] dungeon) {
        int rows = dungeon.length, cols = dungeon[0].length;
        boolean transpose = cols > rows;
        int lines = Math.max(rows, cols), width = Math.min(rows, cols);
        int[] need = new int[width + 1];
        Arrays.fill(need, Integer.MAX_VALUE);
        need[width - 1] = 1;

        for (int i = lines - 1; i >= 0; i--) {
            for (int j = width - 1; j >= 0; j--) {
                int cell = transpose ? dungeon[j][i] : dungeon[i][j];
                need[j] = Math.max(1, Math.min(need[j], need[j + 1]) - cell);
            }
        }
        return need[0];
    }
}
