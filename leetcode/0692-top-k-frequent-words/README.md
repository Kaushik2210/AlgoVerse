# 692. Top K Frequent Words

**Commonly asked at:** Amazon, Bloomberg

Given an array of strings `words` and an integer `k`, return the `k` most frequent strings, sorted by frequency from highest to lowest. If two words have the same frequency, the lexicographically smaller one should come first.

**Example 1:**
```
Input: words = ["i","love","leetcode","i","love","coding"], k = 2
Output: ["i","love"]
Explanation: "i" and "love" both appear twice, and "i" comes before "love" alphabetically.
```

**Example 2:**
```
Input: words = ["the","day","is","sunny","the","the","the","sunny","is","is"], k = 4
Output: ["the","is","sunny","day"]
```

**Constraints:**
- 1 <= words.length <= 500
- 1 <= words[i].length <= 10
- words[i] consists of lowercase English letters
- k is in the range [1, the number of unique words[i]]

## Approach

Count each word, then rank distinct words by `(-count, word)`. The smallest key has the highest count and, on a tie, the earliest alphabetical spelling.

Python uses `heapq.nsmallest` to select the first `k` keys. When `k` is smaller than the number of distinct words, this keeps only the best candidates and returns them in order. Java and C++ keep a heap with the worst retained word at the top, then reverse the order in which the heap returns the selected words.

**Time complexity:** O(T + u · L · log(k + 1)) expected, where `T` is the total input length, `u` is the number of distinct words, and `L` is the maximum word length. Comparing two equally frequent words can take up to O(L).

**Auxiliary space:** O(u + k) for the frequency map and the selection.

## Walkthrough

Take `words = ["oak", "ash", "pine", "oak", "fir", "ash", "pine", "ash"]` with `k = 2`. The top candidates are `ash` and `oak` after all counts are known. The key `(-2, "pine")` ranks after `(-2, "oak")`, and `fir` has only one occurrence. The two selected keys in order give `["ash", "oak"]`.

## Common mistakes

- Apply alphabetical order only for equal counts. A less frequent word comes later.
- Rank the distinct words after counting. Repeated occurrences affect rank but occupy one result slot.
- Check ties at the cutoff. Picking `pine` ahead of `oak` changes the result here.

## Follow-ups

- *Tie-break:* higher frequency first, then smaller word alphabetically.
- *Heap of size k:* the comparator needs to be reversed so the worst candidate is evicted first.
