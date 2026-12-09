# 123. Best Time to Buy and Sell Stock III

**Commonly asked at:** Amazon

Given an array `prices` where `prices[i]` is the price of a stock on day `i`, find the maximum profit achievable with **at most two transactions**. A transaction is one buy followed by one sell, and you must sell before you buy again (you can't hold more than one share at a time).

**Example 1:**
```
Input: prices = [3,3,5,0,0,3,1,4]
Output: 6
Explanation: Buy on day 4 (price = 0), sell on day 6 (price = 3), profit = 3.
             Then buy on day 7 (price = 1), sell on day 8 (price = 4), profit = 3.
             Total profit = 6.
```

**Example 2:**
```
Input: prices = [1,2,3,4,5]
Output: 4
Explanation: Buy on day 1, sell on day 5, profit = 4. Only one transaction is needed/possible for max profit.
```

**Example 3:**
```
Input: prices = [7,6,4,3,1]
Output: 0
Explanation: Prices only fall, no profitable transaction exists.
```

**Constraints:**
- 1 <= prices.length <= 10^5
- 0 <= prices[i] <= 10^5

## Approach

The brute-force idea — try every pair of non-overlapping buy/sell intervals — is O(n^2) or worse and doesn't scale to n = 10^5.

Instead, track **four running states** in a single left-to-right pass, each representing the best profit achievable so far under that state:

- `buy1`: max profit after buying once (i.e. `-price`, the least money "spent" so far, tracked as a negative running max).
- `sell1`: max profit after completing the first buy-sell pair.
- `buy2`: max profit after buying a second time, funded by profit already banked from the first sale.
- `sell2`: max profit after completing the second buy-sell pair — this is the final answer.

Initialize `buy1 = buy2 = -infinity` (or `-prices[0]`) and `sell1 = sell2 = 0`. For each price `p`, update from `buy1` through `sell2`. Each state keeps its previous best or uses the preceding state as already updated for that price.

```
buy1  = max(buy1, -p)
sell1 = max(sell1, buy1 + p)
buy2  = max(buy2, sell1 - p)
sell2 = max(sell2, buy2 + p)
```

The key insight is that `buy2` folds in `sell1`'s profit as its "budget," so the second transaction is automatically constrained to start after the first one closes — no explicit day-splitting or interval search needed. The running maximum for `sell2` also covers zero or one profitable transactions. A buy and sell at the same price adds zero profit.

The answer is `sell2` (it's initialized to 0 and can never go negative, so an all-declining array correctly yields 0).

**Time complexity:** O(n) — one pass, constant work per day.

**Space complexity:** O(1) — four scalar variables.

## Walkthrough

Use `prices = [2, 6, 1, 4, 2, 7]`. At price `2`, both buy states become `-2` and both sell states are zero. At `6`, `sell1` and `sell2` become `4`.

At price `1`, `buy1` improves to `-1`, and `buy2` becomes `4 - 1 = 3`. At `4`, that second buy state raises `sell2` to `7`. The next price of `2` leaves all four states unchanged. At the final `7`, `sell1` rises to `6`, `buy2` stays at `3`, and `sell2` rises to `10`.

The method returns `10`, from buying at `2` and selling at `6`, then buying at `1` and selling at `7`.

## Common mistakes

- Track both buy states as cash balances after paying the current price. The second balance includes the first sale's profit.
- Preserve the previous best in every `max` update so a later price cannot erase an earlier opportunity.
- Return `sell2` so the final balance represents completed transactions.

## Follow-ups

- *Four running values:* after first buy, first sell, second buy, second sell.
- *Generalizes* to k transactions with arrays of length k.
