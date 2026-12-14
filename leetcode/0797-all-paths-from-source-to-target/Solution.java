import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<List<Integer>> allPathsSourceTarget(int[][] graph) {
        List<List<Integer>> result = new ArrayList<>();
        int target = graph.length - 1;
        Boolean[] reaches = new Boolean[graph.length];
        reaches[target] = true;
        if (canReach(0, graph, reaches)) {
            List<Integer> path = new ArrayList<>();
            path.add(0);
            collect(0, target, graph, reaches, path, result);
        }
        return result;
    }

    private boolean canReach(int node, int[][] graph, Boolean[] reaches) {
        if (reaches[node] != null) return reaches[node];
        for (int next : graph[node]) {
            if (canReach(next, graph, reaches)) {
                reaches[node] = true;
                return true;
            }
        }
        reaches[node] = false;
        return false;
    }

    private void collect(int node, int target, int[][] graph, Boolean[] reaches,
                         List<Integer> path, List<List<Integer>> result) {
        if (node == target) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int next : graph[node]) {
            if (!canReach(next, graph, reaches)) continue;
            path.add(next);
            collect(next, target, graph, reaches, path, result);
            path.remove(path.size() - 1);
        }
    }
}
