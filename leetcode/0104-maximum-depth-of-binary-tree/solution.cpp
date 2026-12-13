#include <climits>
#include <utility>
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
    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        std::vector<std::pair<TreeNode*, int>> stack{{root, 1}};
        int best = 0;
        while (!stack.empty()) {
            auto [node, value] = stack.back();
            stack.pop_back();
            if (!node->left && !node->right) best = std::max(best, value);
            int next = value + 1;
            if (node->right) stack.emplace_back(node->right, next);
            if (node->left) stack.emplace_back(node->left, next);
        }
        return best;
    }
};
