#include <vector>
using namespace std;

class Solution {
public:
    bool canReach(const std::vector<int>& arr, int start) {
        std::vector<bool> seen(arr.size());
        std::vector<int> stack{start};
        seen[start] = true;
        int n = static_cast<int>(arr.size());
        while (!stack.empty()) {
            int i = stack.back();
            stack.pop_back();
            int jump = arr[i];
            if (jump == 0) return true;
            int forward = i + jump, backward = i - jump;
            if (forward < n && !seen[forward]) {
                seen[forward] = true;
                stack.push_back(forward);
            }
            if (backward >= 0 && !seen[backward]) {
                seen[backward] = true;
                stack.push_back(backward);
            }
        }
        return false;
    }
};
