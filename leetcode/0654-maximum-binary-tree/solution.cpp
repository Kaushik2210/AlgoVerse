#include <vector>
using namespace std;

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
    TreeNode* constructMaximumBinaryTree(vector<int>& nums) {
        vector<TreeNode*> stack;
        for (int value : nums) {
            TreeNode* node = new TreeNode(value);
            while (!stack.empty() && stack.back()->val < value) {
                node->left = stack.back();
                stack.pop_back();
            }
            if (!stack.empty()) stack.back()->right = node;
            stack.push_back(node);
        }
        return stack.empty() ? nullptr : stack.front();
    }
};
