# 1431. Kids With the Greatest Number of Candies

**Commonly asked at:** Amazon

There are kids with candies, given as `candies`, and an extra amount `extraCandies`. For each kid, check whether giving that kid all `extraCandies` would make them have the greatest number of candies among all the kids (ties count). Return a boolean array with the answer for each kid.

**Example 1:**
```
Input: candies = [2,3,5,1,3], extraCandies = 3
Output: [true,true,true,false,true]
Explanation: The max is 5. Every kid except the one with 1 candy reaches >= 5 after adding 3.
```

**Example 2:**
```
Input: candies = [4,2,1,1,2], extraCandies = 1
Output: [true,false,false,false,false]
```

**Example 3:**
```
Input: candies = [12,1,12], extraCandies = 10
Output: [true,false,true]
```

**Constraints:**
- 2 <= candies.length <= 100
- 1 <= candies[i] <= 100
- 1 <= extraCandies <= 50

## Approach

The only thing that matters is the current maximum, computed once up front — it doesn't change based on any individual kid's decision, since every kid is evaluated independently and hypothetically ("if THIS kid got the extra candies"). So find `max(candies)` in one pass, then for each kid check whether `candies[i] + extraCandies >= greatest`.

**Time complexity:** O(n) — one pass to find the max, one pass to build the answer.

**Space complexity:** O(n) for the output array (O(1) extra beyond that).

## Walkthrough

1. Use `candies = [6, 2, 8, 4]` and `extraCandies = 2`.
2. Find the original maximum of `8`.
3. Give each kid the extra candies in a separate trial. The hypothetical totals in input order are `[8, 4, 10, 6]`.
4. The first kid ties the maximum and the third exceeds it. The output is `[true, false, true, false]`.

## Common mistakes

- Use `>=` so a kid who ties the original maximum qualifies.
- Compute the maximum from the original counts and reuse it for every trial.
- Append one decision per kid in the original order.

## Follow-ups

- *Precompute the maximum,* then check `candies[i] + extra >= max`.
- *No sorting needed.*
