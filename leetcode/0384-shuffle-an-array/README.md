# 384. Shuffle an Array

**Commonly asked at:** Amazon, Google

Design an algorithm to shuffle an array of unique numbers, uniformly at random over all possible permutations. Implement `Solution(nums)` (store the original), `reset()` (return the original configuration), and `shuffle()` (return a random shuffle, each permutation equally likely).

**Example:**
```
Solution s = new Solution([1,2,3]);
s.shuffle();  // returns a random permutation, e.g. [3,1,2]
s.reset();    // returns [1,2,3]
s.shuffle();  // returns another random permutation
```

## Approach

A naive shuffle — repeatedly pick a random index and swap it to the front, without tracking which indices have already been placed — can produce a biased distribution where some permutations are more likely than others. Getting a truly uniform shuffle requires being careful about which positions are still "up for grabs" at each step.

The **Fisher-Yates (Knuth) shuffle** does this correctly in one linear pass: walk the array from the last index down to the first (or first up to last, either direction works symmetrically), and at each position `i`, pick a uniformly random index `j` from the *remaining unshuffled range* (`0` to `i` inclusive, if walking backwards) and swap `nums[i]` with `nums[j]`. Because each element is placed into its final position by a swap with a uniformly random choice among all positions not yet finalized, every permutation of n elements is equally likely — this is a well-known proof by induction on the number of elements placed.

The key correctness detail that separates this from a buggy shuffle: the random index `j` at step `i` must be drawn from `[0, i]` (inclusive of the current position, shrinking the range as the walk progresses), not from the full array range every time — sampling from the full range every time is exactly the kind of subtle bug that breaks uniformity.

`reset()` just returns a copy of the original array stored at construction time. `shuffle()` runs Fisher-Yates on a fresh copy of that original each time (so repeated shuffles don't compound on a previous shuffle's result) and returns it.

**Time complexity:** O(n) for both `shuffle()` and `reset()`.

**Space complexity:** O(n) to store the original array and the working copy.

## Walkthrough

Create `Solution([8, 3, 5])`. In one possible call to `shuffle()`, the draw for `i = 2` is `j = 0`, giving `[5, 3, 8]`. For `i = 1`, the draw is `j = 1`, leaving the array as it is. The call returns `[5, 3, 8]`. Calling `reset()` next copies the saved original and returns `[8, 3, 5]`.

## Common mistakes

- Draw from the inclusive range `[0, i]` to allow the current value to stay in place.
- Shrink the range on each iteration so finalized positions stay fixed.
- Keep the stored original separate from the working array used by `shuffle()` and `reset()`.

## Follow-ups

- *Fisher-Yates:* for each position, swap with a uniformly random position at or after it. This gives each permutation probability 1/n!.
- *Common bug:* swapping with any index in the array each time produces a biased result.
