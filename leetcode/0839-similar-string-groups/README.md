# 839. Similar String Groups

**Commonly asked at:** Google

Two strings `X` and `Y` are similar if they're equal, or if swapping exactly two letters in `X` (at any two positions) makes it equal to `Y`. Similarity forms groups: string `X` and `Y` are in the same group if `X` is similar to `Y`, or if there's some string `Z` such that `X` is similar to `Z` and `Z` is similar to `Y` (i.e. the group is the connected component under the similarity relation). Given an array `strs` of anagrams of each other (all strings are permutations of the same multiset of letters), return the number of groups.

**Example 1:**
```
Input: strs = ["tars","rats","arts","star"]
Output: 2
Explanation: "tars" and "rats" differ in exactly 2 positions (similar), and "rats" and "arts" differ in exactly 2 positions (similar),
so {"tars","rats","arts"} form one group by transitivity. "star" differs from all three in more than 2 positions, so it's its own group.
```

**Example 2:**
```
Input: strs = ["omv","ovm"]
Output: 1
```

**Constraints:**
- 1 <= strs.length <= 300
- 1 <= strs[i].length <= 300
- strs[i] consists of lowercase letters only
- All words in strs have the same length and are anagrams of each other

## Approach

Treat each distinct word as a node. Identical strings are already in the same group and have the same neighbors, so Python keeps one copy. Compare each pair of words from different components. They are adjacent if they are identical or their two mismatched positions swap the same letters. A single mismatch, a third mismatch, or a second mismatch that does not reverse the first cannot be fixed with one swap.

Use union-find. Each successful merge reduces the component count by one. Attaching the smaller component to the larger keeps parent paths short. If only one component remains, the search can stop.

**Time complexity:** O(n * L + U^2 * L) in the worst case with n input words, U distinct words, and word length L.
**Space complexity:** O(U) for distinct word references and union-find state.

## Walkthrough

Take `["abcd", "abdc", "adbc", "dcba"]`. Swapping the final two characters connects `"abcd"` to `"abdc"`. Swapping indices `1` and `2` connects `"abdc"` to `"adbc"`. The first and third strings differ in three positions, yet the intermediate word joins them into one component. `"dcba"` has no one-swap connection to any of the other three, so there are `2` groups.

## Common mistakes

- Count connected components after processing the pairs. Two strings can belong to the same group through intermediate strings.
- Under the anagram guarantee, two mismatches necessarily swap the same two letters. Python checks that condition directly.

- Treat identical strings as similar. They require zero swaps and belong in the same component.

## Follow-ups

- *Union-find:* two strings are similar when they differ in at most two positions. The answer is the number of components.
- *Pick the cheaper of two strategies:* compare all pairs, or generate all swaps of each string.
