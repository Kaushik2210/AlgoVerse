# 132. Palindrome Partitioning II

**Commonly asked at:** Amazon, Google

You're given a string `s`. Partition it so every substring in the partition is a palindrome, using the minimum number of cuts. Return that minimum number of cuts.

**Example 1:**
```
Input: s = "aab"
Output: 1
Explanation: One cut gives the partition ["aa","b"], both of which are palindromes.
```

**Example 2:**
```
Input: s = "a"
Output: 0
Explanation: The string is already a palindrome, no cuts needed.
```

**Example 3:**
```
Input: s = "ab"
Output: 1
```

**Constraints:**
- 1 <= s.length <= 2000
- s consists only of lowercase English letters

## Approach

This looks similar to Palindrome Partitioning I, which enumerates *every* valid partition with backtracking — but that problem only needs to list partitions, while this one needs the *minimum cut count*, and generating every possible partition just to find the shortest one would be exponential and wasteful. Minimum-cost-to-partition is a classic dynamic programming shape, not a backtracking one.

In Python, keep one array: cuts[length] is the minimum number of cuts for the prefix of that length. Initialize each nonempty prefix to length - 1, the cost of cutting between every character. Set cuts[0] to -1 so a palindrome beginning at index zero needs zero cuts.

Expand around each character and each gap from left to right. A palindrome spanning indices left through right can follow the best partition of the prefix of length left. Update cuts[right + 1] with cuts[left] + 1. Every palindrome in that shorter prefix ends before left, so its center has already been processed.

**Time complexity:** O(n^2) in the worst case, when expanding around each center finds many palindromes.

**Space complexity:** O(n) auxiliary space for the prefix costs. The table-based implementations store O(n^2) palindrome flags.

## Walkthrough

Use s = "aabcb". Expanding around the gap between indices 0 and 1 finds "aa" and sets cuts[2] to 0. The single characters "b" and "c" give costs 1 and 2 for "aab" and "aabc".

Expanding around the "c" at index 3 also finds "bcb" at indices 2 through 4. Appending that palindrome to "aa" gives cuts[5] = cuts[2] + 1 = 1. The optimal partition is "aa" | "bcb".

## Common mistakes

- Expand around gaps as well as characters. Otherwise "aa" is missed.
- Update the prefix of length right + 1 using the prefix of length left.
- Process centers left to right so each shorter prefix cost is ready when you use it.

## Follow-ups

- *Expand around centers:* update `cuts[right]` from `cuts[left - 1] + 1` for every palindrome found. That gives O(n^2) without a separate table.
