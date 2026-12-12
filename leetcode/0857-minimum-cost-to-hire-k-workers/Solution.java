import java.util.Arrays;
import java.util.Comparator;
import java.util.PriorityQueue;

class Solution {
    public double mincostToHireWorkers(int[] quality, int[] wage, int k) {
        Integer[] order = new Integer[quality.length];
        for (int i = 0; i < order.length; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Long.compare(
                (long) wage[a] * quality[b], (long) wage[b] * quality[a]));
        PriorityQueue<Integer> largest = new PriorityQueue<>(Comparator.reverseOrder());
        long totalQuality = 0;
        double best = Double.POSITIVE_INFINITY;
        for (int index : order) {
            largest.add(quality[index]);
            totalQuality += quality[index];
            if (largest.size() > k) totalQuality -= largest.remove();
            if (largest.size() == k) {
                double ratio = (double) wage[index] / quality[index];
                best = Math.min(best, ratio * totalQuality);
            }
        }
        return best;
    }
}
