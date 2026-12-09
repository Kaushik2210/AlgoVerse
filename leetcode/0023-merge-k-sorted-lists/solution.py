import heapq
from typing import List, Optional


# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        heap = [(node.val, i, node) for i, node in enumerate(lists) if node is not None]
        heapq.heapify(heap)
        dummy = ListNode()
        tail = dummy

        while len(heap) > 1:
            _, source, node = heap[0]
            tail.next = node
            tail = node
            successor = node.next
            if successor is None:
                heapq.heappop(heap)
            else:
                heapq.heapreplace(heap, (successor.val, source, successor))

        if heap:
            tail.next = heap[0][2]
        return dummy.next
