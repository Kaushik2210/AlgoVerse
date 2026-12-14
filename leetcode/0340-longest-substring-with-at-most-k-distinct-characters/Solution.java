import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.Map;

class Solution {
    public int lengthOfLongestSubstringKDistinct(String s, int k) {
        if (k <= 0) return 0;

        Map<Character, Integer> latest = new LinkedHashMap<>();
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char letter = s.charAt(right);
            latest.remove(letter);
            latest.put(letter, right);

            if (latest.size() > k) {
                Iterator<Integer> indices = latest.values().iterator();
                left = indices.next() + 1;
                indices.remove();
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
