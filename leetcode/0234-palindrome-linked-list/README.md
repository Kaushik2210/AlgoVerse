# 234. Palindrome Linked List

**Commonly asked at:** Amazon, Meta, Microsoft

Given the head of a singly linked list, determine whether it's a palindrome.

**Example 1:**
```
Input: head = [1,2,2,1]
Output: true
```

**Example 2:**
```
Input: head = [1,2]
Output: false
```

**Constraints:**
- The number of nodes is in the range [1, 10^5]
- 0 <= Node.val <= 9

## Approach

Copying every value into an array and checking it against its reverse works and is simple, but it costs O(n) extra space. Getting to O(1) extra space (beyond the traversal pointers) means reusing the list's own structure instead of a separate copy.

The plan: find the middle of the list with the classic slow/fast pointer trick (fast moves two steps for every one the slow pointer takes, so when fast runs out, slow is at the midpoint). Then reverse the second half of the list in place, the same way you'd reverse any linked list. Now there are two halves starting from the original head and from the new reversed-half head, both running toward the middle — walk them together and compare values; any mismatch means it's not a palindrome. Since the second half was physically reversed, walking it forward reads the original list's back half in reverse order, which is exactly what's needed to compare against the front half.

Python saves the reversed half's head before comparing. On a mismatch, it records `False` and stops comparing. It reverses that half again before returning either result. The prefix still points to the original midpoint, so reversing back restores every original link. The Java and C++ variants leave the second half reversed.

**Time complexity:** O(n) — finding the middle, reversing and restoring the second half, and comparing each take linear time.

**Space complexity:** O(1) — only a constant number of pointers, no extra data structure.

## Walkthrough

```
1,2,2,1
middle              second 2
reverse from there  1,2
compare             1=1, 2=2   -> true
```

## Common mistakes

- Stop when the reversed half runs out of nodes. In an odd-length list, the middle node is compared with itself.
- In Python, keep the reversed head separate from the comparison pointer so both outcomes can restore the links.

## Follow-ups

- *List must stay untouched:* recurse with a shared front pointer (O(n) call stack), or copy values into an array.
- *Odd length:* the middle node pairs with itself, so skip it when comparing halves.
