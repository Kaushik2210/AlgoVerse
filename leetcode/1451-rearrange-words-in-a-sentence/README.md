# 1451. Rearrange Words in a Sentence

**Commonly asked at:** Google, Microsoft

Given a sentence `text` (the first letter capitalized, rest lowercase, words separated by single spaces), rearrange the words by increasing length. If two words have the same length, keep their original relative order. Return the new sentence with the same capitalization convention (first word capitalized, everything else lowercase).

**Example 1:**
```
Input: text = "Leetcode is cool"
Output: "Is cool leetcode"
Explanation: Word lengths are 8, 2, 4 — sorted ascending gives "is", "cool", "leetcode".
```

**Example 2:**
```
Input: text = "Keep calm and code on"
Output: "On and keep calm code"
```

**Constraints:**
- text begins with a capital letter, contains only lowercase and uppercase English letters plus single spaces separating words, no leading or trailing spaces
- 1 <= text.length <= 10^5

## Approach

Split the sentence into words, then sort by length — using a stable sort (Python's `sort`/`sorted`, Java's `Collections.sort` on objects, `std::stable_sort` in C++) so that words of equal length keep the relative order they appeared in originally, matching the problem's tie-breaking rule for free.

The only wrinkle is capitalization: the original first word is capitalized only because it happens to be first, not because of what the word is. Lowercase it before sorting so its capital letter doesn't end up stuck in the middle of the rebuilt sentence. After sorting by length, capitalize whichever word landed first and make sure every other word is lowercase, then join everything with spaces.

**Time complexity:** O(L + w log w), where L is the sentence length and w is the number of words. Splitting and joining take O(L) time.

**Space complexity:** O(L) for the words, sort workspace, and output string.

## Walkthrough

1. Use `text = "Bright cats nap near us"`.
2. Split into words and lowercase `Bright`. The lengths of `bright`, `cats`, `nap`, `near`, and `us` are `6`, `4`, `3`, `4`, and `2`.
3. Sort by length to get `["us", "nap", "cats", "near", "bright"]`. The stable sort keeps `cats` ahead of `near`.
4. Capitalize `us` and join the words with single spaces. The output is `"Us nap cats near bright"`.

## Common mistakes

- Use a stable sort with word length as its only key to preserve the order of ties.
- Lowercase the original first word before sorting and capitalize the new first word after sorting.

## Follow-ups

- *Stable sort by word length* keeps the original order of equal-length words.
- *Capitalization:* lowercase the first word and capitalize the new first word.
