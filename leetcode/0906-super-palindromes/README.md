# 906. Super Palindromes

**Commonly asked at:** Google

A positive integer is a super-palindrome if it's a palindrome itself, and its square root (taken as an integer) is also a palindrome. Given two positive integers `left` and `right` as strings, return how many super-palindromes exist in the inclusive range `[left, right]`.

**Example 1:**
```
Input: left = "4", right = "1000"
Output: 4
Explanation: 4, 9, 121, and 484 are super-palindromes. 4 = 2*2, 9 = 3*3, 121 = 11*11, 484 = 22*22, and each of 4, 9, 121, 484, 2, 3, 11, 22 is itself a palindrome.
```

**Example 2:**
```
Input: left = "1", right = "2"
Output: 1
```

**Constraints:**
- 1 <= left.length, right.length <= 18
- left and right consist of only digits
- left <= right

## Approach

Checking every number in `[left, right]` for being a super-palindrome directly is hopeless — the range can span up to 10^18 values. The way in is to flip the search around: instead of scanning candidate squares, generate candidate *roots*.

A super-palindrome's root R must satisfy R*R <= right <= 10^18, so R itself is at most about 10^9 — and R has to be a palindrome. Palindromes are cheap to enumerate directly: pick a "seed" for the first half of the digits, then mirror it to build the full palindrome, rather than testing every number for the palindrome property one at a time.

Mirror a seed to form a root. The even-length family mirrors every digit. The odd-length family leaves the middle digit out of the reflected half. Within either family, increasing the seed increases the root. Stop at the first root above the square-root bound, and check both families independently. Java and C++ check `root > right / root` before multiplying, so an oversized root cannot overflow a signed 64-bit square.

Square each root in range. Count it when the square reaches `left` and its digits form a palindrome.

**Time complexity:** O(S * D), where S is the number of relevant seeds visited across both families and D is the maximum digit length. The loops stop based on the actual upper bound.

**Space complexity:** O(D) for temporary strings.

## Walkthrough

Use `left = "100"` and `right = "1300"`.

1. A root in range must be at least 10 because `10² = 100`. It can be at most 36 because `36² = 1296` and `37² = 1369`.
2. The palindrome roots in that interval are `11`, `22`, and `33`, formed by mirroring seeds `1`, `2`, and `3` into even-length roots.
3. Their squares are `121`, `484`, and `1089`. The first two read the same in reverse. Reversing `1089` gives `9801`.

The output is `2`.

## Common mistakes

- Check the square for palindromicity after mirroring the root. A palindrome root like `33` can have a non-palindrome square.
- Mirror the middle digit only once when forming odd-length roots. Seed `12` yields `121` in the odd case and `1221` in the even case.
- Compare squares against both inclusive bounds using integer arithmetic.

## Follow-ups

- *Build the root:* generate palindromes up to about 10^5 and test whether their squares are palindromes and within range.
- *Never test every number* in the range, which is too large.
