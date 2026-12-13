import java.util.TreeMap;

class RangeModule {
    private final TreeMap<Integer, Integer> intervals = new TreeMap<>();

    public void addRange(int left, int right) {
        var previous = intervals.floorEntry(left);
        if (previous != null && previous.getValue() >= left) {
            left = previous.getKey();
            right = Math.max(right, previous.getValue());
            intervals.remove(left);
        }
        var next = intervals.ceilingEntry(left);
        while (next != null && next.getKey() <= right) {
            right = Math.max(right, next.getValue());
            intervals.remove(next.getKey());
            next = intervals.ceilingEntry(left);
        }
        intervals.put(left, right);
    }

    public boolean queryRange(int left, int right) {
        var range = intervals.floorEntry(left);
        return range != null && range.getValue() >= right;
    }

    public void removeRange(int left, int right) {
        var range = intervals.floorEntry(left);
        if (range == null || range.getValue() <= left) range = intervals.ceilingEntry(left);
        while (range != null && range.getKey() < right) {
            int start = range.getKey(), end = range.getValue();
            intervals.remove(start);
            if (start < left) intervals.put(start, left);
            if (end > right) {
                intervals.put(right, end);
                break;
            }
            range = intervals.ceilingEntry(left);
        }
    }
}
