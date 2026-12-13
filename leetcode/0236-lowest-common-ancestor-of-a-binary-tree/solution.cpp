#include <unordered_map>
#include <unordered_set>
#include <vector>
// Definition for a binary tree node.
struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if (!root) return nullptr;
        std::unordered_map<TreeNode*, TreeNode*> parent{{root, nullptr}};
        std::vector<TreeNode*> nodes{root};
        while (!nodes.empty() && (!parent.count(p) || !parent.count(q))) {
            TreeNode* node = nodes.back();
            nodes.pop_back();
            if (node->right) {
                parent[node->right] = node;
                nodes.push_back(node->right);
            }
            if (node->left) {
                parent[node->left] = node;
                nodes.push_back(node->left);
            }
        }

        if (!parent.count(p)) return parent.count(q) ? q : nullptr;
        if (!parent.count(q)) return p;

        std::unordered_set<TreeNode*> ancestors;
        for (TreeNode* node = p; node; node = parent.at(node)) ancestors.insert(node);
        for (TreeNode* node = q; node; node = parent.at(node)) {
            if (ancestors.count(node)) return node;
        }
        return nullptr;
    }
};
