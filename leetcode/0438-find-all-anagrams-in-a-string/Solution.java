import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        int width = p.length();
        int length = s.length();
        List<Integer> result = new ArrayList<>();
        if (width > length) {
            return result;
        }

        int[] diff = new int[26];
        int mismatches = 0;
        for (int i = 0; i < width; i++) {
            mismatches += adjust(diff, p.charAt(i) - 'a', -1);
        }
        for (int right = 0; right < length; right++) {
            if (right >= width) {
                mismatches += adjust(diff, s.charAt(right - width) - 'a', -1);
            }
            mismatches += adjust(diff, s.charAt(right) - 'a', 1);
            if (right >= width - 1 && mismatches == 0) {
                result.add(right - width + 1);
            }
        }
        return result;
    }

    private int adjust(int[] diff, int letter, int delta) {
        int before = diff[letter];
        diff[letter] += delta;
        return (diff[letter] != 0 ? 1 : 0) - (before != 0 ? 1 : 0);
    }
}
