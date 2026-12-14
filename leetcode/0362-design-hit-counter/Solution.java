import java.util.ArrayDeque;
import java.util.Deque;

class HitCounter {
    private static final int WINDOW = 300;
    private final Deque<int[]> hits = new ArrayDeque<>();
    private int total;

    public void hit(int timestamp) {
        expire(timestamp);
        int[] recent = hits.peekLast();
        if (recent != null && recent[0] == timestamp) {
            recent[1]++;
        } else {
            hits.addLast(new int[]{timestamp, 1});
        }
        total++;
    }

    public int getHits(int timestamp) {
        expire(timestamp);
        return total;
    }

    private void expire(int timestamp) {
        long cutoff = (long) timestamp - WINDOW;
        while (!hits.isEmpty() && hits.peekFirst()[0] <= cutoff) {
            total -= hits.removeFirst()[1];
        }
    }
}
