import java.util.*;

class Solution {
    public List<List<Integer>> criticalConnections(int n, List<List<Integer>> connections) {
        List<List<int[]>> graph = new ArrayList<>(n);
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        int edgeId = 0;
        for (List<Integer> edge : connections) {
            int u = edge.get(0), v = edge.get(1);
            graph.get(u).add(new int[]{v, edgeId});
            graph.get(v).add(new int[]{u, edgeId});
            edgeId++;
        }

        int[] disc = new int[n];
        int[] low = new int[n];
        Arrays.fill(disc, -1);
        Arrays.fill(low, -1);
        List<List<Integer>> bridges = new ArrayList<>();
        int[] timer = {0};

        for (int start = 0; start < n; start++) {
            if (disc[start] != -1) continue;
            dfs(start, -1, graph, disc, low, timer, bridges);
        }

        return bridges;
    }

    // Iterative Tarjan bridge-finding to stay safe with graphs up to 10^5
    // nodes, where a recursive DFS could blow the call stack.
    private void dfs(int start, int parent, List<List<int[]>> graph, int[] disc, int[] low,
                      int[] timer, List<List<Integer>> bridges) {
        Deque<int[]> stack = new ArrayDeque<>(); // {node, parentEdgeId, nextChildIdx}
        disc[start] = low[start] = timer[0]++;
        stack.push(new int[]{start, -1, 0});

        while (!stack.isEmpty()) {
            int[] frame = stack.peek();
            int u = frame[0], parentEdge = frame[1], idx = frame[2];

            if (idx < graph.get(u).size()) {
                frame[2]++;
                int[] edge = graph.get(u).get(idx);
                int v = edge[0], edgeId = edge[1];
                if (edgeId == parentEdge) continue;

                if (disc[v] == -1) {
                    disc[v] = low[v] = timer[0]++;
                    stack.push(new int[]{v, edgeId, 0});
                } else {
                    low[u] = Math.min(low[u], disc[v]);
                }
            } else {
                stack.pop();
                if (!stack.isEmpty()) {
                    int parentU = stack.peek()[0];
                    low[parentU] = Math.min(low[parentU], low[u]);
                    if (low[u] > disc[parentU]) {
                        bridges.add(Arrays.asList(parentU, u));
                    }
                }
            }
        }
    }
}
