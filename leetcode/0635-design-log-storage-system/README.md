# 635. Design Log Storage System

**Commonly asked at:** Amazon, Apple, Snap, Snowflake

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-worked test cases at multiple granularities.

Design a log storage system that stores logs by `(id, timestamp)` and can retrieve log ids within a time range at a given precision:

- `LogSystem()` — initializes the object.
- `void put(int id, String timestamp)` — stores a log with the given id and timestamp, formatted `"Year:Month:Day:Hour:Minute:Second"` (e.g. `"2017:01:01:23:59:59"`).
- `List<Integer> retrieve(String start, String end, String granularity)` — returns the ids of every log whose timestamp falls within `[start, end]` inclusive, where `granularity` (one of `"Year"`, `"Month"`, `"Day"`, `"Hour"`, `"Minute"`, `"Second"`) says how precise the comparison should be — anything finer than the given granularity is ignored entirely, as if it were rounded away.

**Example:**
```
Input:
["LogSystem", "put", "put", "put", "retrieve", "retrieve"]
[[], [1, "2017:01:01:23:59:59"], [2, "2017:01:01:22:59:59"], [3, "2016:01:01:00:00:00"],
 ["2016:01:01:01:01:01", "2017:01:01:23:00:00", "Year"],
 ["2016:01:01:01:01:01", "2017:01:01:23:00:00", "Hour"]]

Output:
[null, null, null, null, [1, 2, 3], [1, 2]]

Explanation:
LogSystem logSystem = new LogSystem();
logSystem.put(1, "2017:01:01:23:59:59");
logSystem.put(2, "2017:01:01:22:59:59");
logSystem.put(3, "2016:01:01:00:00:00");

// granularity "Year" only compares the year field, so the whole range 2016-2017 matches all three
logSystem.retrieve("2016:01:01:01:01:01", "2017:01:01:23:00:00", "Year");  // [1, 2, 3]

// granularity "Hour" compares year:month:day:hour -- log 3 is 2016:01:01:00, which is
// earlier than the start bound's 2016:01:01:01, so it falls out of range
logSystem.retrieve("2016:01:01:01:01:01", "2017:01:01:23:00:00", "Hour"); // [1, 2]
```

**Constraints:**
- 1 <= id <= 500
- 2000 <= Year <= 2017
- 1 <= Month <= 12
- 1 <= Day <= 28 (the month has valid dates)
- 0 <= Hour <= 23
- 0 <= Minute, Second <= 59
- granularity is one of "Year", "Month", "Day", "Hour", "Minute", or "Second"
- At most 500 calls total will be made to `put` and `retrieve`

## Approach

The timestamp fields are fixed-width, zero-padded, and ordered from largest unit to smallest. That makes ordinary string order agree with chronological order. Compare only the prefix through the requested field, including both bounds. For example, day granularity compares the first ten characters, `YYYY:MM:DD`.

Python saves the original timestamp string at insertion and compares prefixes directly during retrieval. A scan is sufficient for at most 500 calls. It also returns matching IDs in insertion order.

**Time complexity:** O(1) for `put` and O(n) for `retrieve`, with fixed-width timestamps and n saved entries.
**Space complexity:** O(n) for the stored logs, excluding results.

## Walkthrough

```
granularity "Day"
start  2016:01:01:23:59:59  ->  2016:01:01
log    2016:01:01:00:00:00  ->  2016:01:01   included
```

## Common mistakes

- Truncate the start, the end and each log to the same precision.
- Both ends are inclusive.

## Follow-ups

- *Many logs:* keep them sorted by timestamp and binary search the range.
