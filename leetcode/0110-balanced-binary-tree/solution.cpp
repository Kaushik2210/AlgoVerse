#include <utility>
#include <vector>
#include <algorithm>
#include <cmath>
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
    bool isBalanced(TreeNode* root) {
        if (!root) return true;
        vector<pair<TreeNode*, bool>> stack{{root, false}};
        vector<int> heights;
        while (!stack.empty()) {
            auto [node, done] = stack.back();
            stack.pop_back();
            if (!done) {
                stack.emplace_back(node, true);
                if (node->right) stack.emplace_back(node->right, false);
                if (node->left) stack.emplace_back(node->left, false);
                continue;
            }
            int right = 0, left = 0;
            if (node->right) {
                right = heights.back();
                heights.pop_back();
            }
            if (node->left) {
                left = heights.back();
                heights.pop_back();
            }
            if (abs(left - right) > 1) return false;
            heights.push_back(1 + max(left, right));
        }
        return true;
    }
};
