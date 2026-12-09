# 77. Combinations

**Commonly asked at:** Amazon, Meta

Given two integers `n` and `k`, return all possible combinations of `k` distinct numbers chosen from the range `[1, n]`. You can return the answer in any order.

**Example 1:**
```
Input: n = 4, k = 2
Output: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
```

**Example 2:**
```
Input: n = 1, k = 1
Output: [[1]]
```

**Constraints:**
- 1 <= n <= 20
- 1 <= k <= n

## Approach

There's no shortcut around generating every combination — the brute-force idea and the optimal idea are really the same thing: backtracking, just done carefully so you never waste time on a pick you've already tried in a different order.

Build combinations one number at a time, always picking the next number from somewhere after the last one you picked. Keep a running list `combo` and a `start` pointer for where the next candidate can come from. At each call, if `combo` has reached length `k`, it's a complete combination, so save a copy of it. Otherwise, loop `num` from `start` to `n`, add `num` to `combo`, recurse with `start = num + 1` (never look backwards, that's what keeps `[1,2]` from also showing up as `[2,1]`), then pop `num` back off before trying the next candidate. That pop is the backtrack step — it resets the state so the next branch of the loop starts clean.

The `start` parameter is the whole trick: because you only ever move forward through the range, each set of `k` numbers gets generated exactly once, in increasing order, with no duplicate-checking needed.

Python needs `k - len(combo)` more picks. The highest possible next number is `n - needed + 1`, inclusive. After that point too few larger numbers remain to complete the combination.

**Time complexity:** O(k * C(n, k)) — there are C(n, k) combinations, and copying each one into the result costs O(k).

**Space complexity:** O(k) for the recursion depth and the `combo` buffer, not counting the output.

## Walkthrough

Take `n = 4` and `k = 3`. The method first appends 1, then 2, then 3. At length 3 it saves a copy of `[1, 2, 3]`. Back at `[1, 2]`, it pops 3, tries 4, and saves `[1, 2, 4]`.

Returning to `[1]`, try `[1, 3]` to get `[1, 3, 4]`. Python skips `[1, 4]` because there is no room for a third pick. Starting with 2 yields `[2, 3, 4]`, and the root loop skips starts 3 and 4. The result is `[[1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4]]`.

## Common mistakes

- Pass num plus one as the next start to prohibit repeated picks and different orders of the same combination.
- Save a copy at length k so subsequent pops leave the stored combination intact.
- Pop the last choice after every recursive call, including calls that run out of candidates.

## Follow-ups

- *Prune:* stop when the numbers left cannot fill the remaining slots, i.e. when `n - start + 1 < k - len(path)`.
- *Order:* choosing in increasing order with a start index prevents duplicate subsets.
