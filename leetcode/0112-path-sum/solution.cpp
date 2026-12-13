#include <climits>
#include <algorithm>
#include <utility>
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
    bool hasPathSum(TreeNode* root, int targetSum) {
        if (!root) return false;
        std::vector<std::pair<TreeNode*, int>> stack{{root, targetSum}};
        while (!stack.empty()) {
            auto [node, target] = stack.back();
            stack.pop_back();
            int remaining = target - node->val;
            if (!node->left && !node->right && remaining == 0) return true;
            if (node->right) stack.emplace_back(node->right, remaining);
            if (node->left) stack.emplace_back(node->left, remaining);
        }
        return false;
    }
};
