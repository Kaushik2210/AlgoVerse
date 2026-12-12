#include <algorithm>
#include <utility>
#include <vector>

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
    bool isValidSequence(TreeNode* root, const std::vector<int>& arr) {
        if (!root || arr.empty()) return false;
        std::vector<std::pair<TreeNode*, std::size_t>> stack{{root, 0}};
        while (!stack.empty()) {
            auto [node, index] = stack.back();
            stack.pop_back();
            if (node->val != arr[index]) continue;
            if (index + 1 == arr.size()) {
                if (!node->left && !node->right) return true;
                continue;
            }
            if (node->right) stack.emplace_back(node->right, index + 1);
            if (node->left) stack.emplace_back(node->left, index + 1);
        }
        return false;
    }
};
