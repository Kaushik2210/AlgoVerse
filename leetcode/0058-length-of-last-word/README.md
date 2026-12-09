# 58. Length of Last Word

**Commonly asked at:** Microsoft

Given a string `s` made of words separated by spaces, return the length of the last word — the last maximal substring of non-space characters.

**Example 1:**
```
Input: s = "Hello World"
Output: 5
```

**Example 2:**
```
Input: s = "   fly me   to   the moon  "
Output: 4
```

**Example 3:**
```
Input: s = "luffy is still joyboy"
Output: 6
```

**Constraints:**
- 1 <= s.length <= 10^4
- s consists of only English letters and spaces ' '
- There will be at least one word in s

## Approach

The tricky part is purely the trailing whitespace — the string can end with any number of spaces, so scanning from the front and splitting naively needs care, and scanning from the back is more direct anyway.

Start a pointer at the end of the string and walk it backward past any trailing spaces until it lands on the last actual character. From there, keep walking backward while the characters are non-space, counting how many are consumed — that count is the length of the last word. No need to build any substrings or split the whole string.

**Time complexity:** O(n) in the worst case (e.g. a string that's all spaces except for one leading word), though in practice it only scans the trailing portion needed.

**Space complexity:** O(1) — one index and one length counter.

## Walkthrough

For `s = "  fly to mars   "`, begin at index 15. Skip the spaces at indices 15, 14, and 13. Count the letters at indices 12 through 9 in reverse order (`s`, `r`, `a`, `m`), then stop at the space at index 8. The result is `4`.

## Common mistakes

- Skip trailing spaces before counting letters. A single loop that stops at the first space returns zero for this example.
- Check the index before reading the character in both loops. A one-word input such as `"solo"` finishes the second loop at index `-1`.

## Follow-ups

- *Walk backward:* skip trailing spaces, then count letters until the next space or the start.
- *No split needed,* so extra memory stays constant.
