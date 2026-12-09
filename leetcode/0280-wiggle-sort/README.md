# 280. Wiggle Sort

**Commonly asked at:** Google

*Note: this is a LeetCode premium (subscriber-only) problem, so it can't be verified against the live judge, but it's implemented and tested against the interface described in the official problem statement below.*

Given an unsorted array `nums`, reorder it in place so that `nums[0] <= nums[1] >= nums[2] <= nums[3] >= nums[4] ...` (alternating "valley, peak, valley, peak"). Multiple valid answers may exist; any one is accepted.

**Example 1:**
```
Input: nums = [3,5,2,1,6,4]
Output: [3,5,1,6,2,4] (one valid wiggle ordering; others are also accepted)
```

**Example 2:**
```
Input: nums = [6,6,5,6,3,8]
Output: [6,6,5,6,3,8] (already satisfies the wiggle property)
```

## Approach

Fully sorting the array first (O(n log n)) and then interleaving values from the two halves works but does more work than necessary — the wiggle property doesn't require global order, only that each adjacent pair alternates the right way, so it can be achieved with a single linear pass.

Walk through the array comparing each element to its neighbor and fixing violations on the spot: at an even index `i` (0-indexed), the required relation is `nums[i] <= nums[i+1]`; at an odd index, it's `nums[i] >= nums[i+1]`. Whenever the actual relation is backwards, swap `nums[i]` and `nums[i+1]` — the swap can change the values in the preceding comparison too, but it preserves that comparison. A valley gets smaller and a peak gets larger, so either change keeps the preceding inequality true.

So the algorithm is simply: for each `i` from `0` to `n - 2`, check whether the expected relation (`<=` for even `i`, `>=` for odd `i`) holds between `nums[i]` and `nums[i+1]`; if not, swap them. One pass, in place, no sorting needed.

**Time complexity:** O(n) — a single linear pass with constant work per element.

**Space complexity:** O(1) — swaps happen in place.

## Walkthrough

Start with `nums = [4, 1, 3, 2]`. At index 0, `4 > 1` violates the valley comparison, so the swap gives `[1, 4, 3, 2]`. At index 1, `4 >= 3` already holds. At index 2, `3 > 2` triggers a second swap. The array ends as `[1, 4, 2, 3]`, with `1 <= 4 >= 2 <= 3`.

## Common mistakes

- Use the left index of each adjacent pair to choose the comparison direction.
- Swap only on a strict violation so equal neighbors remain valid.
- Read the final order from the input array after the call.

## Follow-ups

- *One pass:* at each index, swap with the previous element if the pair is in the wrong order for that parity.
- *Swapping preserves* the earlier relationship.
