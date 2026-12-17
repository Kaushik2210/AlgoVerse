# 165. Compare Version Numbers

**Commonly asked at:** Meta

You're given two version strings `version1` and `version2`, each a sequence of one or more non-negative integer "revisions" separated by dots (like `"1.01.3"` or `"1.2"`). Compare them revision by revision, from left to right, treating each revision as an integer (so leading zeros don't matter — `"01"` equals `"1"`), and a missing trailing revision counts as `0`. Return `-1` if `version1 < version2`, `1` if `version1 > version2`, and `0` if they're equal.

**Example 1:**
```
Input: version1 = "1.2", version2 = "1.10"
Output: -1
Explanation: version1's second revision is 2, version2's is 10, and 2 < 10 numerically.
```

**Example 2:**
```
Input: version1 = "1.01", version2 = "1.001"
Output: 0
Explanation: Both revisions equal 1 once leading zeros are ignored.
```

**Example 3:**
```
Input: version1 = "1.0", version2 = "1.0.0.0"
Output: 0
Explanation: The extra revisions in version2 are all 0, so they don't matter.
```

**Constraints:**
- 1 <= version1.length, version2.length <= 500
- Each revision consists only of digits, revisions are non-empty, and there's no leading/trailing dot or two consecutive dots

## Approach

The naive trap here is comparing the version strings lexicographically or comparing revisions as strings — that breaks immediately on something like `"1.2"` vs `"1.10"`, since `"2" > "10"` as strings but `2 < 10` as numbers. Revisions have to be compared as integers, and they need to line up positionally even when one version has more revisions than the other.

Scan corresponding revisions without converting them to fixed-width integers. Skip leading zeros, then compare the number of remaining digits. If the lengths match, compare the digits from left to right. A missing revision behaves like zero.

**Time complexity:** O(n + m), where n and m are the version string lengths.

**Space complexity:** O(1) auxiliary space.

## Walkthrough

Use `version1 = "02.004"` and `version2 = "2.4.0.3"`. After splitting on dots, the first two integer pairs are `(2, 2)` and `(4, 4)`, so both positions tie.

At index `2`, the first version has run out of parts and supplies zero. The second version's explicit `"0"` also gives zero. At index `3`, the first version again supplies zero and the second supplies `3`. The method returns `-1` at that comparison.

## Common mistakes

- Skip leading zeros before comparing digit counts and values. A revision can be too large for a fixed-width integer.
- Iterate through the longer list of revisions and substitute zero for missing parts. A later nonzero part can decide the result.
- Return as soon as a revision differs because later positions cannot override that decision.

## Follow-ups

- *Pad the shorter version with zeros* so `1.0` equals `1.0.0`.
- *Compare as integers,* so leading zeros do not matter.
