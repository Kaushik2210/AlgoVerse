# 93. Restore IP Addresses

**Commonly asked at:** Amazon, Meta

You're given a string `s` made only of digits. Return every way it can be split into a
valid IPv4 address — four dot-separated segments where each segment is:

- Between 1 and 3 digits long
- A value from 0 to 255
- Never has a leading zero, unless the segment is literally the single digit `"0"`

**Example**

```
Input: s = "25525511135"
Output: ["255.255.11.135", "255.255.111.35"]
```

## Brute force

You could try every possible way of placing 3 "cut points" among the digits (there are
at most `n-1` choose `3` ways), then check if the resulting 4 segments are all valid.
Works, but it wastes time building and checking splits that were doomed from the first
segment onward.

## Approach

Backtrack with the current digit position and remaining segment count. Reject a state with too few digits to give every segment one digit or too many to give every segment at most three. Try only segment widths that leave enough digits for the later segments. A segment starting with zero must have length one. Stop accepting longer widths once the value exceeds 255.

## Complexity

- **Time:** O(1) in the sense that a string can only be so long before it stops having
  any valid splits at all (max useful length is 12 digits), but thinking of it as
  branching: each of the 4 segments only ever tries 3 possible lengths, so it's
  bounded by a small constant — roughly O(3^4) branches explored in the worst case.
- **Space:** O(1) extra beyond the output itself (a handful of segments on the
  recursion stack at any time), plus whatever space the result list itself needs.

## Walkthrough

For `"12005"`, choosing `1` then `2` leaves `"005"` for two segments. A leading zero must stand alone, leaving `"05"` as the last segment, which is invalid. Choosing `1` then `20` leaves `0` and `5`, producing `"1.20.0.5"`.

Starting with `12` leaves `0,0,5`, producing `"12.0.0.5"`. A first segment of length three is skipped because it would leave only two digits for three segments.

## Common mistakes

- Allow the single digit 0 and reject every longer segment that starts with 0.
- Check the numeric value against 255 even for segments with three digits.
- Save a candidate only when it has four segments and the start index has reached the end of the string.

## Follow-ups

- *Segment rules:* 1 to 3 digits, value at most 255, and no leading zero unless the segment is exactly "0".
- *Prune by length:* with the number of segments left, the remaining characters must fit between 1 and 3 per segment.
