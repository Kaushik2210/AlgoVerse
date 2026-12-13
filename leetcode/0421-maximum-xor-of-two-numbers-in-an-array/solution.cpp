#include <memory>
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    struct TrieNode {
        unique_ptr<TrieNode> children[2];
    };

    int maxXor(TrieNode* root, int num, int maxBit) {
        TrieNode* node = root;
        int result = 0;
        for (int i = maxBit - 1; i >= 0; i--) {
            int bit = (num >> i) & 1;
            int want = 1 - bit;
            if (node->children[want]) {
                result |= (1 << i);
                node = node->children[want].get();
            } else {
                node = node->children[bit].get();
            }
        }
        return result;
    }

    int findMaximumXOR(vector<int>& nums) {
        int maxVal = 0;
        for (int num : nums) maxVal = max(maxVal, num);
        int maxBit = 0;
        for (int remaining = maxVal; remaining > 0; remaining >>= 1) maxBit++;

        unique_ptr<TrieNode> root = make_unique<TrieNode>();
        for (int num : nums) {
            TrieNode* node = root.get();
            for (int i = maxBit - 1; i >= 0; i--) {
                int bit = (num >> i) & 1;
                if (!node->children[bit]) {
                    node->children[bit] = make_unique<TrieNode>();
                }
                node = node->children[bit].get();
            }
        }

        int best = 0;
        for (int num : nums) {
            best = max(best, maxXor(root.get(), num, maxBit));
        }
        return best;
    }
};
