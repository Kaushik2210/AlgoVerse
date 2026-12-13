#include <algorithm>
#include <utility>
#include <vector>
#include <unordered_map>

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
    vector<int> findFrequentTreeSum(TreeNode* root) {
        if (!root) return {};
        unordered_map<int, int> counts;
        int maxFrequency = 0;
        vector<pair<TreeNode*, bool>> frames{{root, false}};
        vector<int> values;
        while (!frames.empty()) {
            auto [node, done] = frames.back();
            frames.pop_back();
            if (!done) {
                frames.emplace_back(node, true);
                if (node->right) frames.emplace_back(node->right, false);
                if (node->left) frames.emplace_back(node->left, false);
                continue;
            }
            int right = 0;
            int left = 0;
            if (node->right) {
                right = values.back();
                values.pop_back();
            }
            if (node->left) {
                left = values.back();
                values.pop_back();
            }
            int sum = node->val + left + right;
            maxFrequency = max(maxFrequency, ++counts[sum]);
            values.push_back(sum);
        }
        vector<int> result;
        for (auto [sum, count] : counts) {
            if (count == maxFrequency) result.push_back(sum);
        }
        return result;
    }
};
