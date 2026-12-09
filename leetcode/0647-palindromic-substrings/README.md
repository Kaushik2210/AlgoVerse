# 647. Palindromic Substrings

**Commonly asked at:** Amazon, Facebook

You're given a string `s`. Return the number of palindromic substrings in it. Substrings occupying different index ranges count separately even if they contain the same characters.

**Example 1:**
```
Input: s = "abc"
Output: 3
Explanation: "a", "b", "c" are each their own palindrome. No longer substring is.
```

**Example 2:**
```
Input: s = "aaa"
Output: 6
Explanation: "a", "a", "a", "aa", "aa", "aaa" — 6 palindromic substrings.
```

**Constraints:**
- 1 <= s.length <= 1000
- s consists of lowercase English letters

## Approach

Checking every one of the O(n^2) substrings for palindrome-ness by re-scanning each one is O(n^3) overall — too slow, and also wasteful since a palindrome check redoes work another check already did.

The fast way flips the direction of the check: instead of asking "is this substring a palindrome," pick every possible *center* and expand outward while both sides keep matching, counting each successful expansion as one more palindromic substring found. Every palindrome has a unique center, but that center can either be a single character (odd-length palindromes, like the middle letter of "aba") or the gap between two characters (even-length palindromes, like the gap between the two `a`s in "aa"). So there are `2n - 1` centers to try: n single-character centers and n-1 between-character centers.

Java and C++ expand from each center independently. Python uses Manacher's algorithm to reuse matches. Insert a separator before, between, and after the letters, so character centers and gaps can be processed uniformly. Store the largest radius around each center in this transformed text.

Keep the center and right edge of the palindrome that reaches farthest right. If a new center falls inside that palindrome, reflect it across the saved center. Its initial radius is the smaller of the mirrored radius and the distance to the right edge. Continue expanding from there and update the saved center and edge when the new palindrome extends farther.

A transformed radius of `r` contributes `(r + 1) // 2` original substrings. A character center counts its one-letter palindrome, and a gap contributes only when it covers letters on both sides.

**Time complexity:** O(n) in Python. The mirrored radius skips checks inside the known palindrome. Successful checks beyond it advance the right edge, which moves only O(n) times. Independent expansion takes O(n²) in the worst case.

**Space complexity:** O(n) in Python for the transformed string and radii. Independent expansion uses O(1) auxiliary space.

## Walkthrough

In `"abba"`, each character is a one-letter palindrome. The gap between the two `b` characters also supports two expansions.

```text
center type        successful substrings
four characters    a, b, b, a
gap in the middle  bb, abba
other gaps         none
```

Counting by starting and ending position gives 6. The two occurrences of `b` both count.

With separators, the string is `#a#b#b#a#`. The middle separator has radius 4 and contributes `(4 + 1) // 2 = 2` for `bb` and `abba`. Each letter center contributes one.

## Common mistakes

- Expand from gaps as well as characters. Character centers miss every even-length palindrome.
- Count occurrences rather than unique spellings. A set would incorrectly merge the two single-letter `b` palindromes.
- Limit the mirrored radius to the known right edge. Matches beyond that boundary still need checking.

## Follow-ups

- *2n - 1 centers:* every character and every gap between characters.
- *Faster:* Manacher's algorithm counts all palindromes in O(n).
