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
    struct Totals {
        int robbed, skipped;
        int best() const { return max(robbed, skipped); }
    };

public:
    int rob(TreeNode* root) {
        vector<pair<TreeNode*, bool>> frames{{root, false}};
        vector<Totals> totals;
        while (!frames.empty()) {
            auto [node, childrenDone] = frames.back();
            frames.pop_back();
            if (!node) {
                totals.push_back({0, 0});
            } else if (!childrenDone) {
                frames.emplace_back(node, true);
                frames.emplace_back(node->right, false);
                frames.emplace_back(node->left, false);
            } else {
                Totals right = totals.back();
                totals.pop_back();
                Totals left = totals.back();
                totals.pop_back();
                totals.push_back({node->val + left.skipped + right.skipped,
                                  left.best() + right.best()});
            }
        }
        return totals.back().best();
    }
};
