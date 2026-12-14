import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;

class Solution {
    public List<String> topKFrequent(String[] words, int k) {
        Map<String, Integer> counts = new HashMap<>();
        for (String word : words) counts.merge(word, 1, Integer::sum);

        Comparator<String> bestFirst = Comparator
                .<String>comparingInt(counts::get).reversed()
                .thenComparing(Comparator.naturalOrder());
        PriorityQueue<String> candidates = new PriorityQueue<>(bestFirst.reversed());
        for (String word : counts.keySet()) {
            candidates.add(word);
            if (candidates.size() > k) candidates.remove();
        }

        List<String> result = new ArrayList<>(candidates.size());
        while (!candidates.isEmpty()) result.add(candidates.remove());
        Collections.reverse(result);
        return result;
    }
}
