# 739. Daily Temperatures

**Commonly asked at:** Amazon, Facebook, Google

Given an array `temperatures` representing daily temperatures, return an array `answer` where `answer[i]` is the number of days you'd have to wait after day `i` to get a warmer temperature. If there's no future day with a warmer temperature, put `0` instead.

**Example 1:**
```
Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
```

**Example 2:**
```
Input: temperatures = [30,40,50,60]
Output: [1,1,1,0]
```

**Example 3:**
```
Input: temperatures = [30,60,90]
Output: [1,1,0]
```

**Constraints:**
- 1 <= temperatures.length <= 10^5
- 30 <= temperatures[i] <= 100

## Approach

Work backward. When the current temperature is at least as high as every temperature to its right, its answer is zero. Otherwise a warmer day exists.

Start with tomorrow. If tomorrow is too cool, jump to its known next warmer day. Every skipped day was at or below the temperature of the day you jumped from, so none can be warm enough. Continue until finding the first strictly warmer day. These jumps discard the same candidates a right-to-left monotonic stack would pop.

**Time complexity:** O(n) amortized over the scan and jumps.
**Space complexity:** O(1) auxiliary space beyond the answer.

## Walkthrough

For `[73,74,75,71,69,72,76,73]`, 76 has no warmer day. At 69, the next day at 72 is warmer. At 71, tomorrow is 69, so use its saved one-day jump to reach 72 and record a wait of two. At 75, the jumps from 71 to 72 and then 76 produce a wait of four.

## Common mistakes

- An equal temperature is too cool for this query.
- Detect days with no warmer successor before following jumps. Their zero waits would never advance the search.

## Follow-ups

- *Stack version:* keep indices of days still waiting for a warmer day. When today is warmer, pop and record the gap.
- *Related problems:* Next Greater Element I and II use the same stack with different traversal rules.
