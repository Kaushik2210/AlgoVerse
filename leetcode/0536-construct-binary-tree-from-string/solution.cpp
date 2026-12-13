#include <string>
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
    struct Frame {
        TreeNode* node;
        bool leftUsed;
    };

public:
    TreeNode* str2tree(const string& s) {
        if (s.empty()) return nullptr;
        vector<Frame> stack;
        TreeNode* root = nullptr;
        std::size_t i = 0;
        while (i < s.size()) {
            if (s[i] == ')') {
                stack.pop_back();
                ++i;
                continue;
            }
            TreeNode* parent = stack.empty() ? nullptr : stack.back().node;
            bool right = false;
            if (s[i] == '(') {
                ++i;
                right = stack.back().leftUsed;
                stack.back().leftUsed = true;
                if (s[i] == ')') {
                    ++i;
                    continue;
                }
            }

            std::size_t start = i;
            if (s[i] == '-') ++i;
            while (i < s.size() && s[i] >= '0' && s[i] <= '9') ++i;
            TreeNode* node = new TreeNode(stoi(s.substr(start, i - start)));
            if (!parent) root = node;
            else if (right) parent->right = node;
            else parent->left = node;
            stack.push_back({node, false});
        }
        return root;
    }
};
