import java.util.Comparator;
import java.util.TreeSet;

class ExamRoom {
    private record Gap(int left, int right, int seat, int distance) {}
    private final int n;
    private final TreeSet<Integer> occupied = new TreeSet<>();
    private final TreeSet<Gap> gaps = new TreeSet<>(
            Comparator.comparingInt(Gap::distance).reversed()
                    .thenComparingInt(Gap::seat)
                    .thenComparingInt(Gap::left)
                    .thenComparingInt(Gap::right));

    public ExamRoom(int n) {
        this.n = n;
        addGap(-1, n);
    }

    public int seat() {
        Gap best = gaps.pollFirst();
        int seat = best.seat();
        occupied.add(seat);
        addGap(best.left(), seat);
        addGap(seat, best.right());
        return seat;
    }

    public void leave(int p) {
        Integer lower = occupied.lower(p), higher = occupied.higher(p);
        int left = lower == null ? -1 : lower;
        int right = higher == null ? n : higher;
        removeGap(left, p);
        removeGap(p, right);
        occupied.remove(p);
        addGap(left, right);
    }

    private Gap gap(int left, int right) {
        if (left == -1) return new Gap(left, right, 0, right);
        if (right == n) return new Gap(left, right, n - 1, n - 1 - left);
        int distance = (right - left) / 2;
        return new Gap(left, right, left + distance, distance);
    }

    private void addGap(int left, int right) {
        if (right - left > 1) gaps.add(gap(left, right));
    }

    private void removeGap(int left, int right) {
        if (right - left > 1) gaps.remove(gap(left, right));
    }
}
