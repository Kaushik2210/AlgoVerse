#include <utility>
#include <vector>
#include <algorithm>
#include <climits>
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
    int maxPathSum(TreeNode* root) {
        if (!root) return INT_MIN;
        int best = INT_MIN;
        vector<pair<TreeNode*, bool>> frames{{root, false}};
        vector<int> results;
        while (!frames.empty()) {
            auto [node, childrenDone] = frames.back();
            frames.pop_back();
            if (!childrenDone) {
                frames.emplace_back(node, true);
                if (node->right) frames.emplace_back(node->right, false);
                if (node->left) frames.emplace_back(node->left, false);
                continue;
            }
            int right = 0, left = 0;
            if (node->right) {
                right = results.back();
                results.pop_back();
            }
            if (node->left) {
                left = results.back();
                results.pop_back();
            }
            best = max(best, node->val + left + right);
            results.push_back(max(0, node->val + max(left, right)));
        }
        return best;
    }
};
