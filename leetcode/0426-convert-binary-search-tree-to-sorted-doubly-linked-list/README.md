# 426. Convert Binary Search Tree to Sorted Doubly Linked List

**Commonly asked at:** Google, Facebook, Microsoft

*Note: this is a LeetCode Premium (subscriber-only) problem, not freely accessible on LeetCode. It's included here anyway because the in-order-traversal-plus-pointer-rewiring technique is a very common tree/linked-list crossover interview question.*

Convert a Binary Search Tree into a sorted **circular doubly linked list**, in place. Each node's `left` pointer should point to its predecessor and its `right` pointer should point to its successor, forming a circle (the smallest node's `left` points to the largest, and the largest node's `right` points to the smallest). Return a pointer to the smallest node.

**Example 1:**
```
Input: root = [4,2,5,1,3]
     4
    / \
   2   5
  / \
 1   3

Output: a circular doubly linked list 1 <-> 2 <-> 3 <-> 4 <-> 5 <-> (back to 1)
Returned pointer: node with value 1
```

**Example 2:**
```
Input: root = [2,1,3]
Output: circular doubly linked list 1 <-> 2 <-> 3 <-> (back to 1)
```

**Constraints:**
- The number of nodes in the tree is in the range [0, 2000]
- -1000 <= Node.val <= 1000
- All values are unique

## Approach

An in-order traversal visits BST nodes in ascending order. The Python solution uses a stack to descend through left children. When a node comes off the stack, link its `left` to the previous node and the previous node's `right` to it. Remember the first visited node as the head, then move to the current node's right subtree.

After the traversal, set the tail's `right` to the head and the head's `left` to the tail. The list reuses the BST nodes. An empty tree returns `None`.

**Time complexity:** O(n), where n is the number of nodes. Each node is pushed and popped once.

**Space complexity:** O(h) for the traversal stack, where h is the tree's height.

## Walkthrough

Use the BST `[8,3,11,null,6]` in level order. The in-order traversal visits `3, 6, 8, 11`.

Node 3 becomes `first`. On visiting 6, the code sets `3.right` to 6 and `6.left` to 3. The next two visits link 6 with 8 and 8 with 11, leaving `last` at 11. After traversal, setting `11.right` to 3 and `3.left` to 11 closes both ends.

The returned node is 3. Following its `right` pointers gives `3 → 6 → 8 → 11 → 3`.

## Common mistakes

- Update both pointers whenever you link the previous node to the current one.
- Close the circle after traversal. For a single node, both pointers should refer back to that same node.

## Follow-ups

- *Why in-order:* it visits nodes in sorted order, so linking each node to the previously visited one builds the list.
- *Closing the ring:* connect the first and last nodes only after the traversal ends.
