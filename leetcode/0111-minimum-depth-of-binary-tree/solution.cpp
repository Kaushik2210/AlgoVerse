#include <queue>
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
    int minDepth(TreeNode* root) {
        if (!root) return 0;
        std::queue<TreeNode*> queue;
        queue.push(root);
        int depth = 1;
        while (!queue.empty()) {
            for (auto remaining = queue.size(); remaining > 0; --remaining) {
                TreeNode* node = queue.front();
                queue.pop();
                if (!node->left && !node->right) return depth;
                if (node->left) queue.push(node->left);
                if (node->right) queue.push(node->right);
            }
            ++depth;
        }
        return 0;
    }
};
