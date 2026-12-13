#include <sstream>
#include <string>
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

class Codec {
public:
    string serialize(TreeNode* root) {
        string out;
        vector<TreeNode*> stack{root};
        while (!stack.empty()) {
            TreeNode* node = stack.back();
            stack.pop_back();
            if (!node) {
                out += "#,";
            } else {
                out += to_string(node->val);
                out += ',';
                stack.push_back(node->right);
                stack.push_back(node->left);
            }
        }
        return out;
    }

    TreeNode* deserialize(const string& data) {
        istringstream tokens(data);
        string token;
        if (!getline(tokens, token, ',') || token == "#") return nullptr;
        TreeNode* root = new TreeNode(stoi(token));
        vector<TreeNode**> slots{&root->right, &root->left};
        while (!slots.empty() && getline(tokens, token, ',')) {
            TreeNode** slot = slots.back();
            slots.pop_back();
            if (token == "#") continue;
            TreeNode* child = new TreeNode(stoi(token));
            *slot = child;
            slots.push_back(&child->right);
            slots.push_back(&child->left);
        }
        return root;
    }
};
// Your Codec object will be instantiated and called as such:
// Codec* ser = new Codec();
// Codec* deser = new Codec();
// TreeNode* ans = deser->deserialize(ser->serialize(root));
