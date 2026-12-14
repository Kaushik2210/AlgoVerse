#include <unordered_map>
#include <vector>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
    TreeNode(int value, TreeNode* left, TreeNode* right) : val(value), left(left), right(right) {}
};

class Solution {
    struct Visit {
        TreeNode* node;
        long long prefix;
    };

public:
    int pathSum(TreeNode* root, int targetSum) {
        if (root == nullptr) return 0;

        unordered_map<long long, int> active{{0, 1}};
        vector<Visit> pending{{root, 0}};
        int count = 0;
        while (!pending.empty()) {
            auto [node, prefix] = pending.back();
            pending.pop_back();
            if (!node) {
                auto entry = active.find(prefix);
                if (--entry->second == 0) active.erase(entry);
                continue;
            }

            prefix += node->val;
            auto start = active.find(prefix - targetSum);
            if (start != active.end()) count += start->second;
            ++active[prefix];
            // The exit visit runs after both children.
            pending.push_back({nullptr, prefix});
            if (node->right) pending.push_back({node->right, prefix});
            if (node->left) pending.push_back({node->left, prefix});
        }
        return count;
    }
};
