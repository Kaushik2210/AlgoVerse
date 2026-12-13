import java.util.HashMap;
import java.util.Map;

class Solution {
    private static final int[] ROW_OFFSET = {1, -1, 0, 0};
    private static final int[] COL_OFFSET = {0, 0, 1, -1};

    public int uniquePathsIII(int[][] grid) {
        int rows = grid.length, cols = grid[0].length;
        int[][] ids = new int[rows][cols];
        int cells = 0, start = 0, finish = 0;
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                int value = grid[row][col];
                if (value == -1) {
                    ids[row][col] = -1;
                    continue;
                }
                if (value == 1) start = cells;
                if (value == 2) finish = cells;
                ids[row][col] = cells++;
            }
        }

        int[] neighbors = new int[cells];
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                int cell = ids[row][col];
                if (cell < 0) continue;
                for (int d = 0; d < ROW_OFFSET.length; d++) {
                    int nr = row + ROW_OFFSET[d], nc = col + COL_OFFSET[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && ids[nr][nc] >= 0) {
                        neighbors[cell] |= 1 << ids[nr][nc];
                    }
                }
            }
        }
        int remaining = ((1 << cells) - 1) ^ (1 << start);
        return count(start, finish, remaining, neighbors, new HashMap<>());
    }

    private int count(int cell, int finish, int remaining, int[] neighbors, Map<Integer, Integer> memo) {
        if (cell == finish) return remaining == 0 ? 1 : 0;
        // Five low bits hold the cell number (up to 19).
        int key = (remaining << 5) | cell;
        Integer cached = memo.get(key);
        if (cached != null) return cached;

        int paths = 0;
        for (int choices = neighbors[cell] & remaining; choices != 0; choices &= choices - 1) {
            int next = Integer.numberOfTrailingZeros(choices);
            paths += count(next, finish, remaining ^ (1 << next), neighbors, memo);
        }
        memo.put(key, paths);
        return paths;
    }
}
