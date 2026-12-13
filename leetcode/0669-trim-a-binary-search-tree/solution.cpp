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
    TreeNode* trimBST(TreeNode* root, int low, int high) {
        while (root && (root->val < low || root->val > high)) {
            root = root->val < low ? root->right : root->left;
        }
        if (!root) return nullptr;
        for (TreeNode* node = root; node; node = node->left) {
            while (node->left && node->left->val < low) node->left = node->left->right;
        }
        for (TreeNode* node = root; node; node = node->right) {
            while (node->right && node->right->val > high) node->right = node->right->left;
        }
        return root;
    }
};
