import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

class Solution {
    public List<String> wordBreak(String s, List<String> wordDict) {
        Set<String> words = new HashSet<>(wordDict);
        int[] lengths = words.stream().mapToInt(String::length).filter(n -> n > 0).distinct().sorted().toArray();
        int n = s.length();
        List<List<Integer>> stops = new ArrayList<>(n + 1);
        for (int i = 0; i <= n; i++) stops.add(new ArrayList<>());

        for (int start = n - 1; start >= 0; start--) {
            for (int length : lengths) {
                int end = start + length;
                if (end > n) break;
                if ((end == n || !stops.get(end).isEmpty()) && words.contains(s.substring(start, end))) {
                    stops.get(start).add(end);
                }
            }
        }

        List<String> result = new ArrayList<>();
        collect(0, s, stops, new StringBuilder(), result);
        return result;
    }

    private void collect(int start, String text, List<List<Integer>> stops,
                         StringBuilder sentence, List<String> result) {
        if (start == text.length()) {
            result.add(sentence.toString());
            return;
        }

        int prefixLength = sentence.length();
        for (int end : stops.get(start)) {
            if (prefixLength > 0) sentence.append(' ');
            sentence.append(text, start, end);
            collect(end, text, stops, sentence, result);
            sentence.setLength(prefixLength);
        }
    }
}
