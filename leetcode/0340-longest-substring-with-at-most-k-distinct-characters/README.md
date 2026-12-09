# 340. Longest Substring with At Most K Distinct Characters

**Commonly asked at:** Google, Meta, Amazon

*Note: this is a LeetCode Premium (subscriber-only) problem, not freely accessible on LeetCode. It's included here anyway because it's a very common sliding-window interview question, and a close relative of the well-known "at most 2 distinct characters" and "minimum window substring" problems.*

Given a string `s` and an integer `k`, return the length of the longest substring of `s` that contains at most `k` distinct characters.

**Example 1:**
```
Input: s = "eceba", k = 2
Output: 3
Explanation: the substring is "ece", with length 3
```

**Example 2:**
```
Input: s = "aa", k = 1
Output: 2
Explanation: the substring is "aa", with length 2
```

**Constraints:**
- 1 <= s.length <= 5 * 10^4
- 0 <= k <= 50

## Approach

Store the most recent index of each character in the current window. Keep this map ordered by recency. When a character reappears, update its index and move it to the end.

When a new character would increase the number of distinct values above k, remove the least recently seen character and jump the left endpoint just past its last occurrence. All remaining characters still have an occurrence in the window. This finds the longest valid suffix at each right endpoint without rereading the string.

**Time complexity:** O(n) expected.
**Space complexity:** O(min(n, k + 1)) for the recency map.

## Walkthrough

For `"eceba"` with k = 2, the first three characters form `"ece"`. Adding b makes c the least recent type. Its last index is 1, so move the start to 2, leaving `"eb"`. Adding a then discards e and leaves `"ba"`. The best length is three.

## Common mistakes

- Update a character's recency even when it already belongs to the window.
- Advance past the removed character's last occurrence.

## Follow-ups

- *Special case:* k = 2 is Fruit Into Baskets and the Longest Substring with At Most Two Distinct Characters problem.
- *Return the substring itself:* remember the start index whenever the best length improves.
- *Streaming input:* the same count map works, but you cannot keep the window text unless you buffer it.
