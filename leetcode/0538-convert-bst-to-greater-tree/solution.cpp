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
    TreeNode* convertBST(TreeNode* root) {
        int runningSum = 0;
        TreeNode* node = root;
        std::vector<TreeNode*> stack;
        while (node || !stack.empty()) {
            while (node) {
                stack.push_back(node);
                node = node->right;
            }
            node = stack.back();
            stack.pop_back();
            runningSum += node->val;
            node->val = runningSum;
            node = node->left;
        }
        return root;
    }
};
