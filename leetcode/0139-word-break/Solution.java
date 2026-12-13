import java.util.HashSet;
import java.util.List;
import java.util.Set;

class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        Set<String> words = new HashSet<>(wordDict);
        Set<Integer> lengths = new HashSet<>();
        for (String word : words) lengths.add(word.length());

        boolean[] reachable = new boolean[s.length() + 1];
        reachable[0] = true;
        for (int end = 1; end < reachable.length; end++) {
            for (int length : lengths) {
                int start = end - length;
                if (start >= 0 && reachable[start] && words.contains(s.substring(start, end))) {
                    reachable[end] = true;
                    break;
                }
            }
        }
        return reachable[s.length()];
    }
}
