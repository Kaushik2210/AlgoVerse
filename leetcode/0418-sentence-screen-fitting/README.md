# 418. Sentence Screen Fitting

**Commonly asked at:** Google

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

Given a `rows x cols` screen and a `sentence` (an array of words), the words of the sentence are placed on the screen in order, left to right, top to bottom, wrapping to the next row when a word would overflow the current row (a word is never split across rows — if it doesn't fit, the rest of that row is left blank and the word starts the next row), and the sentence repeats from the beginning once it's fully placed, with a single space separating consecutive words (including across the wrap where the sentence loops back to its first word). Return how many times the entire sentence is fitted on the screen.

**Example 1:**
```
Input: sentence = ["hello","world"], rows = 2, cols = 8
Output: 1
Explanation:
hello---
world---
The word "hello" then "world" fill each row (with trailing blanks), completing the sentence once.
```

**Example 2:**
```
Input: sentence = ["a","bcd","e"], rows = 3, cols = 6
Output: 2
Explanation:
a-bcd-
e-a---
bcd-e-
```

**Constraints:**
- 1 <= rows, cols <= 2 * 10^4
- 1 <= sentence.length <= 100
- 1 <= sentence[i].length <= 10
- sentence[i] consists of lowercase English letters
- 1 <= rows * cols <= 2 * 10^6

## Approach

Join the words with spaces and add a trailing space. Imagine the resulting string repeating indefinitely. A cumulative cursor points to the first word for the next row.

Advance the cursor tentatively by the row width. If that lands on a space, skip the separator. If it lands inside a word, rewind to the beginning of that word. A position already at the start of a word needs no correction. Precompute this adjustment for every offset in one copy of the string.

With a fixed row width, the next adjustment depends only on the current offset modulo the string length. When an offset repeats, the intervening rows and cursor advance form a cycle. Skip as many full cycles as fit and finish the remaining rows individually. Divide the final cumulative cursor by the string length to count full sentences.

**Time complexity:** O(L + min(rows, L)), for joined string length L. There are at most L different offsets before a repeat, and after skipping full cycles the leftover is shorter than one cycle.
**Space complexity:** O(L) for the string, adjustments, and recorded offsets.

## Walkthrough

For `["cat","go"]`, width 5, and three rows, the repeated text is `"cat go "`. The first row tentatively ends at position 5, inside `go`. Rewind to 4 to keep the word unbroken. The second row advances from 4 to 9 and rewinds to 7. The third row starts at offset zero again and advances to position 11. The final count is `11 // 7 = 1`.

## Common mistakes

- Include the trailing separator so wrapping still starts a new word.
- Keep the cursor cumulative. Use modulo only to look up offsets and detect repeated states.
- Record both the row and the cumulative cursor when detecting cycles. Both must advance when skipping ahead.

## Follow-ups

- *Join the sentence with spaces* into one long string and advance a pointer by the column width per row, backing up to the previous space if the cut lands inside a word.
- *Answer:* pointer divided by the string length.
