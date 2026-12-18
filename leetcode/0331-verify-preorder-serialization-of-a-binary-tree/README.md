# 331. Verify Preorder Serialization of a Binary Tree

**Commonly asked at:** Google

One way to serialize a binary tree is to record its preorder traversal, writing `#` for every null child. Given a comma-separated string of such a serialization, determine if it could be a valid preorder serialization of *some* binary tree, without actually reconstructing the tree.

**Example 1:**
```
Input: preorder = "9,3,4,#,#,1,#,#,2,#,6,#,#"
Output: true
```

**Example 2:**
```
Input: preorder = "1,#"
Output: false
```

**Example 3:**
```
Input: preorder = "9,#,#,1"
Output: false
```

**Constraints:**
- 1 <= preorder.length <= 10^4
- preorder consist of digits, commas '#' and '-' (values may be negative multi-digit numbers)

## Approach

Rather than building the tree, think in terms of open "slots": a binary tree, viewed as a sequence of node-placement decisions, always starts with exactly one available slot (the root's position). Every node consumed — real or `#` — fills one open slot. A `#` (null) opens no new slots, since it's a leaf placeholder. A real value node opens exactly two new slots, one for each of its children.

Walk the tokens left to right, starting with one slot. A value consumes one slot and opens two, while a null marker only consumes a slot. A token after the count reaches zero is an extra node, as in `"9,#,#,1"`. A positive count at the end means children are missing, as in `"1,#"`.

Python reads the first character of each token to decide whether it represents a null marker or a value. It then skips the rest of that token up to the next comma. A negative sign or extra digit has no effect on the slot count.

At the very end, a valid full binary tree must have used up every slot exactly — no dangling open slots and no negative overflow along the way. So the string is valid preorder serialization if and only if `slots == 0` after processing every token.

**Time complexity:** O(n) for a string of length `n`.

**Space complexity:** O(1) auxiliary space. Java and C++ also validate token syntax while scanning, rejecting empty tokens and incomplete numbers.

## Walkthrough

Read `"9,3,#,#,#"` from left to right. Start with one slot for the root.

```text
token    slots after reading
9        2
3        3
#        2
#        1
#        0
```

Each real node uses one slot and opens two. Each null marker only uses a slot. The last token closes the final slot exactly. Appending another token would be invalid even if it were a null marker.

## Common mistakes

- Check that a slot exists before reading each token. Reaching zero in the middle means the tree is already complete.
- Require zero remaining slots at the end. A positive count means one or more children are missing.
- Count each token once. The string `"-23,#,#"` represents one value and two null children.

## Follow-ups

- *Slot counting:* start with one slot; each token uses one, and each non-null node adds two.
- *Valid when* slots never run out early and end at zero.
