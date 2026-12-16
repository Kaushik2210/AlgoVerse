#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> result;
        vector<int> path;
        vector<int> suffixSum(candidates.size() + 1);
        for (int i = static_cast<int>(candidates.size()) - 1; i >= 0; --i) {
            suffixSum[i] = candidates[i] + suffixSum[i + 1];
        }
        backtrack(candidates, suffixSum, target, 0, path, result);
        return result;
    }

private:
    void backtrack(const vector<int>& candidates, const vector<int>& suffixSum, int remaining, int start,
                    vector<int>& path, vector<vector<int>>& result) {
        if (remaining == 0) {
            result.push_back(path);
            return;
        }

        if (suffixSum[start] < remaining) return;

        for (int i = start; i < (int)candidates.size(); i++) {
            if (candidates[i] > remaining) {
                break;
            }
            if (i > start && candidates[i] == candidates[i - 1]) {
                continue;
            }

            path.push_back(candidates[i]);
            backtrack(candidates, suffixSum, remaining - candidates[i], i + 1, path, result);
            path.pop_back();
        }
    }
};
