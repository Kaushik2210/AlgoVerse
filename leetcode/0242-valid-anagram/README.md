# 242. Valid Anagram

**Commonly asked at:** Amazon

Given two strings `s` and `t`, figure out whether `t` is an anagram of `s` — meaning it uses exactly the same letters, the same number of times, just possibly rearranged.

**Example 1:**
```
Input: s = "anagram", t = "nagaram"
Output: true
```

**Example 2:**
```
Input: s = "rat", t = "car"
Output: false
```

**Constraints:**
- 1 <= s.length, t.length <= 5 * 10^4
- `s` and `t` consist of lowercase English letters

## Approach

One obvious approach: sort both strings and compare — if they're anagrams, sorting both will produce identical strings. That works and is easy to write, but it costs O(n log n) because of the sort, when this problem doesn't actually need any ordering at all.

Check the lengths first. The Python solution builds a frequency map for each string and compares the maps. A single mutable count map that increments one string and decrements the other is another linear-time implementation.

**Time complexity:** O(n) for the two frequency passes and comparison.

**Space complexity:** O(1) — the count table has at most 26 entries (lowercase English letters), which is constant regardless of input size.

## Walkthrough

`s = "rat"`, `t = "car"`

```
count s        r:1  a:1  t:1
count t        c:1  a:1  r:1
compare maps   different -> false
```

## Common mistakes

- Compare lengths first. It is the cheapest rejection, and a hand-rolled decrement loop depends on it.
- Compare multiplicities, since strings can contain the same set of letters and still differ in their counts.

## Follow-ups

- *Inputs contain Unicode.* Use a hash map instead of a 26-slot array. Space becomes O(k) for k distinct characters, and you may need to normalise combining characters first.
