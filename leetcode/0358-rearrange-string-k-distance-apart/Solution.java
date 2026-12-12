import java.util.ArrayDeque;
import java.util.Comparator;
import java.util.PriorityQueue;

class Solution {
    private record Letter(char value, int remaining, int readyAt) {}

    public String rearrangeString(String s, int k) {
        if (k <= 1) return s;
        int[] counts = new int[26];
        for (char ch : s.toCharArray()) counts[ch - 'a']++;
        PriorityQueue<Letter> available =
                new PriorityQueue<>(Comparator.comparingInt(Letter::remaining).reversed());
        for (int i = 0; i < counts.length; i++) {
            if (counts[i] > 0) available.add(new Letter((char) ('a' + i), counts[i], 0));
        }
        ArrayDeque<Letter> cooling = new ArrayDeque<>();
        StringBuilder result = new StringBuilder(s.length());
        for (int i = 0; i < s.length(); i++) {
            while (!cooling.isEmpty() && cooling.peek().readyAt() <= i) {
                available.add(cooling.remove());
            }
            if (available.isEmpty()) return "";
            Letter next = available.remove();
            result.append(next.value());
            if (next.remaining() > 1) {
                cooling.add(new Letter(next.value(), next.remaining() - 1, i + k));
            }
        }
        return result.toString();
    }
}
