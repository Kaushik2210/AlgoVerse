import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.TreeMap;

class Solution {
    public List<List<Integer>> getSkyline(int[][] buildings) {
        List<int[]> events = new ArrayList<>();
        for (int[] building : buildings) {
            events.add(new int[]{building[0], building[2], 1});
            events.add(new int[]{building[1], building[2], -1});
        }
        events.sort(Comparator.comparingInt(event -> event[0]));
        TreeMap<Integer, Integer> active = new TreeMap<>();
        active.put(0, 1);
        List<List<Integer>> skyline = new ArrayList<>();
        int lastHeight = 0;
        for (int i = 0; i < events.size();) {
            int x = events.get(i)[0];
            while (i < events.size() && events.get(i)[0] == x) {
                int[] event = events.get(i++);
                int count = active.getOrDefault(event[1], 0) + event[2];
                if (count == 0) active.remove(event[1]);
                else active.put(event[1], count);
            }
            int height = active.lastKey();
            if (height != lastHeight) {
                skyline.add(List.of(x, height));
                lastHeight = height;
            }
        }
        return skyline;
    }
}
