# 1590. Number of Ways to Split a String

**Commonly asked at:** Microsoft

Given a binary string `s`, count the number of ways to split it into three non-empty contiguous parts `s1 + s2 + s3 = s` such that all three parts contain the same number of `'1'` characters. Return the count modulo `10^9 + 7`.

**Example 1:**
```
Input: s = "10101"
Output: 4
Explanation: There are four ways to split s: "1|010|1", "1|01|01", "10|10|1", "10|1|01".
```

**Example 2:**
```
Input: s = "0000"
Output: 3
Explanation: There are no 1's to balance, so any 2 of the 3 gaps between the 4 characters can be the cut points: "0|0|00", "0|00|0", "00|0|0".
```

**Constraints:**
- 3 <= s.length <= 10^5
- s[i] is '0' or '1'

## Approach

First count the total number of `1`s in `s`. For a valid three-way split to exist at all, this total must be divisible by 3 — otherwise it's impossible to distribute the ones evenly, so return 0 immediately.

**Special case: zero ones.** If there are no `1`s anywhere, every split is automatically balanced (0 = 0 = 0), so the answer is just "how many ways to choose 2 distinct cut points among the `n - 1` gaps between characters" — that's `C(n-1, 2) = (n-1)(n-2)/2`.

**General case:** each part needs `each = total / 3` ones. Scan the text again, keeping a running count of ones. A cut immediately after a position is a first-cut option when that count equals `each`, or a second-cut option when it equals `2 * each`. Those counts describe the two gaps between consecutive ones at the split boundaries. They cannot include the final position because its count equals `total`.

Since the choice of first cut and second cut are independent of each other (any valid first cut combined with any valid second cut produces a valid overall split, as long as second cut is strictly after first, which is automatically guaranteed since the "one" ranges don't overlap), the total count is just the product of the two gap sizes.

**Time complexity:** O(n) for counting the ones and then counting eligible cut positions.

**Python space complexity:** O(1) for the running totals.

## Walkthrough

Use `s = "01010010"`.

1. The three ones are at zero-based indices `1`, `3`, and `6`. Each part needs one.
2. The first cut can go after index `1` or `2`, giving two choices.
3. The second cut can go after index `3`, `4`, or `5`, giving three choices. For example, cutting after indices `2` and `4` gives `"010|10|010"`.

The output is `2 * 3 = 6`.

## Common mistakes

- Count the gap between adjacent boundary ones as their index difference. Adjacent ones give one possible cut.
- Handle all-zero strings by choosing two distinct internal gaps, then take the result modulo `10^9 + 7`.
- Return zero early when the total number of ones is indivisible by three.

## Follow-ups

- *If total ones is not divisible by 3,* return 0. All zeros: choose two cut points from `n - 1` places.
- *Otherwise* multiply the gaps between the groups, plus one each.
