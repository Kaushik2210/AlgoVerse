#include <algorithm>
#include <climits>
#include <vector>

/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    int getMinimumDifference(TreeNode* root) {
        std::vector<TreeNode*> stack;
        TreeNode* node = root;
        TreeNode* previous = nullptr;
        int minimum = INT_MAX;
        while (node != nullptr || !stack.empty()) {
            while (node != nullptr) {
                stack.push_back(node);
                node = node->left;
            }
            node = stack.back();
            stack.pop_back();
            if (previous != nullptr) minimum = std::min(minimum, node->val - previous->val);
            previous = node;
            node = node->right;
        }
        return minimum;
    }
};
