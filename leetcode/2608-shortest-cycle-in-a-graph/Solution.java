import java.util.*;

class Solution {
    public int findShortestCycle(int n, int[][] edges) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        for (int[] e : edges) {
            graph.get(e[0]).add(e[1]);
            graph.get(e[1]).add(e[0]);
        }

        int[] degree = new int[n];
        Deque<Integer> queue = new ArrayDeque<>();
        for (int node = 0; node < n; node++) {
            degree[node] = graph.get(node).size();
            if (degree[node] <= 1) queue.add(node);
        }
        while (!queue.isEmpty()) {
            int leaf = queue.remove();
            degree[leaf] = 0;
            for (int neighbor : graph.get(leaf)) {
                if (degree[neighbor] > 1 && --degree[neighbor] == 1) {
                    queue.add(neighbor);
                }
            }
        }

        int best = n + 1;
        int[] dist = new int[n], parent = new int[n];
        for (int start = 0; start < n; start++) {
            if (degree[start] < 2) continue;
            Arrays.fill(dist, -1);
            dist[start] = 0;
            parent[start] = -1;
            queue.clear();
            queue.add(start);

            while (!queue.isEmpty()) {
                int node = queue.remove();
                int depth = dist[node];
                if (2 * depth >= best) break;
                for (int neighbor : graph.get(node)) {
                    if (degree[neighbor] < 2) continue;
                    if (dist[neighbor] == -1) {
                        dist[neighbor] = depth + 1;
                        parent[neighbor] = node;
                        queue.add(neighbor);
                    } else if (neighbor != parent[node]) {
                        best = Math.min(best, depth + dist[neighbor] + 1);
                        if (best == 3) return 3;
                    }
                }
            }
        }
        return best == n + 1 ? -1 : best;
    }
}
