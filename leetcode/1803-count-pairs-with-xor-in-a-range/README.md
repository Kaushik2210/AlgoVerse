# 1803. Count Pairs With XOR in a Range

You're given an integer array `nums` and two integers `low` and `high`. Return the number of pairs `(i, j)` with `0 <= i < j < nums.length` such that `low <= (nums[i] XOR nums[j]) <= high`.

**Example 1:**
```
Input: nums = [1, 4, 2, 7], low = 2, high = 6
Output: 6
Explanation: All pairs (0,1), (0,2), (0,3), (1,2), (2,3), (1,3) have a XOR value within the range.
```

**Example 2:**
```
Input: nums = [9, 8, 4, 2, 1], low = 5, high = 14
Output: 8
```

**Constraints:**
- 1 <= nums.length <= 2 * 10^4
- 1 <= nums[i] <= 2 * 10^4
- 1 <= low <= high <= 2 * 10^4

## Approach

Checking every pair directly is O(n^2), which is too slow at n up to 2*10^4 (up to ~2*10^8 pairs). Counting "XOR in range" is awkward directly, but counting "XOR less than some limit" is a much friendlier shape and it decomposes the range trick: pairs with `low <= xor <= high` is exactly `(pairs with xor < high + 1) - (pairs with xor < low)`.

So the real subproblem is: given a growing set of numbers, count pairs with `xor < limit` efficiently. Do this by inserting numbers one at a time into a binary trie (each number's bits from most significant to least), where every trie node tracks how many numbers currently pass through it. Before inserting a new number `num`, walk the trie alongside the bits of `limit`:

- At each bit position, look at `num`'s bit and `limit`'s bit.
- If `limit`'s bit is 1: taking the trie branch matching `num`'s bit makes that XOR position 0, which is already less than 1 regardless of what comes after — so every number already sitting under that branch contributes to the count immediately. Then continue walking down the *other* branch (the one that keeps the XOR bit equal to `limit`'s bit, i.e. still tied), since equality has to keep holding for the comparison to still be undecided.
- If `limit`'s bit is 0: the XOR bit must also be 0 to have any chance of staying under `limit`, so just continue down the branch matching `num`'s bit — no count is added yet since it's still tied.

Query both thresholds against the same trie, add the difference to the total, and insert the current number once. This way only earlier indices contribute to either query. Set the bit width from both the maximum number and `high + 1`, because increasing an inclusive bound can introduce a new high bit.

**Time complexity:** O(n * B), with two threshold queries and one insertion per value for bit width B.
**Space complexity:** O(n * B) for the trie in the worst case.

## Walkthrough

Let `nums = [1,1,2,3]` and use the inclusive range `[1,2]`. Query before inserting each number so it only pairs with earlier indices.

```text
new value    XORs with earlier values    new pairs in range
1            []                          0
1            [0]                         0
2            [3,3]                       0
3            [2,2,1]                     3
```

The strict count below 3 is 4, and the strict count below 1 is 1. Their difference is 3. On the final query, both copies of 1 contribute because they are at different indices.

## Common mistakes

- Use `lessThan(high + 1) - lessThan(low)`. Using `lessThan(high)` drops pairs equal to the upper bound.
- Keep a count at each trie node. Storing only whether a branch exists loses duplicate values and prevents counting a whole subtree at once.

## Follow-ups

- *Count pairs with XOR below a bound,* using a binary trie. The answer is `count(high + 1) - count(low)`.
- *Insert numbers as you go* so each pair is counted once.
