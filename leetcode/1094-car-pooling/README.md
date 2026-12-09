# 1094. Car Pooling

**Commonly asked at:** Amazon, Google

There's a car with `capacity` empty seats that only ever drives east (in one direction, never turns around). You're given `trips`, where `trips[i] = [numPassengers, from, to]` means that trip picks up `numPassengers` at location `from` and drops them off at location `to`. Return `true` if it's possible to pick up and drop off all passengers for all the given trips without the car's passenger count ever exceeding `capacity`.

**Example 1:**
```
Input: trips = [[2,1,5],[3,3,7]], capacity = 4
Output: false
Explanation: Between mile 3 and 5, both trips overlap, adding 2 + 3 = 5 passengers, which exceeds capacity 4.
```

**Example 2:**
```
Input: trips = [[2,1,5],[3,3,7]], capacity = 5
Output: true
```

**Constraints:**
- 1 <= trips.length <= 1000
- trips[i].length == 3
- 1 <= numPassengers <= 100
- 0 <= from < to <= 1000
- 1 <= capacity <= 10^5

## Approach

Store passenger changes only at stops that have pickups or drop-offs. Add the pickup count and subtract the drop-off count at the respective stops. Apply the net change at each stop in increasing order. Occupancy is constant between stops, so checking those endpoints is enough.

**Python time complexity:** O(n + U log U) for n trips and U distinct stops.
**Python space complexity:** O(U), independent of the distance between stops.

## Walkthrough

For `[[3,1,5],[2,5,7],[1,3,6]]`, occupancy at stops 1, 3, 5, 6, and 7 is respectively `3,4,3,2,0`. At 5, three leave and two board. Capacity four suffices.

## Common mistakes

- Combine pickups and drop-offs at the same stop before checking capacity.
- Reject a count only if it exceeds capacity.

## Follow-ups

- *Add passengers at pickup and subtract at drop-off;* sweep the running total and compare with capacity.
- *Same trick as* Range Addition.
