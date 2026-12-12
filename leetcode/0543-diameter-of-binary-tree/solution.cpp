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
    int diameterOfBinaryTree(TreeNode* root) {
        if (!root) return 0;
        int best = 0;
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
            best = max(best, left + right);
            results.push_back(1 + max(left, right));
        }
        return best;
    }
};
