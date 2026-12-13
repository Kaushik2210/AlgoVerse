#include <sstream>
#include <string>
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

class Codec {
public:
    string serialize(TreeNode* root) {
        if (!root) return "";
        string text;
        vector<TreeNode*> stack{root};
        while (!stack.empty()) {
            TreeNode* node = stack.back();
            stack.pop_back();
            if (!text.empty()) text += ',';
            text += to_string(node->val);
            if (node->right) stack.push_back(node->right);
            if (node->left) stack.push_back(node->left);
        }
        return text;
    }

    TreeNode* deserialize(const string& data) {
        istringstream tokens(data);
        string token;
        if (!getline(tokens, token, ',')) return nullptr;
        TreeNode* root = new TreeNode(stoi(token));
        vector<TreeNode*> ancestors{root};
        while (getline(tokens, token, ',')) {
            TreeNode* node = new TreeNode(stoi(token));
            TreeNode* parent = ancestors.back();
            if (node->val < parent->val) {
                parent->left = node;
            } else {
                do {
                    parent = ancestors.back();
                    ancestors.pop_back();
                } while (!ancestors.empty() && node->val > ancestors.back()->val);
                parent->right = node;
            }
            ancestors.push_back(node);
        }
        return root;
    }
};
