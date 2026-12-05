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

**Time complexity:** O(S + L²) worst case for the repeated-trimming implementations, where S is the total length and L is the length of the first string. Successful checks are bounded by S. Up to L failed checks or substring copies can each cost O(L). A column scan gives O(S).

**Space complexity:** O(L) for the working prefix, plus O(m) temporary references in Python because it slices the list of m strings before iterating.

## Walkthrough

For `strs = ["flight", "flip", "flute"]`, use `"flight"` as the first candidate. When checking `"flip"`, shorten the candidate to `"fligh"`, then `"flig"`, then `"fli"`, which fits. Checking `"flute"` removes one more character. The answer is `"fl"`.

## Common mistakes

- Carry the shortened candidate into the next comparison. A mismatch found earlier rules out that longer prefix permanently.
- Compare from the beginning of each string. A sequence occurring later is a substring and cannot extend the common prefix.
- Stop if the candidate becomes empty. An empty input word forces that result for the whole list.
