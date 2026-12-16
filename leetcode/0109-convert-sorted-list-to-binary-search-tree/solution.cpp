// Definition for singly-linked list.
struct ListNode {
    int val;
    ListNode *next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode *next) : val(x), next(next) {}
};

// Definition for a binary tree node.
struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
};

class Solution {
public:
    TreeNode* sortedListToBST(ListNode* head) {
        int length = 0;
        for (const ListNode* node = head; node; node = node->next) ++length;
        const ListNode* cursor = head;
        return build(cursor, length);
    }

private:
    TreeNode* build(const ListNode*& cursor, int size) {
        if (size == 0) return nullptr;
        int leftSize = size / 2;
        TreeNode* left = build(cursor, leftSize);
        TreeNode* root = new TreeNode(cursor->val);
        cursor = cursor->next;
        root->left = left;
        root->right = build(cursor, size - leftSize - 1);
        return root;
    }
};
