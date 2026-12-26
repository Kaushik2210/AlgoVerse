// LeetCode supplies ListNode.
class Solution {
public:
    ListNode* deleteDuplicates(ListNode* head) {
        ListNode dummy(0, head);
        ListNode* previous = &dummy;
        while (previous->next) {
            ListNode* current = previous->next;
            while (current->next && current->val == current->next->val) {
                current = current->next;
            }
            if (previous->next == current) {
                previous = current;
            } else {
                previous->next = current->next;
            }
        }
        return dummy.next;
    }
};
