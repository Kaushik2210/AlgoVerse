#include <vector>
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
    int rangeSumBST(TreeNode* root, int low, int high) {
        if (!root) return 0;
        std::vector<TreeNode*> stack{root};
        int sum = 0;
        while (!stack.empty()) {
            TreeNode* node = stack.back();
            stack.pop_back();
            if (low <= node->val && node->val <= high) sum += node->val;
            if (node->val > low && node->left) stack.push_back(node->left);
            if (node->val < high && node->right) stack.push_back(node->right);
        }
        return sum;
    }
};
