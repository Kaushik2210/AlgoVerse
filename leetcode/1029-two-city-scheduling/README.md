# 1029. Two City Scheduling

**Commonly asked at:** Amazon, Google

There are `2n` people, and each person `i` costs `costs[i][0]` to fly to city A or `costs[i][1]` to fly to city B. Find the minimum total cost to fly every person to one of the two cities, such that exactly `n` people arrive in each city.

**Example 1:**
```
Input: costs = [[10,20],[30,200],[400,50],[30,20]]
Output: 110
Explanation: send persons 0 and 1 to city A for 10 + 30 = 40,
and persons 2 and 3 to city B for 50 + 20 = 70, total 110.
```

**Example 2:**
```
Input: costs = [[259,770],[448,54],[926,667],[184,139],[840,118],[577,469]]
Output: 1859
```

**Constraints:**
- 2n == costs.length
- 2 <= costs.length <= 100
- costs.length is even
- 1 <= costs[i][0], costs[i][1] <= 1000

## Approach

Start with the cost of sending everyone to B. Moving one person from B to A changes the total by `a - b`. Exactly half must move, so choose the smallest half of those signed changes. Sorting the changes preserves the input cost pairs.

**Time complexity:** O(n log n).
**Space complexity:** O(n) for the signed changes.

## Walkthrough

For `[[20,21],[40,100],[50,3],[10,12]]`, the B-only baseline is `21 + 100 + 3 + 12 = 136`. The changes are `-1,-60,47,-2`. Choose `-60` and `-2`, giving `136 - 62 = 74`.

## Common mistakes

- Compare the difference between cities, since the B fare is the baseline.
- Choose exactly half the changes, even if some chosen changes are positive.

## Follow-ups

- *Sort by `costA - costB`;* send the first half to A and the rest to B.
- *Why it works:* the difference measures how much cheaper A is for each person.
