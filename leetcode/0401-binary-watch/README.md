# 401. Binary Watch

**Commonly asked at:** Google

A binary watch has 4 LEDs on top representing the hours (0-11) and 6 LEDs on the bottom representing the minutes (0-59). Each LED is either on or off, and the value shown is the sum of the powers of 2 for the LEDs that are lit. Given an integer `turnedOn`, the number of LEDs that are currently on, return all possible times the watch could be showing, in any order. A valid time has hours in `[0, 11]` and minutes in `[0, 59]`, and minutes must be shown with two digits (zero-padded).

**Example 1:**
```
Input: turnedOn = 1
Output: ["0:01","0:02","0:04","0:08","0:16","0:32","1:00","2:00","4:00","8:00"]
```

**Example 2:**
```
Input: turnedOn = 9
Output: []
```

**Constraints:**
- 0 <= turnedOn <= 10

## Approach

There are only 12 possible hour values and 60 possible minute values, so brute force over the full space is cheap: just try every hour 0-11 and every minute 0-59, count the number of 1 bits across both, and keep the combination if that count equals `turnedOn`.

Python uses `int.bit_count()` to count set bits directly. Compute the hour's count once outside the minute loop. A time qualifies when the two counts add up to the requested number of LEDs.

**Time complexity:** O(12 * 60) = O(1), a fixed small constant regardless of input.

**Space complexity:** O(1) auxiliary beyond the output list, whose size is bounded by the fixed search space.

## Walkthrough

With two LEDs on, consider some ways to distribute them between the hour and minute values.

```text
time     hour bits on    minute bits on    valid?
3:00     2               0                 yes
2:04     1               1                 yes
0:09     0               2                 yes
12:00    2               0                 no, hour is out of range
```

The algorithm enumerates only hours 0 through 11 and minutes 0 through 59. It returns 44 times with two lit LEDs. For instance, `2:04` uses the hour's 2 bit and the minute's 4 bit.

## Common mistakes

- Require valid hour and minute values as well as the right number of set bits.
- Pad minutes to two digits. The hour is shown without a leading zero.

## Follow-ups

- *Brute force all times:* include a time if the combined bit count of hour and minute equals `turnedOn`.
- *Formatting:* minutes need a leading zero when below 10.
