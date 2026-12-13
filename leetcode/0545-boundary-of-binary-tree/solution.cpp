#include <vector>
#include <algorithm>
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
    vector<int> boundaryOfBinaryTree(TreeNode* root) {
        vector<int> result;
        if (root == nullptr) {
            return result;
        }

        if (!isLeaf(root)) {
            result.push_back(root->val);
        }

        TreeNode* node = root->left;
        while (node != nullptr) {
            if (!isLeaf(node)) {
                result.push_back(node->val);
            }
            node = node->left != nullptr ? node->left : node->right;
        }

        collectLeaves(root, result);

        vector<int> rightBoundary;
        node = root->right;
        while (node != nullptr) {
            if (!isLeaf(node)) {
                rightBoundary.push_back(node->val);
            }
            node = node->right != nullptr ? node->right : node->left;
        }
        reverse(rightBoundary.begin(), rightBoundary.end());
        result.insert(result.end(), rightBoundary.begin(), rightBoundary.end());

        return result;
    }

private:
    bool isLeaf(TreeNode* node) {
        return node->left == nullptr && node->right == nullptr;
    }

    void collectLeaves(TreeNode* root, vector<int>& result) {
        vector<TreeNode*> pending{root};
        while (!pending.empty()) {
            TreeNode* node = pending.back();
            pending.pop_back();
            if (isLeaf(node)) result.push_back(node->val);
            if (node->right) pending.push_back(node->right);
            if (node->left) pending.push_back(node->left);
        }
    }
};
