import java.util.Comparator;
import java.util.PriorityQueue;

class Solution {
    public int swimInWater(int[][] grid) {
        int n = grid.length;
        boolean[][] visited = new boolean[n][n];
        int[] directions = {-1, 0, 1, 0, -1};
        PriorityQueue<int[]> frontier = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        frontier.add(new int[]{grid[0][0], 0, 0});
        visited[0][0] = true;
        int time = 0;
        while (!frontier.isEmpty()) {
            int[] cell = frontier.remove();
            time = Math.max(time, cell[0]);
            if (cell[1] == n - 1 && cell[2] == n - 1) return time;
            for (int i = 0; i < 4; i++) {
                int r = cell[1] + directions[i], c = cell[2] + directions[i + 1];
                if (r < 0 || r >= n || c < 0 || c >= n || visited[r][c]) continue;
                visited[r][c] = true;
                frontier.add(new int[]{grid[r][c], r, c});
            }
        }
        return time;
    }
}
