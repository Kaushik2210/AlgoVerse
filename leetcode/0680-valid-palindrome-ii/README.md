# 680. Valid Palindrome II

**Commonly asked at:** Facebook

You're given a string `s`. Return `true` if `s` can become a palindrome after deleting at most one character from it.

**Example 1:**
```
Input: s = "aba"
Output: true
Explanation: Already a palindrome.
```

**Example 2:**
```
Input: s = "abca"
Output: true
Explanation: Deleting 'c' gives "aba". Deleting 'b' gives "aca".
```

**Example 3:**
```
Input: s = "abc"
Output: false
```

**Constraints:**
- 1 <= s.length <= 10^5
- s consists of lowercase English letters

## Approach

Use the standard two-pointer palindrome check, closing in from both ends. As long as characters match, keep moving inward — that part is free, no deletion needed.

The moment a mismatch is found at `s[left] != s[right]`, there are only two possible fixes, since only one deletion is allowed: either the character at `left` is the odd one out, or the character at `right` is. Skip one and check if what's left (`s[left+1..right]`) is a palindrome, or skip the other and check `s[left..right-1]`. If either of those inner ranges is a clean palindrome, one deletion is enough.

At the first mismatch, skipping either endpoint gives the two candidate inner ranges. Checking them once is enough to decide whether one deletion can succeed.

**Time complexity:** O(n) — the initial pointer walk is O(n), and each of the two candidate inner palindrome checks (invoked at most once, at the first mismatch) is also O(n) in the worst case.

**Space complexity:** O(1) — just a few index pointers, no extra data structures.

## Walkthrough

Check `s = "abccbda"`.

1. The outer `a` characters at indices 0 and 6 match. Move inward to indices 1 and 5, where `b` and `d` differ.
2. Skipping the left character leaves the inner span `"ccbd"`. Its outer characters `c` and `d` differ, so this attempt fails.
3. Skipping the right character leaves `"bccb"`. Its `b` pair and `c` pair both match. The full string after deletion is `"abccba"`, so the answer is `true`.

## Common mistakes

- Test both sides of the first mismatch when the first candidate fails.
- Give the inner palindrome check zero remaining deletions. A mismatch there ends that candidate.

## Follow-ups

- *First mismatch:* check whether the rest is a palindrome after skipping either the left or the right character.
- *Only one skip is allowed,* so there is no deeper recursion.
