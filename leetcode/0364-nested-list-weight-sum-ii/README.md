# 364. Nested List Weight Sum II

**Commonly asked at:** Google

*Note: this is a LeetCode Premium (subscriber-only) problem, not freely accessible on LeetCode. It's included here anyway since it's the natural inverse-weight follow-up to "Nested List Weight Sum" (339).*

You're given a nested list of integers `nestedList`, structured the same way as in problem 339. This time the weight is flipped: an integer at the deepest level gets weight 1, and every level closer to the top gets one more. In other words, an integer's weight is `maxDepth - depth + 1`, where `depth` is its own nesting depth and `maxDepth` is the deepest level containing an integer. Return the sum of every integer times its weight.

**Example 1:**
```
Input: nestedList = [[1,1],2,[1,1]]
Output: 8
Explanation: maxDepth = 2. The four 1's sit at depth 2 (weight 1), the 2 sits at depth 1 (weight 2). 1*1*4 + 2*2 = 4 + 4 = 8
```

**Example 2:**
```
Input: nestedList = [1,[4,[6]]]
Output: 17
Explanation: maxDepth = 3. 1 is at depth 1 (weight 3), 4 is at depth 2 (weight 2), 6 is at depth 3 (weight 1). 1*3 + 4*2 + 6*1 = 3 + 8 + 6 = 17
```

**Constraints:**
- `1 <= nestedList.length <= 50`
- The values of the integers in the nested list are in the range `[0, 100]`
- The maximum depth of any integer is less than or equal to `50`

## Approach

In Python, traverse the structure with one iterator per active list. The stack size gives the current depth. Whenever you encounter an integer, add it to the total, add its value times its depth to a second total, and update the deepest integer depth.

After the traversal, multiply the unweighted total by the deepest integer depth plus one, then subtract the depth-weighted total. This applies the inverse weight to every integer in the sum. Empty branches never update the deepest integer depth. Java and C++ first find the deepest integer, then compute inverse weights in a second traversal.

**Time complexity:** O(n), where n is the total number of integers and list entries.

**Space complexity:** O(d) for the iterator stack, where d is the maximum nesting depth.

## Walkthrough

Use `nestedList = [2, [3, [1]], 4]`. The integers sum to `2 + 3 + 1 + 4 = 10`. Multiplying each by its own depth and summing gives `2 + 6 + 3 + 4 = 15`. The deepest integer is at depth 3, so the method returns `(3 + 1) × 10 - 15 = 25`.

## Common mistakes

- Track the deepest integer even if its value is zero. It still contributes to the depth used to weight shallower integers.
- Count the outer list's integers at depth 1. Descending into a nested list increases the depth by one.
- Update the maximum depth only when you encounter an integer. Empty branches carry no weight.

## Follow-ups

- *Level sums:* keep a running sum of integers found so far and add it to the total for each additional level.
- *Alternative:* compute max depth first, then weight each integer by `max depth - depth + 1`.
