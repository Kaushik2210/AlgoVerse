import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
    public List<Integer> findSubstring(String s, String[] words) {
        List<Integer> result = new ArrayList<>();
        if (s == null || s.isEmpty() || words == null || words.length == 0) {
            return result;
        }

        int width = words[0].length();
        if (width == 0 || words.length > s.length() / width) return result;
        int windowLength = width * words.length;

        Map<String, Integer> ids = new HashMap<>();
        int[] needed = new int[words.length];
        for (String word : words) {
            int id = ids.computeIfAbsent(word, key -> ids.size());
            needed[id]++;
        }

        int[] seen = new int[ids.size()];
        Deque<Integer> window = new ArrayDeque<>();
        for (int offset = 0; offset < width; offset++) {
            for (int right = offset; right <= s.length() - width; right += width) {
                int end = right + width;
                Integer id = ids.get(s.substring(right, end));
                if (id == null) {
                    while (!window.isEmpty()) seen[window.removeFirst()]--;
                    continue;
                }

                window.addLast(id);
                seen[id]++;
                while (seen[id] > needed[id]) seen[window.removeFirst()]--;
                if (window.size() == words.length) result.add(end - windowLength);
            }
            while (!window.isEmpty()) seen[window.removeFirst()]--;
        }
        return result;
    }
}
