# 398. Random Pick Index

**Commonly asked at:** Amazon, Google

Given an integer array `nums` with possible duplicates, implement `pick(target)` which returns a random index where `nums[index] == target`, with each qualifying index equally likely to be returned.

**Example:**
```
Solution s = new Solution([1,2,3,3,3]);
s.pick(3);  // returns 2, 3, or 4, each with probability 1/3
s.pick(1);  // returns 0 (only index with value 1)
```

## Approach

The array is fixed across queries. Build a map from each value to the list of all its original indices. For a target, choose uniformly from that list. Each occurrence has exactly one slot in the list, so each has probability one over the number of matches.

**Python time complexity:** O(n) to build the map and O(1) expected per pick.
**Python space complexity:** O(n) for the stored positions.

## Walkthrough

For `[1,2,3,3,3]`, value 3 maps to `[2,3,4]`. Each of those three indices has probability 1/3. Value 1 maps to `[0]`, so it always returns zero.

## Common mistakes

- Record all positions. Mapping a value to just one index would always return the same occurrence.
- Return the stored index. The random offset in the list of matches can differ from the original array index.

## Follow-ups

- Reservoir sampling answers a query with one scan and constant working space when storing the index is too expensive.
