# 336. Palindrome Pairs

**Commonly asked at:** Google

You're given a list of **unique** strings `words`. Find every pair of distinct indices `(i, j)` such that `words[i] + words[j]` (concatenated in that order) forms a palindrome. Return all such pairs.

**Example 1:**
```
Input: words = ["abcd","dcba","lls","s","sssll"]
Output: [[0,1],[1,0],[3,2],[2,4]]
Explanation: "abcd"+"dcba"="abcddcba" and "dcba"+"abcd"="dcbaabcd" are both palindromes.
"s"+"lls"="slls" and "lls"+"sssll"="llssssll" are both palindromes.
```

**Example 2:**
```
Input: words = ["bat","tab","cat"]
Output: [[0,1],[1,0]]
```

**Constraints:**
- 1 <= words.length <= 5000
- 0 <= words[i].length <= 300
- words[i] consists of lowercase English letters

## Approach

The Python solution inserts each word backward into a trie. During insertion, a node records the word if its unused prefix is a palindrome. Each terminal node also records the indices of the words that end there.

To find partners for a word, read it forward through the trie. There are two ways to finish a pair.

- If the trie reaches a terminal node before the query ends, the remaining query suffix must be a palindrome.
- If the query finishes at a trie node, use the indices recorded there for palindromic remainders. This also covers partners of the same length.

Compute palindromic prefix lengths with the KMP prefix function. The borders of a word, a separator, and the reversed word are exactly its palindromic prefixes. Apply the same calculation to the reversed word to find palindromic suffixes. Each edge lookup checks at most 26 labels because the alphabet is fixed. The Python trie stores edges in compact arrays.

**Time complexity:** O(S + P) for the Python solution, where S is the total input length and P is the number of returned pairs. The Java and C++ versions check palindrome slices at each split and take O(sum of squared word lengths + P).

**Space complexity:** O(S + P) for the trie, index lists, prefix-function workspace, and output.

## Walkthrough

Use `words = ["ab", "a", "b"]`. The trie stores reversed paths `ba`, `a`, and `b`.

1. Query `"ab"`. After reading `a`, the node for `"a"` is terminal and the unused suffix `b` is a palindrome. This yields `[0, 1]` for `"aba"`.
2. Query `"b"`. The query ends at the first node on the reversed path for `"ab"`. The unused original prefix `a` is palindromic, so this yields `[2, 0]` for `"bab"`.

Those are the two pairs. Their output order can vary.

## Common mistakes

- Check terminals during traversal as well as palindromic remainders at the end. These cases find shorter and longer partners, respectively.
- Allow an empty remainder so that exact reverse matches are included.
- Exclude the current index from both cases. An empty string or a palindrome can otherwise match itself.

## Follow-ups

- *Hash map of reversed words:* for every split, if one side is a palindrome and the reverse of the other side exists, a pair exists.
- *Empty string and duplicates* need care to avoid missing or repeating pairs.
