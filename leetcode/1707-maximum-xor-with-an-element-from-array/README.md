# 1707. Maximum XOR With an Element From Array

**Commonly asked at:** Google

You're given an array `nums` and a list of queries `queries`, where `queries[i] = [xi, mi]`. For each query, find the maximum value of `xi XOR nums[j]` over every `nums[j]` that is `<= mi`. If no element of `nums` is `<= mi`, the answer for that query is `-1`. Return the answers in the same order as the queries.

**Example 1:**
```
Input: nums = [0,1,2,3,4], queries = [[3,1],[1,3],[5,6]]
Output: [3,3,7]
Explanation: query 0 (x=3, m=1): nums <= 1 are [0,1], best is 3^0=3. query 1 (x=1, m=3): nums <= 3 are [0,1,2,3], best is 1^2=3. query 2 (x=5, m=6): all of nums qualifies, best is 5^2=7.
```

**Example 2:**
```
Input: nums = [5,2,4,6,6,3], queries = [[12,4],[8,1],[6,3]]
Output: [15,-1,5]
Explanation: query 1 has no nums <= 1, so its answer is -1.
```

**Constraints:**
- 1 <= nums.length, queries.length <= 10^5
- queries[i].length == 2
- 0 <= nums[j], xi, mi <= 10^9

## Approach

Answering one query with a single scan is O(n), and doing that for every query is O(n * q) — too slow at 10^5 each. The usual trick for "max XOR with something in a set" is a binary trie over bit representations: insert numbers bit by bit from the most significant bit down, and to find the best XOR partner for `x`, walk the trie greedily always preferring the branch that's the *opposite* bit of `x` at each level (since XOR wants mismatched bits to maximize the result), falling back to the same-bit branch only if the opposite one doesn't exist.

The wrinkle here is the `<= mi` constraint — every query only "sees" a filtered subset of `nums`. Handling that per query with a fresh trie build would be wasteful, so instead process queries offline: sort `nums` ascending, sort the queries by their limit `mi` ascending too, then walk through the queries in that order while incrementally inserting every number `<= mi` into the trie as `mi` grows. Because `mi` only increases as we advance through the sorted query order, once a number has been inserted it stays valid for every later query — nothing ever needs to be removed. If the trie is still empty when a query comes up (no `nums[j] <= mi` yet), its answer is `-1`; otherwise query the trie for the max XOR with `xi` and record the answer at the query's original index before moving on.

Python sorts a separate list of distinct values. Repeated copies of a value cannot increase a maximum XOR, so insert each distinct value once and preserve the order of the caller's input list. The trie width includes the highest bit from both the candidate values and the query operands. A high bit set in a query still contributes to the XOR even when all inserted values have zero in that position.

**Time complexity:** O(n + U log U + q log q + (U + q) * B) expected, for U distinct numbers, q queries, and B trie levels.
**Space complexity:** O(U * B + q) for the trie, distinct numbers, and query storage.

## Walkthrough

```text
Input: nums = [6, 2, 9, 4], queries = [[7, 9], [3, 1], [2, 4]]
Output: [14, -1, 6]
```

1. Sort the numbers to get `[2, 4, 6, 9]`. Process the queries in limit order `1, 4, 9`.
2. At limit `1`, the trie is empty. Store `-1` at index `1`.
3. At limit `4`, insert `2` and `4`. For `x = 2`, the opposite bit at the `4` place leads to `4`, so store `2 ^ 4 = 6` at index `2`.
4. At limit `9`, insert `6` and `9`. For `x = 7`, the opposite bit at the `8` place leads to `9`, so store `7 ^ 9 = 14` at index `0`. Return the stored answers in input order.

## Common mistakes

- Insert values using `nums[idx] <= m` so a value equal to the limit stays eligible.
- Keep the original index of each query when sorting by limit.
- Check that the trie contains a number before following any bit branches.

## Follow-ups

- *Offline queries:* sort queries by limit and insert array values into a binary trie as they become allowed.
- *Query the trie* for the best XOR, or -1 if empty.
