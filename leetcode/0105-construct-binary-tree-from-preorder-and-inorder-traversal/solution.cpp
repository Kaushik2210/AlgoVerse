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
    TreeNode* buildTree(const vector<int>& preorder, const vector<int>& inorder) {
        if (preorder.empty()) return nullptr;
        TreeNode* root = new TreeNode(preorder[0]);
        vector<TreeNode*> stack{root};
        std::size_t inorderPos = 0;
        for (std::size_t i = 1; i < preorder.size(); ++i) {
            TreeNode* child = new TreeNode(preorder[i]);
            TreeNode* parent = stack.back();
            if (parent->val != inorder[inorderPos]) {
                parent->left = child;
            } else {
                while (!stack.empty() && stack.back()->val == inorder[inorderPos]) {
                    parent = stack.back();
                    stack.pop_back();
                    ++inorderPos;
                }
                parent->right = child;
            }
            stack.push_back(child);
        }
        return root;
    }
};
