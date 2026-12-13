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
    struct Run { int up, down; };

public:
    int longestConsecutive(TreeNode* root) {
        if (!root) return 0;
        int best = 1;
        vector<pair<TreeNode*, bool>> frames{{root, false}};
        vector<Run> values;
        while (!frames.empty()) {
            auto [node, done] = frames.back();
            frames.pop_back();
            if (!done) {
                frames.emplace_back(node, true);
                if (node->right) frames.emplace_back(node->right, false);
                if (node->left) frames.emplace_back(node->left, false);
                continue;
            }
            Run right {0, 0};
            Run left {0, 0};
            if (node->right) {
                right = values.back();
                values.pop_back();
            }
            if (node->left) {
                left = values.back();
                values.pop_back();
            }
            int up = 1, down = 1;
            if (node->left && node->left->val == node->val + 1) up = 1 + left.up;
            if (node->left && node->left->val == node->val - 1) down = 1 + left.down;
            if (node->right && node->right->val == node->val + 1) up = max(up, 1 + right.up);
            if (node->right && node->right->val == node->val - 1) down = max(down, 1 + right.down);
            best = max(best, up + down - 1);
            values.push_back({up, down});
        }
        return best;
    }
};
