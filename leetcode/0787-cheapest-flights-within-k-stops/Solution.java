import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

class Solution {
    public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
        List<List<int[]>> outgoing = new ArrayList<>(n);
        for (int city = 0; city < n; city++) outgoing.add(new ArrayList<>());
        for (int[] flight : flights) outgoing.get(flight[0]).add(flight);

        int[] best = new int[n];
        int[] pending = new int[n];
        Arrays.fill(best, Integer.MAX_VALUE);
        Arrays.fill(pending, Integer.MAX_VALUE);
        best[src] = 0;

        List<Integer> active = new ArrayList<>();
        List<Integer> next = new ArrayList<>();
        active.add(src);
        for (int round = 0; round <= k && !active.isEmpty(); round++) {
            for (int city : active) {
                for (int[] flight : outgoing.get(city)) {
                    int to = flight[1];
                    int candidate = best[city] + flight[2];
                    if (candidate < best[to] && candidate < pending[to]) {
                        if (pending[to] == Integer.MAX_VALUE) next.add(to);
                        pending[to] = candidate;
                    }
                }
            }
            for (int city : next) {
                best[city] = pending[city];
                pending[city] = Integer.MAX_VALUE;
            }
            active.clear();
            List<Integer> previous = active;
            active = next;
            next = previous;
        }
        return best[dst] == Integer.MAX_VALUE ? -1 : best[dst];
    }
}
