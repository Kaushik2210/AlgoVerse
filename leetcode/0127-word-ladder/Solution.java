import java.util.HashSet;
import java.util.List;
import java.util.Set;

class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        Set<String> unseen = new HashSet<>(wordList);
        if (!unseen.contains(endWord)) return 0;
        if (beginWord.equals(endWord)) return 1;

        Set<String> from = new HashSet<>(Set.of(beginWord));
        Set<String> to = new HashSet<>(Set.of(endWord));
        unseen.remove(beginWord);
        unseen.remove(endWord);
        int length = 1;

        while (!from.isEmpty() && !to.isEmpty()) {
            if (from.size() > to.size()) {
                Set<String> previous = from;
                from = to;
                to = previous;
            }
            Set<String> next = new HashSet<>();
            for (String word : from) {
                char[] letters = word.toCharArray();
                for (int i = 0; i < letters.length; i++) {
                    char original = letters[i];
                    for (char replacement = 'a'; replacement <= 'z'; replacement++) {
                        if (replacement == original) continue;
                        letters[i] = replacement;
                        String candidate = new String(letters);
                        if (to.contains(candidate)) return length + 1;
                        if (unseen.remove(candidate)) next.add(candidate);
                    }
                    letters[i] = original;
                }
            }
            from = next;
            length++;
        }
        return 0;
    }
}
