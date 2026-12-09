# 362. Design Hit Counter

**Commonly asked at:** Google, Amazon

*Note: this is a LeetCode Premium (subscriber-only) problem, not freely accessible on LeetCode. It's included here anyway because "sliding window over a stream of timestamps" is a very common systems-flavored interview question.*

Design a hit counter that counts the number of hits received in the past 5 minutes (300 seconds).

- `HitCounter()` — initializes the object.
- `void hit(int timestamp)` — records a hit at `timestamp` (in seconds). Several hits may happen at the same timestamp.
- `int getHits(int timestamp)` — returns the number of hits in the past 5 minutes, i.e. the window `[timestamp - 300 + 1, timestamp]`.

Calls to `hit` and `getHits` are made with `timestamp` monotonically increasing (never decreasing) across all calls.

**Example:**
```
Input:
["HitCounter", "hit", "hit", "hit", "getHits", "hit", "getHits", "getHits"]
[[], [1], [2], [3], [4], [300], [300], [301]]

Output:
[null, null, null, null, 3, null, 4, 3]

Explanation:
HitCounter counter = new HitCounter();
counter.hit(1);         // hit at timestamp 1
counter.hit(2);         // hit at timestamp 2
counter.hit(3);         // hit at timestamp 3
counter.getHits(4);     // get hits at timestamp 4, return 3 (hits at 1,2,3 all within [1,300]... window is [-296,4])
counter.hit(300);       // hit at timestamp 300
counter.getHits(300);   // window is [1,300], all 4 hits count, return 4
counter.getHits(301);   // window is [2,301], hit at 1 is now outside, return 3
```

**Constraints:**
- 1 <= timestamp <= 2 * 10^9
- All calls to hit are made with strictly increasing timestamps
- 0 <= timestamp - last timestamp of hit <= 2 * 10^9
- At most 300 calls total to hit and getHits

**Follow-up:** What if the number of hits per second could be huge? Does your design scale?

## Approach

Keep one queue entry for each timestamp still in the window, storing its number of hits. Calls arrive in time order, so a hit at the last timestamp increments the last entry. Maintain a total across all entries.

Expire old timestamps on either operation. Each entry expires when its timestamp is at most `timestamp - 300`. Subtract the entire entry's hit count on removal.

**Time complexity:** O(1) amortized per call.
**Space complexity:** O(300) entries, independent of how many hits arrive in one second.

## Walkthrough

Record hits at `10,11,12`. Queries at 309, 310, and 312 return `3,2,0`. At time 310, timestamp 10 is exactly 300 seconds old and expires. A second hit at time 11 before those queries would add one to the first two answers and leave the final answer zero.

## Common mistakes

- Expire hits exactly 300 seconds old.
- Subtract all hits at an expired timestamp.
- Prune during writes as well as reads so a long sequence of writes cannot grow an expired backlog.

## Follow-ups

- *Fixed 300 buckets:* use `timestamp % 300` plus the stored timestamp to detect a stale slot. Memory is constant.
- *High traffic:* a queue that stores one entry per hit grows with traffic, so prefer buckets.
