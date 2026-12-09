# 904. Fruit Into Baskets

**Commonly asked at:** Google, Amazon

You're walking along a row of fruit trees, given as `fruits` where `fruits[i]` is the type of fruit at tree `i`. You have exactly 2 baskets, and each basket can only hold a single type of fruit — there's no limit on the amount of fruit each basket can hold. Starting from any tree you like, you must pick exactly one fruit from every tree while moving to the right, stopping once you'd have to put a fruit into a basket it doesn't fit in. Return the maximum number of fruits you can pick.

**Example 1:**
```
Input: fruits = [1,2,1]
Output: 3
Explanation: We can pick all 3 trees, using two baskets for types 1 and 2.
```

**Example 2:**
```
Input: fruits = [0,1,2,2]
Output: 3
Explanation: We can pick trees [1,2,2], using baskets for types 1 and 2.
```

**Example 3:**
```
Input: fruits = [1,2,3,2,2]
Output: 4
Explanation: We can pick trees [2,3,2,2], using baskets for types 2 and 3.
```

**Constraints:**
- 1 <= fruits.length <= 10^5
- 0 <= fruits[i] < fruits.length

## Approach

Track the longest suffix containing at most two fruit types. Keep its two types and the length of the trailing run of the latest type. A fruit matching either type extends the current suffix. When a third type appears, only the trailing run can remain alongside the new type. Start the new suffix with that run plus the new fruit.

**Time complexity:** O(n), with one pass.
**Space complexity:** O(1), with no need to reread earlier fruit.

## Walkthrough

For `[1,2,1,3,3,2,2]`, the suffix has length three after the first three fruit. The first 3 keeps only the final 1, giving `[1,3]`. Another 3 makes the trailing run length two. The next 2 keeps both 3s and starts `[3,3,2]`. The last 2 makes the best length four.

## Common mistakes

- Remember the full trailing run. Keeping only one copy would lose the window `[3,3,2,2]`.
- Update the stored latest type only after deciding whether the new fruit can extend the window.

## Follow-ups

- *It is "longest subarray with at most two distinct values."*
- *Generalizes* to Longest Substring with At Most K Distinct Characters.
