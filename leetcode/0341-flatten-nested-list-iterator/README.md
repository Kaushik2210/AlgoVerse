# 341. Flatten Nested List Iterator

**Commonly asked at:** Google, Meta, LinkedIn

*Note: this is a LeetCode premium (subscriber-only) problem, so it can't be verified against the live judge, but it's implemented and tested against the interface described in the official problem statement below.*

You're given a nested list of integers `nestedList`, where each element is either an integer or a list whose elements may also be integers or other lists (arbitrary depth). Implement an iterator to flatten it: `NestedIterator(nestedList)` initializes the iterator, `next()` returns the next integer, and `hasNext()` returns whether there are more integers left.

**Example 1:**
```
Input: nestedList = [[1,1],2,[1,1]]
Output: [1,1,2,1,1]
Explanation: Flattening the list gives [1,1,2,1,1].
```

**Example 2:**
```
Input: nestedList = [1,[4,[6]]]
Output: [1,4,6]
Explanation: Flattening the list gives [1,4,6].
```

**Constraints:**
- 1 <= nestedList.length <= 1000
- The values of the integers in the nested list is in the range [-10^6, 10^6]

## Approach

Keep one iterator for each active list. Advance the iterator on the top of the stack. On a nested list, push its iterator and continue there. On exhaustion, pop it to resume the parent. This walks left to right and avoids copying siblings.

When `hasNext()` finds an integer, save it in a one-value buffer. Further calls to `hasNext()` reuse that buffered value. `next()` returns and clears the buffer.

**Time complexity:** O(N) across a complete traversal of N integers and sublists, plus O(1) for each extra lookahead call that finds a buffered value or an exhausted iterator.
**Space complexity:** O(D) auxiliary space for nesting depth D.

## Walkthrough

In `[[[],0,[1],[]],2]`, the iterator skips the first empty list, then buffers 0. Two calls to `hasNext()` both return true without consuming 0. The subsequent `next()` calls return 0, 1, and 2 in that order.

## Common mistakes

- Treat zero as a valid buffered value. Use an explicit empty-buffer check.
- Resume the parent iterator when its child finishes.
- Keep a value buffered until `next()` consumes it.

## Follow-ups

- *Lazy approach:* keep a stack of iterators and flatten only inside `hasNext`. Eager flattening costs O(total elements) memory up front.
- *Why `hasNext` does the work:* empty nested lists mean the next integer may be several levels away, so `next` alone cannot know.
