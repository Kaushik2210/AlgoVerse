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
    TreeNode* deleteNode(TreeNode* root, int key) {
        TreeNode** slot = &root;
        while (*slot && (*slot)->val != key) {
            TreeNode* node = *slot;
            slot = key < node->val ? &node->left : &node->right;
        }
        TreeNode* node = *slot;
        if (!node) return root;
        if (!node->left || !node->right) {
            *slot = node->left ? node->left : node->right;
        } else {
            TreeNode** next = &node->right;
            while ((*next)->left) next = &(*next)->left;
            node->val = (*next)->val;
            *next = (*next)->right;
        }
        return root;
    }
};
