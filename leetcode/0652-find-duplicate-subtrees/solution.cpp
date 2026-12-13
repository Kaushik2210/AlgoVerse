#include <functional>
#include <unordered_map>
#include <utility>
#include <vector>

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
    struct Key {
        int value, left, right;

        bool operator==(const Key& other) const {
            return value == other.value && left == other.left && right == other.right;
        }
    };

    struct KeyHash {
        std::size_t operator()(const Key& key) const {
            std::size_t hash = std::hash<int>{}(key.value);
            for (int id : {key.left, key.right}) {
                hash ^= std::hash<int>{}(id) + 0x9e3779b9u + (hash << 6) + (hash >> 2);
            }
            return hash;
        }
    };

public:
    vector<TreeNode*> findDuplicateSubtrees(TreeNode* root) {
        vector<TreeNode*> result;
        if (!root) return result;

        unordered_map<Key, int, KeyHash> ids;
        vector<int> counts{0};
        vector<pair<TreeNode*, bool>> stack{{root, false}};
        vector<int> subtreeIds;
        while (!stack.empty()) {
            auto [node, done] = stack.back();
            stack.pop_back();
            if (!done) {
                stack.emplace_back(node, true);
                if (node->right) stack.emplace_back(node->right, false);
                if (node->left) stack.emplace_back(node->left, false);
                continue;
            }

            int right = 0, left = 0;
            if (node->right) {
                right = subtreeIds.back();
                subtreeIds.pop_back();
            }
            if (node->left) {
                left = subtreeIds.back();
                subtreeIds.pop_back();
            }
            auto [entry, inserted] = ids.try_emplace({node->val, left, right}, static_cast<int>(counts.size()));
            if (inserted) counts.push_back(0);
            int id = entry->second;
            if (++counts[id] == 2) result.push_back(node);
            subtreeIds.push_back(id);
        }
        return result;
    }
};
