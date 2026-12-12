import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

class Solution {
    public int findRotateSteps(String ring, String key) {
        int n = ring.length();
        List<List<Integer>> positions = new ArrayList<>();
        for (int i = 0; i < 26; i++) positions.add(new ArrayList<>());
        for (int i = 0; i < n; i++) positions.get(ring.charAt(i) - 'a').add(i);
        int[] cost = new int[n];
        List<Integer> previous = List.of(0);
        for (int i = 0; i < key.length(); i++) {
            List<Integer> current = positions.get(key.charAt(i) - 'a');
            int[] next = new int[n];
            Arrays.fill(next, Integer.MAX_VALUE);
            for (int target : current) {
                for (int source : previous) {
                    int distance = Math.abs(target - source);
                    next[target] = Math.min(next[target], cost[source] + 1 + Math.min(distance, n - distance));
                }
            }
            cost = next;
            previous = current;
        }
        int best = Integer.MAX_VALUE;
        for (int pos : previous) best = Math.min(best, cost[pos]);
        return best;
    }
}
