# 881. Boats to Save People

**Commonly asked at:** Amazon, Google

Given an array `people` where `people[i]` is a person's weight, and a weight `limit` per boat, find the minimum number of boats needed to carry everyone to shore. Each boat carries at most two people, as long as their combined weight doesn't exceed `limit`.

**Example 1:**
```
Input: people = [1,2], limit = 3
Output: 1
Explanation: both fit on one boat (1 + 2 = 3).
```

**Example 2:**
```
Input: people = [3,2,2,1], limit = 3
Output: 3
Explanation: (1,2), (2), (3)
```

**Constraints:**
- 1 <= people.length <= 5 * 10^4
- 1 <= people[i] <= limit <= 3 * 10^4

## Approach

Give the heaviest remaining person a boat. Pair them with the lightest remaining person when possible. If even that pair exceeds the limit, the heaviest must go alone. When the pair fits, an exchange with the lightest can preserve the number of pairs in an optimal assignment, since any partner of the heaviest can also fit with a lighter person.

If the two heaviest remaining people can share, every remaining pairing fits. Return the number of boats already assigned plus half the remaining count rounded up. Sort a copy to keep the input unchanged.

**Time complexity:** O(n log n).
**Space complexity:** O(n) for the sorted copy.

## Walkthrough

For `[1,2,3,4,4]` and limit 5, pair 4 with 1 first. The next 4 must go alone because it cannot share with 2. The remaining pair `2,3` fits, for a total of three boats.

## Common mistakes

- Move the light pointer only when the lightest person boards.
- A weight sum equal to the limit is allowed.
- Round up if the final freely pairable group has odd size.

## Follow-ups

- *Sort and use two pointers:* if the lightest fits with the heaviest, send both. Otherwise the heaviest goes alone.
- *Boat limit of two people* is what makes this greedy correct.
