# 526. Beautiful Arrangement

**Commonly asked at:** Amazon, Google, Microsoft, Bloomberg

Suppose you have `n` integers labeled 1 to `n`. A permutation of these integers, `perm`, is called a beautiful arrangement if for every position `i` (1-indexed), either `perm[i]` is divisible by `i`, or `i` is divisible by `perm[i]`. Given `n`, return the number of beautiful arrangements you can construct.

**Example 1:**
```
Input: n = 2
Output: 2
Explanation: [1,2] works (1%1==0, 2%2==0). [2,1] works (2%1==0, 1 divides... 1%1==0). Both are beautiful.
```

**Example 2:**
```
Input: n = 1
Output: 1
```

**Constraints:**
- 1 <= n <= 15

## Approach

A placement is legal when its value divides the one-based position or the position divides its value. Precompute the legal values for each position as a bitmask, with bit `value - 1` representing that value.

When counting completions, remember the mask of values already used. The number of set bits determines the next position. Java and C++ pass the position along in the recursion while using only the mask as the memo key. The order of the earlier values cannot change which values are still available, so prefixes with the same mask can reuse one completion count. The full mask has one completion: leave the finished arrangement as it is.

**Time complexity:** O(n^2 + n * 2^n). There are at most 2^n masks with up to n transitions apiece.
**Space complexity:** O(2^n) for memoized counts and O(n) for the recursion and allowed masks.

## Walkthrough

With `n = 3`, placing 1 first leaves a single valid completion, `[1,2,3]`. Starting with 2 gives `[2,1,3]`, and starting with 3 gives `[3,2,1]`. The total is 3.

The prefixes `[1,2]` and `[2,1]` have the same used mask, `0b011`. Both need to fill position 3 using only the value 3. The cached result is one completion, and it contributes once for each distinct prefix.

## Common mistakes

- Positions start at one. Bit indices start at zero.
- Check divisibility in both directions and remove already used values from the candidate mask.
- Cache the number of completions. A global visited set would discard distinct prefixes that share a mask.

## Follow-ups

- *Faster than raw backtracking:* use `dp[mask]` where the position being filled is `popcount(mask) + 1`. That is O(2^n * n).
- *Order matters for pruning:* filling positions from the end, or the most constrained numbers first, cuts dead branches early.
