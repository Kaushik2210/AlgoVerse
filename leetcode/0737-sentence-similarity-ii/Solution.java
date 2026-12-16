import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
    public boolean areSentencesSimilarTwo(String[] sentence1, String[] sentence2, List<List<String>> similarPairs) {
        if (sentence1.length != sentence2.length) {
            return false;
        }

        Map<String, String> parent = new HashMap<>();
        for (List<String> pair : similarPairs) {
            union(parent, pair.get(0), pair.get(1));
        }

        for (int i = 0; i < sentence1.length; i++) {
            String w1 = sentence1[i];
            String w2 = sentence2[i];
            if (w1.equals(w2)) {
                continue;
            }
            if (!find(parent, w1).equals(find(parent, w2))) {
                return false;
            }
        }

        return true;
    }

    private String find(Map<String, String> parent, String word) {
        parent.putIfAbsent(word, word);
        while (!parent.get(word).equals(word)) {
            parent.put(word, parent.get(parent.get(word)));
            word = parent.get(word);
        }
        return word;
    }

    private void union(Map<String, String> parent, String a, String b) {
        String ra = find(parent, a);
        String rb = find(parent, b);
        if (!ra.equals(rb)) {
            parent.put(ra, rb);
        }
    }
}
