import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
    private int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    private boolean union(int[] parent, int[] size, int a, int b) {
        int ra = find(parent, a), rb = find(parent, b);
        if (ra == rb) return false;
        if (size[ra] < size[rb]) {
            int temp = ra;
            ra = rb;
            rb = temp;
        }
        parent[rb] = ra;
        size[ra] += size[rb];
        return true;
    }

    public List<Integer> numIslands2(int m, int n, int[][] positions) {
        Map<Long, Integer> land = new HashMap<>();
        int[] parent = new int[positions.length];
        int[] size = new int[positions.length];
        int islands = 0;
        List<Integer> result = new ArrayList<>(positions.length);
        int[] directions = {-1, 0, 1, 0, -1};

        for (int[] pos : positions) {
            int row = pos[0], col = pos[1];
            long key = (long) row * n + col;
            int id = land.size();
            if (land.putIfAbsent(key, id) != null) {
                result.add(islands);
                continue;
            }

            parent[id] = id;
            size[id] = 1;
            islands++;
            for (int d = 0; d < 4; d++) {
                int r = row + directions[d], c = col + directions[d + 1];
                if (r < 0 || r >= m || c < 0 || c >= n) continue;
                Integer neighbor = land.get((long) r * n + c);
                if (neighbor != null && union(parent, size, id, neighbor)) islands--;
            }
            result.add(islands);
        }
        return result;
    }
}
