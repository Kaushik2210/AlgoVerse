import java.util.ArrayList;
import java.util.List;

class Solution {
    private static class Matches {
        private final int[] indices, next;
        private int size;

        Matches(int capacity) {
            indices = new int[capacity + 1];
            next = new int[capacity + 1];
        }

        int add(int index, int head) {
            indices[++size] = index;
            next[size] = head;
            return size;
        }

        void emit(int head, int index, List<List<Integer>> result) {
            for (int entry = head; entry != 0; entry = next[entry]) {
                if (indices[entry] != index) result.add(List.of(index, indices[entry]));
            }
        }
    }

    private static class Trie {
        private final int[] child, sibling, terminals, remainders;
        private final char[] letters;
        private int size;

        Trie(int capacity) {
            child = new int[capacity];
            sibling = new int[capacity];
            terminals = new int[capacity];
            remainders = new int[capacity];
            letters = new char[capacity];
        }

        int find(int node, char letter) {
            int edge = child[node];
            while (edge != 0 && letters[edge] != letter) edge = sibling[edge];
            return edge;
        }

        int insert(int node, char letter) {
            int edge = find(node, letter);
            if (edge == 0) {
                edge = ++size;
                letters[edge] = letter;
                sibling[edge] = child[node];
                child[node] = edge;
            }
            return edge;
        }
    }

    public List<List<Integer>> palindromePairs(String[] words) {
        int length = 0;
        for (String word : words) length += word.length();
        Trie trie = new Trie(length + 1);
        Matches terminals = new Matches(words.length);
        Matches remainders = new Matches(length + words.length);
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            String reversed = new StringBuilder(word).reverse().toString();
            boolean[] prefix = palindromePrefixes(word, reversed);
            int node = 0;
            for (int remaining = word.length(); remaining > 0; remaining--) {
                if (prefix[remaining]) {
                    trie.remainders[node] = remainders.add(i, trie.remainders[node]);
                }
                node = trie.insert(node, word.charAt(remaining - 1));
            }
            trie.terminals[node] = terminals.add(i, trie.terminals[node]);
            trie.remainders[node] = remainders.add(i, trie.remainders[node]);
        }

        List<List<Integer>> result = new ArrayList<>();
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            String reversed = new StringBuilder(word).reverse().toString();
            boolean[] suffix = palindromePrefixes(reversed, word);
            int node = 0;
            for (int offset = 0; offset < word.length(); offset++) {
                if (suffix[word.length() - offset]) terminals.emit(trie.terminals[node], i, result);
                node = trie.find(node, word.charAt(offset));
                if (node == 0) break;
            }
            if (node != 0 || word.isEmpty()) remainders.emit(trie.remainders[node], i, result);
        }
        return result;
    }

    private boolean[] palindromePrefixes(String word, String reversed) {
        String combined = word + "#" + reversed;
        int[] borders = new int[combined.length()];
        for (int i = 1; i < combined.length(); i++) {
            int length = borders[i - 1];
            while (length > 0 && combined.charAt(i) != combined.charAt(length)) {
                length = borders[length - 1];
            }
            if (combined.charAt(i) == combined.charAt(length)) length++;
            borders[i] = length;
        }
        boolean[] palindrome = new boolean[word.length() + 1];
        palindrome[0] = true;
        for (int length = borders[combined.length() - 1]; length > 0; length = borders[length - 1]) {
            palindrome[length] = true;
        }
        return palindrome;
    }
}
