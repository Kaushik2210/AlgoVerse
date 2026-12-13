#include <utility>
#include <vector>
#include <algorithm>
using namespace std;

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
    int longestConsecutive(TreeNode* root) {
        if (!root) return 0;
        std::vector<std::pair<TreeNode*, int>> stack{{root, 1}};
        int best = 1;
        while (!stack.empty()) {
            auto [node, length] = stack.back();
            stack.pop_back();
            best = std::max(best, length);
            for (TreeNode* child : {node->right, node->left}) {
                if (child) {
                    int run = child->val == static_cast<long long>(node->val) + 1 ? length + 1 : 1;
                    stack.emplace_back(child, run);
                }
            }
        }
        return best;
    }
};
