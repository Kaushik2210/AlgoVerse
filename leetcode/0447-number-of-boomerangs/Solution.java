import java.util.HashMap;
import java.util.Map;

class Solution {
    public int numberOfBoomerangs(int[][] points) {
        int total = 0;

        for (int[] p0 : points) {
            Map<Long, Integer> distCount = new HashMap<>();
            for (int[] p1 : points) {
                long dx = (long) p1[0] - p0[0];
                long dy = (long) p1[1] - p0[1];
                long d = dx * dx + dy * dy;
                distCount.merge(d, 1, Integer::sum);
            }

            for (int count : distCount.values()) {
                total += count * (count - 1);
            }
        }

        return total;
    }
}
