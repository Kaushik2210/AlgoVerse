# 1649. Create Sorted Array through Instructions

> **Note:** Solved and verified independently against hand-built test cases.

You're given an integer array `instructions`. You build another array one element at a time by inserting `instructions[i]` into it in order, always keeping it sorted (like an insertion sort). The cost of inserting `instructions[i]` is `min(count of currently-inserted elements strictly less than instructions[i], count of currently-inserted elements strictly greater than instructions[i])`. Return the total cost of inserting every element, modulo 10^9 + 7.

**Example 1:**
```
Input: instructions = [1,5,6,2]
Output: 1
Explanation: insert 1 (cost 0) -> [1]. insert 5 (cost 0) -> [1,5]. insert 6 (cost 0) -> [1,5,6]. insert 2: less=1 (just "1"), greater=2 ("5","6"), cost=min(1,2)=1 -> total 1.
```

**Example 2:**
```
Input: instructions = [1,2,3,6,5,4]
Output: 3
```

**Constraints:**
- 1 <= instructions.length <= 10^5
- 1 <= instructions[i] <= 10^5

## Approach

For each insertion, count how many earlier values are strictly smaller and strictly greater. A Fenwick tree answers both questions with prefix counts.

Python first compresses the distinct values into increasing ranks starting at 1. Ranks preserve order and equality. A large gap between values takes no extra entries in the tree. For an incoming value of rank `r` and `i` earlier insertions, query ranks through `r - 1` for the smaller count. Subtract the prefix through `r` from `i` for the greater count. Add the smaller of the two costs, then increment the frequency at rank `r`.

**Time complexity:** O(n log(U + 1)) for n instructions and U distinct values, including sorting the distinct values.
**Space complexity:** O(U) for the rank map and Fenwick tree.

## Walkthrough

Use `instructions = [5, 2, 4, 4, 3]`.

1. Insert `5` into the empty array for cost `0`. Insert `2` for cost `0` because there are no smaller values. The array is now `[2, 5]`.
2. Insert the first `4` with one smaller and one greater value. The cost is `1` and the array is `[2, 4, 5]`.
3. Insert the second `4`. The counts are still one smaller and one greater, so the cost is `1` and the array is `[2, 4, 4, 5]`.
4. Insert `3` with one smaller and three greater values. The cost is `1` and the array is `[2, 3, 4, 4, 5]`.

The output is `0 + 0 + 1 + 1 + 1 = 3`.

## Common mistakes

- Query through `rank - 1` for the strictly smaller count. Subtract the prefix through `rank` to get the strictly greater count.

- Add one occurrence to the tree after computing the current cost. Every duplicate still needs its own update.

## Follow-ups

- *Fenwick tree over values:* the cost is the smaller of the count of strictly smaller and strictly greater elements.
- *Take the modulus* on the total.
