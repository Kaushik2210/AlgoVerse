import java.util.Comparator;
import java.util.PriorityQueue;

class Solution {
    public int trapRainWater(int[][] heightMap) {
        int rows = heightMap.length, cols = heightMap[0].length;
        if (rows < 3 || cols < 3) return 0;
        boolean[][] visited = new boolean[rows][cols];
        PriorityQueue<int[]> boundary = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (r == 0 || r == rows - 1 || c == 0 || c == cols - 1) {
                    boundary.add(new int[]{heightMap[r][c], r, c});
                    visited[r][c] = true;
                }
            }
        }
        int water = 0;
        int[] directions = {-1, 0, 1, 0, -1};
        while (!boundary.isEmpty()) {
            int[] cell = boundary.remove();
            for (int i = 0; i < 4; i++) {
                int r = cell[1] + directions[i], c = cell[2] + directions[i + 1];
                if (r < 0 || r >= rows || c < 0 || c >= cols || visited[r][c]) continue;
                visited[r][c] = true;
                int height = heightMap[r][c];
                water += Math.max(0, cell[0] - height);
                boundary.add(new int[]{Math.max(cell[0], height), r, c});
            }
        }
        return water;
    }
}
