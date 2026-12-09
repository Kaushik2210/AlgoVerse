# 14. Longest Common Prefix

**Commonly asked at:** Amazon, Google

Given an array of strings `strs`, find the longest string that is a prefix of every string in the array. If there is no common prefix, return an empty string `""`.

**Example 1:**
```
Input: strs = ["flower","flow","flight"]
Output: "fl"
```

**Example 2:**
```
Input: strs = ["dog","racecar","car"]
Output: ""
Explanation: There is no common prefix among the input strings.
```

**Constraints:**
- 1 <= strs.length <= 200
- 0 <= strs[i].length <= 200

## Approach

The simplest way to think about this: the common prefix of the whole array can never be longer than the shortest string in it, and character by character, it can only extend as far as every single string agrees.

Start by assuming the first string is the answer, then narrow it down against every other string in turn. For each subsequent string, shrink the candidate prefix (by chopping characters off the end) until it actually is a prefix of that string — either by comparing character by character and stopping at the first mismatch, or by repeatedly checking `string.startswith(candidate)` and trimming the last character each time it fails. Once the candidate becomes empty, you can stop early since no shorter prefix is possible ("" is already the answer for a mismatch that early).

An equivalent way to picture it: line the strings up vertically and scan down column by column across all of them simultaneously; stop at the first column where not every string has the same character, or where a string runs out of characters.

Python keeps an index into the first string. For each later word, compare characters only up to the current prefix limit and the length of that word. Set the limit to the number of characters that matched. Slice the first string once, after all comparisons.

**Python time complexity:** O(S + m) for `m` words with `S` total characters. Each comparison loop reads at most the length of the current word.

**Python auxiliary space:** O(1) excluding the returned prefix.

## Walkthrough

For `strs = ["flight", "flip", "flute"]`, start with prefix limit 6. Comparing with `"flip"` matches three characters before `g` differs from `p`, so the limit becomes 3. Comparing with `"flute"` matches two before `i` differs from `u`. Return the first two characters of `"flight"`, giving `"fl"`.

## Common mistakes

- Carry the shortened candidate into the next comparison. A mismatch found earlier rules out that longer prefix permanently.
- Compare from the beginning of each string. A sequence occurring later is a substring and cannot extend the common prefix.
- Stop if the candidate becomes empty. An empty input word forces that result for the whole list.

## Follow-ups

- *Two strings are enough:* the common prefix of the lexicographically smallest and largest strings is the prefix of all of them.
- *Many queries:* build a trie once and walk down while a node has exactly one child.
