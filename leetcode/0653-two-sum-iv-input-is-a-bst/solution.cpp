#include <algorithm>
#include <unordered_set>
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
    bool findTarget(TreeNode* root, int k) {
        if (!root) return false;
        std::unordered_set<int> seen;
        std::vector<TreeNode*> stack{root};
        while (!stack.empty()) {
            TreeNode* node = stack.back();
            stack.pop_back();
            if (seen.count(k - node->val)) return true;
            seen.insert(node->val);
            if (node->right) stack.push_back(node->right);
            if (node->left) stack.push_back(node->left);
        }
        return false;
    }
};
