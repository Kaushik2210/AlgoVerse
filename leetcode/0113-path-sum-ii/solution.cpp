#include <utility>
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
    vector<vector<int>> pathSum(TreeNode* root, int targetSum) {
        vector<vector<int>> result;
        if (!root) return result;
        vector<int> path;
        vector<pair<TreeNode*, int>> stack{{root, targetSum}};
        while (!stack.empty()) {
            auto [node, target] = stack.back();
            stack.pop_back();
            if (!node) {
                path.pop_back();
                continue;
            }
            path.push_back(node->val);
            int remaining = target - node->val;
            if (remaining == 0 && !node->left && !node->right) result.push_back(path);
            stack.emplace_back(nullptr, 0);
            if (node->right) stack.emplace_back(node->right, remaining);
            if (node->left) stack.emplace_back(node->left, remaining);
        }
        return result;
    }
};
