import java.util.HashMap;
import java.util.Map;

class Solution {
    public boolean isIsomorphic(String s, String t) {
        if (s.length() != t.length()) return false;

        Map<Character, Integer> from = new HashMap<>();
        Map<Character, Integer> to = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            Integer left = from.put(s.charAt(i), i);
            Integer right = to.put(t.charAt(i), i);
            if (!java.util.Objects.equals(left, right)) return false;
        }
        return true;
    }
}
