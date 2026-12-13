import java.util.TreeMap;

class MyCalendar {
    private final TreeMap<Integer, Integer> events = new TreeMap<>();

    public boolean book(int start, int end) {
        var previous = events.floorEntry(start);
        if (previous != null && previous.getValue() > start) return false;
        var next = events.ceilingEntry(start);
        if (next != null && next.getKey() < end) return false;
        events.put(start, end);
        return true;
    }
}
