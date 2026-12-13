#include <unordered_map>
#include <vector>
using namespace std;

class Node {
public:
    int val;
    vector<Node*> neighbors;
    Node() : val(0) {}
    explicit Node(int value) : val(value) {}
    Node(int value, const vector<Node*>& adjacent) : val(value), neighbors(adjacent) {}
};

class Solution {
public:
    Node* cloneGraph(Node* node) {
        if (!node) return nullptr;

        auto* root = new Node(node->val);
        unordered_map<Node*, Node*> copies{{node, root}};
        vector<Node*> pending{node};
        while (!pending.empty()) {
            Node* original = pending.back();
            pending.pop_back();
            Node* copy = copies.at(original);
            for (Node* neighbor : original->neighbors) {
                auto [entry, added] = copies.try_emplace(neighbor, nullptr);
                if (added) {
                    entry->second = new Node(neighbor->val);
                    pending.push_back(neighbor);
                }
                copy->neighbors.push_back(entry->second);
            }
        }
        return root;
    }
};
