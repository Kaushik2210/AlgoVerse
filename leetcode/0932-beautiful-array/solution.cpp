#include <vector>
#include <unordered_map>
#include <utility>
using namespace std;

class Solution {
private:
    const vector<int>& build(int n, unordered_map<int, vector<int>>& memo) {
        auto it = memo.find(n);
        if (it != memo.end()) {
            return it->second;
        }

        // Split into an "odd-transformed" half and an "even-transformed"
        // half. Any beautiful sub-array, when mapped through 2x-1 (all
        // odd results) or 2x (all even results), stays beautiful -- and
        // gluing an all-odd sequence to an all-even one can never create
        // a new violation, since an odd number and an even number can
        // never average to an integer strictly between them.
        const auto& oddsSrc = build((n + 1) / 2, memo);
        const auto& evensSrc = build(n / 2, memo);

        vector<int> result;
        result.reserve(n);
        for (int x : oddsSrc) result.push_back(2 * x - 1);
        for (int x : evensSrc) result.push_back(2 * x);

        return memo.emplace(n, std::move(result)).first->second;
    }

public:
    vector<int> beautifulArray(int n) {
        unordered_map<int, vector<int>> memo;
        memo[1] = {1};
        return build(n, memo);
    }
};
